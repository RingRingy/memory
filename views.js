(function(){var b='7b184d5c',h=document.documentElement,n=0;if(h.getAttribute('data-b')===b||window.MMold)return;try{n=+sessionStorage.getItem('mm.new.'+b)||0;if(n>1)return;sessionStorage.setItem('mm.new.'+b,n+1)}catch(e){return}window.MMold=1;if(n)location.replace(location.pathname+'?v='+b+location.hash);else location.reload()})();
{
const {T, dcYoy, starred, voiced, newest, LEADERS, LEADGROUPS, groupOf, TOPICS, put, D, E, G, n, s, P, b, sm, ym, md, Q, qx, per, link, one, last, by, mi, im, day, tw, C, table, list, rows, short, pairs, src, nice, frame, bend, text, legend, spread, lines, cols, bars, pts, pick, seg, mday, num, $, $$, M, A, B, COS, tickWhen, hover, asof, srcs, MK, FAB, TERMS, josa, showTip, hideTip, lift, cites, fcfsrc, pxRows, pxLast, pxMon, stamp: stampOf} = window.PAGE;
// 용도별 전망의 이름과 값의 모양
const USE = [['srv', '서버용 D램'], ['pc', 'PC용 D램'], ['mob', '모바일 D램'], ['essd', '기업용 SSD'], ['cssd', 'PC용 SSD'], ['dram', '범용 D램 전체'], ['nand', '낸드 전체']];
const flat0 = (r) => r.lo === 0 && r.hi === 0;
const useTxt = (r) => { const f = (x) => (x < 0 ? '\u2212' : '') + Math.abs(x).toFixed(r.lo % 1 || r.hi % 1 ? 1 : 0), p = r.lo >= 0 ? '+' : ''; return !num(r.lo) ? r.t : r.t ? p + r.t : flat0(r) ? '보합' : r.about ? `약 ${p}${f(r.lo)}%` : `${p}${f(r.lo)}~${f(r.hi)}%`; };
const useVal = (r) => E('span', `${!num(r.lo) ? (/하락/.test(r.t) ? 'dn' : 'up') : flat0(r) ? '' : r.lo >= 0 ? 'up' : r.hi <= 0 ? 'dn' : ''} nw`, useTxt(r));   // 조사기관이 방향만 공개한 분기는 lo와 hi를 비우고 t에 말로 적는다
// 트렌드포스와 자회사 D램익스체인지가 아닌 조사기관의 값이면 이름을 밝힌다
// 한 회사가 먼저 발표한 분기 실적(삼성전자 잠정실적)과 발표 전 전망의 차이. 두 회사가 모두 발표하면 cons_view가 다음 분기로 넘어가 null이 된다
const early = (co) => { const r = D('cons_view').find((x) => x.co === co && x.quarter); if (!r || !num(r.real)) return null; const e = one('earnings', (x) => x.quarter === r.period), g = (r.real / r.op - 1) * 100, t = one('track', (x) => x.id === `${co}-op-${r.period}`), w = (a, z, m) => (Math.abs(g) < 1 ? `과 거의 ${m}` : `보다 ${n(Math.abs(g))}% ${g > 0 ? a : z}`); return {q: r.period, op: r.real, cons: r.op, gap: g, est: r.est, nm: co === 'sec' && !num(e.sec_mem) && !num(e.ds_op) ? '잠정실적' : '실적', day: (t && t.done) || null, now: w('많습니다', '적습니다', '같습니다'), was: w('많았습니다', '적었습니다', '같았습니다')}; };
// 하락 전(6월 말)의 12개월 선행 PER. 에프앤가이드 컨센서스 화면의 6개월 전 값(2026년 12월 30일 집계에서 읽음)
const PER0 = {m: '2026-06', sec: 6.14, hyn: 7.05};
const otherOrg = (r) => !!r.org && !/트렌드포스|익스체인지/.test(r.org);
const fcOrg = (q) => { const v = USE.flatMap(([k, t]) => { const r = one('usefc', (x) => x.item === k && x.quarter === q); return r && otherOrg(r) ? [`${josa(t, '은', '는')} ${r.org}의 전망`] : []; }); return v.length ? `트렌드포스의 전망이고, ${v.join(', ')}입니다.` : '트렌드포스의 전망입니다.'; };
const dot = (c) => { const i = E('i', {'aria-hidden': 'true'}); i.style.background = c; return i; }, coName = (co) => E('span', 'co', dot(co === 'sec' ? C.a : C.b), co === 'sec' ? A : B);
const un = (t, u) => [t, E('wbr'), E('span', 'nw', `(${u})`)], won = (v) => `${n(v, 0)}원`, jo = (v) => (num(v) ? `${n(v)}조 원` : '–'), man = (v) => `${n(v / 1e4, v % 1e4 ? 1 : 0)}만`, R = 'r nw', pair = (rows, src) => { const a = D(src).find((r) => (r.co || r.id) === 'sec'), c = D(src).find((r) => (r.co || r.id) === 'hyn'); return rows.map(([t, f, note, k]) => [[b(t), note ? sm(note) : ''], f(a), f(c), k]); };
// 가로로 나란한 두 이름이 겹치면 서로 밀어내고, 밀어낸 만큼을 d에 적는다
const apart = (a, c, lo, hi) => { const [l, r] = a.x <= c.x ? [a, c] : [c, a], gap = (l.w + r.w) / 2 + 9; let p = l.x, q = r.x; if (q - p < gap) { const z = (gap - (q - p)) / 2; p -= z; q += z; } p = Math.max(lo + l.w / 2, p); q = Math.max(q, p + gap); if (q > hi - r.w / 2) { q = hi - r.w / 2; p = Math.min(p, q - gap); } l.d = p - l.x; r.d = q - r.x; };
const shift3 = (rows, k) => { const m = new Map(rows.map((r) => [r.month, r[k]])); return (x) => { const a = m.get(x), c = m.get(M.shift(x, -3)); return a && c ? (a / c - 1) * 100 : null; }; };
const week = (d) => `${'일월화수목금토'[new Date(`${d}T00:00:00Z`).getUTCDay()]}요일`;
// 고르는 단추가 든 칸은 다시 그린 뒤에도 누른 단추에 초점을 남긴다
const again = (box, k) => () => { const had = box.contains(document.activeElement); V[k](box); if (had) { const e = $('.seg [aria-pressed=true]', box); if (e) e.focus({preventScroll: true}); } };
const chooser = (box, k, label, opts, key) => { const e = E('div', {class: 'seg', role: 'group', 'aria-label': label}); seg(e, opts, key, again(box, k)); return e; };
// 이름과 값, 누르면 설명과 출처
const oneBy = (r) => (/증권$/.test(r.source || '') ? `${r.item}(${r.source} 전망)` : r.item);
const facts = (v, more, wide, why = () => '') => (wide ? E('ul', 'g2 fw', v.map((r) => E('li', '', sm(more ? oneBy(r) : r.item), b(r.value), E('p', '', r.note), more ? sm('출처: ', link(`${r.source}, ${md(r.asof)}`, r.url)) : ''))) : E('ul', 'rl fx', v.map((r) => E('li', '', E('details', '', E('summary', '', E('span', 'l', sm(more ? oneBy(r) : r.item), b(r.value), why(r) ? E('span', 'say sm', why(r)) : '')), E('div', 'fxn', E('p', '', r.note), more ? sm('출처: ', link(`${r.source}, ${md(r.asof)}`, r.url)) : ''))))));
// 발표된 연간 실적과 컨센서스를 잇는다. 지난해까지의 PER과 PBR은 그해 마지막 거래일 종가로, 그 뒤는 현재 주가로 계산한다
const yearly = (co) => {
  const at = (k, y) => (one(k, (r) => r.month === `${y}-12`) || {})[co], vb = one('valbase', (r) => r.id === co), won = (eps) => (num(eps) ? (eps * vb.shares) / 1e4 : null);
  const seal = (r) => { const p = at('monthly', r.year), z = at('bps', r.year), a = at('bps', r.year - 1); return {...r, real: true, per: r.eps > 0 && p ? p / r.eps : null, loss: r.eps < 0, pbr: p && z ? p / z : null, roe: num(r.eps) && z && a ? (r.eps / ((z + a) / 2)) * 100 : null}; };
  const past = D('annual').filter((r) => r.co === co).sort(by('year')).map(seal), to = last(past).year;
  return [...past, ...D('cons').filter((r) => r.co === co && !r.period.includes('Q') && +r.period > to).sort(by('period')).map((r) => {
    const q = D('earnings').filter((e) => e.quarter.startsWith(r.period) && (e.kind === '실적' || e[`${co}_done`])), sum = (k) => q.reduce((t, e) => t + e[`${co}_${k}`], 0), v = one('valuation', (x) => x.co === co && x.period === r.period) || {};
    if (q.length === 4) { const eps = vb.quarter === `${r.period}Q4` ? vb.eps_ttm : null; return seal({year: +r.period, rev: sum('rev'), op: sum('op'), ni: won(eps), eps}); }
    return {year: +r.period, rev: r.rev, op: r.op, ni: won(v.eps), eps: v.eps, per: v.per, pbr: pbOut(co, +r.period) ?? v.pbr, roe: v.roe};
  })];
};
const sum = (v) => v.reduce((t, x) => t + x, 0), plans = (co) => D('payplan').filter((r) => r.co === co);
// 회사 이름 아래 가로 막대를 쌓는다. w2가 있으면 옅은 색을 이어 붙이고, k는 빗금(fc)이나 강조(hit)이다
const hbars = (co, right, rows, o) => { const g = bars(rows, o); g.classList.add('af'); g.style.setProperty('--c', co === 'sec' ? C.a : C.b); rows.forEach((r, i) => { const e = g.children[i], u = $('u', e); if (r.k) e.classList.add(...r.k.split(' ')); if (r.lt) u.className = 'lt'; if (num(r.w2)) { const z = E('u', 'lt'), w = E('span', 'sk'); z.style.width = `${r.w2}%`; u.replaceWith(w); w.append(u, r.w2 > 0 ? z : ''); } }); return E('div', '', E('div', 'afh', E('h3', '', coName(co)), E('span', '', right)), g); };
const key2 = (a, z) => E('div', 'leg k2', E('span', '', E('i', ''), a), E('span', '', E('i', 'lt'), z));
// 환원 비율 네 가지를 열로 놓는 표. 좁은 화면에서는 회사를 고른다
const grid4 = (box, name, key, head, K, cell, label, cur) => {
  const wide = box.clientWidth >= 860, H = (co) => plans(co).map((r) => [[`${r.pct}%`, sm(r.pay === 'now' ? '지금 정책' : r.pay === 'all' ? '현금까지' : '')], 'r']), t = (co) => E('div', '', wide ? E('h3', 'cap', coName(co)) : '', table([[head()], ...H(co)], K.map((k) => ({c: k === cur ? 'sum' : '', k: [label(co, k), ...plans(co).map((r) => cell(co, k, r.pay))]})), {cls: 'tight g4', w: [32, 17, 17, 17, 17]}));
  box.replaceChildren(wide ? '' : chooser(box, name, '회사', [['sec', A], ['hyn', B]], key), wide ? E('div', 'g2', t('sec'), t('hyn')) : t(pick[key]));
};
const hun = (v) => Math.round(v / 100) * 100, span2 = (a, z) => (a === z ? `${a}년` : `${a}~${z}년`);
// 장중 사상 최고가. 저장된 자료에는 월말 종가만 있어 보도로 확인한 값을 적어 둔다. 그보다 높은 종가가 나오면 그 종가를 쓴다
const HIGH = {sec: [374500, '2026-06-19'], hyn: [2987000, '2026-06-25'], url: 'https://www.segye.com/newsView/20261221500566'};
const highOf = (co) => D('closes').reduce((a, r) => (r[co] > a[0] ? [r[co], r.date, 1] : a), HIGH[co]);
// 서버용 64GB 모듈(RDIMM)의 가격. 중국 조사기관 CFM이 매달 둘째 주에 공개하는 '최근 1년' 표에서 옮겼다(c는 그달의 계약 시세, hi는 바로 넘기는 소량 현물의 최고가). 배열의 마지막 값이 end의 달이다
const CFM64 = {url: 'https://www.chinaflashmarket.com/price/ems/100263', end: '2026-12', c: [720, 920, 920, 1220, 1350, 1380, 1380, 1590, 1630, 1630, 1800, 1900], hi: [1200, 2500, 2500, 2300, 2200, 2700, 3300, 3300, 3300, 3300, 2900, 2600]};
const G64 = CFM64.c.map((v, i) => { const m = M.shift(CFM64.end, i - CFM64.c.length + 1), z = CFM64.hi[i]; return {id: m, t: ym(m), c: [n(v, 0), '계약 시세', 'CFM', CFM64.url, v, v], s: [n(z, 0), '소량 거래의 최고가', 'CFM', CFM64.url, z, z]}; });
// 갱신으로 새로 들어온 달은 표 아래에 이어 붙인다
const g64p = () => [...G64, ...[...D('paircap')].filter((r) => r.size === '64GB' && r.month > last(G64).id).sort(by('month')).map((r) => ({id: r.month, t: ym(r.month), c: [n(r.contract, 0), '월간 시세', ...r.src[0]], s: [r.lo === r.hi ? n(r.lo, 0) : `${n(r.lo, 0)}~${n(r.hi, 0)}`, md(r.spot_date), ...last(r.src)]}))];
// 2026년 4월까지의 계약가는 보고서의 달별 값(board.js의 KW)을 넣는다
const g64r = () => { const at = new Map(g64p().map((r) => [r.id, r])); repM(KW, KW.c64).forEach(({m, v}) => { const r = at.get(m) || {id: m, t: ym(m)}; if (!r.c) at.set(m, {...r, c: [n(v, 0), '월별 값', ...KW.src]}); }); return [...at.values()].sort(by('id')); };
// 세 달 평균인 값의 기간: '8~10월'
const span3m = (m) => `${+M.shift(m, -2).slice(5)}~${+m.slice(5)}월`;
// 신호에 적힌 값 가운데 세 달 평균인 것은 그렇다고 밝혀 적는다
const sigVal = (r) => (r.wait ? waitSay(r) : keyOf(r) === 'inv' ? `${r.value}(1년 전 대비, 3개월 평균)` : keyOf(r) === 'cap' || keyOf(r) === 'export' ? `${r.value}(3개월 평균)` : r.value);
// 주가 고점 무렵의 이익 고점. calc.js의 peak_op은 바로 앞 분기부터 찾으므로, 여기서는 1년 앞 분기부터 다시 찾는다. 저장된 분기 실적은 2014년부터여서 2013년 값은 회사 발표를 적어 둔다
const OP13 = {sec: {'2013Q3': 10.16, '2013Q4': 8.31}, url: 'https://news.samsung.com/kr/%ec%82%bc%ec%84%b1%ec%a0%84%ec%9e%90-2013%eb%85%84-3%eb%b6%84%ea%b8%b0-%ec%8b%a4%ec%a0%81-%eb%b0%9c%ed%91%9c'};
const peakOps = (co) => {
  const op = new Map(Object.entries(OP13[co] || {})); D('histq').forEach((r) => op.set(r.quarter, r[`${co}_op`])); D('earnings').forEach((r) => { if ((r.kind === '실적' || r[`${co}_done`]) && num(r[`${co}_op`]) && !op.has(r.quarter)) op.set(r.quarter, r[`${co}_op`]); });
  return D('peak_op').filter((r) => r.co === co).map((r) => { const q0 = M.quarter(r.peak); let run = null, top = null, bot = null, worst = 0; for (let i = -4; i <= 10; i++) { const q = M.step(q0, i), v = op.get(q); if (!num(v)) continue; if (!run || v > run.v) run = {q, v}; const d = run.v > 0 ? v / run.v - 1 : 0; if (d < worst) { worst = d; top = run; bot = {q, v}; } } top = top || run; return {...r, top_q: top.q, top: top.v, top_chg: (top.v / r.op0 - 1) * 100, worst: worst * 100, bot_q: bot && bot.q, bot: bot && bot.v}; });
};
// 160을 넘는 달에서 선을 그림의 위쪽 끝까지만 긋는다
const cut160 = (L) => { const i = L.findIndex((r) => r.v > 160); return i < 1 ? L : [...L.slice(0, i), {t: L[i - 1].t + (160 - L[i - 1].v) / (L[i].v - L[i - 1].v), v: 160}]; };
const V = {
  // ----- 요약 -----
  gapline(box) {
    const v = window.PAGE.gapdata(), x9 = last(v.px).x, l9 = last(v.op); if (l9 && l9.x < x9) v.op.push({...l9, x: x9});
    const z = [last(v.op), last(v.px)], b0 = mi(v.base), wide = box.clientWidth >= 480, dn = z[1].v < 100, d9 = one('stock_now').asof, tail = (L) => L.filter((r) => r.x >= b0);
    const {g, h, X, Y} = lines(box, {h: wide ? 272 : 230, noend: true, mr: box.clientWidth >= 440 ? 104 : 88, top: Math.max(125, ...v.op.map((r) => r.v + 6), ...v.px.map((r) => r.v + 6)), xt: [[v.px[0].x, `${v.px[0].t.slice(2, 4)}년 ${v.px[0].t.split(' ')[1]}`], [b0, `${+v.base.slice(5)}월 말`], [x9, x9 === mi(d9) ? md(d9) : im(x9).slice(5) * 1 + '월']], area: v.op.length > 1 ? [{pts: tail(v.op), low: tail(v.px), c: 'var(--ink)', o: .11}] : [], label: `${v.year}년 영업이익 전망은 ${n(z[0].v, 0)}, 두 회사 평균 주가는 ${n(z[1].v, 0)}입니다. 이익 전망은 ${v.from ? md(v.from) : ''}, 주가는 ${ym(v.base)} 말이 100입니다.`, ticks: [0, 50, 100], names: true, fy: (x) => n(x, 0), ft: (x) => n(x, 0),
      series: [{name: '이익 전망', c: 'var(--ink)', w: 3.2, pts: v.op}, {name: '주가', c: dn ? C.dn : C.up, w: 3.2, pts: v.px}]});
    // 두 선 끝을 이어 벌어진 폭을 보여 주고, 이름 아래에 변화율을 크게 적는다
    const x = X(x9), L = [['이익 전망', z[0], 'var(--ink)'], ['주가', z[1], dn ? C.dn : C.up]].map(([t, r, c]) => ({t, r, c, y: Y(r.v)})), far = Math.abs(L[0].y - L[1].y);
    if (far > 30) g.append(G('line', {x1: x, x2: x, y1: L[0].y, y2: L[1].y, style: 'stroke:var(--ink);stroke-width:1.5;opacity:.45'}));
    if (far > 60) g.append(text(x - 11, (L[0].y + L[1].y) / 2 + 4, '벌어진 폭', 'end', 'gapt'));
    g.append(G('circle', {cx: X(b0), cy: Y(100), r: 4.5, style: 'fill:var(--paper);stroke:var(--ink);stroke-width:2.4'}));
    L.forEach((q) => g.append(G('circle', {cx: x, cy: q.y, r: 5.5, style: `fill:${q.c}`})));
    spread(L, 26, h - 44, 46).forEach((q) => g.append(text(x + 14, q.y - 8, q.t, 'start', 'gapn'), text(x + 13, q.y + 16, `${s(q.r.v - 100, 0)}%`, 'start', 'gapv')));
  },
  events(box, k) {
    const today = new Date(Date.now() + 9 * 36e5).toISOString().slice(0, 10), c = last([...D('contract')].filter((r) => r.ddr5).sort(by('month'))), e = one('cust_est', (r) => r.co === 'hyn'), q = D('cons_view').filter((r) => r.quarter), inv = one('inventory_now'), t = one('taiwan_now'), pl = last(D('plan_now')), ex = last([...D('exports')].sort(by('month'))), full = one('export_est', (r) => r.est);
    let v0; const same = (t) => { const k = t.match(/(\d)분기/); return !k || q.every((r) => r.period[5] === k[1]); }, cp = one('contract', (r) => r.month === M.shift(c.month, -1)), L = [[/고정거래가/, () => (v0.date.slice(0, 7) === c.month && cp && num(cp.ddr5) ? [`${n(c.ddr5, 2)}달러`, `이미 나왔습니다. ${+c.month.slice(5)}월의 DDR5 16Gb 계약가는 ${+cp.month.slice(5)}월의 ${n(cp.ddr5, 2)}달러${c.ddr5 === cp.ddr5 ? '와 같습니다' : `보다 ${n(Math.abs(c.ddr5 / cp.ddr5 - 1) * 100)}% ${c.ddr5 < cp.ddr5 ? '내렸습니다' : '올랐습니다'}`}.`, `${+c.month.slice(5)}월 계약가, 발표됨`] : [`${n(c.ddr5, 2)}달러`, `${+c.month.slice(5)}월의 DDR5 16Gb 계약가입니다. 이보다 낮으면 ${chipRead()[1]}`, `${+c.month.slice(5)}월 계약가`])], [/품목별/, () => (e.need ? [`${n(e.need, 0)}억 달러`, `이천·청주의 수출이 이보다 많으면 ${B} 매출이 컨센서스를 웃돌 가능성이 커집니다.`, '이천·청주 기준선'] : null)], [/삼성전자.*잠정실적/, () => (same(v0.event) && early('sec') ? [jo(early('sec').op), `이미 나왔습니다. 영업이익이 발표 전 전망 ${jo(early('sec').cons)}${early('sec').now}.`, '영업이익, 발표됨'] : same(v0.event) ? [jo(q.find((r) => r.co === 'sec').op), '영업이익 컨센서스입니다. 이보다 많은지 확인합니다.', '영업이익 컨센서스'] : null)], [/확정실적/, () => (same(v0.event) ? [jo(q.find((r) => r.co === 'hyn').op), `${B}의 영업이익 컨센서스입니다. 실적보다 투자 계획과 재고 발언이 중요합니다.`, `${B} 컨센서스`] : null)], [/산업활동/, () => { const r = D('supply').find((q) => /^국내 반도체 재고/.test(q.item)), k = r && /1년 전보다 ([\d.]+)% (증가|감소)/.exec(r.detail || ''), m0 = r && /\((\d+)월\)/.exec(r.item); return k && m0 ? [`${k[2] === '감소' ? '−' : '+'}${n(+k[1], 0)}%`, `${m0[1]}월 반도체 재고가 1년 전보다 늘어난 폭입니다. 이 사이트의 재고 신호는 반도체가 들어 있는 전자부품·컴퓨터 업종의 3개월 평균(재고 ${s(inv.inv, 0)}%, 출하 ${s(inv.ship, 0)}%)으로 판단합니다.`, `${m0[1]}월 반도체 재고`] : [`재고 ${s(inv.inv, 0)}%`, `전자부품·컴퓨터 업종의 재고 증가율(${span3m(inv.month)} 평균)이며, 출하 증가율은 ${s(inv.ship)}%입니다.`, `${span3m(inv.month)} 평균`]; }], [/수출입 동향/, () => (full ? [`${n(full.usd, 0)}억 달러`, '1~20일 증가율로 추정한 반도체 수출입니다. 이보다 적으면 분기 매출 추정이 낮아집니다. 같은 자료에 DDR5와 낸드의 계약가도 나옵니다.', '1~20일로 추정'] : null)], [/1~10일|1~20일/, () => { const k = (/1~10일/.test(v0.event) && num(ex.d10_yoy)) || !num(ex.d20_yoy) ? '10' : '20'; return [`${s(ex[`d${k}_yoy`], 0)}%`, `${+ex.month.slice(5)}월 1~${k}일 수출의 1년 전 대비 증가율입니다. 증가율이 낮아지는 속도를 봅니다.`, `${+ex.month.slice(5)}월 1~${k}일`]; }], [/난야/, () => [`${n(t.nanya, 0)}억 대만달러`, `${+t.month.slice(5)}월 매출입니다. 이보다 줄면 범용 D램의 계약가가 내렸거나 출하가 줄었을 수 있습니다.`, `${+t.month.slice(5)}월 매출`]], [/TSMC/, () => [`${s(t.tsmc_yoy, 0)}%`, `${+t.tsmc_month.slice(5)}월 매출의 1년 전 대비 증가율입니다. AI 반도체 출하가 이어지는지 확인합니다.`, `${+t.tsmc_month.slice(5)}월 매출 증가율`]], [/배당.*(매수일|기준일)/, () => { const co = v0.event.startsWith(A) ? 'sec' : 'hyn', x = one('return_view', (r) => r.co === co); return [`주당 ${won(x.dps_last)}`, `결산배당 컨센서스입니다.${x.exdate ? ` ${md(x.exdate)}이 배당락일입니다.` : ''}`, '증권사 예상']; }], [/빅테크/, () => { const z = capNeed(), r = sigOf('고점', 'capex'); return [usdE(pl.five), `스페이스X를 뺀 5곳의 ${pl.year}년 투자 전망입니다.${z && r && !r.on ? ` ${z.q}분기 투자가 ${usdE(z.v * 10)}보다 적으면 증가율이 낮아져 고점 신호가 하나 더 켜집니다.` : ''}`, `${pl.year}년 5곳 투자`]; }]];
    const items = [...D('calendar')].filter((r) => r.date >= today).sort(by('date')).slice(0, typeof k === 'number' ? k : 16).map((r) => { v0 = r; const f = L.find(([k]) => k.test(r.event)), v = f && f[1](), d = Math.round((Date.parse(r.date) - Date.parse(today)) / 864e5); return E('li', '', E('details', '', E('summary', '', E('span', `dday${d <= 3 ? ' soon' : ''}`, d ? `D-${d}` : '오늘'), E('span', 'l', b(r.event.replace('고정거래가', '계약가(고정거래가)')), sm(`${md(r.date)} ${week(r.date)}${r.certainty === '확정' ? '' : ' 무렵'}`)), v ? E('span', 'r', v[0], v[2] ? sm(v[2]) : '') : ''), E('p', '', v ? v[1] : r.why))); });
    box.replaceChildren(E('ul', 'ev', items));
  },

  peaktable(box) {
    const cy = D('cycles'), co = pick.peak, ago = (r, x) => { const k = mi(x) - mi(r.peak); return k ? `주가 고점 ${Math.abs(k)}개월 ${k > 0 ? '뒤' : '전'}` : '주가 고점과 같은 달'; };
    box.replaceChildren(...rows(box, [['주가 고점'], ['가격 상승률 정점'], ['D램 가격 고점'], ['이익 고점'], ['주가 최대 하락', 'r'], ['이익 최대 감소', 'r']], peakOps(co).map((r) => { const c = cy.find((x) => x[`${co}_peak`] === r.peak); return {c: r.open ? 'cur' : '', k: [[b(ym(r.peak)), r.open ? sm('진행 중') : ''], c ? [ym(c.mom_month), sm(`3개월 ${s(c.mom, 0)}%`)] : '–', c ? (c.px_open ? ['아직 확인되지 않음', sm(`${ym(c.px_month)}이 최고치`)] : [ym(c.px_month), sm(ago(r, c.px_month))]) : '–', [Q(r.top_q), sm(r.top_q < M.quarter(r.peak) ? '이익이 먼저 꺾임' : r.open ? `지금까지 ${s(r.top_chg, 0)}% 더 늘어남` : `${s(r.top_chg, 0)}% 더 늘어남`)], [P(r.drop, 0), sm(`${r.low_t}개월 뒤`)], r.bot_q ? (r.bot < 0 ? ['적자 전환', sm(`${Q(r.bot_q)} ${n(r.bot)}조 원`)] : [P(r.worst, 0), sm(Q(r.bot_q))]) : '아직 없음']}; }), {main: 4, min: 760}), E('p', 'note', '이익은 분기 영업이익입니다. 이익 고점은 주가 고점의 1년 전 분기부터 찾았습니다.', ...(co === 'sec' ? [' 2013년 값은 ', link('삼성전자 실적 발표', OP13.url), '에서 확인했습니다.'] : [])));
  },

  // 계산기의 결론: 2027년 영업이익과 컨센서스의 차이
  // 연도별 실적과 컨센서스
  annual(box) {
    const slim = box.clientWidth < 860, per = (r) => (r.loss ? '적자' : n(r.per));
    const make = (co) => {
      const v = yearly(co), f = (r) => (slim ? [`${r.year}년`, n(r.rev, 0), n(r.op), n(r.ni), per(r), n(r.roe, 0)] : [`${r.year}년`, n(r.rev, 0), n(r.op), n((r.op / r.rev) * 100, 0), n(r.ni), n(r.eps, 0), per(r), n(r.pbr, 2), n(r.roe, 0)]);
      const H = slim ? ['매출', '영업이익', '순이익', 'PER', 'ROE'] : ['매출', '영업이익', '이익률', '순이익', '주당순이익', 'PER', 'PBR', 'ROE'], R0 = v.filter((r) => r.real), R1 = v.filter((r) => !r.real);
      const t = table([['연도'], ...H.map((x) => [x, R])], [{c: 'grp', k: ['발표된 실적(연말 주가 기준)']}, ...R0.map(f), {c: 'grp', k: ['컨센서스(현재 주가 기준)']}, ...R1.map(f)], {tight: true});
      return E('div', '', slim ? '' : E('h3', 'cap', coName(co)), E('p', 'unit', `매출, 영업이익, 순이익은 조 원, ${slim ? '' : '주당순이익은 원, '}PER${slim ? '은' : '과 PBR은'} 배, ${slim ? '' : '이익률과 '}ROE는 %입니다.`), t);
    };
    const L = (slim ? [pick.yco] : ['sec', 'hyn']).map(make), nv = (c, t) => link(t, `https://stock.naver.com/domestic/stock/${c}/info/consensus`);
    box.replaceChildren(slim ? chooser(box, 'annual', '회사', [['sec', A], ['hyn', B]], 'yco') : '', E('div', slim ? '' : 'g2', L),
      E('p', 'note', '발표된 실적은 ', link('삼성전자', 'https://images.samsung.com/kdp/ir/financial-info/2025/2025_con_quarter04_soi.pdf'), '와 ', link('SK하이닉스', 'https://news.skhynix.co.kr/presscenter/business-results-2024'), '의 공시입니다. 컨센서스의 매출과 영업이익은 에프앤가이드 집계이며, 순이익과 PER, ROE는 그 값으로 직접 계산했습니다. 매출 컨센서스를 확인하지 못한 해는 비워 두었습니다.', ...(() => { const v = [...new Set(D('cons').filter((r) => /증가율/.test(r.note || '') && !r.period.includes('Q')).map((r) => r.period))].sort(); return v.length ? [` ${v.join('년과 ')}년의 영업이익은 보도된 증가율로 계산한 값입니다.`] : []; })(), slim ? '' : ' 앞으로의 PBR은 그해까지 벌 이익을 모두 더한 순자산으로 나눈 값이며, 돌려줄 돈은 빼지 않았습니다.'),
      E('p', 'note', '네이버증권의 종목분석과 리서치에서 더 많은 항목과 증권사 보고서를 볼 수 있습니다: ', nv('005930', A), ', ', nv('000660', B), '.'));
  },
  // 휴대폰에서 조절 막대를 움직이는 동안 위쪽에 계속 보이는 결과
  livesim(box) { const r = solve(), f = (v) => b(`${n(Math.abs(v - 1) * 100)}% ${v < 1 ? '부족' : '남음'}`); box.replaceChildren(E('span', '', 'D램', E('br'), '수급'), E('span', '', '2027년', f(r.a.fill)), E('span', '', '2028년', f(r.b.fill))); },
  track(box) {
    box.replaceChildren(...rows(box, [['예측 항목'], ['처음 적은 값', 'r'], ['지금 계산값', 'r'], ['컨센서스', 'r'], ['실제', 'r'], ['채점일', 'nw']], D('track_view').map((r) => [[b(r.item), sm(`${per(r.period)}, ${r.how}`)], [jo(r.est), sm(md(r.made))], r.actual && box.clientWidth < 700 ? [jo(r.now_est), sm(`실제 ${jo(r.actual)}`)] : jo(r.now_est), jo(r.now_cons), r.actual ? [b(jo(r.actual)), sm('오차 ', P(r.err))] : '발표 전', r.actual ? [md(r.done), r.cons_err !== null ? sm('컨센서스 오차 ', P(r.cons_err)) : ''] : `${md(r.due)} 무렵`]), {main: 2, side: 5, sidel: '채점 '}));
  },
  peers(box) {
    const v = [...D('peers')].sort(by('order')), mx = Math.max(...v.map((r) => r.krw)), cv = D('cons_view').filter((r) => r.quarter), col = {sec: C.a, hyn: C.b}, slim = box.clientWidth < 760, next = (r) => { const c = cv.find((x) => x.co === r.id); return c ? `컨센서스 매출 ${n(c.rev)}조 원, 영업이익 ${n(c.op)}조 원${r.id === 'sec' ? '(회사 전체)' : ''}` : r.next || '–'; };
    box.replaceChildren(...rows(box, [['업체'], ['매출(조 원)'], ['영업이익률', 'r'], ['매출총이익률', 'r'], ['다음 분기 전망'], ['출처', 'nw']], v.map((r) => { const u = E('u', ''), own = /원$/.test(r.rev) ? '' : r.rev; u.style.width = `${Math.max(3, (r.krw / mx) * 110)}px`; u.style.background = col[r.id] || C.c3; return [[b(r.name), sm(slim && own ? `${r.period}, ${own}` : r.period)], slim ? n(r.krw, 1) : [E('span', 'ib', u, b(n(r.krw, 1))), own ? sm(own) : ''], num(r.opm) ? `${n(r.opm)}%` : '–', num(r.gpm) ? `${n(r.gpm)}%` : '–', next(r), src(r)]; }), {main: 1, side: 2, sidel: '영업이익률 ', min: 760, w: [15, 23, 11, 12, 26, 13]}), E('p', 'note', '삼성전자는 반도체 부문이며 파운드리가 들어 있습니다. 원화 금액은 보도된 환산액이거나 보도에 나온 환율로 계산한 값입니다. 마이크론과 샌디스크의 이익률은 일회성 항목을 뺀 기준입니다.'));
  },
  asp(box) {
    const v = [...D('asp')].sort(by('order')); box.replaceChildren(...rows(box, [['회사'], ['최근 분기 출하'], ['최근 분기 평균 가격'], ['다음 분기 출하 계획'], ['출처', 'nw']], ['D램', '낸드'].flatMap((p) => [{c: 'grp', k: [p]}, ...v.filter((r) => r.product === p).map((r) => [b(r.name), r.bit, r.price, r.plan || '–', link(r.name === '마이크론' ? '회사 발표문' : '실적 발표 전문', r.url)])]), {main: 2, side: 1, sidel: '출하 ', w: [18, 23, 23, 22, 14]}));
  },
  mufacts(box) { const v = [...D('mufacts')].sort(by('order')); box.replaceChildren(facts(v, false, box.clientWidth >= 700), E('p', 'note', '출처: ', link(`마이크론 실적 발표문, ${md(v[0].asof)}`, v[0].url), '. 이익률은 일회성 항목을 뺀 기준입니다.')); },
  lta(box) {
    const v = [...D('lta')].sort(by('order')), c = one('durable', (r) => r.id === '03'), ask = (r) => (c && c[r.id] ? c[r.id] : '–'), K = [['체결 현황', 'count'], ['계약 물량', 'volume'], ['가격 조건', 'price'], ['선수금과 예치금', 'deposit']], from = () => (c ? link(`${c.source}, ${md(c.asof)}`, c.url) : '');
    if (box.clientWidth < 700) box.replaceChildren(list([['회사'], ...K.map(([t]) => [t]), ['중국 고객사의 축소 요구'], ['출처']], v.map((r) => [b(r.name), ...K.map(([, k]) => r[k] || '–'), ask(r) === '–' ? '–' : [ask(r), ' (', from(), ')'], srcs(r)]), {say: 1}));
    else box.replaceChildren(table([['조건'], ...v.map((r) => [r.name])], [...K.map(([t, k]) => [b(t), ...v.map((r) => r[k] || '–')]), ...(c ? [[[b('중국 고객사의 축소 요구'), sm(from())], ...v.map(ask)]] : []), [b('출처'), ...v.map((r) => srcs(r))]], {w: [17, 27, 27, 29]}));
  },

  // ----- 주가 -----
  mkt(box) { const k = one('mkt'), v = [[A, k.sec, C.a], [B, k.hyn, C.b], ['코스피 지수', k.kospi, C.c3], ['두 회사를 뺀 코스피 시가총액', k.ex, C.c3]], mx = Math.max(...v.map((r) => Math.abs(r[1]))); box.replaceChildren(E('h3', 'cap', `${ym(k.base)} 말부터 ${md(k.asof)}까지의 변화율`), bars(v.map(([t, x, c]) => ({name: t, w: (Math.abs(x) / mx) * 100, c, val: P(x, 0)})), {bl: box.clientWidth < 560 ? '112px' : '220px', br: '52px'}), E('p', 'note', `코스피 시가총액에서 두 회사가 차지하는 비중은 같은 기간 ${n(k.w0, 0)}%에서 ${n(k.w1, 0)}%로 ${k.w1 < k.w0 ? '낮아졌습니다' : '높아졌습니다'}.`)); },
  // 본문의 표에 없는 주당 이익과 순자산, 배당수익률
  valuation(box) {
    const v = D('valuation'), pd = [...new Set(v.map((r) => r.period))], K = [['PER', '배', (r) => n(r.per)], ['ROE', '%', (r) => n(r.roe, 0)], ['주당순이익', '원', (r) => n(r.eps, 0)], ['주당순자산', '원', (r) => n(r.bps, 0)], ['배당수익률', '%', (r) => { const z = num(r.dy) ? r : v.filter((x) => x.co === r.co && num(x.dy)).sort((p, q) => (p.period < q.period ? 1 : -1)).find((x) => x.period !== 'ttm'); return z ? [n(z.dy), z === r ? '' : sm(`${z.period}년 배당`)] : '–'; }]]; if (!pd.includes(pick.val)) pick.val = pd[0]; const g = COS.map(([co]) => v.find((r) => r.co === co && r.period === pick.val));
    box.replaceChildren(chooser(box, 'valuation', '기간', pd.map((p) => [p, /^\d{4}$/.test(p) ? `${p}년` : '최근 1년']), 'val'), table([[''], [A, 'r'], [B, 'r']], K.map(([t, u, f]) => [un(t, u), ...g.map((r) => (r ? f(r) : '–'))]), {cls: 'vt', w: [32, 34, 34]}));
  },
  returns(box) {
    const y9 = one('returns').year, L = pair([[`${y9}년 주당배당금 전망`, (r) => [won(r.dps), sm(`주가의 ${n(r.dy)}%`)]], ['결산배당 전망', (r) => [won(r.dps_last), sm(`기준일 ${r.record}`)]], ['받으려면', (r) => { const x = lastBuy(r.id || r.co); return x ? `${md(x.date)}까지 산 주식에 지급됩니다` : gone(r.id || r.co) ? '받을 주식이 이미 정해졌습니다' : `${String(r.record).replace(/\(예상\)$/, '')} 무렵에 가지고 있는 주식에 지급됩니다`; }, null, 'txt'], ['다음에 확인할 점', (r) => r.next, null, 'txt'], ['배당 전망의 출처', (r) => (r.dps_by && r.dps_by[0] === r.dps ? link(`에프앤가이드 ${md(r.dps_by[1])} 집계`, r.dps_by[2]) : link(`${md(r.asof)} 기사`, r.url)), null, 'txt'], ['환원 계획의 출처', (r) => link(`${md(r.asof)} 기사`, r.url), null, 'txt']], 'return_view');
    box.replaceChildren(...(box.clientWidth < 640 ? pairs(box, L) : [table([[''], [A], [B]], L.map((r) => r.slice(0, 3)), {w: [28, 36, 36]})]));
  },
  // 신용평가사가 계산한 이익과 컨센서스. 증권사 전망이 끝난 해에는 지금 주가에 담긴 이익(영업이익으로 바꾼 값)과 견준다
  agency(box) {
    const v = D('agency_view'), {co} = v[0], cons = (y) => (one('cons', (r) => r.co === co && r.period === y) || {}).op, ys = Object.keys(v[0].op).sort(), mx = Math.max(...ys.map((y) => cons(y) || 0), origin(co).late / (origin(co).b.ni_ratio / 100));
    const g = (y) => { const L = [...(cons(y) ? [['증권사 컨센서스', cons(y), 'var(--c3)']] : []), ...v.map((r) => [`${r.name} 시나리오`, r.op[y], null]), ...(+y === YR().n ? [['지금 주가에 담긴 이익', origin(co).late / (origin(co).b.ni_ratio / 100), null, 'hit']] : [])], e = hbars(co, '', L.map(([t, x, col, k]) => ({name: t, w: (x / mx) * 100, c: col, val: `${n(x)}조 원`, k})), {bl: '124px', br: '88px'}); e.firstChild.replaceWith(E('h3', 'cap', `${y}년`)); return e; };
    box.replaceChildren(E('p', 'unit', `${co === 'sec' ? A : B} 영업이익, 단위: 조 원`), E('div', box.clientWidth >= 860 ? 'g3' : 'stackv', ys.map(g)));
  },
  // 자기자본을 사업에 쓰는 자본과 순현금으로 나눈다
  payeq(box) {
    const L = COS.map(([co]) => { const v = plans(co).slice(0, 3), eq = (y) => (one('annual', (x) => x.co === co && x.year === y) || {}).eq, h = D('payhist').filter((x) => x.co === co && num(x.cash) && eq(x.year)).sort(by('year')).pop(); return {co, v: [...(h ? [[`${h.year}년 말`, eq(h.year), h.cash, '실적']] : []), ...v.map((x) => [`${x.pct}% 환원`, x.eq, x.cash, `${x.year}년 말`])]}; }), mx = Math.max(...L.flatMap((x) => x.v.map((y) => y[1])));
    box.replaceChildren(key2('사업에 쓰는 자본', '순현금'), E('div', box.clientWidth >= 760 ? 'g2' : 'stackv', L.map((x) => hbars(x.co, '', x.v.map(([t, e, c, u]) => ({name: t, sub: u, w: ((e - c) / mx) * 100, w2: (c / mx) * 100, val: [`${n(e, 0)}조 원`, sm(`순현금 ${n(c, 0)}조 원`)]})), {bl: '84px', br: '112px'}))));
  },
  payroe(box) { const y = plans('sec')[0].year; grid4(box, 'payroe', 'payo', () => 'ROE', ['fc', 'in'], (co, k, p) => `${n(plans(co).find((r) => r.pay === p)[k === 'fc' ? 'roe28' : 'roe'])}%`, (co, k) => (k === 'fc' ? [`${y}년`, sm('증권사 전망')] : [`${y + 1}년 이후`, sm('주가에 담긴 이익')])); },
  payvs(box) {
    const [a, c] = ['sec', 'hyn'].map((k) => plans(k)), z = (v) => v.find((r) => r.pay === 'full');
    box.replaceChildren(E('div', '', E('h3', '', '요구수익률을 낮추는 이유'), E('p', '', `돈을 일찍 돌려받을수록 먼 미래의 이익에 덜 기대게 됩니다. 요구수익률이 1%포인트 바뀔 때 계산한 가치는 환원 비율이 ${T.ratio2()}이면 ${A} ${n(a[0].swing)}%, ${B} ${n(c[0].swing)}% 움직이고, 100%이면 ${n(z(a).swing)}%와 ${n(z(c).swing)}%만 움직입니다. 현금을 낮은 이자로 쌓아 둔다는 우려도 줄어듭니다.`)), E('div', '', E('h3', '', '요구수익률을 높이는 이유'), E('p', '', `안전한 현금이 나가면 실적이 크게 변하는 사업의 비중이 커집니다. ${one('returns').year}년 몫을 모두 돌려준 뒤의 순현금은 시가총액의 ${n(a[0].w, 0)}%와 ${n(c[0].w, 0)}%로 계산됩니다. 이 현금을 빼면 사업만의 요구수익률은 ${n(a[0].kbiz)}%와 ${n(c[0].kbiz)}%로, 회사 전체의 ${rt(a[0].rate)}와 ${rt(c[0].rate)}보다 높습니다.`)));
  },
  // 번 현금의 사용처: 설비투자 비율의 변화, 다음 해의 쓰임새
  paycash(box) {
    const wide = box.clientWidth >= 760, v = ['sec', 'hyn'].map((k) => ({...one('paycash', (r) => r.co === k), r: one('returns', (r) => r.id === k)})), T3 = [['설비투자', 'capex', 'var(--c3)'], ['주주환원', 'back', ''], ['남는 현금', 'rest', 'lt']], {r} = v[0], pc = (x) => (x.capex / x.ocf) * 100, mx = Math.max(...v.flatMap((x) => [...x.r.cx.map((y) => y[1]), pc(x)]));
    box.replaceChildren(E('p', 'unit', '영업으로 번 현금 가운데 설비투자에 쓴 비율. 빗금은 전망입니다.'), E('div', wide ? 'g2' : 'stackv', v.map((x) => hbars(x.co, '', [...x.r.cx.map(([t, y]) => ({name: t, w: (y / mx) * 100, val: `${n(y)}%`})), {name: `${x.year}년`, w: (pc(x) / mx) * 100, val: `${n(pc(x))}%`, k: 'fc'}], {bl: '118px', br: '60px'}))), E('h3', 'cap gap28', `${v[0].year}년에 버는 현금을 쓰는 곳(전망)`), E('div', wide ? 'g2' : 'stackv', v.map((x) => hbars(x.co, `영업으로 버는 현금 ${n(x.ocf, 0)}조 원`, T3.map(([t, k, c]) => ({name: t, w: (x[k] / x.ocf) * 100, c: c.startsWith('var') ? c : null, lt: c === 'lt', val: [`${n((x[k] / x.ocf) * 100, 0)}%`, sm(`${n(x[k], 0)}조 원`)]})), {bl: '84px', br: '80px'}))),
      E('p', 'note', `환원 비율이 ${T.ratio2()}이면 설비투자가 10조 원 늘 때 환원은 ${n(r.ratio / 10, 0)}조 원 줄어듭니다. 설비투자 전망은 `, link(`${v[0].r.capex_by} 보고서`, v[0].r.capex_url), `(${A})와 `, link(`${v[1].r.capex_by} 보고서`, v[1].r.capex_url), `(${B})에서 옮겼고, 지난 비율은 분기보고서의 현금흐름표로 계산했습니다(`, link(A, v[0].r.cx_url), ', ', link(B, v[1].r.cx_url), '). 잉여현금흐름은 ', ...fcfsrc(), '의 전망을 지금 이익 전망에 맞춰 계산했습니다.'));
  },
  // 자사주: 같은 금액으로 없앨 수 있는 주식은 주가에 따라 달라진다
  paybuy(box) {
    const L = ['sec', 'hyn'].map((k) => plans(k)[0]), f = (r, up) => { const x = (sum(r.own) / 2 / (r.cap * (1 + up))) * 100; return [`${n(x)}%`, sm(`주당순이익 ${s((1 / (1 - x / 100) - 1) * 100, 0)}%`)]; };
    box.replaceChildren(table([['매입 가격'], [A, 'r'], [B, 'r']], [[-.2, '20% 낮을 때'], [0, '지금 주가'], [.2, '20% 높을 때'], [.5, '50% 높을 때']].map(([u, t]) => ({c: u ? '' : 'cur', k: [b(t), f(L[0], u), f(L[1], u)]})), {cls: 'vt', w: [28, 36, 36]}), (() => { const p = one('relval', (r) => r.id === 'pref'); return p ? E('p', 'note', `${A} 우선주는 보통주보다 ${n(p.value)}% 싸게 거래됩니다(${md(p.asof)} 보도). 같은 금액으로 우선주를 사면 보통주보다 ${n((1 / (1 - p.value / 100) - 1) * 100, 0)}% 많은 주식을 없앨 수 있고, 두 주식의 배당금이 거의 같아 앞으로 줄 배당도 그만큼 더 줄어듭니다.`) : ''; })());
  },
  // 다른 메모리 회사의 환원 기준
  paypeer(box) {
    const me = D('returns').slice().sort(by('order')).map((r) => [b(r.name), r.policy, `${r.year}년 ${r.lo === r.hi ? `약 ${n(r.lo, 0)}` : `${n(r.lo, 0)}~${n(r.hi, 0)}`}조 원을 계획했고, 이 가운데 ${n(r.done, r.done % 1 ? 1 : 0)}조 원을 집행했거나 확정했습니다.`, link(`${md(r.asof)} 기사`, r.url)]);
    box.replaceChildren(...rows(box, [['회사'], ['환원 기준'], ['최근 환원'], ['출처', 'nw']], [...me, ...[...D('paypeer')].sort(by('order')).map((r) => [b(r.name), r.policy, r.recent, srcs(r)])], {main: 1, w: [15, 24, 45, 16]}));
  },
  payrule(box) { box.replaceChildren(facts(D('payrule').filter((r) => !/^bb/.test(r.id)).sort(by('order')), true, box.clientWidth >= 700)); },
  flows(box) {
    const f2 = [...D('flow2')].sort(by('order')), y = f2.find((r) => r.sec), et = f2.find((r) => r.both), L = [...(y ? [[[b(y.item.replace(/^올해/, `${y.asof.slice(0, 4)}년`)), sm(y.note, ' 출처: ', link(`${y.source}, ${md(y.asof)}`, y.url), '.')], y.sec, y.hyn]] : []), ...pair([['최근 순매도', (r) => [`${n(r.sell)}조 원`, sm(`${md(r.sell_from)}부터 ${md(r.sell_to)}까지`)]], ['최근 순매도를 확인한 기사', (r) => link(`${md(r.sell_to)} 기사`, r.url), null, 'txt']], 'flows')];
    box.replaceChildren(...(box.clientWidth < 640 ? pairs(box, L) : [table([[''], [A], [B]], L.map((r) => r.slice(0, 3)), {w: [28, 36, 36]})]), et ? E('p', 'note', b(et.item), ` ${et.both}입니다. ${et.note} 출처: `, link(`${et.source}, ${md(et.asof)}`, et.url), '.') : '');
  },
  rel(box) {
    const r = one('rel_ratio'), v = [...D('relval')].sort(by('order')), p = v.filter((x) => x.id.startsWith('per')), f = one('flows', (x) => x.id === 'hyn'), slim = box.clientWidth < 700, each = p.map((x) => E('span', {style: 'display:block'}, `${x.name} ${n(x.value)}배`)), pv = p.map((x) => x.value);
    box.replaceChildren(...rows(box, [['비교 대상'], ['지금 값'], ['과거와 비교'], ['출처', 'nw'], ...(slim ? [['종목별 값']] : [])], [[b(`${A}와 ${B}의 주가 비율`), `${n(r.ratio)}%`, `2010년 이후 하위 ${n(Math.max(1, r.pct), 0)}% 수준입니다. 비율이 12개월 평균보다 낮았던 달에도 6개월 뒤에는 중앙값으로 ${n(Math.abs(r.low6))}% 더 ${r.low6 < 0 ? '낮아졌으므로' : '높아졌으므로'}, 낮다는 이유만으로 되돌아온다고 보기는 어렵습니다.`, '종가로 계산'], [b(`${B} ADR과 국내 주가`), `ADR이 ${s(f.adr)}%`, `${md(f.adr_asof)} 종가 기준입니다. 국내 주식을 ADR로 바꾸는 물량과 절차에 제한이 있어 차이가 오래 이어지고 있습니다. 차이가 줄면 미국 투자자의 수요가 약해졌거나, 전환이 늘었거나, 국내 주가가 더 많이 올랐을 수 있습니다.`, '종가로 계산'], ...v.filter((x) => !x.id.startsWith('per')).map((x) => [b(x.name), `${n(x.value, x.value % 1 ? 1 : 0)}${x.unit}`, x.note, src(x)]), [b('12개월 선행 PER'), slim ? `${n(Math.min(...pv))}~${n(Math.max(...pv))}배` : each, `${['', '한', '두', '세', '네', '다섯'][p.length]} 종목 모두 이익이 크게 줄 것이라고 가정한 가격입니다.${mi(asof().slice(0, 7)) - mi(PER0.m) < 12 ? ` ${+PER0.m.slice(5)}월 말에는 ${A} ${n(PER0.sec)}배, ${B} ${n(PER0.hyn)}배였습니다.` : ''} PER은 이익이 가장 많을 때 가장 낮게 나오기 쉬우므로 저평가의 근거로만 쓰기는 어렵습니다.`, [...new Map(p.map((x) => [x.url, x])).values()].flatMap((x, i) => [i ? ', ' : '', link(`${x.source} ${md(x.asof)}`, x.url)]), ...(slim ? [each] : [])]].map((k) => (slim && k.length < 5 ? [...k, '–'] : k)), {main: 1, min: 700, w: [20, 18, 49, 13]}));
  },

  // 전 분기 대비 변화율 표: 앞의 두세 줄은 통계, D램의 마지막 줄은 보도된 공급가 인상률
  pxdir(box) {
    const dram = box.dataset.k === 'dram', K = dram ? [['module', '모듈 수출 단가', '관세청'], ['dram_px', 'D램 수출물가', '한국은행']] : [['nand_px', '낸드 수출물가', '한국은행, 대표'], ['ssd_px', '기억장치 수출물가', '한국은행, SSD 포함'], ['ssd', 'SSD 수출 단가', '관세청']], z = K.map(([k]) => pxLast(k).quarter).sort().pop(), qs = [3, 2, 1, 0].map((i) => M.step(z, -i)), at = (k, q) => pxRows(k).find((r) => r.quarter === q), part = K.map(([k]) => at(k, z)).map((r) => (r && r.months < 3 ? pxMon(r) : '')), same = part.every((x) => x === part[0]), one1 = qs.every((q) => q.slice(0, 4) === z.slice(0, 4)), v = (r) => (r ? E('span', r.chg > .05 ? 'up' : r.chg < -.05 ? 'dn' : '', s(r.chg)) : '–');
    const L = K.map(([k, t, u], j) => ({c: !dram && j ? 'aux' : '', k: [[b(t), sm(u)], ...qs.map((q) => { const r = at(k, q); return [v(r), !same && r && r.months < 3 ? sm(pxMon(r)) : '']; })]}));
    if (dram && D('supplypx').length) L.push({c: 'aux', k: [[b(`${A} 공급가`), sm('전자신문 보도')], ...qs.map((q) => { const r = one('supplypx', (x) => x.quarter === q); return r ? E('span', 'up', `${r.about ? '약 ' : ''}${s(r.pct, 0)}`) : '–'; })]});
    box.replaceChildren(table([[one1 ? `${z.slice(0, 4)}년` : '지표'], ...qs.map((q, i) => [[one1 ? `${q[5]}분기` : qx(q), i === 3 && same && part[0] ? sm(part[0]) : ''], 'r'])], L, {cls: 'pxd', w: [31, 17.25, 17.25, 17.25, 17.25]}));
  },
  // 용도별 분기 전망: 최근에 끝난 분기부터 세 분기
  usefc(box) {
    const done = D('earnings').filter((r) => r.kind === '실적').map((r) => r.quarter).sort().pop(), qs = [0, 1, 2].map((i) => M.step(done, i)), at = (i, q) => one('usefc', (r) => r.item === i && r.quarter === q), date = (t) => (t.length > 7 ? md(t) : `${+t.slice(5)}월`);
    const cell = (r) => (r ? [b(useVal(r)), sm(date(r.asof)), r.prev ? sm(`이전 ${r.prev}`) : '', otherOrg(r) ? sm(r.org.replace('리서치', '')) : ''] : E('span', 'no', '확인 안 됨'));
    box.replaceChildren(table([[E('span', 'nw', '전 분기보다')], ...qs.map((q) => [[E('span', 'nw', `${q[5]}분기`), sm(`${q.slice(0, 4)}년`)]])], USE.map(([k, t]) => ({c: ['dram', 'nand'].includes(k) ? 'tot' : '', k: [b(t), ...qs.map((q) => cell(at(k, q)))]})), {cls: 'uf', w: [25, 25, 25, 25]}));
  },
  usefcsrc(box) { box.replaceChildren(E('dl', 'usrc', USE.flatMap(([k, t]) => { const v = [...D('usefc')].filter((r) => r.item === k).sort(by('quarter')); return v.length ? [E('dt', '', t), E('dd', '', v.flatMap((r, i) => [i ? ', ' : '', `${qx(r.quarter)} `, ...cites(r.src)]))] : []; }))); },
  pxline(box) {
    const K = [['dram_px', 'D램', C.g[0]], ['nand_px', '낸드', C.g[2]], ['ssd_px', 'SSD', C.c3]], v = D('monthly').filter((r) => r.month >= '2016-01'), pk = D('px_peak').filter((r) => r.win < 3);
    lines(box, {h: innerWidth >= 1140 ? 340 : 280, label: '낸드, SSD, D램 수출물가지수', zero: true, names: true, ft: (x) => n(x, 1), marks: pk.map((r) => ({x: mi(r.month), v: r.value, c: K.find(([k]) => k === r.key)[2]})), series: K.map(([k, t, c]) => ({name: t, c, w: k === 'ssd_px' ? 2 : 2.5, dash: k === 'ssd_px' ? '6 4' : 0, pts: pts(v, k)}))});
  },
  pxpeak(box) {
    const v = D('px_peak'), W = [...new Set(v.map((r) => r.win))], f = (r) => (r.open ? [b(`${+r.month.slice(5)}월`), sm('아직 상승 중')] : b(r.win ? `${+r.month.slice(5)}월` : `${r.month.slice(2, 4)}년 ${+r.month.slice(5)}월`));
    box.replaceChildren(table([['상승기'], ['낸드'], ['SSD'], ['D램']], W.map((w) => { const L = v.filter((r) => r.win === w); return [w === 3 ? [`${L[0].month.slice(0, 4)}년`, sm('이번 상승기')] : L[0].name, ...['nand_px', 'ssd_px', 'dram_px'].map((k) => f(L.find((r) => r.key === k)))]; }), {cls: 'pk', w: [31, 23, 23, 23]}));
  },
  ladder(box) {
    const v = ladderRows(), mx = Math.max(...v.map((r) => Math.abs(r.chg))), W = {현물: '유통 시장의 현물가', 계약: '대형 고객과의 계약가', 수출: '수출 단가'}, sp = new Map(D('spot_now').map((r) => [r.item, r.ref_date ? Math.round((day(r.date) - day(r.ref_date)) / 7) : 0])), slim = box.clientWidth < 640, nm = (r) => r.name.replace('PC용 DDR5', '소비자용 DDR5');
    const info = (r) => (r.value ? `${n(r.value, r.d)}달러, ${r.asof.length === 7 ? `${+r.asof.slice(5)}월` : md(r.asof)}` : `${Q(r.asof)}, ${r.sub}`), chg = (r) => (r.rough ? E('span', r.chg < 0 ? 'dn' : 'up', `약 ${s(r.chg, 0)}%`) : r.lo !== undefined ? E('span', r.chg < 0 ? 'dn' : 'up', `${s(r.lo, 0)}~${n(r.hi, 0)}%`) : P(r.chg)), base = (r, g) => { const w = [...sp].find(([k]) => r.name.includes(k.slice(0, 8)) && g === '현물'); return !w ? r.basis : w[1] ? `${w[1]}주 전보다` : '비교할 값 없음'; };
    if (slim) { box.replaceChildren(E('ul', 'rl', Object.keys(W).flatMap((g) => [E('li', 'rg', W[g]), ...v.filter((r) => r.group === g).map((r) => E('li', '', E('div', 'rw', E('span', 'l', b(nm(r)), sm(info(r))), E('span', 'r', b(chg(r)), sm(base(r, g))))))]))); return; }
    box.replaceChildren(...Object.keys(W).map((g) => E('div', {style: 'margin-bottom:24px'}, E('h3', {style: 'border-bottom:1px solid var(--line);padding-bottom:7px;margin-bottom:6px'}, W[g]), v.filter((r) => r.group === g).map((r) => { const l = E('span', {style: `position:absolute;top:0;bottom:0;border-radius:${r.chg < 0 ? '3px 0 0 3px' : '0 3px 3px 0'};background:${r.chg < 0 ? 'var(--d3)' : 'var(--u3)'};width:${(Math.abs(r.chg) / mx) * 46}%;${r.chg < 0 ? 'right:54%' : 'left:46%'}`}); return E('div', {class: 'bar', style: '--bl:190px;--br:108px'}, E('span', '', nm(r), sm(info(r))), E('div', {style: 'position:relative;height:16px'}, E('span', {style: 'position:absolute;left:46%;right:auto;top:-9px;bottom:-9px;width:1px;background:var(--line)'}), l), E('span', '', chg(r), sm(base(r, g)))); }))));
  },

  // ----- 수출 -----
  itemtable(box) { box.replaceChildren(table([['전 분기 대비'], ['단가', 'r'], ['물량', 'r']], D('cust_items').filter((r) => !r.group).map((r) => [b(r.name), P(r.pq, 0), P(r.wq, 0)]), {cls: 'vt', w: [40, 30, 30]})); },
  check(box) {
    const v = D('cust_check'), L = [['수출 단가', 'price'], ['계산에 쓴 가격', 'price_set'], ['수출 물량', 'vol'], [`${A} 출하 전망`, 'sec'], [`${B} 출하 전망`, 'hyn']];
    box.replaceChildren(E('h3', 'cap', '실적 계산의 가정과 비교'), table([['전 분기 대비'], ...v.map((r) => [r.name, 'r'])], L.map(([t, k]) => [t, ...v.map((r) => P(r[k], 0))])), E('p', 'note', '고용량 제품의 비중이 바뀌어도 수출 단가가 움직이므로 계약가 상승률과 정확히 같지는 않습니다.'));
  },
  cty(box) { box.replaceChildren(...rows(box, [['나라'], ['수출액', 'r'], ['비중', 'r'], ['1년 전 대비', 'r'], ['3개월 전 대비', 'r'], ['주요 품목']], D('cust_cty').map((r) => [b(r.country), `${n(r.usd, r.usd < 10 ? 1 : 0)}억 달러`, `${n(r.share)}%`, P(r.yoy, 0), P(r.chg3, 0), r.top]), {main: 1, side: 3, sidel: '1년 전보다 ', sub: 2, subl: '비중 ', cut: 6, unit: '곳'})); },

  sim(box) { const r = solve(), v = [['2026년', r.f0], ['2027년', r.a.fill], ['2028년', r.b.fill]].map(([k, f]) => [k, (f - 1) * 100]), m = Math.max(6, ...v.map((x) => Math.abs(x[1]))); cols(box, {h: 230, max: 84, noax: true, sign: true, ticks: [Math.min(0, ...v.map((x) => -x[1])) * 1.3, Math.max(m * .5, ...v.map((x) => -x[1])) * 1.2], label: 'D램 공급의 과부족', fl: (x) => `${x < 0 ? '부족' : '남음'} ${n(Math.abs(x))}%`, lab: 'all', rows: v.map(([k, x], i) => ({x: k, v: [-x], lab: `${x < 0 ? '부족' : '남음'} ${n(Math.abs(x))}%`, g: i > 0, now: !i, t: k, tip: [[x < 0 ? '수요보다 부족' : '수요보다 남음', `${n(Math.abs(x))}%`]]}))}); },
  houses(box) {
    const Y2 = ['27', '28'], pc = (r, k) => r[`${k}t`] || (num(r[k]) ? `${s(r[k], r[k] % 1 ? 1 : 0)}%` : '–'), v = (r, y) => { const w = r[`b${y}`], g = gapOf(r, y), a = num(g) ? `${n(Math.abs(g), g % 1 ? 1 : 0)}%` : ''; return !w ? '–' : w === '균형' ? [w, a ? sm(`${a} ${g < 0 ? '부족' : '남음'}`) : ''] : E('span', w === '부족' ? 'up' : 'dn', a ? `${w} ${a}` : w); };
    const cnt = (p) => (!p.n ? '–' : [['부족', p.lack], ['균형', p.even], ['과잉', p.over]].filter((x) => x[1]).flatMap((x, i, v) => [E('span', '', x.join(' ') + (i < v.length - 1 ? ',' : '')), ' '])), KD = ['메모리 회사', '조사기관', '해외 증권사', '국내 증권사'], used = (r) => inTime(r) && !!(r.b27 || r.b28), L = [...D('houses')].sort((x, y) => used(y) - used(x) || (x.asof < y.asof ? 1 : x.asof > y.asof ? -1 : 0));
    box.replaceChildren(table([['기관 종류'], ['2027년'], ['2028년']], [...KD.map((k) => [b(k), ...Y2.map((y) => cnt(poll(y, (r) => kindOf(r) === k)))]), {c: 'sum', k: ['합계', ...Y2.map((y) => cnt(poll(y)))]}], {cls: 'hk'}), E('h3', 'cap', '기관마다 밝힌 전망'), ...rows(box, [['기관'], ['2027년', 'r'], ['2028년', 'r'], ['핵심 견해'], ['2027년 수요', 'r'], ['2027년 공급', 'r'], ['2028년 수요', 'r'], ['2028년 공급', 'r'], ['출처']], L.map((r) => [[b(r.house), sm(`${kindOf(r)}, ${md(r.asof)}${used(r) ? '' : ', 집계에서 뺌'}`)], v(r, '27'), v(r, '28'), r.view, pc(r, 'd27'), pc(r, 's27'), pc(r, 'd28'), pc(r, 's28'), r.view_url ? [link('숫자', r.url), ', ', link('견해', r.view_url), ...(r.more_url ? [', ', link('추가', r.more_url)] : [])] : link('기사 보기', r.url)]), {main: 1, side: 2, sidel: '2028년 ', say: 3, min: 1100, cut: 8, unit: '곳'}));
  },
  // 여섯 회사의 분기 설비투자를 쌓는다
  capex(box) { const K = [['amzn', '아마존', C.g[0]], ['googl', '알파벳', C.g[1]], ['msft', '마이크로소프트', C.g[2]], ['meta', '메타', C.g[3]], ['orcl', '오라클', C.g[4]], ['spcx', '스페이스X', C.c3]], v = [...D('capex')].sort(by('quarter')); cols(box, {h: 290, stack: true, noax: true, ticks: [0, Math.max(...v.map((r) => K.reduce((t, [k]) => t + (r[k] || 0) * 10, 0)))], c: K.map((k) => k[2]), names: K.map((k) => k[1]), side: 1, max: 70, label: '빅테크 분기 설비투자', fl: (x) => n(x, 0), lab: 'all', rows: v.map((r, i) => ({x: qx(r.quarter), v: K.map(([k]) => (r[k] || 0) * 10), now: i === v.length - 1, t: Q(r.quarter), tip: K.map(([k, t]) => [t, num(r[k]) ? `${n(r[k] * 10, 0)}억 달러` : '–'])}))}); },
  // 연간 전망: 5개사의 컨센서스에 스페이스X를 이어 붙인다
  plan(box) {
    const v = D('plan_now'), mx = Math.max(...v.map((r) => r.usd)), g = bars(v.map((r) => ({name: `${r.year}년`, c: C.g[1], w: (r.five / mx) * 100, val: [b(n(r.usd, 0)), sm(r.growth ? P(r.growth, 0) : '')]})), {bl: '64px', br: '66px'});
    v.forEach((r, i) => { const u = $('u', g.children[i]), z = E('u', ''), w = E('span', 'sk'); z.style.width = `${(r.spcx / mx) * 100}%`; z.style.background = C.c3; u.replaceWith(w); w.append(u, r.spcx ? z : ''); });
    const k = (c, t) => { const i = E('i', ''); i.style.background = c; return E('span', '', i, t); }; box.replaceChildren(E('div', 'leg', k(C.g[1], '스페이스X를 뺀 5곳'), k(C.c3, '스페이스X')), g);
  },
  aifund(box) { box.replaceChildren(...rows(box, [['지표'], ['값'], ['설명'], ['출처', 'nw']], [...D('aifund')].sort(by('order')).map((r) => [b(r.item), r.value, r.note, src(r)]), {say: 1, min: 700, w: [20, 22, 45, 13]})); },
  demand(box) { box.replaceChildren(...rows(box, [['2027년 전망'], ['증가율', 'r'], ['D램 수요 비중', 'r'], ['출처', 'nw']], [...D('demand27')].sort(by('order')).map((r) => [b(r.item), P(r.g2027), num(r.share2026) && r.share2026 < 100 ? `${n(r.share2026)}%에서 ${n(r.share2027)}%로` : '–', src(r)]), {main: 1})); },
  invlist(box) { box.replaceChildren(...rows(box, [['대상'], ['내용'], ['공급 부담', 'nw'], ['출처', 'nw']], D('supply').filter((r) => r.kind === '재고').sort(by('order')).map((r) => [b(r.item), r.detail, {과잉: E('span', 'dn', '키움'), 부족: E('span', 'up', '줄임')}[r.effect] || '중립', src(r)]), {main: 2, say: 1})); },
  bigcapex(box) {
    const c = [...D('capex')].sort(by('quarter')), y = last(c).quarter.slice(0, 4), q = c.filter((r) => r.quarter.startsWith(y));
    box.replaceChildren(...rows(box, [['회사'], [`${y}년 1~${q.length * 3}월 집행(달러)`, 'r'], [`${y}년 계획(달러)`], ['다음 해 계획'], ['클라우드 매출 증가율', 'r'], ['출처', 'nw']], [...D('bigcapex')].sort(by('order')).map((r) => [b(r.name), `${n(q.reduce((t, x) => t + (x[r.id] || 0), 0) * 10, 0)}억`, r.plan.replace(/ 달러$/, ''), r.next, r.cloud ? E('span', 'up', r.cloud) : '–', srcs(r)]), {main: 2, side: 1, sidel: `1~${q.length * 3}월 집행 `, min: 760, w: [14, 16, 19, 25, 12, 14]}), E('p', 'note', `클라우드 매출 증가율은 ${per(last(c).quarter)} 기준이며 아마존은 AWS, 알파벳은 구글 클라우드, 마이크로소프트는 애저의 값입니다. 메타와 스페이스X는 같은 기준의 값이 없어 비워 두었습니다.`));
  },
  supplylist(box) { const v = D('supply').filter((r) => r.kind !== '재고' && !/^cut-/.test(r.id) && !['04', '05', '06', '08', '09'].includes(r.id)).sort(by('order')); box.replaceChildren(...(v.length ? [E('h3', 'cap gap28', '새로 나온 증설 소식'), ...rows(box, [['항목'], ['내용'], ['출처', 'nw']], v.map((r) => [b(r.item), r.detail, src(r)]), {say: 1})] : [])); },

  // ----- HBM -----
  hbmfacts(box) { const k = D('brokers').find((r) => r.co === 'sec' && r.house === '키움증권' && r.y2028), c = (one('cons', (r) => r.co === 'sec' && r.period === '2028') || {}).op; box.replaceChildren(facts([...D('hbmfacts')].filter((r) => r.id !== '7' || !hbmrev()).sort(by('order')).map((r) => (/영업이익에서/.test(r.item) && r.source === '키움증권' && k && c ? {...r, note: `${r.note} 이 증권사의 2028년 영업이익 전망은 ${n(k.y2028, 0)}조 원으로, 증권사 평균 ${n(c, 0)}조 원의 ${n((k.y2028 / c) * 100, 0)}%입니다.`} : r)), true, box.clientWidth >= 700, (r) => (/영업이익에서/.test(r.item) ? 'HBM의 이익은 늘고 다른 이익은 크게 줄어든다고 보아 커진 비중입니다.' : r.id === '2' && hbmpx() ? `약 ${n(hbmpx())}배로 오르는 전망입니다.` : ''))); },

  // 증설 공장: 한 줄이 공장 하나, 가로가 2025~2031년. 누르면 일정과 금액이 나온다
  fabline(box) {
    const Y0 = 2025, N = 7, X = (m) => Math.max(0, Math.min(100, ((+m.slice(0, 4) - Y0 + (+m.slice(5) - 1) / 12) / N) * 100)), K = new Date(Date.parse(asof()) + 9 * 36e5), nx = ((K.getUTCFullYear() - Y0 + (K.getUTCMonth() + (K.getUTCDate() - 1) / 31) / 12) / N) * 100, raw = new Map(D('fabs').map((r) => [r.id, r])), qt = (q) => `${q.slice(2, 4)}년 ${q[5]}분기`, wide = innerWidth >= 1024;
    const part = (c, a, z) => { if (!a) return null; const x = X(a), w = (z ? X(z) : 100) - x; if (w <= 0) return null; const e = E('i', c); e.style.left = `${x}%`; e.style.width = `${w}%`; return e; }, mark = () => { const e = E('s', ''); e.style.left = `${nx}%`; return e; }, two = (t, x) => { if (!t) return null; const [p, q] = t.split('|'); return [p, x || q ? sm(x || q) : '']; };
    const row = (r) => { const o = raw.get(r.key), t = E('span', 'ft', part(r.from ? 'p1' : 'p1 pf', r.begin, r.room || r.from || (r.begin && window.MMcust.shift(r.begin, 24))), part('p2', r.room, r.from), part(`p3${r.guess ? ' gs' : ''}`, r.from, r.done), part(`p4${r.guess ? ' gs' : ''}`, r.done), mark()), dl = [['착공', two(o.begin_t)], ['준공(클린룸)', two(o.room_t)], ['양산 시작', o.start_t ? two(o.start_t) : r.from ? [Q(window.MMcust.quarter(r.from)), sm('추정')] : null], ['정상 생산(수율 안정)', r.quarter ? `${Q(r.quarter)} 이후` : null], ['월 생산능력', two(o.cap_t, o.cap_n)], ['투자액', two(o.inv_t, o.inv_n)], ['출처', srcs(o)]].filter((x) => x[1]);
      return E('li', '', E('details', 'fb', E('summary', '', E('span', 'fn', b(r.name), sm(r.product)), t, E('span', 'fd', r.quarter ? [qt(r.quarter), r.guess ? sm('추정') : ''] : '미정')), E('dl', '', dl.flatMap(([a, c]) => [E('dt', '', a), E('dd', '', c)])))); };
    const axis = () => { const y = E('div', 'fy', Array.from({length: N}, (_, k) => { const e = E('span', '', String(Y0 + k)); e.style.left = `${(k / N) * 100}%`; return e; }), (() => { const e = E('mark', '', '지금'); e.style.left = `${nx}%`; return e; })()); return wide ? E('div', 'fyr', E('span', '', '공장'), y, E('span', '', '정상 생산')) : y; };
    const main = ['sec', 'hyn', 'mu'], V0 = D('fab_view'), pickd = V0.filter((r) => pick.fab === 'all' || (pick.fab === 'etc' ? !main.includes(r.co) : r.co === pick.fab)), cos = [...new Set(pickd.map((r) => r.co))];
    box.replaceChildren(E('div', 'leg fleg', [['p1', '건설'], ['p2', '장비 설치와 시험 생산'], ['p3', '양산 초기(9개월)'], ['p4', '정상 생산'], ['p4 gs', '양산 시점을 추정']].map(([c, t]) => E('span', '', E('i', c), t))), axis(), ...cos.map((k) => E('div', '', cos.length > 1 ? E('h3', 'fg', FAB[k] || k) : '', E('ul', 'fbs', pickd.filter((r) => r.co === k).map(row)))), wide ? '' : E('p', 'unit gap20', '오른쪽의 분기는 수율이 안정되어 정상 생산을 시작하는 시점입니다.'));
  },
  fabseg(box) { const wide = innerWidth >= 1024, L = [...(wide ? [['all', '전체']] : []), ['sec', A], ['hyn', B], ['mu', '마이크론'], ['etc', wide ? '그 외 업체' : '그 외']]; if (!L.some(([k]) => k === pick.fab)) pick.fab = 'sec'; const e = E('div', {class: 'seg', role: 'group', 'aria-label': '회사'}); box.replaceChildren(e); seg(e, L, 'fab', () => { draw('fabline'); say('fabline'); }); },
  fabcost(box) { const v = D('fab_cost'), w = box.clientWidth < 560; box.replaceChildren(bars(v.map((r) => ({name: `${MK[r.co] || ''} ${r.name}`, sub: `${w ? '' : `${r.product}, `}${n(r.total, r.total % 1 ? 1 : 0)}조 원 ÷ ${n(r.cap, r.cap % 1 ? 2 : 0)}만 장`, w: r.cost / v[0].cost * 100, c: /^낸드/.test(r.product) ? C.g[3] : C.g[1], val: `${n(r.cost)}조 원`})), {bl: w ? '156px' : '300px', br: '66px'})); if (new Set(v.map((r) => /^낸드/.test(r.product))).size > 1) box.prepend(legend([['D램 공장', C.g[1]], ['낸드 공장', C.g[3]]])); },
  fabco(box) { box.replaceChildren(...rows(box, [['설비투자'], ['2026년'], ['2027년'], ['설명'], ['출처']], [...D('fabco')].sort(by('order')).map((r) => [b(r.name), r.y2026 || (r.y2027 ? '–' : '미공개'), r.y2027 || '–', r.note || '–', srcs(r)]), {main: 1, side: 2, sidel: '2027년 ', min: 700, w: [16, 16, 16, 36, 16]})); },
  process(box) {
    const v = [...D('process')].sort(by('order'));
    if (box.clientWidth < 700) box.replaceChildren(list([['업체'], [''], ['HBM'], ['낸드'], ['보도된 수율'], ['출처']], v.map((r) => [b(r.name), r.dram ? `D램 ${r.dram}` : `낸드 ${r.nand}`, r.hbm || '–', r.dram && r.nand ? r.nand : '–', r.yield || '–', srcs(r)]), {say: 1})); else box.replaceChildren(table([['업체'], ['D램'], ['HBM'], ['낸드'], ['보도된 수율'], ['출처']], v.map((r) => [b(r.name), r.dram || '–', r.hbm || '–', r.nand || '–', r.yield || '–', srcs(r)]), {w: [11, 17, 21, 18, 20, 13]}));
  },
  // 용어를 글자로 찾는다. 이름과 뜻을 함께 살핀다
  terms(box) {
    const q = E('input', {type: 'search', class: 'find1', placeholder: '용어 찾기(예: 현물가, PBR)', 'aria-label': '용어 찾기', autocomplete: 'off'}), L = E('div', ''), go1 = () => { const k = q.value.trim().toLowerCase(), v = TERMS.filter(([t, x]) => !k || `${t} ${x}`.toLowerCase().includes(k)).sort((a, z) => (k ? z[0].toLowerCase().includes(k) - a[0].toLowerCase().includes(k) : 0)); if (v.length) L.replaceChildren(...rows(L, [['용어'], ['뜻']], v.map(([t, x]) => [b(t), x]), {say: 1, cut: k ? 0 : 8, w: [20, 80]})); else L.replaceChildren(E('p', 'note', '찾는 말이 없습니다. 더 짧은 말로 찾아 주십시오.')); };
    q.addEventListener('input', go1); box.replaceChildren(q, L); go1();
  },

  // ----- 바뀌지 않은 그림 -----
  peakchart(box) {
    const v = D('peak_path').filter((r) => r.co === pick.peak), cy = [...new Set(v.map((r) => r.cycle))], g = [[C.c4, '2 4'], [C.c3, 0], [C.g[2], '7 4'], [C.g[2], 0]];
    lines(box, {h: 300, near: true, label: '주가 고점을 100으로 놓은 이후 24개월의 주가', ticks: [40, 60, 80, 100, 120, 140, 160], x0: 0, x1: 24, xt: [[0, '고점'], [6, '6개월'], [12, '12개월'], [18, '18개월'], [24, '24개월']], ft: (x) => n(x, 0), series: cy.map((k, i) => ({name: k === '현재' ? '2026년(현재)' : `${v.find((r) => r.cycle === k).peak.slice(0, 4)}년`, end: k === '현재' ? '2026년(현재)' : `${v.find((r) => r.cycle === k).peak.slice(0, 4)}년${v.some((r) => r.cycle === k && r.v > 160) ? ' ↑' : ''}`, nomark: k !== '현재', c: k === '현재' ? (pick.peak === 'hyn' ? C.b : C.a) : g[i][0], dash: k === '현재' ? 0 : g[i][1], w: k === '현재' ? 4 : 2, pts: cut160(v.filter((r) => r.cycle === k)).map((r) => ({x: r.t, v: r.v, t: `고점 ${Math.round(r.t)}개월 뒤`}))}))});
  },
  msens(box) {
    const r = compute(), o = setting(), v = compute({v27: o.v27 - 5}), f = compute({fx: o.fx - 50}), L = [['D램 평균 가격이 10% 낮으면', (co) => -r[co].dram27 * .1 / (1 + r[co].bonus / 100)], ['낸드 평균 가격이 10% 낮으면', (co) => -r[co].nand27 * .1 / (1 + r[co].bonus / 100)], ['D램 출하 증가율이 5%포인트 낮으면', (co) => v[co].y[2027].op - r[co].y[2027].op], ['환율이 50원 낮으면', (co) => f[co].y[2027].op - r[co].y[2027].op]];
    box.replaceChildren(table([['2027년 영업이익 변화(조 원)'], [A, 'r'], [B, 'r']], L.map(([t, g]) => [t, P(g('sec'), 0, ''), P(g('hyn'), 0, '')])));
  },
  rev(box) {
    const v = D('rev_series').filter((r) => r.target === pick.rev), k = pick.rev === '2028' ? [['sum', '두 회사 합산', 'var(--two)']] : [['sec', A, C.a], ['hyn', B, C.b]];
    lines(box, {h: 280, label: '영업이익 컨센서스의 변화', fv: (x) => n(x, 1), series: k.map(([f, nm, c]) => ({name: nm, c, dots: true, pts: v.filter((r) => num(r[f])).sort(by('date')).map((r) => ({x: mday(day(r.date)), v: r[f], t: `${md(r.date)} 기준(조 원)`}))}))});
  },
  nowcast(box) {
    box.replaceChildren(table([['단위: 조 원'], [B, 'r'], [`${A} 메모리`, 'r']], (() => { const [h, a] = ['hyn', 'sec'].map((k) => one('cust_est', (r) => r.co === k)), row = (t, f, c) => ({c, k: [t, f(h), f(a)]}); return [row([b('이번 분기 수출'), h.est_n ? sm(`${+h.est_month.slice(5)}월은 추정`) : ''], (r) => [n(r.x), sm('전 분기보다 ', P(r.exp_chg))]), row('수출로 계산한 매출', (r) => n(r.est), 'sum'), row('평균 오차 범위', (r) => `${n(r.lo, 0)}~${n(r.hi, 0)}`), row('컨센서스', (r) => (r.cons ? [n(r.cons), sm('차이 ', P(r.diff))] : '발표되지 않음')), row('직전 분기 매출', (r) => n(r.last))]; })()));
  },
  back(box) { cols(box, {h: 230, max: 46, label: 'SK하이닉스 매출의 컨센서스 대비 차이', names: ['수출로 계산한 값(%)', '실제 매출(%)'], c: [C.c4, C.b], lab: 'none', fy: (x) => `${s(x, 0)}%`, ft: (x) => (num(x) ? `${s(x)}%` : '–'), rows: D('cust_back').map((r) => ({x: qx(r.quarter), v: [r.est_gap, r.real_gap], g: r.real === null, now: r.real === null, t: Q(r.quarter)}))}); },
  flow(box) { const v = [...D('market')].filter((r) => num(r.frgn)).sort(by('month')).slice(-12); cols(box, {h: 230, sign: true, label: '외국인의 월별 코스피 순매수', fl: (x) => s(x, 0), fy: (x) => n(x, 0), ft: (x) => `${s(x)}조 원`, name: '순매수', rows: v.map((r, i) => ({x: `${+r.month.slice(5)}월`, v: [r.frgn], now: i === v.length - 1, t: ym(r.month)}))}); },
  us10(box) { lines(box, {h: 230, label: '미국 10년 국채 금리', fy: (x) => n(x, 1), fv: (x) => n(x, 2), ft: (x) => `${n(x, 2)}%`, series: [{name: '미국 10년', c: C.g[1], pts: pts([...D('market')].sort(by('month')), 'us10')}]}); },
  strip(box) {
    const f = frame(box, 232, '증권사의 2027년 영업이익 전망'), mx = 800, un1 = f.w < 460 ? '' : '조 원', X = (v) => (v / mx) * (f.w - 12) + 4, v = D('brokers').filter((r) => r.y2027), fc = D('cons_view');
    [0, 200, 400, 600, 800].forEach((t) => f.g.append(G('line', {class: t ? 'gl' : 'zl', x1: X(t), x2: X(t), y1: 0, y2: 206}), text(Math.min(X(t), f.w - 14), 224, n(t, 0), 'middle')));
    COS.forEach(([co, nm], i) => { const y = 58 + i * 102, c = fc.find((x) => x.co === co && x.period === '2027'); f.g.append(text(12, y - 34, nm, 'start', 'k'), G('line', {class: 'gl', x1: 4, x2: f.w, y1: y, y2: y}));
      v.filter((x) => x.co === co).forEach((x) => { const d = G('circle', {cx: X(x.y2027), cy: y, r: 6, style: `fill:${co === 'sec' ? C.a : C.b};fill-opacity:.42;stroke:${co === 'sec' ? C.a : C.b};stroke-width:1.2`}); hover(d, () => [x.house, [['2027년 영업이익', `${n(x.y2027)}조 원`]]]); f.g.append(d); });
      f.g.append(G('rect', {x: X(c.op) - 2, y: y - 14, width: 4, height: 28, rx: 2, style: `fill:var(--ink)`}), text(X(c.op), y + 30, `컨센서스 ${n(c.op, 0)}${un1}`, 'middle', 'k')); });
  },
  // 1년 뒤 순자산으로 나눈 선은 발표된 이익만 들어간 달까지 실선, 전망이 섞인 달부터 점선이다
  pbr(box) {
    const P2 = pbTwo(), fw = pickPb() === 'fwd', k = fw ? 'f' : 't', m = COS.map(([co]) => P2[co][k].mean).sort((x, y) => x - y), g = E('div', ''), cut = P2.rows.findIndex((r) => !r.done), sg = E('div', {class: 'seg', role: 'group', 'aria-label': '순자산의 기준'});
    if (P2.ok) seg(sg, [['fwd', '1년 뒤 순자산'], ['ttm', '지금 순자산']], 'pbm', () => { again(box, 'pbr')(); say('stockcap'); }); box.replaceChildren(P2.ok ? sg : '', g);
    const S = (nm, c, key) => (!fw ? [{name: nm, c, pts: pts(P2.H, key)}] : cut < 1 ? [{name: nm, c, pts: pts(P2.rows, key), ...(cut ? {} : {dash: 1})}] : [{name: nm, c, pts: pts(P2.rows.slice(0, cut), key), quiet: 1, nomark: 1}, {name: nm, c, pts: pts(P2.rows.slice(cut - 1), key), dash: '3 4', nokey: 1}]);
    lines(g, {h: 262, label: `두 회사의 월별 ${fw ? '선행' : '후행'} PBR과 과거 평균`, zero: true, ...(fw && Math.max(...P2.rows.flatMap((r) => [r.sec, r.hyn])) <= 4 ? {ticks: [0, 2, 4]} : {}), ref: [{v: m[1], name: '과거 평균'}, {v: m[0], name: ''}], fy: (x) => n(x, 0), fv: (x) => `${n(x, 2)}배`, key: 1, series: [...S(A, C.a, 'sec'), ...S(B, C.b, 'hyn')]});
  },
  pbrtable(box) { const now = ['sec', 'hyn'].map((k) => one('pbr_stat', (r) => r.co === k)), at = now.map((r) => (r.now <= r.q1 ? 'low' : r.now >= r.q3 ? 'high' : 'mid')), here = (k) => (at[0] === k && at[1] === k ? '지금 두 회사가 있는 구간' : at[0] === k ? `지금 ${A}가 있는 구간` : at[1] === k ? `지금 ${B}가 있는 구간` : ''); box.replaceChildren(table([['PBR 수준별 1년 뒤 주가(중앙값)'], [A, 'r'], [B, 'r']], D('pbr_return').map((r) => ({c: '', k: [[b(r.name), sm(`${r.key === 'low' ? `${n(r.sec_edge, 2)}배 이하, ${n(r.hyn_edge, 2)}배 이하` : r.key === 'high' ? `${n(r.sec_edge, 2)}배 이상, ${n(r.hyn_edge, 2)}배 이상` : '그 사이'}${here(r.key) ? `. ${here(r.key)}` : ''}`)], [P(r.sec_med, 0), sm(`오른 비율 ${n(r.sec_win, 0)}%`)], [P(r.hyn_med, 0), sm(`오른 비율 ${n(r.hyn_win, 0)}%`)]]}))), E('p', 'note', `2013~2025년의 매월 말 기준입니다. 12개월 구간이 서로 겹치고 2025~2026년의 급등이 들어 있습니다.`)); },
  mom(box) { const k = box.dataset.k, v = D('contract_chg').filter((r) => num(r[k])).slice(-15); cols(box, {h: 220, sign: true, label: '전월 대비 계약가 등락률', fl: (x) => s(x, 0), fy: (x) => n(x, 0), ft: (x) => `${s(x)}%`, name: '전월보다', rows: v.map((r, i) => ({x: `${+r.month.slice(5)}월`, v: [r[k]], now: i === v.length - 1, t: ym(r.month)}))}); },
  fc(box) { const k = box.dataset.k, done = D('earnings').filter((r) => r.kind === '실적').map((r) => r.quarter).sort().pop(), v = [...D('cforecast')].filter((r) => num(r[`${k}_lo`])).sort(by('quarter')); cols(box, {h: 220, sign: true, label: '분기 계약가 등락률과 전망', fy: (x) => n(x, 0), fl: (x) => s(x, 0), rows: v.map((r) => { const l = r[`${k}_lo`], h = r[`${k}_hi`], t = l === h ? (l === 0 ? '보합' : `${s(l, 0)}%`) : `${s(l, 0)}~${s(h, 0)}%`; return {x: qx(r.quarter), v: [(l + h) / 2], lab: l === h && !l ? '보합' : l < 0 ? `${s(l, 0)}~${n(h, 0)}` : `${n(l, 0)}~${n(h, 0)}`, g: r.quarter > M.step(done, 1), now: r.quarter === M.step(done, 1), t: Q(r.quarter), tip: [['전 분기보다', t]]}; })}); },
  phase(box) {
    const cy = D('cycle'), mix1 = (v, k) => (window.CSS && CSS.supports('color', 'color-mix(in srgb,red 50%,blue)') ? `color-mix(in srgb,var(--${v}) ${k}%,var(--paper))` : `var(--${v})`), two1 = pick.span === 'all', ph = (r) => (two1 ? `D램 가격 ${r.phase.slice(0, 2)}` : r.phase), f = two1 ? {'D램 가격 상승': mix1('u2', 48), 'D램 가격 하락': mix1('d2', 48)} : {'상승 가속': mix1('u2', 72), '상승 둔화': mix1('u1', 82), '하락 가속': mix1('d2', 72), '하락 둔화': mix1('d1', 82)}, bands = [], end = last(D('monthly')).month, m0 = pick.span === 'all' ? '2010-01' : M.shift(end, -60), sg = E('div', {class: 'seg', role: 'group', 'aria-label': '기간'}), g = E('div', ''); cy.forEach((r) => { const l = last(bands); if (l && l.p === ph(r)) l.z = mi(r.month) + 1; else bands.push({p: ph(r), a: mi(r.month), z: mi(r.month) + 1, c: f[ph(r)], o: 1}); });
    seg(sg, [['5y', '최근 5년'], ['all', '2010년부터']], 'span', () => again(box, 'phase')()); box.replaceChildren(sg, g); const v = D('monthly').filter((r) => r.sec && r.month >= m0);
    lines(g, {h: 300, log: true, halo: 1, label: 'D램 가격 국면과 두 회사 주가', x0: mi(m0), ticks: pick.span === 'all' ? [2e4, 5e4, 1e5, 2e5, 5e5, 1e6, 2e6] : [5e4, 1e5, 2e5, 5e5, 1e6, 2e6], fy: (x) => man(x), fv: (x) => man(x), ft: won, bands: bands.filter((q) => q.z > mi(m0)).map((q) => ({...q, a: Math.max(q.a, mi(m0))})), series: [{name: A, c: C.a, pts: pts(v, 'sec')}, {name: B, c: C.b, pts: pts(v, 'hyn')}]});
    g.prepend(legend(Object.entries(f)));
  },
  omdia(box) { const k = box.dataset.k, v = [...D('omdia')].sort(by('year')), y = +window.PAGE.stamp.year(asof()); cols(box, {h: 240, max: 76, label: k === 'asp' ? 'D램 평균 가격 전망' : 'D램 시장 매출 전망', lab: 'all', fy: (x) => n(x, k === 'asp' ? 1 : 0), fl: (x) => n(x, k === 'asp' ? 2 : 0), ft: (x) => (k === 'asp' ? `${n(x, 2)}달러` : `${n(x, 0)}억 달러`), name: k === 'asp' ? '1Gb당' : '매출', rows: v.map((r, i) => ({x: `${r.year}년`, v: [r[k]], g: r.year > y, t: `${r.year}년${r.year > y ? ' 전망' : ''}`, tip: [[k === 'asp' ? '1Gb당' : '매출', k === 'asp' ? `${n(r.asp, 2)}달러` : `${n(r.rev, 0)}억 달러`], ...(i ? [['전년보다', `${s((r[k] / v[i - 1][k] - 1) * 100)}%`]] : [])]}))}); },
  nanya(box) { const v = [...D('taiwan')].filter((r) => r.nanya).sort(by('month')).slice(-18); cols(box, {h: 240, label: '난야 월매출', fl: (x) => n(x, 0), ft: (x) => `${n(x, 0)}억 대만달러`, name: '매출', rows: v.map((r, i) => ({x: `${+r.month.slice(5)}월`, v: [r.nanya], now: i === v.length - 1, t: ym(r.month)}))}); },
  items(box) {
    const K = ['mcp', 'dram', 'module', 'nand', 'ssd'].map((k) => M.items.find((x) => x[0] === k)), c = C.g, v = D('cust').slice(box.clientWidth < 560 ? -18 : -36);
    cols(box, {h: 330, stack: true, max: 40, pad: .82, c, names: K.map((k) => k[1]), side: 1, label: '품목별 월 수출액', lab: 'last', fl: (x) => n(x, 0), rows: v.map((r, i) => ({x: `${+r.month.slice(5)}월`, v: K.map(([k]) => r[k] / 100), now: i === v.length - 1, t: ym(r.month), tip: [...K.map(([k, t]) => [t, `${n(r[k] / 100)}억 달러`]), ['합계', `${n(r.usd)}억 달러`]]}))});
  },
  pv(box) { const v = D('exp_pv').slice(box.clientWidth < 560 ? -10 : box.clientWidth < 800 ? -20 : -28); cols(box, {h: 300, stack: true, max: 34, c: [C.g[1], C.g[3]], names: ['가격', '물량'], label: '수출 증가의 가격과 물량 기여', sum: (r) => s(r.z, 0), fl: (x) => s(x, 0), fy: (x) => n(x, 0), lab: 'all', rows: v.map((r) => ({x: qx(r.quarter), v: [r.price, r.volume], z: r.total, g: r.part, now: r.part, t: Q(r.quarter), tip: [['가격', `${s(r.price)}%포인트`], ['물량', `${s(r.volume)}%포인트`], ['수출 증가율', `${s(r.total)}%`]]}))}); },
  site(box) { const v = D('cust').filter((r) => r.sk_usd); lines(box, {h: 270, zero: true, label: '사업장 지역별 메모리 수출', fv: (x) => n(x, 0), ft: (x) => `${n(x, 0)}억 달러`, series: [{name: '나머지(삼성전자 등)', c: C.a, pts: pts(v, 'rest_usd')}, {name: '이천·청주(SK하이닉스)', c: C.b, pts: pts(v, 'sk_usd')}]}); },
  tw(box) { const v = D('cust').filter((r) => r.tw); if (box.dataset.k === 'tw') cols(box, {h: 230, label: '대만으로 나간 HBM·복합칩 수출액', lab: 'last', fl: (x) => n(x, 0), ft: (x) => `${n(x)}억 달러`, name: '수출액', rows: v.slice(-18).map((r, i, a) => ({x: `${+r.month.slice(5)}월`, v: [r.tw / 100], now: i === a.length - 1, t: ym(r.month)}))}); else lines(box, {h: 230, zero: true, label: '대만으로 나간 HBM·복합칩 단가', fv: (x) => n(x, 0), ft: (x) => `${n(x, 0)}천 달러`, series: [{name: '단가', c: C.g[1], pts: pts(v.slice(-36), 'tw_price')}]}); },
  semi(box) { const v = D('export_est').slice(-18); cols(box, {h: innerWidth >= 1140 ? 352 : 260, label: '월별 반도체 수출액', fl: (x) => n(x, 0), ft: (x) => `${n(x, 0)}억 달러`, name: '수출액', rows: v.map((r) => ({x: `${+r.month.slice(5)}월`, v: [r.usd], g: r.est, now: r.est, t: ym(r.month), tip: [[r.est ? '추정치' : '수출액', `${n(r.usd, 0)}억 달러`], ['1년 전보다', `${s(r.yoy)}%`]]}))}); },
  ocf(box) { const v = [...D('capexocf')].sort(by('order')), mx = Math.max(...v.map((r) => r.ratio)); const e = bars(v.map((r) => ({name: r.name, w: (r.ratio / mx) * 100, c: r.id === 'total' ? C.g[0] : r.ratio > 100 ? C.g[1] : C.g[3], val: r.id === 'total' ? b(`${n(r.ratio, 0)}%`) : `${n(r.ratio, 0)}%`})), {bl: '112px', br: '52px'}); e.classList.add('ref'); e.style.setProperty('--at', 100 / mx); box.replaceChildren(e); },
  cds(box) { const v = D('credit').filter((r) => r.name === box.dataset.k).sort(by('date')); lines(box, {h: 220, zero: true, label: `${box.dataset.k} CDS 프리미엄`, fv: (x) => n(x, 0), ft: (x) => `${n(x, 0)}bp`, series: [{name: 'CDS', c: C.g[1], dots: true, pts: v.map((r) => ({x: mday(day(r.date)), v: r.bp, t: r.label || md(r.date)}))}]}); },
  dcst(box) { const v = [...D('dcstart')].sort(by('quarter')); cols(box, {h: 230, label: '미국 데이터센터의 분기 신규 착공', lab: 'all', fl: (x) => n(x), ft: (x) => `${n(x)}GW`, name: '신규 착공', rows: v.map((r, i) => ({x: qx(r.quarter), v: [r.gw], now: i === v.length - 1, t: Q(r.quarter)}))}); },
  dc(box) { const v = [...D('dcspend')].sort(by('month')); cols(box, {h: 230, label: '미국 데이터센터 건설지출', lab: 'last', fl: (x) => n(x, 0), ft: (x) => `${n(x, 0)}억 달러`, name: '연율', rows: v.map((r, i) => ({x: `${+r.month.slice(5)}월`, v: [r.saar * 10], now: i === v.length - 1, t: ym(r.month)}))}); },
  tsmc(box) { const v = [...D('taiwan')].filter((r) => num(r.tsmc_yoy)).sort(by('month')).slice(-13); cols(box, {h: 230, label: 'TSMC 월매출 증가율', lab: 'last', fl: (x) => n(x, 0), ft: (x) => `${s(x)}%`, name: '전년 대비', rows: v.map((r, i) => ({x: `${+r.month.slice(5)}월`, v: [r.tsmc_yoy], now: i === v.length - 1, t: ym(r.month)}))}); },
  bom(box) { const v = [...D('bom')].sort(by('order')); cols(box, {h: 230, max: 96, noax: true, c: [C.g[3], C.g[0]], soft: 0, names: ['1년 전(%)', `${per(v[0].q1)}(%)`], label: '제품 원가에서 메모리가 차지하는 비중', lab: 'all', fl: (x) => n(x, 0), ft: (x) => `${n(x, 0)}%`, rows: v.map((r) => ({x: r.short || r.item, v: [r.before, r.after], t: r.item}))}); box.append(E('p', 'note', '아이폰 18 프로는 트렌드포스, 저가형 스마트폰은 카운터포인트리서치의 추정치입니다. 트렌드포스는 900달러 노트북에서 CPU, D램, SSD를 합친 비중이 2025년 1분기 45%에서 2026년 3분기 68%로 커졌다고 봤습니다(', link('조선비즈', 'https://biz.chosun.com/it-science/ict/2026/10/23/22RI4U65OZEZXA6BG57KRZDY3Y/'), ').')); },
  inv(box) { const v = D('inventory').filter((r) => r.month >= '2015-01'); lines(box, {h: 280, zero: true, fill: 'var(--now)', label: '재고 증가율과 출하 증가율', fy: (x) => `${n(x, 0)}%`, fv: (x) => `${s(x, 0)}%`, ft: (x) => `${s(x)}%`, series: [{name: '재고', c: C.g[0], pts: pts(v, 'inv')}, {name: '출하', c: C.c3, dash: 1, pts: pts(v, 'ship')}]}); },
  equip(box) { lines(box, {h: 260, zero: true, label: '반도체 장비 수입 증가율', fy: (x) => `${n(x, 0)}%`, fv: (x) => `${s(x, 0)}%`, ref: [{v: 20, name: '기준 20%'}], series: [{name: '증가율', c: C.g[0], pts: pts(D('equipment').filter((r) => r.month >= '2012-01'), 'growth')}]}); },
  share3(box) {
    const p = box.dataset.k, v = D('share').filter((r) => r.product === p).sort(by('quarter')), L = [['sec', A, C.a], ['hyn', B, C.b], ...(p === 'nand' ? [['kiox', '키옥시아', C.c3, 1]] : [['mu', '마이크론', C.c3, 1]]), ...(p === 'dram' ? [['cxmt', 'CXMT', C.c3, '2 3']] : p === 'nand' ? [['ymtc', 'YMTC', C.c3, '2 3']] : [])];
    lines(box, {h: box.clientWidth < 480 ? 240 : 280, names: true, brk: 1, ticks: Array.from({length: Math.ceil(Math.max(...v.flatMap((r) => L.map(([k]) => r[k] || 0))) / 20) + 1}, (_, i) => i * 20), x0: 0, x1: v.length - 1, xt: v.map((r, i) => [i, Q(r.quarter).slice(2)]).filter(([i]) => box.clientWidth >= 520 || (v.length - 1 - i) % 2 === 0), fv: (x) => n(x, 0), ft: (x) => `${n(x, 0)}%`, label: `${{dram: 'D램', nand: '낸드', hbm: 'HBM'}[p]} 매출 점유율`, series: L.map(([k, nm, c, dash]) => ({name: nm, c, dash, dots: 1, pts: v.map((r, i) => ({x: i, v: r[k], t: Q(r.quarter)})).filter((r) => num(r.v))}))});
  },
  sharetab(box) {
    const g = (p, k) => one('share_now', (r) => r.key === `${p}-${k}`), cell = (p, k) => { const r = g(p, k); return r ? [`${n(r.value, 0)}%`, sm(r.chg === null ? '' : r.chg === 0 ? '같음' : P(r.chg, 0, box.clientWidth < 560 ? '%p' : '%포인트'))] : ({dram: 'cxmt', nand: 'kiox ymtc', nandbit: 'kiox ymtc', hbm: 'cxmt'}[p] + ' sec hyn mu').includes(k) ? sm('미확인') : '–'; };
    const qs = ['dram', 'nand', 'nandbit', 'hbm'].map((p) => one('share_now', (r) => r.product === p).quarter), same = qs.every((q) => q === qs[0]), hd = (t, i) => [same ? t : [t, sm(qx(qs[i]))], 'r'];
    box.replaceChildren(table([[same ? `${Q(qs[0])} 점유율` : '점유율'], hd('D램 매출', 0), hd('낸드 매출', 1), hd('낸드 출하량', 2), hd('HBM 매출', 3)], ['sec', 'hyn', 'mu', 'kiox', 'cxmt', 'ymtc'].map((k) => [b(MK[k]), ...['dram', 'nand', 'nandbit', 'hbm'].map((p) => cell(p, k))]), {tight: box.clientWidth < 560}));
  },
  caps(box) {
    const w = box.clientWidth < 560, cap = new Map(D('capacity').map((r) => [{SEC: 'sec', HYN: 'hyn', CXMT: 'cxmt'}[r.id], r])), L = D('caps').filter((r) => box.dataset.p.split(',').includes(r.product)).sort(by('order')), solo = box.dataset.p === 'HBM', num2 = (v) => `${n(v, v % 1 ? 1 : 0)}만 장`, short = (t) => (w ? t.replace('만 장', '만') : t), has = L.filter((r) => r.y2028).length > L.length / 3;
    const row = (r) => { const c = r.product === 'D램' ? cap.get(r.co) : null, S = [...(c ? [[c.source, c.url]] : []), ...(r.src || [])].flatMap(([t, u], i) => [i ? ', ' : '', link(t, u)]).concat(solo ? [`, ${md(r.asof)}`] : []), v = [c ? num2(c.end2026) : r.y2026, c ? num2(c.end2027) : r.y2027, ...(has ? [r.y2028] : [])].map((x) => (x ? short(x) : '–')); return w ? [[b(r.maker), sm(S)], ...v] : [b(r.maker), ...v, S]; };
    box.replaceChildren(table([[solo ? (w ? 'HBM용 월 웨이퍼(장)' : 'HBM용 월 생산능력') : w ? '월 웨이퍼(장)' : '월 생산능력'], ['2026년 말', 'r'], ['2027년 말', 'r'], ...(has ? [['2028년', 'r']] : []), ...(w ? [] : [['출처', 'pl']])], box.dataset.p.split(',').flatMap((p) => [...(solo ? [] : [{c: 'grp', k: [p]}]), ...L.filter((r) => r.product === p).map(row)]), w ? {tight: true} : {w: has ? [22, 16, 16, 18, 28] : [26, 20, 20, 34]}), L.some((r) => r.note) || !has ? E('p', 'note', [...L.filter((r) => r.note).map((r) => `${r.maker}${r.product === 'D램' ? '' : ` ${r.product}`}: ${r.note}`), ...(has ? [] : L.filter((r) => r.y2028).map((r) => `${r.maker}의 2028년 값은 ${r.y2028}입니다.`))].join(' ')) : '');
  },
};
// 안쪽 칸이 아직 화면에 없을 때 바깥 칸의 너비로 표와 목록을 고른다

// ---------- 이익 계산: 가정은 fair.js의 한 벌을 함께 쓴다 ----------
const setting = () => now();
const compute = (change = {}) => {
  const o = {...setting(), ...change}, ship = D('shipments'), er = D('earnings');
  return Object.fromEntries(D('modelbase').map((c) => { const f = window.MMmodel(c, ship, full(o), o.fx), past = er.filter((r) => (r.kind === '실적' || r[`${c.id}_done`]) && r.quarter < f[0].quarter && r.quarter >= '2026Q1').sort(by('quarter')).map((r) => ({quarter: r.quarter, rev: r[`${c.id}_rev`], op: r[`${c.id}_op`], real: true})), qs = [...past, ...f], sum = (a, k) => a.reduce((t, r) => t + r[k], 0), year = (y) => { const v = qs.filter((r) => r.quarter.startsWith(y)); return {rev: sum(v, 'rev'), op: sum(v, 'op')}; }, y27 = f.filter((r) => r.quarter.startsWith('2027')), l0 = (f.filter((r) => r.quarter.startsWith('2026')).pop() || {level: 1}).level; return [c.id, {bonus: c.bonus, qs, next: f[0], y: {2026: year('2026'), 2027: year('2027'), 2028: year('2028')}, dram27: sum(y27, 'dram'), nand27: sum(y27, 'nand'), avg: (sum(y27, 'level') / y27.length / l0 - 1) * 100}]; }));
};
// 메모리 3사의 점유율 합계가 x%포인트 낮아지고 D램 평균 가격이 p% 더 내릴 때 2027년 영업이익의 변화(기준 가정)
window.PAGE.move = (x = +$('#mshare').value, p = +$('#mprice').value) => {
  const g = (k) => one('share_now', (r) => r.key === `dram-${k}`).value, lost = x / (g('sec') + g('hyn') + g('mu')), o = {...one('modelcase', (r) => r.id === 'base'), fx: one('usdkrw').fx}, a = compute(o), z = compute({...o, v27: ((1 + o.v27 / 100) * (1 - lost) - 1) * 100});
  return {x, p, ...Object.fromEntries(COS.map(([co]) => [co, {base: a[co].y[2027].op, share: z[co].y[2027].op - a[co].y[2027].op, price: -(z[co].dram27 * p / 100) / (1 + a[co].bonus / 100)}]))};
};
// 누르고 있으면 이어서 움직이는 단추
const press = (t, label, f) => { const e = E('button', {type: 'button', class: 'pm', 'aria-label': label}, t); let a = 0, ran = false; const off = () => clearTimeout(a), go1 = () => { ran = true; f(); a = setTimeout(go1, 90); }; e.addEventListener('pointerdown', (v) => { if (v.button) return; ran = false; a = setTimeout(go1, 420); }); ['pointerup', 'pointerleave', 'pointercancel'].forEach((k) => e.addEventListener(k, off)); e.addEventListener('contextmenu', (v) => v.preventDefault()); e.addEventListener('click', () => { if (ran) { ran = false; return; } f(); }); return e; };
// 손가락으로 만질 때는 닿은 자리로 튀지 않고 옆으로 끈 거리만큼만 움직인다. 미끄러지는 화면을 막대 위에서 멈추거나 위아래로 밀면 값이 그대로 남는다
const glide = (i, keepState, putBack) => {
  const l = E('i', {class: 'gl', 'aria-hidden': 'true'}); let d = null; const fire = () => i.dispatchEvent(new Event('input', {bubbles: true}));
  l.addEventListener('pointerdown', (e) => { d = {id: e.pointerId, x: null, v: +i.value, was: keepState ? keepState() : i.value, moved: false}; });
  l.addEventListener('pointermove', (e) => { if (!d || d.id !== e.pointerId) return; if (d.x === null) { d.x = e.clientX; l.setPointerCapture(e.pointerId); l.parentElement.classList.add('hold'); return; } const lo = +i.min, hi = +i.max, st = +i.step || 1, w = i.getBoundingClientRect().width - 26, v = Math.min(hi, Math.max(lo, lo + Math.round((d.v + ((e.clientX - d.x) * (hi - lo)) / w - lo) / st) * st)); if (Math.abs(v - +i.value) > 1e-9) { d.moved = true; i.value = v; fire(); } });
  const end = (e) => { if (d && e.type === 'pointercancel' && d.moved) { if (putBack) putBack(d.was); else { i.value = d.was; fire(); } } d = null; l.parentElement.classList.remove('hold'); }; ['pointerup', 'pointercancel'].forEach((k) => l.addEventListener(k, end)); return l;
};
const slider = (id, t, lo, hi, st, on, f) => { const o = E('output', {for: id, id: id.replace(/^m-/, 'o-').replace(/^(?!o-)/, 'v-')}), i = E('input', {type: 'range', id, min: lo, max: hi, step: st}); const step = (z) => { const v = Math.min(hi, Math.max(lo, +(+i.value + z * st).toFixed(2))); if (v === +i.value) return; i.value = v; i.dispatchEvent(new Event('input', {bubbles: true})); }; i.addEventListener('input', () => { o.textContent = f(+i.value); on(+i.value); }); return E('div', 'sl', E('label', {for: id}, t), o, E('div', 'rul', press('−', `${t} 낮추기`, () => step(-1)), E('div', 'cx-w', i, glide(i)), press('+', `${t} 높이기`, () => step(1)))); };
$('#mv0').replaceChildren(slider('mshare', '옮겨 가는 D램 점유율', 0, 10, 1, () => {}, (v) => `${v}%포인트`), slider('mprice', 'D램 평균 가격 하락 폭', 0, 60, 1, () => {}, (v) => `${v}%`)); $('#mshare').value = 3; $('#mprice').value = 0;

// ---------- 수급 계산기 ----------
const SIM = {base: [23, 51, 2, 23, 33, 2], ubs: [24.5, 79, 2, 23, 33, 2], jpm: [23, 51, 2, 27, 23, 2]}, sv = [...SIM.base], SN = ['D램 공급 증가율', '서버·AI 수요 증가율', '그 외 수요 증가율(PC, 스마트폰 등)'], LIM = [[5, 40, .5], [0, 100, 1], [-20, 20, 1]];
const solveOf = (v) => { const i = v.map((x) => x / 100), f0 = .985, w0 = .482, year = (f, w, a, c, d) => { const dem = w * c + (1 - w) * d; return {dem, fill: (f * (1 + a)) / (1 + dem), w: (w * (1 + c)) / (1 + dem), even: (f * (1 + a) - 1 - (1 - w) * d) / w}; }, a = year(f0, w0, i[0], i[1], i[2]); return {f0, a, b: year(a.fill, a.w, i[3], i[4], i[5])}; }, solve = window.PAGE.solve = () => solveOf(sv);
const simDraw = () => { ['sim', 'livesim'].forEach(draw); say('sim'); }, simFill = () => { sv.splice(0, 6, ...SIM[pick.sim]); sv.forEach((v, i) => { $(`#s${i}`).value = v; $(`#v-s${i}`).textContent = `${s(v, v % 1 ? 1 : 0)}%`; range($(`#s${i}`)); }); };
[['#sim27', 0, '2027년'], ['#sim28', 3, '2028년']].forEach(([q, o, t]) => $(q).replaceChildren(E('h3', '', t), ...SN.map((nm, j) => slider(`s${o + j}`, nm, ...LIM[j], (v) => { sv[o + j] = v; pick.sim = ''; $$('#simp button').forEach((x) => x.setAttribute('aria-pressed', 'false')); simDraw(); }, (v) => `${s(v, v % 1 ? 1 : 0)}%`))));

// ---------- 접어 둔 자료의 한 줄 답 ----------
const ANS = {
  'export-tab': () => { const v = D('cust_items').filter((r) => !r.group && num(r.pq)).sort((x, y) => y.pq - x.pq)[0]; return v ? `단가가 전 분기보다 가장 많이 오른 품목은 ${v.name}입니다` : '단가와 물량을 전 분기와 비교했습니다'; },
  'price-read': () => '현물가와 실적의 관계, 장기계약의 상한과 하한, 용량 단위를 설명합니다',
  'earn-year': () => '매출과 순이익, PER, ROE까지 한 표에 모았습니다',
  'earn-now': () => { const e = one('cust_est', (r) => r.co === 'hyn'); if (!e) return '이번 분기 전망이 나오면 계산합니다'; return `${B} 매출은 ${n(e.est)}조 원으로 계산되어 컨센서스보다 ${n(Math.abs(e.diff))}% ${e.diff < 0 ? '적습니다' : '많습니다'}`; },
  'earn-peers': () => { const m = D('peers').filter((r) => num(r.opm)).map((r) => r.opm); return `메모리 업체의 영업이익률은 ${n(Math.min(...m), 0)}~${n(Math.max(...m), 0)}%입니다`; },
  'earn-lta': () => '몇 년 동안의 물량과 가격 범위를 미리 정한 계약입니다',
  'earn-track': () => { const v = D('track_view'), w = v.filter((r) => !r.actual).sort(by('due')), d = v.length - w.length; return w.length ? `${d ? `${d}개를 채점했고, ` : ''}발표 전에 적어 둔 숫자 ${w.length}개를 ${md(w[0].due)} 무렵부터 채점합니다` : `적어 둔 숫자 ${v.length}개를 모두 채점했습니다`; },
  'stock-flow': () => { const y = D('flow2').find((r) => r.sec); return y ? `${y.asof.slice(0, 4)}년 외국인 순매도는 ${A} ${y.sec}, ${B} ${y.hyn}입니다` : '외국인이 사고판 금액입니다'; },
  'stock-rel': () => { const f = one('flows', (x) => x.id === 'hyn'); return `${B} ADR은 ${md(f.adr_asof)}에 국내 주가보다 ${n(Math.abs(f.adr), 0)}% ${f.adr < 0 ? '낮게' : '높게'} 거래되었습니다`; },
  'payout-cash': () => { const g = (k) => one('returns', (r) => r.id === k).cx, [a, c] = [g('sec'), g('hyn')], z = a.length - 1; return `번 현금에서 설비투자에 쓴 비율이 ${A}는 ${n(a[0][1], 0)}%에서 ${n(a[z][1], 0)}%로, ${B}는 ${n(c[0][1], 0)}%에서 ${n(c[z][1], 0)}%로 낮아졌습니다`; },
  'payout-buy': () => '언제 얼마를 사서 없앴는지, 앞으로 얼마나 더 없앨 수 있는지 봅니다',
  'payout-rule': () => '소각 의무와 지분 한도, 세금과 회계 기준이 환원의 방식과 금액에 영향을 줍니다',
  'payout-peer': () => { const v = D('paypeer').filter((r) => /100%/.test(r.policy)).map((r) => r.name); return v.length ? `${v.map((x, i) => (i < v.length - 1 ? josa(x, '과', '와') : josa(x, '은', '는'))).join(' ')} 투자하고 남은 초과 현금을 모두 돌려주겠다고 밝혔습니다` : '메모리 회사마다 환원하는 기준이 다릅니다'; },
  'cycle-low': () => { const {now, lows} = lowRows(), v = lows.map((r) => r.pbr).filter(num); return `월말 주가가 가장 낮았던 달에 ${A}의 후행 PBR은 ${n(Math.min(...v), 2)}~${n(Math.max(...v), 2)}배였고, 지금은 ${n(now.pbr, 2)}배입니다`; },
  'cycle-past': () => { const f = (co) => { const v = backMonths(co).sort((a, z) => a - z); return v.length ? range2(v[0], last(v), '개월') : ''; }; return `월말 종가의 고점을 되찾기까지 ${A}는 ${f('sec')}, ${B}는 ${f('hyn')}이 걸렸습니다`; },
  'cycle-lead': () => { const r = lagRows().find((x) => x.t === 'D램 수출가격'); return `주가가 D램 수출가격보다 ${range2(r.lo, r.hi, '개월')} 먼저 움직였습니다`; },
  'price-fc': () => '제품 일곱 가지의 분기별 전망을 그 전에 나온 값과 비교합니다',
  'price-peak': () => '지난 세 번 모두 낸드가 D램보다 먼저 또는 같은 달에 고점을 지났습니다',
  'price-long': () => { const v = [...D('omdia')].sort(by('year')), t = v.reduce((a, r) => (r.asp > a.asp ? r : a)); return `${josa(v[0].source, '은', '는')} ${t.year}년에 가장 높고 ${last(v).year}년까지 ${n((1 - last(v).asp / t.asp) * 100, 0)}% 내린다고 봅니다`; },
  'price-nanya': () => { const r = one('taiwan_now'); return `범용 D램 전문 업체의 ${+r.month.slice(5)}월 매출은 전월보다 ${n(Math.abs(r.mom))}% ${r.mom < 0 ? '줄었습니다' : '늘었습니다'}`; },
  'export-site': () => { const r = one('cust_now'); return `${B}가 있는 이천·청주의 비중은 ${n(r.share, 0)}%입니다`; },
  'export-cty': () => { const r = one('cust_china'); return `D램 칩의 ${n(r.dram, 0)}%, 낸드 칩의 ${n(r.nand, 0)}%가 중국으로 갔습니다`; },
  'demand-plan': () => `빅테크 ${D('bigcapex').length}곳이 실적 발표에서 밝힌 ${last(D('plan_now')).year - 1}년과 ${last(D('plan_now')).year}년 계획입니다`,
  'demand-fund': () => { const r = one('cds_now', (x) => x.name === '오라클'); return `오라클의 부도 위험을 보장받는 비용(CDS)은 ${ym(r.first_date.slice(0, 7))}의 ${n(r.times)}배입니다`; },
  'demand-dc': () => { const r = one('dc_now'), y = dcYoy(); return `${Q(r.quarter)} 신규 착공은 ${num(y) ? '1년 전' : '직전 분기'}보다 ${n(Math.abs(num(y) ? y : r.chg), 0)}% ${(num(y) ? y : r.chg) < 0 ? '줄었습니다' : '늘었습니다'}`; },
  'demand-set': () => { const f = (k) => one('bom', (r) => r.id === k).after; return `메모리가 아이폰 18 프로 원가의 ${n(f('01'), 0)}%, 저가형 스마트폰 원가의 ${n(f('04'), 0)}%를 차지합니다`; },
  'supply-house': () => { const p = poll('27'), q = poll('28'); return `2027년은 ${p.n}곳 가운데 ${p.lack}곳, 2028년은 ${q.n}곳 가운데 ${q.lack}곳이 D램이 부족하다고 봅니다`; },
  'supply-invlist': () => { const v = D('supply').filter((r) => r.kind === '재고'), c = v.filter((r) => r.effect === '과잉').length; return `재고 ${v.length}가지 가운데 ${c}가지가 공급 부담을 키우고 있습니다`; },
  'hbm-cap': () => { const r = one('wafer'); return `메모리 3사 웨이퍼에서 HBM의 비중은 2027년 말 ${n(r.share27, 0)}%로 높아질 전망입니다`; },
  'share-tab': () => '낸드의 출하량 점유율까지 한 표에 모았습니다',
  'share-process': () => '회사가 공개하지 않아 언론에 보도된 값입니다',
  'fab-now': () => { const f = (k) => one('capacity', (r) => r.id === k); return `2026년 말 D램은 ${A} 월 ${n(f('SEC').end2026, f('SEC').end2026 % 1 ? 1 : 0)}만 장, ${B} ${n(f('HYN').end2026, f('HYN').end2026 % 1 ? 1 : 0)}만 장입니다`; },
  'fab-invest': () => { const c = D('fab_cost').filter((r) => /^D램/.test(r.product)).map((r) => r.cost); return `D램 공장은 월 1만 장을 만드는 데 ${n(Math.min(...c))}조~${n(Math.max(...c))}조 원이 듭니다`; },
  'fab-equip': () => { const r = one('equipment_now'); return `12개월 수입액은 1년 전보다 ${n(Math.abs(r.growth))}% ${r.growth < 0 ? '줄었습니다' : '늘었습니다'}`; },
  'method-how': () => '실적과 신호, 주가에 담긴 이익을 구한 방법입니다',
  'method-limit': () => '공개된 자료만 써서 빠진 값이 있습니다',
};
// ---------- 주가 계산: 지금 주가에서 시작한다. 전망이 있는 해의 이익과 그 뒤 해마다 버는 이익을 따로 정한다 ----------
// 가정은 모든 화면이 함께 쓴다. 처음 값과 다른 것만 적어 두므로, 자료가 갱신되면 손대지 않은 가정은 새 값을 따라간다
// rs, rh: 2029년부터 해마다 버는 순이익(증권사가 전망한 두 해 평균의 몇 %). 두 해의 이익을 바꾸어도 이 금액은 그대로 둔다. g: 두 해의 이익을 전망보다 몇 % 바꿨는지. ks, kh: 요구수익률. 나머지는 메모리 가격의 가정이다
const VM = window.MMval, PXK = ['d4', 'n4', 'd1', 'd2', 'd3', 'n1', 'n2', 'v27', 'v28', 'fx'], Q0 = '2026Q3', RR = {sec: 'rs', hyn: 'rh'}, RK = {sec: 'ks', hyn: 'kh'}, S = {co: 'sec', set: {}};
// 메모리 가격 수준: 관세청 통계로 구한 D램 수출 단가(칩, 모듈, HBM이 든 복합부품의 금액 합계 ÷ 중량 합계)이고, 2026년 3분기를 100으로 둔다.
// 두 회사가 발표한 평균 판매가격과의 차이가 한국은행 수출물가보다 작다(10개 분기 평균 6.5포인트와 9.5포인트)
const DR = ['dram', 'module', 'mcp'], unitq = (q, ks) => { const v = D('cust').filter((r) => M.quarter(r.month) === q && ks.every((k) => r[k] && r[`${k}_w`])), t = (f) => v.reduce((a, r) => a + ks.reduce((z, k) => z + r[`${k}${f}`], 0), 0); return v.length ? {px: t('') / t('_w'), m: v.map((r) => +r.month.slice(5))} : null; };
let pxs = null; const pxq = (q) => { pxs ??= new Map(); if (!pxs.has(q)) { const r = unitq(q, DR); pxs.set(q, r ? r.px : null); } return pxs.get(q); }, bokq = (q) => { const v = D('monthly').filter((r) => r.dram_px && M.quarter(r.month) === q); return v.reduce((t, r) => t + r.dram_px, 0) / v.length; };
const level = (...q) => (100 * q.reduce((t, x) => t + pxq(x), 0)) / q.length / pxq(Q0), year4 = (y) => [1, 2, 3, 4].map((i) => `${y}Q${i}`);
// 요구수익률의 처음 값은 calc.js의 usual에 있다. 2026년 12월 31일에 세 방법의 평균을 반올림해 10%와 13%로 정했고, 해마다 1월 말의 확정 실적 뒤에만 다시 살펴본다
// RATE3: 증권사 세 곳의 평균, 실제 평균 ROE ÷ 평균 PBR, 국고채 10년 + 베타 × 위험 프리미엄 − 성장률. RATE0: 그날까지 쓰던 처음 값
const RATE3 = {sec: [9.5, 9.14, 10.31], hyn: [12.65, 12.1, 13.16]}, RATE0 = {sec: 12.3, hyn: 15.7}, rt = (v) => `${n(v, Math.abs(v - Math.round(v)) < .05 ? 0 : 1)}%`;
const base0 = () => ({...one('modelcase', (r) => r.id === 'base'), fx: one('usdkrw').fx}), START = () => ({...base0(), g: 0, cash: 0, pay: null, ks: null, kh: null, rs: null, rh: null, px: false});
// 지금 쓰는 가정 전체. px는 두 해의 이익을 메모리 가격으로 정하는지를 뜻한다
const now = () => ({...START(), ...S.set, px: PXK.some((k) => k in S.set)}), untouched = () => !Object.keys(S.set).length;
// calc.js는 증가율 0을 '값 없음'으로 읽으므로 0에 아주 가까운 값으로 바꿔 넘긴다
const full = (o) => ({...o, v27: o.v27 || 1e-9, v28: o.v28 || 1e-9});
// 전망이 있는 해와 그다음 해. 전망이 새로 나오면 화면의 글도 함께 바뀐다
const YR = () => { const v = VM.path(VM.all('sec')).filter((y) => y.open).map((y) => y.year); return {a: v[0], z: last(v), n: last(v) + 1, span: span2(v[0], last(v))}; };
// 쌓인 현금을 받는 때: 값, 이름, 줄인 이름, 뜻
const cashK = () => { const y = YR(); return [[0, '회사에 남겨 둔다', '남겨 둠', '주주는 이 돈에서 나오는 이자만큼만 이익을 얻는다고 봅니다.'], [10, '10년에 나누어 받는다', '10년에 나누어 받음', `${y.n}년부터 해마다 10분의 1씩 받는다고 봅니다.`], [100, `${y.z}년 말에 모두 받는다`, '한 번에 받음', '남은 돈을 모두 돌려준다고 봅니다.']]; };
// 쌓인 순현금 1원의 2028년 말 값어치: 이자만 나올 때, 10년에 나누어 돌려줄 때, 2028년 말에 모두 돌려줄 때
const worth = (how, k, keep) => { if (!how) return keep / k; if (how === 100) return 1; const r = (1 + keep / 100) / (1 + k / 100); return (r * (1 - r ** 10)) / (1 - r) / 10; };
// 요구수익률을 고르는 줄: 처음 값과, 증권사가 과거 평균으로 구해 더 높은 값
const rateK = () => { const v = one('valbase'), at = (f) => Object.fromEntries(COS.map(([co]) => [co, f(one('valbase', (r) => r.id === co))])), base = at(VM.usual), old = at((r) => r.coe || RATE0[r.id]), up = COS.every(([co]) => old[co] > base[co]); return [{v: base, why: '처음 값입니다. 세 방법으로 구한 값의 평균을 반올림했습니다.'}, ...(COS.some(([co]) => old[co] !== base[co]) ? [{v: old, why: `${up ? '더 조심스럽게 볼 때의 값입니다. ' : ''}${josa(v.coe_by || '하나증권', '이', '가')} 과거의 PBR과 ROE로 구했습니다.`}] : [])]; };
// 연도별 이익. 증권사 전망에 바꾼 만큼의 차이만 더한다. 메모리 가격을 바꾸면 이 사이트의 모형으로 구한 차이를 쓴다
const quarters = (co, o) => window.MMmodel(one('modelbase', (r) => r.id === co), D('shipments'), full(o), o.fx);
const profit = (co, o) => {
  const x = VM.all(co), b = x.b, k = b.ni_ratio / 100, cons = Object.fromEntries(D('cons').filter((r) => r.co === co && !r.period.includes('Q')).map((r) => [r.period, r.op])), open = VM.path(x).filter((y) => y.open).map((y) => String(y.year)), op = {}, ni = {};
  const done = (y) => D('earnings').filter((r) => (r.kind === '실적' || r[`${co}_done`]) && r.quarter.startsWith(y) && r.quarter <= b.quarter).reduce((t, r) => t + r[`${co}_op`], 0), sumy = (q, y) => q.filter((r) => r.quarter.startsWith(y)).reduce((t, r) => t + r.op, 0), a = o.px ? quarters(co, o) : null, z = o.px ? quarters(co, base0()) : null;
  // 올해 순이익은 이미 발표한 순이익에 남은 분기의 영업이익만 순이익으로 바꿔 더한다
  for (const y of Object.keys(cons)) { const d = done(y); op[y] = o.px ? cons[y] + sumy(a, y) - sumy(z, y) : open.includes(y) ? d + (cons[y] - d) * (1 + o.g / 100) : cons[y]; ni[y] = Math.max(0, y === String(b.year) ? b.ni_ytd + (op[y] - d) * k : op[y] * k); }
  return {x, b, cons, open, op, ni, avg: sum(open.map((y) => ni[y])) / open.length};
};
// 주가 = 2028년까지 받는 환원(early) + 2028년 말에 쌓인 현금(pile) + 그 뒤로 해마다 버는 순이익(조 원) × per. 모두 지금 가치로 바꾼 주당 금액이다
const core = (co, o) => {
  const p = profit(co, o), {x, b} = p, rate = o[RK[co]] ?? VM.usual(b), pay = o.pay ?? x.r.ratio, path = VM.path(x, {pay, plan: p.ni}), end = last(path), k = rate / 100, u = 1e4 / b.shares, d = (1 + k) ** -end.t, w = worth(o.cash, rate, VM.keep(x.rates)), early = VM.soon(x, path, rate), pile = end.cash * w * u * d, unit1 = (u / k) * d;
  return {...p, co, o, rate, pay, path, end, w, u, d, early, pile, unit1, now: x.q.price, goal: num(b.target) ? b.target : x.q.price, need: (v) => (v - early - pile) / unit1};
};
// 처음 값: 증권사 전망대로 번 뒤, 지금 주가가 되려면 그다음 해부터 해마다 벌어야 하는 순이익. 눈금의 끝은 목표주가 최고가 들어가게 정해 두어 사용자가 무엇을 바꾸어도 움직이지 않게 한다
let zero = null; const origin = (co) => { zero ??= {}; return (zero[co] ??= (() => { const c = core(co, START()), late = Math.max(0, c.need(c.now)), top = Math.max(c.goal, ...D('brokers').filter((r) => r.co === co && r.target).map((r) => r.target)); return {...c, late, ratio: (late / c.avg) * 100, top: Math.ceil(Math.max(c.need(top), c.avg * 1.2) / 10) * 10}; })()); };
const fair = (co, o = now(), ratio = o[RR[co]] ?? origin(co).ratio) => { const c = core(co, o), z = origin(co), late = Math.max(0, (ratio / 100) * z.avg), value = c.early + c.pile + late * c.unit1, eps = c.ni[c.open[0]] * c.u; return {...c, late, value, share: z.avg > 0 ? (late / z.avg) * 100 : 0, per: value / eps, per0: c.now / eps, parts: [c.early, c.pile, late * c.unit1]}; };
// 금액으로 정한 순이익을 넣는다
const fairAt = (co, o, ni) => fair(co, o, (Math.max(0, ni) / origin(co).avg) * 100);
const both = (o = now()) => ({sec: fair('sec', o), hyn: fair('hyn', o)});
// 메모리 가격 수준 L(2026년 3분기 = 100)이 이어질 때의 연간 순이익. 2028년의 판매량과 비용을 그대로 두고 가격만 바꾼다. 견주어 보는 데만 쓰고 주가 계산에는 넣지 않는다
const lateAt = (co, o) => { const base = one('modelbase', (r) => r.id === co), f = quarters(co, o), k = 1 + base.bonus / 100; return (L) => { const at = ((L / 100) * pxq(Q0)) / (pxq(base.quarter) || pxq(Q0)), side = co === 'sec' ? Math.min(5, Math.max(.3, 6.58 - (.022 * bokq(Q0) * (L / 100) * o.fx) / 1420.9)) : base.rest_op; let nl = 1, t = 0; for (const r of f) { const y = r.quarter.slice(0, 4); nl *= 1 + (y === '2026' ? o.n4 : y === '2027' ? o.n1 : o.n2) / 100; if (y !== '2028') continue; const cost = r.dram + r.nand + base.other - (r.op - base.rest_op) * k, m = (r.dram / r.level) * at + (r.nand / nl) * at + base.other - cost; t += (m > 0 ? m / k : m) + side; } return t * .78; }; };
const levelOf = (co, o, ni) => { const f = lateAt(co, o); let lo = 0, hi = 400; for (let i = 0; i < 22; i++) { const m = (lo + hi) / 2; if (f(m) > ni) hi = m; else lo = m; } return (lo + hi) / 2; };
// 가정이 만드는 가격의 길(2026년 3분기 = 100). 실적이 나온 분기까지는 실제 값에서 시작한다
const lastQ = () => one('modelbase').quarter, road = (o) => { const from = lastQ(); let v = level(from); const out = [[from, v]]; for (let i = 1, q = from; q < '2028Q4'; i++) { q = M.step(from, i); const y = q.slice(0, 4); v *= 1 + (y === '2026' ? o.d4 : y === '2027' ? (+q[5] < 3 ? o.d1 : o.d2) : o.d3) / 100; out.push([q, v]); } return out; };
const avgOf = (o, y) => { const m = new Map(road(o)); return year4(y).reduce((t, q) => t + (m.get(q) ?? level(q)), 0) / 4; };
// 옴디아가 본 업계 출하량의 증가율과 연평균 가격의 변화율
const omdiaBit = (y) => { const f = (k) => (one('omdia', (r) => +r.year === k) || {}).bit, a = f(y - 1), z = f(y); return a && z ? (z / a - 1) * 100 : null; }, bitSay = (y) => { const w = omdiaBit(y); return w === null ? '' : `옴디아는 업계 출하량이 ${n(w, 0)}% 늘어난다고 봅니다.`; };
const omdia = (y) => { const f = (k) => (one('omdia', (r) => +r.year === k) || {}).asp, a = f(y - 1), z = f(y); return a && z ? (z / a - 1) * 100 : null; };
let memo = null; const cur2 = () => { const o = now(), k = JSON.stringify(o) + asof(); if (!memo || memo.k !== k) memo = {k, o, r: both(o)}; return memo; };
window.PAGE.fair = {S, now, fair, fairAt, both, core, origin, road, avgOf, level, levelOf, lateAt, omdia, START};

// ---------- 값을 적는 방법 ----------
// 계산한 주가는 '약 46.0만 원'처럼 세 자리로 줄여, 원 단위까지 적는 실제 주가와 모양부터 다르게 한다
const man1 = (v) => `${n(v / 1e4, v >= 1e6 ? 0 : 1)}만`, about = (v) => `약 ${man1(v)} 원`, same = (a, c) => Math.abs(a / c - 1) < 1e-5, hiLo = (v, w) => { const d = (v / w - 1) * 100; return Math.abs(d) < .5 ? '와 같습니다' : `보다 ${n(Math.abs(d), 0)}% ${d > 0 ? '높습니다' : '낮습니다'}`; };
const more1 = (v) => `${n(Math.abs(v), v % 1 ? 1 : 0)}% ${v < 0 ? '적게' : '많게'}`, pc = (v) => `${s(v, v % 1 ? 1 : 0) || '0'}%`;
// 증권사 목표주가: 평균과 목록의 최저, 최고, 최근 한 달 평균
const targets = (co) => { const v = D('brokers').filter((r) => r.co === co && r.target), t = v.map((r) => r.target), z1 = Math.max(0, ...D('brokers').map((r) => Date.parse(r.asof))), new1 = v.filter((r) => Date.parse(asof()) - z1 < 36 * 864e5 && z1 - Date.parse(r.asof) < 31 * 864e5).map((r) => r.target), vb = one('valbase', (r) => r.id === co); return {avg: vb.target, at: vb.target_asof, url: vb.target_url, n: t.length, lo: Math.min(...t), hi: Math.max(...t), m: new1.length ? sum(new1) / new1.length : null, mn: new1.length, list: v}; };
// 목표주가 평균을 확인한 회사만 목표주가를 적는다
const goalOk = (co) => num(one('valbase', (r) => r.id === co).target), goalAll = () => COS.every(([co]) => goalOk(co)), listSay = (t) => (t.n ? `보고서나 기사로 확인한 ${t.n}곳은 ${wonSpan(t.lo, t.hi)} 원입니다.` : '');
// 결과 옆에 붙이는 이름: 목표주가나 지금 주가에 맞춘 값이면 그렇게 적는다
const lab1 = (x) => (goalOk(x.co) && same(x.value, x.goal) ? '목표주가에 맞춘 값' : same(x.value, x.now) ? '지금 주가에 맞춘 값' : '계산한 주가');
const wonSpan = (a, z) => (z >= 1e6 && a >= 1e6 ? `${man1(a)}~${man1(z)}` : `${n(a / 1e4, a % 1e4 ? 1 : 0)}만~${n(z / 1e4, z % 1e4 ? 1 : 0)}만`);

// ---------- 가정마다 붙이는 근거: 값은 모두 자료에서 읽는다 ----------
const uf = (i, q) => one('usefc', (r) => r.item === i && r.quarter === q), sp = (lo, hi) => (lo < 0 && hi > 0 ? `${s(lo, lo % 1 ? 1 : 0)}~${s(hi, hi % 1 ? 1 : 0)}%` : lo === hi ? `${n(lo, lo % 1 ? 1 : 0)}%` : `${n(lo, lo % 1 ? 1 : 0)}~${n(hi, hi % 1 ? 1 : 0)}%`), of2 = (k) => D('houses').map((h) => h[k]).filter(num), span3 = (k) => { const v = of2(k); return v.length ? sp(Math.round(Math.min(...v)), Math.round(Math.max(...v))) : ''; };
const customs = (q, ks) => { const a = unitq(q, ks), z = unitq(M.step(q, -1), ks); return a && z ? {chg: (a.px / z.px - 1) * 100, when: a.m.length === 3 ? `${q[5]}분기` : a.m.length === 1 ? `${a.m[0]}월` : `${a.m[0]}~${last(a.m)}월`} : null; };
const hi2 = (v) => `${n(Math.abs(v), 0)}% ${v < 0 ? '낮습니다' : '높습니다'}`, up2 = (v) => `${n(Math.abs(v), 0)}% ${v < 0 ? '내린다고' : '오른다고'}`, up3 = (v) => `${n(Math.abs(v), 0)}% ${v < 0 ? '내립니다' : '오릅니다'}`, none = '확인한 전망이 없습니다.';
const yearly2 = (o, y) => { const w = omdia(y), m = avgOf(o, y) / avgOf(o, y - 1) * 100 - 100; return w === null ? '' : `옴디아는 ${y}년 평균 가격이 ${y - 1}년보다 ${up2(w)} 봅니다. 지금 가정으로는 ${up3(m)}.`; };
const hbmup = () => { const r = D('hbmfacts').find((x) => x.item === '평균 가격'), m = r && /(\d{4})년 전망이며 (\d+)% 상승/.exec(r.note); return m ? [`HBM 평균 가격은 ${m[1]}년에 ${m[2]}% 오른다는 `, link('전망', r.url), '이 있습니다.'] : ''; };
const many = (t, k, v) => `${t} 분기에 ${pc(Math.round(((1 + v / 100) ** k - 1) * 100))}`, eachq = (v) => `분기마다 ${pc(v)}`;
// 이름, 최소, 최대, 간격, 값의 모양, 여러 분기를 더한 값, 근거(첫째는 바로 보이고 나머지는 접는다), 근거가 있는 화면
const LEV = {
  g: {t: () => `${YR().span} 이익`, u: '두 회사에 함께 적용합니다', lo: -70, hi: 40, st: 5, by: 10, was: () => 0, f: (v) => (now().px ? '메모리 가격으로 정함' : v ? `전망보다 ${more1(v)}` : '증권사 전망대로')},
  d4: {t: '2026년 4분기 D램', lo: -15, hi: 30, f: (v) => `3분기보다 ${pc(v)}`, go: 'export', ev: () => { const a = customs('2026Q4', DR), z = uf('dram', '2026Q4'); return [a && `HBM을 포함한 관세청 수출 단가는 ${a.when}에 3분기보다 ${hi2(a.chg)}.`, z && `HBM을 뺀 계약가 전망은 ${sp(z.lo, z.hi)}입니다.`]; }},
  n4: {t: '2026년 4분기 낸드', lo: -15, hi: 30, f: (v) => `3분기보다 ${pc(v)}`, go: 'export', ev: () => { const a = customs('2026Q4', ['nand', 'ssd']), z = uf('nand', '2026Q4'); return [a && `관세청 수출 단가는 ${a.when}에 3분기보다 ${hi2(a.chg)}.`, z && `계약가 전망은 ${sp(z.lo, z.hi)}입니다.`]; }},
  d1: {t: '2027년 상반기 D램', sub: (v) => many('두', 2, v), lo: -25, hi: 25, f: eachq, go: 'price', ev: (o) => { const e = customs('2027Q1', DR), a = uf('dram', '2027Q1'), z = uf('srv', '2027Q2') || uf('dram', '2027Q2'); return [yearly2(o, 2027), e && `HBM을 포함한 관세청 수출 단가는 ${e.when}에 전 분기보다 ${hi2(e.chg)}.`, hbmup(), a && z && `HBM을 뺀 계약가 전망은 1분기 ${sp(a.lo, a.hi)}, 2분기 ${sp(z.lo, z.hi)}입니다.`]; }},
  d2: {t: '2027년 하반기 D램', sub: (v) => many('두', 2, v), lo: -25, hi: 20, f: eachq, go: 'price-fc', ev: () => { const v = ['2027Q3', '2027Q4'].map((q) => one('cforecast', (r) => r.quarter === q)).filter((r) => r && num(r.dram_lo)), c = /(\d+)% 하락에서 (\d+)% 상승/.exec((D('houses').find((h) => h.house === '씨티') || {}).view || ''), tf = D('houses').find((h) => h.house === '트렌드포스' && /소비자용 D램이 하반기부터 하락/.test(h.view || '')); return [v.length && `${v[0].basis} 계약가는 하반기에 ${v.every((r) => !r.dram_lo && !r.dram_hi) ? '그대로' : `분기마다 ${sp(Math.min(...v.map((r) => r.dram_lo)), Math.max(...v.map((r) => r.dram_hi)))}`}일 것이라는 전망(${md(v[0].asof)})이 있습니다.`, tf && `트렌드포스는 ${md(tf.asof)}에 소비자용 D램이 하반기부터 내릴 수 있다고 보았습니다.`, c && `씨티의 2027년 전망은 분기마다 ${sp(-c[1], +c[2])}입니다.`]; }},
  d3: {t: '2028년 D램', sub: (v) => many('네', 4, v), lo: -20, hi: 15, f: eachq, go: 'price-long', ev: (o) => { const g = (h, re) => (re.exec((D('houses').find((x) => x.house === h) || {}).view || '') || [])[1], a = g('옴디아', /2028년 (\d+)%/), z = g('골드만삭스', /2028년 범용 D램 가격 약 (\d+)% 하락/); return [yearly2(o, 2028), a && z && `HBM을 뺀 범용 D램은 옴디아가 ${a}%, 골드만삭스가 약 ${z}% 내린다고 봅니다.`]; }},
  n1: {t: '2027년 낸드', sub: (v) => many('네', 4, v), lo: -25, hi: 15, f: eachq, go: 'price', ev: () => { const a = uf('nand', '2027Q1'); return [a && `1분기 계약가 전망은 ${sp(a.lo, a.hi)}입니다.`]; }},
  n2: {t: '2028년 낸드', sub: (v) => many('네', 4, v), lo: -20, hi: 15, f: eachq, ev: () => []},
  v27: {t: '2027년 D램 출하', lo: 0, hi: 45, f: (v) => `1년 전보다 ${pc(v)}`, go: 'supply', ev: (o) => { const v = of2('s27'), q = D('shipments').filter((r) => r.co === 'hyn' && r.quarter.startsWith('2026')).sort(by('quarter')); let k = 1; const w = q.map((r, i) => (k *= i ? 1 + r.dram / 100 : 1)), flat = w.length === 4 ? (last(w) / (w.reduce((a, x) => a + x, 0) / 4) - 1) * 100 : 0; return [v.length && `기관들은 업계 공급이 ${span3('s27')} 늘어난다고 봅니다.`, bitSay(2027), flat >= o.v27 - 2 && `${B}는 4분기 출하가 회사 전망대로 ${n(last(q).dram, 0)}% 늘면, 2027년에 분기마다 그대로여도 연간으로 ${n(flat, 0)}% 늘어납니다.`]; }},
  v28: {t: '2028년 D램 출하', lo: 0, hi: 45, f: (v) => `1년 전보다 ${pc(v)}`, go: 'fab', ev: () => { const v = of2('s28'); return [v.length && `기관들은 업계 공급이 ${span3('s28')} 늘어난다고 봅니다.`, bitSay(2028)]; }},
  fx: {t: '원/달러 환율', lo: 1100, hi: 1600, st: 10, f: (v) => `${n(v, 0)}원`, ev: () => { const r = one('usdkrw'); return [r.asof.length > 7 ? `${md(r.asof)} 종가는 ${n(r.close)}원입니다.` : '']; }},
  ks: {t: A, lo: 8, hi: 20, st: .1, was: () => VM.usual(one('valbase', (r) => r.id === 'sec')), f: rt, ev: (o, r) => [rateSay(r.sec)]},
  kh: {t: B, lo: 8, hi: 20, st: .1, was: () => VM.usual(one('valbase', (r) => r.id === 'hyn')), f: rt, ev: (o, r) => [rateSay(r.hyn)]},
  pay: {t: () => `${YR().span} 환원 비율`, u: '두 회사에 함께 적용합니다', lo: 0, hi: 100, st: 5, was: () => one('returns').ratio, f: (v) => `${n(v, 0)}%`, go: 'payout-grid', ev: () => { const v = ['sec', 'hyn'].map((c) => one('returns', (r) => r.id === c).ratio); return [`설비투자를 하고 남은 현금 가운데 배당과 자사주로 돌려주는 비율입니다. 두 회사의 지금 정책은 ${sp(Math.min(...v), Math.max(...v))}입니다.`]; }},
};
// 1%포인트 높이면 계산한 주가가 몇 % 달라지는지
const rateSay = (r) => { const z = fair(r.co, {...r.o, [RK[r.co]]: r.rate + 1}, r.share); return `1%포인트 높이면 계산한 주가는 ${n(Math.abs(z.value / r.value - 1) * 100, 0)}% 내려갑니다.`; };
const GO = {export: '수출 자료 보기', price: '가격 자료 보기', 'price-fc': '가격 전망 보기', supply: '수급 자료 보기', 'price-long': '장기 전망 보기', fab: '증설 자료 보기', 'payout-grid': '환원 비율에 따른 자기자본 보기'};
const nameOf = (k) => (typeof LEV[k].t === 'function' ? LEV[k].t() : LEV[k].t), wasOf = (k) => (LEV[k].was ? LEV[k].was() : base0()[k]), valOf = (k) => { const v = now()[k]; return v ?? wasOf(k); };
// 가격 흐름의 묶음. 이름은 좋고 나쁨이 아니라 가격이 어떻게 움직이는지로 붙인다
const CRASH = {d4: 9, d1: -17, d2: -17, d3: -1, n4: 7, n1: -17, n2: -12, v27: 25, v28: 22}, WAYK = Object.keys(CRASH), WAYS = [['cons', '증권사 전망대로'], ['bear', '하반기부터 하락'], ['crash', '1분기부터 급락'], ['bull', '계속 상승']], wayOf = (k) => (k === 'crash' ? CRASH : one('modelcase', (r) => r.id === (k === 'cons' ? 'base' : k)));
const wayNow = () => { const o = now(); if (o.fx !== base0().fx) return ''; const w = WAYS.find(([k]) => { const c = wayOf(k); return WAYK.every((q) => o[q] === c[q]); }); return w ? w[0] : ''; };

// ---------- 저장과 주소. 주소로 받은 가정은 고치기 전까지 내 가정을 덮어쓰지 않는다 ----------
const box1 = (k, v) => { try { if (v === undefined) return localStorage.getItem(k) || ''; if (v) localStorage.setItem(k, v); else localStorage.removeItem(k); } catch (e) { /* 저장하지 못해도 계산은 된다 */ } return ''; };
// 바꾼 값은 이 창을 닫을 때까지만 남긴다. 한 기기로 여러 사람에게 보여 줄 때 앞사람의 값이 남지 않게 하기 위해서이다
const box3 = (v) => { try { if (v === undefined) return sessionStorage.getItem('mm.calc2') || ''; if (v) sessionStorage.setItem('mm.calc2', v); else sessionStorage.removeItem('mm.calc2'); } catch (e) { /* 저장하지 못해도 계산은 된다 */ } return ''; };
let lent = null, again1 = false, old1 = false; const code = () => Object.entries(S.set).map(([k, v]) => `${k}=${v}`).join(','), keep2 = () => box3(code()), kept2 = () => box3();
// 내가 넣은 주가: 기억하기를 켠 때에만 이 기기에 저장한다
const mine = () => { try { return JSON.parse(box1('mm.mine') || '{}'); } catch (e) { return {}; } };
// 주소나 저장된 글을 읽는다. 예전 화면에서 만든 주소(기준, 급락 등)이면 'old'를 돌려준다
const readCode = (t) => {
  const L = String(t || '').split(',').filter(Boolean), set = {}, got = {}, seen = L.map((x) => x.split('=')[0]); if (/^(crash|bear|base|bull|cons)$/.test(L[0] || '')) return 'old';
  for (const x of L) { const [k, v] = x.split('='), d = LEV[k]; if (k === 'co' && COS.some(([c]) => c === v)) got.co = v; else if (k === 'd' && /^\d{4}-\d\d-\d\d$/.test(v)) got.d = v; else if (k === 'p' && /^\d+-\d+$/.test(v)) got.p = v.split('-').map(Number); else if (v === '' || !Number.isFinite(+v)) continue; else if (k === 'cash') { if ([10, 100].includes(+v)) set.cash = +v; } else if (k === 'rs' || k === 'rh') set[k] = Math.min(400, Math.max(0, +v)); else if (d) { const y = Math.min(d.hi, Math.max(d.lo, +v)); if (y !== wasOf(k)) set[k] = y; } }
  // 'v'가 없는 주소는 2026년 12월까지 만든 것이라 요구수익률의 처음 값이 지금과 다르다. 그때의 값과 그 값으로 구한 이익을 넣어, 보낸 사람이 본 계산이 그대로 나오게 한다
  if (got.d && !seen.includes('v')) COS.forEach(([co]) => { const c = core(co, {...START(), [RK[co]]: RATE0[co]}); if (!seen.includes(RK[co])) set[RK[co]] = RATE0[co]; if (!seen.includes(RR[co])) set[RR[co]] = +((Math.max(0, c.need(c.now)) / c.avg) * 100).toFixed(7); });
  if (PXK.some((k) => k in set)) delete set.g; if (!Object.keys(set).length && !Object.keys(got).length) return false; S.set = set; if (got.co) S.co = got.co; return got;
};
const change = (f) => { f(); lent = null; again1 = old1 = false; keep2(); if (location.hash.includes('~')) history.replaceState(history.state, '', '#calc'); cxDraw(); };
const reset2 = () => change(() => { S.set = {}; }), backMine = () => { S.set = {}; readCode(kept2()); lent = null; if (location.hash.includes('~')) history.replaceState(history.state, '', '#calc'); cxDraw(); };
// 처음 값으로 돌아오면 바꾼 값에서 뺀다. 두 해의 이익은 비율과 메모리 가격 가운데 나중에 만진 것 하나만 쓴다
const setLever = (k, v) => change(() => { v = +(+v).toFixed(2); if (k === 'g') PXK.forEach((q) => delete S.set[q]); if (PXK.includes(k)) delete S.set.g; if (v === wasOf(k)) delete S.set[k]; else S.set[k] = v; });
const setWay = (id) => change(() => { delete S.set.g; const c = wayOf(id), z = base0(); PXK.forEach((q) => delete S.set[q]); WAYK.forEach((q) => { if (c[q] !== z[q]) S.set[q] = c[q]; }); });
// 해마다 버는 순이익(조 원)을 정한다. 저장하는 값은 증권사가 전망한 두 해 평균에 대한 비율이다
const putLate = (co, ni) => { const z = origin(co), k = z.avg > 0 ? (Math.max(0, ni) / z.avg) * 100 : 0; if (Math.abs(k - origin(co).ratio) < 1e-6) delete S.set[RR[co]]; else S.set[RR[co]] = +k.toFixed(7); };
const setLate = (co, ni) => change(() => putLate(co, ni));
const fitTo = (f) => { const {r} = cur2(), L = COS.map(([co]) => [co, f(r[co])]).filter(([, p]) => num(p)); change(() => L.forEach(([co, p]) => putLate(co, r[co].need(p)))); };
// 바꾼 값의 목록: 이름, 지금 값, 처음 값, 되돌리는 방법
const changed = () => { const {r} = cur2(), y = YR(), out = []; COS.forEach(([co, nm]) => { if (RR[co] in S.set) out.push({k: RR[co], co, t: `${nm}, ${y.n}년부터 해마다 버는 순이익`, v: `${n(r[co].late, 0)}조 원`, was: `${n(origin(co).late, 0)}조 원`}); }); Object.keys(S.set).filter((k) => !['rs', 'rh', 'cash'].includes(k)).forEach((k) => out.push({k, t: ['ks', 'kh'].includes(k) ? `${nameOf(k)} 요구수익률` : PXK.includes(k) && k !== 'fx' ? `${nameOf(k)}${/^v/.test(k) ? '' : ' 가격'}` : nameOf(k), v: LEV[k].f(S.set[k]), was: LEV[k].f(wasOf(k))})); if ('cash' in S.set) out.push({k: 'cash', t: '쌓인 현금', v: cashK().find(([k]) => k === S.set.cash)[2], was: cashK()[0][2]}); return out; };
const cxDraw = () => { ['cxco', 'cxin', 'cxdet', 'cxst', 'cxband', 'cxyr', 'cxlad', 'cxdef', 'cxrows', 'cxlive', 'cxs', 'cxpxr', 'cxpx', 'msens', 'cxcash', 'cxrate', 'cxgrid', 'cxcheck', 'cxres'].forEach(draw); ['calch', 'cxlead', 'cxminesay', 'cxoph', 'cxopcap', 'cxopnote', 'cxopsrc', 'cxladh', 'cxladcap', 'cxpartsh', 'cxper', 'cxcashsay', 'cxi-cash', 'cxv-cash', 'cxi-rate', 'cxv-rate', 'cxi-pay', 'cxv-pay', 'cxi-price', 'cxv-price', 'how1', 'how2', 'how4', 'how5'].forEach(say); };
const takeCo = (co) => { if (S.co === co) return; S.co = co; cxDraw(); };

// ---------- 막대 ----------
const snap1 = () => ({...S.set}), back1 = (v) => change(() => { S.set = v; }), at1 = (f) => `calc(13px + (100% - 26px)*${Math.min(1, Math.max(0, f)).toFixed(4)})`, wide1 = (f) => `calc((100% - 26px)*${Math.min(1, Math.max(0, f)).toFixed(4)})`;
const put2 = (e, ...k) => { e.replaceChildren(); put(e, k); };
// 창 안의 막대: 이름과 값, −와 +, 처음 값을 가리키는 세로선, 근거 한 문장
const lever = (k) => {
  const d = LEV[k], st = d.st || 1, i = E('input', {type: 'range', id: `x-${k}`, min: d.lo, max: d.hi, step: st}), step = (z) => setLever(k, Math.min(d.hi, Math.max(d.lo, +(valOf(k) + z * (d.by || st)).toFixed(2)))), un1 = E('button', {type: 'button', class: 'un'}, '처음 값으로'); i.addEventListener('input', () => setLever(k, +i.value)); un1.addEventListener('click', () => { setLever(k, wasOf(k)); i.focus({preventScroll: true}); });
  return E('div', {class: 'lv2', 'data-k': k, style: k === 'kh' ? '--a:var(--b)' : null}, E('div', 'lh', E('label', {for: `x-${k}`}, nameOf(k), d.u ? sm(d.u) : ''), E('output', {for: `x-${k}`})), E('div', 'rul', press('−', `${nameOf(k)} 낮추기`, () => step(-1)), E('div', 'cx-w', i, E('i', {class: 'z', 'aria-hidden': 'true'}), glide(i, snap1, back1)), press('+', `${nameOf(k)} 높이기`, () => step(1))), E('div', 'ev1', E('p', ''), un1), d.ev ? E('details', 'evm', E('summary', '', '근거 더 보기'), E('div', '')) : '');
};
const leverSync = (e, {o, r}) => {
  const k = e.dataset.k, d = LEV[k], v = valOf(k), w = wasOf(k), i = $('input', e), on = k in S.set, f = (x) => (x - d.lo) / (d.hi - d.lo); if (+i.value !== v) i.value = v; i.style.setProperty('--p', at1(f(v))); e.classList.toggle('ch', on); $('.z', e).style.left = at1(f(w));
  put2($('output', e), d.f(v), on ? sm(`처음 값 ${d.f(w).replace(/^(분기마다|3분기보다|1년 전보다) /, '')}`) : d.sub ? sm(d.sub(v)) : ''); i.setAttribute('aria-valuetext', d.f(v)); $('.un', e).hidden = !on;
  if (!d.ev) { put2($('.ev1 p', e), k === 'g' ? `${YR().n}년부터의 이익은 그대로 둡니다. 함께 바꾸려면 위의 막대를 움직여 주세요.` : ''); return; }
  const L = d.ev(o, r).filter(Boolean), m = $('.evm', e); put2($('.ev1 p', e), L[0] || none); m.hidden = L.length < 2 && !d.go; if (!m.hidden) { $('div', m).replaceChildren(...L.slice(1).map((t) => E('p', '', t)), d.go ? E('button', {type: 'button', class: 'lnk', [document.getElementById(d.go).matches('.dt') ? 'data-open' : 'data-go']: d.go}, GO[d.go]) : ''); }
};
// ---------- 첫 화면의 두 질문 ----------
// 하나는 증권사 전망이 있는 두 해의 이익이고, 다른 하나는 그 뒤로 해마다 버는 이익이다. 둘 다 막대로 정하거나 아래의 단추에서 고른다
// 단추의 금액은 자료로만 정해지고 다른 가정을 바꾸어도 움직이지 않는다. 그래야 무엇을 바꾸어 주가가 달라졌는지 알 수 있다
const NEAR = [['crash', '급락'], ['bear', '하락'], ['cons', '전망대로'], ['bull', '상승']];
// 두 해의 평균 순이익이 증권사 전망보다 몇 % 다른지(두 회사의 평균). 메모리 가격으로 정한 이익도 같은 막대에 놓기 위해 쓴다
const offOf = (v) => sum(COS.map(([co]) => (v[co] / origin(co).avg - 1) * 100)) / COS.length;
let pre0 = null; const presets = () => {
  if (pre0 && pre0.at === asof()) return pre0; const a = calmNi(), o0 = START(), w30 = one('omdia', (q) => +q.year === 2030), w26 = one('omdia', (q) => +q.year === 2026), lv = w30 && w26 ? (w30.asp / w26.asp) * avgOf(base0(), 2026) : null, two = (f) => Object.fromEntries(COS.map(([co]) => [co, Math.max(0, f(co))]));
  const near = NEAR.map(([k, t]) => { const o = k === 'cons' ? {} : {...wayOf(k), id: undefined, px: true}, v = two((co) => profit(co, {...o0, ...o}).avg); return {k, t, o, v, g: k === 'cons' ? 0 : offOf(v)}; });
  const late = [{k: 'calm', t: `${a.year}년만큼`, v: two((co) => a[co])}, {k: 'now', t: '지금 주가', h: '지금 주가 기준', v: two((co) => origin(co).late)}, {k: 'roe', t: '과거 평균', v: two(roeNi)}, ...(lv ? [{k: 'omdia', t: '옴디아 전망', v: two((co) => lateAt(co, o0)(lv))}] : []), ...(goalAll() ? [{k: 'goal', t: '목표주가', h: '목표주가 기준', v: two((co) => origin(co).need(origin(co).goal))}] : [])].sort((x, z) => x.v.sec - z.v.sec);
  return (pre0 = {at: asof(), near, late, a});
};
// 지금 고른 단추의 이름. 막대로 직접 정했으면 비어 있다
const nearKey = () => (now().g ? '' : wayNow()), offNow = () => { const {o, r} = cur2(); return o.px ? offOf({sec: r.sec.avg, hyn: r.hyn.avg}) : o.g; }, lateKey = (co) => { const v = cur2().r[co].late, q = presets().late.find((x) => Math.abs(x.v[co] - v) < .5); return q ? q.k : ''; }, allKey = (L) => { const k = L.map(lateKey); return k.every((x) => x === k[0]) ? k[0] : ''; };
// 첫 번째 질문의 단추로 메모리 가격을 골랐을 때의 말. 직접 정한 가격이면 비어 있다
const WS = {crash: ['급락하는', '급락하면'], bear: ['내리는', '내리면'], bull: ['계속 오르는', '계속 오르면']}, wayS = () => { const {o} = cur2(); return o.px && !o.g ? WS[wayNow()] : null; };
// 세부 가정 가운데 처음 값과 다른 것의 수. 첫 번째 질문의 단추로 고른 메모리 가격은 세지 않는다
const detK = () => ['cash', 'pay'].filter((k) => k in S.set).length + (['ks', 'kh'].some((k) => k in S.set) ? 1 : 0) + (now().px && !wayNow() ? 1 : 0), resetDet = () => change(() => { const own1 = now().px && !wayNow(); ['cash', 'pay', 'ks', 'kh'].forEach((k) => delete S.set[k]); if (own1) PXK.forEach((k) => delete S.set[k]); });
// 질문의 막대: 처음 값과 달라진 만큼을 옅게 칠하고, 단추의 자리마다 눈금을 찍는다
const rail = (i) => { const q = {i}, el = (k) => (q[k] = E('i', {class: k, 'aria-hidden': 'true'})); q.tr = E('div', 'tr', el('ln'), el('sol'), el('hat'), q.tk = E('span', {class: 'tk', 'aria-hidden': 'true'}), el('th1'), i, glide(i, snap1, back1)); return q; };
const railSync = (q, was1, at, ticks) => { const lo = Math.max(0, Math.min(was1, at)), hi = Math.min(1, Math.max(was1, at)); q.sol.style.width = wide1(lo); q.hat.style.left = at1(lo); q.hat.style.width = wide1(hi - lo); q.th1.style.left = at1(at); q.tk.replaceChildren(...ticks.map((f) => { const e = E('i', ''); e.style.left = at1(f); return e; })); };
// 열 단위로 올리고 내린다
const ten = (v, z) => (z > 0 ? Math.floor(v / 10 + 1.0001) * 10 : Math.ceil(v / 10 - 1.0001) * 10);

// ---------- 문장 ----------
const opSpan = (co, y) => { const v = D('brokers').filter((r) => r.co === co && r[`y${y}`]).map((r) => r[`y${y}`]); return v.length ? {n: v.length, lo: Math.min(...v), hi: Math.max(...v)} : null; };
const cutOf = (x, y) => (x.op[y] / x.cons[y] - 1) * 100, seen2 = () => (wideNav.matches ? COS.map(([co]) => co) : [S.co]);
Object.assign(T, {
  // 필요한 이익은 올해나 내년의 이익이 아니라 전망이 끝난 뒤의 이익이므로, 제목에 언제부터인지를 꼭 적는다
  calch: () => {
    const y = YR(), {r} = cur2(), w = mine(), f = `${y.n}년부터`, L = seen2(), cons = nearKey() === 'cons', amt = L.map((co) => `${L.length > 1 ? `${nameOf2(co)} ` : ''}${n(r[co].late, 0)}조 원`).join(', '), all = (g) => L.every((co) => num(g(co)) && same(r[co].value, g(co))), need1 = (t) => `${josa(t, '이', '가')} 되려면 ${f} 해마다 ${amt}을 벌어야 합니다`;
    if (all((co) => (goalOk(co) ? r[co].goal : null))) return need1('목표주가'); if (all((co) => r[co].now)) return cons ? `지금 주가는 ${f} 해마다 ${amt}을 벌 때의 가격입니다` : need1('지금 주가'); if (all((co) => w[co])) return need1('내가 산 가격');
    if (L.length > 1) return `계산한 주가는 ${L.map((co) => `${nameOf2(co)} ${about(r[co].value)}`).join(', ')}입니다`; const x = r[S.co], d = Math.round((x.value / x.now - 1) * 100); return `계산한 주가는 ${about(x.value)}, 지금${d ? `보다 ${n(Math.abs(d), 0)}% ${d > 0 ? '높습니다' : '낮습니다'}` : '과 비슷합니다'}`;
  },
  // 제목의 금액은 그 전까지의 이익을 어떻게 보았는지에 따라 달라지므로, 그 가정을 제목 바로 아래에 적는다
  cxlead: () => { const {o, r} = cur2(), y = YR(), w = wayS(), a = w ? `${y.span}에는 메모리 가격이 ${w[0]} 경우만큼 번다고 보았습니다.` : o.px ? `${y.z}년까지는 직접 정한 메모리 가격을 적용했습니다.` : o.g ? `${y.span} 이익을 전망보다 ${n(Math.abs(o.g), o.g % 1 ? 1 : 0)}% ${o.g < 0 ? '낮췄습니다' : '높였습니다'}.` : `${y.z}년까지는 증권사 전망대로 번다고 보았습니다.`, L = wideNav.matches ? COS.map(([co]) => co) : [seen2()[0]], at0 = goalAll() && L.every((co) => same(r[co].value, r[co].goal)), amt = L.map((co) => `${L.length > 1 ? `${nameOf2(co)} ` : ''}${n(r[co].need(at0 ? r[co].now : r[co].goal), 0)}조 원`).join(', '); return `${a}${!goalAll() ? '' : at0 ? ` 지금 주가는 해마다 ${amt}을 벌 때의 가격입니다.` : ` 증권사 목표주가 평균이 되려면 해마다 ${amt}을 벌어야 합니다.`}`; },
  cxminesay: () => `주가를 적으면 그 주가가 되는 데 필요한 순이익을 보여 드립니다.${goalAll() ? ' 칸에는 증권사 목표주가의 평균이 먼저 들어 있습니다.' : ''}`,
  // 첫 번째 질문: 고른 금액이 무엇인지 막대 아래에 적는다
  cxn1: () => { const {o, r} = cur2(), y = YR(), k = nearKey(), c = k && wayOf(k); return `${o.g ? `증권사 전망보다 ${more1(o.g)} 버는 경우입니다.` : k === 'cons' ? '증권사가 전망한 영업이익의 평균에서 세금 등을 뺀 값입니다.' : k === 'crash' ? `D램 가격이 ${y.a}년에 분기마다 ${n(Math.abs(c.d1), 0)}% 내리는 경우입니다.` : k === 'bear' ? `D램 가격이 ${y.a}년 하반기부터 내리는 경우입니다.` : k === 'bull' ? `D램 가격이 ${y.a}년에도 계속 오르는 경우입니다.` : '세부 가정에서 정한 메모리 가격으로 구한 값입니다.'}${wideNav.matches ? '' : ` ${r[S.co].open.map((q) => `${q}년 ${n(r[S.co].ni[q], 0)}조`).join(', ')} 원입니다.`}`; },
  // 두 번째 질문: 고른 금액의 뜻과, 메모리 가격이 어느 정도일 때의 이익인지
  cxn2: () => { const {o, r} = cur2(), L = seen2(), k = allKey(L), v = L.map((co) => Math.round(levelOf(co, o, r[co].late))), a = presets().a; return `${{calm: `${a.year}년에 실제로 번 금액입니다.`, now: '증권사 전망대로 번 뒤에 지금 주가가 되는 금액입니다.', roe: '과거 평균 ROE로 벌 때의 금액입니다.', omdia: '옴디아가 전망한 2030년 D램 가격일 때의 금액입니다.', goal: '증권사 전망대로 번 뒤에 목표주가 평균이 되는 금액입니다.'}[k] || '직접 정한 금액입니다.'} 메모리 가격이 ${Q(Q0)}의 ${v.every((x) => x === v[0]) ? v[0] : v.join('%와 ')}%일 때의 이익입니다.`; },
  // 세부 가정: 이름 아래에는 바꾸면 주가가 얼마나 달라지는지, 오른쪽에는 지금 쓰는 값을 적는다
  'cxv-cash': () => marked('cash' in S.set, cashK().find(([k]) => k === now().cash)[2]), 'cxv-rate': () => { const {r} = cur2(); return marked('ks' in S.set || 'kh' in S.set, `${rt(r.sec.rate)}, ${rt(r.hyn.rate)}`); }, 'cxv-pay': () => marked('pay' in S.set, `${n(cur2().r.sec.pay, 0)}%`), 'cxv-price': () => { const {o} = cur2(), w = wayNow(); return marked(o.px && !w, o.g ? '쓰지 않음' : w ? (w === 'cons' ? '증권사 전망대로' : NEAR.find(([k]) => k === w)[1]) : '직접 정함'); },
  'cxi-cash': () => 'cash' in S.set ? `처음 값은 ‘${cashK().find(([k]) => k === START().cash)[2]}’입니다` : `${YR().z}년 말에 모두 받는다고 보면 주가가 ${tilt1((co, o) => ({...o, cash: 100}), (o) => ({...o, cash: 0}))}`, 'cxi-rate': () => 'ks' in S.set || 'kh' in S.set ? `처음 값은 ${COS.map(([co]) => rt(origin(co).rate)).join(', ')}입니다` : `1%포인트 높이면 주가가 ${tilt1((co, o, x) => ({...o, [RK[co]]: x.rate + 1}))}`, 'cxi-pay': () => 'pay' in S.set ? `처음 값은 ${n(origin('sec').pay, 0)}%입니다` : `10%포인트 높이면 주가가 ${tilt1((co, o, x) => ({...o, pay: Math.min(100, x.pay + 10)}))}`, 'cxi-price': () => now().px && !wayNow() ? '처음 값은 ‘증권사 전망대로’입니다' : `‘급락’(분기마다 ${n(Math.abs(CRASH.d1), 0)}% 하락)이면 주가가 ${tilt1((co, o) => ({...o, g: 0, ...wayOf('crash'), px: true}), (o) => ({...o, ...base0(), g: 0, px: false}))}`,
  cxnand: () => (lastQ() >= '2026Q4' ? '낸드 가격' : '낸드와 2026년 4분기 가격'),
  cxoph: () => { const {o, r} = cur2(), y = YR(), v = seen2().map((co) => cutOf(r[co], String(y.z))), w = wayS(), k = range2(...(v.length > 1 ? v : [v[0], v[0]]).map(Math.abs), '%'); return w ? `메모리 가격이 ${w[1]} ${y.z}년 영업이익은 전망보다 ${k} ${v[0] < 0 ? '적습니다' : '많습니다'}` : o.px ? `메모리 가격을 바꾸어 ${y.z}년 영업이익이 ${k} ${v[0] < 0 ? '줄었습니다' : '늘었습니다'}` : o.g ? `${y.span}에는 증권사 전망보다 ${more1(o.g)} 번다고 보았습니다` : wideNav.matches ? `${y.span} 평균 순이익을 ${A} ${n(r.sec.avg, 0)}조 원, ${B} ${n(r.hyn.avg, 0)}조 원으로 보았습니다` : `${r[S.co].open.map((q) => `${q}년에 ${n(r[S.co].ni[q], 0)}조 원`).join(', ')}을 번다고 보았습니다`; },
  cxopcap: () => { const {o} = cur2(), y = YR(); return `${wideNav.matches ? '순' : `${S.co === 'sec' ? A : B}의 순`}이익이며, 단위는 조 원입니다. 빗금은 ${o.px || o.g ? '증권사 전망에서 바꾼 값' : '증권사가 전망한 영업이익의 평균에서 세금 등을 뺀 값'}이고, ${y.n}년부터의 막대에 있는 점선은 목표주가 평균이 되는 데 필요한 금액입니다.`; },
  cxopnote: () => { const {o, r} = cur2(), y = YR(), L = seen2(), v = L.filter((co) => RR[co] in S.set), over = (o.px || o.g) && L.filter((co) => r[co].late > r[co].ni[y.z] + .5); return over && over.length ? `${y.n}년부터의 금액이 이 경우의 ${y.z}년 이익(${over.map((co) => `${nameOf2(co)} ${n(r[co].ni[y.z], 0)}조 원`).join(', ')})보다 많습니다. 호황이 끝난 뒤에 더 많이 번다고 보는 셈이므로, 위의 ‘${y.n}년부터 해마다’ 막대를 낮추어 함께 보시기 바랍니다.` : v.length ? `${y.n}년부터의 금액은 직접 정한 값입니다.` : `${y.n}년부터의 금액은 지금 주가에서 거꾸로 계산한 값이며, 증권사가 발표한 전망이 아닙니다.`; },
  cxopsrc: () => { const y = YR(), {r} = cur2(), f = (co, nm) => { const x = r[co], k = opSpan(co, y.z); return `${nm}의 영업이익 전망은 ${x.open.map((q) => `${q}년 ${n(x.cons[q], 0)}조 원`).join(', ')}입니다. 세금 등을 뺀 순이익은 영업이익의 ${n(x.b.ni_ratio, 0)}%로 계산했습니다.${k ? ` ${y.z}년까지 전망한 곳은 적어, 확인한 ${k.n}곳은 ${n(k.lo, 0)}조~${n(k.hi, 0)}조 원으로 크게 다릅니다.` : ''}`; }; return seen2().map((co) => E('span', {style: 'display:block'}, f(co, co === 'sec' ? A : B))); },
  cxladh: () => { const f = (co) => { const g = grid2(co), v = g.rows.flatMap((q) => g.cols.map((c) => g.at(c, q))); return `${man1(Math.min(...v))}~${man1(Math.max(...v))} 원`; }; return seen2().length > 1 ? `두 이익의 조합에 따라 ${A}는 ${f('sec')}, ${B}는 ${f('hyn')}으로 계산됩니다` : `두 이익의 조합에 따라 ${S.co === 'sec' ? A : B}는 ${f(S.co)}으로 계산됩니다`; },
  cxladcap: () => '단위는 만 원이고, 지금 주가보다 높으면 빨간색, 낮으면 파란색입니다. 칸을 누르면 위의 두 막대가 그 값으로 바뀝니다. 어느 칸이 맞을지는 알 수 없습니다.',
  cxpartsh: () => { const {r} = cur2(), v = COS.map(([co]) => n((r[co].parts[2] / r[co].value) * 100, 0)); return `계산한 주가에서 ${YR().n}년 이후의 이익이 차지하는 비율은 ${v[0] === v[1] ? `두 회사 모두 ${v[0]}%` : `${A} ${v[0]}%, ${B} ${v[1]}%`}입니다.`; },
  cxper: () => { const {r} = cur2(); return `계산한 주가는 ${YR().a}년 예상 순이익의 ${COS.map(([co, nm]) => `${nm} ${n(r[co].per)}배`).join(', ')}입니다. 메모리 회사는 이익이 가장 많을 때 이 배수(PER)가 가장 낮아지기 쉬우므로, 배수가 낮다는 이유만으로 싸다고 보기는 어렵습니다.`; },
  cxcashsay: () => { const {r} = cur2(), y = YR(); return `배당과 자사주로 돌려주고 남은 돈은 회사에 쌓입니다. 지금 가정으로는 ${y.z}년 말에 ${A} ${n(r.sec.end.cash, 0)}조 원, ${B} ${n(r.hyn.end.cash, 0)}조 원이 쌓여 있게 됩니다(지금 가진 현금을 포함하고 빚을 뺀 금액). 주주가 이 돈을 언제 받는다고 볼지 골라 주세요.`; },
  cxrateh: () => `처음 값 ${COS.map(([co]) => rt(VM.usual(one('valbase', (r) => r.id === co)))).join('와 ')}를 정한 방법`,
  how1: () => '최근 분기의 제품별 매출에 가격, 출하, 환율의 변화를 곱해 매출을 구하고, 출하 증가와 분기 2% 상승을 반영한 비용을 뺍니다. 처음 가격으로 구한 이익과의 차이만 증권사 전망에 더하거나 뺍니다. 삼성전자는 D램과 낸드를 합한 메모리 매출만 발표하므로, 제품별 매출은 트렌드포스가 집계한 두 제품 매출의 비율로 나눈 추정값입니다. 삼성전자의 2026년 4분기 출하 증가율은 회사 계획(D램 10%대 중후반, 낸드 10%대 중반)보다 낮은 13%와 12%를 썼습니다. 12월 하순에 보도된 증권사 두 곳의 추정(D램 11%와 15%, 낸드 모두 12%)을 평균한 값입니다. 같은 방법으로 2026년 2분기에서 3분기를 계산하면 실제 영업이익보다 삼성전자 반도체 부문은 약 0.5% 많고 SK하이닉스는 약 4% 적습니다.',
  how2: () => { const y = YR(), w = [...D('annual')].sort(by('year')), v = COS.map(([co, nm]) => { const z = origin(co), h = w.filter((r) => r.co === co).pop(); return {nm, z, h, x: z.late / h.ni, all: core(co, {...START(), cash: 100}).need(z.now)}; }); return `증권사가 전망하지 않은 ${y.n}년부터는 해마다 같은 순이익을 번다고 봅니다. 처음 값(${v.map((q) => `${q.nm} ${n(q.z.late, 0)}조 원`).join(', ')})은 계산한 주가가 지금 주가와 같아지도록 거꾸로 구한 금액이며, 증권사가 발표한 전망이 아닙니다. ${y.span} 전망 평균의 ${v.map((q) => `${n(q.z.ratio, 0)}%`).join('와 ')}이고, ${v[0].h.year}년 순이익의 ${v.map((q) => `${n(q.x)}배`).join('와 ')}입니다. ${y.span} 이익을 바꾸어도 이 금액은 그대로 두므로, 두 가지를 따로 정해 볼 수 있습니다. 이 금액은 가정에 따라 달라집니다. 회사에 쌓인 현금을 ${y.z}년 말에 주주가 모두 받는다고 보면 ${v.map((q) => `${q.nm} ${n(Math.max(0, q.all), 0)}조 원`).join(', ')}으로 줄어듭니다.`; },
  cxpxsay: () => `D램 가격(HBM 포함), ${Q(Q0)} = 100. 실선은 관세청의 수출 단가이고, 점선은 지금 가정입니다. ${YR().n}년부터의 두 선은 지금 정한 순이익에 맞는 가격입니다.`,
  how3: () => `계산 화면의 ‘메모리 가격이 ${Q(Q0)}의 몇 %일 때의 이익’은 ${YR().z}년의 판매량과 비용이 그대로 이어지고 세금 22%를 낸다고 보고 구했습니다. 낸드도 D램과 같은 비율로 바뀐다고 봅니다. 삼성전자의 메모리 이외 사업은 메모리 가격이 내리면 이익이 늘어난다고 보았습니다. 최근 분기 실적에서 두 값이 반대로 움직였기 때문이며, 분기에 0.3조~5조 원 범위로 제한했습니다. 가격은 관세청 통계에서 구한 D램 수출 단가(칩, 모듈, HBM이 든 복합부품의 금액 ÷ 중량)입니다. 이 값은 정한 순이익이 많은지 적은지 가늠하는 데만 쓰며, 이 값 때문에 계산한 주가가 바뀌지는 않습니다.`,
  how4: () => { const {r} = cur2(), y = YR(), k = VM.keep(D('rates')), w = (co, how) => n(worth(how, r[co].rate, k) * 100, 0), z = COS.map(([co]) => origin(co)), left = z.map((x) => { const v = x.path.filter((q) => q.open); return sum(v.map((q) => q.fcf)) / sum(v.map((q) => q.ni)); }), more2 = COS.map(([, nm], i) => `${nm} ${n(z[i].late, 0)}조 원에서 ${n(z[i].late / left[i], 0)}조 원`); return `${r.sec.b.year}년 몫으로 아직 주지 않은 환원, ${y.span}의 환원, ${y.z}년 말에 쌓인 현금, ${y.n}년부터 해마다 버는 순이익을 각각 요구수익률만큼 줄여 지금 가치로 바꾼 다음 더합니다. ${y.n}년부터는 같은 이익이 늘지도 줄지도 않고 계속 이어진다고 봅니다. 이익을 늘리지 않으면 새 공장을 지을 필요 없이 낡은 장비만 바꾸면 되므로, 순이익이 모두 주주의 몫이 된다고 보았습니다.${left.every((x) => x < .995) ? ` ${y.span}처럼 투자하고 남는 현금이 순이익의 ${left.map((x) => `${n(x * 100, 0)}%`).join('와 ')}라고 보면 지금 주가가 되는 데 필요한 순이익은 ${more2.join(', ')}으로 늘어납니다.` : ''} 쌓인 현금에는 세후 연 ${n(k, 1)}%의 이자가 붙는다고 봅니다(국고채 10년 금리 기준). 그래서 ${y.z}년 말의 현금 100원은 회사에 남겨 두면 ${A} ${w('sec', 0)}원과 ${B} ${w('hyn', 0)}원, 10년에 나누어 받으면 ${w('sec', 10)}원과 ${w('hyn', 10)}원의 가치로 계산합니다.`; },
  how5: () => { if (!goalAll()) return ''; const y = YR(), v = COS.map(([co]) => { const c = origin(co), p = c.path.find((q) => q.year === y.a), k = 1 + c.rate / 100; return VM.due(c.x) + p.own * Math.min(1, p.t) * c.u * k ** -p.t + c.goal * k ** -p.t; }), w = COS.map(([co], i) => (1 - v[i] / origin(co).goal) * 100); return `목표주가는 보통 1년 안에 도달할 것으로 보는 가격이고, 계산한 주가는 지금의 가치입니다. ${y.a}년 말에 목표주가가 된다고 보고 그동안 받는 환원까지 넣으면 지금 가치는 ${A} ${won(hun(v[0]))}, ${B} ${won(hun(v[1]))}으로 목표주가보다 ${n(w[0], 0)}%와 ${n(w[1], 0)}% 낮습니다. 차이가 작고 증권사마다 기준이 달라 계산에는 넣지 않았습니다.`; },
  how6: () => '물가와 시장이 커지면서 늘어나는 이익, 계산한 주가보다 싼 값에 자사주를 사서 없애는 효과는 넣지 않았습니다. 이 두 가지를 넣으면 필요한 이익은 더 작아집니다. 업황이 나빠질 때 회사가 생산을 줄이거나 투자를 바꾸는 것도 넣지 않았습니다.',
});
// ---------- 그림과 칸 ----------
// 호황 전의 이익: 순이익이 두 회사 모두 전망의 절반보다 적었던 가장 최근의 해
const calmNi = () => { const v = D('annual'), at = (co, y) => (v.find((q) => q.co === co && q.year === y) || {}).ni, ys = [...new Set(v.map((q) => q.year))].sort((a, z) => z - a), ok = ys.find((y) => COS.every(([co]) => num(at(co, y)) && at(co, y) < origin(co).avg / 2)) ?? last(ys); return {year: ok, sec: at('sec', ok), hyn: at('hyn', ok)}; };
// 과거 평균 ROE로 벌 때의 순이익: 전망이 끝나는 해 말의 자기자본에 평균 ROE를 곱하고, 쌓인 현금의 이자는 따로 세므로 뺀다
const roeNi = (co) => { const c = origin(co); return Math.max(0, (c.end.eq * one('roe_avg', (q) => q.co === co).mean - c.end.cash * VM.keep(D('rates'))) / 100); };
// 두 질문의 답을 가로와 세로로 놓은 표. 세부 가정은 지금 쓰는 값을 그대로 쓴다. 칸의 주가는 2028년까지의 몫에 해마다 버는 이익의 몫을 더한 값이므로 열마다 한 번만 계산한다
let memo2 = {}; const grid2 = (co) => {
  const {o, r} = cur2(), P = presets(), d = {cash: o.cash, pay: o.pay, ks: o.ks, kh: o.kh}, key = JSON.stringify(d) + asof(), kN = nearKey(), kL = lateKey(co), x = r[co]; if (memo2.key !== key) memo2 = {key};
  const cols = (memo2[co] ??= P.near.map((q) => ({k: q.k, t: q.t, v: q.v[co], c: core(co, {...START(), ...q.o, ...d})}))).map((q) => ({...q, on: q.k === kN})), rows = P.late.map((q) => ({k: q.k, t: q.h || q.t, v: q.v[co], on: q.k === kL}));
  if (!kN) cols.push({k: '', t: '직접', v: x.avg, c: x, on: true}); if (!kL) rows.push({k: '', t: '직접 정함', v: x.late, on: true}); [cols, rows].forEach((L) => L.sort((a, z) => a.v - z.v));
  return {cols, rows, at: (c, q) => c.c.early + c.c.pile + q.v * c.c.unit1};
};
// 가정 하나를 바꾸었을 때 계산한 주가가 얼마나 달라지는지. 두 회사의 폭을 함께 적는다
const tilt1 = (to, from = (o) => o) => { const {o, r} = cur2(), v = COS.map(([co]) => { const x = r[co]; return Math.round((fair(co, to(co, o, x), x.share).value / fair(co, from(o), x.share).value - 1) * 100); }), a = v.map(Math.abs), lo = Math.min(...a), hi = Math.max(...a); return `${lo === hi ? lo : `${lo}~${hi}`}% ${v[0] < 0 ? '내려갑니다' : '올라갑니다'}`; }, marked = (on, t) => (on ? [E('em', '', '바꿈'), t] : t);
Object.assign(V, {
  // 두 회사의 결과. 휴대폰에서는 누르면 아래의 막대와 그림이 그 회사의 값으로 바뀌고, 넓은 화면에서는 두 회사를 함께 보여 준다
  cxco(box) {
    const {r} = cur2(), wide = wideNav.matches; if (!box._r || !box.firstChild || box._w !== wide) { box._w = wide; box._r = COS.map(([co, nm, c]) => { const v = b(''), w = E('span', 'lb0'), nm1 = E('span', 'nm', E('i', {'aria-hidden': 'true'}), nm), e = wide ? E('div', {class: 'rcw', style: `--c:var(--${c})`}, nm1, v, w) : E('button', {type: 'button', style: `--c:var(--${c})`}, nm1, v, w); if (!wide) e.addEventListener('click', () => takeCo(co)); return {co, e, v, w}; }); box.replaceChildren(...box._r.map((q) => q.e)); }
    const slim = box.clientWidth < 306; box._r.forEach((q) => { const x = r[q.co], was1 = q.v.textContent, d = Math.round((x.value / x.now - 1) * 100); if (!wide) q.e.setAttribute('aria-pressed', String(S.co === q.co)); put2(q.v, about(x.value)); put2(q.w, same(x.value, x.now) || !d ? [slim ? '지금 ' : '지금 주가 ', E('em', '', slim ? `${man1(x.now)} 원` : won(x.now))] : E('em', d > 0 ? 'up' : 'dn', `지금${slim ? '' : ' 주가'}보다 ${n(Math.abs(d), 0)}% ${d > 0 ? '높음' : '낮음'}`)); if (was1 && was1 !== q.v.textContent && S.co !== q.co && !wide) { q.e.classList.remove('lit'); void q.e.offsetWidth; q.e.classList.add('lit'); } });
  },
  // 두 질문. 모양을 똑같이 만들어 하나를 써 보면 다른 하나도 알 수 있게 한다: 번호와 이름, 고른 금액, 막대, 단추 네 개, 금액의 뜻
  cxin(box) {
    const {r} = cur2(), wide = wideNav.matches, y = YR(), P = presets(), g = LEV.g, key = `${asof()} ${wide}`;
    if (!box._q || !box.firstChild || box._at !== key) {
      box._at = key; const q = box._q = {}, opt = (K, f) => K.map((x) => { const s1 = sm(''), e = E('button', {type: 'button'}, E('span', '', x.t), s1); e.addEventListener('click', () => f(x)); return {...x, e, s1}; }), ask1 = (no, t, body, K, say) => { const v = b(''), cap = E('p', 'cqc'); return {v, cap, e: E('div', {class: 'cqb', 'data-q': no, role: 'group', 'aria-label': say}, E('p', 'cqh', E('i', {class: 'cqn', 'aria-hidden': 'true'}, String(no)), E('span', '', t), v), body, E('div', 'cqo', K.map((x) => x.e)), cap)}; };
      const i1 = E('input', {type: 'range', class: 'ri', id: 'x-g', min: g.lo, max: g.hi, step: g.st, 'aria-label': `${y.span}에 한 해 평균으로 버는 순이익`}), go1 = (z) => setLever('g', Math.min(g.hi, Math.max(g.lo, ten(offNow(), z)))); i1.addEventListener('input', () => setLever('g', +i1.value)); q.r1 = rail(i1);
      q.K1 = opt(P.near, (x) => setWay(x.k)); q.a1 = ask1(1, `${y.span} 평균`, E('div', 'rul', press('−', `${y.span} 이익 낮추기`, () => go1(-1)), q.r1.tr, press('+', `${y.span} 이익 높이기`, () => go1(1))), q.K1, `${y.span}에 한 해 평균으로 버는 순이익`);
      q.r2 = COS.map(([co, nm, c]) => { const i = E('input', {type: 'range', class: 'ri', min: 0, max: origin(co).top, step: 5, 'aria-label': `${nm}, ${y.n}년부터 해마다 버는 순이익`}), w = rail(i), v = b(''), step = (z) => setLate(co, Math.max(0, ten(cur2().r[co].late, z))); i.addEventListener('input', () => setLate(co, +i.value)); return {...w, co, v, e: E('div', {class: 'pcrow', 'data-co': co, style: `--c:var(--${c})`}, E('span', 'nm', E('i', {'aria-hidden': 'true'}), nm), E('div', 'rul', press('−', `${nm} 순이익 10조 원 줄이기`, () => step(-1)), w.tr, press('+', `${nm} 순이익 10조 원 늘리기`, () => step(1))), v)}; });
      q.K2 = opt(P.late.filter((x) => x.k !== 'omdia'), (x) => change(() => COS.forEach(([co]) => putLate(co, x.v[co])))); q.a2 = ask1(2, `${y.n}년부터 해마다`, E('div', 'cqr', q.r2.map((x) => x.e)), q.K2, `${y.n}년부터 해마다 버는 순이익`); box.replaceChildren(q.a1.e, q.a2.e);
    }
    const q = box._q, L = seen2(), at = (x) => Math.min(1, Math.max(0, (x - g.lo) / (g.hi - g.lo))), off = offNow(), jo = (f) => L.map((co) => `${n(f(co), 0)}조`).join(', '), big = (f) => (wide ? L.map((co) => `${nameOf2(co)} ${n(f(co), 0)}조`).join(', ') : [sm(nameOf2(S.co)), `${n(f(S.co), 0)}조`]);
    q.r1.i.value = off; q.r1.i.setAttribute('aria-valuetext', `${L.map((co) => `${nameOf2(co)} ${n(r[co].avg, 0)}조 원`).join(', ')}, 증권사 전망${Math.abs(off) < .5 ? '대로' : `보다 ${more1(Math.round(off))}`}`); railSync(q.r1, at(0), at(off), q.K1.map((x) => at(x.g))); put2(q.a1.v, big((co) => r[co].avg), ' 원'); put2(q.a1.cap, T.cxn1()); const k1 = nearKey(); q.K1.forEach((x) => { x.e.setAttribute('aria-pressed', String(x.k === k1)); put2(x.s1, jo((co) => x.v[co])); });
    q.r2.forEach((w) => { const x = r[w.co], top = origin(w.co).top; w.e.classList.toggle('off', !wide && w.co !== S.co); if (Math.abs(+w.i.value - x.late) > 2.5) w.i.value = x.late; w.i.setAttribute('aria-valuetext', `한 해 ${n(x.late, 0)}조 원, 계산한 주가 ${about(x.value)}`); railSync(w, origin(w.co).late / top, x.late / top, q.K2.map((k) => k.v[w.co] / top)); put2(w.v, `${n(x.late, 0)}조`); }); put2(q.a2.v, wide ? '' : [big((co) => r[co].late), ' 원']); put2(q.a2.cap, T.cxn2()); const k2 = allKey(L); q.K2.forEach((x) => { x.e.setAttribute('aria-pressed', String(x.k === k2)); put2(x.s1, jo((co) => x.v[co])); });
  },
  // 나머지 가정은 한 줄로 줄여 지금 쓰는 값만 보여 준다. 누르면 한 창에서 모두 바꿀 수 있다
  cxdet(box) { const {o, r} = cur2(), k = detK(), had = box.contains(document.activeElement); box.replaceChildren(E('button', {type: 'button', class: 'dl', 'data-open': 'calc-set'}, E('span', '', '세부 가정', sm(`요구수익률 ${seen2().map((co) => rt(r[co].rate)).join('와 ')}, 쌓인 현금 ${cashK().find(([x]) => x === o.cash)[2]}, 환원 ${n(r.sec.pay, 0)}%`)), b(k ? `${k}개 바꿈` : '처음 값'), E('i', {class: 'chev', 'aria-hidden': 'true'}))); if (had) box.firstChild.focus({preventScroll: true}); },
  // 안내 한 줄과 단추 세 개. 단추의 자리는 늘 같다
  cxst(box) {
    // 처음 값으로 돌아가면 그 단추를 누를 수 없게 되므로 초점을 첫 단추로 옮긴다
    const had = box.contains(document.activeElement), btn = (t, c, f, off) => { const e = E('button', {type: 'button', class: c, disabled: off ? '' : null}, t); e.addEventListener('click', f); return e; }, w = mine(), own1 = COS.some(([co]) => w[co]), dirty = !untouched();
    const say1 = old1 ? '예전 화면에서 만든 주소여서 처음 값으로 열었습니다.' : lent ? `다른 사람이 보낸 가정입니다. ${kept2() ? '내가 바꾼 값은 지워지지 않았습니다.' : '막대를 움직여 바꿀 수 있습니다.'}` : again1 && dirty ? '지난번에 바꾼 값이 남아 있습니다.' : dirty ? '가정에 따른 계산이며 목표주가나 매매 의견이 아닙니다.' : `지금 주가(${md(one('stock_now').asof)} 종가)에서 시작하며, 이 사이트의 의견이 아닙니다.`;
    const K = [btn(own1 ? '내가 산 가격' : '가격 직접 넣기', 'own', () => show('calc-mine')), btn(lent && kept2() ? '내 계산으로' : '처음 값으로', 'un1', lent ? backMine : reset2, !lent && !dirty), btn('결과 보내기', 'snd', (e) => send(e.currentTarget))]; box.replaceChildren(E('p', '', say1), E('div', 'cb3', K)); if (had) K[0].focus({preventScroll: true});
  },
  cxband(box) { const {r} = cur2(); box.replaceChildren(E('p', '', '계산한', E('br'), '주가'), ...COS.map(([co, nm, c]) => { const e = E('button', {type: 'button', 'aria-pressed': String(S.co === co), style: `--c:var(--${c})`}, E('span', '', E('i', {'aria-hidden': 'true'}), nm), b(about(r[co].value))); e.addEventListener('click', () => takeCo(co)); return e; }), untouched() ? E('span', '') : (() => { const e = E('button', {type: 'button', class: 'rs'}, '처음', E('br'), '값으로'); e.addEventListener('click', reset2); return e; })()); },
  // 연도별 순이익: 채움은 실적, 빗금은 증권사 전망, 옅은 색은 보는 사람의 가정이다
  cxyr(box) {
    const {r} = cur2(), y = YR(), L = COS.filter(([co]) => seen2().includes(co)), top1 = (co) => { const x = r[co], z = origin(co); return Math.max(L.length > 1 ? 0 : z.top * .9, x.late, goalOk(co) ? x.need(x.goal) : 0, ...Object.values(x.ni)); }, mx1 = Math.max(...L.map(([co]) => top1(co))), g = ([co, nm, c]) => {
      const x = r[co], z = origin(co), a = [...D('annual')].filter((q) => q.co === co).sort(by('year')).pop(), rows1 = [[`${a.year}년 실적`, a.ni, ''], ...Object.keys(x.ni).filter((q) => +q > a.year).sort().map((q) => [`${q}년 전망`, x.ni[q], 'fc', z.ni[q]])], mx = Math.max(mx1, ...rows1.map((q) => q[1])), need1 = goalOk(co) ? Math.max(0, x.need(x.goal)) : null, row = (t, v, k, w) => { const u = E('u', ''); u.style.width = `${Math.max(.6, (v / mx) * 100)}%`; return E('div', `bar ${k}`, E('span', '', t), E('span', 'cut1', u, k === 'me' && need1 !== null && Math.abs(need1 - x.late) > 1 ? (() => { const i = E('i', {'aria-hidden': 'true'}); i.style.left = `${Math.min(100, (need1 / mx) * 100)}%`; return i; })() : ''), E('span', '', n(v, 0), w !== undefined && Math.abs(v - w) >= .5 ? sm(`증권사 ${n(w, 0)}`) : '')); };
      return E('div', {class: 'af yr', style: `--c:var(--${c})`}, L.length > 1 ? E('h3', '', coName(co)) : '', ...rows1.map((q) => row(...q)), row(`${y.n}년부터`, x.late, 'me'));
    }; box.replaceChildren(L.length > 1 ? E('div', 'g2 yr2', L.map(g)) : g(L[0]));
  },
  cxs(box) { const ks = box.dataset.k.split(',').filter((k) => !(['d4', 'n4'].includes(k) && lastQ() >= '2026Q4')); if ($$('.lv2', box).length !== ks.length) box.replaceChildren(...ks.map(lever)); const m = cur2(); $$('.lv2', box).forEach((e) => leverSync(e, m)); },
  cxrows(box) { if (!box.firstChild) box.replaceChildren(E('div', 'ml', [['계산 과정 확인하기', '받는 때마다 나눈 주당 금액입니다', 'calc-check'], ['계산 방법과 한계', '주가를 계산한 순서와 계산에 넣지 않은 것을 설명합니다', 'calc-how']].map(([t, x, id]) => E('button', {type: 'button', class: 'mr', 'data-open': id}, E('span', '', b(t), E('small', '', x)), E('i', {class: 'chev', 'aria-hidden': 'true'}))))); },
  // 세부 가정만 처음 값으로 되돌린다. 첫 화면의 두 질문은 그대로 둔다
  cxres(box) { const k = detK(), had = box.contains(document.activeElement), e = E('button', {type: 'button', class: 'to', disabled: k ? null : ''}, k ? '세부 가정을 모두 처음 값으로' : '모두 처음 값입니다'); e.addEventListener('click', resetDet); box.replaceChildren(e); if (had && k) e.focus({preventScroll: true}); },
  // 창 안에서 값을 바꾸는 동안에도 결과가 보이게 맨 위에 붙인다
  cxlive(box) { const {r} = cur2(); box.replaceChildren(E('p', '', '계산한', E('br'), '주가'), ...COS.map(([co, nm, c]) => E('p', '', dot(`var(--${c})`), nm, b(about(r[co].value)), num(r[co].now) ? E('small', 'nowp', `지금 ${man(r[co].now)} 원`) : ''))); },
  // 가로는 첫 번째 질문, 세로는 두 번째 질문이다. 지금 고른 줄과 칸을 진하게 표시하고, 칸을 누르면 두 질문의 답이 함께 바뀐다
  cxlad(box) {
    const L = seen2(), y = YR(), P = presets(), {r} = cur2(), had = box.contains(document.activeElement) ? document.activeElement.dataset.i : null, no = (k) => E('i', {class: 'cqn', 'aria-hidden': 'true'}, String(k)), man0 = (v) => n(v / 1e4, v >= 1e6 ? 0 : 1);
    box.replaceChildren(...L.flatMap((co) => { const m = grid2(co), now1 = r[co].now, pick1 = (c, q) => change(() => { if (c.k) { delete S.set.g; const w = wayOf(c.k), z = base0(); PXK.forEach((k) => delete S.set[k]); WAYK.forEach((k) => { if (w[k] !== z[k]) S.set[k] = w[k]; }); } if (q.k) { const v = P.late.find((x) => x.k === q.k).v; COS.forEach(([c1]) => putLate(c1, v[c1])); } }); return E('div', '', L.length > 1 ? E('h3', '', coName(co)) : '', E('table', {class: `cmx${m.cols.length > 4 ? ' five' : ''}`}, E('thead', '', E('tr', '', E('td', ''), E('th', {colspan: m.cols.length, scope: 'colgroup'}, no(1), `${y.span} 평균`)), E('tr', '', E('th', {scope: 'col', class: 'cmc'}, no(2), `${y.n}년부터`), m.cols.map((c) => E('th', {scope: 'col', class: c.on ? 'on' : null}, c.t.length > 3 ? [c.t.slice(0, 2), E('wbr'), c.t.slice(2)] : c.t, sm(`${n(c.v, 0)}조`))))), E('tbody', '', m.rows.map((q) => E('tr', '', E('th', {scope: 'row', class: q.on ? 'on' : null}, q.t, sm(`${n(q.v, 0)}조`)), m.cols.map((c) => { const v = m.at(c, q), d = Math.round((v / now1 - 1) * 100), e = E('button', {type: 'button', class: d > 0 ? 'up' : d < 0 ? 'dn' : null, 'data-i': `${co}${c.k}-${q.k}`, 'aria-pressed': String(c.on && q.on), 'aria-label': `${y.span} ${c.t}, ${y.n}년부터 ${q.t}: ${about(v)}`}, man0(v)); e.addEventListener('click', () => pick1(c, q)); return E('td', c.on || q.on ? 'on' : '', e); })))))); })); if (had !== null) { const e = $(`[data-i="${had}"]`, box) || $('[aria-pressed=true]', box); if (e) e.focus({preventScroll: true}); }
  },
  // 가로와 세로에 놓은 가정이 각각 무엇인지
  cxdef(box) {
    const y = YR(), p = (v) => `${n(Math.abs(v), 0)}%`, bear = wayOf('bear'), t = COS.map(([co, nm]) => ({nm, t: targets(co)})), a = presets().a, K = [['급락', `D램 가격이 ${y.a}년에 분기마다 ${p(CRASH.d1)} 내리는 경우입니다. 장기계약의 하한 가격은 반영하지 않았습니다. 한국기업평가가 ${B}에 대해 계산한 기본 시나리오와 이익이 비슷합니다.`], ['하락', `D램 가격이 ${y.a}년 하반기에 분기마다 ${p(bear.d2)}, ${y.z}년에 분기마다 ${p(bear.d3)} 내리는 경우입니다. 이익은 키움증권의 전망과 비슷합니다.`], ['상승', `D램 가격이 ${y.a}년에도 계속 오르는 경우입니다. ${y.a}년 이익은 노무라와 LS증권의 전망 사이에 있습니다.`], [`${a.year}년만큼`, '두 회사의 순이익이 모두 지금 전망의 절반보다 적었던 가장 최근의 해입니다.'], ['지금 주가 기준', '증권사 전망대로 번 뒤에 지금 주가가 되는 데 필요한 금액입니다.'], ['과거 평균', '과거 평균 ROE로 벌 때의 금액이며, 쌓인 현금에서 나오는 이자는 뺐습니다.'], ...(presets().late.some((q) => q.k === 'omdia') ? [['옴디아 전망', '옴디아가 전망한 2030년 D램 가격이 이어질 때의 금액입니다.']] : []), ...(goalAll() ? [['목표주가 기준', `증권사 전망대로 번 뒤에 목표주가 평균이 되는 데 필요한 금액입니다. ${md(tgAt())} 집계로 ${t.map((q) => `${q.nm} ${man1(q.t.avg)} 원`).join(', ')}입니다.${t.every((q) => q.t.n) ? ` 보고서나 기사로 확인한 곳은 ${t.map((q) => `${q.nm} ${q.t.n}곳이 ${wonSpan(q.t.lo, q.t.hi)} 원`).join(', ')}입니다.` : ''}`]] : [])];
    box.replaceChildren(E('dl', 'cdl', K.map(([k, v]) => [E('dt', '', k), E('dd', '', v)])));
  },
  // 메모리 가격을 바꾼 결과: 증권사 전망에서 얼마나 달라졌는지, 그 뒤의 이익을 어떻게 보느냐에 따라 주가가 얼마나 다른지
  cxpxr(box) {
    const {o, r} = cur2(), y = YR(), a = calmNi(), cell = (co, q) => { const v = Math.round(r[co].op[q]), z = Math.round(r[co].cons[q]); return [`${n(v, 0)}조 원`, sm(v === z ? '전망대로' : `전망 ${n(z, 0)}에서 ${s(v - z, 0)}`)]; }, at = (f) => COS.map(([co]) => { const v = Math.max(0, f(co)); return {v, p: fairAt(co, o, v).value}; }), row = (t, L, c) => ({c, k: [t, ...L.map((x) => [about(x.p), sm(`해마다 ${n(x.v, 0)}조 원`)])]});
    const K = o.px || o.g ? [row(`${y.n}년부터 ${a.year}년만큼 벌 때의 주가`, at((co) => a[co])), row(`${y.n}년부터 지금 정한 만큼 벌 때의 주가`, at((co) => r[co].late), 'sum'), row(`${y.n}년부터 ${y.z}년만큼 벌 때의 주가`, at((co) => r[co].ni[y.z]))] : [];
    box.replaceChildren(table([['계산한 결과'], [A, 'r'], [B, 'r']], [...r.sec.open.map((q) => [`${q}년 영업이익`, ...COS.map(([co]) => cell(co, q))]), ...K], {cls: 'vt', w: [40, 30, 30]}), K.length ? E('p', 'note', `${y.n}년 이후의 이익을 어떻게 보느냐에 따라 주가가 크게 달라집니다. 셋 가운데 어느 것이 맞을지는 알 수 없습니다. ${y.n}년부터의 금액은 계산 화면의 두 번째 막대에서 바꿀 수 있습니다.`) : '');
  },
  // 과거의 D램 가격과 지금 가정이 만드는 앞으로의 가격을 한 줄로 잇는다
  cxpx(box) {
    const {o, r} = cur2(), wide = box.clientWidth >= 520, f = frame(box, wide ? 232 : 196, '과거의 D램 가격과 가정이 만드는 앞으로의 가격'), y0 = 2022, qi = (q) => +q.slice(0, 4) + (+q[5] - .5) / 4, hist = []; for (let q = `${y0}Q1`; q <= lastQ(); q = M.step(q, 1)) { const v = pxq(q); if (v) hist.push([q, (100 * v) / pxq(Q0)]); }
    const way = road(o), LV = COS.map(([co, nm, c]) => ({nm, c, v: levelOf(co, o, r[co].late)})), zx = 2031.6, mb = 24, mt = 26, hi = Math.max(125, ...way.map((x) => x[1] * 1.06), ...LV.map((x) => Math.min(220, x.v) * 1.08)), lb = tw('100') + 8, rb = 30, X = (v) => lb + ((v - y0) / (zx - y0)) * (f.w - lb - rb), Y = (v) => f.h - mb - (Math.min(v, hi) / hi) * (f.h - mb - mt), path = (L) => L.map(([x, v], i) => `${i ? 'L' : 'M'}${X(x).toFixed(1)},${Y(v).toFixed(1)}`).join(''), add = (...k) => f.g.append(...k), ln = (d, st) => G('path', {d, style: `fill:none;stroke-linejoin:round;stroke-linecap:round;${st}`});
    add(G('rect', {x: X(2029), y: mt - 8, width: X(zx) - X(2029), height: f.h - mb - mt + 8, style: 'fill:var(--wash)'}), text((X(2029) + X(zx)) / 2, 11, wide ? '2029년부터' : '2029년~', 'middle', 'k')); [0, 50, 100].forEach((v) => add(G('line', {class: v ? 'gl' : 'zl', x1: lb, x2: X(zx), y1: Y(v), y2: Y(v)}), text(lb - 8, Y(v) + 4, String(v), 'end'))); for (let y = y0; y <= 2031; y += wide ? 1 : 2) add(text(X(y + .5), f.h - 6, wide && f.w > 640 ? `${y}년` : `${String(y).slice(2)}년`, 'middle'));
    add(ln(path(hist.map(([q, v]) => [qi(q), v])), `stroke:${C.g[0]};stroke-width:2.4`), ln(path(way.map(([q, v]) => [qi(q), v])), `stroke:${C.g[0]};stroke-width:2.4;stroke-dasharray:5 5`)); LV.forEach((x) => add(ln(path([[2029, x.v], [zx, x.v]]), `stroke:var(--${x.c});stroke-width:3.4`))); spread(LV.map((x) => ({y: Y(x.v), t: n(x.v, 0)})), mt, f.h - mb, 15).forEach((e) => add(text(X(zx) + 6, e.y + 5, e.t, 'start', 'k'))); add(G('circle', {cx: X(qi(way[0][0])), cy: Y(way[0][1]), r: 4, style: `fill:${C.g[0]}`}));
    const all = [...hist, ...way.slice(1)]; hover(f.g, (v) => { const k = f.g.getBoundingClientRect(), x = y0 + ((v.clientX - k.left - lb) / (f.w - lb - rb)) * (zx - y0); if (x > 2029) return ['2029년부터', LV.map((q) => [`${q.nm} 이익에 맞는 가격`, n(q.v, 0)])]; const p = all.reduce((a, c) => (Math.abs(qi(c[0]) - x) < Math.abs(qi(a[0]) - x) ? c : a)); return [`${Q(p[0])}${p[0] > lastQ() ? ' 가정' : ''}`, [['D램 가격', n(p[1], 0)]]]; });
  },
  // 쌓인 현금을 언제 받는다고 보느냐에 따라 달라지는 주가
  cxcash(box) {
    const {o, r} = cur2(), had = box.contains(document.activeElement), at = (co, how) => fair(co, {...o, cash: how}, r[co].share).value;
    box.replaceChildren(E('div', {class: 'whn', role: 'group', 'aria-label': '쌓인 현금을 받는 때'}, E('p', 'hd', E('span', '', '계산한 주가(원)'), COS.map(([, nm]) => E('span', '', nm))), cashK().map(([k, t, , why]) => { const e = E('button', {type: 'button', 'aria-pressed': String(k === o.cash)}, b(t), COS.map(([co, nm]) => E('span', '', E('span', 'sr', `${nm} `), man1(at(co, k)))), sm(why)); e.addEventListener('click', () => change(() => { if (k) S.set.cash = k; else delete S.set.cash; })); return e; }))); if (had) $('[aria-pressed=true]', box).focus({preventScroll: true});
  },
  // 요구수익률의 처음 값과 더 조심스러운 값. 누르면 두 회사의 값이 함께 바뀐다
  cxrate(box) {
    const {o, r} = cur2(), had = box.contains(document.activeElement), K = rateK(), at = (co, v) => fair(co, {...o, [RK[co]]: v}, r[co].share).value, on = K.findIndex((q) => COS.every(([co]) => Math.abs(r[co].rate - q.v[co]) < .01));
    box.replaceChildren(E('div', {class: 'whn', role: 'group', 'aria-label': '요구수익률'}, E('p', 'hd', E('span', '', '계산한 주가(원)'), COS.map(([, nm]) => E('span', '', nm))), K.map((q, i) => { const e = E('button', {type: 'button', 'aria-pressed': String(i === on)}, b(COS.map(([co]) => rt(q.v[co])).join('와 ')), COS.map(([co, nm]) => E('span', '', E('span', 'sr', `${nm} `), man1(at(co, q.v[co])))), sm(q.why)); e.addEventListener('click', () => change(() => COS.forEach(([co]) => { const k = RK[co]; if (q.v[co] === wasOf(k)) delete S.set[k]; else S.set[k] = q.v[co]; }))); return e; }))); const p = had && $('[aria-pressed=true]', box); if (p) p.focus({preventScroll: true});
  },
  // 처음 값을 정한 방법. 2026년 12월 31일에 구한 값이므로 자료가 갱신되어도 바꾸지 않는다
  cxrate3(box) {
    const y = YR(), at = (co, k) => { const c = core(co, {...START(), [RK[co]]: k}); return n(Math.max(0, c.need(c.now)), 0); }, u = 'https://www.hanaroetf.com/_upload/public/fund-content/6kM5fPMP8JvZmr2u/yn9mRF4BlqVT9EHk.pdf', K = ['증권사 세 곳의 평균', '실제로 번 이익', '국고채 금리와 위험 프리미엄'];
    box.replaceChildren(table([['방법'], [A, 'r'], [B, 'r']], [...K.map((t, k) => [t, ...COS.map(([co]) => `${n(RATE3[co][k], 2)}%`)]), {c: 'sum', k: ['세 값의 평균', ...COS.map(([co]) => `${n(sum(RATE3[co]) / 3, 2)}%`)]}], {cls: 'vt', w: [44, 26, 30]}), E('p', 'note', '2026년 12월 31일에 이 평균을 반올림해 정했습니다. 어느 한 방법도 정확하다고 보기 어려워 세 값을 같은 비중으로 썼습니다. 값이 자주 바뀌면 주가와 가정 가운데 무엇이 달라졌는지 알기 어려우므로, 해마다 1월 말에 확정 실적이 나온 뒤에만 다시 살펴봅니다.'), E('dl', 'cdl gap20', [
      [K[0], ['목표주가를 계산할 때 쓴 자기자본비용입니다. 삼성전자는 ', link('교보증권 8.6%', u), ', ', link('키움증권 9.8%', 'https://bbn.kiwoom.com/rfCR12522'), ', ', link('NH투자증권 10.1%', 'https://www.news1.kr/finance/general-stock/6174803'), '이고, SK하이닉스는 ', link('교보증권 10.85%', u), ', ', link('NH투자증권 13.0%', 'https://www.newspim.com/news/view/20260730000086'), ', ', link('KB증권 14.1%', 'https://marketin.edaily.co.kr/News/ReadE?newsId=03034006645617840'), '입니다.']],
      [K[1], '평균 ROE를 평균 PBR로 나눈 값입니다. 주가 100원마다 한 해에 실제로 9.14원과 12.10원을 벌었다는 뜻입니다. ROE는 2016~2025년 평균인 12.68%와 18.17%, PBR은 2013~2025년 평균인 1.387배와 1.502배를 썼습니다.'],
      [K[2], ['국고채 10년 금리 3.68%에 위험 프리미엄 7.5%와 베타를 곱한 값을 더하고, 성장률 2.3%를 뺐습니다. 베타는 코스피가 1% 움직일 때 주가가 움직인 폭이며, 2011~2026년의 월별 주가로 구하면 1.19와 1.57입니다. 위험 프리미엄과 성장률은 ', link('KB증권 보고서', 'https://rdata.kbsec.com/pdf_data/20260528173943487E.pdf'), `의 값입니다. 성장률을 뺀 까닭은 이 화면이 ${y.n}년부터 이익이 늘지 않는다고 보기 때문입니다. 빼지 않으면 세 값의 평균은 10.42%와 13.40%로 높아지지만, 반올림하면 똑같이 10%와 13%입니다.`]],
      ['전에 쓰던 12.3%와 15.7%', [link('하나증권', 'https://www.hanaw.com/main/research/research/download.cmd?bbsSeq=1290063&attachFileSeq=1&bbsId=&dbType=&bbsCd=1260'), `이 2010~2026년의 PBR과 예상 ROE로 구한 값입니다. 예상 이익이 크게 늘어난 2026년이 들어 있어 높게 나온 것으로 보고 바꾸었습니다. 이 값을 쓰면 지금 주가가 되는 데 필요한 ${y.n}년부터의 순이익은 ${COS.map(([co, nm]) => `${nm} ${n(origin(co).late, 0)}조 원에서 ${at(co, RATE0[co])}조 원`).join(', ')}으로 늘어납니다.`]],
    ].map(([k, v]) => [E('dt', '', k), E('dd', '', v)])));
  },
  // 요구수익률과 2029년 이후 이익에 따라 달라지는 주가. 왼쪽만 %로 적고 위쪽은 금액으로 적어 둘이 섞여 보이지 않게 한다
  // 위쪽 금액은 전망의 10분의 1을 어림한 값의 1, 2, 4, 6, 8배이고, 그 가운데 지금 고른 금액과 가장 가까운 것을 지금 고른 금액으로 바꾼다. 그래서 노란 칸의 주가는 창 위의 계산한 주가와 같다
  cxgrid(box) {
    const {o, r} = cur2(), co = pick.cxg || S.co, x = r[co], y = YR(), a = calmNi(), av = origin(co).avg, u = av / 10, q = u >= 20 ? 10 : u >= 5 ? 5 : 1, K = [1, 2, 4, 6, 8].map((k) => k * Math.max(q, Math.round(u / q) * q)), at = K.reduce((m, v, i) => (Math.abs(v - x.late) < Math.abs(K[m] - x.late) ? i : m), 0), R1 = [-3, -1.5, 0, 1.5, 3].map((d) => x.rate + d).filter((v) => v > 3), on = (f, t) => (f ? b(t) : t); pick.cxg = co; K[at] = x.late;
    const e = table([['요구수익률'], ...K.map((k, i) => [on(i === at, `${n(k, 0)}조`), 'r'])], R1.map((v) => { const c = v === x.rate ? x : core(co, {...o, [RK[co]]: v}); return [on(c === x, `${n(v, 1)}%`), ...K.map((k, i) => on(c === x && i === at, n((c.early + c.pile + k * c.unit1) / 1e4, x.now >= 1e6 ? 0 : 1)))]; }), {cls: 'tight g6', w: [20, 16, 16, 16, 16, 16]});
    $('thead', e).prepend(E('tr', 'ov', E('th', ''), E('th', {colspan: K.length}, E('span', '', `${y.n}년부터 해마다 버는 순이익`))));
    box.replaceChildren(chooser(box, 'cxgrid', '회사', [['sec', A], ['hyn', B]], 'cxg'), e, E('p', 'note', `참고로 ${co === 'sec' ? A : B}는 ${a.year}년에 순이익 ${n(a[co], 0)}조 원을 벌었고, 증권사는 ${y.span}에 한 해 평균 ${n(av, 0)}조 원을 번다고 전망합니다.`));
  },
  // 검산표: 줄마다의 주당 금액을 더하면 계산한 주가가 된다
  cxcheck(box) {
    const {o, r} = cur2(), co = pick.cxk || S.co, x = r[co], y = YR(), k = x.rate / 100, disc = (t) => (1 + k) ** -t, due = VM.due(x.x), L = [[`${x.b.year}년 몫의 남은 환원`, '회사가 밝힌 계획 가운데 아직 주지 않은 금액입니다.', due / x.u, 1, due]]; pick.cxk = co;
    x.path.filter((q) => q.own && q.t > 0).forEach((q) => { const m = q.own * Math.min(1, q.t); L.push([`${q.year}년 환원`, `순이익 ${n(x.ni[q.year])}조 원(영업이익 ${n(x.op[q.year])}조 원)에서 투자하고 남는 현금은 ${n(q.fcf)}조 원이고, 그 ${n(x.pay, 0)}%를 돌려줍니다.`, m, disc(q.t), m * disc(q.t) * x.u]); });
    L.push([`${y.z}년 말에 쌓인 현금`, `${n(x.end.cash)}조 원의 ${n(x.w * 100, 1)}%를 인정합니다. ${o.cash ? '' : `이자율 ${n(VM.keep(x.x.rates), 2)}%를 요구수익률 ${rt(x.rate)}로 나눈 비율입니다.`}`, x.end.cash * x.w, x.d, x.pile], [`${y.n}년부터 해마다`, `순이익 ${n(x.late)}조 원을 요구수익률 ${rt(x.rate)}로 나눈 금액입니다.`, x.late / k, x.d, x.parts[2]]); const T1 = Math.round(x.value), per = L.map((q) => Math.round(q[4])); per[per.length - 1] = T1 - sum(per.slice(0, -1));
    box.replaceChildren(chooser(box, 'cxcheck', '회사', [['sec', A], ['hyn', B]], 'cxk'), table([['언제 받는 돈'], [un('금액', '조 원'), 'r'], ['할인 배수', 'r'], [un('주당', '원'), 'r']], [...L.map((q, i) => [[b(q[0]), q[1] ? sm(q[1]) : ''], n(q[2]), q[3].toFixed(3), n(per[i], 0)]), {c: 'sum', k: ['계산한 주가', n(sum(L.map((q) => q[2] * q[3]))), '', n(T1, 0)]}], {cls: 'ck', w: [46, 18, 14, 22]}), E('p', 'note', `주식 수는 자사주를 뺀 ${x.b.shares < 10 ? x.b.shares.toFixed(3) : n(x.b.shares, 2)}억 주입니다. 할인 배수는 나중에 받을 1원을 지금 가치로 바꾼 값으로, ${md(x.x.q.asof)}부터 그해 말까지의 날수를 셉니다. 금액에 할인 배수를 곱하고 주식 수로 나누면 주당 금액이 됩니다. 합계의 금액은 지금 가치입니다.`));
  },
  // 가격을 적으면 그 가격이 되는 데 필요한 순이익을 바로 보여 준다
  cxbuy(box) {
    const w = mine(), {r} = cur2(), y = YR(), had = COS.some(([co]) => w[co]), read = (i) => +i.value.replace(/[^\d]/g, ''), F1 = COS.map(([co, nm]) => { const i = E('input', {inputmode: 'numeric', autocomplete: 'off', 'aria-label': `${nm} 주가(원)`, value: n(w[co] || r[co].goal, 0)}), a = E('p', 'ans'), tell = () => { const p = read(i), x = r[co], v = x.need(p); put2(a, !p ? '가격을 적어 주세요.' : v < 0 ? `${y.z}년까지 받을 돈과 쌓인 현금의 가치인 ${won(hun(x.early + x.pile))}보다 낮아, 그 뒤의 이익이 없어도 되는 가격입니다.` : `${y.n}년부터 해마다 순이익 ${n(v, 0)}조 원을 벌어야 합니다. ${y.span} 평균의 ${n((v / x.avg) * 100, 0)}%입니다.`); }, q = {co, nm, i, a, tell, typed: !!w[co]}; i.addEventListener('input', () => { const at = i.value.length - i.selectionEnd, p = read(i); i.value = p ? n(p, 0) : ''; const k = Math.max(0, i.value.length - at); i.setSelectionRange(k, k); q.typed = true; tell(); }); i.addEventListener('focus', () => i.select()); tell(); return q; });
    const fill = (f) => F1.forEach((q) => { q.i.value = n(f(q.co), 0); q.typed = false; q.tell(); }), bt = (t, f) => { const e = E('button', {type: 'button'}, t); e.addEventListener('click', () => fill(f)); return e; }, sv = E('input', {type: 'checkbox', role: 'switch'}), ok = E('button', {type: 'button', class: 'sho'}, '이 가격으로 계산하기'); sv.checked = had;
    ok.addEventListener('click', () => { const p = Object.fromEntries(F1.map((q) => [q.co, read(q.i)]).filter(([, v]) => v > 0)), own = Object.fromEntries(F1.filter((q) => q.typed && p[q.co]).map((q) => [q.co, p[q.co]])); box1('mm.mine', sv.checked && Object.keys(own).length ? JSON.stringify(own) : ''); fitTo((x) => p[x.co]); sh.close(); if (panel().id === 'calc') scrollTo({top: 0, behavior: 'auto'}); else go('calc'); });
    box.replaceChildren(...F1.map((q) => E('div', 'inb', E('label', 'in1', E('span', '', q.nm), q.i, E('em', '', '원')), q.a)), E('div', 'cats', COS.every(([co]) => goalOk(co)) ? bt('목표주가 평균', (co) => r[co].goal) : '', COS.every(([co]) => targets(co).m) ? bt(monOld() ? '한 달 평균' : '최근 한 달 평균', (co) => hun(targets(co).m)) : '', ...(COS.every(([co]) => targets(co).n) ? [bt('목표주가 최저', (co) => targets(co).lo), bt('목표주가 최고', (co) => targets(co).hi)] : [])), E('label', 'sw2', E('span', '', '내가 산 가격으로 기억하기', sm('직접 적은 가격만 이 기기에 저장합니다.')), sv, E('i', {'aria-hidden': 'true'})), ok);
  },
  // 결과를 받은 사람에게 먼저 보이는 칸
  cxgot(box) {
    const {o, r} = cur2(), y = YR(), a = calmNi(), g = lent || {}, L = COS.map(([co, nm]) => ({co, nm, x: r[co], was: g.p ? g.p[co === 'sec' ? 0 : 1] : 0})), far = L.filter((q) => q.was && Math.abs(q.x.value / q.was - 1) > .01), e = E('button', {type: 'button', class: 'sho'}, '이 가정을 직접 바꿔 보기'); e.addEventListener('click', () => sh.close());
    const w = wayS(), say1 = [o.px ? `${y.span} 이익은 ${w ? `메모리 가격이 ${w[0]} 경우로` : '메모리 가격을 직접 정해'} 구했습니다(${r.sec.open.map((q) => `${q}년 영업이익 ${A} ${n(r.sec.op[q], 0)}조 원, ${B} ${n(r.hyn.op[q], 0)}조 원`).join(', ')}).` : o.g ? `${y.span}에는 증권사 전망보다 ${more1(o.g)} 번다고 보았습니다.` : `${y.z}년까지는 증권사 전망대로 번다고 보았습니다.`, `${y.n}년부터는 해마다 순이익을 ${A} ${n(r.sec.late, 0)}조 원, ${B} ${n(r.hyn.late, 0)}조 원 번다고 보았습니다. ${COS.every(([co]) => Math.abs(r[co].late / a[co] - 1) < .05) ? `${a.year}년 순이익과 같은 금액입니다.` : `${a.year}년 순이익의 ${n(r.sec.late / a.sec)}배와 ${n(r.hyn.late / a.hyn)}배입니다.`}`, ...changed().filter((q) => ['ks', 'kh', 'pay', 'cash'].includes(q.k)).map((q) => `${q.t}: ${q.v}(처음 ${q.was})`)];
    box.replaceChildren(E('p', 'd', `${g.d ? `${md(g.d)}에 보낸 계산입니다.` : '다른 사람이 보낸 계산입니다.'} 가정에 따른 계산이며 목표주가나 투자 권유가 아닙니다.`), table([[''], [coName('sec'), 'r'], [coName('hyn'), 'r']], [[['지금 주가', sm(`${md(one('stock_now').asof)} 종가`)], ...L.map((q) => won(q.x.now))], {c: 'sum', k: [['계산한 주가', sm('실제 시세가 아닙니다')], ...L.map((q) => (Object.keys(S.set).every((k) => k === RR[q.co === 'sec' ? 'hyn' : 'sec'] || k === RK[q.co === 'sec' ? 'hyn' : 'sec']) ? [about(q.x.value), sm('지금 주가와 같음')] : about(q.x.value)))]}, ...(goalAll() ? [[['목표주가 평균', sm(`${md(targets('sec').at)} 집계`)], ...L.map((q) => won(q.x.goal))]] : []), ...(L.every((q) => Math.abs(q.x.late - a[q.co]) < .5) ? [] : [[[`${a.year}년만큼만 벌 때`, sm(`${y.n}년부터`)], ...L.map((q) => about(fairAt(q.co, START(), a[q.co]).value))]])], {cls: 'vt', w: [32, 32, 36]}), far.length ? E('p', 'note', `보낸 날에는 ${far.map((q) => `${q.nm} ${about(q.was)}`).join(', ')}이었습니다. 그 뒤에 자료나 계산 방법이 바뀌었습니다.`) : '', E('h3', 'gap20', '사용한 가정'), E('ul', 'as1', say1.map((t) => E('li', '', t))), E('p', 'note', `자료는 ${stampOf(Date.parse(asof()))} 기준입니다.`), e);
  },
});
// 결과 보내기: 휴대폰은 공유 창을 열고, 쓸 수 없으면 글과 주소를 복사한다. 가정을 먼저 적어, 받은 사람이 권하는 가격으로 읽지 않게 한다
const sendText = () => {
  const {o, r} = cur2(), y = YR(), a = calmNi(), L = wideNav.matches ? COS : COS.filter(([co]) => co === S.co), w = wayS(), till = w ? `${y.span}에는 메모리 가격이 ${w[0]} 경우만큼 벌고` : o.px ? `${y.z}년까지는 직접 정한 메모리 가격으로 벌고` : o.g ? `${y.span}에는 증권사 전망보다 ${more1(o.g)} 벌고` : `${y.z}년까지 증권사 전망대로 벌고`;
  return `${L.map(([co, nm]) => { const x = r[co], k = `${y.n}년부터 해마다 순이익 ${n(x.late, 0)}조 원(${Math.abs(x.late / a[co] - 1) < .05 ? `${a.year}년과 같은 금액` : `${a.year}년의 ${n(x.late / a[co])}배`})`; return same(x.value, x.now) ? `${nm}: 지금 주가 ${won(x.now)}(${md(one('stock_now').asof)} 종가)은 ${till} ${k}을 번다고 본 값입니다.` : goalOk(co) && same(x.value, x.goal) ? `${nm}: 증권사 목표주가 평균 ${won(x.goal)}이 되려면 ${till} ${k}을 벌어야 합니다. 지금 주가는 ${won(x.now)}(${md(one('stock_now').asof)} 종가)입니다.` : `${nm}: ${till} ${k}을 번다고 가정하면 ${about(x.value)}으로 계산됩니다. 지금 주가는 ${won(x.now)}(${md(one('stock_now').asof)} 종가)입니다.`; }).join('\n')}\n개인이 만든 참고 자료이며 투자 권유가 아닙니다. ${stampOf(Date.parse(asof()))} 기준입니다.`;
};
const ownPx = () => { const w = mine(), {r} = cur2(); return COS.some(([co]) => w[co] && same(r[co].value, w[co])); };
const send = async (e) => {
  // 단추가 좁아 긴 안내는 단추 위의 한 줄에 적는다
  const tell = (t) => { const p = $('.st1 p'); if (p) p.textContent = t; }; if (ownPx() && e.dataset.ok !== '1') { e.dataset.ok = '1'; tell('산 가격도 함께 전달됩니다. 보내려면 한 번 더 눌러 주세요.'); e.textContent = '그래도 보내기'; return; }
  const {r} = cur2(), day1 = kstDay(), c = [code(), ...COS.filter(([co]) => !(RK[co] in S.set)).map(([co]) => `${RK[co]}=${r[co].rate}`)].filter(Boolean).join(','), u = `${location.href.split('#')[0]}#calc~${['v=2', `co=${S.co}`, c, `d=${day1}`, `p=${Math.round(r.sec.value)}-${Math.round(r.hyn.value)}`].filter(Boolean).join(',')}`, t = sendText(), was1 = '결과 보내기'; delete e.dataset.ok;
  if (navigator.share && matchMedia('(pointer: coarse)').matches) { try { await navigator.share({title: '주가 계산 결과', text: t, url: u}); e.textContent = was1; return; } catch (x) { if (x && x.name === 'AbortError') { e.textContent = was1; return; } } }
  try { await navigator.clipboard.writeText(`${t}\n${u}`); tell('글과 주소를 복사했습니다. 보낼 곳에 붙여 넣어 주세요.'); e.textContent = '복사했습니다'; setTimeout(() => { e.textContent = was1; }, 2000); } catch (x) { const i = E('textarea', {class: 'addr', readonly: '', 'aria-label': '보낼 글과 주소'}); i.value = `${t}\n${u}`; e.after(i); i.focus(); i.select(); }
};
// ---------- 새 화면의 문장: 제목만 읽어도 내용이 전해지게 쓴다 ----------
const plus = (v) => (v > .05 ? 1 : v < -.05 ? -1 : 0), nextY = () => +window.PAGE.stamp.year(asof()) + 1, op2 = (y) => { const f = (co) => (one('cons', (r) => r.co === co && r.period === String(y)) || one('annual', (r) => r.co === co && r.year === y) || {}).op; return [f('sec'), f('hyn')]; };
const kstDay = () => new Date(Date.now() + 9 * 36e5).toISOString().slice(0, 10); // 보는 날의 한국 날짜
const lastDone = () => D('earnings').filter((r) => r.kind === '실적').map((r) => r.quarter).sort().pop(), pay0 = (k) => one('payplan', (r) => r.key === `${k}-now`);
// ---------- PBR 두 가지 ----------
// 후행: 월말 주가를 그때의 주당순자산으로 나눈 값(calc.js의 pbr_hist). 선행: 월말 주가를 1년 뒤의 주당순자산으로 나눈 값이다.
// 1년 뒤의 순자산은 그달의 순자산에 그 뒤 1년 동안 번 이익을 더해 구한다. 배당과 자사주로 나갈 돈은 주주가 받으므로 빼지 않는다.
// 발표된 이익은 실제 값, 그 뒤는 증권사 전망(valuation)이다. 지난 달의 값은 그 뒤에 실제로 번 이익으로 구했으므로 당시의 전망으로 구한 값과 다르다
// [연도, 삼성전자의 주당이익(원, 2018년 50대 1로 나누기 전), SK하이닉스의 순이익(억 원, 발행주식 7억 2,800만 주로 나눈다)]. 2016년부터는 roe와 bps, 2022년부터는 annual로 구한다
const EPS0 = [[2013, 197841, 28729], [2014, 153105, 41950], [2015, 126305, 43236]];
// [분기, 삼성전자, SK하이닉스]의 순이익(조 원). 여기 없는 분기는 영업이익에 순이익 비율을 곱한다
const NIQ = [['2026Q1', 47.23, 40.35], ['2026Q2', 71.62, 93.92], ['2026Q3', 75.14, 39.78]];
let pbMemo = null;
const pbTwo = () => {
  const H = D('pbr_hist'); if (pbMemo && pbMemo.H === H) return pbMemo;
  const val = D('valuation'), vb = Object.fromEntries(D('valbase').map((r) => [r.id, r])), px = new Map(D('monthly').map((r) => [r.month, r])), en = new Map(D('earnings').map((r) => [r.quarter, r])), at = (co, y) => val.find((r) => r.co === co && r.period === String(y)), k = {sec: 1, hyn: 2}, end = (q) => +q.slice(0, 4) * 12 + q[5] * 3 - 1;
  const y0 = Math.max(...D('annual').map((r) => r.year)), bk = (co, y) => (one('bps', (r) => r.month === `${y}-12`) || {})[co], yr = (co, y) => { const a = one('annual', (r) => r.co === co && r.year === y), z = one('roe', (r) => r.year === y), e = EPS0.find((r) => r[0] === y); return a ? a.eps : z ? (z[co] / 100) * (bk(co, y) + bk(co, y - 1)) / 2 : e ? (co === 'sec' ? e[1] / 50 : e[2] / 7.28) : null; };
  // 한 달에 번 주당이익
  const eps1 = (co, i) => { const y = Math.floor(i / 12), q = `${y}Q${Math.floor((i % 12) / 3) + 1}`, x = vb[co], per1 = (ni) => (ni / x.shares) * 1e4; if (y <= y0) { const e = yr(co, y); return e === null ? null : e / 12; } if (q <= x.quarter) { const m = NIQ.find((r) => r[0] === q), e = en.get(q); return m ? per1(m[k[co]]) / 3 : e && num(e[`${co}_op`]) ? per1(e[`${co}_op`] * x.ni_ratio / 100) / 3 : null; } const v = at(co, y); return !v ? null : y === x.year && +x.quarter.slice(0, 4) === y ? (v.eps - per1(x.ni_ytd)) / (12 - 3 * x.quarter[5]) : v.eps / 12; };
  const pt = Object.fromEntries(COS.map(([co]) => { const a = D('bps').filter((r) => num(r[co])).map((r) => [mi(r.month), r[co]]).sort((p, q) => p[0] - q[0]), z = last(a)[0]; return [co, [...a, ...val.filter((r) => r.co === co && r.period !== 'ttm' && +r.period * 12 + 11 > z).map((r) => [+r.period * 12 + 11, r.bps])]]; }));
  const book = (co, i) => { const a = pt[co].filter((r) => r[0] <= i).pop(), z = pt[co].find((r) => r[0] > i); return !a ? null : a[0] === i ? a[1] : z ? a[1] + ((z[1] - a[1]) * (i - a[0])) / (z[0] - a[0]) : null; }, gain = (co, i) => { let t = 0; for (let j = 1; j <= 12; j++) { const e = eps1(co, i + j); if (e === null || !num(e)) return null; t += e; } return t; };
  const to = Math.min(...COS.map(([co]) => end(vb[co].quarter))) - 12, rows = H.map((r) => { const i = mi(r.month), v = COS.map(([co]) => { const a = book(co, i), g = gain(co, i); return a === null || g === null ? null : px.get(r.month)[co] / (a + g); }); return {month: r.month, sec: v[0], hyn: v[1], done: i <= to}; }).filter((r) => num(r.sec) && num(r.hyn)), z = last(H).month, ok = rows.length > 24 && last(rows).month === z;
  const stat = (v, co) => { const u = v.filter((r) => r.month >= '2013-01' && r.month <= '2025-12'), hi = u.reduce((a, r) => (r[co] > a[co] ? r : a)); return {mean: sum(u.map((r) => r[co])) / u.length, max: hi[co], maxm: hi.month, now: last(v)[co]}; }, by1 = new Map(rows.map((r) => [r.month, r])), qend = (i) => { let q = i - 1; while ((q % 12) % 3 !== 2) q -= 1; return q; };
  // 주가 저점의 후행 PBR은 사이클 화면의 표와 같게 그때까지 끝난 분기의 순자산으로 구한다
  const lm = lowMonths().filter((m) => by1.has(m) && pt.sec[0][0] <= qend(mi(m))), rng = (v) => [Math.min(...v), Math.max(...v)];
  const co1 = (co) => { const p = px.get(z)[co], i = mi(z), a = book(co, i), g = ok ? gain(co, i) : null, e = end(vb[co].quarter); return {t: {...stat(H, co), low: rng(lm.map((m) => px.get(m)[co] / book(co, qend(mi(m))))), book: vb[co].bps}, f: ok ? {...stat(rows, co), low: rng(lm.map((m) => by1.get(m)[co])), book: a + g} : null, price: p, grow: vb[co].bps / book(co, e - 12), cut: (x) => p / (a + g * x), even: (m) => (p / m - a) / g}; };
  return (pbMemo = {H, ok, rows, lows: lm, lowEach: (co, m) => px.get(m)[co] / book(co, qend(mi(m))), sec: co1('sec'), hyn: co1('hyn')});
}, two = (f, d = 2, u = '배') => COS.map(([co]) => `${n(f(pbTwo()[co]), d)}${u}`).join('와 '), rg2 = ([a, z], d = 2) => `${n(a, d)}~${n(z, d)}`;
// 두 회사의 값을 과거와 견준다: 둘 다 높으면 1, 둘 다 낮으면 -1, 그 밖에는 0
const pickPb = () => (pbTwo().ok && pick.pbm !== 'ttm' ? 'fwd' : 'ttm');
const lowSay = () => `저점은 두 회사의 주가가 사이클마다 가장 낮았던 달(${pbTwo().lows.map((m) => `${m.slice(0, 4)}년 ${+m.slice(5)}월`).join(', ')})의 월말 값입니다.`;
const side = (f) => { const v = COS.map(([co]) => f(pbTwo()[co])); return v.every((x) => x > 1.03) ? 1 : v.every((x) => x < .97) ? -1 : 0; };
// 앞으로의 연말: 마지막으로 발표된 순자산에 그해 연말까지 벌 이익을 모두 더해 나눈다. 돌려줄 돈은 빼지 않는다. 3분기까지 발표된 해의 연말만 이미 정해진 환원을 뺀 값(valuation)에서 시작한다
const pbOut = (co, y) => { const v = D('valuation').filter((r) => r.co === co && r.period !== 'ttm').sort(by('period')), a = v[0], x = one('valbase', (r) => r.id === co), q = x.quarter[5]; if (!a || y < +a.period) return null; return a.price / ((q === '3' ? a.bps : x.bps + a.eps - (q === '4' ? 0 : (x.ni_ytd / x.shares) * 1e4)) + sum(v.slice(1).filter((r) => +r.period <= y).map((r) => r.eps))); };
const cheon = (v) => Math.round(v / 1e3) * 1e3, range2 = (a, z, u) => (n(a, 0) === n(z, 0) ? `${n(a, 0)}${u}` : `${n(Math.min(a, z), 0)}~${n(Math.max(a, z), 0)}${u}`);
// 클라우드 네 회사가 받아 둔 주문(수주잔고), 10억 달러: 아마존, 구글, 마이크로소프트, 오라클. 회사 발표를 전한 기사에서 확인했다(근거는 NOTE.txt 12월 29일). 오라클은 5, 8, 11, 2월에 끝나는 분기를 2, 3, 4, 1분기로 적는다. 새 분기 값은 실적이 모두 나온 뒤에 한 줄 더한다
const RPO = [['2025Q2', 195, 106, 368, 138], ['2025Q3', 200, 155, 392, 455], ['2025Q4', 244, 240, 625, 523], ['2026Q1', 364, 462, 627, 553], ['2026Q2', 496, 514, 678, 638], ['2026Q3', 578, 561, 677, 664]], RPOC = ['아마존', '알파벳', '마이크로소프트', '오라클'];
const rpoRows = () => RPO.map(([q, ...x], i) => { const v = sum(x), p = i ? sum(RPO[i - 1].slice(1)) : null; return {q, x, v, p, add: p === null ? null : v - p}; });
// 늘어나는 금액이 몇 분기째 줄었는지
const rpoSlow = () => { const a = rpoRows().map((r) => r.add).filter(num); let k = 0; for (let i = a.length - 1; i > 0 && a[i] < a[i - 1]; i--) k += 1; return k; };
Object.assign(T, {
  news: () => { const k = starred(), g = k.filter((r) => r.stance === '긍정').length, m = k.filter((r) => r.stance === '부정').length; return !k.length ? '최근 일주일에는 새로 실린 소식이 없습니다' : `최근 일주일의 소식은 ${g >= m ? `유리한 것 ${g}건, 불리한 것 ${m}건` : `불리한 것 ${m}건, 유리한 것 ${g}건`}입니다`; },
  earn: () => { const y = +one('head').year, a = op2(y - 1), z = op2(y), g = ((z[0] + z[1]) / (a[0] + a[1]) - 1) * 100, far = COS.some(([co]) => { const k = opSpan(co, String(y + 1)); return k && k.n > 2 && k.hi > k.lo * 2; }); return `${y}년 이익은 ${y - 1}년보다 ${n(Math.abs(g), 0)}% ${g < 0 ? '줄어들' : '늘어날'} 전망${far ? `이지만, ${y + 1}년 전망은 크게 갈립니다` : '입니다'}`; },
  nextq: () => { const c = D('cons_view').filter((r) => r.quarter); if (!c.length) return ''; const E1 = COS.map(([co, nm]) => ({nm, e: early(co)})).filter((x) => x.e); if (E1.length === 1) return `${E1[0].nm}의 ${E1[0].e.q[5]}분기 영업이익은 ${n(E1[0].e.op)}조 원으로, 발표 전 전망${E1[0].e.was}`; const who = c.length > 1 ? '' : `${COS.find(([k]) => k === c[0].co)[1]}의 `, q = c[0].period, e = one('earnings', (r) => r.quarter === M.step(q, -1)), d = c.map((r) => r.op / e[`${r.co}_op`] - 1); const pg = c.length > 1 ? qpath() : [], g0 = pg.length ? pg[0].g : 0, dn = pg.slice(1).find((x) => x.g < -.5); return d.every((x) => x > .005) ? `${who}${q[5]}분기 영업이익은 ${+M.step(q, -1)[5]}분기보다 ${n((c.reduce((a, r) => a + r.op, 0) / c.reduce((a, r) => a + e[`${r.co}_op`], 0) - 1) * 100, 0)}% ${dn ? `늘지만, ${Q(dn.q)}에는 줄어들 전망입니다` : pg.length > 1 && pg.slice(1).every((x) => x.g > .5 && x.g < g0 * .7) ? '늘고, 그 뒤에는 더 천천히 늘어날 전망입니다' : '늘어날 전망입니다'}` : d.every((x) => x < -.005) ? `${who}${q[5]}분기 영업이익은 ${+M.step(q, -1)[5]}분기보다 ${n((1 - c.reduce((a, r) => a + r.op, 0) / c.reduce((a, r) => a + e[`${r.co}_op`], 0)) * 100, 0)}% 줄어들 전망입니다` : c.length > 1 ? `${q[5]}분기 영업이익 전망은 회사마다 엇갈립니다` : `${who}${q[5]}분기 영업이익은 ${+M.step(q, -1)[5]}분기와 비슷할 전망입니다`; },
  revh: () => { const g = D('rev_now').filter((r) => r.target === pick.rev), v = (pick.rev === '2028' ? g.filter((r) => r.co === 'sum') : g.filter((r) => r.co !== 'sum')).map((r) => r.chg), t = pick.rev.includes('Q') ? `${pick.rev[5]}분기 전망` : `${pick.rev}년 전망`; return v.every((x) => x > -1) ? `${t}은 가장 높았던 때와 거의 같습니다` : `${t}이 가장 높았던 때보다 ${range2(...(v.length > 1 ? v.map((x) => -x) : [-v[0], -v[0]]), '%')} 낮아졌습니다`.replace(/0~(\d+%)/, '최대 $1'); },
  stockh: () => { const t = side((r) => r.t.now / r.t.mean); if (!pbTwo().ok) return `주가는 순자산의 ${two((r) => r.t.now)}로, 과거 평균${t > 0 ? '보다 높습니다' : t ? '보다 낮습니다' : '과 비교할 수 있습니다'}`; const f = side((r) => r.f.now / r.f.mean), w = (x, e) => (x > 0 ? ['높고', '높습니다'] : ['낮고', '낮습니다'])[e]; return f && t && f !== t ? `이익이 전망대로면 PBR은 과거 평균보다 ${w(f, 0)}, 지금 순자산으로는 ${w(t, 1)}` : f && t ? `PBR은 지금 순자산으로도, 1년 뒤 순자산으로도 과거 평균보다 ${w(t, 1)}` : `PBR은 1년 뒤 순자산으로 ${two((r) => r.f.now)}, 지금 순자산으로 ${two((r) => r.t.now)}입니다`; },
  stockcap: () => { const y = '2013~2025년의 평균은 '; return pickPb() === 'fwd' ? `월말 주가를 1년 뒤 순자산으로 나눈 값(선행 PBR)이며, ${y}${two((r) => r.f.mean)}입니다. 1년 뒤 순자산은 그때의 순자산에 그 뒤 1년의 이익을 더한 값입니다. 실선은 실제로 번 이익으로, 점선은 아직 발표되지 않은 몫에 지금의 증권사 전망을 넣어 계산했습니다.` : `월말 주가를 그때의 순자산으로 나눈 값(후행 PBR)이며, ${y}${two((r) => r.t.mean)}입니다.${COS.every(([co]) => pbTwo()[co].grow >= 1.25) ? ` 두 회사의 순자산은 1년 만에 ${two((r) => r.grow, 1)}로 늘었습니다. 이렇게 빨리 늘 때는 지난 분기의 순자산으로 나눈 값이 높게 나오기 쉽습니다.` : ''}`; },
  // 밸류 표의 제목: 두 가지 PBR을 과거에 주가가 가장 낮았던 달과 견준다. 두 회사 가운데 더 높은 쪽을 기준으로 적고, 한 회사만 다르면 그 회사를 적는다
  valh: () => {
    const P2 = pbTwo(), k = (g) => COS.map(([co]) => { const r = P2[co][g]; return r.now < r.low[0] * .97 ? 0 : r.now <= r.low[1] ? 1 : r.now <= r.low[1] * 1.15 ? 2 : 3; });
    const s1 = (g) => { const [p, q] = k(g); return p === q || (p < 3 && q < 3) ? [Math.max(p, q), ''] : [Math.min(p, q), `${p < q ? A : B}만 `]; }, L = '과거 저점', W = [['보다 낮', '습니다'], ['과 비슷', '합니다'], ['에 가깝', '습니다'], ['보다 높', '습니다']], full = ([x, who], e) => `${who}${L}${W[x][0]}${e || W[x][1]}`;
    if (!P2.ok) return `후행 PBR은 ${full(s1('t'))}`;
    const f = s1('f'), z = s1('t'); if (f[0] === z[0] && f[1] === z[1]) return `두 가지 PBR 모두 ${full(f)}`;
    return `선행 PBR은 ${full(f, `${f[0] === 1 ? '하' : ''}${(f[0] === 3) !== (z[0] === 3) ? '지만' : '고'}`)}, 후행 PBR은 ${z[1]}${['더 낮습니다', '비슷합니다', '가깝습니다', '아직 높습니다'][z[0]]}`;
  },
  cycle: () => { const v = D('signals').filter((r) => r.grp === pick.sig), all = themesOf(pick.sig), on = all.filter((t) => v.some((r) => r.theme === t && lit(r))), off = all.filter((t) => !on.includes(t)); return !on.length ? `업황 ${pick.sig} 신호 ${v.length}개 가운데 켜진 것이 없습니다` : !off.length ? `모든 분야에서 업황 ${pick.sig} 신호가 켜졌습니다` : off.length === 1 && on.length > 1 ? `${josa(off[0], '을', '를')} 뺀 모든 분야에서 업황 ${pick.sig} 신호가 켜졌습니다` : `${on.length === 2 && !on.some((t) => t.includes(' ')) ? `${josa(on[0], '과', '와')} ${on[1]}` : on.join(', ')}에서 업황 ${pick.sig} 신호가 켜졌습니다`; },
  phaseh: () => { const c = one('phase_now'); return `D램 가격의 ${c.phase} 국면이 ${c.run}개월째 이어지고 있습니다`; },
  dirh: () => { const k = pick.dir === 'dram' ? 'dram_px' : 'nand_px', v = pxRows(k).slice(-4), z = last(v), t = pick.dir === 'dram' ? 'D램' : '낸드', mx = Math.max(...v.map((r) => r.chg)); return z.chg > .05 ? (z.chg < mx / 2 ? `${t} 수출 가격은 아직 오르지만, 오르는 폭이 크게 줄었습니다` : `${t} 수출 가격이 계속 오르고 있습니다`) : z.chg < -.05 ? `${t} 수출 가격이 내리기 시작했습니다` : `${t} 수출 가격이 제자리입니다`; },
  dircap: () => { const z = pxLast(pick.dir === 'dram' ? 'dram_px' : 'nand_px'); return `전 분기 대비 변화율(%). ${+z.quarter[5]}분기는 ${pxMon(z)}까지의 값입니다. 서버용만 따로 집계한 지표가 아니어서 방향만 봅니다.`; },
  fcnow: () => { const q = M.step(lastDone(), 2), f = (k) => one('usefc', (r) => r.item === k && r.quarter === q), a = f('dram') || f('srv'), z = f('nand'), w = (r) => (r.lo >= 0 ? 1 : r.hi <= 0 ? -1 : 0); if (!a || !z) return `${Q(q)} 계약가 전망입니다`; const x = w(a), y = w(z); return x > 0 && y > 0 ? `${Q(q)}에는 D램과 낸드 계약가가 모두 오를 전망입니다` : x > 0 && y <= 0 ? `${Q(q)} 계약가는 D램이 오르고 낸드는 ${y < 0 ? '내릴' : '제자리일'} 전망입니다` : x < 0 && y < 0 ? `${Q(q)}에는 D램과 낸드 계약가가 모두 내릴 전망입니다` : `${Q(q)} 계약가는 제품마다 방향이 다를 전망입니다`; },
  fccap: () => { const q = M.step(lastDone(), 2); return `전 분기 대비 계약가 변화율(%)의 전망 범위입니다. 오른쪽 숫자는 ${Q(q)}의 값입니다. ${fcOrg(q)}${(() => { const v = USE.filter(([k]) => { const r = one('usefc', (x) => x.item === k && x.quarter === q); return r && !num(r.lo); }).map(([, t]) => t); return v.length ? ` ${josa(v.join(', '), '은', '는')} 방향만 공개되어 막대가 없습니다.` : ''; })()}`; },
  // 수출이 이익 전망에 무엇을 뜻하는지: 이천·청주의 수출로 계산한 SK하이닉스의 이번 분기 매출을 컨센서스와 견준다
  exportlead: () => {
    const e = one('cust_est', (r) => r.co === 'hyn'); if (!e || !num(e.est) || !num(e.cons)) return '';
    const go1 = E('button', {type: 'button', class: 'un'}, '계산한 방법 보기'), w = Math.abs(e.diff) < e.err; go1.addEventListener('click', () => show('earn-now'));
    return [`이천·청주의 메모리 수출로 계산한 ${B}의 ${e.quarter[5]}분기 매출은 ${n(e.est)}조 원입니다. ${w ? `컨센서스 ${n(e.cons)}조 원과 비슷해서, 수출로 보면 이번 분기 매출 전망은 크게 어긋나지 않습니다.` : `컨센서스 ${n(e.cons)}조 원보다 ${n(Math.abs(e.diff), 0)}% ${e.diff > 0 ? '많아, 실제 매출이 전망보다 많을' : '적어, 실제 매출이 전망에 못 미칠'} 가능성을 보여 줍니다.`} `, go1];
  },
  export: () => { const r = one('cust_now'), k = 1 + r.yoy / 100; return r.yoy < 0 ? `${+r.month.slice(5)}월 메모리 수출은 1년 전보다 ${n(-r.yoy, 0)}% 줄었습니다` : k < 1.5 ? `${+r.month.slice(5)}월 메모리 수출은 1년 전보다 ${n(r.yoy, 0)}% 늘었습니다` : `${+r.month.slice(5)}월 메모리 수출은 1년\u00a0전의 ${n(k)}배입니다`; },
  itemh: () => { const v = D('cust_items').filter((r) => !r.group), d = v.filter((r) => ['dram', 'module'].includes(r.key)).reduce((t, r) => t + r.share, 0); return `D램 칩과 모듈이 메모리 수출의 ${n(d, 0)}%를 차지합니다`; },
  itemcap: () => { const c = one('cust_now'); return `관세청이 집계한 ${ym(c.month)} 수출액(억 달러)과 1년 전 대비 증가율입니다. HBM·복합칩 가운데 HBM은 ${n(c.hbm_usd, 0)}억 달러로 추정하며, 1년 전보다 ${n(Math.abs(c.hbm_yoy), 0)}% ${c.hbm_yoy < 0 ? '줄었습니다' : '늘었습니다'}.`; },
  semih: () => { const r = one('export_now'); return `${+r.month.slice(5)}월 ${r.span} 반도체 수출은 1년 전보다 ${grewOf(r.yoy)}`; },
  pvh: () => { const r = one('exp_pv_now'), t = r.price + r.volume, k = r.price / t; return t <= 0 ? '이번 분기 수출은 전 분기보다 줄었습니다' : k > .6 ? '이번 분기 수출은 주로 가격이 올라서 늘었습니다' : k < .4 ? '이번 분기 수출은 주로 물량이 늘어서 증가했습니다' : '이번 분기 수출은 가격과 물량이 절반씩 끌어올렸습니다'; },
  capexh: () => { const c = last(D('capex_sum')), k = 1 + c.yoy / 100; return Math.abs(k - Math.round(k)) < .06 && k > 1.5 ? `빅테크 ${c.count}곳의 투자는 1년 전의 ${['', '', '두', '세', '네', '다섯'][Math.round(k)] || n(k, 0)}\u00a0배로 늘었습니다` : `빅테크 ${c.count}곳의 투자는 1년 전보다 ${grewOf(c.yoy)}`; },
  ocfh: () => { const f = one('fund_now'); return f.ratio > 100 ? '빅테크는 번 현금보다 더 많은 돈을 투자하고 있습니다' : `빅테크는 번 현금의 ${n(f.ratio, 0)}%를 투자하고 있습니다`; },
  ocfcap: () => { const f = one('fund_now'), u = (k) => (one('capexocf', (r) => r.id === k) || {}).url; return [`${f.period} 영업으로 번 현금과 비교한 설비투자(%). ${f.n}곳을 합하면 1년 전에는 ${n(f.prev, 0)}%였습니다. 출처: `, link('뉴스핌', u('total')), ', ', link('스페이스X 발표문', u('spcx')), '.']; },
  // 번 돈보다 많이 투자하는 쪽이 메모리 회사가 아니라 고객이라는 점을 함께 적는다
  ocfmem: () => { const v = COS.map(([co, nm]) => { const r = one('returns', (x) => x.id === co), c = r && last(r.cx || []); return c ? {nm, r, t: c[0], v: c[1]} : null; }), f = one('fund_now'); if (!f || !v.every(Boolean) || v[0].t !== v[1].t || f.ratio <= 100 || v.some((x) => x.v >= 60)) return ''; return [`메모리 회사는 반대입니다. ${v[0].t}에 번 현금 가운데 설비투자에 쓴 비율은 ${v.map((x) => `${x.nm} ${n(x.v)}%`).join(', ')}입니다. 그래서 이번에는 메모리 회사의 형편보다 고객인 빅테크가 투자를 이어 갈 수 있는지가 더 중요합니다. 출처: 분기보고서(`, link(A, v[0].r.cx_url), ', ', link(B, v[1].r.cx_url), ').']; },
  rpoh: () => { const v = rpoRows(), z = last(v), k = rpoSlow(), g = z.v / v[v.length - 5].v; return `클라우드 4곳이 받아 둔 주문은 1년 전의 ${times(g).replace('약 ', '')}이지만, ${k > 1 ? `늘어나는 폭은 ${['', '', '두', '세', '네', '다섯'][k] || k} 분기째 줄었습니다` : k ? '늘어나는 폭은 줄었습니다' : '아직 매출이 되지 않은 금액입니다'}`; },
  rpocap: () => { const z = last(rpoRows()); return `계약은 맺었지만 아직 매출로 잡히지 않은 금액(수주잔고)입니다. 이 주문이 서버와 메모리를 더 사들이는 바탕이 됩니다. ${RPOC.join(', ')}의 합계는 ${Q(z.q)} 말에 ${usdE(z.v * 10)}이고, 막대 위의 숫자는 그 분기에 늘어난 금액(억 달러)입니다.`; },
  rposay: () => [link('한국은행', 'https://www.edaily.co.kr/News/Read?newsId=04723206645617184'), '은 네 회사가 받아 둔 주문의 약 38%가 오픈AI와 앤트로픽 등 AI 개발사와 맺은 거래라고 추정했습니다(10월 27일 보도). 그래서 AI 개발사의 매출이 늘어야 주문이 이어집니다. ', link('바클레이스', 'https://biz.sbs.co.kr/article_hub/20000355503'), '는 앤트로픽의 매출 증가율이 전 분기 대비로 3분기 47%에서 4분기 14%로 낮아질 것으로 봤습니다(12월 29일 보도).'],
  rposrc: () => ['오라클은 8월 말에 끝난 분기를 3분기로 적었습니다. 11월 말에는 6,380억 달러로 8월 말보다 4% 줄었는데, 미국 규제로 중국 고객의 계약을 뺐기 때문입니다. 회사는 12월 초까지 새 계약으로 모두 채웠다고 밝혔습니다. 알파벳은 구글 클라우드의 계약, 마이크로소프트는 기업 고객과 맺은 계약 전체입니다. 출처: 아마존 ', ...cites([['뉴스핌', 'https://www.newspim.com/news/view/20260821000534'], ['이데일리', 'https://www.edaily.co.kr/News/Read?newsId=02863446645618168']]), '. 알파벳 ', ...cites([['이데일리', 'https://www.edaily.co.kr/news/newspath.asp?newsid=01879446645518128'], ['IT조선', 'https://it.chosun.com/news/articleView.html?idxno=3000000002225']]), '. 마이크로소프트 ', ...cites([['발표문', 'https://www.microsoft.com/en-us/Investor/earnings/FY-2026-Q4/metrics'], ['지디넷코리아', 'https://zdnet.co.kr/view/?no=20261029090754']]), '. 오라클 ', ...cites([['뉴스1', 'https://www.news1.kr/world/international-economy/6388132'], ['이데일리', 'https://www.edaily.co.kr/News/Read?newsId=01902406645678848']]), '.'],
  dcrule: () => [`텍사스, 오하이오, 조지아에서 새로 뽑힌 주지사들이 데이터센터 신규 건설을 미루는 방안을 추진하고 있습니다. 세 주는 미국 데이터센터 건설의 약 40%를 차지합니다. 텍사스에서는 새 주지사가 1월 19일에 ${kstDay() <= '2027-01-19' ? '취임하며' : '취임했으며'}, 전력망 운영 기관도 12월에 11GW 규모의 AI 사업 18건을 미뤘습니다. 다만 이미 공사 중인 곳은 멈추지 않으므로, 영향은 앞으로 짓기 시작해 2028년 이후에 서버가 들어갈 곳에서 나타날 가능성이 큽니다. 출처: `, ...cites([['머니투데이', 'https://www.mt.co.kr/world/2026/12/29/2026122909564978153'], ['한경비즈니스', 'https://magazine.hankyung.com/business/article/202612098568b'], ['이데일리', 'https://www.edaily.co.kr/News/Read?newsId=02276326645677536&mediaCodeNo=257']]), '.'],
  invh: () => { const r = one('inventory_now'); return r.gap > 0 ? '재고가 출하보다 빠르게 늘고 있습니다' : '출하가 재고보다 빠르게 늘고 있습니다'; },
  invcap: () => `1년 전 대비 증가율의 3개월 평균(%), ${ym(one('inventory_now').month)}까지. 국가데이터처의 전자부품·컴퓨터 업종 지수입니다. 색을 칠한 부분은 재고가 더 빠르게 늘어난 기간입니다.`,
  hbmh: () => { const r = one('hbm_chg'); return r.ratio1 < 97 ? `같은 웨이퍼로 만들면 HBM 매출은 ${r.year}년에도 범용 D램보다 적습니다` : `${r.year}년에는 같은 웨이퍼로 HBM이 범용 D램만큼 벌 전망입니다`; },
  hbmcap: () => { const r = one('hbmecon'); return ['웨이퍼 한 장에서 나오는 매출을 범용 D램을 100으로 놓고 비교했습니다. 가격은 유진투자증권이 추정한 삼성전자 제품 기준입니다(', link(`서울경제, ${md(r.asof)}`, r.url), ').']; },
  share: () => { const v = D('share_now'), g = new Map(); [['dram', 'D램'], ['nand', '낸드'], ['hbm', 'HBM']].forEach(([p, t]) => { const r = v.filter((x) => x.product === p).sort((x, y) => y.value - x.value), m = r[0].value === r[1].value ? `${MK[r[0].maker]}와 ${MK[r[1].maker]}` : MK[r[0].maker]; g.set(m, [...(g.get(m) || []), t]); }); return `${[...g].map(([m, t]) => `${josa(t.join('과 ').replace('낸드과', '낸드와'), '은', '는')} ${josa(m, '이', '가')}`).join(', ')} 1위입니다`; },
  wafercap: () => { const q = one('share_now', (r) => r.product === pick.prod).quarter; return `칩 하나가 매출 점유율 1%입니다. ${Q(q)}, 카운터포인트리서치가 집계한 값이며 작은 숫자는 1년 전과의 차이입니다.`; },
  shareline: () => { const t = {dram: 'D램', nand: '낸드', hbm: 'HBM'}[pick.prod], v = D('share_now').filter((r) => r.product === pick.prod && num(r.chg)), u = v.reduce((a, r) => (r.chg > a.chg ? r : a), v[0]), d = v.reduce((a, r) => (r.chg < a.chg ? r : a), v[0]); return u.chg > 0 ? `${t}에서는 1년 동안 ${MK[u.maker]}의 몫이 가장 많이 늘었습니다` : d.chg < 0 ? `${t}에서는 1년 동안 ${MK[d.maker]}의 몫이 가장 많이 줄었습니다` : `${t} 점유율은 1년 전과 비슷합니다`; },
  caph: () => {
    const v = D('capadd_view'), r = v[Math.min(pick.capi, v.length - 1)], top = (x) => josa(x.items[0].name, '이', '가'), [a, c] = v;
    if (wideNav.matches && v.length === 2 && a.year === c.year) return `${a.year}년 ${a.items[0].name === c.items[0].name ? `${josa(a.product, '과', '와')} ${c.product} 생산능력은 모두 ${top(a)}` : `${a.product} 생산능력은 ${top(a)}, ${josa(c.product, '은', '는')} ${top(c)}`} 가장 많이 늘릴 전망입니다`;
    return `${r.year}년 ${r.product} 생산능력은 ${top(r)} 가장 많이 늘릴 전망입니다`;
  },
  payrulesay: () => { const f = (k) => { const v = window.MMval.path(window.MMval.all(k)).find((y) => y.own), r = pay0(k); return {y: v.year, d: v.ni / 4, p: (v.ni / 4 / r.own[0]) * 100}; }, a = f('sec'), c = f('hyn'), t = D('payrule').some((r) => /자사주의 취득 금액/.test(r.note)); return `${a.y}년 순이익 전망의 25%는 ${A} ${n(a.d, 0)}조 원, ${B} ${n(c.d, 0)}조 원이고, 지금 정책으로 계산한 환원 금액의 ${n(a.p, 0)}%와 ${n(c.p, 0)}%에 해당합니다.${t ? ' 2027년부터는 없앤 자사주의 취득 금액도 더해 판정하므로, 배당만으로 이 금액을 채우지 않아도 분리과세 요건을 맞출 수 있습니다.' : ''}`; },
});
const grewOf = (v) => `${n(Math.abs(v), 0)}% ${v < 0 ? '줄었습니다' : '늘었습니다'}`;

// ---------- 큰 그림(보드) ----------
const fabIcon = 'M0 19V7.4L5.4 3.6v3.8l5.4-3.8v3.8l5.4-3.8V19z';
Object.assign(V, {
  // 직전 분기까지 받아 둔 주문 위에 그 분기에 늘어난 주문을 쌓는다
  rpo(box) { const v = rpoRows().filter((r) => num(r.add)); cols(box, {h: 290, stack: true, max: 70, c: [C.g[4], C.g[1]], names: ['앞 분기까지 받아 둔 주문', '그 분기에 늘어난 주문'], label: '클라우드 네 회사가 받아 둔 주문', lab: 'all', sum: (r) => s(r.add, 0), fl: (x) => n(x, 0), fy: (x) => (x ? `${n(x / 1e4, x % 1e4 ? 1 : 0)}조` : '0'), rows: v.map((r, i) => ({x: qx(r.q), v: [r.p * 10, r.add * 10], add: r.add * 10, now: i === v.length - 1, t: `${Q(r.q)} 말`, tip: [['합계', usdE(r.v * 10)], ['앞 분기보다', `${s(r.add * 10, 0)}억 달러`], ...r.x.map((x, j) => [RPOC[j], `${n(x * 10, 0)}억 달러`])]}))}); },
  // 하루에 한 칸씩, 유리한 소식은 위로, 불리한 소식은 아래로 쌓는다
  newsdots(box) {
    const v = starred(), t0 = Date.parse(`${asof().slice(0, 10)}T00:00:00Z`), days = Array.from({length: 8}, (_, i) => new Date(t0 - (7 - i) * 864e5).toISOString().slice(0, 10)), of = (d, k) => v.filter((r) => r.date === d && r.stance === k), up = days.map((d) => of(d, '긍정')), dn = days.map((d) => of(d, '부정')), sumOf = (a) => a.reduce((t, x) => t + x.length, 0);
    const w0 = Math.max(250, box.clientWidth), ml = 56, W = (w0 - ml) / 8, per = W >= 44 ? 3 : 2, R = Math.min(w0 >= 480 ? 7.4 : 6, W / per / 2 - 1.2), st = R * 2 + 2.4, rows1 = (a) => Math.max(1, Math.ceil(Math.max(0, ...a.map((x) => x.length)) / per)), hu = Math.max(48, rows1(up) * st + 8), hd = Math.max(50, rows1(dn) * st + 8), h = hu + hd + 30, f = frame(box, h, `유리한 소식 ${sumOf(up)}건, 불리한 소식 ${sumOf(dn)}건`);
    f.g.append(G('line', {class: 'zl', x1: 0, x2: f.w, y1: hu, y2: hu}), text(0, Math.max(14, hu / 2 - 4), '유리', 'start', 'upt'), text(0, Math.max(34, hu / 2 + 17), String(sumOf(up)), 'start', 'big'), text(0, hu + Math.max(17, hd / 2 - 6), '불리', 'start', 'dnt'), text(0, hu + Math.max(38, hd / 2 + 15), String(sumOf(dn)), 'start', 'big'));
    days.forEach((d, i) => { const cx = ml + W * (i + .5), put1 = (a, s0, c) => a.forEach((r, j) => { const e = G('circle', {cx: cx + ((j % per) - (Math.min(per, a.length) - 1) / 2) * st, cy: hu + s0 * (R + 5 + Math.floor(j / per) * st), r: R, class: c}); hover(e, () => [r.title, `${r.outlet}, ${md(r.date)}`]); f.g.append(e); }); put1(up[i], -1, 'nu'); put1(dn[i], 1, 'nd'); f.g.append(text(cx, h - 6, d === kstDay() ? '오늘' : `${+d.slice(8)}일`, 'middle', i === 7 ? 'k' : '')); });
  },
  opbars(box) {
    const L = ['sec', 'hyn'].map((co) => new Map(yearly(co).map((r) => [r.year, r]))), ys = [...L[0].keys()].filter((y) => L[1].has(y)).slice(-5);
    // 증권사마다 다른 정도: 확인한 전망이 세 곳 이상이고 평균의 20%보다 넓게 갈리는 해에만 최저와 최고를 잇는 선을 긋는다
    const span = (y) => { const c = COS.map(([co]) => one('cons_view', (r) => r.co === co && r.period === String(y))); return !L[0].get(y).real && c.every((r) => r && r.n > 2) && c.some((r) => r.hi - r.lo > r.op * .2) ? c.map((r) => [r.lo, r.hi]) : null; }, any = ys.some(span);
    cols(box, {h: box.clientWidth >= 480 ? 262 : 236, noax: true, ticks: [0, Math.max(...L.flatMap((m) => ys.map((y) => m.get(y).op)), ...ys.flatMap((y) => (span(y) || []).map((r) => r[1])))], lab: 'all', pad: .9, max: 104, names: [A, B], c: [C.a, C.b], fl: (x) => n(x, 0), ft: (x) => `${n(x)}조 원`, label: '두 회사의 연도별 영업이익', rows: ys.map((y) => ({x: `${y}년`, v: L.map((m) => m.get(y).op), g: !L[0].get(y).real, rg: span(y), t: `${y}년 영업이익${L[0].get(y).real ? '' : ' 전망'}`, tip: L.map((m, j) => [COS[j][1], `${n(m.get(y).op)}조 원${span(y) ? `(${n(span(y)[j][0], 0)}~${n(span(y)[j][1], 0)})` : ''}`])}))});
    if (any) $('.leg', box).append(E('span', '', E('i', 'rgk'), '최저~최고 전망'));
  },
  paybars(box) {
    const L = COS.map(([co]) => { const r = one('return_view', (x) => x.co === co), p = pay0(co); return {cap: r.cap, y: r.year, v: [...D('payhist').filter((x) => x.co === co).sort(by('year')).slice(-1).map((x) => [x.year, x.div + x.buy]), [r.year, (r.lo + r.hi) / 2], ...p.years.map((y, i) => [y, p.own[i], 1])]}; });
    cols(box, {h: box.clientWidth >= 480 ? 262 : 222, noax: true, ticks: [0, Math.max(...L.flatMap((x) => x.v.map((y) => y[1])))], lab: 'all', pad: .86, max: 110, names: [A, B], c: [C.a, C.b], fl: (x) => n(x, 0), label: '두 회사의 연도별 주주환원 금액', rows: L[0].v.map(([y, , g], i) => ({x: `${y}년`, v: L.map((x) => x.v[i][1]), g, t: `${y}년 주주환원${g ? ' 전망' : y === L[0].y ? ' 계획' : ''}`, tip: L.map((x, j) => [COS[j][1], `${n(x.v[i][1])}조 원(시가총액의 ${n((x.v[i][1] / x.cap) * 100)}%)`])}))});
  },
  // 신호판: 분야마다 한 줄이고, 칩 하나가 신호 하나이다. 고점과 저점은 같은 자리에 같은 지표가 온다. 누르면 아래에 값과 기준, 과거 기록이 나온다
  chips(box) {
    const y0 = window.PAGE.stamp.year(asof()), since = (d) => `${d.slice(0, 4) === y0 ? '' : `${d.slice(0, 4)}년 `}${+d.slice(5, 7)}월${d.length === 7 ? '' : ` ${+d.slice(8, 10)}일`}부터`, g = pick.sig, cnt = (q) => `${sigsOf(q).length}개 중 ${sigsOf(q).filter(lit).length}개`;
    const v = sigsOf(g), on = v.filter(lit), cur = v.find((r) => keyOf(r) === pick.chip) || [...on].sort((x, y) => (String(x.since) < String(y.since) ? 1 : -1))[0] || v[0];
    ['cycle', 'sigcap'].forEach(say); const sg = chooser(box, 'chips', '신호의 종류', ['고점', '저점'].map((q) => [q, `${q} 신호 ${cnt(q)}`]), 'sig'), side = E('div', {class: 'cd', 'aria-live': 'polite'}), chipsE = v.map((r) => { const q = SIG[keyOf(r)], e = E('button', {type: 'button', class: `chip${lit(r) ? ' on' : ''}${r.wait ? ' hold' : ''}`, 'aria-label': `${r.name}, ${r.wait ? '확인 중' : r.on ? '켜짐' : '꺼짐'}`}, q.n, E('br'), wordOf(r)); e.addEventListener('click', () => { pick.chip = keyOf(r); show(r); }); return [r, e]; }), more = E('p', 'cr cm', '신호를 누르면 켜지는 기준과 과거 기록이 나옵니다.');
    const show = (r) => { const k = keyOf(r), x = alsoOf(k); chipsE.forEach(([y, e]) => e.setAttribute('aria-pressed', String(y === r))); side.replaceChildren(E('p', 'cn', b(r.name), E('span', `lamp${lit(r) ? ' on' : ''}`, r.wait ? '확인 중' : r.on ? `켜짐${r.since ? `, ${since(r.since)}` : ''}` : '꺼짐')), E('p', 'cvv', sigVal(r)), k === 'spot' && spotNote() ? E('p', 'cr', spotNote()) : '', E('p', 'cr', `${r.wait ? `마지막 판단은 ${r.on ? '켜짐' : '꺼짐'}이었습니다. ` : r.met && !r.on ? '숫자는 기준에 맞지만, D램 가격이 아직 내리지 않아 켜지 않습니다. ' : ''}켜지는 기준: ${ruleOf(r)}`), E('p', 'cr', `과거 기록: ${pastSay(r)}`), x ? E('p', 'cr', `함께 볼 것: ${x}`) : '', more); side.classList.toggle('open', !!pick.chip); gloss(); };
    const row = (t) => { const q = chipsE.filter(([r]) => r.theme === t), k = `${q.filter(([r]) => lit(r)).length}/${q.length}`; return E('div', {class: 'sgr', role: 'group', 'aria-label': `${t} 신호 ${q.length}개 가운데 ${q.filter(([r]) => lit(r)).length}개 켜짐`}, E('span', 'sgl', ...t.split(' ').flatMap((w, j) => (j ? [E('br'), `${w} `] : [w])), t.includes(' ') ? '' : E('br'), b(k)), E('div', `mod${q.length === 2 ? ' two2' : ''}`, q.map((x) => x[1]))); };
    // PC에서는 고른 신호의 설명을 신호 단추의 오른쪽에 둔다
    const left = $('#cycle-side'), wide = wideNav.matches; box.replaceChildren(sg, E('div', 'sgs', themesOf(g).map(row)), ...(wide ? [] : [side])); left.replaceChildren(...(wide ? [side] : [])); show(cur);
  },
  // 웨이퍼 한 장의 매출을 칩을 쌓은 높이로 그린다
  hbmstack(box) {
    const h = one('hbm_chg'), v = [['범용 D램', `${h.year}년 전망`, 100, 'c'], ['HBM', `${h.year}년 전망`, h.ratio1, 'h n']], wide = box.clientWidth >= 480, f = frame(box, wide ? 286 : 244, v.map((x) => `${x[0]} ${x[1]} ${n(x[2], 0)}`).join(', ')), W = f.w / v.length, u = 5, H = (f.h - 92) / (Math.max(...v.map((x) => x[2])) / u), w = Math.min(92, W * .62), dx = 13, dy = 9, base = f.h - 46;
    v.forEach(([t, y, x, c], i) => { const k = Math.max(1, Math.round(x / u)), x0 = W * (i + .5) - (w + dx) / 2, top = base - k * H; f.g.append(G('path', {d: `M${x0} ${top}l${dx} ${-dy}h${w}l${-dx} ${dy}z`, class: `st ${c}`}), G('path', {d: `M${x0 + w} ${top}l${dx} ${-dy}v${k * H}l${-dx} ${dy}z`, class: `ss ${c}`}));
      for (let j = 0; j < k; j++) f.g.append(G('rect', {x: x0, y: base - (j + 1) * H, width: w, height: H - 1.6, class: `sd ${c}`})); f.g.append(text(x0 + (w + dx) / 2, top - dy - 9, n(x, 0), 'middle', 'big'), text(W * (i + .5), base + 21, t, 'middle', 'k'), text(W * (i + .5), base + 39, y, 'middle')); });
  },
  // 웨이퍼 한 장에 칩 100개를 놓고 회사별 점유율만큼 색을 칠한다
  wafermap(box) {
    const P3 = [['dram', 'D램'], ['nand', '낸드'], ['hbm', 'HBM']], v = D('share_now').filter((r) => r.product === pick.prod).sort((x, y) => y.value - x.value), col = {sec: 'w1', hyn: 'w2', mu: 'w3', kiox: 'w6'}, rest = Math.round(100 - v.reduce((t, r) => t + r.value, 0)), L = [...v.map((r) => [MK[r.maker], Math.round(r.value), col[r.maker] || 'w4', r.chg, LAND[r.maker]]), ...(rest > 0 ? [['그 외', rest, D('share').some((r) => r.product === pick.prod && num(r.mu)) && !v.some((r) => r.maker === 'mu') ? 'w3' : 'w5', null, D('share').some((r) => r.product === pick.prod && num(r.mu)) && !v.some((r) => r.maker === 'mu') ? '마이크론 포함' : '']] : [])];
    const sg = E('div', {class: 'seg', role: 'group', 'aria-label': '제품'}); seg(sg, P3, 'prod', () => { again(box, 'wafermap')(); ['sharelead', 'shareline', 'sharecap', 'wafercap', 'sharewhy', 'sharewhysrc'].forEach(say); draw('sharelines'); });
    const NX = 11, NY = 12, cells = []; for (let x = 0; x < NX; x++) for (let y = 0; y < NY; y++) cells.push([x, y, ((x - 5) * 1.1) ** 2 + (y - 5.5) ** 2]); const use = cells.sort((p, q) => p[2] - q[2]).slice(0, 100).sort((p, q) => p[0] - q[0] || p[1] - q[1]), cw = 15.4, ch = 14, S = 200, g = G('svg', {viewBox: `0 0 ${S} ${S}`, role: 'img', 'aria-label': L.map(([t, x]) => `${t} ${x}%`).join(', ')}); let i = 0;
    g.append(G('path', {d: `M${S / 2 - 6} ${S - 4.2}a96 96 0 1 1 12 0l-6 -5z`, class: 'wb'})); L.forEach(([t, k, c]) => { for (let j = 0; j < k && i < 100; j++, i++) { const [x, y] = use[i]; g.append(G('rect', {x: S / 2 + (x - 5) * cw - cw / 2 + .9, y: S / 2 + (y - 5.5) * ch - ch / 2 + .9, width: cw - 1.8, height: ch - 1.8, rx: 1.6, class: c})); } });
    box.replaceChildren(sg, E('div', 'wfr', g, E('ul', '', L.map(([t, x, c, d, l]) => E('li', '', E('i', {class: c, 'aria-hidden': 'true'}), E('span', '', t, l ? sm(l) : ''), b(`${x}%`), num(d) ? sm(d === 0 ? '같음' : P(d, 0, '%p')) : sm(''))))));
  },
  // 공장 그림 하나가 새 공장 한 곳이다. 수율이 안정되는 해에 놓는다
  fabmap(box) {
    const v = D('fab_view').filter((r) => r.kind === 'wafer'), y1 = nextY(), y0 = Math.min(y1, ...v.filter((r) => r.done).map((r) => +r.done.slice(0, 4))), ys = [...Array.from({length: 5}, (_, i) => y0 + i), 0], of = (y) => v.filter((r) => (y ? r.done && +r.done.slice(0, 4) === y : !r.done || +r.done.slice(0, 4) > ys[4])).sort((p, q) => ['sec', 'hyn', 'mu'].indexOf(q.co) - ['sec', 'hyn', 'mu'].indexOf(p.co)), cl = (c) => ({sec: 'f1', hyn: 'f2', mu: 'f3'})[c] || 'f4';
    const wide = box.clientWidth >= 480, w0 = Math.max(250, box.clientWidth), W = w0 / 6, sc = Math.min(wide ? 1.75 : 1.35, (W - 10) / 36), per = 2, rows1 = Math.ceil(Math.max(...ys.map((y) => of(y).length)) / per), rh = 24 * sc, h = rows1 * rh + 62, f = frame(box, h, ys.map((y) => `${y ? `${y}년` : '이후나 미정'} ${of(y).length}곳`).join(', '));
    ys.forEach((y, i) => { const a = of(y), cx = W * (i + .5), hot = y && y <= y1; if (hot) f.g.append(G('rect', {x: W * i + 3, y: 2, width: W - 6, height: h - 4, rx: 12, class: 'fh0'})); a.forEach((r, j) => { const e = G('g', {transform: `translate(${(cx + ((j % per) - (Math.min(per, a.length) - 1) / 2) * 18.4 * sc - 8.1 * sc).toFixed(1)} ${(h - 58 - (Math.floor(j / per) + .75) * rh).toFixed(1)}) scale(${sc.toFixed(3)})`, class: cl(r.co)}, G('path', {d: fabIcon})); hover(e, () => [r.name, [[FAB[r.co] || r.co, r.product], ['정상 생산', r.quarter ? Q(r.quarter) : '미정']]]); f.g.append(e); });
      f.g.append(text(cx, h - 32, `${a.length}곳`, 'middle', 'k'), text(cx, h - 13, y ? `${y}년` : '이후·미정', 'middle', hot ? 'k on' : '')); });
    box.append(E('div', 'leg', [[A, 'f1'], [B, 'f2'], ['마이크론', 'f3'], ['그 외', 'f4']].map(([t, c]) => E('span', '', E('i', c), t))));
  },

  // ---------- 서버용 64GB 모듈: 언론이 보도한 값과 증권사 보고서의 값(2026년 4월까지의 계약가)만 적는다 ----------
  g64(box) {
    const v = (r, k) => { const x = r[k]; return x ? [link(x[0], x[3]), sm(`${x[1]}${x[1] ? ', ' : ''}${x[2]}`)] : E('span', 'no', '–'); };
    const L = g64r(); // 넓은 화면에서는 시점을 옆으로 늘어놓는다
    if (box.clientWidth >= 700) { const p = L.slice(-6); box.replaceChildren(table([['가격'], ...p.map((r) => [r.t, 'r'])], [['계약가', 'c'], ['현물가', 's']].map(([t, k]) => [E('b', '', t), ...p.map((r) => v(r, k))]), {cls: 'vt m64', w: [10, ...p.map(() => 90 / p.length)]})); return; }
    box.replaceChildren(table([['시점'], ['계약가', 'r'], ['현물가', 'r']], L.map((r) => [E('b', '', r.t), v(r, 'c'), v(r, 's')]), {cls: 'vt m64', w: [28, 33, 39]}));
  },
  // 직전 분기 실적, 증권사 전망, 자체 계산을 한 줄씩 놓는다
  nextq(box) {
    const none = !D('cons_view').some((r) => r.quarter); box.closest('.s').hidden = none; if (none) return;
    const L = COS.map(([co]) => { const r = one('cons_view', (x) => x.co === co && x.quarter), p = M.step((r || one('cons_view', (x) => x.quarter)).period, -1), e = one('earnings', (x) => x.quarter === p); return {co, r, p, v: e[`${co}_op`]}; }), F = L.every((x) => x.r) ? nextFq(L[0].r.period) : [], mx = Math.max(...L.flatMap((x) => [x.v, ...(x.r ? [x.r.op, x.r.est || 0, x.r.real || 0] : [])]), ...F.flatMap((x) => x.v));
    box.replaceChildren(E('div', box.clientWidth >= 640 ? 'g2' : 'stackv', L.map(({co, r, p, v}, ci) => !r ? hbars(co, `${+M.step(p, 1)[5]}분기 컨센서스는 아직 보도되지 않았습니다`, [{name: `${p[5]}분기 실적`, w: (v / mx) * 100, val: n(v)}], {bl: '108px', br: '52px'}) : hbars(co, early(co) ? `발표 전 전망 ${n(r.op)}조 원` : r.n ? `증권사 전망 ${n(r.lo, 0)}~${n(r.hi, 0)}조 원` : '', [{name: `${p[5]}분기 실적`, w: (v / mx) * 100, val: n(v)}, early(co) ? {name: `${r.period[5]}분기 ${early(co).nm}`, w: (r.real / mx) * 100, val: n(r.real), k: 'hit0'} : {name: `${r.period[5]}분기 전망`, w: (r.op / mx) * 100, val: n(r.op), k: 'fc hit0'}, ...F.map((x) => ({name: `${x.q.slice(0, 4) === r.period.slice(0, 4) ? '' : `${x.q.slice(2, 4)}년 `}${x.q[5]}분기 전망`, w: (x.v[ci] / mx) * 100, val: n(x.v[ci]), k: 'fc'})), ...(num(r.est) && !F.length ? [{name: '이 사이트의 계산', w: (r.est / mx) * 100, val: n(r.est), k: 'fc'}] : [])], {bl: '108px', br: '52px'}))));
  },
  pxval(box) {
    const y = String(fwdY()), v = D('valuation'), at = (co) => v.find((r) => r.co === co && r.period === y), ev = pbTwo().ok ? COS.map(([co]) => (1 - pbTwo()[co].even(pbTwo()[co].f.mean)) * 100) : [], avg = Object.fromEntries(D('valbase').map((r) => [r.id, r.per_avg])), P2 = pbTwo(), top = P2.lows.map((m) => [m, P2.lowEach('hyn', m)]).sort((p, q) => q[1] - p[1])[0], cell = (g) => COS.map(([co]) => { const r = P2[co][g]; return [n(r.now, 2), sm(`과거 평균 ${n(r.mean, 2)}`), sm(`저점 ${rg2(r.low)}`)]; }), lab = (t, u, w) => [un(t, u), sm(w)];
    box.replaceChildren(table([['', ''], [coName('sec'), 'r'], [coName('hyn'), 'r']], [[un('현재 주가', '원'), ...COS.map(([, nm]) => { const r = one('stock_now', (x) => x.name === nm); return [n(r.price, 0), sm(P(r.chg))]; })], ...(P2.ok ? [[lab('선행 PBR', '배', '1년 뒤 순자산'), ...cell('f')]] : []), [lab('후행 PBR', '배', '지금 순자산'), ...cell('t')], ...(COS.every(([co]) => at(co)) ? [[lab('PER', '배', `${y}년 이익`), ...COS.map(([co]) => [n(at(co).per), sm(`과거 평균 약 ${n(avg[co], 0)}`)])], [lab('ROE', '%', `${y}년`), ...COS.map(([co]) => [n(at(co).roe, 0), sm(`과거 평균 ${n(one('roe_avg', (r) => r.co === co).mean, 0)}`)])]] : [])], {cls: 'vt', w: box.clientWidth < 330 ? [29.5, 37, 33.5] : [31, 35, 34]}), E('div', 'mzn', P2.ok ? E('p', 'note', b('선행 PBR'), `은 이익이 전망대로 나올 때만 맞습니다. 앞으로 1년의 이익이 ${ev.every((x) => x >= 1 && x < 99.5) ? `전망보다 ${A}는 ${n(ev[0], 0)}%, ${B}는 ${n(ev[1], 0)}% 적으면 과거 평균과 같아집니다` : `전망의 절반이면 ${two((r) => r.cut(.5))}로 높아집니다`}.`) : '', E('p', 'note', b('후행 PBR'), `은 이미 번 돈만 쓰므로 전망이 틀려도 달라지지 않습니다. 다만 이익이 빠르게 늘 때는 예전 저점만큼 낮아지지 않을 수 있습니다. ${B} 주가는 월말 종가로 보면 ${ym(top[0])}에 ${n(top[1], 2)}배에서 저점을 지났습니다.`)));
  },
  // 그해 몫의 환원: 회사마다 막대 하나를 자사주, 배당, 남은 금액으로 나누고, 아래 표에 없앤 주식을 적는다
  mix(box) {
    const v = mixRows(), mx = Math.max(...v.map((x) => x.r.done + x.left)), rg = (a, z) => jo2(a, z).replace(/조.*/, ''), S = v.map((x) => shareRows(x.r.sh)), full = S.every(Boolean);
    const part = (t, x, w, k) => (w > 0 ? E('span', {class: k, style: `flex-grow:${w}`}, sm(t), b(x), E('u', '')) : '');
    box.replaceChildren(...v.map(({co, r, buy, div, left}) => E('div', {class: 'mz', style: `--c:${co === 'sec' ? C.a : C.b}`}, E('div', 'afh', E('h3', '', coName(co)), E('span', '', `계획 ${plan2(r)}, 시가총액의 ${capPct(r)}`)), E('div', {class: 'mzr', style: `width:${((r.done + left) / mx) * 100}%`}, part('자사주', rg(buy, buy), buy, 'mz1'), part('배당', rg(div, div), div, 'mz2'), part('남은 금액', rg(r.left_lo, r.left_hi), left, 'mz3')))),
      full ? table([['', ''], [coName('sec'), 'r'], [coName('hyn'), 'r']], [[`${S[0].when} 없앤 주식`, ...S.map((x) => (x.cut ? [`${n((x.cut / x.base) * 100)}%`, sm(manju(x.cut))] : ['없음']))], ['발행주식의 변화', ...S.map((x) => [`${s((x.net / x.base) * 100)}%`, x.add ? sm(`${x.why ? `${x.why} 신주` : '새 주식'} ${n((x.add / x.base) * 100)}% 포함`) : ''])], ...(v.some((x) => x.r.emp) ? [[['임직원 보상용 매입', sm('환원에서 뺀 금액')], ...v.map((x) => (x.r.emp ? [jo2(x.r.emp, x.r.emp), sm(x.r.emp_t || '')] : ['없음']))]] : [])], {cls: 'vt tdv', w: [30, 32, 38]}) : '',
      E('div', 'mzn', v.map(({co, r}) => E('p', 'note', b(nameOf2(co)), ` ${String(r.next).split(/(?<=다\.)\s/)[0]}`))));
  },
  // 이익이 전망보다 적을 때의 선행 PBR
  pbrcut(box) {
    const P2 = pbTwo(); box.parentElement.hidden = !P2.ok; if (!P2.ok) return;
    box.replaceChildren(table([['앞으로 1년의 이익', ''], [coName('sec'), 'r'], [coName('hyn'), 'r']], [...[[1, '전망대로'], [.75, '전망의 75%'], [.5, '전망의 절반'], [0, '이익 없음']].map(([x, t]) => [t, ...COS.map(([co]) => `${n(P2[co].cut(x), 2)}배`)]), {c: 'grp', k: ['과거의 선행 PBR']}, ['평균', ...COS.map(([co]) => `${n(P2[co].f.mean, 2)}배`)], ['저점', ...COS.map(([co]) => `${rg2(P2[co].f.low)}배`)]], {cls: 'vt', w: [32, 34, 34]}), E('p', 'note', lowSay(), ' 저점의 PBR도 정해진 값은 아닙니다. 하나증권은 11월 6일에 AI 시대의 저점을 선행 PBR 1.2배대로 봤지만(', link('한국경제', 'https://www.hankyung.com/article/2026110697926'), '), 이 값은 12월 21일에 1.05배와 1.16배까지 내려갔습니다(', link('조선비즈', 'https://biz.chosun.com/stock/stock_general/2026/12/21/VQKFVEBBDVDFDGUIXSGP2DM66U/'), ').'));
  },
  // 과거의 PBR을 지금의 순자산과 1년 뒤의 순자산에 적용한 금액
  pbrpx(box) {
    const P2 = pbTwo(), g = P2.ok && pick.bpx !== 'ttm' ? 'f' : 't', w = (r, x) => `${s((x / r.now - 1) * 100, 0)}`;
    box.replaceChildren(P2.ok ? chooser(box, 'pbrpx', '순자산의 기준', [['fwd', '1년 뒤 순자산'], ['ttm', '지금 순자산']], 'bpx') : '', table([['', ''], [coName('sec'), 'r'], [coName('hyn'), 'r']], [['저점', ...COS.map(([co]) => { const r = P2[co][g]; return [`${man(cheon(r.low[0] * r.book))}~${man(cheon(r.low[1] * r.book))}\u00a0원`, sm(`${rg2(r.low)}배`), sm(`지금보다 ${w(r, r.low[0])}~${w(r, r.low[1])}%`)]; })], ...[['평균', 'mean'], ['최고', 'max']].map(([t, k]) => [t, ...COS.map(([co]) => { const r = P2[co][g]; return [`${n(cheon(r[k] * r.book), 0)}원`, sm(`${n(r[k], 2)}배${k === 'max' ? `(${ym(r.maxm)})` : ''}`), sm(`지금보다 ${w(r, r[k])}%`)]; })])], {cls: 'vt m64', w: [18, 41, 41]}), P2.ok ? '' : E('p', 'note', lowSay()));
  },
  // 자사주를 사고 없앤 기록. 환원 제도(payrule) 표에 id가 bb로 시작하는 줄로 적는다
  bblog(box) { box.replaceChildren(facts(D('payrule').filter((r) => /^bb/.test(r.id)).sort(by('order')), true, box.clientWidth >= 700)); },
  payask(box) {
    const t = E('div', ''); V.payvs(t); const p = $$('p', t).map((e) => e.textContent);
    askCard(box, '환원이 늘면 요구수익률은 낮아질까요, 높아질까요?', '낮추는 이유와 높이는 이유가 함께 생깁니다', [['낮아지는 이유', p[0], ''], ['높아지는 이유', p[1], '']], '');
  },
  dirbars(box) {
    const dram = pick.dir === 'dram', K = dram ? [['module', '모듈 수출 단가(관세청)', C.g[0]], ['dram_px', 'D램 수출물가(한국은행)', C.g[2]]] : [['nand_px', '낸드 수출물가(한국은행)', C.g[0]], ['ssd', 'SSD 수출 단가(관세청)', C.g[2]]], z = K.map(([k]) => pxLast(k).quarter).sort().pop(), qs = [3, 2, 1, 0].map((i) => M.step(z, -i)), at = (k, q) => pxRows(k).find((r) => r.quarter === q), sg = E('div', {class: 'seg', role: 'group', 'aria-label': '제품'}), g = E('div', ''); seg(sg, [['dram', 'D램'], ['nand', '낸드']], 'dir', () => { again(box, 'dirbars')(); ['dirh', 'dircap', 'dirwhy'].forEach(say); });
    box.replaceChildren(sg, g); const all = qs.flatMap((q) => K.map(([k]) => (at(k, q) || {}).chg || 0)); cols(g, {h: 222, noax: true, ticks: [Math.min(0, ...all), Math.max(0, ...all)], lab: 'all', pad: .93, max: 120, names: K.map((k) => k[1]), c: K.map((k) => k[2]), fl: (x) => s(x, 0), ft: (x) => `${s(x)}%`, label: '분기별 계약가 지표의 변화율', rows: qs.map((q) => ({x: qx(q), v: K.map(([k]) => (at(k, q) || {}).chg), t: Q(q)}))});
  },
  // 다음 분기 계약가 전망의 범위를 이번 분기와 겹쳐 그린다
  fcnow(box) {
    const q = M.step(lastDone(), 2), p = M.step(q, -1), g = (k, x) => one('usefc', (r) => r.item === k && r.quarter === x), v = USE.map(([k, t]) => [t, g(k, q), g(k, p)]).filter(([, a, z]) => a || z), all = v.flatMap(([, a, z]) => [a, z]).filter((r) => r && num(r.lo)).flatMap((r) => [r.lo, r.hi]), lo = Math.min(0, ...all), hi = Math.max(0, ...all), lw = 92, rw = 74, rh = 40 + bend(box) / v.length, f = frame(box, v.length * rh + 26, v.map(([t, a]) => (a ? `${t} ${useTxt(a)}` : '')).filter(Boolean).join(', ')), X = (x) => lw + ((x - lo) / (hi - lo)) * (f.w - lw - rw - 6);
    nice(lo, hi, 4).filter((x) => x >= lo && x <= hi).forEach((x) => f.g.append(G('line', {class: x ? 'gl' : 'zl', x1: X(x), x2: X(x), y1: 0, y2: v.length * rh}), text(X(x), v.length * rh + 18, s(x, 0) || '0', 'middle')));
    v.forEach(([t, a, z], i) => { const y = (i + .5) * rh, bar = (r, c, h) => G('rect', {x: X(r.lo) - (r.hi - r.lo < .5 ? 2 : 0), y: y - h / 2, width: Math.max(4, X(r.hi) - X(r.lo)), height: h, rx: 4, class: c}); if (z && num(z.lo)) f.g.append(bar(z, 'fc0', 18)); if (a && num(a.lo)) f.g.append(bar(a, flat0(a) ? 'fc1 fl1' : a.hi <= 0 ? 'fc1 dn1' : 'fc1', 10)); f.g.append(text(0, y + 4.5, t, 'start', 'k'), text(f.w, y + 4.5, a ? useTxt(a) : '확인 안 됨', 'end', a ? 'k' : '')); });
    box.prepend(legend([[`${Q(q)} 전망`, 'linear-gradient(90deg,var(--u3) 50%,var(--d3) 50%)'], [`${p[5]}분기 전망`, C.c5]]));
  },
  itembars(box) { const v = D('cust_items').filter((r) => !r.group).sort((x, y) => y.usd - x.usd), mx = v[0].usd; box.replaceChildren(bars(v.map((r) => ({name: r.name, w: (r.usd / mx) * 100, c: C.g[1], val: [b(n(r.usd, 0)), sm(P(r.yoy, 0))]})), {bl: '92px', br: '66px'})); },
  sharelines(box) { box.dataset.k = pick.prod; V.share3(box); },
  capadd(box) {
    const v = D('capadd_view'), col = {sec: C.a, hyn: C.b}, i = Math.max(0, Math.min(pick.capi, v.length - 1)), r = v[i], sg = E('div', {class: 'seg', role: 'group', 'aria-label': '연도와 제품'}); pick.capi = i; seg(sg, v.map((x, j) => [j, `${x.year}년 ${x.product}`]), 'capi', () => { again(box, 'capadd')(); say('caph'); });
    const one1 = (q, mx) => bars(q.items.map((x) => ({name: x.name, w: (x.v / mx) * 100, c: col[x.k] || C.c3, val: `+${n(x.v)}`})), {bl: '92px', br: '48px'}), by1 = (q) => link(`${q.source}, ${md(q.asof)} 보도`, q.url), tail = '. 조사업체마다 집계 기준이 다릅니다.';
    // 넓은 화면에서는 제품을 고르지 않아도 되게 나란히 놓고, 막대의 길이를 서로 견줄 수 있게 눈금을 하나로 맞춘다
    if (wideNav.matches && v.length > 1) { const mx = Math.max(...v.map((q) => q.items[0].v)); box.replaceChildren(E('div', 'g2', v.map((q) => E('div', '', E('h3', '', `${q.year}년 ${q.product}`), one1(q, mx)))), E('p', 'note', ...v.flatMap((q, j) => [j ? ', ' : '', `${josa(q.product, '은', '는')} `, by1(q)]), tail)); return; }
    box.replaceChildren(sg, one1(r, r.items[0].v), E('p', 'note', by1(r), tail));
  },
  // 의견이 갈리는 질문
  ask(box) {
    const r = one('debates', (x) => x.id === box.dataset.q); if (!r) { box.hidden = true; return; } box.hidden = false;
    askCard(box, asking(r.topic), '', [['유리한 근거', r.bull, 'up'], ['불리한 근거', r.bear, 'dn']], r.next);
  },
  // 지표마다 과거에 얼마나 맞았는지와 켜지는 기준
  rules(box) {
    const K = Object.keys(SIG), P1 = sigPast(), cell = (k, w) => { if (!SIG[k].h) return '–'; const [x, y] = P1.one(k, w); return [b(`${rate(x)}%`), sm(`${rate(y)}%`)]; }, th = [...new Set(K.map((k) => SIG[k].t))];
    const pill = (r) => E('span', `pill${lit(r) ? ' on' : ''}`, r.wait ? '확인 중' : `${r.grp} ${r.on ? '켜짐' : '꺼짐'}`), li = (k) => { const h = sigOf('고점', k), l = sigOf('저점', k); return E('li', '', E('details', '', E('summary', '', E('span', 'l', b(SIG[k].n), sm(sigVal(h))), pill(lit(l) ? l : h)), E('dl', '', ...(k === 'spot' && spotNote() ? [E('dt', '', '비교하는 계약가'), E('dd', '', spotNote())] : []), E('dt', '', '보는 까닭'), E('dd', '', SIG[k].w), E('dt', '', '고점 신호'), E('dd', '', ruleOf(h)), E('dt', '', '저점 신호'), E('dd', '', ruleOf(l)), E('dt', '', '자료'), E('dd', '', SIG[k].src)))); };
    box.replaceChildren(E('h3', 'big3', '신호가 켜진 달에는 D램 가격이 그 방향으로 움직인 때가 많았습니다'), E('p', 'd', '2011년부터 매달 말에 그때까지 나온 자료로 신호를 다시 판단하고, 여섯 달 뒤의 D램 수출가격과 비교했습니다. 큰 글씨는 신호가 켜진 달, 작은 글씨는 꺼진 달의 비율입니다. 둘의 차이가 클수록 잘 맞은 신호입니다.'),
      table([['지표'], [['고점 신호', sm('가격이 내린 비율')], 'r'], [['저점 신호', sm('가격이 오른 비율')], 'r']], th.flatMap((t) => [{c: 'grp', k: [t]}, ...K.filter((k) => SIG[k].t === t).map((k) => [SIG[k].h === 12 ? [b(SIG[k].n), sm('1년 뒤')] : b(SIG[k].n), cell(k, -1), cell(k, 1)])]), {cls: 'pst rcd', w: [40, 30, 30]}),
      E('p', 'note', '저점 신호는 D램 수출가격이 최근 1년의 최고보다 10% 넘게 내린 뒤의 달만 셌습니다. 장비는 들여와 생산에 쓰기까지 시간이 걸려 1년 뒤와 비교했습니다. D램 현물가와 이익 전망은 긴 자료가 없어 세지 못했습니다.'),
      E('p', 'd gap28', '신호를 고를 때 쓰지 않은 2002~2010년의 자료로도 확인했습니다. 이때 자료가 있는 7개 가운데 고점 신호가 6개 이상 켜진 22달 가운데 19달은 여섯 달 뒤 D램 가격이 내렸고, 1개 이하였던 14달 가운데 내린 것은 3달입니다. 2~5개일 때는 72달 가운데 46달이어서 방향이 뚜렷하지 않았습니다.'),
      E('p', 'note', '이어진 달은 서로 겹치고 독립된 사이클은 대여섯 번뿐이므로, 확률이 아니라 과거의 경향으로 보셔야 합니다. 신호는 D램 가격의 방향을 보는 도구이며, 주가의 방향은 과거에 잘 맞히지 못했습니다.'),
      E('div', 'sig gap28', E('h3', '', `신호 ${K.length}개의 기준`), E('p', 'unit', '줄을 누르면 보는 까닭과 켜지는 기준이 나옵니다. 고점과 저점에 같은 지표를 씁니다.'), th.flatMap((t) => [E('p', 'gt2', t), E('ul', 'rl', K.filter((k) => SIG[k].t === t).map(li))])),
      E('p', 'note', 'D램 가격, 빅테크 투자, 반도체 수출의 신호는 값이 1년 전보다 늘었는지 줄었는지에 따라 이름이 바뀝니다. 예를 들어 D램 가격이 1년 전보다 낮아지면 ‘상승세 둔화’ 대신 ‘하락세 확대’라고 적습니다.'),
      E('p', 'note', '2026년 12월 28일에 신호를 다시 정했습니다. 고점 11개, 저점 7개이던 것을 같은 지표 11개로 맞추고, 반도체 생산능력과 수출액, 미국 반도체지수를 넣었습니다. 과거 자료로 확인하기 어려운 구형 낸드 계약가와 데이터센터 착공 신호는 뺐습니다. 고점 신호가 6개 켜져 있던 것은 바꾸기 전과 같습니다. 12월 31일에는 현물가 신호의 기준을 하나 더했습니다. 계약가가 내린 달에는 내리기 전 계약가와 비교합니다. 계약가가 현물가를 따라 내렸는데 고점 신호가 꺼지는 일을 막기 위해서입니다.'));
  },
});
// 카드 아래의 작은 단추: 창을 연다
// 사이클마다 D램 수출가격이 가장 높았던 달을 0으로 놓고, 주가(두 회사 평균)의 고점과 저점, 가격의 저점이 몇 달 떨어져 있는지 구한다. [이름, 고점을 찾는 첫 달과 끝 달, 저점을 찾는 끝 달]
const SEQW = [['2010년', '2010-01', '2011-06', '2013-03'], ['2014년', '2013-06', '2015-09', '2016-12'], ['2018년', '2017-06', '2019-03', '2020-03'], ['2021년', '2020-10', '2022-06', '2023-12'], ['2024년', '2024-01', '2024-12', '2025-08']];
const seqRows = () => {
  const all = D('monthly'), rng = (a, z, ...k) => all.filter((r) => r.month >= a && r.month <= z && k.every((x) => num(r[x]))), pickBy = (v, f, sg) => v.reduce((a, r) => (!a || sg * f(r) >= sg * f(a) ? r : a), null), px = (r) => r.dram_px;
  const one1 = ([nm, a, z, c], live) => { const base = rng(a, z, 'sec', 'hyn'), sm1 = Math.max(...base.map((r) => r.sec)), hm = Math.max(...base.map((r) => r.hyn)), ix = (r) => (r.sec / sm1 + r.hyn / hm) / 2, p = pickBy(rng(a, z, 'dram_px'), px, 1), q = pickBy(base, ix, 1), at = (r) => mi(r.month) - mi(p.month), e = live ? last(base) : pickBy(rng(q.month, c, 'sec', 'hyn'), ix, -1); return {nm, q: at(q), low: at(e), fall: (ix(e) / ix(q) - 1) * 100, t: live ? null : at(pickBy(rng(p.month, c, 'dram_px'), px, -1)), live, up: live && p.month === last(rng(a, z, 'dram_px')).month, pm: p.month}; };
  const end = last(all).month; return {old: SEQW.map((w) => one1(w)), now: one1(['지금', '2025-03', end, end], true)};
};
const toBtn = (t, id) => { const e = E('button', {type: 'button', class: 'to'}, t); e.addEventListener('click', () => show(id)); return e; };
// 질문 카드: 양쪽 근거를 두 줄씩 먼저 보여 주고, 누르면 끝까지 펼친다
const asking = (t) => String(t).replace(/이끄는지, 물량이 이끄는지$/, '이끌까요, 물량이 이끌까요').replace(/되었는지$/, '되었을까요').replace(/있는지$/, '있을까요').replace(/되는지$/, '될까요').replace(/어지는지$/, '어질까요').replace(/주는지$/, '줄까요').replace(/내리는지$/, '내릴까요').replace(/넘는지$/, '넘을까요').replace(/는지$/, '는가요').replace(/질지$/, '질까요') + '?';
const first = (x) => { const t = String(x), m = /^.{18,}?[다요]\.(?=\s)/.exec(t); return m ? [m[0], t.slice(m[0].length).trim()] : [t, '']; };
const askCard = (box, q, now, L, next) => {
  const open = box.dataset.all === '1', bt = E('button', {type: 'button', class: 'aq', 'aria-expanded': String(open)}, E('span', '', b(q), now ? sm(now) : ''), E('i', {class: 'chev', 'aria-hidden': 'true'})), body = E('div', 'two', L.map(([t, x, c]) => { const [p, r] = first(x); return E('div', '', E('h3', c, t), E('p', '', p, r ? E('span', 'rest', ` ${r}`) : '')); })), nx = next ? E('p', 'nx', b('다음에 확인할 자료'), ' ', next) : '';
  const flip = () => { const on = box.dataset.all !== '1'; box.dataset.all = on ? '1' : ''; box.classList.toggle('open', on); bt.setAttribute('aria-expanded', String(on)); gloss(); }; bt.addEventListener('click', flip); body.addEventListener('click', (e) => { if (!e.target.closest('a,.term') && !String(getSelection())) flip(); }); box.classList.toggle('open', open); box.replaceChildren(bt, body, nx);
};

// 삼성전자의 이익은 회사 전체의 금액이다. 반도체가 얼마인지 최근 분기로 알려 준다
const chipSay = () => { const p = D('peers').find((r) => r.id === 'sec'), q = lastDone(), e = one('earnings', (r) => r.quarter === q), k = +q[5]; return p && num(p.opm) && p.period === `${q.slice(0, 4)}년 ${k * 3 - 2}~${k * 3}월` ? ` ${A}의 이익은 스마트폰과 가전을 더한 회사 전체의 금액이며, ${k}분기에는 ${n(e.sec_op)}조 원 가운데 ${n((p.krw * p.opm) / 100)}조 원이 반도체에서 나왔습니다.` : ` ${A}의 이익은 스마트폰과 가전을 더한 회사 전체의 금액입니다.`; };
// ---------- 두 종목의 주가와 목표주가, 배당 ----------
// 목표주가의 집계일이 회사마다 다르면 더 오래된 날을 적는다
const tgAt = () => COS.map(([co]) => targets(co).at).sort()[0], divOf = (co) => one('return_view', (r) => r.co === co), nameOf2 = (co) => (co === 'sec' ? A : B);
// 집행한 금액(done)에서 소각하려고 산 자사주(buy)를 뺀 나머지가 배당이다. 남은 금액은 범위의 가운데로 막대를 그린다
const mixRows = () => COS.map(([co]) => { const r = divOf(co), buy = Math.min(r.buy || 0, r.done); return {co, r, year: r.year, buy, div: r.done - buy, left: (r.left_lo + r.left_hi) / 2}; });
// 발행주식 수의 변화(sh): 첫 줄은 처음의 발행주식 수이고, 그 뒤의 줄은 음수가 소각, 양수가 새로 발행한 주식이다
const jo2 = (a, z) => `${a === z ? n(a, a % 1 ? 1 : 0) : `${n(a, 0)}~${n(z, 0)}`}조\u00a0원`, plan2 = (r) => (r.lo === r.hi ? '약 ' : '') + jo2(r.lo, r.hi), capPct = (r) => (n(r.total_lo, 0) === n(r.total_hi, 0) ? `약 ${n(r.total_lo, 0)}%` : `${n(r.total_lo, 0)}~${n(r.total_hi, 0)}%`);
const mixWay = (x) => (x.buy > x.div ? '자사주' : '배당'), mixsay = () => { const v = mixRows(), k = v.map(mixWay); return `${v[0].year}년 계획은 시가총액의 ${capPct(v[0].r)}와 ${capPct(v[1].r)}이고, 지금까지 ${k[0] === k[1] ? `두 회사 모두 ${josa(k[0], '이', '가')}` : `${josa(A, '은', '는')} ${k[0]}, ${josa(B, '은', '는')} ${josa(k[1], '이', '가')}`} 중심입니다`; };
const manju = (v) => `${n(v / 1e4, 0)}만\u00a0주`;
const shareRows = (sh) => { if (!sh || !sh.length) return null; const v = sh.slice(1), y = +sh[0][0].slice(0, 4) + 1, cut = -v.reduce((t, x) => t + Math.min(0, x[1]), 0), add = v.reduce((t, x) => t + Math.max(0, x[1]), 0), late = v.some((x) => +x[0].slice(0, 4) > y); return {base: sh[0][1], cut, add, net: add - cut, y, when: `${y}년${late ? '부터' : '에'}`, why: [...new Set(v.filter((x) => x[1] > 0 && x[2]).map((x) => x[2]))].join(', ')}; };
// 배당을 받으려면 지킬 날: 마지막 매수일은 일정에 있을 때만 쓴다
const lastBuy = (co) => [...D('calendar')].filter((r) => /배당 마지막 매수일/.test(r.event) && r.event.startsWith(nameOf2(co)) && r.date >= kstDay()).sort(by('date'))[0], gone = (co) => { const r = divOf(co), m = /^(\d{4})년 (\d+)월 말/.exec(r.record || ''); return r.exdate ? r.exdate <= kstDay() : !!m && kstDay().slice(0, 7) > `${m[1]}-${m[2].padStart(2, '0')}`; }, daysTo = (d) => Math.round((Date.parse(d) - Date.parse(kstDay())) / 864e5);
// 과거 평균 PER은 앞으로 1년의 이익이 기준이므로, 같은 기준이 되는 해의 칸에만 적는다
const fwdY = () => { const a = asof(); return +window.PAGE.stamp.year(a) + (+a.slice(5, 7) >= 7 ? 1 : 0); };
// 2027년 수급이 균형이나 공급 과잉으로 바뀐다고 말로만 밝힌 기관
// 기관별 수급 판단: 최근 100일 안에 그해의 수급을 밝힌 곳만 센다. y는 27이나 28이고, 과부족률은 수요와 견준 공급의 차이(%)이다
const MK3 = ['삼성전자', 'SK하이닉스', '마이크론'], LAB6 = ['트렌드포스', '옴디아', '가트너', '테크인사이츠', '카운터포인트리서치', 'IDC'], kindOf = (r) => (MK3.includes(r.house) ? '메모리 회사' : LAB6.includes(r.house) ? '조사기관' : /증권$/.test(r.house) ? '국내 증권사' : '해외 증권사'), inTime = (r) => (Date.parse(asof().slice(0, 10)) - Date.parse(String(r.asof).slice(0, 10))) / 864e5 <= 100;
// 판단과 부호가 어긋난 과부족률은 쓰지 않는다
const gapOf = (r, y) => { const g = r[`g${y}`], w = r[`b${y}`]; return !num(g) || !w || (w === '부족' && g > 0) || (w === '과잉' && g < 0) ? null : g; };
const poll = (y, f = () => true) => { const v = D('houses').filter((r) => inTime(r) && f(r)), c = (t) => v.filter((r) => r[`b${y}`] === t).length, g = v.filter((r) => gapOf(r, y) !== null).map((r) => gapOf(r, y)).sort((a, b) => a - b), k = g.length, lack = c('부족'), even = c('균형'), over = c('과잉'); return {n: lack + even + over, lack, even, over, rest: even + over, nm: even && over ? '균형·과잉' : even ? '균형' : '과잉', k, mid: k > 2 ? +((g[(k - 1) >> 1] + g[k >> 1]) / 2).toFixed(1) : null}; };
// 6월 말 이후 두 회사가 모두 크게 내렸을 때만 '왜 내렸는지'라고 묻는다
const sinceBase = () => D('signals').filter((r) => r.grp === '고점' && r.theme !== '주가' && lit(r) && r.since && String(r.since).slice(0, 7) > one('mkt').base).sort((x, y) => (String(x.since) < String(y.since) ? -1 : 1));
const fellBig = () => { const k = one('mkt'); return k.sec < -20 && k.hyn < -20; }, mktName = () => (fellBig() ? `${+one('mkt').base.slice(5)}월 말 이후 왜 내렸을까요` : '시장 전체와 비교');
Object.assign(T, {
  // ----- 목표주가·실적 -----
  opcap: () => { const c = ['sec', 'hyn'].map((co) => one('cons_view', (r) => r.co === co && r.period === '2028')), few = c.every((r) => r && r.n && r.n < 6 && r.hi > r.lo * 1.5), k = few ? [...new Set(c.map((r) => r.n))].sort((x, y) => x - y).join('~') : ''; return `단위: 조 원. 빗금은 증권사 전망의 평균(컨센서스)이며, 에프앤가이드의 ${md(D('cons_view').filter((x) => !x.quarter).map((x) => x.asof).sort().pop())} 집계입니다. 증가율은 두 회사 합계입니다.${few ? ` 2028년은 확인한 증권사 전망이 ${k}곳뿐이고, ${A} ${n(c[0].lo, 0)}조~${n(c[0].hi, 0)}조 원, ${B} ${n(c[1].lo, 0)}조~${n(c[1].hi, 0)}조 원으로 크게 다릅니다.` : ''}`; },
  nextqcap: () => { const c = D('cons_view').filter((r) => r.quarter), E1 = COS.filter(([co]) => early(co)), L = [['sec', /삼성전자.*실적/, A], ['hyn', /SK하이닉스.*실적/, B]].map(([co, x, t]) => { if (early(co)) return ''; const r = [...D('calendar')].filter((e) => x.test(e.event) && e.date >= asof().slice(0, 10)).sort(by('date'))[0]; return r ? `${t}는 ${md(r.date)}${r.certainty === '확정' ? '' : ' 무렵'}` : ''; }).filter(Boolean); const pg = c.length > 1 ? qpath().slice(1) : []; return `단위: 조 원.${c.length > 1 && (!E1.length || pg.length) ? ` 증가율은 두 회사 합계${pg.length ? `이며, ${pg.map((x, i) => `${i && x.q.slice(0, 4) === pg[0].q.slice(0, 4) ? `${x.q[5]}분기` : Q(x.q)}에는 ${x.g < 0 ? s(x.g, 0) : n(x.g, 0)}%`).join(', ')}` : ''}입니다.` : ''}${L.length ? ` 발표일은 ${L.join(', ')}입니다.` : ''}`; },
  nextqnote: () => {
    const c = D('cons_view').filter((r) => r.quarter), F = c.length ? nextFq(c[0].period) : []; if (!F.length) return `${c.some((r) => num(r.est)) ? '‘이 사이트의 계산’은 메모리 가격과 출하 전망으로 구한 값입니다.' : ''}${chipSay()}`;
    const u = one('valbase', (r) => r.id === 'sec'), y = F[0].q.slice(0, 4), H = F.filter((x) => x.q.slice(0, 4) === y && +x.q[5] < 3), yr = COS.map(([co]) => one('cons_view', (r) => r.co === co && r.period === y)), h2 = H.length === 2 && yr.every((r) => r && num(r.op)) ? yr.map((r, i) => (r.op - H[0].v[i] - H[1].v[i]) / 2) : null, up = h2 && h2.every((x, i) => x > H[1].v[i] * 1.005), dn = h2 && h2.every((x, i) => x < H[1].v[i] * .995);
    const by1 = link(`에프앤가이드 ${md(u.fq_asof)} 집계`, u.target_url || u.url); return [...(h2 ? [`연간 전망에서 상반기를 빼면 ${y}년 하반기는 분기마다 평균 ${n(h2[0], 0)}조 원과 ${n(h2[1], 0)}조 원${up ? '으로, 증권사 평균은 하반기에도 2분기보다 더 번다고 보는 셈입니다' : dn ? '으로, 증권사 평균은 하반기에 2분기보다 덜 번다고 보는 셈입니다' : '입니다'}(`, by1, '). '] : [`${y}년 분기 전망은 `, by1, '입니다. ']), c.length > 1 && c.every((r) => num(r.est)) ? `이 사이트가 메모리 가격과 출하 전망으로 계산한 ${c[0].period[5]}분기 영업이익은 ${COS.map(([co, nm]) => `${nm} ${n(c.find((r) => r.co === co).est)}조 원`).join(', ')}입니다.${COS.map(([co, nm]) => { const e = early(co), g = e && num(e.est) ? (e.est / e.op - 1) * 100 : null; return g === null ? '' : ` ${nm}의 계산값은 ${Math.abs(g) < 1 ? '실제와 거의 같았습니다' : `실제보다 ${n(Math.abs(g))}% ${g > 0 ? '많았습니다' : '적었습니다'}`}.`; }).join('')}` : '', chipSay()];
  },
  tgth: () => { if (!COS.every(([co]) => goalOk(co))) return '증권사 목표주가입니다'; const [a, c] = COS.map(([co]) => won(targets(co).avg)); return wideNav.matches ? `증권사 목표주가의 평균은 ${A} ${a}, ${B} ${c}입니다` : `${nameOf2(pick.house)}의 목표주가 평균은 ${pick.house === 'sec' ? a : c}입니다`; },
  tgtcap: () => { const k = COS.map(([co]) => targets(co)), use = wideNav.matches ? k : [k[pick.house === 'sec' ? 0 : 1]]; if (!k.every((x) => x.n && num(x.avg))) return ''; const one1 = use.length === 1, lag = tgtLag(one1 ? [pick.house === 'sec' ? 'sec' : 'hyn'] : ['sec', 'hyn']); return `${lag}${!lag && one1 && use[0].m && Math.abs(use[0].m / use[0].avg - 1) > .02 ? `${monOut()} ${use[0].mn}곳의 평균은 ${won(hun(use[0].m))}으로 더 ${use[0].m < use[0].avg ? '낮습니다' : '높습니다'}. ` : ''}점 하나가 증권사 한 곳의 목표주가이고, 최근 100일 안에 나와 확인한 ${use.map((t) => `${t.n}곳`).join('과 ')}입니다.`; },
  tgtnote: () => ['평균은 에프앤가이드가 증권사 보고서를 모아 낸 값(', link(`${md(tgAt())} 집계`, targets('sec').url), ')이고, 증권사별 값은 이 사이트가 보고서나 기사로 확인한 것만 모았습니다. 집계한 증권사와 날짜가 달라 목록에서 구한 평균과는 다릅니다. ', tgtLag(['sec', 'hyn']) || tgtLag(['sec']) || tgtLag(['hyn']) ? `${+TGT0.m.slice(5)}월 말의 평균은 ${A} ${won(TGT0.sec)}, ${B} ${won(TGT0.hyn)}이었으며, 같은 화면에 나온 6개월 전 값입니다. ` : '', '목표주가는 증권사의 의견이며 이 사이트의 의견이 아닙니다.'],
  // ----- 밸류·환원 -----
  divh: () => { const r = lastBuy('sec'), L = COS.map(([co]) => co).filter((co) => !gone(co)), v = L.map((co) => divOf(co).last_dy); return r ? `${A} 결산배당은 ${md(r.date)}까지 산 주식에 지급됩니다` : L.length === 1 ? `${nameOf2(L[0])} 주식을 지금 사면 받는 결산배당은 주가의 ${n(v[0])}%로 예상됩니다` : L.length ? `지금 사면 받는 결산배당은 주가의 ${n(Math.min(...v))}~${n(Math.max(...v))}%로 예상됩니다` : '두 회사 모두 결산배당을 받을 주식이 정해졌습니다'; },
  divcap: () => { const x = divOf('sec').exdate; return `증권사 전망의 평균이며 확정된 배당이 아닙니다.${lastBuy('sec') && x ? ` ${A}의 배당락일은 ${md(x)}입니다.` : ''}`; },
  divnote: () => `${divOf('sec').year}년 배당에는 받을 사람이 이미 정해진 분기배당이 들어 있습니다. ${gone('sec') ? `${A}는 결산배당을 받을 사람도 이미 정해졌습니다.` : `지금 사서 받을 수 있는 것은 결산배당입니다.${lastBuy('sec') ? ` ${A} 주식을 이미 가지고 있다면 ${md(lastBuy('sec').date)} 장이 끝날 때까지 팔지 않아야 받습니다.` : ''}`} 지급일과 우선주의 배당은 회사 발표를 확인하셔야 합니다.`,
  valcap: () => `${md(one('stock_now').asof)} 종가 기준입니다. ${lowSay()}`,
  // 그해 몫의 환원을 자사주, 배당, 남은 금액으로 나눈다
  mixh: () => { const v = mixRows(), k = v.map(mixWay); return `${v[0].year}년 환원은 지금까지 ${k[0] === k[1] ? `두 회사 모두 ${k[0]}` : `${josa(A, '이', '가')} ${k[0]}, ${josa(B, '이', '가')} ${k[1]}`} 중심입니다`; },
  mixcap: () => `단위: 조\u00a0원. ${divOf('sec').year}년 몫의 환원 계획을 방식별로 나누었습니다. 임직원 보상에 쓰는 자사주는 환원이 아니므로 뺐습니다.`,
  mixsrc: () => { const v = COS.map(([co, nm]) => ({nm, r: divOf(co)})); return [`환원 정책은 ${v.map(({nm, r}) => `${josa(nm, '이', '가')} ${r.policy}`).join(', ')}입니다. 배당은 집행했거나 확정한 금액에서 자사주를 뺀 값이고, 주식의 비율은 ${(shareRows(divOf('sec').sh) || {y: divOf('sec').year}).y}년 초의 발행주식(보통주)과 비교했습니다. 출처: `, ...v.flatMap(({nm, r}, k) => [k ? ', ' : '', link(`${nm} ${md(r.asof)} 기사`, r.url)]), '.']; },
  bbh: () => `${(shareRows(divOf('sec').sh) || {when: '최근에'}).when} 없앤 주식과 새로 발행한 주식`,
  bbsay: () => `${COS.map(([co, nm]) => { const x = shareRows(divOf(co).sh); if (!x) return ''; const did = [x.cut && `${manju(x.cut)}를 없`, x.add && `${manju(x.add)}를 새로 발행`].filter(Boolean); return `${josa(nm, '은', '는')} ${x.cut && x.add ? `${did[0]}애고 ${did[1]}해 ` : x.cut ? `${did[0]}애 ` : x.add ? `${did[0]}해 ` : ''}발행주식이 ${x.y}년 초${Math.abs(x.net / x.base) < 5e-4 ? '와 거의 같습니다' : `보다 ${n(Math.abs(x.net / x.base) * 100)}% ${x.net < 0 ? '줄었습니다' : '늘었습니다'}`}.`; }).join(' ')} 없앤 주식이 새로 발행한 주식보다 많아야 남은 주식의 몫이 커집니다.`,
  pbrcutsay: () => { if (!pbTwo().ok) return ''; const g = COS.map(([co]) => [(pbTwo()[co].cut(0) / pbTwo()[co].cut(1) - 1) * 100, one('roe_avg', (r) => r.co === co).mean]), j = (f) => g.map(f).join('와 '); return `증권사 전망은 업황이 꺾일 때 크게 틀렸습니다. ${WERE[1][0]}년 ${B}의 영업이익 전망은 실제의 ${n(WERE[1][2] / WERE[1][5])}배였습니다.${g.every((r) => r[0] > r[1] * 2) ? ` 이번에는 1년 동안 벌 이익이 순자산의 ${j((r) => `${n(r[0], 0)}%`)}로, 과거 평균(ROE ${j((r) => `${n(r[1], 0)}%`)})의 ${j((r) => `${n(r[0] / r[1])}배`)}입니다. 그만큼 전망이 틀리면 선행 PBR도 크게 달라집니다.` : ''}`; },
  pbrpxsay: () => '과거의 PBR에 주당순자산을 곱한 금액입니다. 과거와 비교하는 계산이며, 예상 주가나 목표주가가 아닙니다.',
  payhead: () => { const [a, c] = ['sec', 'hyn'].map(pay0); return `${a.pct === 50 && c.pct === 50 ? '지금처럼 절반을 돌려주면' : '지금 정책이 이어지면'} ${a.years[0]}년 환원은 시가총액의 ${range2(a.part[0], c.part[0], '%')}입니다`; },
  paycap: () => '단위: 조\u00a0원. 배당과 자사주를 합한 금액이며 배당수익률이 아닙니다.',
  paynote: () => `${one('return_view').year}년은 회사 계획이고, 빗금은 벌어서 투자하고 남은 현금(잉여현금흐름)의 ${T.ratio2()}를 돌려준다고 보고 계산한 값입니다.`,
  roeh: () => { const a = one('roe_avg'); return `${a.from}~${a.to}년의 평균 ROE를 앞으로도 지키려면 필요한 순이익입니다. 자기자본이 늘어난 만큼 이익도 커져야 과거와 같은 ROE가 나옵니다.`; },
  // ----- 업황 -----
  fabhead: () => { const w = D('fab_view').filter((r) => r.kind === 'wafer'), y = nextY(), f = (z) => w.filter((r) => r.done && r.done <= `${z}-12`).length; return `새 공장 ${w.length}곳 가운데 ${y}년까지 ${f(y)}곳, ${y + 1}년까지 ${f(y + 1)}곳이 정상 생산에 들어갑니다`; },
  fablead: () => { const y = nextY(), v = D('capadd_view').filter((x) => x.product === 'D램'), r = v.find((x) => +x.year === y) || v.find((x) => +x.year === y - 1); return r ? `새 공장이 늦어도 기존 공장의 증설로 공급은 늘어납니다. ${r.source}는 ${r.year}년 D램 생산능력이 월 ${n(r.total)}만 장 늘어난다고 봅니다.` : ''; },
  fabcap: () => '그림 하나가 새 웨이퍼 공장 한 곳이고, 정상 생산을 시작하는 해에 놓았습니다. 수율이 안정되기까지 양산 뒤 9개월이 걸린다고 보았습니다. HBM 패키징 공장은 뺐습니다.',
  fabline: () => { const k = pick.fab, main = ['sec', 'hyn', 'mu'], v = D('fab_view').filter((r) => r.quarter && r.done && (k === 'all' || (k === 'etc' ? !main.includes(r.co) : r.co === k))).sort(by('done')), z = v.find((r) => r.done >= asof().slice(0, 7)) || v[0], nm = k === 'all' ? '새 공장' : k === 'etc' ? '그 외 업체의 새 공장' : `${FAB[k]}의 새 공장`; return z ? `${nm} 가운데 ${z.name}${josa(z.name.replace(/\([^)]*\)$/, ''), '이', '가').slice(-1)} 가장 먼저 정상 생산에 들어갑니다` : `${nm}의 일정입니다`; },
  newscap: () => { const k = starred(), c = k.filter((r) => r.stance !== '긍정' && r.stance !== '부정').length, w = voiced(3, 8).length, L = [c && `어느 쪽도 아닌 소식 ${c}건`, w && `리더 발언 ${w}건`].filter(Boolean); return `점 하나가 소식 하나입니다. 유리와 불리는 메모리 업황을 기준으로 이 사이트가 나누었습니다.${L.length ? ` ${L.length > 1 ? `${josa(L[0], '과', '와')} ${L[1]}` : L[0]}은 그림에서 뺐습니다.` : ''}`; },
  foot: () => '개인이 공개 자료를 모아 만든 참고 자료이며, 금융회사의 조사분석자료가 아닙니다. 특정 종목의 매수나 매도를 권하지 않습니다. 자료: 산업통상부, 관세청, 한국은행, 국가데이터처, 각 사 공시와 실적 발표, 언론 보도, 증권사 보고서.',
});
Object.assign(ANS, {
  'earn-brokers': () => { const [a, c] = COS.map(([co]) => targets(co)); return a.n && c.n ? `목표주가는 ${A} ${wonSpan(a.lo, a.hi)} 원, ${B} ${wonSpan(c.lo, c.hi)} 원입니다` : '최근 100일 안에 보고서나 기사로 확인한 증권사 전망입니다'; },
  'stock-agency': () => { const v = D('agency_view'), r = v[v.length - 1]; return `${one('agency').source}의 ${r.name} 시나리오에서 ${r.co === 'sec' ? A : B}의 ${r.now}년 영업이익은 ${n(r.op_now)}조 원입니다`; },
  'stock-tab': () => '이익이 전망보다 적을 때의 PBR과, 과거의 PBR을 적용한 주가를 봅니다',
  'payout-now': () => { const [a, c] = COS.map(([co]) => divOf(co)); return `결산배당은 주당 ${A} ${won(a.dps_last)}, ${B} ${won(c.dps_last)}으로 예상됩니다`; },
  'payout-grid': () => { const [a, c] = ['sec', 'hyn'].map((k) => plans(k)), f = (v) => `${n(v[0].roe)}%에서 ${n(v.find((r) => r.pay === 'full').roe)}%`; return `환원 비율을 100%로 높이면 ${a[0].year + 1}년 이후 ROE가 ${A}는 ${f(a)}로, ${B}는 ${f(c)}로 높아집니다`; },
  'cycle-rules': () => '신호마다 지금 값과 켜지는 기준, 켜진 뒤의 과거 기록을 모았습니다',
  'supply-sim': () => { const r = solveOf(SIM.base), x = r.a.fill, z = r.b.fill, p = (f) => `${n(Math.abs(1 - f) * 100)}%`; return `전망의 중앙값을 넣으면 D램은 2027년에 ${p(x)}${(x < 1) === (z < 1) ? '' : ` ${x < 1 ? '부족하고' : '남고'}`}, 2028년에 ${p(z)} ${z < 1 ? '부족합니다' : '남습니다'}`; },
});
Object.assign(V, {
  // 휴대폰의 맨 위: 두 회사의 주가. 누르면 그 종목의 창이 열린다
  tick(box) { box.replaceChildren(...COS.map(([co, nm, c]) => { const r = one('stock_now', (x) => x.name === nm), e = E('button', {type: 'button', style: `--c:var(--${c})`, 'aria-haspopup': 'dialog'}, E('span', '', E('i', {'aria-hidden': 'true'}), nm, E('em', r.chg > 0 ? 'up' : r.chg < 0 ? 'dn' : '', `${s(r.chg)}%`)), b(won(r.price), E('i', {class: 'chev', 'aria-hidden': 'true'}))); e.addEventListener('click', () => show(`today-${co}`)); return e; }), E('p', '', T.pxat().replace('종가', '주가(종가)'))); },
  // 종목 하나의 주가, 목표주가, 이익 전망, PBR과 PER, 주주환원, 배당, 일정을 한 창에 모은다
  co1(box) {
    const co = box.dataset.k, nm = nameOf2(co), r = one('stock_now', (x) => x.name === nm), h = highOf(co), t = targets(co), d = divOf(co), y = fwdY(), pe = D('valuation').find((x) => x.co === co && x.period === String(y)), vb = one('valbase', (x) => x.id === co), pb = one('pbr_stat', (x) => x.co === co), mz = mixRows().find((x) => x.co === co), op = (p) => (one('cons', (x) => x.co === co && x.period === String(p)) || {}).op, buy = lastBuy(co), q = D('cons_view').find((x) => x.co === co && x.quarter);
    const e0 = early(co), ev = [...D('calendar')].filter((x) => x.date >= kstDay() && x.event.includes(nm) && !(e0 && /잠정실적/.test(x.event) && x.event.includes(`${e0.q[5]}분기`))).sort(by('date')).slice(0, 2), sayEv = (x) => { const e = x.event.replace(/^(삼성전자·SK하이닉스|삼성전자|SK하이닉스) /, ''); return `${md(x.date)}${x.certainty === '확정' ? '' : ' 무렵'} ${e}${q && /실적/.test(e) && e.includes(`${q.period[5]}분기`) ? (e0 ? `(${e0.nm} ${n(e0.op)}조 원)` : `(영업이익 전망 ${n(q.op)}조 원)`) : ''}`; }, k = [...starred(), ...voiced(3, 8)].filter((x) => aboutCo(x, `c:${co}`)).length;
    const li = (a, v, ...w) => E('div', '', E('dt', '', a), E('dd', '', b(v), w.filter(Boolean).map((x) => sm(x)))), bt = (x, c, f) => { const e = E('button', {type: 'button', class: `more ${c}`}, x); e.addEventListener('click', f); return e; }, low = (r.price / h[0] - 1) * 100;
    box.replaceChildren(E('p', 'hd1', b(won(r.price)), E('span', r.chg > 0 ? 'up' : r.chg < 0 ? 'dn' : '', `${s(r.chg)}%`), sm(`${md(r.asof)} 종가입니다. `, link(h[2] ? '종가로 가장 높았던 값' : '장중 최고가', h[2] ? '' : HIGH.url), `${h[2] ? '은' : '는'} ${md(h[1])}의 ${won(h[0])}이며, 지금 주가는 그${low < -.5 ? `보다 ${n(-low, 0)}% 낮습니다.` : '와 거의 같습니다.'}`)),
      E('dl', 'kv', li('증권사 목표주가', num(t.avg) ? `평균 ${won(t.avg)}` : '확인한 평균 없음', `${num(t.avg) ? `${md(t.at)} 집계입니다. ` : ''}${listSay(t)}`), li('영업이익 전망', `${y}년 ${n(op(y), 0)}조 원`, `증권사 전망의 평균입니다.${op(y - 1) ? ` ${y - 1}년은 ${n(op(y - 1), 0)}조 원` : ''}${op(y + 1) ? `, ${y + 1}년은 ${n(op(y + 1), 0)}조 원입니다.` : op(y - 1) ? '입니다.' : ''}`), li('PBR', `${n(pb.now, 2)}배`, `지금 순자산 기준이며 과거 평균은 ${n(pb.mean, 2)}배입니다.${pbTwo().ok ? ` 1년 뒤 순자산으로는 ${n(pbTwo()[co].f.now, 2)}배이고, 과거 평균은 ${n(pbTwo()[co].f.mean, 2)}배입니다.` : ''}`), pe ? li('PER', `${n(pe.per)}배`, `${y}년 예상 순이익 기준이며 과거 평균은 약 ${n(vb.per_avg, 0)}배입니다. 이익이 가장 많을 때 낮아지기 쉬워, 싸다는 근거로만 쓰기는 어렵습니다.`) : '', li('주주환원', `${d.year}년 계획 ${plan2(d)}`, `시가총액의 ${capPct(d)}입니다. 지금까지 ${[mz.buy && `자사주 ${jo2(mz.buy, mz.buy)}`, mz.div && `배당 ${jo2(mz.div, mz.div)}`].filter(Boolean).join(', ')}을 집행했거나 확정했습니다.`), li('예상 배당', `주당 ${won(d.dps)}(${n(d.dy)}%)`, `${d.year}년 전망입니다. 결산배당은 ${won(d.dps_last)}으로 예상되며, ${buy ? `${md(buy.date)}까지 산 주식에 지급됩니다.` : gone(co) ? '받을 사람은 이미 정해졌습니다.' : `기준일은 ${d.record}입니다.`}`), ev.length ? li('다음 일정', sayEv(ev[0]), ev[1] ? sayEv(ev[1]) : '') : ''),
      E('div', 'cx-end', bt(`관련 소식 ${k}건`, '', () => { pick.news = `c:${co}`; pick.nstar = 3; pick.ncut = 12; hop('news'); }), bt('주가 계산하기', 'go1', () => { S.co = co; hop('calc'); })), h[2] ? '' : E('p', 'note', '최고가는 한국거래소의 장중 가격입니다.'));
  },
  // 목표주가: 점 하나가 증권사 한 곳이다. 줄 위에는 지금 주가와 평균을, 줄 아래에는 최저와 최고를 적는다
  tgt(box) {
    ['tgth', 'tgtcap'].forEach(say); if (!COS.every(([co]) => goalOk(co) && targets(co).n)) { box.replaceChildren(E('p', 'note', COS.map(([co, nm]) => { const q = targets(co); return `${nm}: ${goalOk(co) ? `평균은 ${won(q.avg)}(${md(q.at)} 집계)입니다. ` : '확인한 평균이 없습니다. '}${listSay(q) || '최근 100일 안에 확인한 목표주가는 없습니다.'}`; }).join(' ')), toBtn('증권사별로 보기', 'earn-brokers')); return; }
    const wide = box.clientWidth >= 720, L = COS.filter(([co]) => wide || co === pick.house), hold = L.map(() => E('div', '')); box.replaceChildren(wide ? '' : chooser(box, 'tgt', '회사', [['sec', A], ['hyn', B]], 'house'), E('div', wide ? 'g2' : 'gap20', L.map(([co], i) => E('div', '', wide ? E('h3', 'cap', coName(co)) : '', hold[i]))));
    // 점이 겹치면 위로 쌓는다. 두 회사를 나란히 놓을 때는 높이를 맞춘다
    const G2 = L.map(([co, nm], i) => { const t = targets(co), p = one('stock_now', (r) => r.name === nm).price, lo = Math.min(t.lo, p, t.avg), hi = Math.max(t.hi, p, t.avg), at = {}, W = Math.max(250, hold[i].clientWidth), X = (v) => 9 + ((v - lo) / (hi - lo || 1)) * (W - 18), dots = [...t.list].sort((x, z) => x.target - z.target).map((r) => { const x = X(r.target); let k = 0; while ((at[k] ?? -99) > x - 12) k++; at[k] = x; return {r, x, k}; }); return {t, p, X, dots, top: Math.max(0, ...dots.map((q) => q.k))}; }), y = 50 + (Math.max(...G2.map((q) => q.top)) + 1) * 12;
    L.forEach(([co, nm, c], i) => {
      const {t, p, X, dots} = G2[i], f = frame(hold[i], y + 44, `${nm} 목표주가: 평균 ${won(t.avg)}, 최저 ${won(t.lo)}, 최고 ${won(t.hi)}. 지금 주가는 ${won(p)}입니다.`);
      f.g.append(G('line', {class: 'zl', x1: 0, x2: f.w, y1: y + 7, y2: y + 7}), G('line', {x1: X(p), x2: X(p), y1: 42, y2: y + 7, style: 'stroke:var(--sub);stroke-width:2;stroke-dasharray:4 4'}), G('line', {x1: X(t.avg), x2: X(t.avg), y1: 42, y2: y + 7, style: 'stroke:var(--ink);stroke-width:3'}));
      dots.forEach(({r, x, k}) => { const d = G('circle', {cx: x, cy: y - k * 12, r: 5.5, style: `fill:var(--${c});fill-opacity:.62;stroke:var(--${c});stroke-width:1.2`}); hover(d, () => [r.house, [['목표주가', won(r.target)], ['날짜', md(r.asof)]]]); f.g.append(d); });
      const P2 = [{x: X(p), a: '지금 주가', v: won(p)}, {x: X(t.avg), a: '평균', v: won(t.avg)}].map((q) => ({...q, w: Math.max(tw(q.a), tw(q.v)) + 4})); apart(P2[0], P2[1], 0, f.w); P2.forEach((q) => f.g.append(text(q.x + q.d, 14, q.a, 'middle'), text(q.x + q.d, 32, q.v, 'middle', 'k')));
      f.g.append(text(Math.max(0, X(t.lo) - 9), y + 28, `최저 ${man(t.lo)} 원`, 'start'), text(Math.min(f.w, X(t.hi) + 9), y + 28, `최고 ${man(t.hi)} 원`, 'end'));
      const who = (v) => { const g = t.list.filter((r) => r.target === v).sort((x, z) => (x.asof < z.asof ? 1 : -1)); return sm(link(g[0].house, g[0].url), `${g.length > 1 ? ` 외 ${g.length - 1}곳` : ''}, ${md(g[0].asof)}`); };
      hold[i].append(table([['', ''], ['', 'r']], [[['최고', who(t.hi)], b(won(t.hi))], [['최저', who(t.lo)], b(won(t.lo))], ...(t.m ? [[[monAvg(), sm(`${t.mn}곳`)], b(won(hun(t.m)))]] : [])], {cls: 'tg3', w: [66, 34]}));
    });
    box.append(toBtn('증권사별로 보기', 'earn-brokers'));
  },
  // 증권사별 목표주가와 이익 전망. 처음에는 목표주가가 높은 순서로 놓는다
  brokers(box) {
    const L0 = D('brokers'), st = D('broker_stat'), nq = (st.find((x) => x.period.includes('Q')) || {}).period, g = new Map(); L0.forEach((r) => { const o = g.get(r.house) || {house: r.house}; o[r.co] = r; g.set(r.house, o); });
    const slim = box.clientWidth < 700, cs = slim ? [pick.house] : ['sec', 'hyn'], K = pick.bsort || 'target', f = (v) => n(v, v % 1 ? 1 : 0), tm = (v) => n(v / 1e4, v % 1e4 ? 1 : 0), was1 = (r, k) => (r[`${k}_prev`] ? sm(`직전 ${k === 'target' ? tm(r[`${k}_prev`]) : f(r[`${k}_prev`])}`) : ''), val = (o, co) => (o[co] && o[co][K]) || 0, cons = (co, p) => (D('cons_view').find((x) => x.co === co && x.period === p) || {}).op;
    const cell = (r) => (r ? [...(slim ? [] : [E('span', 'sub nw', md(r.asof))]), r.target ? [link(tm(r.target), r.url), was1(r, 'target')] : '–', r.y2027 ? [r.op_url || !r.target ? link(f(r.y2027), r.op_url || r.url) : f(r.y2027), was1(r, 'y2027')] : '–', r.y2028 ? f(r.y2028) : '–', r.qp === nq && r.q ? [f(r.q), was1(r, 'q')] : '–'] : Array(slim ? 4 : 5).fill('–'));
    const lim = (co, w) => { const at = (p) => { const r = st.find((x) => x.co === co && x.period === p); return r && r.n ? r[w] : null; }; return [at('target') ? tm(at('target')) : '–', ...['2027', '2028', nq].map((p) => (num(at(p)) ? f(at(p)) : '–'))]; }, H = [[['목표주가', sm('만 원')], R], [['2027년', sm('조 원')], R], [['2028년', sm('조 원')], R], [[per(nq || '2026Q4').slice(6), sm('조 원')], R]];
    const L = [...g.values()].filter((o) => cs.some((c) => o[c])).sort((x, y) => val(y, cs[0]) - val(x, cs[0]) || val(y, cs[cs.length - 1]) - val(x, cs[cs.length - 1])), head = [['평균', (co) => { const t = targets(co); return [n(t.avg / 1e4, t.avg >= 1e6 ? 1 : 0), ...['2027', '2028', nq].map((p) => (num(cons(co, p)) ? n(cons(co, p), p.length > 4 ? 1 : 0) : '–'))]; }], ['최고', (co) => lim(co, 'hi')], ['최저', (co) => lim(co, 'lo')], [monOld() ? '한 달 평균' : '최근 한 달 평균', (co) => { const t = targets(co); return [t.m ? tm(hun(t.m)) : '–', '', '', '']; }]];
    const t = table([['증권사'], ...cs.flatMap(() => (slim ? H : [['날짜', R], ...H]))], [...head.map(([k, v]) => ({c: 'sum', k: [k, ...cs.flatMap((c) => [...(slim ? [] : ['']), ...v(c)])]})), ...L.map((o) => [[b(o.house), slim ? sm(md(o[pick.house].asof)) : ''], ...cs.flatMap((c) => cell(o[c]))])], {tight: true}); t.classList.add('stk1');
    if (!slim) $('thead', t).prepend(E('tr', '', E('th', {style: 'border:0'}, ''), ...COS.map(([co]) => E('th', {colspan: 5, class: `gh ${co}`}, E('span', '', coName(co))))));
    const sg = E('div', {class: 'seg', role: 'group', 'aria-label': '순서'}); pick.bsort = K; seg(sg, [['target', '목표주가순'], ['y2027', '2027년 이익순'], ['y2028', '2028년 이익순']], 'bsort', () => again(box, 'brokers')());
    box.replaceChildren(slim ? chooser(box, 'brokers', '회사', [['sec', A], ['hyn', B]], 'house') : '', E('div', 'gap10', sg), t, short(box, $$('tbody>tr', t), 16, '곳'));
  },
  divs(box) {
    const g = COS.map(([co]) => ({co, r: divOf(co), buy: lastBuy(co)})), y = g[0].r.year;
    box.replaceChildren(table([['', ''], [coName('sec'), 'r'], [coName('hyn'), 'r']], [['지금 사면 받는 결산배당', ...g.map((x) => (gone(x.co) ? ['마감', sm(`주당 ${won(x.r.dps_last)}`)] : [`${n(x.r.last_dy)}%`, sm(`주당 ${won(x.r.dps_last)}`)]))], ['받을 수 있는 주식', ...g.map((x) => (x.buy ? [E('span', 'mid1', `${md(x.buy.date)}까지`), sm('산 주식')] : gone(x.co) ? [E('span', 'mid1', '정해졌습니다')] : [E('span', 'mid1', String(x.r.record).replace(/\(예상\)$/, '')), sm(`기준일${/예상/.test(x.r.record) ? '(예상)' : ''}`)]))], [[`${y}년 배당 합계`, sm('분기배당 포함')], ...g.map((x) => [`${n(x.r.dy)}%`, sm(`주당 ${won(x.r.dps)}`)])]], {cls: 'vt tdv', w: [30, 33, 37]}), toBtn('배당금과 배당 받는 날', 'payout-now'));
  },
  // 앞으로도 과거 평균 ROE를 지키려면 필요한 순이익
  roecmp(box) {
    const L = COS.map(([co]) => ({r: window.MMval.now(co, 'avg'), a: one('roe_avg', (x) => x.co === co)})), {from} = L[0].r, to = L[0].a.to, gr = L.map((x) => n(x.r.book / x.a.eq));
    box.replaceChildren(table([['', ''], [coName('sec'), 'r'], [coName('hyn'), 'r']], [[['과거 평균 ROE', sm(`${L[0].a.from}~${to}년`)], ...L.map((x) => `${n(x.a.mean)}%`)], [['예상 자기자본', sm(`${from - 1}년 말`)], ...L.map((x, i) => [`${n(x.r.book, 0)}조 원`, sm(`${to}년 말의 ${gr[i]}배`)])], [['필요한 순이익', sm('과거 평균 ROE를 지킬 때')], ...L.map((x) => `${n((x.r.book * x.a.mean) / 100, 0)}조 원`)]], {cls: 'vt', w: [36, 32, 32]}));
  },
  // 같은 기간에 메모리 업황이 어떻게 달라졌는지: 고점 신호가 켜진 순서
  sigwhen(box) { const v = sinceBase(), k = one('mkt'); if (!v.length) { box.replaceChildren(E('h3', 'big3', `${+k.base.slice(5)}월 말 이후 주가를 빼면 새로 켜진 업황 고점 신호가 없습니다`)); return; } box.replaceChildren(E('h3', 'big3', `주가를 빼고도 업황 고점 신호가 ${v.length}개 켜졌습니다`), E('p', 'unit', '켜진 순서입니다. 메모리 업황이 고점 부근일 때 나타나는 모습을 정해 둔 신호이며, 작은 글씨는 지금 값입니다.'), E('ul', 'swhen', v.map((r) => E('li', '', E('span', '', String(r.since).length > 7 ? md(r.since) : `${+String(r.since).slice(5, 7)}월`), E('div', '', b(r.name), sm(sigVal(r))))))); },
  flowsum(box) { const k = one('mkt'); box.replaceChildren(E('h3', 'big3', `외국인은 ${+k.base.slice(5)}월 말 이후 코스피에서 ${n(Math.abs(k.flow), 0)}조 원을 ${k.flow < 0 ? '순매도했습니다' : '순매수했습니다'}`)); },
  mkth(box) { const k = one('mkt'); box.replaceChildren(E('h3', 'big3', box.dataset.k === 'mkt' ? `${+k.base.slice(5)}월 말 이후 두 회사를 뺀 코스피 시가총액${k.ex < 0 ? '도' : '은'} ${n(Math.abs(k.ex), 0)}% ${k.ex < 0 ? '줄었습니다' : '늘었습니다'}` : `미국 10년 금리는 ${ym(k.us_top_month)}에 평균 ${n(k.us_top, 2)}%까지 올랐습니다`)); },
});
// 창에서 다른 화면으로 건너간다. 뒤로 가면 창이 아니라 창을 열기 전의 화면으로 돌아온다
const hop = (id) => { popping = true; sh.close(); since = Date.now(); open(id); };
// ---------- HBM과 점유율: 시장이 커지는 영향과 점유율이 바뀌는 영향을 나누어 보여 준다 ----------
const TIMES = {두: 2, 세: 3, 네: 4, 다섯: 5, 여섯: 6}, NM3 = [['sec', A], ['hyn', B], ['mu', '마이크론']], LAND = {mu: '미국', kiox: '일본', cxmt: '중국', ymtc: '중국'};
const times = (v) => { const k = Math.round(v), w = Object.keys(TIMES).find((x) => TIMES[x] === k); return w && Math.abs(v - k) < .25 ? `약 ${w} 배` : `약 ${n(v)}배`; }, pp = (v) => `${n(Math.abs(v), 0)}%포인트`;
// 짧은 제목 뒤에 설명을 한두 문장씩 적는다. 내용이 없는 줄은 뺀다
const why = (...L) => L.filter((x) => x && x[1]).map(([h, ...k]) => E('p', '', b(h), ...k));
// HBM 시장 규모(회사 발표)에 업체별 매출 점유율(조사업체 전망)을 곱한다. 문장에서 숫자를 읽지 못하면 null을 돌려주고, 화면은 다른 문장과 그림을 쓴다
const hbmrev = () => {
  const a = one('hbmfacts', (r) => r.id === '1'), c = one('hbmfacts', (r) => r.id === '7'); if (!a || !c) return null;
  const m = /(\d{4})년 약 ([\d,.]+)억 달러/.exec(a.value), k = /(\d{4})년의 약 (\S+?) ?배/.exec(a.note || ''), x = k && (TIMES[k[2]] || +k[2]); if (!m || !x || +k[1] !== +m[1] - 1) return null;
  const y1 = +m[1], y0 = y1 - 1, sen = String(c.note || '').replace(/다\. ?/g, '다\n').split('\n'), read = (t) => Object.fromEntries(NM3.map(([q, nm]) => { const r = new RegExp(`${nm}[은는]? (\\d+(?:\\.\\d+)?)%`).exec(t); return [q, r ? +r[1] : null]; })), all3 = (v) => NM3.reduce((t, [q]) => t + v[q], 0);
  const z = read(`${c.value}, ${sen.find((t) => !t.includes(`${y0}년`) && /마이크론/.test(t)) || ''}`), p = read(sen.find((t) => t.startsWith(`${y0}년`)) || ''), ok = (v) => NM3.every(([q]) => v[q] > 0) && all3(v) <= 101; if (!c.value.startsWith(`${y1}년`) || !ok(z) || !ok(p)) return null;
  const T1 = +m[2].replace(/,/g, ''), T0 = T1 / x, fx = one('usdkrw').fx, mk = (T, v) => ({usd: T, all: T * fx / 1e4, sh: v, ...Object.fromEntries(NM3.map(([q]) => [q, T * v[q] / 100 * fx / 1e4]))}), A0 = mk(T0, p), A1 = mk(T1, z);
  return {y0, y1, x, fx, a: A0, z: A1, up: Object.fromEntries(NM3.map(([q]) => [q, A1[q] / A0[q]])), src: [a, c], etc: 100 - all3(z)};
};
// 100일이 지난 증권사 전망은 쓰지 않는다(다른 화면과 같은 기준)
const fresh = (d) => Date.parse(asof()) - Date.parse(d) <= 100 * 864e5;
const hbmfc = () => D('sharefc').filter((r) => r.product === 'hbm' && r.sec).sort(by('period')), hbmh0 = T.hbmh, hbmcap0 = T.hbmcap;
// 이익에서 HBM이 차지하는 비중은 보도된 문장에서 읽는다
const hbmpart = () => {
  const r = one('durable', (x) => x.id === '04'); if (!r) return null; const a = /(\d{4})년 영업이익의 약? ?(\d+)%/.exec(r.sec), c = /약 (\d+)%는[^.]*범용 D램/.exec(r.sec), z = /(\d{4})년 영업이익 가운데 [\d.,]+조 원\(약 (\d+)%\)/.exec(r.hyn);
  return a ? {year: a[1], sec: +a[2], hyn: z && a[1] === z[1] ? +z[2] : null, conv: c ? +c[1] : null, r} : null;   // SK하이닉스의 추산이 없으면 hyn은 비고 화면은 삼성전자만 보여 준다
};
// 100%를 나눈 가로 막대. L: [이름, 값, 색, 안에 적을 말]
const b100 = (t, L) => E('div', {class: 'b100', role: 'img', 'aria-label': `${t}: ${L.map((x) => `${x[0]} ${n(x[1], 0)}%`).join(', ')}`}, E('b', '', t), E('div', '', L.filter((x) => x[1] > 0).map(([, v, c, w]) => E('span', {class: c, style: `flex:${v} 1 0`}, w ? E('i', '', w) : ''))));
// D램 점유율이 x%포인트 바뀔 때 한 회사의 2027년 영업이익이 달라지는 금액(점유율만큼 출하가 바뀐다고 본다)
const swing = (co, x) => { const g = (k) => one('share_now', (r) => r.key === `dram-${k}`).value; return window.PAGE.move(-x * (g('sec') + g('hyn') + g('mu')) / g(co), 0)[co].share; };
const MKT = {q: '2026Q3', x: 4.7, src: ['아주경제, 12월 18일', 'https://www.ajunews.com/view/20261218150443163']};
// 점유율 x%포인트를 한 회사가 다른 회사에서 가져오거나, 메모리 3사가 지금 점유율에 비례해 다른 업체에 내준다
const shift = (to, x, p) => { const g = (k) => one('share_now', (r) => r.key === `dram-${k}`).value, all = g('sec') + g('hyn') + g('mu'), z = to === 'etc' ? window.PAGE.move(x, p) : null; return Object.fromEntries(COS.map(([k]) => [k, z ? z[k] : window.PAGE.move((k === to ? -x : x) * all / g(k), p)[k]])); };
let mvok = false;
const mvset = () => { const d = duel(); pick.mvd = d.w; $('#mshare').value = Math.min(10, Math.round(d.x)); $('#mprice').value = 0; $$('#mv0 input').forEach(range); };
const mv0 = () => {
  if (mvok) return; mvok = true; mvset(); const sg = E('div', {class: 'seg', role: 'group', 'aria-label': '점유율을 가져가는 쪽'}), draw2 = () => { draw('move'); say('move'); }, put1 = () => seg(sg, [['sec', A], ['hyn', B], ['etc', '다른 업체']], 'mvd', draw2), un1 = E('button', {type: 'button', class: 'un'}, '처음 값으로');
  un1.addEventListener('click', () => { mvset(); put1(); draw2(); }); put1(); $('#mv0').before(E('div', 'mvw', E('div', 'mvh', b('D램 점유율을 누가 가져가나요?'), un1), sg));
};
const duel = () => { const g = (k) => one('share_now', (r) => r.key === `dram-${k}`), [a, c] = [g('sec'), g('hyn')], lose = (num(a.chg) ? a.chg : 0) < (num(c.chg) ? c.chg : 0) ? a : c, x = num(lose.chg) && lose.chg <= -1 ? -lose.chg : 3, l = lose === a ? 'sec' : 'hyn', w = l === 'sec' ? 'hyn' : 'sec'; return {x, l, w, real: num(lose.chg) && lose.chg <= -1, row: lose}; };
Object.assign(T, {
  hbmh: () => {
    const r = hbmrev(); if (!r) return hbmh0(); const top = (v) => NM3.reduce((p, q) => (v.sh[q[0]] > v.sh[p[0]] ? q : p))[0], ch = top(r.a) !== top(r.z), g = [r.up.sec, r.up.hyn], lo = Math.min(...g), hi = Math.max(...g);
    const end = lo >= 1.1 ? '두 회사 모두 더 많이 팔 전망입니다' : hi <= .9 ? '두 회사 모두 덜 팔 전망입니다' : hi >= 1.1 && lo <= .9 ? `${r.up.sec > r.up.hyn ? A : B}만 더 많이 팔 전망입니다` : '두 회사의 판매는 크게 바뀌지 않을 전망입니다';
    return ch ? `${r.y1}년 HBM 1위가 바뀌${hi <= .9 ? '고' : '어도'}, ${end}` : `${r.y1}년 HBM 시장에서, ${end}`;
  },
  hbmlead: () => {
    const r = hbmrev(); if (!r) return ''; const top = (v) => NM3.reduce((p, q) => (v.sh[q[0]] > v.sh[p[0]] ? q : p)), p = top(r.a), z = top(r.z), d = (q) => r.z.sh[q] - r.a.sh[q], dn = NM3.slice(0, 2).filter(([q]) => d(q) <= -1 && r.up[q] >= 1.1).sort((x, y) => d(x[0]) - d(y[0]))[0], mk = `HBM 시장은 ${r.y0}년의 ${times(r.x)}가 될 전망입니다.`, both = r.x >= 1.1 && r.up.sec >= 1.1 && r.up.hyn >= 1.1;
    if (p !== z) return both ? `1위는 ${p[1]}에서 ${josa(z[1], '으로', '로')} 바뀔 전망이지만, HBM 시장이 ${times(r.x)}로 커져 둘 다 매출이 늘어납니다.` : `1위는 ${p[1]}에서 ${josa(z[1], '으로', '로')} 바뀔 전망입니다. ${mk}`;
    return dn ? `HBM 시장이 ${times(r.x)}로 커지기 때문입니다. ${josa(dn[1], '은', '는')} 점유율이 ${n(r.a.sh[dn[0]], 0)}%에서 ${n(r.z.sh[dn[0]], 0)}%로 내려가도 매출이 늘어납니다.` : mk;
  },
  hbmcap: () => { const r = hbmrev(); if (!r) return hbmcap0(); const [a, c] = r.src; return [`칩 한 장이 HBM 매출 ${chipJo(r)}조 원입니다. `, link(`${a.source} 발표`, a.url), `로는 ${r.y1}년 시장이 약 ${n(r.z.usd, 0)}억 달러로, ${r.y0}년의 ${times(r.x)}입니다. 여기에 `, link(`${c.source} 전망`, c.url), `의 매출 점유율을 곱하고, 1달러를 ${n(r.fx, 0)}원으로 바꾸어 계산했습니다.`]; },
  hbmparth: () => { const p = hbmpart(); if (!p) return '이익에서 HBM이 차지하는 비중입니다'; const m = 100 - Math.max(p.sec, p.hyn), k = Math.floor(m / 10) * 10; return !num(p.hyn) ? `${A} 이익의 ${k}% 이상은 HBM이 아닌 곳에서 나옵니다` : k >= 60 ? `두 회사 이익의 ${k}% 이상은 HBM이 아닌 곳에서 나옵니다` : `두 회사 이익에서 HBM은 ${range2(Math.min(p.sec, p.hyn), Math.max(p.sec, p.hyn), '%')}를 차지합니다`; },
  hbmpartcap: () => { const p = hbmpart(); return p ? `${p.year}년 영업이익에서 차지하는 비중(%), 증권사 추정` : ''; },
  hbmpartsay: () => {
    const p = hbmpart(); if (!p) return ''; const nt = p.r.hyn && !num(p.hyn) ? [B, p.r.hyn] : null;
    return why(Math.max(p.sec, p.hyn) < 30 ? ['지금', '가격이 같은 폭으로 움직이면, HBM보다 범용 D램 쪽이 이익을 더 크게 바꿉니다.'] : null, nt);
  },
  hbmpartsrc: () => {
    const p = hbmpart(); if (!p) return '';
    return ['증권사의 추정을 보도한 ', link(p.r.source, p.r.url), `(${md(p.r.asof)})의 값입니다. 위 그림의 매출과 이 비중은 추정한 곳이 달라, 둘을 나누어 이익률을 구할 수 없습니다.`];
  },
  hbmwho: () => { const [a, c] = buyers(), k = Math.floor((a.y2027 + c.y2027) / 10) * 10; return `HBM의 ${k}% 이상을 ${josa(a.name, '과', '와')} ${josa(c.name, '이', '가')} 삽니다`; },
  hbmwhocap: () => `전체 HBM 수요(용량)에서 차지하는 비중(%), ${one('hbmdemand').source}`,
  hbmwhosay: () => {
    const [a, c] = buyers(), x = buyup(), g = hbmpx(), up = c.y2027 > c.y2026 + 3, s1 = one('hbmdemand').source;
    return why(x > 1.02 ? ['양과 가격', `${s1}의 전망대로라면 2027년 HBM 수요는 용량으로 ${n(SELL.grow.v, 0)}% 늘어, 비중이 낮아지는 ${a.name}도 약 ${n((x - 1) * 100, 0)}% 더 삽니다.${g ? ` 매출이 그보다 많이 느는 것은 가격도 ${n((g - 1) * 100, 0)}% 오를 전망이기 때문입니다(트렌드포스).` : ''}`] : null, sellok() ? ['파는 회사', `2026년 엔비디아에는 ${josa(B, '이', '가')} 더 많이 파는 것으로 추정됩니다. 구글에는 ${josa(A, '이', '가')} 더 많이 판다는 추정이 있${up ? `어, 구글의 비중이 커지면 점유율은 ${A}에 유리합니다.` : '습니다.'}`] : null, ['주의할 점', `빅테크가 AI 투자를 줄이${g ? '거나 HBM 가격이 예상만큼 오르지 않으' : ''}면, HBM 매출도 전망보다 줄어들 수 있습니다.`]);
  },
  hbmbuynote: () => {
    const v = one('hbmdemand'), [a, c] = buyers(), r = hbmrev(), g = hbmpx(), k = 1 + SELL.grow.v / 100, rest = [...D('hbmdemand')].filter((q) => q !== a && q !== c).sort((x, y) => (x.name === '그 외' ? 1 : y.name === '그 외' ? -1 : y.y2027 - x.y2027)), p = one('hbmfacts', (q) => q.id === '2');
    return [`2027년의 나머지는 ${rest.map((q) => `${q.name} ${n(q.y2027, 0)}%`).join(', ')}입니다. 출처: `, link(`${v.outlet || v.source}, ${md(v.asof)}`, v.url), ...(g ? [', 가격은 ', link(`${p.source}, ${md(p.asof)}`, p.url)] : []), '.', buyup() && r && g ? ` 용량과 가격의 증가율을 곱하면 약 ${n(k * g)}배인데, 조사한 곳이 달라 위 그림에 쓴 시장의 증가 폭(${times(r.x)})과 딱 맞지는 않습니다.` : ''];
  },
  hbmsell: () => {
    const v = [...D('hbmsup')].sort(by('order')), z = v[0], ok = sellok(); if (!z) return '';
    return [`엔비디아 값은 ${z.source}${z.asof === '2026-11-16' ? '이 앞서 내놓은' : '의'} 추정입니다(`, link(`${z.outlet || '기사'}, ${md(z.asof)}`, z.url), ').', ...(ok ? [' 10월에는 SK하이닉스의 비중이 약 70%라는 업계 추정이 보도되었습니다(', link(...SELL.more[0]), '). 구글 값은 삼성증권의 추정이며(', link(...SELL.more[0]), '), 두 회사가 비슷하다는 업계 추정도 있습니다(', link(...SELL.more[1]), '). 트렌드포스는 구글의 수요가 늘면 SK하이닉스의 출하량도 늘어난다고 봅니다(', link(...SELL.more[2]), '). 구글 값에서 두 회사를 뺀 나머지는 보도에 없습니다.'] : [])];
  },
  hbmfc: () => { const f = hbmfc(), z = last(f), r = hbmrev(); if (!z || !r) return ''; const p = r.src[1], w = (o) => NM3.reduce((x, y) => (o[y[0]] > o[x[0]] ? y : x))[1], a = w(z), c = w(r.z.sh), q = /HBM4의 가격은 SK하이닉스가 경쟁사보다 낮다/.test(p.note || ''); return `${a === c ? `두 조사업체 모두 ${r.y1}년 1위를 ${josa(a, '으로', '로')} 봅니다.` : `조사업체마다 ${r.y1}년 1위를 다르게 봅니다.`} 매출과 출하량은 재는 기준이 달라 숫자가 다릅니다.${z.hyn > r.z.sh.hyn + 2 && q ? ` ${josa(B, '은', '는')} 출하량 점유율보다 매출 점유율이 낮습니다. 트렌드포스는 ${josa(B, '이', '가')} 엔비디아에 파는 HBM4의 가격이 경쟁사보다 조금 낮다고 봅니다.` : ''}${r.etc >= 3 ? ` ${p.source}의 ${r.y1}년 값은 세 회사를 더해 ${n(100 - r.etc, 0)}%이며, 나머지가 어느 회사인지는 보도에 없습니다.` : ''}`; },
});
const HBMBROK = {y: 2027, v: [['골드만삭스', null, null, [['시장 규모(11월 23일)', 'https://www.hankyung.com/article/2026112350571'], ['점유율(12월 14일)', 'https://www.sedaily.com/article/20126548']], [860, 640], '2026-11-23'], ['하나증권', 91, 91, [['뉴스핌, 11월 12일', 'https://www.newspim.com/news/view/20261112001134']], null, '2026-11-12']]};
// 누가 어디에 더 많이 파는지(2026년 추정). 날짜를 밝히고 2026년과 2027년을 비교하는 동안에만 쓴다
const SELL = {y: 2027, google: [['sec', A, 59], ['hyn', B, 34]], more: [['뉴스핌, 10월 27일', 'https://www.newspim.com/news/view/20261027000694'], ['조선비즈, 10월 30일', 'https://biz.chosun.com/it-science/ict/2026/10/30/JXNTSV72ZVHNZNP3EKP7OJ4YNE/'], ['지디넷코리아, 12월 25일', 'https://zdnet.co.kr/view/?no=20261225180934']], grow: {asof: '2026-12-24', v: 76.7}};
const sellok = () => { const r = hbmrev(), v = [...D('hbmsup')].sort((x, y) => y.v - x.v)[0], [a, c] = buyers(); return !!(r && r.y1 === SELL.y && v && v.co === 'hyn' && a.name === '엔비디아' && c.name === '구글'); };
// HBM 평균 가격이 다음 해에 몇 배가 되는지(트렌드포스 보도 값에서 읽는다)
const chipJo = (r) => [5, 10, 20, 50, 100].find((q) => Math.max(...NM3.flatMap(([k]) => [r.a[k], r.z[k]])) / q <= 24) || 200;
const hbmpx = () => { const r = one('hbmfacts', (x) => x.id === '2'), h = hbmrev(), m = r && /([\d.]+)달러에서 ([\d.]+)달러로/.exec(r.value); return m && h && String(r.note || '').startsWith(`${h.y1}년 전망`) && +m[2] > +m[1] ? +m[2] / +m[1] : null; };
const buyup = () => { const v = one('hbmdemand'), [a] = buyers(); return v && SELL.grow.asof === v.asof && a.y2027 < a.y2026 ? a.y2027 * (1 + SELL.grow.v / 100) / a.y2026 : null; };
// 앞으로 확인할 일: 점유율 변수 가운데 HBM에 관한 것
const hbmwatch = () => [...D('sharewatch')].sort(by('order')).find((r) => /^HBM/.test(r.item));
const buyers = () => [...D('hbmdemand')].filter((r) => r.name !== '그 외').sort((x, y) => y.y2027 - x.y2027).slice(0, 2);
Object.assign(V, {
  // 칩 한 장이 5조 원이다. 회사마다 올해와 다음 해의 HBM 매출만큼 칩을 쌓는다
  hbmgrow(box) {
    const r = hbmrev(); if (!r) { V.hbmstack(box); return; }
    const f = frame(box, box.clientWidth >= 440 ? 296 : 274, `HBM 매출 ${NM3.map(([q, nm]) => `${nm} ${r.y0}년 ${n(r.a[q], 0)}조 원, ${r.y1}년 ${n(r.z[q], 0)}조 원`).join('. ')}`), mx = Math.max(...NM3.flatMap(([q]) => [r.a[q], r.z[q]])), u = chipJo(r), dx = 9, dy = 7, base = f.h - 82, W = f.w / 3, w = Math.min(52, (W - 2 * dx - 12) / 2), H = (base - 32) / (mx / u), tag = (x) => `${n(x, 0)}조${W >= 118 ? ' 원' : ''}`;
    NM3.forEach(([q, nm], i) => { const x0 = W * i + (W - 2 * w - 2 * dx - 4) / 2; [r.a, r.z].forEach((v, j) => {
      const x = x0 + j * (w + dx + 4), k = v[q] / u, top = base - k * H, c = `hb${i + 1}${j ? '' : ' old'}`; for (let g = 0; g < k; g++) { const h = Math.min(1, k - g) * H; f.g.append(G('rect', {x, y: base - g * H - h, width: w, height: Math.max(1, h - 1.4), class: `sd ${c}`})); }
      f.g.append(G('path', {d: `M${x + w} ${top}l${dx} ${-dy}v${k * H}l${-dx} ${dy}z`, class: `ss ${c}`}), G('path', {d: `M${x} ${top}l${dx} ${-dy}h${w}l${-dx} ${dy}z`, class: `st ${c}`}), text(Math.min(x + (w + dx) / 2, f.w - (tw(tag(v[q])) * (j ? 22 : 13)) / 26), top - dy - 8, tag(v[q]), 'middle', j ? 'big' : 'hl'), text(x + w / 2, base + 17, `${String(j ? r.y1 : r.y0).slice(2)}년`, 'middle', 'yr')); });
      const cx = W * (i + .5); f.g.append(text(cx, base + 40, nm, 'middle', 'k'), text(cx, base + 58, `${W >= 104 ? 'HBM ' : ''}매출 ${n(r.up[q])}배`, 'middle', `hx hb${i + 1}`), text(cx, base + 75, `${W < 104 ? '몫' : '점유율'} ${n(r.a.sh[q], 0)}→${n(r.z.sh[q], 0)}%`, 'middle')); });
  },
  hbmpart(box) { const p = hbmpart(); if (!p) { box.replaceChildren(); return; } box.replaceChildren(...[[A, p.sec, 'bxa', p.conv], [B, p.hyn, 'bxb', null]].filter((x) => num(x[1])).map(([nm, v, c, k]) => b100(nm, [['HBM', v, c, ''], ...(k ? [['범용 D램', k, 'bx2', `범용 D램 ${n(k, 0)}`], ['낸드 등', 100 - v - k, 'bx3', `낸드 등 ${n(100 - v - k, 0)}`]] : [['범용 D램과 낸드 등', 100 - v, 'bx6', `범용 D램, 낸드 등 ${n(100 - v, 0)}`]])]))); $$('.b100>b', box).forEach((e, i) => e.append(sm(`HBM ${n([p.sec, p.hyn][i], 0)}%`))); },
  // 질문 상자 안에 웨이퍼 증가율 두 개를 막대로 넣는다
  hbmask(box) {
    const d = one('debates', (x) => x.id === box.dataset.q), r = one('wafer'), c = one('capacity'), h = one('hbmshare'), e = one('hbm_chg'); box.hidden = !d; box.classList.remove('aqon'); if (!d) return;
    const [f, z] = first(d.bear), more = e && e.fall < -5 && e.year === 2027 ? `같은 웨이퍼로 버는 돈은 범용 D램이 더 많아서, 범용 D램 가격이 ${n(-e.fall, 0)}% 내려야 HBM과 같아집니다. ` : '';
    askCard(box, asking(d.topic), '', [['막아 준다고 보는 근거', d.bull, 'up'], ['막지 못한다고 보는 근거', `${f} ${more}${z}`.trim(), 'dn']], d.next);
    if (!r || !num(r.rest) || !(r.total > 0) || r.rest >= r.total) return; const w = (t, v) => ({name: t, w: Math.max(0, v) / r.total * 100, c: C.g[1], val: `${s(v)}%`}), few = r.rest <= r.total * .4;
    box.classList.add('aqon'); $('.two', box).before(E('div', 'aqp', E('p', '', few ? '공급이 느는 속도는 늦추지만, 가격 하락을 막는다고 장담할 수는 없습니다.' : '공급을 줄이는 효과가 크지 않아, 가격 하락을 막기는 어렵습니다.'), E('p', 'aqn', `HBM에 웨이퍼를 더 쓰느라, 두 회사가 범용 D램에 쓰는 웨이퍼는 2027년 한 해 동안 ${r.rest >= 0 ? `${n(r.rest)}%${few ? '만' : ''} 늘어나는` : `${n(-r.rest)}% 줄어드는`} 것으로 계산됩니다.`), bars([w('D램 전체 웨이퍼', r.total), w('범용 D램 웨이퍼', r.rest)], {bl: '118px', br: '58px'}), E('p', 'note', '웨이퍼 한 장에서 나오는 용량도 늘어나므로, 공급량은 이보다 많이 늘어납니다.', ...(c && h ? [` ${c.source}의 전망으로 계산했습니다(`, link(`생산능력 ${md(c.asof)}`, c.url), ', ', link(`HBM 비중 ${md(h.asof)}`, h.url), ').'] : []))));
  },
  hbmnext(box) {
    const r = hbmwatch(), e = [...D('calendar')].filter((x) => /SK하이닉스.*확정실적/.test(x.event) && x.date >= kstDay()).sort(by('date'))[0]; box.hidden = !r; if (!r) return;
    box.replaceChildren(E('header', '', E('h2', '', `다음에 확인할 것은 ${r.item}입니다`)), E('div', 'd wsy', E('p', '', r.detail), e ? E('p', '', b('확인할 때'), `${md(e.date)}${e.certainty === '확정' ? '' : ' 무렵'}에 ${/삼성전자/.test(e.event) ? '두 회사의' : `${B}의`} 분기 확정실적이 나옵니다. 이때 새 일정이 나올 수 있습니다.`) : ''), E('p', 'src sm', '출처: ', link(`${r.source}, ${md(r.asof)}`, r.url), '.'));
  },
  hbmbuy(box) { const [a, c] = buyers(); box.replaceChildren(...[['2026년', 'y2026'], ['2027년 전망', 'y2027']].map(([t, k]) => b100(t, [[a.name, a[k], 'bx4', `${a.name} ${n(a[k], 0)}`], [c.name, c[k], 'bx5', `${c.name} ${n(c[k], 0)}`], ['그 외', 100 - a[k] - c[k], 'bx3', `그 외 ${n(100 - a[k] - c[k], 0)}`]]))); },
  hbmfc(box) {
    const f = hbmfc(), r = hbmrev(), [x, z] = [f[f.length - 2], last(f)], go1 = (p, q) => E('span', 'nw', `${n(p, 0)}→${n(q, 0)}%`), d2 = one('durable', (q) => q.id === '02');
    box.replaceChildren(table([[`${r ? r.y0 : ''}→${r ? r.y1 : ''}년`], ...(r ? [[['매출', sm(r.src[1].source)], 'r']] : []), ...(x && z ? [[['출하량', sm(z.source)], 'r']] : [])], NM3.map(([q, nm]) => [b(nm), ...(r ? [go1(r.a.sh[q], r.z.sh[q])] : []), ...(x && z ? [go1(x[q], z[q])] : [])]), {cls: 'vt', w: [30, 35, 35]}),
      ...(r || z ? [E('p', 'src sm', '출처: ', ...(r ? [link(`${r.src[1].source}(${md(r.src[1].asof)})`, r.src[1].url)] : []), r && z ? ', ' : '', z ? link(`${z.source}(${md(z.asof)})`, z.url) : '', '.')] : []),
      ...(r && r.y1 === HBMBROK.y ? [E('h3', 'cap gap28', `${r.y1}년 HBM 매출 전망(조 원)`), table([['전망한 곳'], [A, 'r'], [B, 'r']], [[b('이 사이트의 계산'), n(r.z.sec, 0), n(r.z.hyn, 0)], ...HBMBROK.v.filter((q) => fresh(q[5])).map(([t, x1, x2, L, u]) => [[b(t), sm(L.flatMap(([w, k], i) => [i ? '와 ' : '', link(w, k)]), u ? '로 계산' : '')], n(u ? u[0] * r.fx / 1e4 : x1, 0), n(u ? u[1] * r.fx / 1e4 : x2, 0)])], {cls: 'vt', w: [46, 27, 27]}), fresh('2026-11-12') ? E('p', 'note', `${r.y0}년 매출을 얼마로 보느냐에 따라 늘어나는 폭이 다릅니다. 하나증권은 ${A}의 HBM 매출이 한 해에 7배 가까이로 늘어난다고 봅니다.`) : ''] : []),
      ...(d2 ? [E('h3', 'cap gap28', `${d2.item}`), ...pairs(box, [[b('판매 상황'), d2.sec, d2.hyn, 'txt', ['출처: ', link(`${d2.source}, ${md(d2.asof)}`, d2.url)]]])] : []));
  },
  hbmsell(box) { const v = [...D('hbmsup')].sort(by('order')), g = (h, L, k = '') => [E('h3', `cap${k}`, h), bars(L.map(([co, nm, x]) => ({name: nm, w: x / 60 * 100, c: {sec: C.a, hyn: C.b}[co] || C.c3, val: b(n(x, 0))})), {bl: '92px', br: '44px'})]; box.replaceChildren(...(v.length ? g('엔비디아가 사는 HBM4', v.map((q) => [q.co, q.name, q.v])) : []), ...(sellok() ? g('구글이 사는 HBM', SELL.google, ' gap28') : [])); },
  // 해마다 범용 D램과 HBM을 같은 달러 눈금에 놓는다
  waferpair(box) { const v = D('hbm_wafer'); cols(box, {h: 230, max: 110, noax: true, c: [C.g[3], C.g[0]], names: ['범용 D램', 'HBM'], label: '같은 웨이퍼에서 나오는 매출', lab: 'all', all: true, fl: (x) => n(x, 2), ft: (x) => `${n(x, 2)}달러`, rows: v.map((r, i) => ({x: `${r.year}년${i ? ' 전망' : ''}`, v: [r.conv, r.eq]}))}); },
  hbmex(box) { const v = D('cust').filter((r) => r.hbm); cols(box, {h: 230, label: 'HBM 수출 추정액', lab: 'last', fl: (x) => n(x, 0), ft: (x) => `${n(x)}억 달러`, name: 'HBM 수출(추정)', rows: v.slice(-18).map((r, i, a) => ({x: `${+r.month.slice(5)}월`, v: [r.hbm / 100], now: i === a.length - 1, t: ym(r.month)}))}); },
});
// ---------- 점유율 ----------
// '20%대 후반 상승'처럼 말로 적힌 증감률을 숫자로 읽는다(초반 2, 초중반 4, 중반 5, 중후반 7, 후반 8)
const STEP = {초반: 2, 초중반: 4, 중반: 5, 중후반: 7, 후반: 8}, spoken = (t) => { const g = /감소|하락/.test(t) ? -1 : 1, w = '(초중반|중후반|초반|중반|후반)?', m = new RegExp(`(\\d+)%대 ?${w}`).exec(t), k = new RegExp(`한 자릿수 ?${w}`).exec(t), d = /(\d+(?:\.\d+)?)%/.exec(t); return m ? g * (+m[1] + (STEP[m[2]] || 5)) : k ? g * (STEP[k[1]] || 5) : d ? g * +d[1] : /소폭/.test(t) ? g : null; };
// 한 분기에만 맞는 설명은 그 분기의 점유율이 화면에 있을 때만 쓴다
const SAID = [
  {p: 'dram', q: '2026Q3', ok: (z, y) => z.sec > y.sec && z.hyn < y.hyn, t: 'D램 점유율에는 HBM도 들어 있습니다. 2026년에는 범용 D램의 값이 크게 올라, 같은 용량으로 견주면 HBM보다 비싸졌습니다(1Gb에 1.82달러와 1.61달러). 그래서 HBM 비중이 가장 큰 SK하이닉스의 몫이 줄었습니다. 삼성전자는 범용 D램이 많고 HBM 점유율도 높아져 몫이 늘었습니다.', src: [['서울경제, 12월 20일', 'https://www.sedaily.com/article/20128940']]},
  {p: 'hbm', q: '2026Q3', ok: (z, y) => z.sec > y.sec, t: '삼성전자는 3분기 HBM 매출의 약 60%를 6세대 제품인 HBM4에서 냈습니다. HBM4 매출은 한 분기 만에 세 배 이상이 되었습니다.', next: '카운터포인트리서치는 주력 제품이 HBM4로 바뀌고 시장이 커지면서, 삼성전자의 점유율이 계속 높아질 것으로 봅니다.', src: [['디지털데일리, 12월 23일', 'https://www.ddaily.co.kr/page/view/2026122313481658666'], ['한국경제, 12월 13일', 'https://www.hankyung.com/article/2026121368677']]},
  {p: 'nand', q: '2026Q3', t: 'YMTC는 서버용 제품의 비중이 작아 매출 점유율이 낮다고 카운터포인트리서치는 설명합니다.', src: [['전자신문, 12월 4일', 'https://www.etnews.com/20261204000199']]},
];
const PN = {dram: 'D램', nand: '낸드', hbm: 'HBM'};
const shareq = (p) => D('share').filter((r) => r.product === p).sort(by('quarter')), said = (p) => { const v = shareq(p), z = last(v), y = v.find((r) => r.quarter === M.step(z.quarter, -4)); return SAID.find((x) => x.p === p && x.q === z.quarter && (!x.ok || (y && x.ok(z, y)))); };
// 그림에서 값이 빠진 분기를 밝힌다
const gaps = (p) => { const v = shareq(p), L = {dram: ['sec', 'hyn', 'mu', 'cxmt'], nand: ['sec', 'hyn', 'kiox', 'ymtc'], hbm: ['sec', 'hyn', 'mu']}[p].map((k) => { const h = v.map((r) => num(r[k])), a = h.indexOf(true), z = h.lastIndexOf(true), miss = v.filter((r, i) => i > a && i < z && !h[i]).map((r) => Q(r.quarter)); return miss.length ? `${MK[k]}의 ${miss.join(', ')} 값은 보도에서 찾지 못해 선을 잇지 않았습니다.` : ''; }).filter(Boolean); return L.join(' '); };
const dramwhy = () => {
  const v = shareq('dram'), z = last(v), y = v[v.length - 2], f = (co) => { const r = D('asp').find((x) => x.id.endsWith(`-${co}`) && x.product === 'D램'), k = D('shipments').filter((x) => x.co === co && x.kind === '실적').map((x) => x.quarter).sort().pop(); return r && k === z.quarter ? {b: spoken(r.bit), p: spoken(r.price), r} : null; }, a = f('sec'), c = f('hyn');
  if (!y || M.step(y.quarter, 1) !== z.quarter || !a || !c || [a.b, a.p, c.b, c.p].some((x) => x === null)) return null; const g = (x) => (1 + x.b / 100) * (1 + x.p / 100), up = g(c) > g(a) * 1.03 && z.hyn > y.hyn ? ['hyn', B, A, c, a] : g(a) > g(c) * 1.03 && z.sec > y.sec ? ['sec', A, B, a, c] : null; if (!up) return null;
  const [k, w, l, x, o] = up; return {t: `${z.quarter[5]}분기에는 ${w}의 ${x.b > o.b && x.p > o.p ? `출하가 ${l}보다 많이 늘고 가격도 더 많이 올라` : `매출이 ${l}보다 많이 늘어`}, 점유율이 ${n(y[k], 0)}%에서 ${n(z[k], 0)}%로 올랐습니다.`, src: [[w, x.r], [l, o.r]]};
};
Object.assign(T, {
  sharelead: () => {
    const g = (k) => one('share_now', (r) => r.key === `${pick.prod}-${k}`), a = g('sec'), c = g('hyn'); if (!a || !c) return ''; const now = a.value + c.value, has = num(a.prev) && num(c.prev), d = has ? now - a.prev - c.prev : 0, x1 = has ? a.prev - c.prev : 0, x2 = a.value - c.value, w = x2 >= 0 ? A : B, head = `두 회사의 ${PN[pick.prod]} 점유율 합계는 ${n(now, 0)}%`;
    return !has ? `${head}입니다.` : `${head}로 1년 전${Math.abs(d) < .5 ? '과 같고' : Math.abs(d) < 1.5 ? '과 비슷하고' : `보다 ${pp(d)} ${d < 0 ? '낮고' : '높고'}`}, ${Math.sign(x1) * Math.sign(x2) < 0 ? `순서가 바뀌어 지금은 ${josa(w, '이', '가')} ${pp(x2)} 높습니다.` : Math.abs(Math.abs(x1) - Math.abs(x2)) < .5 ? `차이도 ${pp(x2)}로 그대로입니다.` : `차이는 ${Math.abs(d) < 1.5 ? `${n(Math.abs(x1), 0)}에서 ` : ''}${pp(x2)}로 ${Math.abs(x2) < Math.abs(x1) ? '줄었습니다' : '벌어졌습니다'}.`}`;
  },
  sharewhy: () => {
    const x = said(pick.prod), p = hbmpart(), go2 = E('button', {type: 'button', class: 'lnk', 'data-go': 'hbm'}, `${(hbmrev() || {y1: nextY()}).y1}년 전망 보기`), m = one('modelbase', (r) => r.id === 'hyn'), own = m && m.dram > 0 ? m.dram / (m.dram + m.nand + (m.other || 0) + (m.rest_rev || 0)) * 100 : null;
    if (pick.prod === 'dram') { const w = dramwhy(); return why(x ? ['1년 동안', x.t] : null, w ? ['최근 한 분기', w.t] : null, p && p.conv ? ['이익 비중', `${josa(A, '은', '는')} ${p.year}년 영업이익의 약 ${n(p.sec + p.conv, 0)}%를 D램(HBM 포함)에서 벌 것으로 추정됩니다.${own > 50 ? ` ${B}도 ${m.quarter[5]}분기 매출의 약 ${n(own, 0)}%가 D램입니다.` : ''} 그래서 세 탭 가운데 D램이 이익에 가장 중요합니다.`] : null); }
    if (pick.prod === 'hbm') return why(x ? ['최근 한 분기', x.t] : null, ['앞으로', x ? `${x.next} ` : '', go2], p ? ['이익 비중', num(p.hyn) ? `HBM은 두 회사 ${p.year}년 영업이익의 ${range2(Math.min(p.sec, p.hyn), Math.max(p.sec, p.hyn), '%')}로 추정됩니다.` : `HBM은 ${A} ${p.year}년 영업이익의 약 ${n(p.sec, 0)}%로 추정됩니다.`] : null);
    const L = nandpx(), hi = L[0], lo = last(L), k = hi && lo && hi !== lo && hi.x > 1.05 && lo.x < .95 ? `같은 용량을 팔아도 매출이 다릅니다. ${josa(hi.t, '은', '는')} 저장용량의 ${n(hi.b, 0)}%를 팔아 매출의 ${n(hi.v, 0)}%를, ${josa(lo.t, '은', '는')} ${n(lo.b, 0)}%를 팔아 ${n(lo.v, 0)}%를 차지했습니다.` : '', y = x && (!k || lo.k === 'ymtc') ? x.t : '';
    return why(k || y ? ['매출과 출하량', `${k}${k && y ? ' ' : ''}${y}`] : null, p && p.conv ? ['이익 비중', `${A}의 ${p.year}년 영업이익에서 낸드 등의 비중은 약 ${n(100 - p.sec - p.conv, 0)}%로 추정됩니다. D램보다 이익에 주는 영향이 작습니다.`] : null);
  },
  sharewhysrc: () => {
    const x = said(pick.prod), z = last(shareq(pick.prod)), p = hbmpart(), w = pick.prod === 'dram' ? dramwhy() : null, q = pick.prod === 'nand' ? last(shareq('nandbit')) : null, r = pick.prod === 'hbm' ? hbmrev() : null, hold = gaps(pick.prod);
    return ['점유율: ', link(z.outlet || z.source, z.url), ...(q ? [', 출하량: ', link(q.outlet || q.source, q.url)] : []), '.', ...(x ? [' 설명: ', ...x.src.flatMap((k, i) => [i ? ', ' : '', link(...k)]), '.'] : []), ...(p && (pick.prod === 'hbm' || p.conv) ? [' 이익 비중: ', link(`${p.r.source}, ${md(p.r.asof)}`, p.r.url), '.'] : []),
      ...(w ? [` 직전 분기와 비교해 ${w.src.map(([t1, k]) => `${josa(t1, '은', '는')} 출하가 ${k.bit}, 가격이 ${k.price}`).join(', ').replace(/ 증가/g, ' 증가하고').replace(/ 상승/g, ' 상승했습니다').replace('했습니다, ', '했고, ')}. 회사가 실적 발표에서 밝힌 값입니다(`, ...w.src.flatMap(([t1, k], i) => [i ? ', ' : '', link(t1, k.url)]), ').'] : []), hold ? ` ${hold}` : '',
      r && Math.abs(r.a.sh.hyn - z.hyn) >= .5 ? ` HBM 화면의 ${r.y0}년 값(${B} ${n(r.a.sh.hyn, 0)}%)은 ${josa(r.src[1].source, '이', '가')} 본 한 해의 점유율이어서, 여기의 분기 값과 조금 다릅니다.` : ''];
  },
  sharecap: () => { const q = M.step(last(shareq(pick.prod)).quarter, 1), dr = pick.prod === 'dram', m = [5, 8, 11, 14][q[5] - 1] + (dr ? 0 : 1); return `${PN[pick.prod]} 분기별 매출 점유율(%), 다음 발표는 ${(m - 1) % 12 + 1}월${dr ? ' 초' : ''}쯤`; },
  watchsay: () => { const h = hbmwatch(); return ['유리와 불리는 삼성전자와 SK하이닉스의 점유율 기준입니다.', ...(h ? [` ${josa(h.item, '은', '는')} `, E('button', {type: 'button', class: 'lnk', 'data-hop': 'hbm'}, 'HBM 화면'), '에 있습니다.'] : [])]; },
  sharepxh: () => '가격은 두 회사 이익을 함께 바꾸고, 둘 사이의 점유율은 한쪽만 늘립니다',
  sharepxcap: () => 'D램의 가격이나 점유율만 바꾸어 계산한 2027년 영업이익의 변화',
  sharepxsay: () => {
    const d = duel(), q = d.row.quarter, p = `${+q.slice(0, 4) - 1}${q.slice(4)}`, e = (x) => one('earnings', (r) => r.quarter === x && r.kind === '실적'), k = `${d.l}_op`, a = e(p), z = e(q), nm = nameOf2(d.l), v = a && z && a[k] > 0 && z[k] > 0 ? z[k] / a[k] : null;
    return why(['가격', `D램 가격은 한 해에 수십 %씩 움직여 두 회사의 이익을 함께 바꿉니다.${d.real && v ? (v >= 1.1 ? ` ${josa(nm, '은', '는')} 1년 동안 D램 점유율이 ${n(d.row.prev, 0)}%에서 ${n(d.row.value, 0)}%로 내려갔지만, ${MKT.q === q ? `D램 시장이 ${n(MKT.x)}배로 커져` : '메모리 가격이 올라'} ${q[5]}분기 영업이익은 1년 전의 ${n(v)}배가 되었습니다.` : v < .95 ? ` ${josa(nm, '은', '는')} 1년 동안 D램 점유율과 영업이익이 함께 줄었습니다.` : '') : ''}`], ['점유율', 'D램 점유율은 1년에 몇 %포인트만 바뀌지만, 한쪽의 이익을 늘리고 다른 쪽의 이익을 줄여 둘의 차이를 크게 바꿉니다. 다른 업체가 가져가면 두 회사의 이익이 함께 줄어듭니다.']);
  },
  sharepxsrc: () => { const d = duel(), m = window.PAGE.move(0, 0); return [`바꾸기 전의 이익은 ${A} ${n(m.sec.base, 0)}조 원, ${B} ${n(m.hyn.base, 0)}조 원으로, 이 사이트가 계산한 값입니다. 가격 30%는 2010~2025년에 D램 수출물가가 1년 동안 오르거나 내린 폭의 중앙값(31%)에 맞추었고, HBM을 포함한 D램 전체의 평균 가격이 내린다고 보았습니다. ${d.real ? `점유율 ${n(d.x, 0)}%포인트는 ${nameOf2(d.l)}의 D램 점유율이 지난 1년 동안 내린 폭입니다.` : `점유율 ${n(d.x, 0)}%포인트는 비교하려고 정한 값입니다.`} 점유율이 바뀐 만큼 2027년 D램 출하가 옮겨 가고 가격은 그대로라고 보고 계산했습니다.`, ...(MKT.q === d.row.quarter ? [' 시장이 커진 폭은 카운터포인트리서치의 집계입니다(', link(MKT.src[0], MKT.src[1]), ').'] : [])]; },
  // 점유율과 가격을 함께 바꿔 보는 창
  move: () => { mv0(); const x = +$('#mshare').value, p = +$('#mprice').value, m = shift(pick.mvd, x, p), f = (k) => { const v = m[k].share + m[k].price; return `${josa(nameOf2(k), '이', '가')} ${n(Math.abs(v), 0)}조 원 ${v < 0 ? '줄어듭니다' : '늘어납니다'}`; }; return x || p ? `이렇게 되면 2027년 영업이익은 ${f('sec').replace(/듭니다$/, '들고').replace(/납니다$/, '나고')}, ${f('hyn')}.` : '점유율이나 가격을 바꾸면 두 회사의 2027년 이익이 얼마나 달라지는지 보여 줍니다.'; },
  sharenote: () => {
    const S1 = D('share'), L = [['dram', 'D램'], ['nand', '낸드 매출'], ['nandbit', '낸드 출하량'], ['hbm', 'HBM']].map(([p, t]) => [t, last(S1.filter((r) => r.product === p).sort(by('quarter')))]), x = nandpx(), hi = x[0], lo = last(x);
    return [`작은 글씨는 1년 전과의 차이(%포인트)입니다. 낸드 출하량은 저장용량 기준입니다. ${hi && lo && hi !== lo ? `낸드에서 매출 점유율을 출하량 점유율로 나누면 ${hi.t} ${n(hi.x, 2)}, ${lo.t} ${n(lo.x, 2)}입니다. 1보다 크면 같은 용량을 시장 평균보다 비싸게 팔았다는 뜻입니다. ` : ''}‘–’는 그 제품을 팔지 않는다는 뜻이고, ‘미확인’은 보도에서 값을 찾지 못했다는 뜻입니다. 출처: `, ...L.flatMap(([t, r], i) => [i ? ', ' : '', link(r.outlet || r.source, r.url), `(${t})`]), '.'];
  },
  hbmex: () => { const r = one('cust_now'); if (!num(r.hbm_usd)) return ''; const y = r.month.slice(0, 4), v = D('cust').filter((x) => x.month.startsWith(y) && x.hbm), t = v.reduce((a, x) => a + x.hbm, 0) / 100; return `전망이 아니라 관세청에 신고된 실제 수출로 추정한 값입니다. ${+r.month.slice(5)}월 HBM 수출은 약 ${n(r.hbm_usd, 0)}억 달러로 1년 전의 ${n(1 + r.hbm_yoy / 100)}배입니다.${y === '2026' ? ` ${y}년 1~${+r.month.slice(5)}월 합계는 ${n(t, 0)}억 달러로, 골드만삭스와 키움증권의 추정, 마이크론의 발표로 본 ${y}년 세계 HBM 시장 전체(600억~670억 달러)와 비슷합니다.${hbmrev() && hbmrev().y0 === 2026 ? ` 두 회사의 몫은 그 ${n(hbmrev().a.sh.sec + hbmrev().a.sh.hyn, 0)}%로 전망되므로,` : ''} HBM이 아닌 칩이 섞여 실제보다 크게 추정된 것으로 보입니다. 금액보다 방향을 보셔야 합니다.` : ' 금액보다 방향을 보셔야 합니다.'}`; },
});
const nandpx = () => { const m = last(shareq('nand')), q = last(shareq('nandbit')); return !m || !q || m.quarter !== q.quarter ? [] : ['sec', 'hyn', 'mu', 'kiox', 'cxmt', 'ymtc'].filter((k) => num(m[k]) && num(q[k]) && q[k] > 0).map((k) => ({k, t: MK[k], v: m[k], b: q[k], x: m[k] / q[k]})).sort((p, q1) => q1.x - p.x); };
Object.assign(V, {
  // 가운데 선에서 왼쪽은 줄어드는 금액, 오른쪽은 늘어나는 금액이다
  sharepx(box) {
    const d = duel(), p = window.PAGE.move(0, 30), wl = nameOf2(d.l), ww = nameOf2(d.w), G2 = [['D램 가격이 30% 내리면', COS.map(([k]) => [k, p[k].price])], [`D램 점유율 ${n(d.x, 0)}%포인트가 ${wl}에서 ${josa(ww, '으로', '로')} 옮겨 가면`, COS.map(([k]) => [k, k === d.l ? swing(k, -d.x) : swing(k, d.x)])]].map(([t, v]) => [t, v.map(([k, x]) => [k, x, x / p[k].base * 100])]), all = G2.flatMap(([, v]) => v.map((x) => x[2])), lo = Math.min(0, ...all), hi = Math.max(0, ...all), z = -lo / (hi - lo) * 100;
    box.replaceChildren(E('div', 'dvg', G2.map(([t, v]) => E('div', '', E('h3', '', t), v.map(([k, x, q]) => { const u = E('u', k === 'sec' ? 'bxa' : 'bxb'), i = E('i', ''); u.style.width = `${Math.abs(q) / (hi - lo) * 100}%`; if (q < 0) u.style.right = `${100 - z}%`; else u.style.left = `${z}%`; i.style.left = `${z}%`; return E('div', 'dv', E('span', '', nameOf2(k)), E('div', '', i, u), b(P(q, 0, '%'), sm(P(x, 0, '조 원')))); })))));
  },
  // 점유율과 가격을 함께 바꿔 보는 창: 카드와 같은 가정에서 시작한다
  move(box) {
    mv0(); const x = +$('#mshare').value, p = +$('#mprice').value, m = shift(pick.mvd, x, p), row = (t, f, c) => ({c, k: [t, f(m.sec), f(m.hyn)]}); $('#v-mshare').textContent = `${x}%포인트`; $('#v-mprice').textContent = `${p}%`; const c = (co) => one('cons', (r) => r.co === co && r.period === '2027');
    box.replaceChildren(table([['2027년 영업이익(조 원)'], [A, 'r'], [B, 'r']], [row('바꾸기 전', (r) => n(r.base, 0)), row('점유율의 영향', (r) => (x ? P(r.share, 0, '') : '0')), row('가격의 영향', (r) => (p ? P(r.price, 0, '') : '0')), row('바꾼 뒤', (r) => [n(r.base + r.share + r.price, 0), sm(P((r.share + r.price) / r.base * 100, 0))], 'sum')]), E('p', 'note', `바꾸기 전의 이익은 이 사이트가 계산한 값이어서${c('sec') && c('hyn') ? ` 증권사 평균(${A} ${n(c('sec').op, 0)}조 원, ${B} ${n(c('hyn').op, 0)}조 원)과 다릅니다` : ' 증권사 평균과 다를 수 있습니다'}. 반올림 때문에 합계가 1조 원 다를 수 있습니다.`));
  },
  sharewatch(box) { const h = hbmwatch(); box.replaceChildren(...rows(box, [['변수'], ['내용'], ['두 회사에', 'nw'], ['출처', 'nw']], [...D('sharewatch')].filter((r) => r !== h).sort(by('order')).map((r) => [b(r.item), r.detail, {유리: E('span', 'up', '유리'), 불리: E('span', 'dn', '불리')}[r.effect] || '중립', src(r)]), {main: 2, w: [20, 55, 11, 14]})); },
});
Object.assign(ANS, {
  'hbm-fc': () => { const f = hbmfc(), z = last(f), r = hbmrev(), w = (o) => NM3.reduce((x, y) => (o[y[0]] > o[x[0]] ? y : x))[1]; return r && z && w(z) === w(r.z.sh) ? `두 조사업체 모두 ${r.y1}년 1위를 ${josa(w(z), '으로', '로')} 봅니다` : '조사업체마다 다른 점유율 전망과 판매 상황을 모았습니다'; },
  'hbm-sell': () => (sellok() ? `엔비디아는 ${B}에서, 구글은 ${A}에서 더 많이 사는 것으로 추정됩니다` : '엔비디아가 사는 HBM4의 공급사별 비중입니다'),
  'hbm-num': () => '시장 규모, 가격, 세대별 비중, 웨이퍼 사용량을 모았습니다',
  'hbm-econ': () => { const r = one('hbm_chg'); return r.ratio1 < 97 ? `${r.year}년에도 같은 웨이퍼로 버는 돈은 범용 D램이 더 많습니다` : `${r.year}년에는 같은 웨이퍼로 HBM이 범용 D램만큼 법니다`; },
  'hbm-tw': () => { const r = one('cust_now'); return num(r.hbm_usd) ? `${+r.month.slice(5)}월 HBM 수출은 약 ${n(r.hbm_usd, 0)}억 달러로 1년 전의 ${n(1 + r.hbm_yoy / 100)}배로 추정합니다` : 'HBM과 복합칩의 월별 수출입니다'; },
  'share-watch': () => { const v = [...D('sharewatch')].filter((r) => r !== hbmwatch()).sort(by('order')), f = (k) => v.filter((r) => r.effect === k), t = (L) => `${L[0].item}${L.length > 1 ? ` 등 ${L.length}가지` : ''}`, u = f('유리'), d = f('불리'); return u.length && d.length ? `유리한 일은 ${t(u)}, 불리한 일은 ${t(d)}입니다` : `앞으로 점유율을 바꿀 수 있는 일 ${v.length}가지입니다`; },
});

// ---------- 자료가 언제 것인지: 오래된 현물가, 판단을 미룬 신호, 점검한 날짜 ----------
const daysOld = (d) => Math.round((Date.parse(asof().slice(0, 10)) - Date.parse(d)) / 864e5), late7 = (d) => daysOld(d) > 7;
// 가격이 오래 보도되지 않으면 갱신 도구가 그 가격으로 판단하는 신호에 wait를 적는다. 날짜이면 마지막 현물가, 달이면 마지막 계약가이다
const lit = (r) => !!r.on && !r.wait, heldN = (v) => v.filter((r) => r.wait).length, waitSay = (r) => (keyOf(r) === 'sox' ? `${md(r.wait)} 뒤로 새 종가를 확인하지 못했습니다` : r.wait.length > 7 ? `${md(r.wait)} 뒤로 새 현물가가 보도되지 않았습니다` : `${+r.wait.slice(5, 7)}월 뒤로 새 계약가가 보도되지 않았습니다`);
// ---------- 업황 신호 ----------
// 지표 11개를 고점과 저점에 똑같이 쓴다. 켜짐과 값, 이름은 갱신 도구(r8.py의 signals)가 정하고, 여기에는 지표와 기준을 적는다. c는 이름을 그대로 쓰면 칩에 길어서 줄인 말이다. h는 과거 기록에서 몇 달 뒤와 비교하는지이며, 없으면 긴 자료가 없는 지표이다
const SIG = {
  dram: {t: '가격', n: 'D램 가격', h: 6, r: ['D램 수출가격이 1년 전보다 오른 비율이 석 달 전보다 낮아짐(1년 전보다 내렸으면 더 많이 내릴 때)', 'D램 수출가격이 1년 전보다 내린 비율이 석 달 전보다 작아짐(1년 전보다 올랐으면 더 많이 오를 때)'], w: '가격은 오르는 속도가 먼저 느려진 뒤에 내리고, 내리는 속도가 먼저 느려진 뒤에 오릅니다.', src: '한국은행 수출물가지수(달러 기준), 매달 중순'},
  nand: {t: '가격', n: '낸드 가격', h: 6, r: ['낸드 수출가격이 석 달 전보다 낮아짐', '낸드 수출가격이 석 달 전보다 높아짐'], w: '지난 세 번의 상승기에 낸드는 모두 D램보다 먼저 또는 같은 달에 고점을 지났습니다.', src: '한국은행 수출물가지수(달러 기준), 매달 중순'},
  spot: {t: '가격', n: 'D램 현물가', c: ['계약가 아래', '계약가 위'], r: ['DDR5 16Gb 칩의 현물가가 가장 최근 계약가보다 낮음(2% 이상 높아지면 꺼짐). 계약가가 전월보다 내린 달에는 내리기 전 계약가와 비교', 'DDR5 16Gb 칩의 현물가가 가장 최근 계약가보다 2% 이상 높음(계약가보다 낮아지면 꺼짐). 계약가가 전월보다 내린 달에는 내리기 전 계약가와 비교'], w: '현물가는 날마다 거래되는 가격이어서, 한 달에 한 번 집계하는 계약가보다 먼저 움직입니다.', src: '트렌드포스의 집계(공개 화면과 보도), 영업일마다'},
  inv: {t: '재고와 공급', n: '재고', c: ['빠른 증가'], h: 6, r: ['전자부품·컴퓨터 업종의 재고 증가율이 출하 증가율보다 높음(1년 전 대비, 3개월 평균)', '전자부품·컴퓨터 업종의 재고 증가율이 출하 증가율보다 낮음(1년 전 대비, 3개월 평균)'], w: '재고가 출하보다 빨리 늘면 만든 만큼 팔리지 않고 있다는 뜻입니다.', src: '국가데이터처 산업활동동향, 매달 말'},
  equip: {t: '재고와 공급', n: '장비 투자', h: 12, r: ['반도체 제조용 장비 수입액의 1년 합계가 그 전 1년보다 20% 넘게 늘어남', '반도체 제조용 장비 수입액의 1년 합계가 그 전 1년보다 줄어듦'], w: '들여온 장비는 시간이 지난 뒤 생산을 늘려, 다음 공급의 크기를 정합니다.', src: '한국은행 수입금액지수, 매달 중순'},
  cap: {t: '재고와 공급', n: '생산능력', h: 6, r: ['국내 반도체 생산능력지수가 1년 전보다 15% 넘게 늘어남(3개월 평균)', '국내 반도체 생산능력지수가 1년 전보다 늘어난 폭이 10%보다 작음(3개월 평균)'], w: '생산능력이 빠르게 늘면 수요가 그대로여도 공급이 남기 쉽습니다.', src: '국가데이터처 생산능력지수(반도체), 매달 말'},
  capex: {t: '수요와 이익', n: '빅테크 투자', h: 6, r: ['아마존, 알파벳, 마이크로소프트, 메타, 오라클의 분기 설비투자가 1년 전보다 늘어난 비율이 전 분기보다 낮아짐', '다섯 회사의 분기 설비투자가 1년 전보다 늘어난 비율이 전 분기보다 높아짐'], w: 'AI 데이터센터에 쓰는 돈이 서버용 D램과 기업용 SSD의 수요를 좌우합니다.', src: '회사 공시(2025년까지는 미국 증권거래위원회에 낸 현금흐름표), 분기 실적이 나온 뒤'},
  export: {t: '수요와 이익', n: '반도체 수출', h: 6, r: ['한국은행 반도체 수출금액지수가 1년 전보다 늘어난 비율이 석 달 전보다 낮아짐(3개월 평균)', '한국은행 반도체 수출금액지수의 1년 전 대비 변화율이 석 달 전보다 높아짐(3개월 평균)'], w: '가격과 물량을 모두 담은 반도체 전체의 매출 흐름입니다.', src: '한국은행 수출금액지수(달러 기준), 매달 중순'},
  cons: {t: '수요와 이익', n: '이익 전망', r: ['두 회사의 다음 해 영업이익 컨센서스를 더한 값이 최근 석 달 사이의 최고보다 3% 이상 낮음', '두 회사의 다음 해 영업이익 컨센서스를 더한 값이 최근 석 달 사이의 최저보다 3% 이상 높음(최고보다 3% 이상 낮을 때는 제외)'], w: '증권사가 가격과 주문을 확인하고 이익 전망을 높이는지 낮추는지 봅니다.', src: '에프앤가이드의 집계(공개 화면과 보도), 영업일마다'},
  stock: {t: '주가', n: '두 회사 주가', h: 6, r: ['두 회사의 주가가 최근 10개월의 월말 평균보다 낮음(두 회사 평균, 2% 이상 높아지면 꺼짐)', '두 회사의 주가가 최근 10개월의 월말 평균보다 2% 이상 높음(두 회사 평균, 평균보다 낮아지면 꺼짐)'], w: '주가는 D램 수출가격보다 몇 달 먼저 움직였습니다. 10개월 평균은 많이 쓰는 200일 이동평균과 비슷한 기준입니다.', src: '영업일마다 종가'},
  sox: {t: '주가', n: '미국 반도체', c: ['주가 약세', '주가 반등'], h: 6, r: ['필라델피아 반도체지수가 최근 10개월의 월말 평균보다 낮음(2% 이상 높아지면 꺼짐)', '필라델피아 반도체지수가 최근 10개월의 월말 평균보다 2% 이상 높음(평균보다 낮아지면 꺼짐)'], w: '엔비디아와 TSMC 등 세계 반도체 기업의 주가입니다. 메모리만의 일인지 반도체 전체의 변화인지 구별합니다.', src: '영업일마다 종가를 보도로 확인'},
};
const keyOf = (r) => r.id.slice(3), sigsOf = (g) => [...D('signals')].filter((r) => r.grp === g).sort(by('order')), sigOf = (g, k) => one('signals', (r) => r.grp === g && keyOf(r) === k), ruleOf = (r) => SIG[keyOf(r)].r[r.grp === '고점' ? 0 : 1];
// 칩의 둘째 줄: 이름에서 지표를 뺀 말
const wordOf = (r) => { const q = SIG[keyOf(r)]; return r.name.startsWith(`${q.n} `) ? r.name.slice(q.n.length + 1) : q.c[r.grp === '고점' ? 0 : 1]; };
// 신호의 분야를 정해 둔 순서대로 돌려준다
const themesOf = (g) => [...new Set(sigsOf(g).map((r) => r.theme))];
// 신호로 세지는 않지만 함께 보면 좋은 최근 값
const ALSO = {
  dram: () => { const v = [...D('contract')].filter((r) => num(r.ddr5)).sort(by('month')).slice(-2), g = (v[1].ddr5 / v[0].ddr5 - 1) * 100, c = one('phase_now'); return `3개월 변화율로 보면 ${c.phase}가 ${c.run}개월째입니다. ${mon(v[1].month)} 계약가(DDR5 16Gb)는 전월보다 ${near0(g) ? '거의 달라지지 않았습니다' : `${n(Math.abs(g))}% ${g < 0 ? '내렸습니다' : '올랐습니다'}`}.`; },
  nand: () => { const q = pairOf('nand'); return q && num(q.mom) ? `낸드 512Gb의 ${mon(q.z.m)} 계약가는 전월보다 ${q.rough ? '약 ' : ''}${n(Math.abs(q.mom), 0)}% ${q.mom < 0 ? '내렸습니다' : '올랐습니다'}.` : ''; },
  spot: () => { const q = pairOf('srv'), z = srvMove(); return q && num(q.gap) ? `서버용 모듈(32GB)의 현물가는 계약가보다 ${n(Math.abs(q.gap), 0)}% ${q.gap < 0 ? '낮습니다' : '높습니다'}.${z && z.w < -3 ? ` ${md(z.top.d)}보다는 ${n(-z.w, 0)}% 내렸습니다.` : ''}` : ''; },
  capex: () => { const y = window.PAGE.stamp.year(asof()), z = String(+y + 1), p = last([...D('capexplan')].filter((r) => r[`y${z}`]).sort(by('asof'))), t = one('taiwan_now'); return `${p ? `다섯 회사의 ${z}년 투자 전망은 ${usdE(p[`y${z}`] * 10)}입니다. ` : ''}TSMC의 ${mon(t.tsmc_month)} 매출은 1년 전보다 ${grewOf(t.tsmc_yoy)}.`; },
  export: () => { const r = one('export_now'); return `${mon(r.month)} ${r.span === '전체' ? '' : `${r.span} `}반도체 수출은 1년 전보다 ${grewOf(r.yoy)}.`; },
}, alsoOf = (k) => { try { return ALSO[k] ? ALSO[k]() : ''; } catch (e) { return ''; } };
// ---------- 업황 신호의 과거 기록 ----------
// 매월 말에 그때까지 발표된 자료로 지표마다 어느 쪽인지 다시 판단한다: -1은 고점 쪽, 1은 저점 쪽, 0은 어느 쪽도 아님, null은 자료 없음. 통계는 전월 값, 투자는 그 전 분기 값, 주가는 그달 값을 쓴다
// 기준은 갱신 도구(r8.py의 signals)와 같다. 빅테크 투자는 2025년까지는 hist.json의 증가율, 그 뒤는 capex 표로 계산한다
const PASTK = Object.keys(SIG).filter((k) => SIG[k].h), BANDS = [[0, 2], [3, 4], [5, 6], [7, PASTK.length]];
let pastBox = null;
const sigPast = () => {
  if (pastBox && pastBox.at === asof()) return pastBox;
  const S = M.shift, mo = D('monthly'), map = (k) => new Map(mo.filter((r) => num(r[k])).map((r) => [r.month, r[k]])), of = (t, k) => new Map(D(t).filter((r) => num(r[k])).map((r) => [r.month, r[k]])), back = (m, k) => Array.from({length: k}, (_, i) => S(m, -i));
  const px = {dram: map('dram_px'), sec: map('sec'), hyn: map('hyn')}, nd = map('nand_px'), ex = map('semi_val'), cp = map('cap'), sx = map('sox'), iv = of('inventory', 'gap'), eq = of('equipment', 'growth'), cq = new Map(D('capexq').map((r) => [r.quarter, r.yoy])), five = new Map(D('capex').map((r) => [r.quarter, r.amzn + r.googl + r.msft + r.meta + r.orcl]));
  five.forEach((v, q) => { const p = five.get(M.step(q, -4)); if (p) cq.set(q, (v / p - 1) * 100); });
  const ms = mo.filter((r) => num(r.sec) && num(r.hyn)).map((r) => r.month).sort();
  const chg = (m0, m, k) => { const a = m0.get(m), z = m0.get(S(m, -k)); return num(a) && num(z) ? (a / z - 1) * 100 : null; }, yoy3 = (m0, m) => { const v = back(m, 3).map((x) => chg(m0, x, 12)); return v.every(num) ? sum(v) / 3 : null; }, off10 = (m0, m) => { const v = back(m, 10).map((x) => m0.get(x)); return v.every(num) ? (v[0] / (sum(v) / 10) - 1) * 100 : null; };
  // 두 회사의 월말 주가가 최근 12개월의 최고나 최저와 얼마나 떨어져 있는지의 평균
  const edge = (m, f) => { const v = COS.map(([co]) => { const w = back(m, 12).map((x) => px[co].get(x)); return w.every(num) ? (w[0] / f(...w) - 1) * 100 : null; }); return v.every(num) ? (v[0] + v[1]) / 2 : null; };
  const less = (a, z) => (num(a) && num(z) ? Math.sign(a - z) : null), zone = (x, hi, lo) => (num(x) ? (x > hi ? -1 : x < lo ? 1 : 0) : null), each = (f) => new Map(ms.map((m) => [m, f(S(m, -1), m)]));
  // 평균과 견주는 신호는 0%보다 낮으면 고점 쪽, 2% 이상이면 저점 쪽이고, 그 사이에서는 앞 달의 판단을 이어받는다
  const keep = (f) => { let z = null; return new Map(ms.map((m) => { const x = f(m); if (num(x)) z = x < 0 ? -1 : x >= 2 ? 1 : z ?? 1; return [m, num(x) ? z : null]; })); };
  // 두 회사의 주가가 최근 10개월의 월말 평균보다 몇 % 높거나 낮은지의 평균
  const off = (m) => { const v = COS.map(([co]) => off10(px[co], m)); return v.every(num) ? (v[0] + v[1]) / 2 : null; };
  const side = {
    dram: each((p) => less(chg(px.dram, p, 12), chg(px.dram, S(p, -3), 12))), nand: each((p) => less(chg(nd, p, 3), 0)), inv: each((p) => less(0, iv.get(p))), equip: each((p) => zone(eq.get(p), 20, 0)), cap: each((p) => zone(yoy3(cp, p), 15, 10)),
    capex: each((p, m) => { const q = M.step(M.quarter(m), -1); return less(cq.get(q), cq.get(M.step(q, -1))); }), export: each((p) => less(yoy3(ex, p), yoy3(ex, S(p, -3)))),
    stock: keep(off), sox: keep((m) => off10(sx, m)),
  };
  // D램 수출가격이 최근 1년의 최고보다 몇 % 낮은지. 10% 넘게 내린 뒤에만 저점 신호를 센다
  const drop = (p) => { const v = back(p, 12).map((x) => px.dram.get(x)); return v.every(num) ? (v[0] / Math.max(...v) - 1) * 100 : null; }, fell = each((p) => { const x = drop(p); return num(x) ? x < -10 : null; });
  const all = (m) => PASTK.map((k) => side[k].get(m)), cnt = (w) => (m) => { const v = all(m); return v.some((x) => x === null || x === undefined) ? null : v.filter((x) => x === w).length; }, hi = cnt(-1), lo = (m) => { const c = cnt(1)(m); return c === null ? null : fell.get(m) ? c : 0; };
  // 고른 달들의 h달 뒤에 값이 w 방향으로 움직인 횟수. runs는 석 달 넘게 떨어진 시기의 수
  const later = (L, h, k, w) => { const v = L.filter((m) => num(px[k].get(m)) && num(px[k].get(S(m, h)))); return {n: v.length, y: v.filter((m) => (px[k].get(S(m, h)) - px[k].get(m)) * w > 0).length, runs: v.reduce((c, m, i) => c + (!i || S(v[i - 1], 3) < m ? 1 : 0), 0)}; }, ms11 = ms.filter((m) => m >= '2011-01');
  const band = BANDS.map(([a, z]) => { const L = ms11.filter((m) => num(hi(m)) && hi(m) >= a && hi(m) <= z); return {a, z, dram: later(L, 6, 'dram', -1), sec: later(L, 12, 'sec', 1), hyn: later(L, 12, 'hyn', 1)}; });
  pastBox = {at: asof(), ms, px, edge, off, side, hi, lo, fell: (m) => fell.get(m), drop: drop(last([...px.dram.keys()].sort())), band, later, ms11, one: (k, w) => { const v = ms11.filter((m) => num(side[k].get(m)) && (w < 0 || fell.get(m))); return [true, false].map((q) => later(v.filter((m) => (side[k].get(m) === w) === q), SIG[k].h, 'dram', w)); }};
  return pastBox;
};
const rate = (z) => n((z.y / z.n) * 100, 0), pastOn = (g) => sigsOf(g).filter((r) => PASTK.includes(keyOf(r)) && lit(r)).length, bandOf = (c) => sigPast().band.find((r) => c >= r.a && c <= r.z);
// 저점 신호를 세기 시작했는지: D램 수출가격이 최근 1년의 최고보다 10% 넘게 내렸는지
const lowOpen = () => sigPast().drop < -10;
const pastSay = (r) => {
  const k = keyOf(r), h = SIG[k].h; if (!h) { const t = k === 'spot' && one('pxfact', (x) => x.id === 'cross18'); return `긴 자료가 없어 세지 못했습니다.${t ? ` ${t.text}` : ''}`; }
  const hi = r.grp === '고점', [x, y] = sigPast().one(k, hi ? -1 : 1), t = h === 12 ? '1년' : '여섯 달';
  return hi ? `${t} 뒤 D램 가격이 내린 비율은 켜진 달 ${rate(x)}%, 꺼진 달 ${rate(y)}%입니다.` : `D램 가격이 10% 넘게 내린 뒤로 좁혀 보면, ${t} 뒤 가격이 오른 비율은 켜진 달 ${rate(x)}%, 꺼진 달 ${rate(y)}%입니다.`;
};
const checkedOn = (k) => { const c = one('status', (r) => r.id === 'check'); return c && c[k] ? c[k] : null; };
const CHK = {hbm: ['hbm', 'HBM과 점유율 자료는'], share: ['hbm', 'HBM과 점유율 자료는'], fab: ['fab', '공장 일정과 생산능력 자료는'], supply: ['demand', '수급 전망과 수요 자료는'], earn: ['house', '증권사별 전망은'], stock: ['pay', '환원 제도와 외국인 매매 자료는'], price: ['price', '512Gb 낸드와 기업용 SSD의 계약가는']};
// 다음 분기 뒤의 영업이익 전망. 에프앤가이드 화면에서 읽어 valbase의 fq에 적는다. 자동 갱신은 고치지 못하므로 읽은 지 45일 안에만 쓴다
const nextFq = (q0) => { const v = COS.map(([co]) => one('valbase', (r) => r.id === co)); if (!v.every((r) => r && Array.isArray(r.fq) && r.fq_asof && Date.parse(asof()) - Date.parse(r.fq_asof) < 45 * 864e5)) return []; return v[0].fq.map((x) => x[0]).filter((q) => q > q0 && v.every((r) => r.fq.some((x) => x[0] === q && num(x[1])))).sort().map((q) => ({q, v: v.map((r) => r.fq.find((x) => x[0] === q)[1])})); };
// 두 회사 합계의 분기 증가율: 다음 분기는 직전 실적보다, 그 뒤는 앞 분기 전망보다
const qpath = () => { const c = D('cons_view').filter((r) => r.quarter); if (c.length < 2) return []; const q = c[0].period, e = one('earnings', (r) => r.quarter === M.step(q, -1)), t = [e.sec_op + e.hyn_op, c.reduce((a, r) => a + (num(r.real) ? r.real : r.op), 0)], F = nextFq(q); return [{q, g: (t[1] / t[0] - 1) * 100}, ...F.map((x, i) => { const z = x.v[0] + x.v[1], w = i ? F[i - 1].v[0] + F[i - 1].v[1] : t[1]; return {q: x.q, g: (z / w - 1) * 100}; })]; };
// 하락이 시작되기 전의 목표주가 평균(에프앤가이드 컨센서스 화면의 6개월 전 값, 2026년 12월 30일 집계에서 읽음). 주가가 크게 내린 동안 목표주가는 조금만 바뀐 것을 보여 준다
const TGT0 = {m: '2026-06', sec: 494375, hyn: 3193750};
// 주가가 15% 넘게 내렸고 목표주가 평균이 내린 폭이 그 절반보다 작을 때만, 1년 안에만 말한다
const tgtLag = (cs) => { const m0 = one('stocks', (r) => r.month === TGT0.m), z = last([...D('closes')].sort(by('date'))), k = cs.map((co) => (m0 && z && num(m0[co]) && num(z[co]) && num(targets(co).avg) ? [100 - z[co] / m0[co] * 100, 100 - targets(co).avg / TGT0[co] * 100] : null)); return k.every((x) => x && x[0] > 15 && x[1] > .5 && x[1] < x[0] / 2) && mi(asof().slice(0, 7)) - mi(TGT0.m) < 12 ? `${+TGT0.m.slice(5)}월 말보다 주가는 ${k.map((x) => `${n(x[0], 0)}%`).join('와 ')} 내렸지만 목표주가 평균은 ${k.map((x) => `${n(x[1], 0)}%`).join('와 ')}만 낮아져, 둘의 차이만 보고 싸다고 판단하기는 어렵습니다. ` : ''; };
// 증권사별 전망은 한 달에 한 번 모은다. 마지막 보고서가 나온 지 7일이 지나면 언제까지의 한 달인지 적는다
const brkEnd = () => D('brokers').map((r) => r.asof).sort().pop(), monOld = () => !!brkEnd() && late7(brkEnd()), monAvg = () => (monOld() ? `${md(brkEnd())}까지 한 달 평균` : '최근 한 달 평균'), monOut = () => (monOld() ? `${md(brkEnd())}까지 한 달 동안 나온` : '최근 한 달에 나온');
const nandC = () => last(D('contract_chg').filter((x) => num(x.nand)));
Object.assign(T, {
  checked: () => { const k = CHK[panel().id], d = k && checkedOn(k[0]); return d ? `${k[1]} ${md(d)}에 확인했습니다. 한 달에 한 번, 그리고 분기 실적이 나온 뒤에 다시 확인합니다.` : ''; },
  // 두 지표의 분기 변화가 회사가 발표한 D램 가격과 같은 방향이었는지 센 값(2022년 3분기~2026년 3분기 가운데 회사 발표를 확인한 10개 분기)
  dirwhy: () => (pick.dir === 'dram' ? '2022년 3분기부터 2026년 3분기 사이에 회사가 발표한 D램 판매가격을 확인한 10개 분기와 비교했습니다. 같은 방향으로 움직인 분기는 수출물가가 10번, 모듈 수출 단가가 9번이었습니다.' : ''),
});
Object.assign(V, {
  // 지표마다 먼저 보는 곳과 나오는 때: 누르지 않아도 모두 보이게 적는다
  guide(box) {
    const K = [['반도체 계약가', '소비자용과 구형 제품의 가격 방향', '산업통상부 수출입 동향, 트렌드포스 집계', '매월 1일과 마지막 영업일'], ['서버용 D램 모듈의 계약가', '서버용 가격의 방향', '차이나플래시마켓(CFM) 집계', '매월 둘째 주'], ['반도체 수출액', '이번 분기 매출의 방향', '산업통상부와 관세청', '매월 1일, 11일, 21일'], ['품목별·시군별 수출', '단가의 흐름과 물량, 회사별 매출', '관세청 수출입무역통계', '매월 15일 무렵'], ['수출물가, 재고와 출하, 장비 수입', '가격 국면, 재고 부담, 앞으로의 공급', '한국은행과 국가데이터처', '매월 중순과 하순'], ['분기 실적', '이익과 다음 분기 출하', '회사 공시', '1월, 4월, 7월, 10월'], ['배당과 자사주', '주주에게 돌려주는 금액', '회사 공시', '발표가 있을 때'], ['컨센서스와 평균 목표주가', '시장의 실적 기대', '에프앤가이드 집계', '영업일마다'], ['분기 계약가 전망', '다음 분기의 판매 단가', '트렌드포스 전망', '보통 월말과 분기 말'], ['빅테크 투자 전망, 데이터센터 착공', '1~2년 뒤의 서버 수요', '블룸버그 컨센서스와 클린뷰 집계(보도)', '새 집계가 보도될 때'], ['종가와 환율', '주가 수준', '마감 기사 두 건 이상', '영업일마다'], ['현물가(보조)', '유통 시장의 수급과 계약가의 방향', '트렌드포스 집계, 기업용 SSD는 게이츠할스(독일)', '영업일마다, 기업용 SSD는 보름마다']];
    const L = [['house', '증권사별 전망', '전망의 폭과 목표주가', '증권사 보고서 원문과 언론 보도'], ['hbm', 'HBM과 점유율', '업체별 판매 비중의 변화', '카운터포인트리서치, 트렌드포스 등'], ['fab', '공장 일정과 생산능력', '1~4년 뒤의 공급', '회사 발표와 언론 보도'], ['demand', '수급 전망과 수요', '수요와 공급 가운데 무엇이 더 빨리 느는지', '조사업체와 증권사(보도), 미국 인구조사국, 난야와 TSMC'], ['peer', '다른 업체의 실적과 빅테크 투자', '업황과 AI 투자의 흐름', '회사 공시'], ['pay', '환원 제도와 외국인 매매', '환원에 영향을 주는 조건', '법령, 회사 공시, 언론 보도'], ['price', '512Gb 낸드와 기업용 SSD의 계약가', '현물가와의 차이, 서버용 낸드의 방향', '카운터포인트리서치, 언론 보도와 업체 발표']].map(([k, ...r]) => [...r, checkedOn(k) ? md(checkedOn(k)) : '–']);
    const list = (v, w) => (box.clientWidth >= 640 ? table([['자료'], ['알 수 있는 것'], ['먼저 보는 곳'], [w]], v.map((r) => [b(r[0]), ...r.slice(1)]), {w: [27, 25, 29, 19]}) : E('ul', 'whr', v.map((r) => E('li', '', b(r[0]), E('span', '', r[1]), E('span', 'k', '먼저 보는 곳'), E('span', '', r[2]), E('span', 'k', w), E('span', '', r[3])))));
    box.replaceChildren(E('h3', 'big3', '갱신할 때마다 확인하는 자료'), E('p', 'd', '신호, 이익 예측, 주가 계산에 쓰는 자료입니다. 평일 아침과 저녁, 토요일 아침에 확인하고, 오전에 수출이나 두 회사의 실적이 발표되는 날에는 점심에도 확인합니다. 새 값이 나왔을 때만 바꿉니다.'), list(K, '나오는 때'), E('h3', 'big3 gap28', '한 달에 한 번 확인하는 자료'), E('p', 'd', '분기 실적이 나온 뒤에도 한 번 더 확인합니다. 그 사이에 나온 새 전망은 뉴스 화면에만 나옵니다.'), list(L, '마지막 확인'));
  },
});
// ---------- 계약가와 현물가: 같은 제품끼리 달러로 비교한다 ----------
// 서버용 D램은 DDR5 모듈 32GB, 서버용 낸드는 기업용 SSD 7.68TB(현물가는 온라인 최저가), 소비자용 D램은 DDR5 칩 16Gb, 소비자용 낸드는 512Gb 칩(웨이퍼 거래)이다. 그림은 네 제품 모두 2025년 1월(T0)부터 그린다
const T0 = '2025-01', PAIR = {
  srv: {t: '서버용 D램', u: 'DDR5 모듈 32GB', one: '서버용 DDR5 모듈(RDIMM) 32GB 한 개의 가격', key: 'rdimm', d: 0},
  essd: {t: '서버용 낸드', u: '기업용 SSD 7.68TB', one: '기업용 SSD(PCIe 4.0) 7.68TB 한 개의 가격', d: 0},
  dram: {t: '소비자용 D램', u: 'DDR5 칩 16Gb', one: 'DDR5 16Gb 칩 한 개의 가격', key: 'ddr5', d: 2},
  nand: {t: '소비자용 낸드', u: '512Gb 칩', one: '웨이퍼 상태로 거래되는 낸드 512Gb 칩 한 개의 가격', key: 'tlc', d: 2},
};
// 자동 갱신이 모으기 전의 보도값: [달 또는 날짜, 달러, 매체, 어림값이면 1, 적는 때]. 숫자를 고치면 check/fixed.py가 근거를 다시 묻는다. 새 달의 값은 자료 표(pairc, spot, essd)에 쌓이므로 여기에 더하지 않는다
const PRESS = {fs: ['퓨전월드와이드(미국 유통사)', 'https://info.fusionww.com/blog/the-greensheet-september-2026'], b5: ['트렌드포스', 'https://www.trendforce.com/presscenter/news/20250709-12638.html'], ec: ['유럽중앙은행', 'https://www.ecb.europa.eu/stats/policy_and_exchange_rates/euro_reference_exchange_rates/html/eurofxref-graph-usd.en.html'], m1: ['메리츠증권(2025년 2월 28일)', 'https://t.me/meritz_research/39941'], m2: ['메리츠증권(2025년 4월 1일)', 'https://t.me/meritz_research/40154'], ed: ['이데일리', 'http://www.edaily.co.kr/news/newspath.asp?newsid=03811366642107256'], it: ['IT조선', 'https://it.chosun.com/news/articleView.html?idxno=3000000000634'], np: ['뉴스핌', 'https://www.newspim.com/news/view/20251106001290'], ns: ['뉴시스', 'https://www.newsis.com/view/NISX20251119_0003409605'], td: ['트렌드포스', 'https://datatrack.trendforce.com/Chart/content/4694/mainstream-dram-spot-price'], t1: ['트렌드포스', 'https://www.trendforce.com/news/2026/03/18/insights-memory-spot-price-update-dram-spots-pause-amid-samsungs-march-ddr4-freeze/'], t2: ['트렌드포스', 'https://www.trendforce.com/news/2026/03/25/insights-memory-spot-price-update-dram-spot-momentum-constrained-as-march-contracts-hold-ddr4-weakest/'], t3: ['트렌드포스', 'https://www.trendforce.com/news/2026/09/09/insights-memory-spot-price-update-ddr4-mainstream-prices-rise-1-78-on-2gx8-orders-ddr5-demand-remains-limited/'], t4: ['트렌드포스', 'https://www.trendforce.com/news/2026/09/16/insights-memory-spot-price-update-dram-spot-cools-as-ddr5-inquiries-slow-2gx8-ddr4-prices-retreat/'], t5: ['트렌드포스', 'https://www.trendforce.com/news/2026/10/07/insights-memory-spot-price-update-dram-spot-largely-sideways-as-holidays-month-end-effects-weigh'], tn: ['테크뉴스(대만)', 'https://technews.tw/2026/10/12/ssd-prices-rise-for-sixth-straight-quarter-hit-record-high/'], tq: ['테크뉴스(대만)', 'https://technews.tw/2026/12/11/ssd-prices-rise-for-seven-consecutive-quarters/'], dg: ['디지타임스(대만)', 'https://www.digitimes.com.tw/tech/dt/n/shwnws.asp?id=0000759381_YGT4O3TV7IU2Y026J3ZEV']};
// 증권사 보고서의 달별 값. 배열의 마지막 값이 end의 달이고, lo보다 앞선 달은 보고서의 그림에서 읽은 어림값이다
// 키움증권이 2026년 5월 11일에 낸 '[Apr. 26] 메모리 반도체 산업 동향': 2025년 4월부터는 표 'DRAM 및 NAND 가격 추이(단위: USD, 자료: Trendforce)', 2025년 1~3월은 첫 쪽의 그림 'PC DRAM 가격 추이'(1Gb 값의 16배)와 'NAND Wafer 가격 추이'에서 옮겼다
// c와 c64는 고정가격(DDR5 RDIMM 32GB와 64GB, TLC 512Gb), s는 현물가(TLC 512Gb, DDR5 16Gb)이며 현물가는 언론에 나온 값이 없는 달에만 쓴다
const KW = {
  src: ['키움증권 보고서', 'https://file.alphasquare.co.kr/media/pdfs/market-report/%EB%B0%98%EB%8F%84%EC%B2%B4_Apr.20260511%ED%82%A4%EC%9B%80%EC%A6%9D%EA%B6%8C'],
  end: '2026-04', lo: '2025-04',
  c: {srv: [127, 130, 134, 140, 143, 146, 180, 225, 270, 427, 439, 451, 648], nand: [2.5, 2.5, 2.7, 3, 3.1, 3.1, 3.3, 3.4, 3.5, 5.1, 8.5, 12.2, 16.1, 20, 23.7, 24.9]},
  c64: [260, 262, 265, 268, 270, 272, 338, 425, 512, 807, 829, 851, 1223],
  s: {nand: [2.4, 2.4, 2.5, 2.8, 2.7, 2.7, 2.7, 2.8, 2.9, 3.9, 7.1, 10.5, 15, 18, 22.5, 21.2], dram: [4.7, 4.8, 5.1, 5.4, 5.5, 5.8, 6.1, 6.1, 6.5, 10.3, 23.2, 27, 34.3, 38.2, 39, 37.8]},
};
// 서버용 D램 32GB 모듈의 현물가: SK증권이 2026년 10월 16일에 낸 보고서의 그림 'DDR5 RDIMM 32GB 현물, 고정가격 및 현물 프리미엄 추이'(자료: DRAMeXchange)에서 달마다의 평균을 읽었다. 200달러 아래는 계약가에 차이율을 곱해 5달러 단위로, 그 위는 선의 높이를 10달러 단위로 적었다
const SKS = {
  src: ['SK증권 보고서', 'https://consensus.hankyung.com/analysis/downpdf?report_idx=653033'],
  end: '2026-07', lo: '2026-08',
  s: {srv: [130, 130, 130, 135, 140, 145, 145, 145, 155, 210, 340, 430, 680, 880, 920, 960, 1020, 1300, 1530]},
};
const repM = (o, v) => (v || []).map((x, i) => { const m = M.shift(o.end, i - v.length + 1); return {m, v: x, about: m < o.lo, src: [o.src]}; });
const OLDC = {
  srv: [['2025-01', 133, 'm1', 1], ['2025-02', 129, 'm1', 1], ['2025-03', 127, 'm2', 1]],
};
const OLDS = {
  srv: [['2026-11-09', 1950, 'it', 0, '2026년 11월 초']],
  dram: [['2026-06-02', 42.57, 'td'], ['2026-07-02', 47, 'td', 1, '2026년 7월 초'], ['2026-08-27', 54, 'td']],
  nand: [['2025-11-04', 5.51, 'np'], ['2025-11-18', 7.421, 'ns'], ['2026-03-16', 23, 't1'], ['2026-03-23', 22.834, 't2'], ['2026-09-07', 20.146, 't3'], ['2026-09-14', 20.083, 't4'], ['2026-10-05', 18.833, 't5']],
};
// 기업용 SSD 7.68TB의 현물가 자리에 쓰는 값: 독일의 가격 비교 사이트 게이츠할스가 날마다 기록하는 삼성전자 PM9A3(PCIe 4.0, 부품 번호 MZQL27T6HBLA-00A07)의 온라인 최저가이다. 조사기관의 시세(CFM)는 최근 반년 치만 공개되어, 2025년부터 빠짐없이 있는 이 값을 쓴다
// eur은 보름마다(1~15일, 16일~말일)의 가운데 값(유로, 부가세 19% 포함)으로, 2026년 12월 31일에 그림에서 읽었다. fx는 유럽중앙은행 기준환율의 월평균(1유로에 몇 달러). 달러는 부가세를 빼고 환율을 곱해 10달러 단위로 적는다. 그 뒤의 값은 자동 갱신이 essd 표에 넣는다(k는 sp)
const GH = {
  src: ['게이츠할스(독일)', 'https://geizhals.de/?phist=2464263&age=9999'], from: '2025-01', vat: 1.19,
  eur: [1040, 998, 1008, 956, 950, 944, 897, 892, 864, 844, 844, 844, 814, 815, 805, 804, 777, 792, 844, 1071, 1206, 1353, 1392, 1422, 1429, 1487, 1487, 3468, 3289, 3496, 3486, 3352, 3287, 3139, 3287, 3068, 3345, 3345, 3491, 3491, 3520, 3521, 3501, 3335, 3240, 3325, 3129],
  fx: [1.0354, 1.0413, 1.0807, 1.1214, 1.1278, 1.1516, 1.1677, 1.1631, 1.1732, 1.1630, 1.1560, 1.1709, 1.1738, 1.1824, 1.1558, 1.1706, 1.1673, 1.1518, 1.1417, 1.1593, 1.1513, 1.1202, 1.1064, 1.0760],
};
// 기업용 SSD 7.68TB의 계약가를 달러로 공개하는 곳이 없어 계산한다. 2026년 3분기의 평균 가격(1GB에 0.503달러)을 7.68TB로 바꾸고, 카운터포인트리서치가 공개한 7.68TB 제품의 분기 변동률(essd 표의 ct)로 앞뒤 분기를 구한다. 2025년 3분기는 1년 변화율(428%)로, 그 앞의 두 분기(pre: 다음 분기까지 오른 폭)는 트렌드포스의 분기 전망(3분기 5~10% 상승의 가운데 값, 2분기 보합)으로 구한다
const SSD = {q: '2026Q3', gb: .503, cap: 7680, yoy: 428, pre: [['2025Q2', 7.5], ['2025Q1', 0]]}, midQ = (q) => +q.slice(0, 4) * 12 + (+q[5] - 1) * 3 + 1.5, qm = (q, i) => `${q.slice(0, 4)}-${String((+q[5] - 1) * 3 + 1 + i).padStart(2, '0')}`;
const ssdC = () => {
  const t = [...D('essd')].filter((r) => r.k === 'ct').sort(by('quarter')), i = t.findIndex((r) => r.quarter === SSD.q); if (i < 0) return []; const at = new Map([[SSD.q, SSD.gb * SSD.cap], [M.step(SSD.q, -4), SSD.gb * SSD.cap / (1 + SSD.yoy / 100)]]);
  for (let j = i; j >= 0 && (j === i || t[j].quarter === M.step(t[j + 1].quarter, -1)); j--) at.set(M.step(t[j].quarter, -1), at.get(M.step(t[j].quarter, -1)) || at.get(t[j].quarter) / (1 + t[j].chg / 100));
  for (let j = i + 1; j < t.length && t[j].quarter === M.step(t[j - 1].quarter, 1); j++) at.set(t[j].quarter, at.get(t[j - 1].quarter) * (1 + t[j].chg / 100));
  SSD.pre.forEach(([q, g]) => { const v = at.get(M.step(q, 1)); if (v && !at.has(q)) at.set(q, v / (1 + g / 100)); });
  return [...at].sort((a, z) => (a[0] < z[0] ? -1 : 1)).map(([q, v]) => ({q, m: qm(q, 0), e: qm(q, 2), v: Math.round(v / 10) * 10, x: Math.max(midQ(q), mi(T0) + .1), about: true, src: last(t).src}));
};
// 계약가 한 달치. about은 기사에 어림한 값만 나온 달이다. 서버용은 매달 둘째 주에, 나머지는 월말에 집계된다
const pairC = (k) => (k === 'essd' ? ssdC() : k === 'dram' ? [...D('contract')].filter((r) => num(r.ddr5)).sort(by('month')).map((r) => ({m: r.month, v: r.ddr5, x: mi(r.month) + .97})) : [...D('pairc')].filter((r) => r.k === k).sort(by('month')).map((r) => ({m: r.month, v: r.v, about: !!r.about, guess: !!r.guess, src: r.src, x: r.day ? mday(day(r.day)) : mi(r.month) + (k === 'srv' ? .35 : .97)})));
const oldS = (k) => (OLDS[k] || []).map(([d, v, o, a, w]) => ({d, v, x: mday(day(d)), o: PRESS[o][0], u: PRESS[o][1], about: !!a, w}));
// 기업용 SSD의 현물가: 지난 값(GH)에 자동 갱신이 보름마다 넣는 값(essd 표, k는 sp)을 잇는다. 보름의 가운데(8일, 23일) 자리에 그린다
const ssdS = () => {
  const row = (m, h, v, s) => { const d = `${m}-${h === 1 ? '08' : '23'}`; return {d, m, v, x: mday(day(d)), o: s[0], u: s[1], about: true, w: `${ym(m)} ${h === 1 ? '전반' : '후반'}`}; };
  const v = [...D('essd')].filter((r) => r.k === 'sp').map((r) => row(r.month, +r.id.slice(-1), r.px, r.src[0])), has = new Set(v.map((r) => r.d));
  return [...GH.eur.map((e, i) => row(M.shift(GH.from, i >> 1), i % 2 + 1, Math.round(e / GH.vat * GH.fx[i >> 1] / 10) * 10, GH.src)).filter((r) => !has.has(r.d)), ...v].sort((p, q) => p.x - q.x);
};
// 중국 조사기관 CFM이 달마다 공개하는 같은 용량의 유통 시세(essd 표, k는 cf). 그림에는 넣지 않고 출처 설명에서 견준다
const cfS = () => [...D('essd')].filter((r) => r.k === 'cf').sort(by('month'));
// 기업용 SSD의 현물가가 한 번에 가장 크게 뛴 때(앞 값의 1.8배 이상)와, 그 뒤에 계약가가 그 값을 넘은 첫 분기
const leapOf = () => {
  const s = lineS('essd'), j = s.slice(1).map((x, i) => ({x, r: x.v / s[i].v})).reduce((a, z) => (!a || z.r > a.r ? z : a), null); if (!j || j.r < 1.8) return null;
  const c = lineC('essd').find((y) => mi(y.m) + 3 > mi(j.x.d) && y.v > j.x.v); return c ? {x: j.x, c} : null;
};
const pairS = (k) => { if (k === 'essd') return ssdS(); const q = PAIR[k].key; return [...D('spot')].filter((r) => num(r[q])).sort(by('date')).map((r) => ({d: r.date, v: r[q], x: mday(day(r.date)), o: r[`${q}_outlet`] || r.outlet, u: r[`${q}_url`] || r.url})); };
// 그림에 넣을 두 줄: 자료 표의 값에 보고서의 달별 값(KW, SKS)과 지난 보도값을 더한다
const kwC = (k) => repM(KW, KW.c[k]).map((r) => ({...r, x: mi(r.m) + .97}));
const lineC = (k) => { const v = pairC(k), new0 = (L, w) => { const has = new Set(w.map((r) => r.m)); return L.filter((r) => !has.has(r.m)); }, own = new0(kwC(k), v), old = (OLDC[k] || []).map(([m, u, o, a]) => ({m, v: u, x: mi(m) + (k === 'srv' && m > KW.end ? .35 : .97), about: !!a, src: [PRESS[o]]})); return [...own, ...new0(old, [...own, ...v]), ...v].filter((r) => (r.e || r.m) >= T0).sort((p, q) => p.x - q.x); };
const lineS = (k) => {
  if (k === 'essd') return ssdS(); const v = pairS(k), has = new Set(v.map((r) => r.d)), L = [...oldS(k).filter((r) => !has.has(r.d)), ...v], ms = new Set(L.map((r) => r.d.slice(0, 7)));
  return [...[...repM(KW, KW.s[k]), ...repM(SKS, SKS.s[k])].filter((r) => !ms.has(r.m)).map((r) => ({d: `${r.m}-15`, v: r.v, x: mi(r.m) + .5, o: r.src[0][0], u: r.src[0][1], w: ym(r.m), about: r.about})), ...L].filter((r) => r.d.slice(0, 7) >= T0).sort((p, q) => p.x - q.x);
};
// gap: 마지막 현물가가 마지막 계약가보다 몇 % 높은지. 계약가가 두 달(분기마다 나오는 기업용 SSD는 넉 달) 넘게 앞선 값이면 비교하지 않는다. 기업용 SSD는 현물가가 100일 넘게 새로 나오지 않아도 비교하지 않는다. top: 최근 6개월 가운데 현물가가 계약가보다 가장 높았던 날
const pairOf = (k) => {
  const c = pairC(k), s1 = pairS(k), z = last(c), x = last(s1), p = c[c.length - 2]; if (!z || !x) return null;
  const at = (q) => { const r = c.filter((y) => mi(y.m) <= mi(q.d)).pop(); return r ? {...q, g: (q.v / r.v - 1) * 100, about: r.about || q.about} : null; }, L = s1.map(at).filter((q) => q && daysOld(q.d) - daysOld(x.d) <= 183);
  return {k, c, s: s1, z, x, mom: p && mi(z.m) - mi(p.m) === 1 ? (z.v / p.v - 1) * 100 : null, rough: !!(p && (z.about || p.about)), way: p ? (z.v / p.v > 1.005 ? 1 : z.v / p.v < .995 ? -1 : 0) : 0, gap: mi(x.d) - mi(z.e || z.m) <= (k === 'essd' ? 4 : 2) && (k !== 'essd' || daysOld(x.d) <= 100) ? (x.v / z.v - 1) * 100 : null, top: L.length ? L.reduce((a, r) => (r.g > a.g ? r : a)) : null};
};
// 소비자용 D램(DDR5 16Gb 칩)의 계약가가 가장 최근 달에 전월보다 내렸으면 그 달과 값, 전월 값, 내린 폭(%)을 돌려준다. 두 달 넘게 지난 값이면 말하지 않는다. 계약가가 현물가를 따라 내리기 시작했는지를 여러 화면이 함께 쓴다
const chipDn = () => { const q = pairOf('dram'); return q && q.way < 0 && num(q.mom) && mi(asof().slice(0, 7)) - mi(q.z.m) <= 2 ? {m: q.z.m, v: q.z.v, p: q.c[q.c.length - 2].v, g: -q.mom, x: q.x} : null; };
// 소비자용 낸드(512Gb)의 새 계약가를 확인하지 못한 동안 트렌드포스가 밝힌 방향(pxfact의 nandc). 마지막 계약가보다 새것이고 100일 안의 것일 때만 쓴다
const nandFact = () => { const f = one('pxfact', (x) => x.id === 'nandc'), q = pairOf('nand'); return f && q && f.asof.slice(0, 7) > q.z.m && daysOld(f.asof) <= 100 ? f : null; };
// 다음 계약가를 읽는 법. [지금 값보다 낮아지지 않으면, 낮으면]. 이번 달에 내렸는지, 최근 1년 안에 내린 달이 있었는지에 따라 말이 달라진다
const chipRead = () => { const v = [...D('contract')].filter((r) => num(r.ddr5)).sort(by('month')).slice(-13), dn = v.slice(1).map((r, i) => r.ddr5 < v[i].ddr5 * .995); return last(dn) ? ['하락이 멈춘 것입니다.', '하락이 이어지는 것입니다.'] : dn.some(Boolean) ? ['다시 내리지는 않은 것입니다.', '다시 내리기 시작한 것입니다.'] : ['계약가는 아직 꺾이지 않은 것입니다.', '이번 상승기에 처음 내리는 것입니다.']; };
// 현물가 신호는 계약가가 전월보다 내린 달에는 내리기 전 계약가와 견준다(r8.py의 signals와 같은 기준). 그런 달에는 어느 계약가와 견주는지와, 가격 화면에 적힌 새 계약가와의 차이를 함께 적는다
const spotNote = () => { const z = chipDn(), h = sigOf('고점', 'spot'); if (!z || !h || h.wait) return ''; const g = (z.x.v / z.v - 1) * 100; return `계약가가 ${mon(z.m)}에 ${dol(z.p)}달러에서 ${dol(z.v)}달러로 내려, 내리기 전 계약가와 비교합니다. 새 계약가${near0(g) ? '와는 거의 같습니다' : `보다는 ${n(Math.abs(g))}% ${g > 0 ? '높습니다' : '낮습니다'}`}.`; };
// 서버용 현물가가 최근 여섯 달의 최고에서 지금까지 몇 % 달라졌는지
const srvMove = () => { const q = pairOf('srv'); if (!q) return null; const top = q.s.filter((x) => daysOld(x.d) - daysOld(q.x.d) <= 183).reduce((m, x) => (x.v > m.v ? x : m), q.x); return top === q.x ? null : {q, top, w: (q.x.v / top.v - 1) * 100}; };
// 현물가가 한 달쯤 전(25~60일 전의 마지막 보도)보다 몇 % 달라졌는지
const spotMove = (k) => { const q = pairOf(k), y = q && q.s.filter((r) => { const g = daysOld(r.d) - daysOld(q.x.d); return g >= 25 && g <= 60; }).pop(); return y ? (q.x.v / y.v - 1) * 100 : null; };
// c: 제품별 계약가의 방향, cw와 sw: D램 두 제품이 같은 방향일 때의 계약가와 현물가의 방향(다르면 0)
const pxWay = () => { const g0 = one('gap'), c = Object.fromEntries(['srv', 'dram', 'nand'].map((k) => [k, (pairOf(k) || {way: plus(k === 'nand' ? nandC().nand : g0.mom)}).way])), m = ['srv', 'dram'].map(spotMove); return {c, cw: c.srv === c.dram ? c.dram : 0, sw: m.every((x) => num(x) && x <= -3) ? -1 : m.every((x) => num(x) && x >= 3) ? 1 : 0}; };
// 기업용 SSD: px는 30TB 제품의 분기별 시세(달러), ct는 7.68TB 제품의 계약가가 전 분기보다 달라진 폭(%)
const ssdOf = () => {
  const f = (k) => [...D('essd')].filter((r) => r.k === k).sort(by('quarter')), p = f('px'), z = last(p), [w, y] = [p[p.length - 3], p[p.length - 2]], c = (a, x) => (a.px / x.px - 1) * 100; if (!y) return null;
  return {p, z, y, c: f('ct'), chg: c(z, y), was: w ? c(y, w) : 1, ago: p.find((r) => r.quarter === M.step(z.quarter, -4))};
};
const qn = (r) => `${r.quarter[5]}분기`;
// 달러 값은 보도된 자릿수대로 적는다. 기업용 SSD는 두 값이 모두 어림값이므로 10% 안의 차이는 비슷한 것으로 본다
const dolx = (v) => n(v, [0, 1].find((d) => Math.abs(v - +v.toFixed(d)) < 1e-9) ?? 2), usd = (k, r) => `${r.about ? '약 ' : ''}${dolx(r.v)}달러`, near0 = (g) => Math.abs(g) < .5, nearK = (k, g) => Math.abs(g) < (k === 'essd' ? 10 : .5), mon = (m) => `${+m.slice(5, 7)}월`, cMon = (r) => (r.q ? `${r.q[5]}분기` : mon(r.m)), cYear = (r) => (r.q ? Q(r.q) : ym(r.m)), dayS = (r) => (r.w ? r.w.replace(/^\d{4}년 /, '') : md(r.d));   // 달로만 나온 값에는 날짜를 적지 않는다
const two2 = (v) => (v.length > 1 ? `${josa(v[0], '과', '와')} ${v.slice(1).join(', ')}` : v[0]).replace(/소비자용 D램과 소비자용 낸드/, '소비자용 D램과 낸드');
const srcsOf = (L) => L.flatMap(([t, S1], i) => [i ? ', ' : '', `${t} `, ...cites(S1)]);
// PC용 SSD 256GB의 계약가. 일본 니혼게이자이신문이 분기마다 조사한 값을 옮긴 보도이다: [분기, 달러, 매체]. 새 분기는 essd 표(k는 pc)에서 읽는다
const PCSSD = [['2025Q3', 33.3, 'tn'], ['2026Q2', 111.8, 'dg'], ['2026Q3', 134.2, 'tn'], ['2026Q4', 147.6, 'tq']];
const pcR = () => { const v = [...D('essd')].filter((r) => r.k === 'pc').map((r) => ({q: r.quarter, v: r.px, src: r.src[0]})), has = new Set(v.map((r) => r.q)); return [...PCSSD.filter((r) => !has.has(r[0])).map(([q, x, o]) => ({q, v: x, src: PRESS[o]})), ...v].sort((a, z) => (a.q < z.q ? -1 : 1)).slice(-4); };
Object.assign(T, {
  // 큰 문장은 D램 계약가와 현물가의 방향을 견준다. 두 제품 가운데 하나만 계약가가 현물가를 따라갔으면 그 차이를 적고, 현물가가 뚜렷하게 움직이지 않았으면 계약가의 방향만 적는다. 낸드의 계약가가 두 달 이상 지난 값이면 제목에 쓰지 않는다
  price: () => {
    const {c: w, cw, sw} = pxWay(), a = w.dram, z = w.nand, nd = pairOf('nand'), far = nd && mi(asof().slice(0, 7)) - mi(nd.z.m) >= 2, end = (x) => (x > 0 ? '올랐습니다' : x < 0 ? '내렸습니다' : '그대로입니다'), and = (x) => (x > 0 ? '올랐고' : x < 0 ? '내렸고' : '그대로이고');
    if (w.srv === a && sw) return cw === sw ? `D램 계약가와 현물가가 함께 ${sw > 0 ? '오르고' : '내리고'} 있습니다` : `D램 계약가는 ${cw > 0 ? '아직 오르지만' : cw < 0 ? '내렸지만' : '그대로이지만'}, 현물가는 먼저 ${end(sw)}`;
    if (w.srv !== a && sw && (w.srv === sw || a === sw)) { const [p, q] = a === sw ? ['소비자용', '서버용'] : ['서버용', '소비자용']; return `${p} D램은 계약가까지 ${sw < 0 ? '내렸고' : '올랐고'}, ${q}은 현물가만 ${end(sw)}`; }
    if (far) return w.srv !== a ? `서버용 D램 계약가는 ${and(w.srv)}, 소비자용은 ${end(a)}` : `D램 계약가는 서버용과 소비자용이 모두 ${end(a)}`;
    if (w.srv !== a) return a === z ? `서버용 D램 계약가는 ${and(w.srv)}, 소비자용 D램과 낸드는 ${end(a)}` : `계약가는 서버용 D램이 ${and(w.srv)}, 소비자용 D램은 ${and(a)}, 낸드는 ${end(z)}`;
    if (a === z) return `D램과 소비자용 낸드의 계약가가 모두 ${end(a)}`;
    return a > 0 && z < 0 ? 'D램 계약가는 아직 오르지만, 소비자용 낸드는 내렸습니다' : a < 0 && z > 0 ? 'D램 계약가는 내렸지만, 소비자용 낸드는 올랐습니다' : `D램 계약가는 ${and(a)}, 소비자용 낸드는 ${end(z)}`;
  },
  // 두 값을 견주는 까닭을 먼저 적고, 그림에 나오지 않는 변화를 덧붙인다
  pricelead: () => {
    const {c, cw, sw} = pxWay(), v = srvMove(), z = pairOf('nand'), dn = chipDn(), w = v && v.w <= -10 ? `${md(v.top.d)}보다 ${n(-v.w, 0)}% 내렸습니다.` : '', nd = cw >= 0 && sw && c.srv === c.dram && z && num(z.gap) && z.gap <= -.5 && z.way < 0;   // 제목에 낸드가 나올 때는 되풀이하지 않는다
    if (dn && c.srv >= 0 && sw < 0) return `소비자용 D램 계약가는 먼저 내린 현물가를 따라 ${mon(dn.m)}에 전월보다 ${n(dn.g)}% 내렸습니다.${w ? ` 서버용 D램 현물가도 ${w.replace('내렸습니다.', '내려')}, 다음 계약가를 확인해야 합니다.` : ''}`;
    return [cw < 0 && sw > 0 ? '현물가가 계약가보다 높아지면, 다음 계약가도 오르기 쉽습니다.' : cw < 0 ? '현물가가 계약가보다 낮은 동안에는 계약가가 더 내리기 쉽습니다.' : '현물가가 계약가보다 낮아지면, 다음 계약가도 내리기 쉽습니다.', nd ? `소비자용 낸드는 계약가가 이미 ${w ? `내렸고, 서버용 D램 현물가도 ${w}` : '내렸습니다.'}` : w && `서버용 D램 현물가는 ${w}`].filter(Boolean).join(' ');
  },
  pxcap: () => { const r = pairOf('essd'); return `단위: 달러. 계약가 옆의 %는 전월과 비교한 값입니다. 계약가는 대형 고객과 미리 정하는 가격이고, 현물가는 유통 시장에서 그날 거래되는 가격입니다. ${r && num(r.gap) ? '서버용 낸드의 계약가는 달러로 공개되지 않아 평균 가격과 변동률로 계산했고, 현물가는 온라인 상점의 최저가입니다.' : '서버용 낸드는 업체가 발표한 분기별 시세를 비교했습니다.'}`; },
  // 제목은 그림에서 읽을 수 있는 변화를 적고, 숫자는 아래 문장에 적는다
  conspx: () => {
    const k = pick.cpx, r = pairOf(k), t = PAIR[k].t; if (!r) return `${t}의 계약가와 현물가`; if (!num(r.gap)) return `${t} 계약가는 ${cMon(r.z)}에 ${usd(k, r.z)}였습니다`; const g = r.gap, top = r.top.g, sm1 = spotMove(k);
    if (r.way < 0 && num(r.mom) && num(sm1) && sm1 <= -3) return `${t} 계약가가 현물가를 따라 내렸습니다`;
    return nearK(k, g) ? `${t} 현물가가 계약가와 ${top - g >= 10 ? '비슷해졌습니다' : '거의 같습니다'}` : g > 0 ? (top - g >= 10 ? `${t} 현물가가 계약가에 가까워졌습니다` : `${t} 현물가가 계약가보다 높습니다`) : g <= -50 ? `${t} 현물가는 계약가의 절반도 안 됩니다` : top > .5 ? `${t} 현물가가 계약가보다 낮아졌습니다` : `${t} 현물가가 계약가보다 낮습니다`;
  },
  conscap: () => { const k = pick.cpx, r = pairOf(k), s0 = lineS(k)[0], y0 = T0.slice(0, 4); return `${PAIR[k].one}, 단위: 달러. 굵은 선이 계약가${r ? `(${cMon(r.z)}까지${k === 'essd' ? ', 계산한 값' : ''})` : ''}이고, 점선이 현물가${r ? `(${dayS(r.x)}까지)` : ''}입니다.${s0 && s0.d.slice(0, 4) > y0 ? ` ${y0}년의 현물가는 공개된 값을 찾지 못했습니다.` : ''}${k === 'essd' ? ' 조사기관의 현물 시세는 최근 반년 치만 공개되어, 온라인 상점의 최저가를 썼습니다.' : ''}`; },
  // 그동안 얼마나 올랐는지, 현물가와의 차이가 어떻게 바뀌었는지, 다음에 무엇을 확인할지
  consay: () => {
    const k = pick.cpx, r = pairOf(k); if (!r) return '두 값을 모두 확인하지 못했습니다.'; const L = lineC(k), a0 = L[0], z0 = r.z, hi = L.reduce((m, x) => (x.v > m.v ? x : m), a0), from = a0 && (a0.q ? a0.q === M.quarter(T0) : a0.m === T0), peak = from && r.way < 0 && hi !== z0 && hi !== a0, cAt = (x, y) => (x.m.slice(0, 4) === y.m.slice(0, 4) ? cMon(x) : cYear(x)), x0 = a0 ? z0.v / a0.v : 1;
    const s0 = peak ? `계약가는 ${cYear(a0)} ${usd(k, a0)}에서 ${cAt(hi, a0)} ${usd(k, hi)}까지 올랐고, ${cAt(z0, hi)}에는 ${usd(k, z0)}로 내렸습니다.` : from && !near0((x0 - 1) * 100) ? `계약가는 ${cYear(a0)} ${usd(k, a0)}에서 ${cAt(z0, a0)} ${usd(k, z0)}로 ${x0 >= 1.5 ? `${n(x0)}배가 되었습니다` : `${n(Math.abs(x0 - 1) * 100, 0)}% ${x0 > 1 ? '올랐습니다' : '내렸습니다'}`}.` : '';
    if (!num(r.gap)) return [s0, '계약가와 현물가는 두 달 넘게 떨어져 있어 비교하지 않았습니다.'].filter(Boolean).join(' '); const {gap: g, top: t} = r, a = n(Math.abs(g), 0), b1 = n(Math.abs(t.g), 0), ab = t.about ? '약 ' : '', az = r.x.about ? '약 ' : '', eq = nearK(k, g);
    // 기업용 SSD의 계약가는 분기가 끝난 뒤에 나오므로, 현물가가 더 새것이면 몇 분기의 계약가와 견주는지 적는다
    const d0 = dayS(r.x), up = (x) => (x > 0 ? '높았' : '낮았'), lq = k === 'essd' && mi(r.x.d) > mi(z0.e) ? `${cMon(z0)} 계약가` : '', s1 = eq ? (nearK(k, t.g) ? '' : `현물가가 계약가보다 ${dayS(t)}에는 ${ab}${b1}% ${up(t.g)}지만, ${d0}에는 ${lq ? `${lq}와 ` : ''}비슷해졌습니다.`) : t.d === r.x.d || near0(t.g) ? `현물가가 ${lq || '계약가'}보다 ${d0}에 ${az}${a}% ${up(g)}습니다.` : (t.g > 0) === (g > 0) ? `현물가가 계약가보다 ${dayS(t)}에는 ${ab}${b1}%, ${d0}에는 ${lq ? `${lq}보다 ` : ''}${az}${a}% ${up(g)}습니다.` : `현물가가 계약가보다 ${dayS(t)}에는 ${ab}${b1}% ${up(t.g)}고, ${d0}에는 ${lq ? `${lq}보다 ` : ''}${az}${a}% ${up(g)}습니다.`;
    const s4 = k === 'dram' && g <= -.5 && r.way >= 0 && one('pxfact', (x) => x.id === 'cross18') ? '2018년에는 현물가가 계약가보다 낮아지고 약 석 달 뒤에 계약가가 내렸습니다.' : '', e = k === 'essd' && leapOf(), top6 = Math.max(...r.s.filter((x) => daysOld(x.d) - daysOld(r.x.d) <= 183).map((x) => x.v)), lead = e && g <= -10 && r.x.v < top6 * .95;
    // 기업용 SSD는 현물가가 먼저 오르고 먼저 내린 것을 적는다
    const s2 = e ? `현물가는 ${e.x.w}에 ${usd(k, e.x)}로 먼저 뛰었고, 계약가는 ${e.c.q.slice(0, 4) === e.x.d.slice(0, 4) ? cMon(e.c) : cYear(e.c)}에 그보다 높아졌습니다.${lead ? ` 지금은 현물가가 먼저 내려, ${d0}에는 ${lq || '계약가'}보다 ${az}${a}% 낮습니다.` : ''}` : '';
    // 다음 달의 계약가가 이미 나왔을 때인데 새 값이 없으면, 기다리라고 적지 않고 확인하지 못했다고 적는다. 소비자용 낸드는 트렌드포스가 밝힌 방향을 적고, 그것도 없으면 같은 기간에 구형 제품의 계약가가 어떻게 되었는지 덧붙인다
    const more = r.way < 0 ? '하락이 이어지는 것입니다' : '계약가도 내리기 시작한 것입니다', late = k !== 'essd' && M.shift(r.z.m, 1) < asof().slice(0, 7), od = k === 'nand' && late ? D('contract').filter((x) => num(x.nand) && x.month >= r.z.m).sort(by('month')) : [], og = od.length > 1 && od[0].month === r.z.m ? (last(od).nand / od[0].nand - 1) * 100 : 0;
    const nf = k === 'nand' && nandFact(), s3 = late && nf ? `${mon(r.z.m)} 뒤의 계약가는 금액을 확인하지 못했습니다. ${nf.text}` : late ? `${mon(r.z.m)} 뒤의 계약가는 아직 확인하지 못했습니다.${near0(og) ? '' : ` 메모리카드에 쓰는 구형 낸드(128Gb)의 계약가는 ${mon(od[0].month)}부터 ${mon(last(od).month)}까지 ${n(Math.abs(og), 0)}% ${og < 0 ? '내렸습니다' : '올랐습니다'}.`}` : k === 'essd' ? `${M.step(z0.q, 1)[5]}분기 계약가의 변동률이 ${r.way < 0 ? '또 ' : ''}마이너스로 나오면 ${more}.` : `${mon(M.shift(r.z.m, 1))} 계약가가 ${usd(k, r.z)}보다 낮게 나오면 ${more}.`;
    // 계약가가 현물가를 따라 내린 달에는 그달의 계약가가 아니라 전월의 계약가와 견주어야 순서가 보인다
    const dn = k === 'dram' && chipDn(), hi6 = dn && dn.x.v < dn.p && r.s.filter((x) => daysOld(x.d) - daysOld(r.x.d) <= 183).reduce((m, x) => (x.v > m.v ? x : m), r.x), s5 = hi6 && hi6 !== r.x ? `현물가는 ${dayS(hi6)} ${usd(k, hi6)}에서 ${d0} ${usd(k, r.x)}로 먼저 내려, ${mon(M.shift(dn.m, -1))} 계약가인 ${dolx(dn.p)}달러보다 낮아졌습니다.` : '';
    return [s0, s2, lead || s5 ? '' : s1, s5, s4, s3].filter(Boolean).join(' ');
  },
  // 두 선이 각각 무엇이고 어디에서 나온 값인지 적는다
  consnote2: () => {
    const k = pick.cpx, r = pairOf(k), row = (t, ...x) => [E('dt', '', t), E('dd', '', ...x)], src = (...x) => [' 출처: ', ...x, '.'], uniq = (v) => v.filter((x, i) => v.findIndex((y) => y[1] === x[1]) === i); if (!r) return []; const C1 = lineC(k), S1 = lineS(k);
    if (k === 'essd') {
      const e = ssdOf(), f = one('pxfact', (x) => x.id === 'essd'), cf = cfS(), cz = last(cf), cy = cf.slice(-6).reduce((a, x) => (!a || x.px >= a.px ? x : a), null), cg = cz && cy ? (cz.px / cy.px - 1) * 100 : 0;
      const cs = cz ? ` 중국 조사기관 CFM이 집계한 같은 용량의 유통 시세는 ${ym(cz.month)} ${n(cz.px, 0)}달러${cz.px > r.x.v ? `로 이보다 높${cg < -3 ? `지만, ${mon(cy.month)}보다 ${n(-cg, 0)}% 내린 것은 같습니다` : '습니다'}` : '입니다'}.` : '';
      return [row('계약가', `달러로 공개된 값이 없어 계산했습니다. 반도체 유통사 퓨전월드와이드가 밝힌 2026년 3분기 기업용 SSD의 평균 가격(1GB에 ${SSD.gb}달러)을 7.68TB로 바꾸고, 카운터포인트리서치가 공개한 7.68TB 제품의 변동률로 다른 분기를 구했습니다. 2025년 1분기와 2분기는 조사기관 트렌드포스의 전망(2분기는 1분기와 비슷하고, 3분기는 5~10% 상승)으로 거슬러 계산했습니다. 제품과 고객에 따라 실제 계약가와 다를 수 있습니다.`, ...src(...cites([PRESS.fs, ...last(r.c).src, PRESS.ed, PRESS.b5]))), row('현물가', `독일의 가격 비교 사이트 게이츠할스가 날마다 기록하는 온라인 최저가입니다. 제품은 삼성전자의 PM9A3 7.68TB이고, 보름마다의 가운데 값에서 부가세 19%를 빼고 유럽중앙은행 환율로 바꿨습니다. 2026년 12월 전반까지는 그림에서 읽은 어림값입니다. 기업용 SSD는 대부분 견적으로 거래되고 파는 곳에 따라 값이 20% 넘게 다르므로, 높고 낮음보다 오르고 내리는 때를 봅니다.${cs}`, ...src(...cites(uniq([GH.src, PRESS.ec, ...(cz ? cz.src : [])])))), ...(e ? row('30TB 시세', `미국 저장장치 업체 브이듀라가 분기마다 발표합니다. ${qn(e.y)} ${n(e.y.px, 0)}달러, ${qn(e.z)} ${n(e.z.px, 0)}달러입니다.`, ...(f ? [` ${f.text}`] : []), ...src(...cites(uniq([...e.z.src, ...e.y.src])))) : [])];
    }
    const pre = uniq(C1.filter((x) => x.src && !r.c.some((y) => y.m === x.m)).flatMap((x) => x.src)), cs = r.c.filter((x) => x.src).slice(-4).reverse().map((x) => [mon(x.m), x.src]), ss = r.s.filter((x) => x.o && x.u).slice(-3).reverse().map((x) => [md(x.d), [[x.o, x.u]]]), p0 = S1.filter((x) => x.u && !r.s.some((y) => y.d === x.d)), ps = uniq(p0.map((x) => [new Set(p0.filter((y) => y.o === x.o).map((y) => y.u)).size > 1 ? `${+x.d.slice(0, 4)}년 ${md(x.d)} ${x.o}` : x.o, x.u])), mm = (f) => r.c.filter(f).map((x) => mon(x.m)).join('과 '), old = k === 'dram' && one('pxfact', (x) => x.id === 'cross18');
    const why = {
      srv: ['2026년 4월까지는 대만 조사기관 트렌드포스가 집계한 32GB 모듈의 고정가격이며, 키움증권이 2026년 5월에 낸 보고서에서 옮겼습니다. 이 보고서에 없는 2025년 1~3월은 메리츠증권이 공개한 64GB 모듈 계약가의 변동률로 계산했습니다. 2026년 5월부터는 중국 조사기관 CFM이 매달 둘째 주에 공개하는 계약 시세입니다. 초대형 고객은 이보다 싸게 삽니다.', '대만 조사기관 트렌드포스가 집계한 32GB 모듈의 값입니다. 2026년 7월까지는 SK증권이 2026년 10월에 낸 보고서의 그림에서 달마다의 평균을 읽은 어림값이고, 8월부터는 언론이 보도한 값입니다. 조사기관이 다르므로 계약가와 몇 % 정도의 차이에는 의미를 두지 않습니다.'],
      dram: ['D램익스체인지가 매달 말에 집계하고 산업통상부가 수출입 동향에 함께 적는 DDR5 16Gb 칩의 고정거래가격입니다.', '같은 칩의 현물가로, 같은 곳의 집계입니다. 트렌드포스의 화면과 언론 보도에서 옮겼고, 둘 다 없는 달은 키움증권 보고서에 실린 달별 값을 넣었고, 그중 2025년 1~3월은 보고서의 그림에서 읽은 어림값입니다.'],
      nand: ['트렌드포스가 집계한 512Gb 칩의 고정가격입니다. 2026년 4월까지는 키움증권이 2026년 5월에 낸 보고서에서 옮겼고, 그 뒤로는 언론에 어림한 값이 나온 달만 넣었습니다. 2025년 1~3월은 보고서의 그림에서 읽은 어림값입니다.', '트렌드포스가 집계한 512Gb 칩의 값입니다. 트렌드포스의 주간 글과 언론 보도에서 옮겼고, 둘 다 없는 달은 키움증권 보고서에 실린 달별 값을 넣었고, 그중 2025년 1~3월은 보고서의 그림에서 읽은 어림값입니다.'],
    }[k];
    return [row('계약가', why[0] + (k === 'nand' && mm((x) => x.guess) ? ` ${mm((x) => x.guess)} 값은 기사에 달이 적혀 있지 않아, 보고서가 나오기 바로 전에 집계된 달로 적었습니다.` : ''), ...src(...(cs.length ? srcsOf(cs) : [link('산업통상부', 'https://www.motir.go.kr/kor/article/ATCL3f49a5a8c/170869/view')]), ...(k === 'nand' && nandFact() ? [`, ${mon(r.z.m)} 뒤의 방향 `, ...cites(nandFact().src)] : []), ...(pre.length ? [', 지난 값 ', ...cites(pre)] : []))), row('현물가', why[1], ...src(...srcsOf(ss), ...(ps.length ? [', 지난 값 ', ...cites(ps)] : []))), k === 'nand' ? row('PC용 SSD', '일본 니혼게이자이신문이 분기마다 조사하는 TLC 256GB 제품의 대량 거래 가격을 옮긴 보도입니다.', ...src(...srcsOf(pcR().reverse().filter((x, i, L) => L.findIndex((y) => y.src[1] === x.src[1]) === i).map((x) => [`${x.q[5]}분기`, [x.src]])))) : [], old ? row('2018년', old.text, ...src(...cites(old.src))) : []];
  },
  // 그림 옆에 더하는 표: 서버용 D램은 용량별 차이, 서버용 낸드는 계약가의 변동률, 소비자용 낸드는 PC용 SSD의 계약가
  pcaph: () => { if (pick.cpx === 'nand') { const [y, z] = pcR().slice(-2); return `PC용 SSD의 계약가는 ${z.q[5]}분기에${z.v > y.v ? '도 올랐습니다' : z.v < y.v ? ' 내렸습니다' : ' 그대로입니다'}`; } const e = pick.cpx === 'essd' && ssdOf(), c = e ? e.c : [], z = last(c), y = c[c.length - 2]; return !e ? '용량별 차이' : !y ? '계약가의 변동률' : z.chg < -.5 ? '계약가도 내렸습니다' : z.chg < y.chg ? '계약가의 오름폭은 줄었습니다' : '계약가의 오름폭은 커졌습니다'; },
  capunit: () => (pick.cpx === 'essd' ? '7.68TB 제품의 계약가, 전 분기보다' : pick.cpx === 'nand' ? 'PC용 SSD 256GB 한 개의 계약가, 단위: 달러' : '단위: 달러'),
  capsay: () => {
    if (pick.cpx === 'nand') { const [y, z] = pcR().slice(-2), r = pairOf('nand'), g = (z.v / y.v - 1) * 100; return `칩의 계약가는 달마다, 완제품인 SSD의 계약가는 분기마다 정합니다. ${z.q[5]}분기 SSD 계약가는 ${y.q[5]}분기${near0(g) ? '와 같습니다' : `보다 ${n(Math.abs(g), 0)}% ${g > 0 ? '높습니다' : '낮습니다'}`}.${r && r.way < 0 && g > 0 && M.quarter(r.z.m) <= z.q ? ` ${mon(r.z.m)}에 내린 칩 값은 ${Q(M.step(z.q, 1))} SSD 계약가부터 반영될 수 있습니다.` : nandFact() && g > 0 && M.quarter(nandFact().asof.slice(0, 7)) <= z.q ? ` 내리기 시작한 칩 값은 ${Q(M.step(z.q, 1))} SSD 계약가부터 반영될 수 있습니다.` : ''}`; }
    const e = pick.cpx === 'essd' && ssdOf(), v = capRows().filter((r) => r.gb > 32), lo = v.filter((r) => r.z < -.5), hi = v.filter((r) => r.a > .5), nm = (L) => L.map((r) => `${r.gb}GB`).join('와 '); if (e) return `카운터포인트리서치가 공개한 변동률이며, 그림의 계약가를 계산하는 데 썼습니다.${e.c.length && last(e.c).chg >= 0 ? ` 다음에 발표될 ${qn({quarter: M.step(last(e.c).quarter, 1)})} 계약가까지 내리면, 현물가의 하락이 계약가로 이어진 것입니다.` : ''}`;
    return !v.length ? '' : lo.length && hi.length ? `${nm(lo)}는 현물가가 이미 계약가보다 낮고, ${nm(hi)}는 아직 높습니다. 용량이 큰 모듈부터 값이 약해졌습니다.` : lo.length ? '용량이 큰 모듈은 현물가가 모두 계약가보다 낮습니다.' : '용량이 큰 모듈도 현물가가 계약가보다 높습니다.';
  },
});
// 서버용 모듈의 용량별 차이. 64GB와 96GB의 현물가는 범위로 보도된다. 32GB 계약가와 같은 달의 값이 있을 때만 보여 준다
const capRows = () => { const r0 = pairOf('srv'), d = r0 && r0.z.m; return [...(r0 && num(r0.gap) ? [{gb: 32, c: r0.z.v, lo: r0.x.v, hi: r0.x.v, d: r0.x.d, a: r0.gap, z: r0.gap}] : []), ...[...D('paircap')].filter((r) => r.month === d).sort((x, y) => parseInt(x.size, 10) - parseInt(y.size, 10)).map((r) => ({gb: parseInt(r.size, 10), c: r.contract, lo: r.lo, hi: r.hi, d: r.spot_date, a: (r.lo / r.contract - 1) * 100, z: (r.hi / r.contract - 1) * 100, src: r.src}))]; };
Object.assign(V, {
  // 제품마다 두 값을 막대 한 쌍으로 그린다. 위가 기준, 아래가 견주는 값이고 오른쪽 위에 결론을 적는다. 네 제품의 모양이 모두 같아야 하므로 칸의 이름은 막대 옆에 적는다
  pxboard(box) {
    const e = ssdOf(), dir = (k, g) => (!num(g) || nearK(k, g) ? 'eq' : g > 0 ? 'up' : 'dn');
    const rows = ['srv', 'dram', 'nand', 'essd'].map((k) => {
      const q = PAIR[k], o = {k, t: q.t, u: q.u, L: []}, r = pairOf(k);
      // 기업용 SSD의 현물가가 오래되었으면 전처럼 30TB 제품의 분기별 시세를 견준다
      if (k === 'essd' && !(r && num(r.gap))) return e ? {...o, k: '', u: '기업용 SSD 30TB', g: e.chg, w: qn(e.y), L: [e.y, e.z].map((x) => [qn(x), x.px, n(x.px, 0), x.day ? `${mon(x.day)} 발표` : ''])} : o;
      if (!r) return o; const m = r.z.q ? [' 계산'] : !num(r.mom) ? [] : Math.abs(r.mom) < .05 ? [' 같음'] : r.rough ? [' ', E('span', r.way > 0 ? 'up' : r.way < 0 ? 'dn' : '', r.way > 0 ? '오름' : r.way < 0 ? '내림' : '비슷함')] : [' ', P(r.mom)];
      return {...o, g: r.gap, w: '계약가', L: [['계약가', r.z.v, `${r.z.about ? '약 ' : ''}${n(r.z.v, r.z.about ? 0 : q.d)}`, cMon(r.z), ...m], ['현물가', r.x.v, `${r.x.about ? '약 ' : ''}${n(r.x.v, q.d)}`, dayS(r.x)]]};
    });
    box.replaceChildren(E('ul', 'pxb', rows.map(({k, t, u, g, w, L}) => { const top = Math.max(...L.map((x) => x[1]));
      return E('li', '', E('p', 'hd', E('span', '', b(t), sm(u)), !L.length ? sm('확인한 값이 없습니다') : !num(g) ? sm('새 값 대기') : E('strong', dir(k, g), nearK(k, g) ? `${w}와 비슷함` : `${w}보다 ${n(Math.abs(g), 0)}% ${g > 0 ? '높음' : '낮음'}`)), L.map(([nm, v, x, ...d], i) => E('p', 'ln', E('span', '', nm), E('i', {class: i ? dir(k, g) : '', style: `width:${(v / top * 100).toFixed(1)}%`}), b(x), sm(...d)))); })));
  },
  conspx(box) {
    const sg = E('div', {class: 'seg s4', role: 'group', 'aria-label': '제품'}), g = E('div', ''); seg(sg, Object.keys(PAIR).filter((k) => k !== 'essd' || pairOf(k)).map((k) => [k, PAIR[k].t]), 'cpx', () => { again(box, 'conspx')(); ['conspx', 'conscap', 'consay', 'consnote2', 'pcaph', 'capsay', 'capunit'].forEach(say); });
    box.replaceChildren(sg, g); const cap = $('#price-cap'), e = ssdOf(); if (cap) { cap.hidden = pick.cpx === 'srv' ? capRows().length < 2 : pick.cpx === 'essd' ? !e || !e.c.length : pick.cpx !== 'nand'; V.paircap($('[data-v]', cap)); } V.pairpx(g);
  },
  // 굵은 선이 계약가, 점선이 현물가. 계약가에 빠진 달이 둘 이상이거나 값이 적으면 확인한 달에 동그라미를 넣는다. 네 그림의 가로축은 같다
  pairpx(box) {
    const k = pick.cpx, q = PAIR[k], a = lineC(k), z = lineS(k); if (!a.length && !z.length) { box.replaceChildren(E('p', 'd', '확인한 값이 없습니다.')); return; }
    const f = (x) => n(x, q.d), when = (r) => r.w || `${+r.d.slice(0, 4)}년 ${md(r.d)}`, x1 = Math.max(...Object.keys(PAIR).flatMap((j) => [...lineC(j), ...lineS(j)].map((r) => r.x))), hi = Math.max(...a.map((r) => r.v), ...z.map((r) => r.v)), st = [1, 2, 5, 10, 20, 50, 100, 200, 500, 1000, 2000, 5000].find((x) => hi / x <= 5.2) || 1e4, full = a.length > 8 && mi(last(a).m) - mi(a[0].m) <= a.length;
    lines(box, {h: innerWidth >= 1024 ? 430 : 260, x0: mi(T0), x1, tk: box.clientWidth >= 440 ? 410 : 240, zero: true, ticks: Array.from({length: Math.ceil(hi / st) + 1}, (_, i) => i * st), names: true, label: `${q.t} ${q.u}의 계약가와 현물가`, fy: (x) => n(x, 0), fv: f, ft: (x) => `${dolx(x)}달러`, marks: full ? [] : a.map((x) => ({x: x.x, v: x.v, c: C.g[0]})), series: [a.length && {name: '계약가', c: C.g[0], w: 3.4, end: `계약가 ${last(a).about ? '약 ' : ''}${last(a).about ? dolx(last(a).v) : f(last(a).v)}`, pts: a.map((x) => ({x: x.x, v: x.v, t: `${cYear(x)}${x.q ? '(계산)' : x.about ? '(어림값)' : ''}`}))}, z.length && {name: '현물가', c: C.g[2], dash: 1, dots: k !== 'essd', ...(last(z).about ? {end: `현물가 약 ${dolx(last(z).v)}`} : {}), pts: z.map((x) => ({x: x.x, v: x.v, t: `${when(x)}${x.about ? '(어림값)' : ''}`}))}].filter(Boolean)});
  },
  paircap(box) {
    if (pick.cpx === 'nand') { box.replaceChildren(table([['분기'], ['계약가', 'r']], pcR().map((r) => [Q(r.q), n(r.v, 1)]), {cls: 'vt ct2'})); return; }
    const e = pick.cpx === 'essd' && ssdOf(); if (e) { box.replaceChildren(table([['분기'], ['변동률', 'r']], e.c.slice(-4).map((r) => [Q(r.quarter), P(r.chg)]), {cls: 'vt ct2'})); return; }
    const v = capRows(), w = (x) => (near0(x.a) && near0(x.z) ? '비슷함' : E('span', x.a > 0 ? 'up' : 'dn', x.gb === 32 || Math.round(x.a) === Math.round(x.z) ? `${n(Math.abs(x.a), 0)}%` : `${n(Math.min(Math.abs(x.a), Math.abs(x.z)), 0)}~${n(Math.max(Math.abs(x.a), Math.abs(x.z)), 0)}%`, x.a > 0 ? ' 높음' : ' 낮음'));
    box.replaceChildren(table([['용량'], ['계약가', 'r'], ['현물가', 'r'], ['차이', 'r']], v.map((r) => [b(`${r.gb}GB`), n(r.c, 0), [r.lo === r.hi ? n(r.lo, 0) : `${n(r.lo, 0)}~${n(r.hi, 0)}`, sm(md(r.d))], w(r)]), {cls: 'vt cp4', w: [16, 20, 33, 31]}));
  },
});
// ---------- 품목별 수출 단가의 흐름(수출 화면) ----------
// 관세청의 월별 수출액을 무게로 나눈 값이며, 2025년 9월이 1배이다
const UNIT = [['nand', '낸드 칩', C.g[0]], ['ssd', 'SSD', C.g[2]], ['module', 'D램 모듈', C.g[1], '7 5'], ['dram', 'D램 칩', C.c3, '1 5']], U0 = '2025-01', U1 = '2025-09';
const unitM = (f) => { const v = D('cust').filter((r) => r.month >= U0 && r[f] && r[`${f}_w`]).map((r) => ({m: r.month, u: r[f] / r[`${f}_w`]})), z = v.find((r) => r.m === U1); return z ? v.map((r) => ({x: mi(r.m) + .5, m: r.m, v: r.u / z.u, t: ym(r.m)})) : []; };
const unitQ = (f, q) => { const v = D('cust').filter((r) => r[f] && r[`${f}_w`] && M.quarter(r.month) === q); return v.length ? {v: sum(v.map((r) => r[f])) / sum(v.map((r) => r[`${f}_w`])), a: v[0].month, z: last(v).month, n: v.length} : null; };
// 이번 분기에 발표된 달까지의 단가가 앞 분기보다 몇 % 달라졌는지. ±3% 안이면 비슷한 것으로 본다
const unitNow = () => UNIT.map(([f, t]) => { const L = unitM(f), z = last(L); if (!z) return null; const q = M.quarter(z.m), a = unitQ(f, q), p = unitQ(f, M.step(q, -1)), chg = a && p ? (a.v / p.v - 1) * 100 : 0; return {f, t, z, q, p: M.step(q, -1), a, chg, way: Math.abs(chg) < 3 ? 0 : chg > 0 ? 1 : -1}; }).filter(Boolean);
const andN = (v) => v.reduce((a, x, i) => (i ? `${josa(a, '과', '와')} ${x}` : x), '');
Object.assign(T, {
  unith: () => {
    const v = unitNow(), g = (w) => v.filter((r) => r.way === w).map((r) => r.t), end = {1: '올랐습니다', 0: '제자리입니다', '-1': '내렸습니다'}, and = {1: '올랐고', 0: '제자리이고', '-1': '내렸고'}, K = [1, 0, -1].filter((w) => g(w).length).sort((a, z) => g(z).length - g(a).length); if (!v.length) return '품목별 수출 단가';
    if (K.length === 1) return K[0] ? `메모리 품목의 수출 단가가 모두 ${end[K[0]]}` : '메모리 품목의 수출 단가가 모두 제자리입니다';
    return K.length === 2 && g(K[1]).length === 1 ? `${g(K[1])[0]} 수출 단가만 ${and[K[1]]}, 나머지는 ${end[K[0]]}` : K.length === 2 ? `${andN(g(K[0]))} 수출 단가는 ${and[K[0]]}, ${andN(g(K[1]))}${/[SD]$/.test(last(g(K[1]))) ? '는' : '은'} ${end[K[1]]}` : `수출 단가는 품목마다 방향이 다릅니다`;
  },
  unitcap: () => '품목별 수출액을 무게로 나눈 단가가 2025년 9월의 몇 배인지 보여 줍니다. 관세청 통계입니다.',
  unitsay: () => {
    const v = unitNow(); if (!v.length) return ''; const mx = v.reduce((a, r) => (r.z.v > a.z.v ? r : a)), {q, p, a} = v[0], part = a.n < 3 ? `(${a.a === a.z ? mon(a.z) : `${+a.a.slice(5)}~${mon(a.z)}`})` : '', L = v.filter((r) => r.way).map((r) => `${r.t} ${s(r.chg, 0)}%`), eq = v.filter((r) => !r.way).map((r) => r.t);
    return `${mon(mx.z.m)} 단가가 가장 많이 오른 품목은 ${mx.t}이며 2025년 9월의 ${n(mx.z.v)}배입니다. ${q[5]}분기${part} 단가를 ${p[5]}분기와 비교하면 ${[L.join(', '), eq.length ? `${andN(eq)}${/[SD]$/.test(last(eq)) ? '는' : '은'} 비슷` : ''].filter(Boolean).join('이고, ')}${eq.length ? '합니다' : '입니다'}.`;
  },
  unitnote: () => { const [a, z] = ['2025Q3', '2026Q3'].map((q) => ['module', 'ssd'].map((f) => unitQ(f, q))), r = a && z && a.every(Boolean) && z.every(Boolean) ? z.map((x, i) => `${n(x.v / a[i].v)}배`) : null; return [r ? `2026년 3분기의 단가는 1년 전과 비교해 D램 모듈이 ${r[0]}, SSD가 ${r[1]}였습니다. 카운터포인트리서치가 공개한 같은 기간의 계약가는 서버용 64GB 모듈이 6.3배, 7.68TB 기업용 SSD가 5.3배입니다. ` : '', '출처: ', link('관세청', 'https://tradedata.go.kr/cts/index.do'), ', ', link('카운터포인트리서치', 'https://dir.counterpointresearch.com/memory'), '.']; },
});
Object.assign(V, {
  unit(box) { const v = UNIT.map(([f, t, c, dash]) => ({name: t, c, w: 2.8, dash, pts: unitM(f)})).filter((r) => r.pts.length), mx = Math.max(...v.flatMap((r) => r.pts.map((p) => p.v))), st = [1, 2, 3, 4, 5, 10].find((x) => mx / x <= 5) || 20, bae = (x) => `${n(x)}배`; if (v.length) lines(box, {h: innerWidth >= 1024 ? 340 : 280, x0: mi(U0), tk: 240, ticks: Array.from({length: Math.ceil(mx / st) + 1}, (_, i) => i * st), names: true, key: 'line', label: '품목별 수출 단가가 2025년 9월의 몇 배인지', fy: (x) => (x ? `${x}배` : '0'), fv: bae, ft: bae, series: v}); },
});
Object.assign(ANS, {'price-64': () => `${g64r()[0].t}부터의 계약가와 현물가를 시점별로 모았습니다`});
// 품목별 표의 계약가에 서버용 모듈과 512Gb 낸드를 더한다
const ladderRows = () => { const f = (k, name) => { const r = pairOf(k); return r && num(r.mom) ? [{group: '계약', name, value: r.z.v, d: PAIR[k].d, chg: r.mom, rough: r.rough, basis: '전월보다', asof: r.z.m}] : []; }; return D('ladder').flatMap((r) => (r.group !== '계약' ? [{...r, name: r.name.replace('512Gb 웨이퍼', '512Gb 칩')}] : r.name.includes('DDR5') ? [...f('srv', '서버용 RDIMM 32GB'), r] : r.name.startsWith('낸드') ? [...f('nand', '낸드 512Gb 칩'), {...r, name: '구형 낸드 128Gb'}] : [r])); };
Object.assign(T, {
  supplylead: () => { const p = poll('27'), t = D('houses').find((r) => r.house === '트렌드포스' && inTime(r)), g = t && gapOf(t, '27'); return p.n ? `2027년은 전망한 ${p.n}곳 가운데 ${p.lack}곳이 부족하다고 봅니다.${t && t.b27 === '과잉' ? ` 조사업체 트렌드포스는 ${md(t.asof)}에 공급이 ${num(g) ? `${n(g, 0)}% ` : ''}남는다고 전망했습니다.` : ''}` : ''; },
  supply: () => { const [p, q] = ['27', '28'].map((y) => poll(y)), kd = (v) => (!v.n ? -1 : v.lack / v.n >= 2 / 3 ? 0 : v.rest / v.n >= 2 / 3 ? 1 : 2), a = kd(p), c = kd(q), nm = ['부족 전망이 많', '균형이나 공급 과잉 전망이 많', '수급 의견이 갈리'], end = (k) => nm[k].replace('갈리', '갈립니다').replace(/많$/, '많습니다'), gap = p.mid < 0 && q.mid < 0 ? q.mid - p.mid : 0; return a < 0 || c < 0 ? '기관들이 밝힌 D램 수급 전망입니다' : a !== c ? `2027년은 D램 ${nm[a]}고, 2028년은 ${end(c).replace('수급 ', '')}` : !a && gap ? `D램 부족 전망이 ${gap > 0 ? '많지만' : '많고'}, 2028년에는 부족이 ${gap > 0 ? '줄어듭니다' : '더 커집니다'}` : `2027년과 2028년 모두 D램 ${end(a)}`; },
  scalecap: () => { const a = poll('27'), c = poll('28'), mk = (y) => poll(y, (r) => MK3.includes(r.house)), [p, q] = [mk('27'), mk('28')], o = poll('28', (r) => !MK3.includes(r.house)), go1 = E('button', {type: 'button', class: 'un'}, '기관별로 보기'); go1.addEventListener('click', () => show('supply-house')); return [`${num(a.mid) || num(c.mid) ? `공급은 수요를 100으로 놓은 값이며, 과부족을 숫자로 밝힌 곳만으로 구했습니다. ` : ''}${a.n || c.n ? '점 하나는 최근 100일 안에 수급을 밝힌 기관 한 곳입니다. ' : ''}${p.n && p.n === p.lack && q.n === p.n && q.n === q.lack && o.rest ? `메모리 회사 ${p.n}곳은 두 해 모두 부족하다고 봅니다. 이들을 빼면 2028년은 부족 ${o.lack}곳, ${o.nm} ${o.rest}곳입니다. ` : ''}`, go1]; },
  houselead: () => '%는 수요와 견주어 공급이 모자라거나 남는 정도입니다. D램이 아니라 메모리 전체의 수급을 밝힌 곳도 넣었고, 한 해 안에 바뀐다고 본 곳은 바뀐 뒤의 상태로 셌습니다. 메모리 회사는 자기 업황을 좋게 말하기 쉬워 종류별로 나누었습니다.',
});
Object.assign(V, {
  // 수요를 100으로 놓은 저울과, 기관 한 곳을 점 하나로 그린 판단
  scales(box) {
    box.replaceChildren(E('div', 'scl', ['27', '28'].map((y) => {
      const p = poll(y), t = E('figcaption', '', `20${y}년`); if (!p.n) return E('figure', '', t, E('p', '', '최근 100일 안에 수급을 밝힌 기관이 없습니다'));
      const has = num(p.mid), q = 100 + (has ? p.mid : 0), g = has ? -p.mid : ((p.lack - p.rest) / p.n) * 5, cx = 80, cy = 82, a = (Math.max(-13, Math.min(13, g * 2.4)) * Math.PI) / 180, e = G('svg', {viewBox: '0 0 160 122', 'aria-hidden': 'true'}), beam = G('g', {transform: `rotate(${(-a * 180 / Math.PI).toFixed(2)} ${cx} ${cy})`}, G('line', {x1: cx - 73, x2: cx + 73, y1: cy, y2: cy, class: 'sb'}));
      // 상자는 널빤지와 함께 기울이고, 숫자는 똑바로 세운다
      const blk = (k, v, c, w) => { const h = v * .4, up = h + 11 + 23 * Math.abs(Math.sin(a)); beam.append(G('rect', {x: cx + k - 23, y: cy - 2.5 - h, width: 46, height: h, rx: 5, class: c}), text(cx + k, cy - 2.5 - h / 2 + 4.5, w, 'middle', `bt ${c}t`)); return text(cx + k * Math.cos(a) - h * Math.sin(a), cy - k * Math.sin(a) - up, has ? n(v, v % 1 ? 1 : 0) : '', 'middle', 'k'); };
      e.append(G('path', {d: `M${cx} ${cy + 2}l13 30h-26z`, class: 'sf'}), G('line', {x1: cx - 30, x2: cx + 30, y1: cy + 33, y2: cy + 33, class: 'sg'}), beam, blk(-50, 100, 'dem', '수요'), blk(50, q, 'sup', '공급'));
      return E('figure', '', t, e, has ? E('p', 'sv', b(p.mid ? `${n(Math.abs(p.mid))}% ${p.mid < 0 ? '부족' : '남음'}` : '균형'), `${p.k}곳의 중앙값`) : '', E('div', {class: 'vote', 'aria-hidden': 'true'}, Array.from({length: p.n}, (_, i) => E('i', i < p.lack ? 'on' : ''))), E('ul', 'vk', E('li', 'on', `부족 ${p.lack}곳`), p.rest ? E('li', '', `${p.nm} ${p.rest}곳`) : ''));
    })));
  },
});
Object.assign(ANS, {'method-guide': () => '지표마다 언제 나오고 어디를 먼저 보는지 정리했습니다', 'price-ladder': () => '계약가와 수출 단가, 현물가의 변화를 한 표에 모았습니다'});
// ---------- 과거와 견주기: 겹치는 달이 아니라 서로 떨어진 시기로 센다 ----------
// 그렇게 된 첫 달만 모은다. 석 달 안에 다시 그렇게 되면 같은 시기로 본다
const spells = (f, from = '2011-01') => { const L = []; let end = ''; sigPast().ms.filter((m) => m >= from).forEach((m) => { if (!f(m)) return; if (!end || M.shift(end, 3) < m) L.push(m); end = m; }); return L; };
// 첫 달에서 h달 뒤에 값이 오르고 내린 횟수. 아직 h달이 지나지 않은 시기는 세지 않는다
const after = (L, h, k) => { const p = sigPast().px[k], v = L.map((m) => [p.get(m), p.get(M.shift(m, h))]).filter(([a, z]) => num(a) && num(z)); return {n: v.length, up: v.filter(([a, z]) => z > a).length, dn: v.filter(([a, z]) => z < a).length}; };
// 모든 달을 세면 오른 비율이 얼마인지: 견주어 볼 값
const usual2 = (h, k) => { const {px, ms} = sigPast(), v = ms.filter((m) => m >= '2011-01').map((m) => [px[k].get(m), px[k].get(M.shift(m, h))]).filter(([a, z]) => num(a) && num(z)); return (v.filter(([a, z]) => z > a).length / v.length) * 100; };
// 같은 국면이 이어진 구간
const phaseRuns = () => { const L = []; D('cycle').filter((r) => r.month >= '2010-01').forEach((r) => { const z = last(L); if (z && z.p === r.phase) { z.b = r.month; z.n += 1; } else L.push({p: r.phase, a: r.month, b: r.month, n: 1}); }); return L; };
// 끝난 '상승 둔화' 구간마다: 몇 달 이어졌고, 다음에 무엇이 왔고, 그동안 두 회사 주가가 12개월 고점보다 평균 몇 %까지 내렸는지
const slowRuns = () => { const {edge} = sigPast(), L = phaseRuns(); return L.flatMap((r, i) => { if (r.p !== '상승 둔화' || !L[i + 1]) return []; const v = []; for (let m = r.a; m <= M.shift(r.b, 1); m = M.shift(m, 1)) { const x = edge(m, Math.max); if (num(x)) v.push(x); } return [{...r, up: L[i + 1].p.startsWith('상승'), deep: v.length ? -Math.min(...v) : null}]; }); };
// 이번 하락이 시작된 뒤에 끝난 구간은 빼고 지난 것만 센다
const slowPast = () => slowRuns().filter((r) => r.b < one('mkt').base);
// 가까운 값끼리 묶어 '두 번은 4개월, 세 번은 15~16개월'처럼 적는다
const TIMES2 = ['', '한', '두', '세', '네', '다섯', '여섯', '일곱', '여덟', '아홉', '열'], groupSay = (v, u) => { const L = []; [...v].sort((a, z) => a - z).forEach((x) => { const g = last(L); if (g && x - last(g) <= 5) g.push(x); else L.push([x]); }); return L.map((g) => `${TIMES2[g.length] || g.length} 번은 ${range2(g[0], last(g), u)}`).join(', '); };
// 사이클마다 앞선 주가 저점에서 고점까지 몇 배 올랐고, 그 뒤에 오른 폭의 몇 %를 되돌렸는지. 두 회사의 종가를 그 구간의 최고값에 대한 비율로 바꾸어 평균한다
const rides = () => {
  const {old, now} = seqRows(), L = [...old, now].map((r) => ({nm: r.nm, live: !!r.live, low: r.live ? last(D('monthly')).month : M.shift(r.pm, r.low)})), all = D('monthly').filter((r) => num(r.sec) && num(r.hyn) && r.month >= '2010-01');
  return L.slice(1).map((c, i) => { const p = L[i].low, seg1 = all.filter((r) => r.month >= p && r.month <= c.low), sm1 = Math.max(...seg1.map((r) => r.sec)), hm = Math.max(...seg1.map((r) => r.hyn)), ix = (r) => (r.sec / sm1 + r.hyn / hm) / 2, best = (v, sg) => v.reduce((a, r) => (sg * ix(r) > sg * ix(a) ? r : a)), b0 = best(all.filter((r) => r.month >= M.shift(p, -9) && r.month <= M.shift(p, 9)), -1), h = best(all.filter((r) => r.month >= b0.month && r.month <= c.low), 1), l = all.find((r) => r.month === c.low); return {nm: c.nm, live: c.live, up: ix(h) / ix(b0), back: ((ix(h) - ix(l)) / (ix(h) - ix(b0))) * 100}; });
};
// 주가가 가장 낮았던 달의 업황: 그달 말에 알 수 있던 값만 쓴다(통계는 전월, 주당순자산은 전월까지 끝난 분기). 2026년 12월 27일에 정한 세 항목이며 바꾸지 않는다
const lowRows = () => {
  const S = M.shift, cy = new Map(D('cycle').map((r) => [r.month, r.chg3])), eq = new Map(D('equipment').map((r) => [r.month, r.growth])), mo = new Map(D('monthly').map((r) => [r.month, r])), pb = new Map(D('pbr_hist').map((r) => [r.month, r.sec])), qend = (m) => { let q = S(m, -1); while (+q.slice(5) % 3) q = S(q, -1); return q; };
  const {hi} = sigPast(), row = (m) => { const p = S(m, -1), q = qend(m), book = pb.has(q) ? mo.get(q).sec / pb.get(q) : null; return {m, hi: hi(m), dram: cy.get(p) ?? null, eq: eq.get(p) ?? null, pbr: book ? mo.get(m).sec / book : null}; }, vb = one('valbase', (r) => r.id === 'sec');
  const pair = (r) => (num(r.sec) && num(r.hyn) ? r : null), chg2 = (a, z) => (pair(mo.get(a)) && pair(mo.get(z)) ? ((mo.get(z).sec / mo.get(a).sec + mo.get(z).hyn / mo.get(a).hyn) / 2 - 1) * 100 : null), deep = (m) => Math.min(...Array.from({length: 12}, (_, i) => chg2(m, S(m, i + 1))).filter(num)), all = [...mo.keys()].filter((m) => m >= '2011-01' && num(mo.get(m).sec) && cy.has(S(m, -1))), share1 = (f) => { const v = all.map(row).map(f).filter((x) => x !== null); return (v.filter(Boolean).length / v.length) * 100; };
  return {lows: seqRows().old.map((r) => row(S(r.pm, r.low))), now: {hi: pastOn('고점'), dram: last(D('cycle')).chg3, dm: last(D('cycle')).month, eq: last(D('equipment')).growth, em: last(D('equipment')).month, pbr: one('stock_now', (r) => r.name === A).price / vb.bps}, like: {...row('2015-05'), deep: deep('2015-05')}, unlike: ['2012-08', '2026-03'].map((m) => ({...row(m), six: chg2(m, S(m, 3))})), base: {hi: share1((r) => (num(r.hi) ? r.hi >= 5 : null)), dram: share1((r) => (num(r.dram) ? r.dram < 0 : null)), eq: share1((r) => (num(r.eq) ? r.eq <= 30 : null)), pbr: share1((r) => (num(r.pbr) ? r.pbr <= 1.2 : null))}};
};
// 주가와 지표의 시차: 두 값을 같은 길이(3, 6, 12개월)의 변화율로 바꾸어 견준다. 길이가 다르면 긴 쪽이 그만큼 늦어 보이기 때문이다
let lagBox = null; const lagRows = () => {
  if (lagBox && lagBox.at === asof()) return lagBox.v; const mo = D('monthly'), S = M.shift, map = (k) => new Map(mo.filter((r) => num(r[k])).map((r) => [r.month, r[k]])), sm3 = (m0) => new Map([...m0.keys()].flatMap((m) => { const v = [0, 1, 2].map((i) => m0.get(S(m, -i))); return v.every(num) ? [[m, sum(v) / 3]] : []; })), lg = (m0, k) => new Map([...m0].flatMap(([m, v]) => { const p = m0.get(S(m, -k)); return num(p) ? [[m, Math.log(v / p)]] : []; }));
  const px = {sec: map('sec'), hyn: map('hyn')}, stock = (k, f) => { const a = lg(f(px.sec), k), z = lg(f(px.hyn), k); return new Map([...a].flatMap(([m, v]) => (num(z.get(m)) ? [[m, (v + z.get(m)) / 2]] : []))); }, same1 = (x) => x;
  const best = (st, ind) => { let r = {c: -2, lag: 0}; for (let L = -12; L <= 12; L++) { const v = [...st].filter(([m]) => m >= '2010-01' && num(ind.get(S(m, L)))); if (v.length < 60) continue; const c = M.corr(v.map((x) => x[1]), v.map(([m]) => ind.get(S(m, L)))); if (c > r.c) r = {c, lag: L}; } return r; };
  const K = [['반도체 수출액', 'semi_val', sm3], ['D램 수출가격', 'dram_px', same1], ['낸드 수출가격', 'nand_px', same1], ['반도체 수출물량', 'semi_vol', sm3], ['반도체 장비 수입', 'equip', sm3]].filter(([, k]) => mo.some((r) => num(r[k])));
  lagBox = {at: asof(), v: K.map(([t, k, f]) => { const m0 = map(k), R = [3, 6, 12].map((w) => best(stock(w, f), lg(f(m0), w))), y = lg(f(m0), 12), z = [...y.keys()].sort().pop(); return {t, lo: Math.min(...R.map((x) => x.lag)), hi: Math.max(...R.map((x) => x.lag)), c0: Math.min(...R.map((x) => x.c)), c1: Math.max(...R.map((x) => x.c)), now: (Math.exp(y.get(z)) - 1) * 100, m: z}; })}; return lagBox.v;
};
// 고점보다 25% 넘게 내린 뒤 고점을 되찾기까지 걸린 달 수(월말 종가)
const backMonths = (co) => { const v = D('monthly').filter((r) => num(r[co]) && r.month >= '2010-01'), R = []; let p = 0; for (let i = 1; i < v.length; i++) { if (v[i][co] <= v[p][co]) continue; const w = v.slice(p + 1, i), low = w.length ? Math.min(...w.map((r) => r[co])) / v[p][co] - 1 : 0; if (low <= -.25) R.push(i - p); p = i; } return R; };
// D램 수출가격은 아직 올랐지만 소비자용 계약가가 먼저 내렸을 때, 두 가지를 함께 적는다
const upBut = () => { const z = chipDn(); return ` 이번에는 D램 수출가격이 ${mon(one('phase_now').month)}까지 올랐지만, 소비자용 D램 계약가는 ${mon(z.m)}에 전월보다 ${n(z.g)}% 내렸습니다.`; };
Object.assign(T, {
  // 신호판의 설명: 지금 켜진 수와, 전에 그만큼 켜졌을 때 뒤에 무엇이 있었는지
  sigcap: () => {
    const g = pick.sig, w = heldN(sigsOf(g)), held1 = w ? ` 새 값이 나오지 않은 신호 ${w}개는 판단을 미루었습니다.` : '', P1 = sigPast(), c = pastOn(g), N1 = PASTK.length;
    if (g === '고점') {
      const r = bandOf(c), dn = lowOpen(), same = P1.ms11.filter((m) => P1.fell(m) === dn), u = P1.later(same.filter((m) => P1.hi(m) >= r.a && P1.hi(m) <= r.z), 6, 'dram', -1), w0 = P1.later(same, 6, 'dram', -1), k1 = (u.y / u.n) * 100, k0 = (w0.y / w0.n) * 100, st = `D램 가격이 ${dn ? '이미 10% 넘게 내렸고' : '아직 크게 내리지 않았고'}`;
      return `${u.n > 5 ? `과거에 ${st} 고점 신호가 지금만큼 켜져 있던 ${u.n}달 가운데 ${u.y}달(${n(k1, 0)}%)은 여섯 달 뒤 가격이 더 낮았습니다. 신호의 수를 따지지 않으면 ${n(k0, 0)}%였습니다. 가격이 내릴 가능성이 평소보다 ${k1 > k0 + 5 ? '높다는' : k1 < k0 - 5 ? '낮다는' : '높지 않다는'} 뜻입니다.` : `과거와 비교할 수 있는 지표 ${N1}개로 세면 지금은 ${c}개입니다. 이만큼 켜져 있던 때가 드물어 비율을 구하지 않았습니다.`}${held1}`;
    }
    const v = P1.ms11.filter((m) => P1.lo(m) >= 5), u = P1.later(v, 6, 'dram', 1), past = `가격이 그만큼 내린 뒤 저점 신호가 ${N1}개 가운데 5개 이상 켜져 있던 ${u.n}달 가운데 ${u.y}달은 여섯 달 뒤 가격이 더 높았습니다.`;
    return lowOpen() ? `D램 수출가격이 최근 1년의 최고보다 ${n(-P1.drop, 0)}% 낮아져 저점 신호를 셉니다. 과거와 비교할 수 있는 지표 ${N1}개로 세면 지금은 ${c}개입니다. ${past}${held1}` : `저점 신호는 D램 수출가격이 최근 1년의 최고보다 10% 넘게 내린 뒤부터 켜집니다. 지금은 ${P1.drop > -.5 ? '최고 수준이어서' : `최고보다 ${n(-P1.drop, 0)}% 낮은 정도여서`} 모두 꺼져 있습니다. ${past}${held1}`;
  },
  // ----- 신호의 수와 그 뒤의 가격 -----
  sigh: () => { const v = sigPast().band.map((r) => r.dram.y / r.dram.n); return v.every((x, i) => !i || x >= v[i - 1]) ? '고점 신호가 많이 켜질수록 여섯 달 뒤 D램 가격이 내린 때가 많았습니다' : '고점 신호의 수와 여섯 달 뒤의 D램 가격'; },
  sigunit: () => `2011년부터 매달 말에 다시 판단한 고점 신호의 수입니다. D램 현물가와 이익 전망은 긴 자료가 없어 나머지 ${PASTK.length}개만 셌습니다.`,
  sigstock: () => {
    const P1 = sigPast(), L = lowMonths(), v = L.map((m) => P1.hi(m)).filter(num), w = lowLag();
    return `주가는 신호보다 먼저 움직였습니다. 지난 ${TIMES2[v.length]} 번의 주가 저점에는 고점 신호가 ${PASTK.length}개 가운데 ${range2(Math.min(...v), Math.max(...v), '개')} 켜져 있었고, 저점 신호가 5개를 넘은 것은 주가가 저점을 지나고 ${range2(Math.min(...w), Math.max(...w), '개월')} 뒤였습니다. 그래서 신호의 수만으로는 주가의 방향을 알 수 없었습니다.`;
  },
  // ----- 홈의 두 길: 다음에 확인할 것 -----
  wayend: () => { const x = watch().find((r) => r.key), c = one('phase_now'), z = chipDn(); return c.phase.startsWith('상승') && z ? `두 길은 계약가에서 갈립니다. 소비자용 D램 계약가는 ${mon(z.m)}에 전월보다 ${n(z.g)}% 내려 첫째 길에 가까워졌습니다.${x ? ` ${md(x.d)}${x.sure ? '' : ' 무렵'}에 나오는 ${x.m}월 계약가도 내리면 첫째 길에 더 가까워지고, 다시 크게 오르면 둘째 길에 가까워집니다.` : ''}` : c.phase.startsWith('상승') && x ? `두 길은 계약가에서 갈립니다. ${md(x.d)}${x.sure ? '' : ' 무렵'}에 나오는 ${x.m}월 계약가가 내리면 첫째 길에, 다시 크게 오르면 둘째 길에 가까워집니다.` : c.phase.startsWith('하락') ? '지금은 D램 가격이 내리고 있으므로 첫째 길에서 저점 신호가 켜지는지 확인합니다.' : '계약가의 방향으로 어느 길에 가까운지 확인합니다.'; },
  // ----- 홈: 다시 오를 때 나오던 변화가 지금 나왔는지 -----
  turnh: () => { const L = turnList(), a = L.filter((r) => !r.g), k = a.filter((r) => r.on).length, w = '과거 저점에서 나오던 변화'; return L.some((r) => r.g && r.on) ? 'D램 가격이 다시 빨라져 둘째 길에 들어섰습니다' : k === a.length ? `${w} ${TIMES2[k]} 가지가 모두 나왔습니다` : k ? `${w} ${TIMES2[a.length]} 가지 가운데 ${TIMES2[k]} 가지가 나왔습니다` : `주가가 다시 오를 때 나오던 변화가 아직 ${L.some((r) => r.on === null) ? '확인되지' : '나오지'} 않았습니다`; },
  turnunit: () => '2010년 이후 두 회사의 주가가 저점을 지난 길은 두 가지였습니다. 과거의 경향이며 예측이 아닙니다.',
  // ----- 저점을 지난 것을 주가로 확인한 때 -----
  rebh: () => { const {lows} = backRows(), k = lows.map((r) => r.k); return `저점을 지난 것은 ${range2(Math.min(...k), Math.max(...k), '개월')} 뒤에야 주가로 확인할 수 있었습니다`; },
  rebunit: () => `두 회사의 월말 주가가 최근 10개월의 월말 평균보다 2% 이상 높아진 달을 찾았습니다. 많이 쓰는 200일 이동평균과 비슷한 기준이며, 업황 신호의 ‘주가’와 같습니다.`,
  rebnote: () => { const {all, base} = backRows(), up = all.filter((r) => r.y1 > 0), bad = all.filter((r) => r.y1 <= 0); return `2011년 이후 주가가 석 달 넘게 평균보다 낮다가 이렇게 높아진 ${all.length}번 가운데 ${up.length}번은 1년 뒤 주가가 더 높았습니다. 모든 달을 세면 그 비율은 ${n(base, 0)}%입니다.${bad.length ? ` ${bad.map((r) => `${ym(r.m)}에는 그 뒤 1년 동안 ${n(-r.y1, 0)}% 내렸습니다`).join('. ')}.` : ''} 저점에서 살 수 있게 해 주는 신호가 아니라, 저점을 지났는지 늦게 확인해 주는 신호입니다.`; },
  // ----- 과거 저점 때의 업황 -----
  lowh: () => { const {lows, now} = lowRows(), dn = lows.filter((r) => num(r.dram) && r.dram < 0).length, p = lows.map((r) => r.pbr).filter(num); const k = lows.map((r) => r.hi).filter(num); return `주가 저점 ${TIMES2[lows.length]} 번 ${dn === lows.length ? '모두' : `가운데 ${TIMES2[dn]} 번은`} D램 가격이 내리고 있었고, 고점 신호는 ${PASTK.length}개 가운데 ${range2(Math.min(...k), Math.max(...k), '개')} 켜져 있었습니다. ${A}의 후행 PBR은 ${n(Math.min(...p), 2)}~${n(Math.max(...p), 2)}배였습니다. 지금은 D램 가격이 ${now.dram >= 0 ? '오르고 있고' : '내리고 있고'}, 후행 PBR은 ${n(now.pbr, 2)}배입니다.`; },
  lownote: () => { const {like, unlike} = lowRows(); return `이 표로 저점을 알아맞힐 수는 없습니다. ${ym(like.m)}에는 월말 주가가 가장 낮았던 다섯 달과 비슷한 모습이었지만 그 뒤 주가가 평균 ${n(-like.deep, 0)}% 더 내렸고, ${unlike.map((r) => ym(r.m)).join('과 ')}에는 비슷하지 않았는데도 주가가 올랐습니다. 마지막 줄은 그런 달이 얼마나 흔했는지를 보여 줍니다. 통계는 그달 말에 이미 발표되어 있던 전월 값이고, 주당순자산은 그때까지 끝난 가장 최근 분기의 값입니다. 2025년까지의 분기 값은 연말 값을 이어서 구한 어림값입니다.`; },
  // ----- 저점 무렵의 투자·생산 축소 발표 -----
  cuth: () => (cutsAll() ? `저점 ${TIMES2[lowMonths().length]} 번 모두 앞뒤 석 달 안에 투자나 생산을 줄인다는 발표가 있었습니다` : '저점 무렵에 나온 투자·생산 축소 발표'),
  cutunit: () => { const v = opAfter(); return `메모리 회사가 투자나 생산을 줄이면 공급이 덜 늘어납니다. 주가는 이런 발표가 나올 무렵에 저점을 지났습니다.${v ? ` ${B}의 분기 영업이익은 ${v[0].m.slice(0, 4)}년 이후 ${TIMES2[v.length]} 번 모두 주가가 저점을 지난 다음 분기에도 더 줄었습니다. 이익이 좋아진 것을 확인하고 나면 주가는 이미 저점을 지난 뒤였습니다.` : ''}`; },
  // 이번에는 다를 수 있는 점. 이익률이 높을 때만 적는다
  cutdiff: () => { const m = D('peers').filter((r) => num(r.opm)).map((r) => r.opm); return Math.min(...m) > 50 ? [`이번에는 이런 발표가 늦게 나오거나 효과가 작을 수 있습니다. 메모리 회사의 영업이익률이 ${n(Math.min(...m), 0)}~${n(Math.max(...m), 0)}%여서, 가격이 내려도 투자를 서둘러 줄이지 않을 수 있습니다. 중국 CXMT는 2026년 1~9월에 영업으로 번 현금이 2,548억 위안(약 50조 원)이어서, 다른 회사가 줄여도 증설을 이어 갈 수 있습니다. 출처: `, link('CXMT 분기보고서', 'https://static.sse.com.cn/disclosure/listedinfo/announcement/c/new/2026-10-31/688825_20261031_VWJ7.pdf'), '.'] : ''; },
  cutnote: () => { const mo = new Map(D('monthly').map((r) => [r.month, r])), f = (a, z) => ((mo.get(z).sec / mo.get(a).sec + mo.get(z).hyn / mo.get(a).hyn) / 2 - 1) * 100; return [`발표가 곧 저점이라는 뜻은 아닙니다. 2022년에는 10월의 발표 뒤에도 연말까지 두 회사 주가가 평균 ${n(-f('2022-10', '2022-12'), 0)}% 더 내렸고, 저점을 지난 뒤인 2019년 7월(`, link(B, 'https://www.hankyung.com/economy/article/2019072509911'), ')과 2023년 4월(', link(A, 'http://www.newspim.com/news/view/20230407000138'), ')에도 감산 발표가 나왔습니다. 날짜는 발표한 날이며, 주가 저점은 두 회사의 월말 종가를 평균해 찾았습니다.']; },
  // ----- 먼저 움직인 지표 -----
  lead1: () => { const v = lagRows(), d = v.find((r) => r.t === 'D램 수출가격'), x = v.find((r) => r.t === '반도체 수출액'); return `주가는 D램 수출가격보다 ${range2(d.lo, d.hi, '개월')}, 반도체 수출액보다 ${range2(x.lo, x.hi, '개월')} 먼저 움직였습니다. 그래서 주가가 내렸을 때 수출과 가격이 아직 좋은 것은 드문 일이 아닙니다. 다만 주가가 먼저 움직였다고 해서 늘 맞았던 것은 아닙니다.`; },
  past: () => { const a = one('peak_now', (r) => r.co === 'sec'), c = one('peak_now', (r) => r.co === 'hyn'), f = (co) => { const v = backMonths(co).sort((x, z) => x - z); return v.length ? `${nameOf2(co)} ${range2(v[0], last(v), '개월')}(${v.length}번)` : ''; }; return `월말 종가로 비교한 지금 하락률은 ${A} ${n(-a.now, 0)}%, ${B} ${n(-c.now, 0)}%로, 2010년 이후 가장 컸던 ${n(-a.past, 0)}%와 ${n(-c.past, 0)}%${a.now < a.past && c.now < c.past ? '보다 큽니다' : a.now > a.past && c.now > c.past ? '보다 작습니다' : '에 가깝습니다'}. 월말 종가의 고점보다 25% 넘게 내린 뒤 그 고점을 되찾기까지는 고점부터 ${f('sec')}, ${f('hyn')}이 걸렸습니다. 이미 되찾은 경우만 센 값이고, 이번에는 훨씬 많이 오른 뒤의 하락이어서 같은 기간을 기대하기는 어렵습니다. 2017~2018년과 2021년에는 주가가 고점을 지난 뒤에도 이익이 1~3개 분기 더 늘었습니다.`; },
});
// 주가 저점 앞뒤 석 달 안에 메모리 회사가 투자나 생산을 줄인다고 밝힌 일. 회사 발표와 그때의 기사에서 확인했다(근거는 NOTE.txt 2026년 12월 29일). m은 월말 주가의 저점이 있던 달이다
const CUTS = [
  {m: '2011-08', d: '9월 8~9일', t: '대만 난야가 D램 생산을 10%, 파워칩이 50% 줄이기로 했습니다.', s: [['한국경제', 'http://www.hankyung.com/news/app/newsview.php?aid=2011090808661'], ['머니투데이', 'http://www.moneytoday.co.kr/view/mtview.php?type=1&no=2011090908342285933']]},
  {m: '2016-01', d: '1월 26일', t: 'SK하이닉스가 3D 낸드를 뺀 투자를 2015년보다 줄인다고 밝혔습니다.', s: [['지디넷코리아', 'https://zdnet.co.kr/view/?no=20160126112050']]},
  {m: '2018-12', d: '12월 18일, 1월 24일', t: '마이크론이 투자 계획을 12억 5천만 달러 줄였고, SK하이닉스는 장비 투자를 40% 줄인다고 밝혔습니다.', s: [['더레지스터', 'https://www.theregister.com/2018/12/19/micron_q119_results/'], ['아시아경제', 'http://view.asiae.co.kr/news/view.htm?idxno=2019012409423835513']]},
  {m: '2022-12', d: '9월 29일, 10월 26일', t: '마이크론이 투자를 30%, SK하이닉스가 50% 이상 줄인다고 밝혔습니다.', s: [['서울경제', 'https://www.sedaily.com/NewsView/26DNU19A3N'], ['SK하이닉스', 'https://news.skhynix.com/sk-hynix-reports-third-quarter-2022-results/']]},
  {m: '2024-11', d: '12월 18일', t: '마이크론이 낸드 생산을 10%대 중반 줄인다고 밝혔습니다.', s: [['마이크론', 'https://micron.gcs-web.com/static-files/21b50828-dd30-429f-9502-b1ebc452c6e3']]},
];
// 지금의 투자 계획. 다음 실적 발표(1월 28일 무렵)에서 바뀔 수 있어, 그때까지 고치지 않으면 화면에서 뺀다
const CUTNOW = {to: '2027-01-27', s1: '2027년 투자를 늘릴 계획', d: '10월 28~29일, 12월 3일', t: '삼성전자와 SK하이닉스는 2027년 투자를 2026년보다 크게 늘릴 계획입니다. 낸드에서는 SK하이닉스의 솔리다임이 미국 뉴욕 공장 계획(450억 달러)을 철회했습니다.', s: [['조선비즈', 'https://biz.chosun.com/it-science/ict/2026/10/28/CGUWVPVRKFFTXNVWVNVVQ2UBOU/'], ['연합뉴스', 'https://www.yna.co.kr/view/AKR20261204175000072'], ['디일렉', 'https://www.thelec.kr/news/articleView.html?idxno=66431']]};
// 주가 저점이 있던 분기보다 그다음 분기의 SK하이닉스 영업이익이 더 적었던 저점의 수. 한 번이라도 아니면 쓰지 않는다
const opAfter = () => { const q = new Map(D('histq').map((r) => [r.quarter, r.hyn_op])), v = lowMonths().map((m) => { const y = +m.slice(0, 4), k = Math.ceil(+m.slice(5) / 3); return {m, a: q.get(`${y}Q${k}`), z: q.get(k === 4 ? `${y + 1}Q1` : `${y}Q${k + 1}`)}; }).filter((r) => num(r.a) && num(r.z)); return v.length > 1 && v.every((r) => r.z < r.a) ? v : null; };
const cutsOf = () => CUTS.filter((r) => lowMonths().includes(r.m)), cutsAll = () => cutsOf().length === lowMonths().length;
// 지난 다섯 번의 주가 저점이 있던 달
const lowMonths = () => seqRows().old.map((r) => M.shift(r.pm, r.low));
// 저점을 지난 것을 주가로 확인한 때: 두 회사의 월말 주가가 10개월 평균보다 2% 이상 높아져 '주가' 신호가 저점 쪽으로 바뀐 달이다(기준은 신호와 같다).
// lows는 지난 저점마다 몇 달 뒤였고 그때까지 몇 % 올랐는지, all은 석 달 넘게 평균보다 낮다가 그렇게 된 모든 때이고, y1은 그 뒤 1년의 변화율이다(두 회사 평균)
const backRows = () => {
  const {side, ms, px} = sigPast(), S = M.shift, on = (m) => side.stock.get(m) === 1, mv = (a, z) => { const v = COS.map(([co]) => [px[co].get(a), px[co].get(z)]); return v.every((x) => x.every(num)) ? (sum(v.map(([p, q]) => q / p)) / 2 - 1) * 100 : null; };
  const yr = (m) => mv(m, S(m, 12)), v1 = ms.filter((m) => m >= '2011-01').map(yr).filter(num), lows = lowMonths().map((m) => { const k = Array.from({length: 18}, (_, i) => i + 1).find((i) => on(S(m, i))), z = k ? S(m, k) : null; return {m, k, z, up: z && mv(m, z), y1: z && yr(z)}; }).filter((r) => r.k);
  return {lows, base: (v1.filter((x) => x > 0).length / v1.length) * 100, all: ms.filter((m) => m >= '2011-01' && on(m) && [1, 2, 3].every((i) => side.stock.get(S(m, -i)) === -1)).map((m) => ({m, y1: yr(m)})).filter((r) => num(r.y1))};
};
const backSay = () => { const {lows} = backRows(), k = lows.map((r) => r.k), u = lows.map((r) => r.up); return lows.length ? `지난 ${TIMES2[lows.length]} 번 모두 저점을 지나고 ${range2(Math.min(...k), Math.max(...k), '개월')} 뒤에 그렇게 되었고, 그때 주가는 저점보다 ${range2(Math.round(Math.min(...u)), Math.round(Math.max(...u)), '%')} 올라 있었습니다.` : ''; };
// 지난 저점마다 저점 신호가 5개 이상 켜지기까지 몇 달이 걸렸는지
const lowLag = () => { const P1 = sigPast(); return lowMonths().map((m) => { for (let i = 0; i < 18; i++) if (P1.lo(M.shift(m, i)) >= 5) return i; return null; }).filter(num); };
// 메모리 회사가 투자나 생산을 줄인다는 새 발표. 자동 갱신이 supply 표에 id가 cut-으로 시작하는 줄로 넣는다
const cutNew = () => D('supply').filter((r) => /^cut-/.test(r.id) && Date.parse(asof()) - Date.parse(r.asof) <= 200 * 864e5).sort(by('asof')).pop();
// 과거에 주가가 저점을 지날 무렵 나오던 변화를 나오던 순서로 적고, 지금 나왔는지 본다. 앞의 넷은 첫째 길(가격이 내린 뒤 저점), 마지막은 둘째 길(가격이 다시 빨라짐)이다. on이 null이면 새로 확인하지 못한 것이다
const turnList = () => {
  const c = one('phase_now'), d3 = last(D('cycle')), st = sigOf('고점', 'stock'), lo = pastOn('저점'), cut = cutNew(), old1 = kstDay() > CUTNOW.to, {off, ms} = sigPast(), gap = off(last(ms)), {old} = seqRows(), span1 = (v, w) => `저점 ${range2(Math.min(...v), Math.max(...v), `개월 ${w}`)}`, re = slowPast().filter((r) => r.up);
  return [
    {w: span1(old.map((r) => r.low), '전'), t: 'D램 가격이 고점을 지나 내립니다', on: c.phase.startsWith('하락'), now: `수출가격은 ${mon(d3.month)}까지 석 달 동안 ${s(d3.chg3, 0)}%`},
    {w: '저점 앞뒤 3개월', t: '회사가 투자나 생산을 줄입니다', on: cut ? true : old1 ? null : false, now: cut ? `${md(cut.asof)} ${cut.item}` : old1 ? '새 투자 계획을 확인해야 함' : CUTNOW.s1},
    {w: span1(backRows().lows.map((r) => r.k), '뒤'), t: '주가가 10개월 평균보다 높아집니다', on: !st || st.wait ? null : !st.on, now: `평균보다 ${n(Math.abs(gap), 0)}% ${gap < 0 ? '낮음' : '높음'}`},
    {w: span1(lowLag(), '뒤'), t: '저점 신호가 5개 이상 켜집니다', on: lo >= 5, now: `${lo}개 켜짐`},
    {w: `둔화 뒤 ${Math.max(...re.map((r) => r.n))}개월 안`, t: 'D램 가격의 상승이 다시 빨라집니다', on: c.phase === '상승 가속', now: `${c.phase} ${c.run}개월째`, g: 1},
  ];
};
Object.assign(V, {
  // 달마다 켜진 고점 신호의 수(막대)와 D램 수출가격(선). 점선은 두 회사의 주가가 가장 낮았던 달이다
  sigline(box) {
    const P1 = sigPast(), v = P1.ms11.filter((m) => num(P1.hi(m))).map((m) => ({m, c: P1.hi(m)})), end = last(P1.ms); if (last(v).m < end) v.push({m: end, c: pastOn('고점'), now: true}); const N1 = PASTK.length, pc = wideNav.matches, wide = pc || box.clientWidth >= 480, h = pc ? 392 : wide ? 300 : 262, g = E('div', '');
    const lg = legend([['고점 신호의 수', 'var(--d3)'], ['D램 수출가격', 'var(--c3)', 1], ['두 회사 월말 주가의 저점', 'var(--two)']]); lg.lastChild.firstChild.style.borderRadius = '50%'; box.replaceChildren(lg, g);
    const f = frame(g, h, `2011년부터 매달 켜진 고점 신호의 수와 D램 수출가격. 지금은 ${N1}개 가운데 ${last(v).c}개`), ml = 24, W = (f.w - ml) / v.length, x0 = mi(v[0].m), X = (m) => ml + (mi(m) - x0 + .5) * W, top = pc ? 178 : wide ? 126 : 108, base = h - 24, H = base - top - 16, Y = (c) => base - (c / N1) * H, px = v.map((r) => P1.px.dram.get(r.m)).filter(num), lo1 = Math.log(Math.min(...px)), hi1 = Math.log(Math.max(...px)), YP = (x) => top - 8 - ((Math.log(x) - lo1) / (hi1 - lo1)) * (top - 26);
    [3, 6, 9].filter((c) => c <= N1).forEach((c) => f.g.append(G('line', {x1: ml, x2: f.w, y1: Y(c), y2: Y(c), class: 'gl'}), text(ml - 6, Y(c) + 4, String(c), 'end'))); f.g.append(G('line', {x1: ml, x2: f.w, y1: base, y2: base, class: 'zl'}));
    lowMonths().forEach((m) => { if (mi(m) >= x0) f.g.append(G('line', {x1: X(m), x2: X(m), y1: 12, y2: base, style: 'stroke:var(--c4);stroke-width:1.2;stroke-dasharray:2 3'})); });
    v.forEach((r) => f.g.append(G('rect', {x: X(r.m) - W / 2, y: Y(r.c), width: Math.max(.8, W - (W > 3 ? .7 : 0)), height: Math.max(0, base - Y(r.c)), style: `fill:var(--d${1 + BANDS.findIndex(([a, z]) => r.c >= a && r.c <= z)})`})));
    f.g.append(G('path', {d: v.filter((r) => num(P1.px.dram.get(r.m))).map((r, i) => `${i ? 'L' : 'M'}${X(r.m).toFixed(1)} ${YP(P1.px.dram.get(r.m)).toFixed(1)}`).join(''), style: 'fill:none;stroke:var(--c3);stroke-width:2.2;stroke-linejoin:round'}));
    lowMonths().forEach((m) => { if (num(P1.px.dram.get(m))) f.g.append(G('circle', {cx: X(m), cy: YP(P1.px.dram.get(m)), r: 4.2, style: 'fill:var(--two);stroke:var(--paper);stroke-width:1.6'})); });
    const ys = [...new Set(v.map((r) => +r.m.slice(0, 4)))].filter((y) => (y - 2012) % (box.clientWidth >= 480 ? 2 : 3) === 0 && y >= 2012); ys.forEach((y) => f.g.append(text(X(`${y}-01`), h - 6, box.clientWidth >= 480 ? `${y}년` : `'${String(y).slice(2)}`, 'middle')));
    f.g.append(text(f.w, Y(Math.max(...v.slice(-Math.ceil(62 / W)).map((r) => r.c))) - 6, `지금 ${last(v).c}개`, 'end', 'k'));
    const e = G('rect', {x: ml, y: 0, width: f.w - ml, height: base, style: 'fill:transparent'}); hover(e, (q) => { const r0 = f.g.getBoundingClientRect(), i = Math.max(0, Math.min(v.length - 1, Math.floor((q.clientX - r0.left - ml) / W))), r = v[i], a = P1.px.dram.get(r.m), z = P1.px.dram.get(M.shift(r.m, 6)); return [r.now ? `${ym(r.m)}(지금)` : ym(r.m), [['고점 신호', `${N1}개 중 ${r.c}개`], ...(num(a) && num(z) ? [['여섯 달 뒤 D램 가격', `${s((z / a - 1) * 100, 0)}%`]] : [])]]; }); f.g.append(e);
  },
  // 켜진 수마다 그 뒤에 D램 가격과 주가가 어떻게 되었는지
  sigband(box) {
    const {band, ms11, later} = sigPast(), c = pastOn('고점'), p = (z) => `${rate(z)}%`, two1 = (r) => COS.map(([co, nm]) => E('span', 'pl', E('i', '', nm), p(r[co]))), full = ms11.filter((m) => num(sigPast().hi(m))), all = {dram: later(full, 6, 'dram', -1), sec: later(full, 12, 'sec', 1), hyn: later(full, 12, 'hyn', 1)};
    box.replaceChildren(table([['켜진 고점 신호'], [['D램 가격이 내린 비율', sm('여섯 달 뒤')], 'r'], [['주가가 오른 비율', sm('1년 뒤')], 'r']], [...band.map((r) => ({c: c >= r.a && c <= r.z ? 'cur' : '', k: [[b(`${r.a}~${r.z}개`), sm(c >= r.a && c <= r.z ? `지금 ${c}개` : `${r.dram.runs}번의 시기`)], [b(p(r.dram)), sm(`${r.dram.n}달 중 ${r.dram.y}달`)], two1(r)]})), {c: 'sum', k: [['모든 달', sm('2011년 이후')], [b(p(all.dram)), sm(`${all.dram.n}달 중 ${all.dram.y}달`)], two1(all)]}], {cls: 'pst bnd', w: [30, 34, 36]}));
  },
  // 홈: 첫째 길에서 나오던 변화를 나오던 순서로 늘어놓고, 둘째 길을 옆에 둔다. 동그라미가 채워지면 나온 것이다
  turn(box) {
    const L = turnList(), {old, now} = seqRows(), slow = slowPast(), re = slow.filter((r) => r.up), fall = -gapNow().px, deep = Math.max(...re.map((r) => r.deep).filter(num)), mon6 = Math.max(...re.map((r) => r.n)), c = one('phase_now'), k = mi(last(D('monthly')).month) - mi(now.pm);
    const li = (r) => E('li', r.on ? 'on' : '', E('i', {'aria-hidden': 'true'}), E('small', '', r.w), E('b', '', r.t), E('p', '', E('em', '', r.on ? '나왔음' : r.on === null ? '확인 필요' : '아직'), ` ${r.now}`));
    const grp = (g, a, t, p) => E('div', `wg g${g}`, E('h3', '', sm(a), t), E('ol', '', L.filter((r) => (r.g || 0) === g).map(li)), E('p', 'wf', p));
    box.replaceChildren(E('div', 'wy',
      grp(0, '첫째 길', 'D램 가격이 내린 뒤에 저점', `지난 ${TIMES2[old.length]} 번의 저점은 ${old.every((r) => r.low > 0) ? '모두' : '대부분'} 이 길이었습니다. 저점은 가격이 가장 높았던 달에서 ${groupSay(old.map((r) => r.low), '개월')} 뒤에 왔습니다.${c.phase.startsWith('하락') ? ` 이번에는 ${ym(now.pm)}의 가격이 가장 높았고, 지금은 ${k}개월 뒤입니다.` : now.up ? (chipDn() ? upBut() : ' 이번에는 D램 수출가격이 아직 내리지 않았습니다.') : ` 이번 가격은 ${ym(now.pm)}에 가장 높았고, 그 뒤로 조금 내렸습니다.`}`),
      grp(1, '둘째 길', '가격이 다시 빨라짐', `상승이 둔화된 ${TIMES2[slow.length] || slow.length} 번 가운데 ${TIMES2[re.length] || re.length} 번이 이 길이었습니다.${c.phase === '상승 가속' ? ' 이번에도 가격이 다시 빨라졌습니다.' : c.phase.startsWith('하락') ? ' 이번에는 가격이 내려 이 길에서 벗어났습니다.' : c.run > mon6 && fall <= deep ? ` 그때는 둔화가 ${mon6}개월을 넘지 않았는데, 이번에는 ${c.run}개월째입니다.` : fall > deep ? (c.run > mon6 ? ` 그때는 둔화가 ${mon6}개월을 넘지 않았고 주가도 ${n(deep, 0)}%까지만 내렸습니다. 이번에는 둔화가 더 길고, 주가는 ${+one('mkt').base.slice(5)}월 말보다 ${n(fall, 0)}% 내렸습니다.` : ` 그때는 주가가 ${n(deep, 0)}%까지만 내렸고, 이번에는 ${+one('mkt').base.slice(5)}월 말보다 ${n(fall, 0)}% 내렸습니다.`) : ''}`)));
  },
  // 지난 저점마다 주가가 10개월 평균을 넘은 때와 그 뒤
  reb(box) {
    const {lows} = backRows(), ym2 = (m) => E('span', 'nb', `${m.slice(0, 4)}년 ${+m.slice(5)}월`), {off, ms} = sigPast();
    box.replaceChildren(table([['주가 저점'], ['평균보다 높아진 때', 'r'], [['그때까지', sm('저점보다')], 'r'], ['그 뒤 1년', 'r']], [...lows.map((r) => [b(ym2(r.m)), [`${r.k}개월 뒤`, sm(ym2(r.z))], `${s(r.up, 0)}%`, num(r.y1) ? `${s(r.y1, 0)}%` : '–']), {c: 'cur', k: [b('지금'), [sigOf('고점', 'stock').on ? '아직' : '높아져 있음', sm(`평균보다 ${n(Math.abs(off(last(ms))), 0)}% ${off(last(ms)) < 0 ? '낮음' : '높음'}`)], '', '']}], {cls: 'vt bkt', w: [30, 28, 21, 21]}));
  },
  // 저점이던 달, 지금, 비슷했지만 저점이 아니던 때, 비슷하지 않았는데 오른 때를 같은 크기로 적는다
  lows(box) {
    const {lows, now, like, unlike, base} = lowRows(), p0 = (v) => (num(v) ? `${s(v, 0)}%` : '–'), x2 = (v) => (num(v) ? `${n(v, 2)}배` : '–'), ym2 = (m) => E('span', 'nb', `${m.slice(0, 4)}년 ${+m.slice(5)}월`), c1 = (v) => (num(v) ? `${v}개` : '–'), row = (r, sub) => [sub ? [ym2(r.m), sm(sub)] : ym2(r.m), c1(r.hi), p0(r.dram), p0(r.eq), x2(r.pbr)];
    box.replaceChildren(table([['때'], [['고점 신호', sm(`${PASTK.length}개 중`)], 'r'], [['D램 가격', sm('3개월 전보다')], 'r'], [['장비 수입', sm('1년 전보다')], 'r'], [['후행 PBR', sm(A)], 'r']], [{c: 'grp', k: ['주가가 가장 낮았던 달']}, ...lows.map((r) => row(r)), {c: 'cur', k: [[b('지금'), sm(`통계는 ${+now.dm.slice(5)}월`)], c1(now.hi), p0(now.dram), p0(now.eq), x2(now.pbr)]}, {c: 'grp', k: ['비슷했지만 저점이 아니던 때']}, row(like, `${n(-like.deep, 0)}% 더 내림`), {c: 'grp', k: ['비슷하지 않았는데 주가가 오른 때']}, ...unlike.map((r) => row(r, num(r.six) ? `석 달 뒤 ${s(r.six, 0)}%` : '')), {c: 'sum', k: [['모든 달의 비율', sm('2011년 이후')], [`${n(base.hi, 0)}%`, sm('5개 이상')], [`${n(base.dram, 0)}%`, sm('내린 달')], [`${n(base.eq, 0)}%`, sm('30% 이하')], [`${n(base.pbr, 0)}%`, sm('1.2배 이하')]]}], {cls: 'lowt', w: [30, 14, 18, 19, 19]}));
  },
  cuts(box) {
    const row = (h, r, c) => ({c: c || '', k: [h, [r.t, sm([`${r.d}. 출처: `, ...cites(r.s)])]]}), v = cutsOf().map((r) => row(E('span', 'nb', `${r.m.slice(0, 4)}년 ${+r.m.slice(5)}월`), r)), c1 = cutNew(), now1 = c1 ? {t: c1.detail, d: `${md(c1.asof)}, ${c1.item}`, s: [[c1.source, c1.url]]} : kstDay() <= CUTNOW.to ? CUTNOW : null;
    box.replaceChildren(table([['주가 저점'], ['앞뒤 석 달 안에 나온 발표']], [...v, ...(now1 ? [row(b('지금'), now1, 'cur')] : [])], {cls: 'cutt', w: [29, 71]}));
  },
  lead(box) {
    box.replaceChildren(table([['지표'], ['주가보다 늦은 기간', 'r'], ['상관계수', 'r'], ['지금(1년 전보다)', 'r']], lagRows().map((r) => [b(r.t), r.c1 < .5 ? '뚜렷하지 않음' : r.lo > 0 ? range2(r.lo, r.hi, '개월') : r.hi <= 0 ? '늦지 않음' : `${r.hi}개월 이내`, n(r.c0, 1) === n(r.c1, 1) ? n(r.c1, 1) : `${n(r.c0, 1)}~${n(r.c1, 1)}`, [`${s(r.now, 0)}%`, sm(`${+r.m.slice(5)}월`)]]), {cls: 'vt ldt', w: [33, 27, 19, 21]}));
  },
});
// ---------- 사이클 화면: 지금 주가에 담긴 가격 하락, 고점과 저점 때의 이익, 과거 순서를 옮긴 날짜, 이번에 다른 점 ----------
// 저장된 분기 실적은 2014년부터여서, 그 앞의 분기 영업이익(조 원, 연결 기준)은 두 회사의 발표문에서 옮겼다(주소는 NOTE.txt 2027년 1월 2일). SK하이닉스의 2010년 1분기는 연간 2.975에서 나머지 세 분기를 뺀 값이다
const OP10 = {sec: [4.41, 5.01, 4.86, 3.01, 2.95, 3.75, 4.25, 5.3, 5.85, 6.72, 8.12, 8.84], hyn: [.741, 1.016, .924, .294, .323, .447, -.277, -.167, -.26, .023, -.015, .055]};
const opAll = (co) => { const k = `${co}_op`, m = new Map(OP10[co].map((v, i) => [M.step('2010Q1', i), v])); D('histq').forEach((r) => { if (num(r[k])) m.set(r.quarter, +r[k]); }); D('earnings').forEach((r) => { if ((r.kind === '실적' || r[`${co}_done`]) && num(r[k]) && !m.has(r.quarter)) m.set(r.quarter, +r[k]); }); return m; };
const doneQ = (op) => [...op.keys()].sort().pop();
// 아직 발표되지 않은 분기의 증권사 전망. 배열의 값은 [분기, 조 원]이다
const futOp = (co) => { const c = one('cons_view', (r) => r.co === co && r.quarter), at = doneQ(opAll(co)), i = co === 'sec' ? 0 : 1, L = c && c.period > at ? [[c.period, c.op]] : []; return [...L, ...nextFq(L.length ? c.period : at).map((x) => [x.q, x.v[i]])]; };
// 사이클마다: D램 가격이 내린 폭(dn), 주가 고점과 저점이 있던 분기의 영업이익(oa, oz), 가격 고점 무렵의 최고 이익(ot)과 그 뒤의 최저 이익(ob), 그 회사 주가가 고점에서 저점까지 내린 폭(own, fall은 두 회사 평균). 지금은 저점 대신 가장 최근에 발표된 분기를 쓴다
let cycBox = null; const cyc = (co) => {
  cycBox = cycBox && cycBox.at === asof() ? cycBox : {at: asof()}; if (cycBox[co]) return cycBox[co];
  const op = opAll(co), at = doneQ(op), S = M.shift, {old, now} = seqRows(), px = new Map(D('monthly').filter((r) => num(r.dram_px)).map((r) => [r.month, r.dram_px])), st = new Map(D('monthly').filter((r) => num(r[co])).map((r) => [r.month, r[co]])), end = [...px.keys()].sort().pop();
  return (cycBox[co] = [...old, now].map((r) => {
    const q1 = M.quarter(S(r.pm, r.low)), qa = M.quarter(S(r.pm, r.q)), qz = r.live && q1 > at ? at : q1, qp = M.quarter(r.pm), till = r.live ? at : M.step(M.quarter(S(r.pm, r.t)), 1), top = [-1, 0, 1, 2].map((i) => M.step(qp, i)).filter((q) => op.has(q) && q <= till).reduce((a, q) => (!a || op.get(q) > op.get(a) ? q : a), '');
    let bot = top; for (let q = top; q && q <= till; q = M.step(q, 1)) if (op.has(q) && op.get(q) < op.get(bot)) bot = q;
    return {...r, op, qa, qz, own: (st.get(S(r.pm, r.low)) / st.get(S(r.pm, r.q)) - 1) * 100, oa: op.get(qa), oz: op.get(qz), more: op.get(at) > op.get(M.step(at, -1)), top, bot, ot: op.get(top), ob: op.get(bot), till, dn: (px.get(r.live ? end : S(r.pm, r.t)) / px.get(r.pm) - 1) * 100, pxm: end};
  }));
};
// 가장 최근 사이클부터 거슬러, 두 회사 모두 주가의 고점과 저점이 이익의 고점과 저점보다 늦지 않았던 것만 모은다. dtop과 dbot은 SK하이닉스의 이익이 가장 많던 분기 말과 가장 적던 분기 말에 두 회사 주가가 고점보다 몇 % 낮고 저점보다 몇 % 높았는지이다
const ahead = () => {
  const P2 = COS.map(([co]) => cyc(co).slice(0, -1)), H = cyc('hyn').slice(0, -1), mo = new Map(D('monthly').map((r) => [r.month, r])), end = (q) => `${q.slice(0, 4)}-${String(q[5] * 3).padStart(2, '0')}`, avg = (a, z) => ((mo.get(z).sec / mo.get(a).sec + mo.get(z).hyn / mo.get(a).hyn) / 2 - 1) * 100, out = [];
  for (let i = H.length - 1; i >= 0 && P2.every((L) => L[i].qa <= L[i].top && L[i].qz <= L[i].bot); i--) { const r = H[i]; out.unshift({nm: r.nm, dtop: avg(M.shift(r.pm, r.q), end(r.top)), dbot: avg(M.shift(r.pm, r.low), end(r.bot))}); }
  return out;
};
const opChg = (a, z) => (z < 0 ? '적자' : a > 0 ? `${s((z / a - 1) * 100, 0)}%` : '–');
// 지금 주가가 되려면 2029년부터 메모리 가격이 2026년 3분기보다 몇 % 낮아야 하는지(두 회사). hard는 2027~2028년 이익까지 급락할 때이고, q는 그때의 분기 영업이익이다
let fallBox = null; const priced = () => {
  if (fallBox && fallBox.at === asof()) return fallBox; const o = START(), o2 = {...o, ...presets().near.find((x) => x.k === 'crash').o}, L = COS.map(([co]) => { const c = core(co, o2), z = origin(co).late; return {co, v: 100 - levelOf(co, o, z), hard: 100 - levelOf(co, o2, Math.max(0, c.need(c.now))), q: z / (one('valbase', (r) => r.id === co).ni_ratio / 100) / 4}; }), v = L.map((r) => r.v), mid = sum(v) / 2, near = Math.abs(v[0] - v[1]) <= 5;
  return (fallBox = {at: asof(), L, mid, near, lo: near ? mid : Math.min(...v), hi: near ? mid : Math.max(...v), hard: sum(L.map((r) => r.hard)) / 2, q: Object.fromEntries(L.map((r) => [r.co, r.q]))});
};
// 과거의 순서를 이번 D램 가격의 고점에 맞추어 날짜로 옮긴다. x는 달의 번호(mi)이고, 분기로만 아는 것은 그 분기의 가운데 달에 놓는다
const qMid = (q) => mi(`${q.slice(0, 4)}-${String(q[5] * 3 - 1).padStart(2, '0')}`), qGap = (a, z) => (+z.slice(0, 4) - +a.slice(0, 4)) * 4 + (+z[5] - +a[5]);
const whenRows = () => {
  const L = cyc('hyn'), now = last(L), old = L.slice(0, -1), m0 = mi(now.pm), q0 = M.quarter(now.pm), nm = (r) => r.nm.slice(2, 4);
  const qs = (k) => { const g = old.map((r) => qGap(M.quarter(r.pm), r[k])), a = Math.min(...g), z = Math.max(...g); return {v: old.map((r, i) => ({nm: nm(r), x: qMid(M.step(q0, g[i])), q: M.step(q0, g[i])})), a: M.step(q0, a), z: M.step(q0, z), g: [a, z], q: 1}; }, ms = (f) => { const g = old.map((r) => f(r)), a = Math.min(...g), z = Math.max(...g); return {v: old.map((r, i) => ({nm: nm(r), x: m0 + g[i]})), a: im(m0 + a), z: im(m0 + z), g: [a, z]}; };
  return [{k: 'top', t: `${B} 이익 고점`, c: C.b, ...qs('top')}, {k: 'low', t: '주가 저점', c: 'var(--two)', ...ms((r) => r.low)}, {k: 'bot', t: `${B} 이익 저점`, c: C.b, ...qs('bot')}, {k: 'px', t: 'D램 가격 저점', c: 'var(--d3)', ...ms((r) => r.t)}];
};
// 두 회사의 월말 주가가 10개월 평균보다 2% 이상 높으면, 이번 고점 뒤에 주가가 가장 낮았던 달을 돌려준다. 아니면 빈 값이다
const lowNow = () => { const P1 = sigPast(), now = last(cyc('hyn')), m0 = M.shift(now.pm, now.q), v = D('monthly').filter((r) => r.month >= m0 && num(r.sec) && num(r.hyn)), a = v[0]; if (!a || P1.off(last(P1.ms)) < 2) return ''; const lo = v.reduce((x, r) => (r.sec / a.sec + r.hyn / a.hyn < x.sec / a.sec + x.hyn / a.hyn ? r : x)); return (lo.sec / a.sec + lo.hyn / a.hyn) / 2 < .85 ? lo.month : ''; };
// '2027년 3월~2028년 3월', 해가 같으면 '2027년 3~6월'
const spanYm = (a, z) => (a === z ? ym(a) : a.slice(0, 4) === z.slice(0, 4) ? `${a.slice(0, 4)}년 ${+a.slice(5)}~${+z.slice(5)}월` : `${ym(a)}~${ym(z)}`), spanQ = (a, z) => (a === z ? Q(a) : a.slice(0, 4) === z.slice(0, 4) ? `${a.slice(0, 4)}년 ${a[5]}~${z[5]}분기` : `${Q(a)}~${Q(z)}`), spanOf = (r) => (r.q ? spanQ(r.a, r.z) : spanYm(r.a, r.z));
// 소비자용 D램 계약가가 한 달에 9% 안팎 넘게 내리기 시작한 달(2018년 이후). down은 그 뒤 하락기로 이어졌는지이다. 2018년 10월은 4GB 모듈, 나머지는 DDR4 8Gb의 값이다
const FIRST = [
  {m: '2018-10', g: 10.14, down: 1, s: ['트렌드포스', 'https://www.trendforce.com/presscenter/news/20181105-10065.html']},
  {m: '2020-10', g: 8.95, down: 0, s: ['아시아경제', 'https://view.asiae.co.kr/en/article/2020103109554731375']},
  {m: '2021-10', g: 9.51, down: 1, s: ['아시아경제', 'https://view.asiae.co.kr/en/article/2021102916114732044']},
  {m: '2024-09', g: 17.07, down: 1, s: ['아시아경제', 'https://view.asiae.co.kr/en/article/2024093021535099114']},
];
// SK하이닉스의 이익이 가장 많았던 분기의 영업이익률(%). 회사 발표문의 매출과 영업이익으로 구했다
const OPM5 = {'2010Q2': 31, '2014Q4': 32, '2018Q3': 57, '2021Q4': 34, '2024Q4': 41};
// 이번에 다른 점. g는 1이면 유리, -1이면 불리이다. 더는 사실이 아니게 된 것은 저절로 빠진다
const difs = () => {
  const L = cyc('hyn'), now = last(L), old = L.slice(0, -1), N = TIMES2[old.length], P1 = sigPast(), out = [], rg = (v, d = 0) => `${n(Math.min(...v), d)}~${n(Math.max(...v), d)}`;
  const e0 = old.map((r) => P1.edge(r.pm, Math.max)).filter(num).map((x) => -x), e1 = -P1.edge(now.pm, Math.max);
  if (e1 > Math.max(...e0) + 5) out.push({id: 'px', g: 1, t: '주가가 먼저 크게 내렸습니다', a: `${rg(e0)}%`, z: `${n(e1, 0)}%`, p: `D램 가격이 고점이던 달(이번은 ${+now.pm.slice(5)}월) 말에 두 회사 주가가 최근 1년의 최고가보다 평균 몇 % 낮았는지입니다. 가격 하락이 이미 주가에 많이 들어 있을 수 있습니다.`});
  const pe = D('peers').find((r) => r.id === 'hyn'), m0 = Object.values(OPM5), cut = old.find((r) => r.nm === '2018년');
  if (pe && pe.opm > Math.max(...m0)) out.push({id: 'opm', g: 1, t: '가격이 크게 내려도 적자가 되기 어렵습니다', a: `${rg(m0)}%`, z: `${n(pe.opm, 0)}%`, p: `이익이 가장 많던 분기의 ${B} 영업이익률입니다. 판매량과 비용이 그대로면 가격이 ${n(pe.opm, 0)}% 내려야 이익이 없어집니다. 2018년에는 이익률 ${OPM5['2018Q3']}%에서 가격이 ${n(-cut.dn, 0)}% 내려 이익이 ${n((1 - cut.ob / cut.ot) * 100, 0)}% 줄었습니다.`});
  const lt = D('lta').find((r) => r.id === 'hyn'), lv = lt && /(\d{4})년과 (\d{4})년 생산능력의 (\d+)% 이상/.exec(lt.volume || '');
  if (lv) out.push({id: 'lta', g: 1, t: '팔 물량의 절반 이상을 미리 계약했습니다', a: '분기마다 계약', z: `${lv[3]}% 이상`, p: `${B}의 ${lv[1]}~${lv[2]}년 생산능력에서 장기계약이 차지하는 몫입니다. 물량은 덜 줄지만, 가격은 정한 범위 안에서 시장 가격을 따라갑니다.`});
  const iv = new Map(D('inventory').map((r) => [r.month, r.gap])), g0 = old.map((r) => ({nm: r.nm, v: iv.get(r.pm), dn: r.dn})).filter((r) => num(r.v)), g1 = one('inventory_now'), plus = g0.filter((r) => r.v > 0);
  if (g1.gap > 0 && plus.length === 1) out.push({id: 'inv', g: -1, t: '재고가 벌써 출하보다 빨리 늘고 있습니다', a: `${TIMES2[g0.length - 1]} 번은 느렸음`, z: `${n(g1.gap, 0)}%p 빠름`, p: `D램 가격이 고점일 때 재고가 출하보다 빨리 늘던 때는 ${plus[0].nm}뿐이었고, 그 뒤 D램 가격이 ${n(-plus[0].dn, 0)}% 내렸습니다.`});
  const c1 = cutNew(), fresh = kstDay() <= CUTNOW.to;
  if (cutsAll() && !c1 && fresh) out.push({id: 'cut', g: -1, t: '투자를 줄이겠다는 회사가 아직 없습니다', a: `${N} 번 모두 축소`, z: '2027년 확대', p: '과거 사이클에서는 주가 저점 앞뒤 석 달 안에 투자나 생산을 줄인다는 발표가 나왔습니다. 이번에는 이익이 많이 남아 줄일 까닭이 작습니다.'});
  if (cutsAll() && c1) out.push({id: 'cut', g: 1, t: '투자나 생산을 줄이겠다는 발표가 나왔습니다', a: `${N} 번 모두 축소`, z: '축소 발표', p: `${md(c1.asof)}: ${c1.detail} 지난 ${N} 번의 주가 저점은 모두 이런 발표 앞뒤 석 달 안에 있었습니다.`});
  const cx = D('share').filter((r) => r.product === 'dram' && num(r.cxmt)).sort(by('quarter')).pop();
  if (cx && cx.cxmt >= 5) out.push({id: 'cxmt', g: -1, t: '중국 CXMT가 네 번째로 큰 D램 회사가 되었습니다', a: '1% 미만', z: `${n(cx.cxmt, 0)}%`, p: `D램 매출 점유율이며, 과거의 값은 2023년입니다. 세 회사가 생산을 줄여도 CXMT가 늘리면 공급이 덜 줄어듭니다.`});
  return out;
};
Object.assign(T, {
  // ----- 맨 위: 지금 주가에 담긴 가격 하락 -----
  fallh: () => { const p = priced(); return p.lo < 3 ? '지금 주가에는 메모리 가격의 하락이 담겨 있지 않습니다' : `지금 주가에는 메모리 가격이 약 ${range2(p.lo, p.hi, '%')} 내리는 경우가 담겨 있습니다`; },
  fallsay: () => {
    const p = priced(), L = cyc('hyn'), now = last(L), old = L.slice(0, -1), deep = old.filter((r) => -r.dn > p.mid), k = old.length - deep.length, N = TIMES2[old.length];
    const real = now.dn > -.5 ? `실제 D램 수출가격은 ${mon(now.pxm)}까지 내리지 않았습니다.` : `실제 D램 수출가격은 ${ym(now.pm)}의 고점보다 ${n(-now.dn, 0)}% 내렸습니다.`;
    if (p.lo < 3) { const y = YR(), v = old.map((r) => -r.dn); return `두 회사가 ${y.z}년까지 증권사 전망대로 벌고, 그 뒤에도 메모리 가격이 ${Q(Q0)}보다 낮아지지 않아야 지금 주가가 됩니다. 지난 ${N} 번은 가격이 고점에서 ${n(Math.min(...v), 0)}~${n(Math.max(...v), 0)}% 내렸습니다. ${real}`; }
    const past = !deep.length ? `지난 ${N} 번의 하락은 모두 이보다 작았습니다.` : !k ? `지난 ${N} 번의 하락은 모두 이보다 컸습니다.` : `지난 ${N} 번 가운데 이보다 많이 내린 때는 ${deep.map((r) => `${r.nm}(${n(-r.dn, 0)}%)`).join(', ')}${deep.length === 1 ? '뿐' : ''}입니다.`;
    return `${past} ${real} 이번에 ${n(p.mid, 0)}%보다 덜 내리면 주가가 지나치게 내린 것이고, 더 내려서 오래가면 덜 내린 것입니다.`;
  },
  fallcap: () => { const p = priced(), y = YR(), bar = '과거의 막대는 D램 수출가격이 고점에서 저점까지 내린 폭입니다.'; return p.lo < 3 ? bar : `두 회사가 ${y.z}년까지 증권사 전망대로 벌고, ${y.n}년부터 ${Q(Q0)}보다 ${n(p.mid, 0)}% 낮은 메모리 가격이 이어진다고 볼 때입니다(판매량과 비용은 ${y.z}년 기준). ${bar}`; },
  // ----- 고점과 저점 때의 이익 -----
  seqh: () => { const k = ahead().length; return k > 1 ? `최근 ${TIMES2[k]} 번은 주가가 이익보다 먼저 내리고 먼저 올랐습니다` : '주가와 이익 가운데 먼저 움직인 쪽은 사이클마다 달랐습니다'; },
  sequnit: () => '막대는 분기 영업이익(조 원)이고, 색칠한 막대가 주가 고점과 저점 때입니다. 왼쪽의 주가는 고점에서 저점까지, 이익은 가장 많던 분기에서 가장 적던 분기까지의 변화입니다.',
  seqsay: () => {
    const v = ahead(), now = last(cyc('hyn')), f = (k) => v.map((r) => Math.abs(r[k])), rg = (x) => range2(Math.round(Math.min(...x)), Math.round(Math.max(...x)), '%');
    return `${B}의 이익이 가장 많던 분기 말에 두 회사 주가는 이미 고점보다 평균 ${rg(f('dtop'))} 낮았고, 이익이 가장 적던 분기 말에는 이미 저점보다 ${rg(f('dbot'))} 높았습니다. ${now.more ? (now.fall < -10 ? `이번에도 이익은 늘고 있는데 두 회사 주가는 이미 고점보다 평균 ${n(-now.fall, 0)}% 내렸습니다.` : '지금은 이익이 늘고 있고 주가도 고점에 가깝습니다.') : '이번에는 이익도 줄기 시작했습니다.'}`;
  },
  // ----- 과거의 순서를 옮긴 날짜 -----
  whenh: () => { const r = whenRows().find((x) => x.k === 'low'), z = lowNow(); return z ? `주가는 ${ym(z)}에 저점을 지났을 가능성이 높습니다` : r.a === r.z ? `과거 사이클대로면 주가 저점은 ${ym(r.a)}입니다` : `과거 사이클대로면 주가 저점은 이르면 ${ym(r.a)}, 늦으면 ${ym(r.z)}입니다`; },
  whenunit: () => { const L = cyc('hyn'), now = last(L); return `D램 수출가격이 ${ym(now.pm)}에 고점이었다고 볼 때입니다. 과거의 주가 저점은 가격 고점에서 ${groupSay(L.slice(0, -1).map((r) => r.low), '개월')} 뒤였습니다. 점 하나가 과거의 한 번입니다.`; },
  // ----- 이번에 다른 점 -----
  difh: () => { const v = difs(), a = v.some((r) => r.id === 'opm'), z = v.some((r) => r.id === 'cut' && r.g < 0); return a && z ? '이번에는 적자까지 갈 가능성은 작지만, 하락이 길어질 수 있습니다' : a ? '이번에는 가격이 크게 내려도 적자까지 갈 가능성이 작습니다' : '이번에는 이런 점이 과거와 다릅니다'; },
  difunit: () => '지난 다섯 번과 견준 것이며, 제목은 이 사이트의 판단입니다.',
});
Object.assign(V, {
  // 지난 다섯 번의 D램 가격 하락과 지금 주가에 담긴 하락. 점선은 지금 주가에 담긴 폭이다
  falls(box) {
    const L = cyc('hyn'), now = last(L), p = priced(), wide = box.clientWidth >= 480, rh = wide ? 46 : 37, top = 34, lw = wide ? 84 : 70, rw = wide ? 112 : 98, R = [...L.slice(0, -1).map((r) => ({nm: r.nm, v: -r.dn, op: opChg(r.ot, r.ob), tip: [['D램 수출가격', `${ym(r.pm)}부터 ${r.t}개월 동안 ${s(r.dn, 0)}%`], [`${B} 분기 이익`, `${Q(r.top)} ${n(r.ot)}조 원에서 ${Q(r.bot)} ${n(r.ob)}조 원`]]})), {nm: '지금 주가', v: Math.max(0, p.mid), op: opChg(now.oz, p.q.hyn), hot: 1, none: p.lo < 3, tip: [...p.L.map((r) => [nameOf2(r.co), `약 ${n(r.v, 0)}% 내리는 경우`]), [`${YR().span} 이익도 급락하면`, `약 ${n(p.hard, 0)}%`], [`${B} 분기 이익`, `${n(now.oz, 0)}조 원에서 약 ${n(p.q.hyn, 0)}조 원`]]}];
    const f = frame(box, top + R.length * rh + 4, R.map((r) => `${r.nm} ${n(r.v, 0)}% 하락, ${B} 이익 ${r.op}`).join('. ')), mx = Math.max(100 * .84, ...R.map((r) => r.v)), X = (v) => lw + (v / mx) * (f.w - lw - rw - 48), xn = X(R[R.length - 1].v), yL = top + (R.length - 1) * rh;
    f.g.append(text(lw, 15, '메모리 가격이 내린 폭', 'start'), text(f.w, 15, `${B} 영업이익`, 'end'), G('rect', {x: 0, y: yL + 1, width: f.w, height: rh - 2, rx: 10, style: 'fill:rgb(255 255 255/.1)'}), G('line', {x1: xn, x2: xn, y1: top - 6, y2: yL + 4, style: 'stroke:var(--down);stroke-width:1.6;stroke-dasharray:3 4'}));
    R.forEach((r, i) => {
      const y = top + i * rh + rh / 2, e = G('rect', {x: 0, y: y - rh / 2, width: f.w, height: rh, style: 'fill:transparent'});
      f.g.append(text(r.hot ? 9 : 0, y + 5, r.nm, 'start', 'k'), G('path', {d: `M${lw} ${y - 9}h${Math.max(0, X(r.v) - lw - 4).toFixed(1)}a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4h-${Math.max(0, X(r.v) - lw - 4).toFixed(1)}z`, style: `fill:${r.hot ? 'var(--down)' : 'var(--g4)'}`}), r.hot ? '' : G('rect', {x: X(r.v) + 5, y: y - 9, width: tw(`−${n(r.v, 0)}%`) + 7, height: 18, style: 'fill:var(--paper)'}), text(X(r.v) + 8, y + 5, r.none ? '없음' : `−${n(r.v, 0)}%`, 'start', 'k'), text(f.w - (r.hot ? 9 : 0), y + 5, r.op, 'end', 'k'));
      hover(e, () => [r.hot ? '지금 주가에 담긴 하락' : `${r.nm}의 하락`, r.tip]); f.g.append(e);
    });
  },
  // D램 가격의 고점에 맞춘 지난 다섯 번과 지금. 막대는 분기 영업이익이고, 빈 점은 주가 고점, 찬 점은 주가 저점, 칠한 바탕은 D램 가격이 내린 기간이다
  seq(box) {
    const wide = box.clientWidth >= 820, k = (c, t) => E('span', '', E('i', c), t), leg = E('div', 'leg sql', k('sqo', '주가 고점'), k('sqd', '주가 저점'), k('sqb', 'D램 가격이 내린 기간'), k('sqh', '증권사 전망'));
    const one1 = (co, e) => {
      const L = cyc(co), col = co === 'sec' ? C.a : C.b, fut = futOp(co), rh = 94, top = 24, lw = 76, lo = -9, hi = Math.max(...L.map((r) => r.t || 0)) + 2, W = (r) => (r.nm.length > 3 ? r.nm.slice(0, 4) : r.nm);
      const f = frame(e, top + L.length * rh + 22, L.map((r) => `${r.live ? '지금' : r.nm}: 주가 고점 때 ${Q(r.qa)} 영업이익 ${n(r.oa)}조 원, ${r.live ? '가장 최근' : '주가 저점 때'} ${Q(r.qz)} ${n(r.oz)}조 원, 주가 ${s(r.own, 0)}%`).join('. ')), X = (m) => lw + ((m - lo) / (hi - lo)) * (f.w - lw - 2), U = X(1) - X(0), wq = U * 3, yE = top + L.length * rh;
      f.g.append(text(X(0), 13, 'D램 가격 고점', 'middle', 'k'));
      L.forEach((r, i) => {
        const y0 = top + i * rh, ys = y0 + 15, b0 = y0 + 38, b1 = y0 + rh - 15, off = (q) => qMid(q) - mi(r.pm), Lq = []; for (let q = M.step(M.quarter(r.pm), -4); q <= r.till; q = M.step(q, 1)) if (r.op.has(q) && off(q) >= lo + .6 && off(q) <= hi - .6) Lq.push({q, v: r.op.get(q)}); if (r.live) fut.forEach(([q, v]) => { if (off(q) <= hi - .6) Lq.push({q, v, g: 1}); });
        const mx = Math.max(0, ...Lq.map((x) => x.v)), mn = Math.min(0, ...Lq.map((x) => x.v)), b2 = mn < 0 ? b1 - 5 : b1, Y = (v) => b0 + ((mx - v) / (mx - mn)) * (b2 - b0);
        if (r.live) f.g.append(G('rect', {x: 0, y: y0 - 2, width: f.w, height: rh + 1, rx: 12, style: `fill:${C.now};opacity:.5`})); else if (i) f.g.append(G('line', {x1: 0, x2: f.w, y1: y0 - 2, y2: y0 - 2, class: 'gl'}));
        const t1 = r.live ? (r.up ? 0 : mi(r.pxm) - mi(r.pm)) : r.t; if (t1 > 0) f.g.append(G('rect', {x: X(0), y: y0 + 3, width: X(t1) - X(0), height: rh - 10, rx: 6, style: 'fill:var(--d1)'}));
        f.g.append(G('line', {x1: X(0), x2: X(0), y1: y0 + 2, y2: y0 + rh - 6, class: 'sq0'}), G('line', {x1: lw - 4, x2: f.w, y1: Y(0), y2: Y(0), class: 'zl'}));
        const px0 = r.live ? 9 : 0, chg = r.live ? (r.more ? '증가 중' : '감소 중') : opChg(r.ot, r.ob); f.g.append(text(px0, y0 + 20, r.live ? '지금' : W(r) + '년', 'start', 'big2'), text(px0, y0 + 43, `주가 ${s(r.own, 0)}%`, 'start', 'k'), text(px0, y0 + 62, `이익 ${chg}`, 'start', 'k'));
        Lq.forEach(({q, v, g}) => { const hot = !g && (q === r.qa || q === r.qz), x = X(off(q)) - wq / 2 + 1, y = Math.min(Y(v), Y(0)), h = Math.max(1.5, Math.abs(Y(v) - Y(0))); f.g.append(G('rect', {x, y, width: Math.max(2, wq - 2), height: h, rx: Math.min(3, h / 2), style: hot ? `fill:${col}` : g ? `fill:${window.PAGE.hatch(f.g, col)};stroke:${col};stroke-width:1` : 'fill:var(--c5);stroke:var(--c4);stroke-width:.8'})); });
        const xa = X(off(r.qa)), xz = X(off(r.qz)), close1 = Math.abs(xz - xa) < 36, lab = (q, x, v, a) => num(v) && f.g.append(text(x + (a === 'end' ? wq / 2 - 3 : a === 'start' ? -wq / 2 + 3 : 0), v < 0 ? Y(v) + 14 : Y(v) - 5, n(v, v >= 20 ? 0 : 1), a, 'k halo')); lab(r.qa, xa, r.oa, close1 ? (xa < xz ? 'end' : 'start') : 'middle'); if (r.qz !== r.qa) lab(r.qz, xz, r.oz, close1 ? (xa < xz ? 'start' : 'end') : 'middle');
        const lf = last(Lq); if (lf && lf.g) f.g.append(text(X(off(lf.q)) + wq / 2 + 5, Y(lf.v) + 11, `${lf.q.slice(2, 4)}년 ${lf.q[5]}분기 ${n(lf.v, 0)}`, 'start', 'k'));
        const c = 'var(--two)'; f.g.append(G('line', {x1: X(r.q), x2: X(r.low) - (r.live ? 2 : 0), y1: ys, y2: ys, style: `stroke:${c};stroke-width:3.4;stroke-linecap:round`}), G('circle', {cx: X(r.q), cy: ys, r: 5, style: `fill:var(--paper);stroke:${c};stroke-width:2.5`}));
        if (r.live) f.g.append(G('path', {d: `M${X(r.low) + 1} ${ys - 5}l6 5l-6 5`, style: `fill:none;stroke:${c};stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round`})); else f.g.append(G('circle', {cx: X(r.low), cy: ys, r: 6.5, style: `fill:${c}`}), text(X(r.low) + 11, ys + 4.5, `${r.low}개월 뒤`, 'start', 'lowm k'));
        const hit = G('rect', {x: lw - 4, y: y0, width: f.w - lw + 4, height: rh - 2, style: 'fill:transparent'}); hover(hit, (v) => { const x = (v.clientX - f.g.getBoundingClientRect().left) * (f.w / f.g.getBoundingClientRect().width), z = Lq.reduce((a, q) => (Math.abs(X(off(q.q)) - x) < Math.abs(X(off(a.q)) - x) ? q : a)); return [`${Q(z.q)}`, [['영업이익', `${n(z.v)}조 원${z.g ? '(전망)' : ''}`], ...(z.q === r.qa ? [['주가 고점', ym(M.shift(r.pm, r.q))]] : []), ...(!r.live && z.q === r.qz ? [['주가 저점', ym(M.shift(r.pm, r.low))]] : []), ...(z.q === r.top ? [['이익', '가격 고점 무렵의 최고']] : []), ...(!r.live && z.q === r.bot ? [['이익', '그 뒤의 최저']] : [])]]; }); f.g.append(hit);
      });
      [12, 24].filter((m) => m < hi - 2).forEach((m) => f.g.append(text(X(m), yE + 15, `${m / 12}년 뒤`, 'middle')));
    };
    if (wide) { const g = COS.map(() => E('div', '')); box.replaceChildren(leg, E('div', 'g2', COS.map(([co], i) => E('div', '', E('h3', 'cap', coName(co)), g[i])))); COS.forEach(([co], i) => one1(co, g[i])); return; }
    const g = E('div', ''); box.replaceChildren(chooser(box, 'seq', '회사', COS.map(([co, nm]) => [co, nm]), 'seqco'), leg, g); one1(pick.seqco, g); draw('seqtab');
  },
  // 과거의 순서를 이번 날짜로 옮긴 점
  whenline(box) {
    const R = whenRows(), now = last(cyc('hyn')), rh = 52, top = 26, all = R.flatMap((r) => r.v.map((x) => x.x)), t0 = mi(kstDay().slice(0, 7)) + (+kstDay().slice(8) - 1) / 30, x0 = Math.min(mi(now.pm), t0) - 2.6, x1 = Math.max(...all) + 1.4, f = frame(box, top + R.length * rh, R.map((r) => `${r.t}: ${spanOf(r)}`).join('. ')), X = (m) => 7 + ((m - x0) / (x1 - x0)) * (f.w - 14), yE = top + R.length * rh - 6;
    for (let y = Math.ceil(x0 / 12); y * 12 < x1; y++) f.g.append(G('line', {x1: X(y * 12), x2: X(y * 12), y1: top - 6, y2: yE, class: 'gl'}), text(X(y * 12) + 5, 14, `${y}년`, 'start'));
    f.g.append(G('line', {x1: X(t0), x2: X(t0), y1: top - 6, y2: yE, style: 'stroke:var(--ink);stroke-width:1.5'}), text(X(t0) - 5, 14, '지금', 'end', 'k'));
    R.forEach((r, i) => {
      const y = top + i * rh + 12, yd = y + 17, seen = new Map(), xs = [...r.v].sort((a, z) => a.x - z.x).map((v) => { const j = seen.get(v.x) || 0; seen.set(v.x, j + 1); return X(v.x) + j * 7; }).sort((a, z) => a - z);
      const bg = (x, w) => G('rect', {x, y: y - 13, width: w, height: 18, style: 'fill:var(--paper)'}), w2 = tw(spanOf(r)) + 6; f.g.append(bg(0, tw(r.t) + 6), bg(f.w - w2, w2), text(0, y, r.t, 'start', 'k'), text(f.w, y, spanOf(r), 'end', 'k2'), G('line', {x1: xs[0], x2: last(xs), y1: yd, y2: yd, style: `stroke:${r.c};stroke-width:12;stroke-linecap:round;opacity:.18`}));
      xs.forEach((x) => f.g.append(G('circle', {cx: x, cy: yd, r: 5.5, style: `fill:${r.c};stroke:var(--paper);stroke-width:1.5`})));
      const e = G('rect', {x: 0, y: y - 14, width: f.w, height: rh, style: 'fill:transparent'}); hover(e, () => [r.t, r.v.map((v) => [`20${v.nm}년과 같으면`, r.q ? Q(v.q) : ym(im(v.x))])]); f.g.append(e);
    });
  },
  // 날짜를 읽을 때 함께 볼 것: 고점이 맞는지, 이익 전망과 맞는지, 더 일찍 올 수 있는지, 무엇으로 확인하는지
  whenlist(box) {
    const R = whenRows(), L = cyc('hyn'), old = L.slice(0, -1), now = last(L), N = TIMES2[old.length], top1 = R.find((r) => r.k === 'top'), z = chipDn(), fut = futOp('hyn'), hi = fut.length ? fut.reduce((a, x) => (x[1] >= a[1] ? x : a)) : null, P1 = sigPast(), off = P1.off(last(P1.ms)), ok = FIRST.filter((r) => r.down).length, fall = old.map((r) => -r.fall), dur = now.low - now.q, k = backRows().lows.map((r) => r.k), out = [];
    const run = last(phaseRuns()), slow = slowPast(), mx = Math.max(0, ...slow.filter((r) => r.up).map((r) => r.n)), long = slow.filter((r) => r.n > mx), nx = M.shift(one('phase_now').month, 1), next1 = `${mon(M.shift(nx, 1))} 중순에 나오는 ${mon(nx)} 수출가격으로 확인할 수 있습니다.`, late = run.p === '상승 둔화' && run.n > mx && long.length > 1 && long.every((r) => !r.up);
    if (now.up && z && z.g >= 8.9) out.push([late ? `${+now.pm.slice(5)}월이 고점이었을 가능성이 높습니다` : `${+now.pm.slice(5)}월이 정말 고점일까`, `소비자용 D램 계약가가 ${mon(z.m)}에 ${n(z.g)}% 내렸고, 2018년 이후 이만큼 내리기 시작한 ${TIMES2[FIRST.length]} 번 가운데 ${TIMES2[ok]} 번은 하락이 이어졌습니다. ${late ? `수출가격의 상승이 ${TIMES2[mx]} 달 넘게 둔화된 ${TIMES2[long.length]} 번(${long.map((r) => `${r.b.slice(0, 4)}년`).join(', ')})도 모두 하락으로 끝났는데, 지금은 ${run.n}개월째입니다. ` : ''}${next1}`]);
    else if (now.up) out.push([`${+now.pm.slice(5)}월이 정말 고점일까`, `D램 수출가격이 아직 내리지 않아 고점을 지났는지 알 수 없습니다. ${next1}`]);
    if (hi && hi[0] > top1.z) out.push(['이익 전망과 맞지 않습니다', `과거 순서로는 ${B}의 이익이 늦어도 ${Q(top1.z)}에 고점이지만, 증권사들은 ${hi[0].slice(0, 4) === top1.z.slice(0, 4) ? `${hi[0][5]}분기` : Q(hi[0])}까지 늘어난다고 봅니다. D램 가격이 더 오르거나 이익 전망이 낮아져야 합니다.`]);
    if (dur >= 4 && -now.fall > Math.max(...fall)) out.push(['저점이 더 일찍 올 수도 있습니다', `두 회사 주가(월말 기준 평균)가 고점에서 저점까지 내린 기간은 과거 ${groupSay(old.map((r) => r.low - r.q), '개월')}이었습니다. 이번은 ${now.low - now.q}개월째이고, 이미 ${n(-now.fall, 0)}% 내려 과거(${n(Math.min(...fall), 0)}~${n(Math.max(...fall), 0)}%)보다 많이 내렸습니다.`]);
    out.push([lowNow() ? '저점을 지났다고 보는 까닭' : '저점은 지난 뒤에야 알 수 있습니다', [`지난 ${N} 번의 저점은 월말 주가가 10개월 평균보다 2% 이상 높아졌을 때 확인됐고, 그때는 저점에서 ${range2(Math.min(...k), Math.max(...k), '개월')}이 지난 뒤였습니다. 지금 주가는 평균보다 ${n(Math.abs(off), 0)}% ${off < 0 ? '낮습니다' : '높습니다'}. `, E('button', {type: 'button', class: 'lnk', 'data-open': 'cycle-low', 'data-at': 'low-reb'}, '저점마다 확인된 때 보기')]]);
    box.replaceChildren(E('dl', 'wl', out.map(([t, p]) => E('div', '', E('dt', '', t), E('dd', '', p)))));
  },
  // 이번에 다른 점: 과거와 지금의 값을 나란히 놓고 뜻을 한두 문장으로 적는다
  differ(box) {
    const v = difs(), one1 = (r) => E('li', '', E('h4', '', r.t), E('p', 'dv2', E('span', '', sm('과거'), ' ', b(r.a)), E('i', {class: 'chev', 'aria-hidden': 'true'}), E('span', 'on', sm('지금'), ' ', b(r.z))), E('p', 'dp', r.p)), grp = (g, t, c) => { const L = v.filter((r) => r.g === g); return L.length ? E('div', '', E('h3', c, t), E('ul', 'df', L.map(one1))) : ''; };
    box.replaceChildren(E('div', 'dfw', grp(1, '과거보다 유리한 점', 'up'), grp(-1, '과거보다 불리한 점', 'dn')));
  },
  // 그림을 표로 옮긴 것: 주가의 고점과 저점 때, 이익이 가장 많던 때와 가장 적던 때의 분기 영업이익(조 원)
  seqtab(box) {
    const q2 = (q) => `${q.slice(2, 4)}년 ${q[5]}분기`, v = (q, x) => [b(n(x)), sm(q2(q))], one1 = (co) => table([['사이클'], ['주가 고점 때', 'r'], ['주가 저점 때', 'r'], ['최고 이익', 'r'], ['최저 이익', 'r']], cyc(co).map((r) => ({c: r.live ? 'cur' : '', k: [b(r.live ? '지금' : r.nm), v(r.qa, r.oa), r.live ? '–' : v(r.qz, r.oz), v(r.top, r.ot), r.live ? '–' : v(r.bot, r.ob)]})), {cls: 'opt', w: [18, 20.5, 20.5, 20.5, 20.5]}), cap1 = (co) => E('p', 'otc', `${nameOf2(co)} 분기 영업이익(조 원)`);
    box.replaceChildren(box.clientWidth >= 820 ? E('div', 'g2', COS.map(([co]) => E('div', '', cap1(co), one1(co)))) : E('div', '', cap1(pick.seqco), one1(pick.seqco)));
  },
});
// 분기 영업이익을 옮긴 두 회사의 발표문(2010~2012년)
const OPSRC = {hyn: [['2011년 2분기', '2q-2011-business-performance'], ['2011년 3분기', '3q-2011-business-performance'], ['2011년 연간', '2011-business-performance'], ['2012년 1분기', '2012-q1-business-performance'], ['2012년 2분기', '2q-2012-business-results'], ['2012년 3분기', 'sk-hynix-3q-2012-business'], ['2012년 4분기', 'operating-profit-turned-to-black-in-4q-2012']].map(([t, u]) => [t, `https://news.skhynix.co.kr/${u}/`]), sec: [['2010년 3분기', 'https://images.samsung.com/is/content/samsung/p5/global/ir/docs/20101029_conference_eng.pdf'], ['2011년 1분기', 'https://images.samsung.com/is/content/samsung/p5/global/ir/docs/20110429_conference_eng.pdf'], ['2011년 4분기', 'https://images.samsung.com/kdp/ir/events/2011/20120127_conference_kor.pdf'], ...[['2011년 2분기', '2분기-실적발표'], ['2011년 3분기', '2011년-3분기-실적-발표'], ['2012년 1분기', '2012년-1분기-실적-발표'], ['2012년 2분기', '2012년-2분기-실적발표'], ['2012년 3분기', '2012년-3분기-실적-발표'], ['2012년 4분기', '2012년-4분기-실적-발표']].map(([t, u]) => [t, `https://news.samsung.com/kr/${encodeURIComponent(`삼성전자-${u}`).toLowerCase()}`])]};
Object.assign(V, {
  seqsrc(box) {
    box.replaceChildren(E('p', '', 'D램 가격은 한국은행의 D램 수출물가지수(달러 기준)이며, 사이클마다 가장 높았던 달과 그 뒤 가장 낮았던 달을 찾았습니다. 같은 값이 이어지면 마지막 달을 씁니다. 막대의 높이는 줄마다 따로 맞추었습니다. 주가의 고점과 저점인 달은 삼성전자와 SK하이닉스의 월말 종가를 그 사이클의 최고값에 대한 비율로 바꾼 뒤 평균해서 찾았고, 줄마다 적은 주가의 변화는 그 두 달 사이에 그 회사의 주가가 내린 폭입니다. 삼성전자의 이익은 회사 전체의 값이라, 2010년대에는 휴대전화와 가전의 이익이 많이 섞여 있습니다. 다섯 번뿐이므로 확률이 아니라 과거의 경향으로 보셔야 합니다.'),
      E('p', '', '2010~2012년의 분기 영업이익은 두 회사의 발표문에서 확인했습니다. SK하이닉스: ', ...cites(OPSRC.hyn), '. 삼성전자: ', ...cites(OPSRC.sec), '.'));
  },
  whensrc(box) {
    box.replaceChildren(E('p', '', 'D램 수출가격이 고점이던 달에서 몇 달 뒤였는지(이익은 몇 분기 뒤였는지)를 이번 고점에 그대로 더한 날짜입니다. 다섯 번뿐이고 서로의 차이도 크므로, 예측이 아니라 범위로만 보셔야 합니다.'),
      E('p', '', '계약가가 한 달에 크게 내리기 시작한 때: ', ...FIRST.flatMap((r, i) => [i ? ', ' : '', `${ym(r.m)} −${n(r.g)}%(`, link(...r.s), ')']), '. 2018년은 4GB 모듈의 분기 평균이고 나머지는 DDR4 8Gb의 월간 값입니다. 2021년 1월의 반등은 ', link('뉴시스', 'https://mobile.newsis.com/view/NISX20210201_0001325543'), '에서 확인했습니다.'));
  },
  difsrc(box) {
    const lt = D('lta').find((r) => r.id === 'hyn'), cx = D('share').filter((r) => r.product === 'dram' && num(r.cxmt)).sort(by('quarter')).pop(), S1 = (t, ...k) => E('p', '', b(t), ' ', ...k);
    box.replaceChildren(
      S1('주가', '두 회사의 월말 종가가 최근 12개월의 최고값보다 몇 % 낮은지를 평균했습니다. 2010년에는 12개월 전의 자료가 없어 나머지 네 번만 비교했습니다.'),
      S1('이익률', 'SK하이닉스의 발표문에 나온 매출과 영업이익으로 계산했습니다: ', ...cites([['2010년 2분기', OPSRC.hyn[0][1]], ['2014년 4분기', 'https://news.skhynix.co.kr/4q-2014-business-performance/'], ['2018년 3분기', 'https://news.skhynix.co.kr/3q-2018-business-performance/'], ['2021년 4분기', 'https://news.skhynix.co.kr/2021-business-performance/'], ['2024년 4분기', 'https://news.skhynix.co.kr/business-results-2024/']]), '.'),
      lt ? S1('장기계약', '과거에는 분기마다 물량과 가격을 정했습니다(', link('아이뉴스24', 'https://m.inews24.com/v/2039045'), '). 지금의 계약 내용: ', ...srcs(lt).filter((x) => !(x && x.tagName === 'SMALL')), '.') : '',
      S1('재고', '국가데이터처 산업활동동향의 전자부품·컴퓨터 업종 지수를 1년 전과 비교한 증가율의 3개월 평균입니다.'),
      kstDay() <= CUTNOW.to ? S1('투자 계획', ...cites(CUTNOW.s), '. 과거의 발표는 ‘과거 주가 저점 때의 업황’ 창에 있습니다.') : '',
      cx ? S1('CXMT', `${cx.source}의 집계입니다: `, link('2023년(한국경제)', 'https://www.hankyung.com/article/202609032792i'), ', ', link(`${Q(cx.quarter)}(${cx.outlet})`, cx.url), '.') : '');
  },
});
// ---------- 홈: 이익 전망과 주가의 차이, 내린 까닭, 두 시각, 지금 주가에 담긴 이익, 확인할 자료, 달라진 점, 목표주가와 배당 ----------
// 달러 값: 소수점 아래가 없으면 적지 않는다. 억 달러가 만을 넘으면 조와 억으로 나눈다
const dol = (v) => n(v, Math.abs(v % 1) < .005 ? 0 : 2), usdE = (v) => (v >= 1e4 ? `${Math.floor(v / 1e4)}조 ${n(Math.round(v % 1e4), 0)}억 달러` : `${n(v, 0)}억 달러`);
const NOTE1 = '개인이 만든 참고 자료이며 투자 권유가 아닙니다.';
// 기준 달 뒤로 다음 해 이익 전망과 두 회사의 평균 주가가 몇 % 달라졌는지
const gapNow = () => { const v = window.PAGE.gapdata(), g = last(v.op), p = last(v.px); return {year: v.year, base: v.base, up: g ? g.v - 100 : 0, px: p.v - 100, top: p.x === mi(v.base)}; };
const pxSay = (z) => (z <= -44 && z >= -56 ? '주가는 절반으로 내렸습니다' : z < -3 ? `주가는 ${n(-z, 0)}% 내렸습니다` : z > 3 ? `주가도 ${n(z, 0)}% 올랐습니다` : '주가는 제자리입니다');
// 고점이던 달 뒤로 달마다: 두 회사의 평균 주가, 두 회사를 뺀 코스피 시가총액, 외국인 순매수, 미국 금리
const sinceTop = () => {
  const k = one('mkt'), sh1 = Object.fromEntries(D('valbase').map((r) => [r.id, r.shares])), px = new Map(D('monthly').filter((r) => r.sec && r.hyn).map((r) => [r.month, r])), cl = D('closes');
  const v = D('market').filter((r) => r.cap && r.month >= k.base && px.has(r.month)).sort(by('month')).map((r) => { const p = cl.find((c) => c.date === r.asof) || px.get(r.month); return {...r, sec: p.sec, hyn: p.hyn, ex: r.cap - (sh1.sec * p.sec + sh1.hyn * p.hyn) / 1e4}; });
  return v.slice(1).map((r, i) => { const p = v[i]; return {m: r.month, asof: r.asof, two: ((r.sec / p.sec + r.hyn / p.hyn) / 2 - 1) * 100, ex: (r.ex / p.ex - 1) * 100, frgn: r.frgn, us10: r.us10}; });
};
const mark1 = (t) => E('span', '', t, E('i', {class: 'chev', 'aria-hidden': 'true'})), goBtn = (t, id) => E('button', {type: 'button', class: 'to', 'data-go': id}, t), jump = (id) => (document.getElementById(id).matches('.dt') ? show(id) : go(id));
// 전망이 끝나는 해의 D램 가격을 숫자로 밝힌 기관. 내린다고 본 곳과 오른다고 본 곳을 나눈다
const px28 = (y) => {
  const L = D('houses').filter((r) => inTime(r) && /D램 가격/.test(r.view || '')).flatMap((r) => { const f = (w) => new RegExp(`${y}년[^.]*?(?:(\\d+)%|(절반))[^.]*?${w}`).exec(r.view), d = f('(?:하락|내)'), u = f('(?:상승|오)'), v = (m) => (m[1] ? +m[1] : 50); return d ? [{house: r.house, v: -v(d)}] : u ? [{house: r.house, v: v(u)}] : []; });
  return {n: L.length, dn: L.filter((x) => x.v < 0).map((x) => -x.v).sort((a, z) => a - z), list: L};
};
// 가격만 절반이 될 때의 영업이익률과 이익 변화. 이익률이 높을 때만 쓴다
const half = () => { const p = D('peers').find((r) => r.id === 'hyn'), m = p && +p.opm, q = p && /~(\d+)월$/.exec(p.period || ''); if (!m || m < 60 || !q) return null; const c = 100 - m, z = 50 - c; return {nm: B, q: +q[1] / 3, m, m2: (z / 50) * 100, d: (z / m - 1) * 100}; };
// '11월 30일'처럼 달의 끝 무렵이면 '11월 말'로 적는다
const ago1 = (d) => (+d.slice(8) >= 28 ? `${+d.slice(5, 7)}월 말` : md(d));
// 두 시각: 같은 항목을 양쪽에서 하나씩 읽는다. 셋째 값은 그 숫자가 아직 그쪽의 근거가 되는지이다
const views = () => {
  const y = YR(), a = String(y.a), z = String(y.z), R = [];
  const far = COS.map(([co, nm]) => { const v = D('brokers').filter((r) => r.co === co && num(r[`y${z}`])), f = (p) => (one('cons', (r) => r.co === co && r.period === p) || {}).op, lo = v.length ? v.reduce((m, r) => (r[`y${z}`] < m[`y${z}`] ? r : m)) : null, hi = v.length ? Math.max(...v.map((r) => r[`y${z}`])) : 0; return {co, nm, k: v.length, lo: lo && lo[`y${z}`], by: lo && lo.house, hi, c: f(z), p: f(a)}; }).filter((x) => x.k > 2 && x.c && x.p).sort((p, q) => (q.hi - q.lo) / q.c - (p.hi - p.lo) / p.c)[0];
  // 전망의 방향: 다음 해는 기준 날 뒤로 얼마나 높아졌는지, 그다음 해는 가장 높았던 날 뒤로 얼마나 낮아졌는지(두 회사 합계)
  const rv = [...D('revisions')].filter((r) => r.target === z && num(r.sum)).sort(by('date')), hi1 = rv.reduce((m, r) => (m && m.sum > r.sum ? m : r), null), d2 = hi1 ? (last(rv).sum / hi1.sum - 1) * 100 : 0, g0 = gapNow(), from0 = window.PAGE.gapdata().from, v7 = consSums(a), d1 = v7.length ? (last(v7)[1] / consTop(a) - 1) * 100 : 0;
  if (rv.length > 1 && from0) R.push({t: '두 회사 이익 전망의 변화', go: 'earn-rev', rev: z, l: [`${ago1(from0)} 이후 ${s(g0.up, 0)}%`, `${a}년 영업이익 전망의 합계`, g0.up >= 1.5], r: [`${ago1(hi1.date)} 이후 ${near0(d2) ? '제자리' : `${s(d2, 0)}%`}`, `${z}년 전망의 합계${d1 <= -.5 ? `. ${a}년은 ${s(d1, 0)}%` : ''}`, d2 <= -1]});
  if (far) R.push({t: `${far.nm}의 ${z}년 영업이익`, go: 'earn-brokers', co: far.co, l: [`${n(far.c, 0)}조 원`, `증권사 평균, ${a}년보다 ${s((far.c / far.p - 1) * 100, 0)}%`, far.c >= far.p * .97], r: [`${n(far.lo, 0)}조 원`, `가장 낮은 ${far.by}`, far.lo < far.p * .7]});
  const mv = srvMove(), q = mv && mv.q, c0 = mv && q.c.find((r) => r.m === mv.top.d.slice(0, 7));
  if (c0 && c0 !== q.z) { const u = (q.z.v / c0.v - 1) * 100, {w} = mv; R.push({t: `${mon(c0.m)} 이후 서버용 D램 가격`, go: 'price', l: [`계약가 ${s(u, 0)}%`, `모듈 32GB, ${mon(q.z.m)}까지`, u > 0], r: [`현물가 ${s(w, 0)}%`, chipDn() ? `${md(q.x.d)}까지. 소비자용은 ${mon(chipDn().m)} 계약가도 ${s(-chipDn().g, 0)}%` : `같은 제품, ${md(q.x.d)}까지`, w < 0]}); }
  const k = a.slice(2), p7 = poll(k), tf = D('houses').find((r) => r.house === '트렌드포스' && inTime(r)), g = tf && gapOf(tf, k);
  if (p7.n > 4) R.push({t: `${a}년 D램 수급`, go: 'supply', l: [`${p7.lack}곳 부족`, `전망한 ${p7.n}곳 가운데`, p7.lack > p7.n / 2], r: tf && tf[`b${k}`] === '과잉' ? [num(g) ? `${n(g, 0)}% 과잉` : '공급 과잉', `트렌드포스, ${md(tf.asof)}`, true] : [`${p7.rest}곳 ${p7.nm}`, `전망한 ${p7.n}곳 가운데`, p7.rest > 0]});
  const m = /(\d{4})년과 (\d{4})년 생산능력의 (\d+)% 이상/.exec((D('lta').find((r) => r.id === 'hyn') || {}).volume || ''), h = px28(z);
  if (m && m[2] === z && h.n > 2) R.push({t: `${z}년에 팔 물량과 가격`, go: 'price-long', l: [`${m[3]}% 이상 계약`, `${B} 생산능력 가운데(보도)`, true], r: [h.dn.length === h.n ? `${h.n}곳 모두 하락` : `${h.n}곳 중 ${h.dn.length}곳 하락`, `가격을 숫자로 밝힌 곳, ${h.dn[0]}~${last(h.dn)}%`, h.dn.length > h.n / 2]});
  const c = last(D('capex_sum')), f = one('fund_now');
  if (c && f) R.push({t: `빅테크 ${c.count}곳의 AI 투자`, go: 'supply-ocf', l: [c.yoy >= 40 ? times(1 + c.yoy / 100) : `${s(c.yoy, 0)}%`, `${c.quarter[5]}분기, 1년 전과 비교`, c.yoy > 0], r: [`번 돈의 ${n(f.ratio, 0)}%`, `1~9월 투자. 1년 전 ${n(f.prev, 0)}%`.replace('1~9월', String(f.period).replace(/^\d{4}년 /, '')), f.ratio > 100]});
  return {R, far, a, z};
};
// 새로 켜진 고점 신호를 문장으로 잇는다. [이어질 때, 끝날 때]. 1년 변화율을 보는 신호는 이름에 적힌 방향을 그대로 옮긴다
const TURN = {nand: ['낸드 가격이 내리고', '낸드 가격이 내렸습니다.'], spot: ['D램 현물가가 계약가보다 낮아지고', 'D램 현물가가 계약가보다 낮아졌습니다.'], inv: ['재고가 출하보다 빠르게 늘고', '재고가 출하보다 빠르게 늘었습니다.'], equip: ['장비 투자가 크게 늘고', '장비 투자가 크게 늘었습니다.'], cap: ['생산능력이 크게 늘고', '생산능력이 크게 늘었습니다.'], cons: ['이익 전망이 낮아지고', '이익 전망이 낮아졌습니다.']}, turnOf = (r) => { const m = /^(\S+ \S+) (\S+?)(세 둔화|세 확대| 전환)$/.exec(r.name); if (!m) return TURN[keyOf(r)]; const q = `${m[1]}의 ${m[2]}세가 `; return m[3] === '세 둔화' ? [`${q}약해지고`, `${q}약해졌습니다.`] : m[3] === '세 확대' ? [`${q}커지고`, `${q}커졌습니다.`] : [`${josa(m[1], '이', '가')} ${m[2]}로 돌아서고`, `${josa(m[1], '이', '가')} ${m[2]}로 돌아섰습니다.`]; }, turned = (v) => { const L = v.slice(0, 3).map(turnOf); return L.map((x, i) => x[i === L.length - 1 ? 1 : 0]).join(', '); };
// 다음 해 두 회사의 영업이익 전망을 더한 값 가운데 최근 100일의 최고. 한 회사만 새로 나온 날에는 다른 회사의 마지막 값을 쓴다(r8.py와 같다)
const consSums = (y) => { let a, z; return [...D('consensus')].filter((r) => String(r.year) === y).sort(by('date')).flatMap((r) => { a = r.sec || a; z = r.hyn || z; return a && z ? [[r.date, a + z]] : []; }); }, consTop = (y) => { const v = consSums(y), e = v.length && Date.parse(last(v)[0]); return v.length ? Math.max(...v.filter((r) => e - Date.parse(r[0]) <= 100 * 864e5).map((r) => r[1])) : null; };
// 다음 분기에 빅테크 다섯 곳의 투자가 얼마보다 적으면 증가율이 지난 분기보다 낮아지는지(10억 달러)
const capNeed = () => { const m = new Map(D('capex').map((r) => [r.quarter, r.amzn + r.googl + r.msft + r.meta + r.orcl])), q = [...m.keys()].sort().pop(), z = M.step(q, 1), g = m.get(q) / m.get(M.step(q, -4)), p = m.get(M.step(z, -4)); return num(g) && p ? {q: z[5], p: q[5], v: p * g} : null; };
// 두 시각을 가르는 자료: 날짜는 일정에서 읽고, 지금 값과 좋게 나올 때, 나쁘게 나올 때의 뜻을 함께 적는다
const watch = () => {
  const today = kstDay(), ev = (re) => D('calendar').filter((r) => r.date >= today && re.test(r.event)).sort(by('date')), y = String(YR().a), out = [], add = (e, r) => out.push({d: e.date, sure: e.certainty === '확정', ...r});
  const iv = ev(/산업활동/)[0], st = D('supply').find((r) => /^국내 반도체 재고/.test(r.item)), sm1 = st && /1년 전보다 ([\d.]+)% (증가|감소)/.exec(st.detail || ''), im = st && /\((\d+)월\)/.exec(st.item);
  if (iv && sm1 && im) add(iv, {minor: 1, t: `${(/(\d+)월/.exec(iv.event) || ['', ''])[1]}월 반도체 재고`, now: `${sm1[2] === '감소' ? '−' : '+'}${n(+sm1[1], 0)}%`, sub: `${im[1]}월, 1년 전보다`, up: '증가율이 낮아지면 재고가 쌓이는 속도가 느려진 것입니다.', dn: '증가율이 더 높아지면 재고가 계속 빠르게 쌓이는 것입니다.', go: 'supply-inv'});
  const c = last([...D('contract')].filter((r) => num(r.ddr5)).sort(by('month'))), L = ev(/고정거래가/).map((e) => ({e, m: +(/(\d+)월/.exec(e.event) || [0, 0])[1]})).filter((x) => x.m && !(c && x.m === +c.month.slice(5))), first1 = L.find((x) => x.m % 3 === 1 && daysTo(x.e.date) <= 45), px = first1 || L[0];
  if (px && c) add(px.e, {key: 1, m: px.m, t: `${px.m}월 D램 계약가`, now: `${dol(c.ddr5)}달러`, sub: `${mon(c.month)}, DDR5 16Gb`, up: `${dol(c.ddr5)}달러보다 낮아지지 않으면 ${chipRead()[0]}`, dn: `${dol(c.ddr5)}달러보다 낮으면 ${chipRead()[1]}`, more: px.m % 3 === 1 ? `계약가는 분기 첫 달에 크게 바뀌는 때가 많습니다.${L[0] !== px ? ` ${L[0].m}월 값이 먼저 나오지만, 분기 마지막 달이어서 변화가 작을 수 있습니다.` : ''}` : px.m % 3 === 0 ? '분기 마지막 달에는 변화가 작은 때가 많으므로, 다음 달 값까지 함께 확인해야 합니다.' : '', go: 'price'});
  const q = pairOf('srv'); if (q) { const m = M.shift(q.z.m, 1), d = `${m}-10`; if (daysTo(`${m}-28`) >= 0) add({date: d < today ? today : d}, {when: `${mon(m)} 둘째 주`, t: '서버용 D램 계약가', now: usd('srv', q.z), sub: `${mon(q.z.m)}, 모듈 32GB`, up: '이보다 낮아지지 않으면 서버용 계약가는 아직 꺾이지 않은 것입니다.', dn: '이보다 낮으면 먼저 내린 현물가를 따라 내리기 시작한 것입니다.', go: 'price'}); }
  const cv = (co, e) => { const r = D('cons_view').find((x) => x.co === co && x.quarter), k = /(\d)분기/.exec(e.event); return r && k && r.period[5] === k[1] ? r : null; }, top = consTop(y), offL = (k) => { const r = sigOf('고점', k); return r && !r.on; };
  const e1 = ev(/삼성전자.*잠정실적/)[0], r1 = e1 && cv('sec', e1), e2 = ev(/확정실적/)[0], r2 = e2 && cv('hyn', e2);
  const g1 = early('sec'); if (g1 && g1.day && daysTo(g1.day) >= -10) out.push({d: g1.day, when: `${md(g1.day)} 발표`, t: `${A} ${g1.q[5]}분기 ${g1.nm}`, now: `${n(g1.op)}조 원`, sub: `발표 전 전망 ${n(g1.cons)}조 원`, got: `영업이익이 발표 전 전망${g1.now}. ${g1.gap >= 1 ? `증권사들이 ${y}년 전망을 높이는지 이어서 봅니다.` : g1.gap <= -1 ? `증권사들이 ${y}년 전망을 더 낮추는지 이어서 봅니다.` : `이 실적만으로는 ${y}년 전망이 크게 바뀌지 않을 수 있습니다.`}`, more: '잠정실적에는 스마트폰과 가전을 더한 회사 전체의 이익만 나옵니다. 반도체의 이익은 확정실적에서 확인합니다.', go: 'earn-cons'});
  if (r1 && !g1) add(e1, {t: `${A} ${r1.period[5]}분기 잠정실적`, now: `${n(r1.op)}조 원`, sub: '영업이익 전망 평균', up: `이보다 많으면 증권사가 ${y}년 전망을 높일 수 있습니다.`, dn: num(top) && offL('cons') ? `이보다 적고 두 회사의 ${y}년 전망을 더한 값이 ${n(top * .97, 0)}조 원보다 낮아지면 ‘이익 전망 하향’ 신호가 켜집니다.` : `이보다 적으면 ${y}년 전망이 더 낮아질 수 있습니다.`, more: '잠정실적에는 스마트폰과 가전을 더한 회사 전체의 이익만 나옵니다. 반도체의 이익은 확정실적에서 확인합니다.', go: 'earn-cons'});
  if (r2) add(e2, {t: `${B} ${r2.period[5]}분기 실적`, now: `${n(r2.op)}조 원`, sub: '영업이익 전망 평균', up: `이보다 많고 고객의 주문이 ${+y + 1}년까지 이어진다고 밝히면 실적이 이어진다는 쪽의 근거가 됩니다.`, dn: '이보다 적거나 고객과 회사의 재고가 늘었다고 밝히면 곧 꺾인다는 쪽의 근거가 됩니다.', go: 'earn-cons'});
  const e3 = ev(/빅테크/)[0], need = capNeed(), pl = last([...D('capexplan')].filter((r) => r[`y${y}`]).sort(by('asof'))); if (e3 && pl) add(e3, {t: '빅테크 실적과 투자 계획', now: usdE(pl[`y${y}`] * 10), sub: `${y}년 5곳의 투자 전망`, up: `${y}년 투자 계획을 유지하거나 높이면 서버용 메모리의 수요가 이어진다는 뜻입니다.`, dn: need && offL('capex') ? `${need.q}분기 투자가 ${usdE(need.v * 10)}보다 적으면 1년 전 대비 증가율이 ${need.p}분기보다 낮아져 ‘빅테크 투자 증가세 둔화’ 신호가 켜집니다.` : '증가율이 더 낮아지면 투자 둔화가 이어지는 것입니다.', go: 'supply-capex'});
  // 다섯 줄까지만 두고, 넘치면 이익이나 계약가를 바로 보여 주지 않는 재고를 뺀다(다른 일정은 창에 모두 있다)
  return (out.length > 5 ? out.filter((r) => !r.minor) : out).sort((a, z) => (a.d < z.d ? -1 : a.d > z.d ? 1 : 0));
};
// 증권사 평균 전망과 실제: 그해가 시작되기 직전 12월의 평균. [연도, 회사, 전망, 날짜, 기사, 실제, 기사]
const WERE = [
  [2019, 'sec', 54.094, '2018-12-18', ['더비즈', 'https://www.the-biz.co.kr/news/articleView.html?idxno=40003'], 27.7685], [2019, 'hyn', 19.0735, '2018-12-18', null, 2.7127],
  [2023, 'sec', 31.2595, '2022-12-26', ['파이낸셜뉴스', 'https://www.fnnews.com/news/202212261826477897'], 6.567], [2023, 'hyn', -2.0438, '2022-12-26', null, -7.7303],
  [2024, 'sec', 34.0527, '2023-12-03', ['뉴스1', 'https://www.news1.kr/articles/5248924'], 32.726], [2024, 'hyn', 8.4696, '2023-12-03', null, 23.4673],
  [2026, 'sec', 85.4387, '2025-12-22', ['SBS Biz', 'https://biz.sbs.co.kr/article_hub/20000280509?division=NAVER'], null], [2026, 'hyn', 76.1434, '2025-12-22', null, null],
], WERE2 = [['2019년 삼성전자 실적', 'http://www.segye.com/content/html/2020/01/30/20200130515496.html'], ['2019년 SK하이닉스 실적', 'https://biz.chosun.com/site/data/html_dir/2020/01/31/2020013100420.html'], ['2023년 실적', 'https://www.news1.kr/industry/general-industry/5363887'], ['2024년 실적', 'https://www.newsis.com/view/NISX20250325_0003112814']];
// 이름과 날짜를 밝힌 두 쪽의 의견. 45일이 지나면 화면에서 뺀다. [날짜, 기관, 의견, 매체, 주소]
const OPIN = {up: [
  ['2026-12-16', 'KB증권', '고점보다 50% 넘게 내린 것은 지나치다고 봅니다. HBM 시장은 2027년에 세 배로 커진다고 전망했습니다.', '파이낸셜뉴스', 'https://www.fnnews.com/news/202612191126207944'],
  ['2026-12-26', 'iM증권', '2028년 이익이 2027년보다 삼성전자 77%, SK하이닉스 60% 줄어드는 경우까지 이미 주가에 반영되었다고 봅니다.', '이투데이', 'https://www.etoday.co.kr/news/view/2665089'],
  ['2026-12-26', '유안타증권', '현물가 하락은 중국 유통 시장에 쌓인 재고가 풀린 결과라고 봅니다.', '이투데이', 'https://www.etoday.co.kr/news/view/2665089'],
  ['2026-12-04', '맥쿼리', '이익 전망이 40% 줄어도 두 회사의 PER은 3.3배로, 과거 저점의 평균인 5.2배보다 낮다고 계산했습니다. 이익 전망이 맞을 때만 뜻이 있다는 단서를 붙였습니다.', '조선비즈', 'https://biz.chosun.com/stock/stock_general/2026/12/20/C373D76Z4ZBEFO7IRPPYENNOFA/'],
  ['2026-12-04', '노무라', '목표주가는 낮추었지만, 호황이 2028년까지 이어진다는 의견은 유지했습니다.', '파이낸셜뉴스', 'https://www.fnnews.com/news/202612191126207944'],
], dn: [
  ['2026-11-20', 'BNK투자증권', 'SK하이닉스의 영업이익이 2027년 314조 원에서 2028년 35조 원으로 89% 줄어든다고 전망했습니다.', '헤럴드경제', 'https://biz.heraldcorp.com/article/10969702'],
  ['2026-12-07', '번스타인', 'D램 가격이 12개월 안에 정점에 이른다고 봅니다.', '파이낸셜뉴스', 'https://www.fnnews.com/news/202612191126207944'],
  ['2026-12-14', '키움증권', '범용 D램 가격이 2027년 2분기부터 내리고, 삼성전자의 분기 영업이익은 2분기 132조 원에서 4분기 89조 원으로 줄어든다고 전망했습니다.', '파이낸셜뉴스', 'https://www.fnnews.com/news/202612191126207944'],
  ['2026-12-17', '이주완 인더스트리 애널리스트', '메모리 가격이 2027년 1분기에 정점을 지나 1년 안에 정점보다 50% 내리며, 장기계약은 하락을 막지 못한다고 봅니다.', '파이낸셜뉴스', 'https://www.fnnews.com/news/202612180644291642'],
  ['2026-12-07', '번스타인', '메모리 가격의 정점이 가깝다고 보고, 마이크론의 목표주가를 1,300달러에서 760달러로 낮추었습니다.', '아시아경제', 'https://view.asiae.co.kr/article/2026120809323049175'],
]};
const opinOf = (k) => OPIN[k].filter(([d]) => Date.parse(asof()) - Date.parse(d) <= 45 * 864e5).sort((a, z) => (a[0] < z[0] ? 1 : -1));
// 담긴 이익을 막대 하나로 그릴 수 있는 때: 2025년 실적보다 많고 증권사 전망보다 적을 때
const gaugeOf = () => { const g0 = calmNi(); return COS.map(([co]) => { const z = origin(co); return {z, real: g0[co], now: Math.max(0, z.late), goal: goalAll() ? z.need(z.goal) : null}; }); }, gaugeOk = (Q0) => Q0.every((q) => q.real > 0 && q.now >= q.real && q.z.avg > q.now);
Object.assign(T, {
  note1: () => NOTE1,
  // ----- 맨 위 -----
  today: () => { const {up, px, top} = gapNow(); return top ? '두 회사 주가가 최근 2년 가운데 가장 높습니다' : up >= 1.5 ? `이익 전망은 ${n(up, 0)}% 올랐는데, ${pxSay(px)}` : up <= -1.5 ? (px < -3 ? `이익 전망은 ${n(-up, 0)}%, 주가는 ${n(-px, 0)}% 내렸습니다` : `이익 전망은 ${n(-up, 0)}% 낮아졌는데, ${pxSay(px)}`) : `이익 전망은 그대로인데, ${pxSay(px)}`; },
  // 주가가 이익보다 먼저 내린 과거의 사이클에서 이익이 어떻게 되었는지. 이익이 절반 넘게 준 해와 거의 줄지 않은 해를 나누어 적는다
  todaylead: () => { if (gapNow().px > -15) return '주가가 이익 전망을 따라 움직이는지 보여 줍니다.'; const v = COS.flatMap(([co, nm]) => peakOps(co).filter((r) => !r.open && +String(r.cycle).slice(0, 4) >= 2018).map((r) => ({y: r.cycle, nm, w: r.worst}))), ys = [...new Set(v.map((r) => r.y))], cut = ys.filter((y) => v.filter((r) => r.y === y).every((r) => r.w < -50)), kept = v.filter((r) => r.w > -15); return `주가가 먼저 내린 적은 전에도 있었습니다.${cut.length ? ` ${two2(cut)}에는 이익이 뒤따라 크게 줄었${kept.length ? `고, ${kept[0].y}에는 ${kept[0].nm}의 이익이 거의 줄지 않았습니다.` : '습니다.'}` : ''}`; },
  // ----- 왜 내렸나 -----
  whyh: () => { const k = one('mkt'), z = (k.sec + k.hyn) / 2, m = `${+k.base.slice(5)}월 말보다`; return z > -10 ? '두 회사의 주가와 나머지 코스피를 비교했습니다' : k.ex < -3 ? `${m} 두 회사는 ${n(-z, 0)}%, 나머지 코스피는 ${n(-k.ex, 0)}% 내렸습니다` : `${m} 두 회사는 ${n(-z, 0)}% 내렸는데, 나머지 코스피는 ${k.ex > 3 ? `${n(k.ex, 0)}% 올랐습니다` : '제자리입니다'}`; },
  whyunit: () => { const k = one('mkt'), z = last(sinceTop()); return `${ym(k.base)} 말 이후 달마다의 변화율(%)입니다. 나머지 코스피는 두 회사를 뺀 시가총액입니다.${z && z.asof ? ` ${mon(z.m)}은 ${md(z.asof).replace(/^\d+월 /, '')}까지입니다.` : ''}`; },
  whysay: () => {
    const k0 = one('mkt'); if ((k0.sec + k0.hyn) / 2 < -10) return '어느 하나가 원인이라고 단정할 수는 없습니다.';
    const k = one('mkt'), L = sinceTop(), z = last(L), t = (k.sec + k.hyn) / 2, m = `${+k.base.slice(5)}월 말`, was1 = D('monthly').find((r) => r.month === M.shift(k.base, -12)), top = D('monthly').find((r) => r.month === k.base), up = was1 && top ? [top.sec / was1.sec, top.hyn / was1.hyn] : null;
    if (!z) return `두 회사의 주가는 ${ym(k.base)} 말이 최근 2년 가운데 가장 높습니다.`;
    return `${m}에 100만 원이던 두 회사 주식은 ${n(100 + t, 0)}만 원이 되었습니다. 나머지 코스피만큼${k.ex < 0 ? '만 내렸다면' : ' 올랐다면'} ${n(100 + k.ex, 0)}만 원입니다.${z && z.ex > 1 && z.two < -1 ? ` ${mon(z.m)}에는 전월 말보다 나머지 코스피가 ${n(z.ex, 0)}% 올랐는데도 두 회사는 ${n(-z.two, 0)}% 내렸습니다.` : ''}${t < -3 && up && up.every((x) => x > 1.5) ? ` ${m}까지 1년 동안 ${A}는 ${n(up[0])}배, ${B}는 ${n(up[1])}배로 오른 뒤의 하락입니다.` : ''} 이유를 하나로 단정할 수는 없습니다.`;
  },
  // ----- 두 시각 -----
  twoh: () => { const {far, a, z} = views(); if (!far) return '실적을 보는 쪽과 주가를 보는 쪽의 시각이 갈립니다'; const v = D('brokers').filter((r) => nameOf2(r.co) === far.nm && num(r[`y${a}`])).map((r) => r[`y${a}`]); return (far.hi - far.lo) / far.c > 1.5 * ((Math.max(...v) - Math.min(...v)) / far.p) ? `두 시각은 ${a}년보다 ${z}년 이익을 두고 크게 갈립니다` : `두 시각은 ${a}년 이후의 이익을 두고 갈립니다`; },
  twosay: () => { const y = String(YR().a), ok = COS.every(([co]) => { const v = D('brokers').filter((r) => r.co === co && num(r[`y${y}`])).map((r) => r[`y${y}`]), c = one('cons', (r) => r.co === co && r.period === String(+y - 1)); return v.length > 4 && c && Math.min(...v) > c.op; }); return `${ok ? `확인한 증권사는 모두 ${y}년 이익이 늘어난다고 봅니다. ` : ''}${+y + 1}년부터 메모리 가격이 얼마나 내리는지를 두고 갈립니다.`; },
  fcasth: () => '한 해 전 12월의 이익 전망은 업황이 바뀔 때 크게 빗나갔습니다',
  fcastsay: () => ['2019년과 2023년에는 전망이 실제보다 훨씬 높았고, 2024년의 SK하이닉스는 훨씬 낮았습니다. 2026년 전망은 1년 동안 크게 올라갔습니다. 이익 전망이 아직 높다는 것만으로 안심할 수 없고, 주가가 내렸다는 것만으로 전망이 틀렸다고 볼 수도 없습니다. 모두 여러 증권사의 전망을 평균한 값이며, 에프앤가이드 집계를 보도한 기사에서 확인했습니다. 출처: ', ...WERE.filter((r) => r[4]).flatMap((r, i) => [i ? ', ' : '', link(`${r[4][0]}(${String(r[3]).slice(0, 4)}년 ${md(r[3])})`, r[4][1])]), '. 실제 이익은 ', ...WERE2.flatMap(([t, u], i) => [i ? ', ' : '', link(t, u)]), ' 기사에서 확인했습니다.'],
  // ----- 두 시각이 함께 맞을 수 있는 까닭: 비용이 그대로일 때 가격이 절반이 되면 이익률과 이익이 어떻게 되는지 -----
  bothh: () => (half() ? '이익률이 높다는 말과 이익이 크게 줄어든다는 말은 함께 맞을 수 있습니다' : ''),
  bothsay: () => { const h = half(); return h ? `${h.nm}의 ${h.q}분기 영업이익률은 ${n(h.m)}%입니다. 비용은 그대로인데 가격만 지금의 절반으로 내리면 영업이익률은 ${n(h.m2, 0)}%로 여전히 높지만, 이익은 지금보다 ${n(-h.d, 0)}% 줄어듭니다. 실적이 이어진다는 쪽은 앞의 숫자를, 곧 꺾인다는 쪽은 뒤의 숫자를 말합니다. 같은 계산으로는 가격이 지금보다 ${n(h.m, 0)}% 내려야 적자가 됩니다.` : ''; },
  // ----- 지금 주가에 담긴 이익 -----
  inh: () => { const v = COS.map(([co]) => origin(co)); return v.every((x) => x.late >= 1) ? `지금 주가는 ${YR().n}년부터 해마다 ${n(v[0].late, 0)}조 원과 ${n(v[1].late, 0)}조 원을 번다고 본 값입니다` : '지금 주가에 담긴 이익을 거꾸로 계산했습니다'; },
  inunit: () => { const y = YR(); return `해마다 버는 순이익, 단위: 조 원. ${y.z}년까지는 증권사 전망대로 번다고 보고 그 뒤의 금액을 구했습니다.`; },
  // 요구수익률의 처음 값을 바꾼 뒤 두 주 동안은 금액이 왜 달라졌는지 적고, 그 뒤에는 쌓인 현금의 영향을 적는다
  insay: () => { const y = YR(), a = calmNi(), old = kstDay() <= '2027-01-14' ? COS.map(([co]) => { const c = core(co, {...START(), [RK[co]]: RATE0[co]}); return `${n(Math.max(0, c.need(c.now)), 0)}조 원`; }) : null, v = COS.map(([co]) => ({z: origin(co), a: a[co], all: Math.max(0, core(co, {...START(), cash: 100}).need(origin(co).now))})), r = v.map((x) => x.z.late / x.a), p = v.map((x) => x.z.ratio), sp1 = (g, d, u) => (n(g[0], d) === n(g[1], d) ? `${n(g[0], d)}${u}` : `${n(Math.min(...g), d)}~${n(Math.max(...g), d)}${u}`); return `${gaugeOk(gaugeOf()) ? '' : `이 금액은 ${a.year}년 실적의 ${sp1(r, 1, '배')}이고, ${y.span} 전망의 ${sp1(p, 0, '%')}입니다. `}${old ? `요구수익률을 12월 31일에 낮추어 금액이 전보다 적습니다. 전에 쓰던 값으로 계산하면 ${old.join('과 ')}입니다.` : `쌓인 현금을 ${y.z}년 말에 주주가 모두 받는다고 보면 ${v.every((x) => x.all < .5) ? '그 뒤에 이익이 없어도 지금 주가가 됩니다' : `지금 주가에 담긴 이익은 ${v.map((x) => `${n(x.all, 0)}조 원`).join('과 ')}으로 낮아집니다`}.`}`; },
  // ----- 앞으로 확인할 것 -----
  nexth: () => { const x = watch().find((r) => r.key); return x ? `${x.m}월 계약가와 실적으로 어느 쪽이 맞는지 확인합니다` : '다음에 나올 자료로 어느 쪽이 맞는지 확인합니다'; },
  nextsay: () => { const mv = srvMove(), q = pairOf('srv'); return `${chipDn() ? (q && q.way >= 0 ? '소비자용 D램 계약가는 이미 내렸으므로, 서버용 계약가와 실적도 따라 내리는지 봅니다.' : 'D램 계약가가 내렸으므로, 실적도 따라 내리는지 봅니다.') : mv && mv.w < 0 ? '먼저 내린 현물가를 계약가와 실적이 따라가는지 봅니다.' : '계약가와 실적이 어느 쪽으로 움직이는지 봅니다.'} 줄을 누르면 읽는 법이 나옵니다.`; },
  // ----- 달라진 점 -----
  briefh: () => { const r = [...D('brief')].sort(by('at')).pop(), d = r ? new Date(Date.parse(r.at) + 9 * 36e5).toISOString().slice(0, 10) : ''; return d && d !== kstDay() ? `${md(d)}에 달라진 점` : '오늘 달라진 점'; },
  briefat: () => { const r = [...D('brief')].sort(by('at')).pop(); return r ? `${stampOf(Date.parse(r.at)).split(' ').pop()} 기준` : ''; },
  usline: () => { const v = [['SOX', '필라델피아 반도체지수'], ['MU', '마이크론'], ['SKHY', 'SK하이닉스 미국 예탁증서']].map(([t, nm]) => [nm, D('quotes').find((r) => r.ticker === t)]).filter(([, r]) => r && num(r.chg)); if (!v.length) return ''; const d = v.map(([, r]) => r.asof).sort().pop(); return [`미국 증시(${md(d)}): `, ...v.filter(([, r]) => r.asof === d).flatMap(([nm, r], i) => [i ? ', ' : '', `${nm} `, E('span', `nw ${r.chg > 0 ? 'up' : r.chg < 0 ? 'dn' : ''}`, `${s(r.chg)}%`)])]; },
  // ----- 신용평가사 시나리오 -----
  agencysay: () => { const v = D('agency_view'), z = one('agency'), {co, now: y} = v[0], nm = nameOf2(co), c = (one('cons', (r) => r.co === co && r.period === y) || {}).op, o = origin(co), e = v[0].end, imp = o.late / (o.b.ni_ratio / 100); return [link(`${z.source}가 ${md(z.asof)}에 보도된 보고서`, z.url), `에서 메모리 가격이 내리는 두 경우의 ${nm} 이익을 계산했습니다. ${y}년 영업이익은 ${v.map((r) => `${r.name} 시나리오에서 ${n(r.op_now, 0)}조 원`).join(', ')}으로, 증권사 전망의 평균인 ${n(c, 0)}조 원보다 훨씬 적습니다.${+e === YR().n ? ` 지금 주가에는 ${e}년부터 해마다 영업이익 ${n(imp, 0)}조 원쯤을 번다는 기대가 담겨 있고, ${e}년의 ${v.map((r) => `${r.name} 시나리오는 ${n(r.op_end, 0)}조 원`).join(', ')}입니다.` : ''}`]; },
  // ----- 목표주가와 배당 -----
  pxh: () => { const v = COS.map(([co]) => targets(co)); if (!goalAll()) return '목표주가와 배당'; const t = `목표주가 평균은 ${man1(v[0].avg)} 원과 ${man1(v[1].avg)} 원`; return v.every((x) => x.m && x.m < x.avg * .98) ? `${t}인데, 최근에 나온 값은 더 낮습니다` : v.every((x) => x.m && x.m > x.avg * 1.02) ? `${t}인데, 최근에 나온 값은 더 높습니다` : `증권사 ${t}입니다`; },
  pxunit: () => `목표주가 평균은 ${md(tgAt())} 집계이며 증권사의 의견입니다. 배당은 지금 주식을 사면 다음에 받는 금액이고, 증권사 전망의 평균입니다. 환원 계획은 배당과 자사주 매입·소각을 합한 금액입니다.`,
  tdnote: () => { const r = lastBuy('sec'), x = divOf('sec').exdate; return `${r ? `${A} 결산배당은 ${md(r.date)}까지 산 주식에 지급되고, ${x ? `${md(x)}은 배당락일입니다.` : '다음 거래일이 배당락일입니다.'} ` : gone('sec') ? `${A} 결산배당을 받을 주식은 이미 정해졌습니다. ` : ''}최저와 최고, 한 달 평균은 보고서나 기사로 확인한 값으로 구했습니다.`; },
});
Object.assign(V, {
  // 업황의 상태를 한 줄로 적는다. 누르면 사이클 화면으로 간다
  nowbar(box) {
    const c = one('phase_now'), S1 = D('signals'), f = (g) => { const v = S1.filter((r) => r.grp === g); return `${v.length}개 중 ${v.filter(lit).length}개`; }, e = E('button', {type: 'button', class: 'nowb'}, E('span', '', b('업황'), `D램 가격 ${c.phase} ${c.run}개월째`), E('span', '', b('고점 신호'), f('고점')), E('span', '', b('저점 신호'), f('저점')), E('i', {class: 'chev', 'aria-hidden': 'true'})); e.addEventListener('click', () => go('cycle-sig')); box.replaceChildren(e);
  },
  whybars(box) {
    const v = sinceTop().slice(-7), all = v.flatMap((r) => [r.two, r.ex]); if (!v.length) { box.replaceChildren(E('p', 'note', '아직 비교할 달이 없습니다.')); return; }
    cols(box, {h: box.clientWidth >= 480 ? 250 : 226, noax: true, ticks: [Math.min(0, ...all), Math.max(0, ...all)], lab: 'all', near: -10, pad: .8, max: 48, soft: 1, names: ['두 회사 평균', '나머지 코스피'], c: ['var(--two)', 'var(--c4)'], fl: (x) => s(x, 0) || '0', ft: (x) => `${s(x)}%`, label: v.map((r) => `${mon(r.m)} 두 회사 ${s(r.two, 0)}%, 나머지 코스피 ${s(r.ex, 0)}%`).join('. '), rows: v.map((r) => ({x: mon(r.m), v: [r.two, r.ex], t: `${ym(r.m)}${r.asof ? `(${md(r.asof)}까지)` : ''}`}))});
  },
  // 함께 일어난 일을 숫자와 함께 늘어놓고, 그것만으로 설명되지 않는 까닭을 옆에 적는다
  reasons(box, few) {
    const k = one('mkt'), m = `${+k.base.slice(5)}월`, mk = [...D('market')].filter((r) => r.cap).sort(by('month')), c0 = mk.find((r) => r.month === k.base), c1 = last(mk), part = c0 && c1 && c0.cap > c1.cap ? ((c0.cap * k.w0 - c1.cap * k.w1) / (c0.cap - c1.cap)) : null, on = sinceBase(), lag = lagRows().find((r) => r.t === 'D램 수출가격'), pre = D('market').filter((r) => r.month <= k.base && r.month >= M.shift(k.base, -4) && num(r.frgn)), sold = -sum(pre.map((r) => r.frgn)), y = String(YR().a);
    const fx1 = one('usdkrw'), f0 = (D('monthly').find((r) => r.month === k.base) || {}).usdkrw, fz = f0 ? (fx1.close / f0 - 1) * 100 : null, eff = COS.map(([co]) => { const o = START(), p = profit(co, {...o, fx: o.fx * .9, px: true}); return (p.op[y] / p.cons[y] - 1) * 100; }), was1 = D('monthly').find((r) => r.month === M.shift(k.base, -12)), top = D('monthly').find((r) => r.month === k.base), up = was1 && top ? [top.sec / was1.sec, top.hyn / was1.hyn] : null;
    const L = [
      k.ex < -3 && ['시장 전체가 내렸습니다', `나머지 코스피 ${s(k.ex, 0)}%`, num(part) ? `다만 ${m} 말 이후 줄어든 코스피 시가총액의 ${n(part, 0)}%는 두 회사의 몫입니다. 시장이 두 회사를 끌어내린 것과 두 회사가 시장을 끌어내린 것이 섞여 있습니다.` : ''],
      on.length && ['업황에서 새 고점 신호가 켜졌습니다', `주가를 빼고 ${on.length}개`, `${turned(on)}${chipDn() ? ` ${mon(chipDn().m)}에는 소비자용 D램 계약가도 전월보다 ${n(chipDn().g)}% 내렸습니다.` : ''} 과거에도 두 회사 주가는 D램 수출가격보다 ${range2(lag.lo, lag.hi, '개월')}쯤 먼저 움직였습니다.`],
      up && up.every((x) => x > 2) && [`${m} 말까지 1년 동안 많이 올랐습니다`, `${n(up[0])}배, ${n(up[1])}배`, `${A}와 ${B}의 월말 주가를 1년 전과 비교한 값입니다. 많이 오른 뒤에는 같은 걱정에도 더 크게 내릴 수 있습니다.`],
      k.flow < 0 && ['외국인이 팔았습니다', `${n(-k.flow, 0)}조 원 순매도`, sold > 0 ? `다만 주가가 오르던 ${mon(pre[0].month)}부터 ${m}까지는 ${n(sold, 0)}조 원을 팔았습니다. 외국인의 매도만으로는 설명되지 않습니다.` : ''],
      num(fz) && fz < -3 && ['원화가 강해졌습니다', `원/달러 ${s(fz, 0)}%`, `${m} 평균 ${n(f0, 0)}원에서 ${md(fx1.asof)} ${n(fx1.close, 0)}원으로 내렸습니다. 메모리는 달러로 팔기 때문에, 이 사이트의 계산으로는 환율이 10% 내리면 ${y}년 영업이익이 약 ${n(-(eff[0] + eff[1]) / 2, 0)}% 줄어듭니다.`],
      num(k.us12) && k.us10 > k.us12 && ['금리가 1년 전보다 높습니다', `미국 10년 ${n(k.us10, 2)}%`, `1년 전에는 ${n(k.us12, 2)}%였습니다.${k.us_top > k.us10 + .05 ? ` ${ym(k.us_top_month)}의 ${n(k.us_top, 2)}%보다는 낮아졌습니다.` : ''}`],
    ].filter(Boolean);
    if (few) { box.replaceChildren(E('ul', 'rsn few', L.slice(0, few).map(([t, v]) => E('li', '', E('p', '', b(t), E('span', '', v)))))); return; }
    box.replaceChildren(E('p', 'd', `${m} 말 이후에 함께 일어난 일입니다. 어느 하나가 원인이라고 단정할 수는 없습니다.`), E('ul', 'rsn', L.map(([t, v, x]) => E('li', '', E('p', '', b(t), E('span', '', v)), x ? E('p', '', x) : ''))),
      E('h3', 'big3 gap28', '그런데 이익 전망은 왜 내리지 않았을까요'), E('p', 'd', `증권사 전망은 업황이 바뀔 때 늦게 바뀌었습니다. 2018년 12월에 나온 2019년 이익 전망은 실제 이익의 ${n(WERE[0][2] / WERE[0][5])}배(${A})와 ${n(WERE[1][2] / WERE[1][5])}배(${B})였습니다. 이번에는 ${y}년 물량의 많은 부분이 장기계약으로 묶여 있어 다르다는 의견도 있습니다.`), E('div', 'cx-end', E('button', {type: 'button', class: 'more', 'data-open': 'today-view', 'data-at': 'view-past'}, '과거의 전망과 실제'), E('button', {type: 'button', class: 'more', 'data-open': 'earn-lta'}, '장기계약 내용')));
  },
  // 홈에는 이유의 이름과 숫자만 네 줄 적고, 설명은 창에 둔다
  whytop(box) { const k = one('mkt'); box.hidden = (k.sec + k.hyn) / 2 >= -10; if (!box.hidden) V.reasons(box, 4); },
  // 처음 온 사람이 묻는 것과 답이 있는 곳
  qna(box) {
    const K = [['왜 이렇게 내렸나요?', 'stock-mkt', '시장, 업황, 외국인, 환율을 나누어 봅니다'], ['실적이 좋은데 왜 의견이 갈리나요?', 'today-view', '두 쪽의 의견과 과거 전망의 기록을 봅니다'], ['지금 주가에는 얼마의 이익이 담겨 있나요?', 'today-in', '주가에서 거꾸로 계산한 이익을 봅니다'], ['다시 오르는 것은 무엇으로 알 수 있나요?', 'today-way', '과거에 다시 오를 때 나오던 변화가 지금 나왔는지 봅니다'], ['이익이 달라지면 주가는 얼마인가요?', 'calc', '막대를 움직여 직접 계산합니다'], ['지금 주가는 비싼가요, 싼가요?', 'stock-val', 'PBR과 PER을 과거의 평균, 저점과 비교합니다'], ['자사주는 얼마나 사서 없앴나요?', 'stock-ret', `${one('returns').year}년 환원을 배당과 자사주로 나누어 봅니다`], ['배당은 언제 얼마를 받나요?', 'stock-div', '금액과 받을 수 있는 날을 봅니다'], ['중국 업체는 얼마나 따라왔나요?', 'q-china', '유리한 근거와 불리한 근거를 함께 봅니다'], ['AI 투자는 계속될 수 있나요?', 'q-fund', '빅테크의 자금 사정을 함께 봅니다']];
    box.replaceChildren(E('div', 'ml', K.map(([t, id, x]) => E('button', {type: 'button', class: 'mr', [document.getElementById(id).matches('.dt') ? 'data-open' : 'data-go']: id}, E('span', '', b(t), E('small', '', x)), E('i', {class: 'chev', 'aria-hidden': 'true'})))));
  },
  // 홈의 ‘몇 곳 모두 하락’이 어느 기관의 전망인지, 물량은 얼마나 계약했는지 보여 준다
  px28l(box) {
    const z = String(YR().z), h = px28(z), L = [...h.list].sort((p, q) => q.v - p.v), mx = Math.max(...L.map((x) => Math.abs(x.v))), c = D('lta').find((r) => r.id === 'hyn'); box.hidden = L.length < 3; if (box.hidden) return;
    box.replaceChildren(E('h3', 'cap', `${z}년 D램 가격 전망(전년 대비)`), bars(L.map((x) => ({name: x.house, w: Math.abs(x.v) / mx * 100, c: x.v < 0 ? 'var(--d3)' : 'var(--u3)', val: `${s(x.v, 0)}%`})), {bl: '112px', br: '52px'}), E('p', 'note', `최근 100일 안에 가격을 숫자로 밝힌 곳입니다. ${c && /생산능력/.test(c.volume || '') ? `${B}는 ${c.volume}을 장기계약으로 팔기로 했다고 보도되었습니다.` : ''}`), E('div', 'cx-end', E('button', {type: 'button', class: 'more', 'data-open': 'supply-house'}, '기관별 전망'), E('button', {type: 'button', class: 'more', 'data-open': 'earn-lta'}, '장기계약 내용')));
  },
  two(box) {
    const {R} = views(), cell = (x, k) => E('span', `vc ${k}${x[2] ? '' : ' no'}`, b(x[0]), sm(x[1]), x[2] ? '' : E('em', '', '지금은 근거가 되지 않음'));
    box.replaceChildren(E('p', 'vh', E('span', 'up', '실적이 이어진다는 쪽'), E('span', 'dn', '곧 꺾인다는 쪽')), ...R.map((r) => { const e = E('button', {type: 'button', class: 'vr'}, E('span', 'vt1', mark1(r.t)), cell(r.l, 'l'), cell(r.r, 'r')); e.addEventListener('click', () => { if (r.co) { pick.house = r.co; pick.bsort = `y${YR().z}`; } jump(r.go); if (r.rev) { const y1 = [...document.querySelectorAll('[data-co=rev] button')].find((x) => x.textContent.startsWith(r.rev)); if (y1) y1.click(); } }); return e; }), toBtn('두 시각을 더 자세히 보기', 'today-view'));
  },
  // 창: 이름과 날짜를 밝힌 의견, 과거의 전망과 실제
  said(box) {
    const L = [['up', '실적이 이어진다는 쪽'], ['dn', '곧 꺾인다는 쪽']].map(([k, t]) => [k, t, opinOf(k)]); box.hidden = L.some((x) => x[2].length < 2); if (box.hidden) return;
    box.replaceChildren(E('h3', 'big3', '기관과 전문가의 의견'), E('p', 'd', '최근 45일 안에 나온 의견을 기사에서 확인해 요약했습니다. 어느 쪽이 맞는지는 이 사이트가 판단하지 않습니다.'), E('div', 'said', L.map(([k, t, v]) => E('div', '', E('h4', k, t), E('ul', '', v.map(([d, who, x, o, u]) => E('li', '', b(who), E('span', '', x), sm(`${md(d)}, `, link(o, u)))))))));
  },
  fcast(box) {
    const now1 = (co) => (one('cons', (r) => r.co === co && r.period === '2026') || {}).op;
    box.replaceChildren(table([['이익을 낸 해'], ['12월의 전망', 'r'], ['실제 이익', 'r'], ['차이', 'r']], COS.flatMap(([co]) => [{c: 'grp', k: [coName(co)]}, ...WERE.filter((r) => r[1] === co).map((r) => { const open = r[5] === null, a = open ? now1(co) : r[5], d = (x) => (Math.abs(x) >= 100 ? 0 : 1); return [[b(`${r[0]}년`), sm(`전망은 ${String(r[3]).slice(0, 4)}년`)], n(r[2]), [n(a, d(a)), open ? sm('지금 전망') : ''], P(a - r[2], d(a - r[2]), '')]; })]), {cls: 'vt fct', w: [31, 25, 23, 21]}));
  },
  // 네 가지 이익을 두 회사로 나란히 놓는다. 막대는 두 회사가 같은 눈금을 쓴다
  inbar(box) {
    // 빗금이 증권사 전망의 평균이고, 채운 부분이 지금 주가에 담긴 이익이다. 두 회사가 같은 눈금을 쓰고, 계산 화면의 막대와 같은 차례로 이름을 적는다
    const g0 = calmNi(), y0 = YR(), Q0 = gaugeOf(), top0 = Math.max(...Q0.flatMap((q) => [q.z.avg, q.now, q.goal || 0])), hold = COS.map(() => E('div', ''));
    if (gaugeOk(Q0)) {
      box.replaceChildren(...COS.map(([co], i) => E('div', 'gz', E('p', 'gzh', coName(co), E('span', '', `${g0.year}년의 `, b(`${n(Q0[i].now / Q0[i].real)}배`), ', 전망의 ', b(`${n(Q0[i].z.ratio, 0)}%`))), hold[i])));
      COS.forEach(([co, nm, c], i) => {
        const q = Q0[i], f = frame(hold[i], 84, `${nm}: ${g0.year}년 실적 ${n(q.real, 0)}조 원, 지금 주가에 담긴 이익 ${n(q.now, 0)}조 원${q.goal ? `, 목표주가 평균에 담긴 이익 ${n(q.goal, 0)}조 원` : ''}, ${y0.span} 전망의 평균 ${n(q.z.avg, 0)}조 원`), X = (v) => (v / top0) * f.w, col = `var(--${c})`, R = (a, z, fill, o = {}) => G('path', {d: `M${X(a)} 24H${X(z) - 7}q7 0 7 7v14q0 7 -7 7H${X(a)}z`, style: `fill:${fill}`, ...o});
        f.g.append(R(0, q.z.avg, window.PAGE.hatch(f.g, col)), R(0, q.z.avg, 'none', {style: `fill:none;stroke:${col};stroke-width:1`}), R(0, q.now, col), G('line', {x1: X(q.real), x2: X(q.real), y1: 24, y2: 52, style: 'stroke:var(--paper);stroke-width:2'}));
        const L = [{x: X(q.now), t: '지금 주가에 담긴 이익', v: q.now, k: 'gz1'}, ...(q.goal ? [{x: X(q.goal), t: '목표주가 평균', v: q.goal, k: 'gz2'}] : [])].map((e) => ({...e, w: tw(`${e.t} ${n(e.v, 0)}`) + 5, d: 0})); if (L[0].x < L[0].w) L[0].x = L[0].w / 2;
        if (q.goal) { f.g.append(G('line', {x1: X(q.goal), x2: X(q.goal), y1: 20, y2: 56, style: 'stroke:var(--ink);stroke-width:2;stroke-linecap:round'})); apart(L[0], L[1], 0, f.w); } else L[0].x = Math.max(L[0].w / 2, L[0].x);
        const put1 = (x, yy, a, t, v, k) => f.g.append(G('text', {x, y: yy, 'text-anchor': a, class: k || ''}, t, G('tspan', {class: 'k', dx: 5}, n(v, 0))));
        L.forEach((e) => put1(e.x + e.d, 14, 'middle', e.t, e.v, e.k)); put1(0, 72, 'start', `${g0.year}년 실적`, q.real); put1(Math.max(X(q.z.avg), 250), 72, 'end', `${y0.span} 전망`, q.z.avg);
      });
      return;
    }
    const y = YR(), a = calmNi(), z = COS.map(([co]) => origin(co)), K = [[`${a.year}년 실적`, (co) => a[co], ''], ['지금 주가에 담긴 이익', (co, i) => z[i].late, 'me'], ...(goalAll() ? [['목표주가 평균에 담긴 이익', (co, i) => z[i].need(z[i].goal), '']] : []), [`${y.span} 전망의 평균`, (co, i) => z[i].avg, 'fc']], mx = COS.map(() => Math.max(...K.flatMap((k) => COS.map(([co], i) => k[1](co, i)))));
    box.replaceChildren(E('div', 'ib hd', E('span', ''), ...COS.map(([co]) => E('span', '', coName(co)))), ...K.map(([t, f, c]) => E('div', `ib ${c}`, E('span', '', t), ...COS.map(([co, nm, col], i) => { const v = f(co, i), u = E('u', ''); u.style.width = `${Math.max(1.5, (v / mx[i]) * 100).toFixed(1)}%`; return E('span', {style: `--c:var(--${col})`}, b(n(v, 0)), E('i', {'aria-hidden': 'true'}, u)); }))));
  },
  watch(box) {
    const L = watch(); if (!L.length) { box.replaceChildren(E('p', 'note', '일정에 새로 나올 자료가 없습니다.'), toBtn('일정 모두 보기', 'today-cal')); return; }
    box.replaceChildren(E('ul', 'ev wt1', L.map((r) => { const d = daysTo(r.d), g = E('button', {type: 'button', class: 'lnk'}, '이 자료 보기'); g.addEventListener('click', () => jump(r.go)); return E('li', '', E('details', '', E('summary', '', E('span', 'l', b(r.t), sm(r.when || `${md(r.d)} ${week(r.d)}${r.sure ? '' : ' 무렵'}${d <= 7 ? `, ${d > 0 ? `${d}일 뒤` : '오늘'}` : ''}`)), E('span', 'r', r.now, sm(r.sub))), E('div', 'gb', ...(r.got ? [E('p', '', r.got)] : [E('p', '', E('b', 'up', '좋게 나오면'), r.up), E('p', '', E('b', 'dn', '나쁘게 나오면'), r.dn)]), r.more ? E('p', 'note', r.more) : '', g))); })), toBtn('다른 일정 모두 보기', 'today-cal'));
  },
  brief3(box) {
    const r = [...D('brief')].sort(by('at')).pop(); if (!r) { box.replaceChildren(); return; } const pc = wideNav.matches, f = (t) => String(t).split('다. ').slice(0, pc ? 2 : 1).map((x) => `${x.replace(/다\.?$/, '')}다.`).join(' ');
    box.replaceChildren(E('dl', 'b3', [['바뀐 점', r.changed], ['의미', r.meaning], ...(pc ? [['확인할 것', r.next]] : [])].map(([t, v]) => E('div', '', E('dt', '', t), E('dd', '', f(v))))), toBtn('나머지 해석까지 읽기', 'today-all'));
  },
  // 휴대폰: 다른 화면에 있는 내용은 한 줄 답과 함께 목록으로 둔다
  homemore(box) {
    const g = COS.map(([co, nm]) => ({co, nm, t: targets(co), d: divOf(co)})), v = starred(3).sort((a, z) => z.star - a.star || newest(a, z)), k = (s1) => v.filter((x) => x.stance === s1).length;
    const row = (t, x, f) => { const e = E('button', {type: 'button', class: 'mr'}, E('span', '', b(t), E('small', '', x)), E('i', {class: 'chev', 'aria-hidden': 'true'})); e.addEventListener('click', f); return e; };
    box.replaceChildren(E('div', 'ml', [
      g.every((x) => num(x.t.avg)) && row('증권사 목표주가', `평균은 ${man1(g[0].t.avg)} 원과 ${man1(g[1].t.avg)} 원${g.every((x) => x.t.m) ? `이고, ${monOut()} 값의 평균은 ${man1(g[0].t.m)} 원과 ${man1(g[1].t.m)} 원입니다` : '입니다'}`, () => go('earn-target')),
      row('주주환원', mixsay(), () => go('stock-ret')),
      row('지금 사면 받는 배당', `${g.map((x) => (gone(x.co) ? `${x.nm}는 마감` : `${x.nm} ${n(x.d.last_dy)}%(${lastBuy(x.co) ? `${md(lastBuy(x.co).date)}까지 매수` : `${String(x.d.record).replace(/^\d{4}년 /, '').replace(/\(예상\)/, '')} 기준, 예상`})`)).join(', ')}입니다`, () => go('stock-div')),
      row('최근 일주일의 소식', `불리한 소식 ${k('부정')}건, 유리한 소식 ${k('긍정')}건입니다`, () => { pick.news = 'all'; pick.nstar = 3; go('news'); }),
      row('궁금한 질문으로 찾기', '왜 내렸나요, 다시 오르는 것은 무엇으로 아나요', () => go('method')),
    ].filter(Boolean)));
  },
  // 별이 많은 순서로 유리한 소식과 불리한 소식을 두 개씩, 어느 쪽도 아닌 소식을 하나 보여 준다
  newstop(box) {
    const v = starred(3).sort((a, z) => z.star - a.star || newest(a, z)), take = (f, k) => v.filter(f).slice(0, k), L = [...take((r) => r.stance === '긍정', 2), ...take((r) => r.stance === '부정', 2), ...take((r) => r.stance !== '긍정' && r.stance !== '부정', 1)], more = E('button', {type: 'button', class: 'to'}, '뉴스 모두 보기'); more.addEventListener('click', () => { pick.news = 'all'; pick.nstar = 3; go('news'); });
    box.replaceChildren(L.length ? E('ul', 'top3', L.map((r) => E('li', '', E('a', {href: /^https?:\/\//.test(r.url || '') ? r.url : null, target: '_blank', rel: 'noopener noreferrer'}, b(r.title), E('span', '', effect(r), `${md(r.date)} ${r.outlet}`))))) : E('p', 'note', '최근 일주일에는 별 3개 이상인 소식이 없습니다.'), more);
  },
  // 목표주가와 지금 사면 받는 배당
  tdv(box) {
    const g = COS.map(([co]) => ({co, t: targets(co), r: divOf(co)})), dv = ({co, r}) => { const x = lastBuy(co); return gone(co) ? ['마감', sm('받을 주식이 정해짐')] : [`${n(r.last_dy)}%`, sm(`주당 ${won(r.dps_last)}`), sm(x ? `${md(x.date)}까지 매수` : `${String(r.record).replace(/^\d{4}년 /, '').replace(/\(예상\)/, '')} 기준(예상)`)]; };
    box.replaceChildren(table([['', ''], [coName('sec'), 'r'], [coName('hyn'), 'r']], [['목표주가 평균', ...g.map((x) => (num(x.t.avg) ? won(x.t.avg) : '–'))], ...(g.every((x) => x.t.m) ? [[monAvg(), ...g.map((x) => [`${man1(x.t.m)} 원`, sm(`${x.t.mn}곳`)])]] : []), [un('최저~최고', '원'), ...g.map((x) => (x.t.n ? wonSpan(x.t.lo, x.t.hi) : '–'))], ['지금 사면 받는 배당', ...g.map(dv)], [[`${g[0].r.year}년 환원 계획`, sm('시가총액 대비')], ...mixRows().map((x) => [capPct(x.r), sm(plan2(x.r)), sm(`지금까지 ${mixWay(x)} 중심`)])]], {cls: 'vt tdv', w: [28, 33, 39]}), E('p', 'note', T.tdnote()), goBtn('밸류와 환원 자세히 보기', 'stock'));
  },
});
// ---------- 뉴스 ----------
const feed = () => (pick.news === 'voice' ? voiced(pick.nstar) : [...starred(pick.nstar), ...voiced(pick.nstar, 8)].sort(newest));
const voice0 = () => D('voices').map((r) => r.date).sort()[0] || asof().slice(0, 10); // 모아 둔 발언 가운데 가장 이른 날
const NCO = {'c:sec': [A, /삼성전자|삼성(?=[이가은는의도과,·\s])/], 'c:hyn': [B, /하이닉스/]}, aboutCo = (r, k) => NCO[k][1].test(`${r.title || ''} ${r.sum || ''} ${r.say || ''} ${r.role || ''}`);
const effect = (r) => E('span', `ef ${{긍정: 'up', 부정: 'dn'}[r.stance] || ''}`, {긍정: '유리', 부정: '불리'}[r.stance] || '중립');
const stars = (k) => E('span', {class: 'st', role: 'img', 'aria-label': `중요도 별 ${k}개`}, '★'.repeat(k), k < 5 ? E('i', '', '★'.repeat(5 - k)) : '');
const newsMeta = (r, voice) => E('span', 'nh', r.time ? E('time', {datetime: `${r.date}T${r.time}+09:00`}, r.time) : '', voice && pick.news === 'voice' ? '' : E('span', 'tp', voice ? '리더 발언' : r.topic), stars(r.star), effect(r));
// 별 5개인 소식은 요약까지 보여 주고, 나머지는 제목만 보이다가 누르면 요약과 기사 주소가 나온다
const newsRow = (r) => {
  if (r.who) return E('li', 'v', newsMeta(r, 1), E('h4', 'who', r.who, ' ', E('span', '', r.role)), E('p', 'say', r.say), E('details', 'src', E('summary', '', '배경과 출처'), E('p', '', r.note, ' ', link(`${r.outlet} 보도`, r.url), r.said ? ` (${md(r.said)}, ${r.place})` : ` (${r.place})`)));
  const d = E('details', '', E('summary', '', newsMeta(r), E('span', 'nt', E('h4', '', r.title), E('i', {class: 'chev', 'aria-hidden': 'true'}))), E('p', '', r.sum), E('p', 'go', link(`${r.outlet} 기사 보기`, r.url))); d.open = r.star === 5; return E('li', `k${r.star}`, d);
};
// 리더 발언에서 고른 분야의 번호. 모두이면 -1
const leadG = () => (pick.who === 'all' ? -1 : pick.who.startsWith('g:') ? LEADGROUPS.findIndex(([t]) => t === pick.who.slice(2)) : groupOf(pick.who));
const voiceSay = (v, g) => { const k = (t) => v.filter((r) => r.stance === t).length, u = k('긍정'), d = k('부정'); const h = `${g < 0 ? `${md(voice0())}부터의 ` : ''}발언 ${v.length}건`, L = [u && `유리한 것은 ${u}건`, d && `불리한 것은 ${d}건`].filter(Boolean); return v.length < 2 ? '' : L.length ? `${h} 가운데 ${L.join(', ')}입니다.` : `${h}은 모두 중립입니다.`; };
Object.assign(V, {
  brief(box) { const r = [...D('brief')].sort(by('at')).pop(); if (!r) { box.replaceChildren(); return; } const cut = (t) => String(t).split('다. ').map((x, i, a) => (i < a.length - 1 ? `${x}다.` : x)).filter((x) => x.trim()); box.replaceChildren(E('div', 'brief', [['바뀐 점', r.changed], ['의미', r.meaning], ['다음에 확인할 것', r.next]].map(([t, v]) => E('div', '', E('h3', '', t), E('ul', '', cut(v).map((x) => E('li', '', x))))))); },
  newsstar(box) { seg(box, [[3, '별 3개 이상'], [4, '4개 이상'], [5, '5개만']], 'nstar', () => { pick.ncut = 12; $('#nstar').value = pick.nstar; draw('newscat'); draw('newsall'); }); $('#nstar').value = pick.nstar; },
  newscat(box) {
    $('#nstar').value = pick.nstar; const S = [...starred(pick.nstar)], Vc = voiced(pick.nstar), all = [...S, ...voiced(pick.nstar, 8)];
    const bt = (k, t, c) => { const e = E('button', {type: 'button', 'aria-pressed': String(pick.news === k)}, E('span', '', t), E('span', {class: 'ct', 'aria-label': `${c}건`}, String(c))); e.addEventListener('click', () => { pick.news = k; pick.who = 'all'; pick.ncut = 12; const had = box.contains(document.activeElement); ['newscat', 'leads', 'newsall'].forEach(draw); if (had) ($('[aria-pressed=true]', box) || box.firstChild).focus({preventScroll: true}); if (!sh.open && $('.feed').getBoundingClientRect().top < -4) toTop($('.feed'), true); }); return e; };
    box.replaceChildren(bt('all', '전체', all.length), ...Object.entries(NCO).map(([k, [t]]) => bt(k, t, all.filter((r) => aboutCo(r, k)).length)), bt('voice', `리더 발언(${+voice0().slice(5, 7)}월부터)`, Vc.length), ...TOPICS.map(([k]) => bt(k, k, S.filter((r) => r.topic === k).length)));
    const on = $('[aria-pressed=true]', box); if (on && box.scrollWidth > box.clientWidth + 4) box.scrollLeft = Math.max(0, on.offsetLeft - box.offsetLeft - 60);
  },
  // 리더 발언에서 고르는 두 단계. 분야는 한 줄로 이어진 단추, 인물은 이름과 회사를 적은 칸이라 어느 쪽인지 모양으로 구분된다. 고른 인물을 다시 누르면 그 분야로 돌아간다
  leads(box) {
    if (pick.news !== 'voice') { box.replaceChildren(); return; }
    const all = voiced(), have = [...new Set(all.map((r) => r.who))], g = leadG(), at = (k) => { const i = LEADERS.findIndex(([x]) => x === k); return i < 0 ? 99 : i; }, org = (k) => all.find((r) => r.who === k).role.replace(/^전 /, '').split(' ')[0];
    const bt = (k, on, back, ...x) => { const e = E('button', {type: 'button', 'aria-pressed': String(on), 'data-k': k}, ...x); e.addEventListener('click', () => { pick.who = on && back ? back : k; pick.ncut = 12; const had = box.contains(document.activeElement); draw('leads'); draw('newsall'); const f = had && $$('button', box).find((q) => q.dataset.k === k); if (f) f.focus({preventScroll: true}); }); return e; };
    const L = g < 0 ? [] : have.filter((k) => groupOf(k) === g).sort((a, z) => at(a) - at(z));
    box.replaceChildren(box.closest('.sheet') ? E('h3', '', '리더') : '', E('div', 'ldr', E('div', {class: 'seg', role: 'group', 'aria-label': '리더의 분야'}, bt('all', g < 0, '', '모두'), LEADGROUPS.map(([t], i) => (have.some((k) => groupOf(k) === i) ? bt(`g:${t}`, g === i, '', t) : ''))), ...(g < 0 ? [] : [E('p', 'd', LEADGROUPS[g][1]), L.length > 1 ? E('div', {class: 'ppl', role: 'group', 'aria-label': `${LEADGROUPS[g][0]} 분야의 인물`}, L.map((k) => bt(k, pick.who === k, `g:${LEADGROUPS[g][0]}`, b(k), E('span', '', org(k))))) : ''])));
  },
  newsall(box) {
    const voice = pick.news === 'voice', who = pick.who, g = leadG(), v = feed().filter((r) => (voice ? g < 0 || (who.startsWith('g:') ? groupOf(r.who) === g : r.who === who) : pick.news === 'all' || (NCO[pick.news] ? aboutCo(r, pick.news) : r.topic === pick.news && !r.who))), t = voice ? (who === 'all' || who.startsWith('g:') ? null : LEADERS.find(([k]) => k === who)) : TOPICS.find(([k]) => k === pick.news), what = voice ? '발언' : '소식', now = kstDay();
    const cut = v.length - pick.ncut < 4 ? v.length : pick.ncut, use = v.slice(0, cut), days = [...new Set(use.map((r) => r.date))];
    box.replaceChildren(t ? E('p', 'why', t[1]) : voice && v.length > 1 ? E('p', 'why', voiceSay(v, g)) : '', ...(v.length ? days.map((d) => E('section', 'nd', E('h3', {class: 'dh', role: 'heading', 'aria-level': '2'}, d === now ? '오늘' : `${md(d)} ${week(d)}`), E('ul', 'news', use.filter((r) => r.date === d).map(newsRow)))) : [E('p', 'note', `${voice ? '' : '최근 일주일에는 '}이 조건에 맞는 ${josa(what, '이', '가')} 없습니다.`), pick.nstar > 3 ? (() => { const e = E('button', {type: 'button', class: 'more'}, '별 3개 이상으로 넓혀 보기'); e.addEventListener('click', () => { const q = $('#nstar'); q.value = '3'; q.dispatchEvent(new Event('change', {bubbles: true})); }); return e; })() : '']));
    $('.fab span').textContent = pick.news === 'all' ? '골라 보기' : voice ? '리더 발언' : NCO[pick.news] ? NCO[pick.news][0] : pick.news; $('.sho').textContent = v.length ? `${v.length}건 보기` : `조건에 맞는 ${josa(what, '이', '가')} 없습니다`;
    // 한 사람만 볼 때는 목록이 짧으므로, 그 분야의 발언으로 돌아가는 단추를 아래에 둔다
    if (voice && g >= 0 && !who.startsWith('g:')) { const all = feed().filter((r) => groupOf(r.who) === g).length; if (all > v.length) { const e = E('button', {type: 'button', class: 'more'}, `${LEADGROUPS[g][0]} 분야의 발언 ${all}건 모두 보기`); e.addEventListener('click', () => { pick.who = `g:${LEADGROUPS[g][0]}`; pick.ncut = 12; draw('leads'); draw('newsall'); toTop($('.feed'), true); }); box.append(e); } }
    if (v.length > cut) { const e = E('button', {type: 'button', class: 'more'}, `이전 ${what} 더 보기(${v.length - cut}건 남음)`); e.addEventListener('click', () => { pick.ncut = cut + 15; draw('newsall'); }); box.append(e); }
  },
});
// ---------- 그리기 ----------
const shutIn = (e) => !!e.closest('details:not([open])');
// 큰 제목은 쉼표 뒤에서 줄이 바뀌게 묶는다
const clause = (t) => (typeof t === 'string' ? t.split(', ').flatMap((x, i, a) => [i ? ' ' : '', E('span', '', i < a.length - 1 ? `${x},` : x)]) : t);
const say = (k) => { $$(`[data-t="${k}"]`).forEach((e) => { try { e.replaceChildren(); put(e, [e.tagName === 'H1' ? clause(T[k]()) : T[k]()]); } catch (x) { e.textContent = ''; console.error('문장', k, x); } }); gloss(); };
function draw(k) { $$(`[data-v="${k}"]`).forEach((e) => { if (!e.clientWidth || shutIn(e)) return; try { V[k](e); } catch (x) { delete e._r; e.replaceChildren(E('p', 'note', '이 자료를 표시하지 못했습니다.')); console.error('그림', k, x); } }); gloss(); }
const reply = (root) => $$('.an[data-a]', root).forEach((e) => { try { e.replaceChildren(); put(e, [ANS[e.dataset.a]()]); } catch (x) { e.textContent = ''; console.error('한 줄 답', e.dataset.a, x); } });
const range = (i) => i.style.setProperty('--p', `calc(13px + (100% - 26px)*${((i.value - i.min) / (i.max - i.min)).toFixed(4)})`), ranges = () => $$('input[type=range]').forEach(range);
const paint = (root) => { $$('[data-grow]', root).forEach((e) => { delete e.dataset.grow; }); new Set($$('[data-t]', root).map((e) => e.dataset.t)).forEach(say); reply(root); new Set($$('[data-v]', root).map((e) => e.dataset.v)).forEach(draw); ranges(); fit(root); };
// 넓은 화면에서 나란히 놓인 상자의 높이가 다르면 낮은 쪽의 아래가 빈다. 접어 둔 설명을 펴고, 그림, 막대 간격, 줄 사이, 문단 사이의 순서로 늘려 높이를 맞춘다
const room = (e) => { const s = getComputedStyle(e), k = [...e.children].filter((c) => c.offsetHeight), z = k.pop(); if (!z) return 0; const y = z.getBoundingClientRect(); return e.getBoundingClientRect().bottom - parseFloat(s.paddingBottom) - y.bottom + (s.display === 'flex' && k.length ? Math.max(0, y.top - last(k).getBoundingClientRect().bottom - 16) : 0); };
const fill = (e) => {
  let g = room(e); if (g < 6) return; const x = $('[data-v]', e) || e, f = $('[data-flex]', e), d = $('details[data-fill]:not([open],[data-mine])', e);
  if (d) { const h = e.offsetHeight; d.open = true; d.dataset.auto = '1'; if (e.offsetHeight > h + 1) { d.open = false; delete d.dataset.auto; } g = room(e); }
  if (f && g >= 14) { f.dataset.grow = Math.min(240, Math.floor(g)); draw(f.dataset.v); g = room(e); }
  const k = f ? 0 : $$('.bar', x).length; if (k && g >= 6) { x.style.setProperty('--air', `${Math.min(12, g / k / 2).toFixed(1)}px`); g = room(e); }
  const R = ($('table', x) ? $$('tbody tr', x) : $$(':scope>ul>li', x)).filter((r) => r.offsetHeight);
  if (R.length > 2 && g >= 6) { const a = Math.min(11, g / R.length / 2); R.forEach((r) => (r.tagName === 'TR' ? [...r.children] : [r]).forEach((c) => { const s = getComputedStyle(c), u = parseFloat(s.paddingTop), w = parseFloat(s.paddingBottom); c.style.paddingTop = `${u + a}px`; c.style.paddingBottom = `${w + a}px`; c.dataset.pd = '1'; })); g = room(e); }
  if (g < 6) return; const q = [...e.children].filter((c) => c.offsetHeight).length - 1 + $$(':scope>.wsy>p+p,:scope>[data-v]>.b100+.b100,:scope>[data-v]>*+.to', e).length; if (q > 0) { e.classList.add('sp'); e.style.setProperty('--sp', `${Math.min(40, g / q).toFixed(1)}px`); }
};
// 맨 위의 판에서 오른쪽 그림이 왼쪽 글보다 높으면 그만큼 그림을 낮춘다. 그림은 220px보다 낮추지 않는다
const trim = (B) => { const x = B && $('.bg>[data-flex]', B), c = x && $('.bg>.cap', B), h = c && x.getBoundingClientRect(); if (!h || c.getBoundingClientRect().left > h.left - 9) return; const over = Math.floor(h.height - $('.bh', B).offsetHeight - 26 - c.offsetHeight), t = Math.min(over, $('svg', x).clientHeight - 220); if (t > 6) { x.dataset.grow = -t; draw(x.dataset.v); } };
const fit = (p) => {
  if (!p.matches('[role=tabpanel]')) return; $$('.sp', p).forEach((e) => { e.classList.remove('sp'); e.style.removeProperty('--sp'); }); $$('[data-pd]', p).forEach((e) => { e.style.paddingTop = e.style.paddingBottom = ''; delete e.dataset.pd; }); $$('details[data-auto]', p).forEach((e) => { e.open = false; delete e.dataset.auto; }); $$('[data-v]', p).forEach((e) => e.style.removeProperty('--air'));
  if (!wideNav.matches) return; trim($('.board', p)); $$('.bento>.s:not(.full)', p).filter((e) => e.clientWidth).forEach(fill);
};
const panel = () => $('main>[role=tabpanel]:not([hidden])');
// 선택 단추를 누르거나 접힌 설명을 여닫으면 그 상자의 높이가 바뀌므로, 옆 상자와의 높이를 다시 맞춘다. 누른 것의 초점과 화면에서의 자리는 그대로 둔다
let top0 = 0; const even = (x) => {
  const p = panel(), i = $$('button', p).indexOf(document.activeElement); $$('[data-grow]', p).forEach((e) => { delete e.dataset.grow; draw(e.dataset.v); }); fit(p);
  const b = $$('button', p)[i], z = x.isConnected ? x : b, d = z ? z.getBoundingClientRect().top - top0 : 0; if (b && b !== document.activeElement) b.focus({preventScroll: true}); if (Math.abs(d) > 1) scrollBy({top: d, behavior: 'instant'});
};
$('main').addEventListener('click', (e) => { const x = e.target.closest('summary,.seg button,.chip'); if (x) top0 = x.getBoundingClientRect().top; }, true);
// 직접 여닫은 설명(mine)은 fill이 다시 펴거나 접지 않는다. 여닫은 뒤의 높이는 아래의 toggle에서 맞춘다
$('main').addEventListener('click', (e) => { const x = e.target.closest('summary,.seg button,.chip'); if (!x) return; if (x.matches('summary')) { x.parentElement.dataset.mine = '1'; delete x.parentElement.dataset.auto; } else if (wideNav.matches) even(x); });

// ---------- 용어 풀이: 화면마다 처음 나온 말에만 점선 밑줄을 긋는다 ----------
let glossed = 0;
// 휴대폰에서는 용어 풀이를 손가락에 가리지 않도록 아래쪽에 띄운다
const note = (t, why) => { const e = $('#tip'); clearTimeout(e.t); lift(); e.replaceChildren(b(t), E('p', '', why)); e.className = `card${sh.open ? ' low' : ''}`; e.style.transform = ''; e.style.opacity = 1; };
function gloss() { cancelAnimationFrame(glossed); glossed = requestAnimationFrame(() => {
  const root = sh.open ? cur : panel(); if (!root || root.id === 'method') return;
  $$('.term', root).forEach((e) => { const u = e.parentNode; e.replaceWith(...e.childNodes); u.normalize(); });
  const left = new Map(TERMS.filter(([, , at]) => !at || at === root.id)), spots = $$('.lead, .unit, .cap, .cr, .d, .note, .hc, .wl dd, .dp, .src p, .b3 dd, .brief p, .brief li, .two p, .nx, .aqp p', root).filter((e) => !e.closest('.tool') && !shutIn(e) && e.clientWidth && !(e.closest('.ask') && !e.closest('.open') && !e.closest('.aqp')));
  for (const e of spots) { const w = document.createTreeWalker(e, NodeFilter.SHOW_TEXT), list = []; while (w.nextNode()) if (!w.currentNode.parentElement.closest('a,button')) list.push(w.currentNode);
    for (let node of list) for (let go = true; go;) { go = false; let hit = null; for (const [t] of left) { const m = new RegExp(`(^|[^A-Za-z가-힣])(${t})(?![A-Za-z0-9]|격|율표)`).exec(node.data); if (m && (!hit || m.index + m[1].length < hit.at)) hit = {t, at: m.index + m[1].length}; }
      if (hit) { const mid = node.splitText(hit.at), rest = mid.splitText(hit.t.length), k = E('span', {class: 'term', role: 'button', tabindex: '0', 'aria-label': `${hit.t}: ${left.get(hit.t)}`}), why = left.get(hit.t); mid.replaceWith(k); k.append(mid); left.delete(hit.t); const say1 = () => { if (!wideNav.matches) { note(hit.t, why); return; } const r = k.getBoundingClientRect(); showTip(r.left + r.width / 2 + scrollX, r.bottom + scrollY - 6, hit.t, why); }; ['pointerenter', 'focus', 'click'].forEach((ev) => k.addEventListener(ev, say1)); ['pointerleave', 'blur'].forEach((ev) => k.addEventListener(ev, hideTip)); node = rest; go = true; } } }
}); }

// ---------- 창: 자세한 자료는 화면을 길게 늘이지 않고 창에서 연다 ----------
const sh = $('#sheet'), shb = $('.shb', sh), store = $('#store'); let cur = null, from = null, popping = false, skip = false;
const back0 = (o) => { const e = E('button', {type: 'button', class: 'bk0'}, E('i', {class: 'chev', 'aria-hidden': 'true'}), `‘${o.t}’ 창으로 돌아가기`); e.addEventListener('click', () => { if (history.state && history.state.d > 1) history.back(); else show(o.id, false, o.y); }); return e; };
function show(id, keep, to) {
  const x = document.getElementById(id); if (!x || x === cur) return; const old = sh.open && cur && !keep && to === undefined ? {id: cur.id, t: cur.dataset.h, y: shb.scrollTop} : null; hideTip(); const tip = $('#tip'); if (tip.showPopover && tip.matches(':popover-open')) tip.hidePopover();
  if (cur) store.append(cur); if (!sh.open) from = document.activeElement; cur = x; $('#sh-t').textContent = x.dataset.h; shb.replaceChildren(...(old ? [back0(old)] : []), x, E('p', 'nt0', NOTE1)); sh.classList.toggle('slim', id === 'news-pick'); if (!sh.open) { sh.showModal(); $('#sh-t').focus({preventScroll: true}); } shb.scrollTop = 0; paint(x); ranges(); if (to) requestAnimationFrame(() => { shb.scrollTop = to; });
  if (!keep) { const y = scrollY; clearTimeout(rest); const st = history.state || {}; if (st.s && old) { history.replaceState({...st, sy: old.y}, ''); history.pushState({y, s: id, d: (st.d || 1) + 1}, '', `#${id}`); } else if (st.s) history.replaceState({...st, y, s: id}, '', `#${id}`); else { history.replaceState({...(history.state || {}), y}, ''); history.pushState({y, s: id}, '', `#${id}`); } }
}
sh.addEventListener('close', () => { if (sh.open) { popping = false; return; } if (cur) store.append(cur); cur = null; sh.style.transform = ''; hideTip(); if (!popping) { if (history.state && history.state.s) { skip = true; history.go(-(history.state.d || 1)); } else if (!location.hash.includes('~')) history.replaceState(history.state, '', `#${panel().id}`); } popping = false; if (from && from.isConnected) from.focus({preventScroll: true}); gloss(); });
$('.shx').addEventListener('click', () => sh.close()); $('.shf button').addEventListener('click', () => sh.close()); let down1 = null; sh.addEventListener('pointerdown', (e) => { down1 = e.target; }); sh.addEventListener('click', (e) => { if (e.target === sh && down1 === sh) sh.close(); }); // 창 안의 글을 끌어 고르다가 밖에서 손을 떼면 닫지 않는다
// 창의 머리를 아래로 끌어 내려도 닫힌다
let pull = null; $('.shh').addEventListener('touchstart', (e) => { pull = wideNav.matches ? null : e.touches[0].clientY; }, {passive: true}); $('.shh').addEventListener('touchmove', (e) => { if (pull === null) return; sh.style.transform = `translateY(${Math.max(0, e.touches[0].clientY - pull)}px)`; }, {passive: true}); $('.shh').addEventListener('touchend', (e) => { if (pull === null) return; const d = e.changedTouches[0].clientY - pull; pull = null; if (d > 90) sh.close(); else sh.style.transform = ''; });
document.addEventListener('toggle', (e) => { const x = e.target; if (!x.matches || !x.matches('details')) return; if (x.open) { $$('[data-t]', x).forEach((v) => say(v.dataset.t)); $$('[data-v]', x).forEach((v) => draw(v.dataset.v)); ranges(); gloss(); } if (x.dataset.mine && wideNav.matches && x.closest('main .bento>.s:not(.full)')) even($('summary', x)); }, true);
document.addEventListener('click', (e) => { const x = e.target.closest('[data-open],[data-go],[data-hop]'); if (!x) return; if (x.dataset.hop) { hop(x.dataset.hop); return; } if (x.dataset.open) show(x.dataset.open); else go(x.dataset.go); unfold(x.dataset.at); });
// 창 안에 접어 둔 칸을 펴고 그 자리로 내려간다
const unfold = (id) => { const e = id && document.getElementById(id); if (!e) return; for (let p = e; p; p = p.parentElement && p.parentElement.closest('details')) p.open = true; requestAnimationFrame(() => requestAnimationFrame(() => e.scrollIntoView({block: 'start'}))); };
// 화면마다 더 볼 수 있는 자료를 한 줄 답과 함께 적는다. 마지막 줄은 그 자료로 정하는 가정으로 이어진다
const TOCALC = {...Object.fromEntries(['price', 'export', 'supply', 'hbm'].map((k) => [k, ['calc-set', '메모리 가격이 달라지면 이익과 주가가 얼마나 바뀌는지 봅니다', 'cx-price']])), ...Object.fromEntries(['share', 'fab'].map((k) => [k, ['calc-set', '출하량이 달라지면 이익과 주가가 얼마나 바뀌는지 봅니다', 'cx-ship']])), cycle: ['calc', '목표주가와 이익 전망을 바꾸어 가며 주가를 계산합니다']};
$$('.more-of[data-of]').forEach((box) => { const L = $$(`:scope>.dt[data-in="${box.dataset.of}"]:not([data-x])`, store); box.replaceChildren(E('h2', '', box.dataset.of === 'method' ? '자료와 계산' : '더 자세한 자료'), E('div', 'ml', L.map((x) => E('button', {type: 'button', class: `mr${x.dataset.wide ? ' wideonly' : ''}`, 'data-open': x.id}, E('span', '', b(x.dataset.h), E('small', {class: 'an', 'data-a': x.id})), E('i', {class: 'chev', 'aria-hidden': 'true'}))), (() => { const k = TOCALC[box.dataset.of]; return k ? E('button', {type: 'button', class: 'mr', [k[0] === 'calc' ? 'data-go' : 'data-open']: k[0], 'data-at': k[2] || null}, E('span', '', b('이 자료로 주가 계산하기'), E('small', '', k[1])), E('i', {class: 'chev', 'aria-hidden': 'true'})) : ''; })())); });

$$('[data-send]').forEach((e) => e.addEventListener('click', () => send(e)));

// ---------- 화면 이동 ----------
// 사파리는 30초에 100번 넘게 주소 기록을 고치면 오류를 낸다. 기록이 빠져도 화면은 바뀌게 한다
for (const k of ['replaceState', 'pushState']) { const f = history[k]; history[k] = (...a) => { try { f.apply(history, a); } catch (e) { /* 기록만 빠진다 */ } }; }
const tabs = $$('.tabs [role=tab]'), groups = $$('.dock button'), id0 = (t) => t.id.slice(2), of = (t) => t.parentElement.dataset.g, was = {}, wideNav = matchMedia('(min-width:1024px)');
// 메신저가 주소의 =와 쉼표를 %3D, %2C로 바꿔 보내도 같은 화면을 연다. 읽지 못하는 글자는 그대로 둔다
const hash0 = () => { const t = location.hash.slice(1); try { return decodeURIComponent(t); } catch (e) { return t; } };
const still = () => matchMedia('(prefers-reduced-motion:reduce)').matches;
// 예전 주소로 들어와도 같은 내용이 있는 곳을 연다
const MOVED = {__proto__: null, payout: 'payout-size', 'hbm-co': 'hbm-fc', 'earn-model': 'calc', 'payout-try': 'calc', 'stock-future': 'calc', 'stock-imp': 'earn-brokers', 'stock-px': 'calc', 'stock-late': 'calc', 'stock-after': 'calc', 'cycle-implied': 'cycle', 'cycle-six': 'cycle-low', 'cycle-map': 'cycle-past', 'cycle-phase': 'cycle-past', 'cycle-ways': 'cycle-seq', 'payout-mix': 'payout-grid', 'calc-L': 'calc', 'calc-ref': 'calc', 'calc-parts': 'calc-check', 'calc-money': 'calc', 'calc-pay': 'calc-set', 'calc-price': 'calc-set', 'calc-rate': 'calc-set', 'calc-cash': 'calc-set', 'calc-buy': 'payout-buy', ...Object.fromEntries(['d1', 'd2', 'd3', 'd4', 'n1', 'n2', 'n4', 'v27', 'v28', 'fx'].map((k) => [`calc-${k}`, 'calc-set'])), 'price-gap': 'price-spot', 'price-dir': 'export-dir', 'price-server': 'price-spot', debate: 'today', demand: 'supply', 'today-sig': 'cycle-sig', 'today-gap': 'today', 'today-num': 'today',  'today-duo': 'earn', 'stock-price': 'stock', 'payout-eq': 'payout-grid', 'payout-price': 'payout-grid', 'payout-rate': 'payout-grid', 'price-now': 'price', 'price-nand': 'price-spot', 'demand-capex': 'supply-capex', 'demand-ocf': 'supply-ocf', 'supply-bal': 'supply', 'share-share': 'share', 'stock-scn': 'calc', 'stock-pbr': 'stock-tab', 'earn-mu': 'earn-peers', 'price-mom': 'price-ladder', 'price-flow': 'price-ladder', 'fab-tab': 'fab-line', ...Object.fromEntries(['rev', 'mix', 'spot', 'priced', 'roe', 'payout', 'hbm', 'bom', 'fund', 'china'].map((k) => [`debate-${k}`, `q-${k}`]))};
// 예전에 따로 있던 창은 '세부 가정' 창의 그 칸을 편다
const PART = {__proto__: null, 'calc-price': 'cx-price', 'calc-rate': 'cx-rate', 'calc-cash': 'cx-cash', 'calc-pay': 'cx-pay', ...Object.fromEntries(['d1', 'd2', 'd3', 'd4', 'n1', 'n2', 'n4'].map((k) => [`calc-${k}`, 'cx-price'])), ...Object.fromEntries(['v27', 'v28', 'fx'].map((k) => [`calc-${k}`, 'cx-ship']))};
$$('.ask[data-q]').forEach((e) => { e.id = `q-${e.dataset.q}`; });
function toTop(el, quick) { const y = el.getBoundingClientRect().top + scrollY - (el.closest('#calc') && !wideNav.matches ? 78 : 14), far = y - scrollY; if (!quick && Math.abs(far) > 1400) scrollTo({top: y - Math.sign(far) * 360, behavior: 'auto'}); scrollTo({top: y, behavior: quick || still() ? 'auto' : 'smooth'}); }
let since = 0, rest = 0; const seenAt = {}; const open = (hash, keep, y1 = 0) => {
  // 주소에 담긴 가정을 읽는다. 주소는 읽는 사람이 값을 고칠 때까지 그대로 둔다
  const cut = (hash || '').indexOf('~'); let got = null; if (cut > 0) { got = readCode(hash.slice(cut + 1)); if (got === 'old') { S.set = {}; readCode(kept2()); again1 = false; old1 = true; got = null; } else if (got) { if (code() && code() === kept2()) got = null; lent = got; } hash = hash.slice(0, cut); }
  const h = MOVED[hash] || hash || '', el = h && document.getElementById(h), dt = el && el.matches('.dt') ? el : null, pid = dt ? dt.dataset.in : el && el.closest('[role=tabpanel]') ? el.closest('[role=tabpanel]').id : h.split('-')[0], t = tabs.find((x) => id0(x) === pid) || tabs[0], p = $(`#${id0(t)}`), on0 = tabs.find((x) => x.getAttribute('aria-selected') === 'true'), same = on0 === t && !p.hidden, y0 = scrollY;
  if (!same && on0) seenAt[id0(on0)] = y0;
  tabs.forEach((x) => { const on = x === t; x.setAttribute('aria-selected', String(on)); x.tabIndex = on ? 0 : -1; $(`#${id0(x)}`).hidden = !on; }); was[of(t)] = id0(t);
  groups.forEach((x) => x.setAttribute('aria-pressed', String(x.dataset.g === of(t)))); $$('.tabs span').forEach((x) => x.classList.toggle('on', x.dataset.g === of(t)));
  $('.app').dataset.g = of(t); document.documentElement.classList.toggle('one', !!t.closest('.solo') && of(t) !== 'home'); hideTip();
  if (!ready) { history.replaceState(null, '', `#${id0(t)}`); return; } // 자료를 받기 전에는 화면만 고른다
  if (!same || keep) { paint(p); say('checked'); }
  // 뒤로 가기를 누르면 직전에 보던 화면과 위치로 돌아가도록 기록을 남긴다. 다른 화면으로 가려고 잠깐 지나친 화면은 기록하지 않는다
  if (!keep) { clearTimeout(rest); if (!same) { if (Date.now() - since > 1500) { history.replaceState({y: y0}, ''); history.pushState({y: y1}, '', `#${id0(t)}`); } else history.replaceState({y: y1}, '', `#${id0(t)}`); since = Date.now(); } scrollTo({top: y1, behavior: same && !still() ? 'smooth' : 'auto'}); }
  if (!keep && !same && on0 && !still() && p.animate) p.animate([{opacity: .4, transform: `translateX(${tabs.indexOf(t) > tabs.indexOf(on0) ? 12 : -12}px)`}, {opacity: 1, transform: 'none'}], {duration: 170, easing: 'ease-out'});
  fabShow(); bandShow(); hopShow(); if (dt) { show(dt.id, keep); unfold(PART[hash]); return; } if (got) { show('calc-got', true); return; }
  const spot = el;
  if (spot && spot !== p && p.contains(spot)) { const el = spot; if (el.matches('.ask')) { el.dataset.all = '1'; draw('ask'); } requestAnimationFrame(() => { toTop(el, true); history.replaceState(history.state, '', `#${el.id}`); }); }
};
const go = (hash) => { open(hash); const t = $(`#t-${panel().id}`); if (t && wideNav.matches) t.focus({preventScroll: true}); };
tabs.forEach((t, i) => { t.addEventListener('click', () => { if (t.getAttribute('aria-selected') === 'true') { scrollTo({top: 0, behavior: still() ? 'auto' : 'smooth'}); return; } open(id0(t)); }); t.addEventListener('keydown', (e) => { const d = {ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1}[e.key]; if (d) { e.preventDefault(); const x = tabs[(i + d + tabs.length) % tabs.length]; open(id0(x)); x.focus({preventScroll: true}); } }); });
// 지금 보는 묶음을 다시 누르면 맨 위로 올라간다
groups.forEach((x) => x.addEventListener('click', () => { if (x.getAttribute('aria-pressed') === 'true') { scrollTo({top: 0, behavior: still() ? 'auto' : 'smooth'}); return; } const id = was[x.dataset.g] || id0(tabs.find((t) => of(t) === x.dataset.g)); open(id, false, seenAt[id] || 0); }));
// 뒤로 가기, 앞으로 가기, 주소 직접 입력
if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
let done = null; const travel = (e) => { if (skip) { skip = false; done = hash0(); return; } const h = hash0(); if (e.type === 'hashchange' && done === h) { done = null; return; } done = e.type === 'popstate' ? h : null; if (!ready) return; const y = e.state ? e.state.y : h.split('~')[0].includes('-') ? null : 0; clearTimeout(rest); since = 0; const x = document.getElementById(MOVED[h] || h); if (sh.open && !(x && x.matches('.dt'))) { popping = true; sh.close(); } const at = panel().id; open(h, true); if (cur && e.state && e.state.sy) { const y2 = e.state.sy; requestAnimationFrame(() => requestAnimationFrame(() => { shb.scrollTop = y2; })); } if (y !== null && !(x && x.matches('.dt') && panel().id === at)) requestAnimationFrame(() => requestAnimationFrame(() => scrollTo(0, y))); };
addEventListener('popstate', travel); addEventListener('hashchange', travel);
// 홈의 띠: 누르면 그 카드로 내려가고, 지금 보고 있는 카드의 이름에 표시한다
const hops = $$('.hops button').filter((e) => { const x = document.getElementById(e.dataset.spot); e.hidden = !x; return !!x; }); hops.forEach((e) => e.addEventListener('click', () => toTop(document.getElementById(e.dataset.spot))));
function hopShow() { if (wideNav.matches || $('#today').hidden) return; const on = hops.filter((e) => document.getElementById(e.dataset.spot).getBoundingClientRect().top < innerHeight * .4).pop(); hops.forEach((e) => (e === on ? e.setAttribute('aria-current', 'location') : e.removeAttribute('aria-current'))); }
// 뉴스에서 고르는 줄이 화면 밖으로 올라가면 엄지 가까이에 단추를 띄운다. 목록을 내리는 동안에는 기사를 가리지 않게 글자를 뺀다
const fab = $('.fab'); let y9 = 0; function fabShow() { fab.hidden = wideNav.matches || $('#news').hidden || $('#news .filter').getBoundingClientRect().bottom > 6; if (Math.abs(scrollY - y9) > 8) { fab.classList.toggle('tiny', scrollY > y9); y9 = scrollY; } }
fab.addEventListener('click', () => show('news-pick')); $('.sho').addEventListener('click', () => { sh.close(); setTimeout(() => toTop($('.feed'), true), 60); });
// 계산 화면의 결과 칸이 위로 사라지면 결과 띠를 붙여, 아래에서 값을 바꾸는 동안에도 결과가 보이게 한다
function bandShow() { $('.cx-band').classList.toggle('on', !wideNav.matches && !$('#calc').hidden && $('[data-v=cxco]').getBoundingClientRect().bottom < 8); }
// 태블릿을 돌리거나 인쇄할 때 보던 창이 닫히지 않게 한다. 뉴스를 고르는 창은 PC에 없으므로 닫는다
wideNav.addEventListener('change', () => { if (sh.open && cur && cur.id === 'news-pick') sh.close(); fabShow(); bandShow(); });
// 화면을 옆으로 밀면 같은 묶음의 옆 화면으로 넘어간다. 표나 조절 막대처럼 옆으로 움직이는 곳에서는 작동하지 않는다
let sw = null; $('main').addEventListener('touchstart', (e) => { const f = e.touches[0]; sw = !wideNav.matches && e.touches.length === 1 && f.clientX > 26 && f.clientX < innerWidth - 26 && !e.target.closest('.scroll,.cats,.seg,.rul,input,select,svg,dialog') && !(window.visualViewport && visualViewport.scale > 1.05) ? {x: f.clientX, y: f.clientY, t: e.timeStamp} : null; }, {passive: true});
$('main').addEventListener('touchend', (e) => { if (!sw || e.touches.length) return; const f = e.changedTouches[0], dx = f.clientX - sw.x, dy = f.clientY - sw.y, long = e.timeStamp - sw.t > 600; sw = null; if (long || Math.abs(dx) < 72 || Math.abs(dx) < Math.abs(dy) * 2.4 || String(getSelection())) return; const on = tabs.find((x) => x.getAttribute('aria-selected') === 'true'), near = tabs.filter((x) => of(x) === of(on)), to = near[near.indexOf(on) + (dx < 0 ? 1 : -1)]; if (to) open(id0(to)); }, {passive: true});
let tick = 0; addEventListener('scroll', () => { if (!tick) tick = requestAnimationFrame(() => { tick = 0; if (!sh.open) hideTip(); fabShow(); bandShow(); hopShow(); }); clearTimeout(rest); if (!sh.open) rest = setTimeout(() => { if (!sh.open) history.replaceState({...(history.state || {}), y: scrollY}, ''); }, 400); }, {passive: true}); shb.addEventListener('scroll', hideTip, {passive: true});
$('#nstar').addEventListener('change', (e) => { pick.nstar = +e.target.value; pick.ncut = 12; draw('newsstar'); draw('newscat'); draw('newsall'); });
document.addEventListener('input', (e) => { if (e.target.type === 'range') range(e.target); });
// 휴대폰에서 화면을 밀다가 막대에 손가락이 닿으면 브라우저가 값을 먼저 바꾼다. 화면이 움직이기 시작하면 원래 값으로 되돌린다
let grip = null; addEventListener('pointerdown', (e) => { const i = e.target; grip = e.pointerType !== 'mouse' && i.matches && i.matches('input[type=range]') ? {i, v: i.value, set: {...S.set}} : null; }, true); addEventListener('pointerup', () => { grip = null; }, true);
addEventListener('pointercancel', () => { const g = grip; grip = null; if (!g || g.i.value === g.v) return; g.i.value = g.v; if (g.i.closest('.rul')) { S.set = g.set; keep2(); cxDraw(); } else g.i.dispatchEvent(new Event('input', {bubbles: true})); }, true);
const orient = () => $('.tabs').setAttribute('aria-orientation', wideNav.matches ? 'vertical' : 'horizontal'); orient(); wideNav.addEventListener('change', orient);

// 휴대폰에서 글자를 크게 해 둔 사람이 카카오톡 안에서 열면 글자만 커진다. 몇 배인지 재어, 폭을 정해 둔 칸도 그만큼 넓힌다(style.css의 --tz와 .big)
const bigtext = () => { const e = E('i', 'tzp', '0'); document.body.append(e); const z = e.offsetHeight / 100, r = document.documentElement; e.remove(); if (z > 1.05) r.style.setProperty('--tz', z.toFixed(2)); r.classList.toggle('big', z >= 1.25); }; bigtext();

// ---------- 시작 ----------
let ready = false; const start = (d) => {
  // 100일이 지난 증권사 전망은 표와 계산에서 뺀다
  dash.load({...window.HIST, ...d.d, brokers: (d.d.brokers || []).filter((r) => Date.parse(d.at) - Date.parse(r.asof) < 864e7)}); tickWhen(d.at); $('.app').classList.remove('wait'); ['when', 'foot', 'note1', 'at1'].forEach(say); let nm = '시장 전체와 비교'; try { nm = mktName(); } catch (x) { console.error('이름', x); } $('#stock-mkt').dataset.h = nm; $$('[data-open=stock-mkt] b').forEach((e) => { e.textContent = nm; });
  pxs = memo = zero = null; seg($('#simp'), [['base', '기본값'], ['ubs', 'UBS 전망'], ['jpm', 'JP모건 비관 전망']], 'sim', () => { simFill(); simDraw(); });
  seg($('[data-co=peak]'), [['sec', A], ['hyn', B]], 'peak', () => ['peakchart', 'peaktable'].forEach(draw)); const nq = last(D('rev_series').filter((r) => r.target.includes('Q')).map((r) => r.target).sort()) || '2026Q4'; seg($('[data-co=rev]'), [[nq, `${nq[5]}분기`], ['2027', '2027년'], ['2028', '2028년 합산']], 'rev', () => { draw('rev'); say('revh'); say('revnote'); });
  if (!pick.fab) pick.fab = 'sec';
  if (!ready) { simFill(); if (readCode(kept2())) again1 = !untouched(); ['mm.calc', 'mm.calc2'].forEach((k) => box1(k, '')); ['#mshare', '#mprice'].forEach((q) => $(q).addEventListener('input', () => { draw('move'); say('move'); })); ready = true; w = document.documentElement.clientWidth; open(hash0(), true); } else { paint(panel()); if (cur) paint(cur); }
};
// 창을 열면 PC에서 스크롤 막대가 사라져 너비가 조금 바뀐다. 이때는 다시 그리지 않는다
let w = 0, tm; new ResizeObserver(() => { const x = document.documentElement.clientWidth; if (!ready || x === w || sh.open && Math.abs(x - w) < 24) return; w = x; clearTimeout(tm); tm = setTimeout(() => { paint(panel()); if (cur) paint(cur); }, 120); }).observe(document.body);
// 글꼴과 그림이 자리 잡은 뒤, 주소로 지정한 위치를 한 번 더 맞춘다. 읽는 사람이 이미 움직였으면 그대로 둔다
let moved = false; ['wheel', 'touchmove', 'keydown', 'pointerdown'].forEach((k) => addEventListener(k, () => { moved = true; }, {passive: true, once: true}));
const settle = () => { if (moved || sh.open) return; if (history.state && history.state.y > 0) { scrollTo(0, history.state.y); return; } const s0 = hash0(), x = s0.includes('-') && document.getElementById(s0); if (x && panel().contains(x)) requestAnimationFrame(() => toTop(x, true)); };
// 문서 안에 자료가 들어 있으면 그것을 쓰고, 없으면 옆에 있는 파일을 읽는다
const get = async (u) => { const x = $(`#${u.split('.')[0]}-json`); return x ? JSON.parse(x.textContent) : read(u); };
// 연결이 잠깐 끊긴 것일 수 있으므로 세 번까지 받아 보고, 그래도 안 되면 이 기기에 남은 지난번 자료를 쓴다. 20초 동안 답이 없으면 실패로 본다
// 꼭 있어야 하는 표가 빈 자료는 쓰지 않는다. 잘못 올라온 자료가 켜 둔 화면을 바꾸지 않게 한다
const whole = (d) => !!d && Number.isFinite(Date.parse(d.at)) && ['quotes', 'cons', 'signals', 'valbase'].every((k) => d.d && d.d[k] && d.d[k].length);
const read = async (u) => {
  const got = window.MMget || {}; let first = got[u]; delete got[u];
  for (let i = 1; ; i++) {
    const c = new AbortController(), t = setTimeout(() => c.abort(), i > 1 ? 8e3 : 2e4), late = (p) => Promise.race([p, new Promise((ok, no) => { c.signal.addEventListener('abort', () => no(new Error(`${u} 시간 초과`))); })]);
    try { const r = await late(first || fetch(u, {cache: i > 3 ? 'force-cache' : 'no-cache', signal: c.signal})); first = null; if (!r.ok) throw new Error(`${u} ${r.status}`); const j = await late(r.json()); if (u === 'data.json' && !whole(j)) throw new Error('온전하지 않은 자료'); return j; } catch (x) { first = null; if (i > 3) throw x; } finally { clearTimeout(t); }
    if (i < 3) await new Promise((ok) => { setTimeout(ok, i * 900); });
  }
};
const oops = () => { const e = E('button', {type: 'button', class: 'more'}, '다시 불러오기'); e.addEventListener('click', () => location.reload()); addEventListener('online', () => location.reload(), {once: true}); $('.app').classList.remove('wait'); $('.app').classList.add('fail'); $('main').prepend(E('section', {class: 's oops', role: 'alert'}, E('h2', '', '자료를 불러오지 못했습니다'), E('p', 'd', navigator.onLine === false ? '인터넷에 연결되어 있지 않습니다. 연결되면 저절로 다시 불러옵니다.' : '연결이 잠깐 끊겼을 수 있습니다. 잠시 뒤에 다시 불러와 주십시오.'), e)); };
if (!window.MMold) Promise.all([get('hist.json'), get('data.json')]).then(async ([h, d]) => {
  window.HIST = h; if (!dash.defs.mkt) throw new Error('calc.js'); const had = document.fonts && document.fonts.check('650 13px "MM Sans"'); start(d); if (document.fonts) document.fonts.ready.then(() => { if (!had) { paint(panel()); if (cur) paint(cur); } settle(); }); if (document.readyState !== 'complete') addEventListener('load', () => setTimeout(settle, 60));
  // 켜 둔 화면도 날짜가 바뀌면 다시 그리고, 10분마다 새 자료가 있는지 확인한다. 글을 적거나 막대를 잡고 있는 동안에는 기다린다
  let at = d.at, seen = Date.now(), day0 = kstDay(), busy = false;
  const look = async (now1) => {
    const e = document.activeElement; if (document.hidden || busy || grip || (e && e.matches('input:not([type=range]),textarea'))) return;
    if (kstDay() !== day0) { day0 = kstDay(); paint(panel()); if (cur) paint(cur); }
    if (now1 !== true && Date.now() - seen < 6e5) return; busy = true; seen = Date.now();
    try { const n = await get('data.json'); if (Date.parse(n.at) > Date.parse(at)) { start(n); at = n.at; } else say('when'); } catch (x) { /* 연결이 끊겼으면 보던 자료를 그대로 둔다 */ } busy = false;
  };
  document.addEventListener('visibilitychange', () => look()); addEventListener('online', () => look(true)); setInterval(() => look(), 6e4);
}).catch((x) => { console.error('자료', x); oops(); });
}
// 방문할 때 설치를 권하는 띠가 저절로 뜨지 않게 한다. 브라우저 메뉴의 '홈 화면에 추가'는 그대로 쓸 수 있다
addEventListener('beforeinstallprompt', (e) => e.preventDefault());
