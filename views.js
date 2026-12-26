{
const {T, starred, voiced, newest, LEADERS, LEADGROUPS, groupOf, TOPICS, put, D, E, G, n, s, P, b, sm, ym, md, Q, qx, per, link, one, last, by, mi, im, day, tw, C, table, list, rows, short, pairs, parts, src, nice, frame, bend, text, legend, lines, cols, bars, pts, pick, seg, mday, num, $, $$, M, A, B, COS, futureCalc, tickWhen, hover, asof, srcs, MK, FAB, TERMS, josa, showTip, hideTip, lift, cites, pxRows, pxLast, pxMon, stamp: stampOf, slot: slotOf} = window.PAGE;
// 용도별 전망의 이름과 값의 모양
const USE = [['srv', '서버용 D램'], ['pc', 'PC용 D램'], ['mob', '모바일 D램'], ['essd', '기업용 SSD'], ['cssd', 'PC용 SSD'], ['dram', '범용 D램 전체'], ['nand', '낸드 전체']];
const useTxt = (r) => { const f = (x) => (x < 0 ? '\u2212' : '') + Math.abs(x).toFixed(r.lo % 1 || r.hi % 1 ? 1 : 0), p = r.lo >= 0 ? '+' : ''; return r.t ? p + r.t : r.about ? `약 ${p}${f(r.lo)}%` : `${p}${f(r.lo)}~${f(r.hi)}%`; };
const useVal = (r) => E('span', `${r.lo >= 0 ? 'up' : r.hi <= 0 ? 'dn' : ''} nw`, useTxt(r));
const dot = (c) => { const i = E('i', {'aria-hidden': 'true'}); i.style.background = c; return i; }, coName = (co) => E('span', 'co', dot(co === 'sec' ? C.a : C.b), co === 'sec' ? A : B);
const un = (t, u) => [t, E('wbr'), E('span', 'nw', `(${u})`)], won = (v) => `${n(v, 0)}원`, jo = (v) => (num(v) ? `${n(v)}조 원` : '–'), man = (v) => `${n(v / 1e4, v % 1e4 ? 1 : 0)}만`, R = 'r nw', pair = (rows, src) => { const a = D(src).find((r) => (r.co || r.id) === 'sec'), c = D(src).find((r) => (r.co || r.id) === 'hyn'); return rows.map(([t, f, note, k]) => [[b(t), note ? sm(note) : ''], f(a), f(c), k]); };
const shift3 = (rows, k) => { const m = new Map(rows.map((r) => [r.month, r[k]])); return (x) => { const a = m.get(x), c = m.get(M.shift(x, -3)); return a && c ? (a / c - 1) * 100 : null; }; };
const week = (d) => `${'일월화수목금토'[new Date(`${d}T00:00:00Z`).getUTCDay()]}요일`;
// 고르는 단추가 든 칸은 다시 그린 뒤에도 누른 단추에 초점을 남긴다
const again = (box, k) => () => { const had = box.contains(document.activeElement); V[k](box); if (had) { const e = $('.seg [aria-pressed=true]', box); if (e) e.focus({preventScroll: true}); } };
const chooser = (box, k, label, opts, key) => { const e = E('div', {class: 'seg', role: 'group', 'aria-label': label}); seg(e, opts, key, again(box, k)); return e; };
// 이름과 값, 누르면 설명과 출처
const facts = (v, more, wide) => (wide ? E('ul', 'g2 fw', v.map((r) => E('li', '', sm(r.item), b(r.value), E('p', '', r.note), more ? sm('출처: ', link(`${r.source}, ${md(r.asof)}`, r.url)) : ''))) : E('ul', 'rl fx', v.map((r) => E('li', '', E('details', '', E('summary', '', E('span', 'l', sm(r.item), b(r.value))), E('div', 'fxn', E('p', '', r.note), more ? sm('출처: ', link(`${r.source}, ${md(r.asof)}`, r.url)) : ''))))));
const spark = (v, c) => { const W = 62, H = 30, lo = Math.min(...v), hi = Math.max(...v), X = (i) => 2 + (i / (v.length - 1)) * (W - 6), Y = (x) => H - 4 - ((x - lo) / (hi - lo || 1)) * (H - 8), g = G('svg', {width: W, height: H, viewBox: `0 0 ${W} ${H}`, 'aria-hidden': 'true'}); g.append(G('path', {d: v.map((x, i) => `${i ? 'L' : 'M'}${X(i).toFixed(1)},${Y(x).toFixed(1)}`).join(''), style: `fill:none;stroke:${c};stroke-width:2;stroke-linejoin:round;stroke-linecap:round`}), G('circle', {cx: X(v.length - 1), cy: Y(last(v)), r: 2.8, style: `fill:${c}`})); return g; };
// 발표된 연간 실적과 컨센서스를 잇는다. 지난해까지의 PER과 PBR은 그해 마지막 거래일 종가로, 그 뒤는 현재 주가로 계산한다
const yearly = (co) => {
  const at = (k, y) => (one(k, (r) => r.month === `${y}-12`) || {})[co], vb = one('valbase', (r) => r.id === co), won = (eps) => (num(eps) ? (eps * vb.shares) / 1e4 : null);
  const seal = (r) => { const p = at('monthly', r.year), z = at('bps', r.year), a = at('bps', r.year - 1); return {...r, real: true, per: r.eps > 0 && p ? p / r.eps : null, loss: r.eps < 0, pbr: p && z ? p / z : null, roe: num(r.eps) && z && a ? (r.eps / ((z + a) / 2)) * 100 : null}; };
  const past = D('annual').filter((r) => r.co === co).sort(by('year')).map(seal), to = last(past).year;
  return [...past, ...D('cons').filter((r) => r.co === co && !r.period.includes('Q') && +r.period > to).sort(by('period')).map((r) => {
    const q = D('earnings').filter((e) => e.quarter.startsWith(r.period) && (e.kind === '실적' || e[`${co}_done`])), sum = (k) => q.reduce((t, e) => t + e[`${co}_${k}`], 0), v = one('valuation', (x) => x.co === co && x.period === r.period) || {};
    if (q.length === 4) { const eps = vb.quarter === `${r.period}Q4` ? vb.eps_ttm : null; return seal({year: +r.period, rev: sum('rev'), op: sum('op'), ni: won(eps), eps}); }
    return {year: +r.period, rev: r.rev, op: r.op, ni: won(v.eps), eps: v.eps, per: v.per, pbr: v.pbr, roe: v.roe};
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
const hun = (v) => Math.round(v / 100) * 100, payYears = () => { const x = window.MMval.all('sec'), v = window.MMval.path(x).filter((y) => y.year > x.r.year); return [v[0].year, last(v).year]; }, span2 = (a, z) => (a === z ? `${a}년` : `${a}~${z}년`);
// 장중 사상 최고가. 저장된 자료에는 월말 종가만 있어 보도로 확인한 값을 적어 둔다. 그보다 높은 종가가 나오면 그 종가를 쓴다
const HIGH = {sec: [374500, '2026-06-19'], hyn: [2987000, '2026-06-25'], url: 'https://www.segye.com/newsView/20261221500566'};
const highOf = (co) => D('closes').reduce((a, r) => (r[co] > a[0] ? [r[co], r.date, 1] : a), HIGH[co]);
// 서버용 64GB 모듈(RDIMM)의 가격. [표시할 값, 설명, 매체, 주소, 최솟값, 최댓값]
const G64 = [
  {id: '2025-09', t: '2025년 9월', c: ['272', '중순', '서울경제', 'https://www.sedaily.com/article/20091807']},
  {id: '2026-03', t: '2026년 1분기', c: ['696', '옴디아 집계', '머니투데이', 'https://www.mt.co.kr/industry/2026/04/08/2026040714320525526']},
  {id: '2026-07', t: '2026년 6~7월', c: ['1,380', '6월 말', '지디넷코리아', 'https://zdnet.co.kr/view/?no=20260721194348', 1380, 1380], s: ['3,100 이상', '7월 하순', '지디넷코리아', 'https://zdnet.co.kr/view/?no=20260721194348', 3100, 3100]},
  {id: '2026-09', t: '2026년 9월', c: ['1,500', '15일', '서울경제', 'https://www.sedaily.com/article/20091807', 1500, 1500], s: ['3,100', '거래 사례', '서울경제', 'https://www.sedaily.com/article/20091807', 3100, 3100]},
  {id: '2026-10', t: '2026년 10월', s: ['3,500', '유통시장 조사', '시킹알파', 'https://www.tradingview.com/news/seekingalpha:b12a8c73b094b:0-micron-likely-to-beat-estimates-amid-strong-contract-pricing-wedbush-says/']},
  {id: '2026-12', t: '2026년 12월', c: ['1,900', '월간 시세', 'XenoSpectrum', 'https://xenospectrum.com/en/ddr5-rdimm-spot-contract-premium/', 1900, 1900], s: ['2,100~2,300', '주간 집계', 'XenoSpectrum', 'https://xenospectrum.com/en/ddr5-rdimm-spot-contract-premium/', 2100, 2300]},
];
// 갱신으로 새로 들어온 달은 표 아래에 이어 붙인다
const g64r = () => [...G64, ...[...D('mod64')].filter((r) => r.id > last(G64).id).sort(by('id')).map((r) => { const f = (k) => (num(r[k]) ? [n(r[k], 0), md(r.asof), r.src[0][0], r.src[0][1], r[k], r[k]] : null); return {id: r.id, t: `${r.id.slice(0, 4)}년 ${+r.id.slice(5)}월`, c: r.one ? f('contract') : null, s: f('spot')}; })];
// 세 달 평균인 값의 기간: '8~10월'
const span3m = (m) => `${+M.shift(m, -2).slice(5)}~${+m.slice(5)}월`;
// 신호에 적힌 값 가운데 세 달 평균인 재고와 출하는 기간을 밝혀 적는다
const sigVal = (r) => { const v = one('inventory_now'), x = one('spot_now', (y) => y.key === 'ddr5'), w = x && x.chg4w != null ? `${Math.round((day(x.date) - day(x.ref_date)) / 7)}주 동안 ${s(x.chg4w)}%` : ''; return ['T6', 'B4'].includes(r.id) && v ? `${span3m(v.month)} 평균 재고 ${s(v.inv)}%, 출하 ${s(v.ship)}%` : r.id === 'T3' && w ? w : r.id === 'B2' && w ? `${w}, 12개월 최고가보다 ${s(x.from_peak)}%` : r.value; };
// 주가 고점 무렵의 이익 고점. calc.js의 peak_op은 바로 앞 분기부터 찾으므로, 여기서는 1년 앞 분기부터 다시 찾는다. 저장된 분기 실적은 2014년부터여서 2013년 값은 회사 발표를 적어 둔다
const OP13 = {sec: {'2013Q3': 10.16, '2013Q4': 8.31}, url: 'https://news.samsung.com/kr/%ec%82%bc%ec%84%b1%ec%a0%84%ec%9e%90-2013%eb%85%84-3%eb%b6%84%ea%b8%b0-%ec%8b%a4%ec%a0%81-%eb%b0%9c%ed%91%9c'};
const peakOps = (co) => {
  const op = new Map(Object.entries(OP13[co] || {})); D('histq').forEach((r) => op.set(r.quarter, r[`${co}_op`])); D('earnings').forEach((r) => { if ((r.kind === '실적' || r[`${co}_done`]) && num(r[`${co}_op`]) && !op.has(r.quarter)) op.set(r.quarter, r[`${co}_op`]); });
  return D('peak_op').filter((r) => r.co === co).map((r) => { const q0 = M.quarter(r.peak); let run = null, top = null, bot = null, worst = 0; for (let i = -4; i <= 10; i++) { const q = M.step(q0, i), v = op.get(q); if (!num(v)) continue; if (!run || v > run.v) run = {q, v}; const d = run.v > 0 ? v / run.v - 1 : 0; if (d < worst) { worst = d; top = run; bot = {q, v}; } } top = top || run; return {...r, top_q: top.q, top: top.v, top_chg: (top.v / r.op0 - 1) * 100, worst: worst * 100, bot_q: bot && bot.q, bot: bot && bot.v}; });
};
const V = {
  // ----- 요약 -----
  stocks(box) {
    const m = D('monthly').filter((r) => r.sec && r.hyn).slice(-12);
    box.replaceChildren(...COS.map(([co, nm, c]) => { const r = one('stock_now', (x) => x.name === nm), still = box.dataset.still, e = E(still ? 'div' : 'button', {type: still ? null : 'button', class: 'row stk'}, E('i', {class: `av ${c}`, 'aria-hidden': 'true'}, co === 'sec' ? '삼성' : 'SK'), E('span', 'l', b(nm), sm(`최고가보다 ${s((r.price / highOf(co)[0] - 1) * 100, 0)}%`)), spark(m.map((x) => x[co]), c === 'a' ? C.a : C.b), E('span', 'r', b(won(r.price)), E('small', r.chg > 0 ? 'up' : r.chg < 0 ? 'dn' : '', `${s(r.chg)}%`))); if (!still) e.addEventListener('click', () => go('stock')); return e; }));
  },
  gapline(box) {
    const v = window.PAGE.gapdata(), x9 = last(v.px).x, l9 = last(v.op); if (l9 && l9.x < x9) v.op.push({...l9, x: x9});
    const at100 = mi(v.base) + .97, tail = v.px.filter((r) => r.x >= at100 - .01), z = [last(v.op), last(v.px)], end = (t, r) => `${t} ${s(r.v - 100, 0)}%`;
    lines(box, {h: box.clientWidth >= 480 ? 270 : 224, label: `${v.year}년 영업이익 전망은 ${n(z[0].v, 0)}, 두 회사 평균 주가는 ${n(z[1].v, 0)}입니다. 이익 전망은 ${v.from ? md(v.from) : ''}, 주가는 ${ym(v.base)} 말이 100입니다.`, ticks: [0, 50, 100, 150], names: true, fy: (x) => n(x, 0), ft: (x) => n(x, 0), area: [{pts: v.op, low: tail, c: 'var(--ink)', o: .1}],
      series: [{name: '이익 전망', end: end('이익 전망', z[0]), c: 'var(--ink)', w: 3.2, pts: v.op}, {name: '주가', end: end('주가', z[1]), c: z[1].v < 100 ? C.dn : C.up, w: 3.2, pts: v.px}]});
  },
  events(box, k) {
    const today = new Date(Date.now() + 9 * 36e5).toISOString().slice(0, 10), c = last([...D('contract')].filter((r) => r.ddr5).sort(by('month'))), e = one('cust_est', (r) => r.co === 'hyn'), q = D('cons_view').filter((r) => r.quarter), inv = one('inventory_now'), t = one('taiwan_now'), x = one('export_now'), pl = last(D('plan_now')), ex = last([...D('exports')].sort(by('month'))), full = one('export_est', (r) => r.est);
    let v0; const same = (t) => { const k = t.match(/(\d)분기/); return !k || q.every((r) => r.period[5] === k[1]); }, L = [[/고정거래가/, () => [`${n(c.ddr5, 2)}달러`, `${+c.month.slice(5)}월의 DDR5 16Gb 계약가입니다. ${one('signals', (r) => r.id === 'T4').on ? '이보다 낮으면 D램 계약가의 하락이 이어지는 것입니다.' : '이보다 낮으면 이번 상승기에 처음 내리는 것이고, 고점 신호가 하나 더 켜집니다.'}`]], [/품목별/, () => (e.need ? [`${n(e.need, 0)}억 달러`, `이천·청주의 수출이 이보다 많으면 ${B} 매출이 컨센서스를 웃돌 가능성이 커집니다.`] : null)], [/삼성전자.*잠정실적/, () => (same(v0.event) ? [jo(q.find((r) => r.co === 'sec').op), '영업이익 컨센서스입니다. 이보다 많은지 확인합니다.'] : null)], [/확정실적/, () => (same(v0.event) ? [jo(q.find((r) => r.co === 'hyn').op), `${B}의 영업이익 컨센서스입니다. 실적보다 투자 계획과 재고 발언이 중요합니다.`] : null)], [/산업활동/, () => [`재고 ${s(inv.inv, 0)}%`, `1년 전과 비교한 재고 증가율의 ${span3m(inv.month)} 평균이며, 출하 증가율의 평균은 ${s(inv.ship)}%입니다. 재고가 출하보다 계속 빠르게 느는지 확인합니다.`]], [/수출입 동향/, () => (full ? [`${n(full.usd, 0)}억 달러`, '1~20일 증가율로 추정한 반도체 수출입니다. 이보다 적으면 분기 매출 추정이 낮아집니다.'] : null)], [/1~10일|1~20일/, () => { const k = (/1~10일/.test(v0.event) && num(ex.d10_yoy)) || !num(ex.d20_yoy) ? '10' : '20'; return [`${s(ex[`d${k}_yoy`], 0)}%`, `${+ex.month.slice(5)}월 1~${k}일 수출의 1년 전 대비 증가율입니다. 증가율이 낮아지는 속도를 봅니다.`]; }], [/난야/, () => [`${n(t.nanya, 0)}억 대만달러`, `${+t.month.slice(5)}월 매출입니다. 이보다 줄면 범용 D램의 계약가가 내렸거나 출하가 줄었을 수 있습니다.`]], [/TSMC/, () => [`${s(t.tsmc_yoy, 0)}%`, `${+t.tsmc_month.slice(5)}월 매출의 1년 전 대비 증가율입니다. AI 반도체 출하가 이어지는지 확인합니다.`]], [/배당.*(매수일|기준일)/, () => { const co = v0.event.startsWith(A) ? 'sec' : 'hyn', x = one('return_view', (r) => r.co === co); return [`주당 ${won(x.dps_last)}`, `결산배당 컨센서스입니다.${x.exdate ? ` ${md(x.exdate)}이 배당락일입니다.` : ''}`]; }], [/빅테크/, () => [`${n(pl.five, 0)}억 달러`, `스페이스X를 뺀 5곳의 ${pl.year}년 투자 전망입니다. ${one('signals', (r) => r.id === 'T8').on ? '이보다 더 낮아지면 전망 하향이 이어지는 것입니다.' : '4개월 안에 3% 이상 낮아지면 고점 신호가 하나 더 켜집니다.'}`]]];
    const items = [...D('calendar')].filter((r) => r.date >= today).sort(by('date')).slice(0, typeof k === 'number' ? k : 16).map((r) => { v0 = r; const f = L.find(([k]) => k.test(r.event)), v = f && f[1](), d = Math.round((Date.parse(r.date) - Date.parse(today)) / 864e5); return E('li', '', E('details', '', E('summary', '', E('span', `dday${d <= 3 ? ' soon' : ''}`, d ? `D-${d}` : '오늘'), E('span', 'l', b(r.event), sm(`${md(r.date)} ${week(r.date)}${r.certainty === '확정' ? '' : ' 예상'}`)), v ? E('span', 'r', v[0]) : ''), E('p', '', v ? v[1] : r.why))); });
    box.replaceChildren(E('ul', 'ev', items));
  },

  peaktable(box) {
    const cy = D('cycles'), co = pick.peak, ago = (r, x) => { const k = mi(x) - mi(r.peak); return k ? `주가 고점 ${Math.abs(k)}개월 ${k > 0 ? '뒤' : '전'}` : '주가 고점과 같은 달'; };
    box.replaceChildren(...rows(box, [['주가 고점'], ['가격 상승률 정점'], ['D램 가격 고점'], ['이익 고점'], ['주가 최대 하락', 'r'], ['이익 최대 감소', 'r']], peakOps(co).map((r) => { const c = cy.find((x) => x[`${co}_peak`] === r.peak); return {c: r.open ? 'cur' : '', k: [[b(ym(r.peak)), r.open ? sm('진행 중') : ''], c ? [ym(c.mom_month), sm(`3개월 ${s(c.mom, 0)}%`)] : '–', c ? (c.px_open ? ['아직 확인되지 않음', sm(`${ym(c.px_month)}이 최고치`)] : [ym(c.px_month), sm(ago(r, c.px_month))]) : '–', [Q(r.top_q), sm(r.top_q < M.quarter(r.peak) ? '이익이 먼저 꺾임' : r.open ? `지금까지 ${s(r.top_chg, 0)}% 더 늘어남` : `${s(r.top_chg, 0)}% 더 늘어남`)], [P(r.drop, 0), sm(`${r.low_t}개월 뒤`)], r.bot_q ? (r.bot < 0 ? ['적자 전환', sm(`${Q(r.bot_q)} ${n(r.bot)}조 원`)] : [P(r.worst, 0), sm(Q(r.bot_q))]) : '아직 없음']}; }), {main: 4, min: 760}), E('p', 'note', '이익은 분기 영업이익입니다. 이익 고점은 주가 고점의 1년 전 분기부터 찾았습니다.', ...(co === 'sec' ? [' 2013년 값은 ', link('삼성전자 실적 발표', OP13.url), '에서 확인했습니다.'] : [])));
  },
  lead(box) { box.replaceChildren(...rows(box, [['지표'], ['주가와의 시차'], ['상관계수', 'r'], ['지금 값', 'r'], ['2010년 이후 위치'], [`6개월 뒤 ${A}`, 'r'], [`6개월 뒤 ${B}`, 'r']], D('lead').map((r) => (r.key === 'all' ? {c: 'sum', k: [r.name, '', '', '', '', P(r.sec), P(r.hyn)]} : [[b(r.name), sm(r.sub)], r.corr < .2 ? '뚜렷한 관계 없음' : r.lag > 0 ? `주가가 ${r.lag}개월 먼저` : r.lag < 0 ? `지표가 ${-r.lag}개월 먼저` : '같은 달', n(r.corr, 2), r.key === 'gap' ? `${s(r.value)}%포인트` : `${s(r.value)}%`, r.zone, P(r.sec), P(r.hyn)])), {main: 1, min: 760})); },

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
      E('p', 'note', '발표된 실적은 ', link('삼성전자', 'https://images.samsung.com/kdp/ir/financial-info/2025/2025_con_quarter04_soi.pdf'), '와 ', link('SK하이닉스', 'https://news.skhynix.co.kr/presscenter/business-results-2024'), '의 공시입니다. 컨센서스의 매출과 영업이익은 언론에 보도된 에프앤가이드 집계이며, 순이익과 PER, ROE는 그 값으로 직접 계산했습니다. 매출 컨센서스가 보도되지 않은 해는 비워 두었습니다.'),
      E('p', 'note', '네이버증권의 종목분석과 리서치에서 더 많은 항목과 증권사 보고서를 볼 수 있습니다: ', nv('005930', A), ', ', nv('000660', B), '.'));
  },
  // 컨센서스가 끝난 뒤의 이익: 지금 주가가 되려면 그 뒤로 해마다 얼마를 벌어야 하는지 거꾸로 구한다
  after(box) {
    const wide = box.clientWidth >= 760, L = COS.map(([co, nm, c]) => ({co, r: window.MMval.now(co, pick.req), a: one('roe_avg', (x) => x.co === co), c: `var(--${c})`})), {from} = L[0].r, to = L[0].a.to;
    const pickr = E('div', {class: 'seg', role: 'group', 'aria-label': '요구수익률'}); seg(pickr, [['avg', '과거 평균'], ['10', '10%'], ['12', '12%'], ['15', '15%']], 'req', () => { again(box, 'after')(); say('after'); });
    const one4 = ({co, r, a, c}) => { const v = [[`${to}년 실적`, a.ni], ...r.path.map((y) => [`${y.year}년 전망`, y.ni, 'fc']), [`${from}년부터 매년`, r.ni, 'hit']], mx = Math.max(...v.map((x) => x[1])); return hbars(co, `요구수익률 ${n(r.rate, r.rate % 1 ? 1 : 0)}%`, v.map(([t, x, k]) => ({name: t, w: (x / mx) * 100, val: `${n(x, 0)}조 원`, k})), {bl: '112px', br: '76px'}); };
    const K = [[['주가에 담긴 ROE', sm(`${from}년부터`)], (x) => `${n(x.r.roe)}%`], [['과거 평균 ROE', sm(`${L[0].a.from}~${to}년`)], (x) => `${n(x.a.mean)}%`], [['예상 자기자본', sm(`${from - 1}년 말`)], (x) => `${n(x.r.book, 0)}조 원`], [['필요한 순이익', sm('과거 평균 ROE를 지킬 때')], (x) => `${n((x.r.book * x.a.mean) / 100, 0)}조 원`]], gr = L.map((x) => n(x.r.book / x.a.eq));
    box.replaceChildren(E('p', 'unit', '요구수익률(투자자가 위험을 감안해 바라는 연 수익률)'), pickr, E('p', 'unit', '연간 순이익, 단위: 조 원. 빗금은 증권사의 영업이익 전망으로 계산한 값입니다.'), E('div', wide ? 'g2' : 'stackv', L.map(one4)), E('h3', 'cap gap28', 'ROE로 비교하기'), E('p', 'd', `${from - 1}년 말 자기자본은 ${to}년 말과 비교해 ${A}가 ${gr[0]}배, ${B}가 ${gr[1]}배로 늘어날 전망입니다. 자기자본이 늘어난 만큼 이익도 커져야 과거와 같은 ROE가 나옵니다.`), table([['같은 가정으로 계산'], [A, 'r'], [B, 'r']], K.map(([t, f]) => [t, ...L.map(f)]), {cls: 'vt', w: wide ? [40, 30, 30] : [36, 32, 32]}));
  },
  // 휴대폰에서 조절 막대를 움직이는 동안 위쪽에 계속 보이는 결과
  livesim(box) { const r = solve(), f = (v) => b(`${n(Math.abs(v - 1) * 100)}% ${v < 1 ? '부족' : '남음'}`); box.replaceChildren(E('span', '', 'D램', E('br'), '수급'), E('span', '', '2027년', f(r.a.fill)), E('span', '', '2028년', f(r.b.fill))); },
  track(box) {
    box.replaceChildren(...rows(box, [['예측 항목'], ['처음 적은 값', 'r'], ['지금 계산값', 'r'], ['컨센서스', 'r'], ['실제', 'r'], ['채점일', 'nw']], D('track_view').map((r) => [[b(r.item), sm(`${per(r.period)}, ${r.how}`)], [jo(r.est), sm(md(r.made))], jo(r.now_est), jo(r.now_cons), r.actual ? [b(jo(r.actual)), sm('오차 ', P(r.err))] : '발표 전', r.actual ? [md(r.done), r.cons_err !== null ? sm('컨센서스 오차 ', P(r.cons_err)) : ''] : `${md(r.due)} 무렵`]), {main: 2, side: 5, sidel: '채점 '}));
  },
  brokers(box) {
    const L0 = D('brokers'), st = D('broker_stat'), nq = (st.find((x) => x.period.includes('Q')) || {}).period, g = new Map(); L0.forEach((r) => { const o = g.get(r.house) || {house: r.house}; o[r.co] = r; g.set(r.house, o); });
    const top = (o) => (o.sec?.y2027 ? 1e4 + o.sec.y2027 : o.hyn?.y2027 ? 5e3 + o.hyn.y2027 : (o.sec?.target || 0) / 1e4), f = (v) => n(v, v % 1 ? 1 : 0), ch = (r, k) => (r[`${k}_prev`] ? sm(`직전 ${k === 'target' ? man(r[`${k}_prev`]) : f(r[`${k}_prev`])}`) : ''), cell = (r, wide) => (r ? [...(wide ? [E('span', 'sub nw', md(r.asof))] : []), r.qp === nq && r.q ? [f(r.q), ch(r, 'q')] : '–', r.y2027 ? [link(f(r.y2027), r.url), ch(r, 'y2027')] : '–', r.y2028 ? f(r.y2028) : '–', r.target ? [r.y2027 ? man(r.target) : link(man(r.target), r.url), ch(r, 'target')] : '–'] : Array(wide ? 5 : 4).fill('–'));
    const mid = (co, p, h) => { const r = st.find((x) => x.co === co && x.period === p); return r && r.mid !== null ? [h(r.mid), sm(`${r.n}곳`)] : '–'; }, H = [[per(nq || '2026Q4').slice(6), R], ['2027년', R], ['2028년', R], ['목표주가(원)', R]];
    const slim = box.clientWidth < 700, cs = slim ? [pick.house] : ['sec', 'hyn'], L = [...g.values()].filter((o) => cs.some((c) => o[c])).sort((x, y) => (slim ? (y[pick.house].y2027 || 0) - (x[pick.house].y2027 || 0) || (y[pick.house].target || 0) - (x[pick.house].target || 0) : top(y) - top(x)));
    const t = table([['영업이익은 조 원'], ...cs.flatMap(() => (slim ? H : [['기준일', R], ...H]))], [{c: 'sum', k: ['중앙값', ...cs.flatMap((co) => [...(slim ? [] : ['']), mid(co, nq, n), mid(co, '2027', n), mid(co, '2028', n), mid(co, 'target', man)])]}, ...L.map((o) => [[b(o.house), slim ? sm(md(o[pick.house].asof)) : ''], ...cs.flatMap((c) => cell(o[c], !slim))])], {tight: true});
    if (!slim) $('thead', t).prepend(E('tr', '', E('th', {style: 'border:0'}, ''), ...COS.map(([co]) => E('th', {colspan: 5, class: `gh ${co}`}, E('span', '', coName(co))))));
    box.replaceChildren(slim ? chooser(box, 'brokers', '회사', [['sec', A], ['hyn', B]], 'house') : '', t, short(box, $$('tbody>tr', t), 9, '곳'));
  },
  durable(box) {
    const only = box.dataset.k.split(','), v = D('durable').filter((r) => only.includes(r.id)).sort(by('order')), ef = (r) => (r.effect === '이익 유지' ? E('span', 'up', '유지 요인') : E('span', 'dn', '감소 요인'));
    if (box.clientWidth < 640) box.replaceChildren(...pairs(box, v.map((r) => [b(r.item), r.sec, r.hyn, 'txt', ['두 회사 이익에 ', ef(r), '입니다. 출처: ', link(`${r.source}, ${md(r.asof)}`, r.url)]]))); else box.replaceChildren(table([['항목'], [A], [B], ['이익에', 'nw'], ['출처', 'nw']], v.map((r) => [b(r.item), r.sec, r.hyn, ef(r), src(r)])));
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
    const v = D('valuation'), pd = [...new Set(v.map((r) => r.period))], K = [['주당순이익', '원', (r) => n(r.eps, 0)], ['주당순자산', '원', (r) => n(r.bps, 0)], ['배당수익률', '%', (r) => (num(r.dy) ? n(r.dy) : '–')]]; if (!pd.includes(pick.val)) pick.val = pd[0]; const g = COS.map(([co]) => v.find((r) => r.co === co && r.period === pick.val));
    box.replaceChildren(chooser(box, 'valuation', '기간', pd.map((p) => [p, /^\d{4}$/.test(p) ? `${p}년` : '최근 1년']), 'val'), table([[''], [A, 'r'], [B, 'r']], K.map(([t, u, f]) => [un(t, u), ...g.map((r) => (r ? f(r) : '–'))]), {cls: 'vt', w: [32, 34, 34]}));
  },
  returns(box) {
    const rg = (a, c) => (a === c ? `약 ${n(a, a % 1 ? 1 : 0)}` : `${n(a, 0)}~${n(c, 0)}`), L = pair([['2026년 몫의 남은 금액', (r) => [`${rg(r.left_lo, r.left_hi)}조 원`, sm(`시가총액의 ${r.left_lo === r.left_hi ? `약 ${n(r.left_lo_pct)}` : `${n(r.left_lo_pct)}~${n(r.left_hi_pct)}`}%`)]], ['2026년 환원 규모', (r) => [`${rg(r.lo, r.hi)}조 원`, sm(`시가총액의 ${rg(r.total_lo, r.total_hi)}%`)]], ['집행했거나 확정한 금액', (r) => `${n(r.done, r.done % 1 ? 1 : 0)}조 원`], ['2026년 주당배당금 컨센서스', (r) => [won(r.dps), sm(`배당수익률 ${n(r.dy)}%`)]], ['결산배당', (r) => [won(r.dps_last), sm(`기준일 ${r.record}`)]], ['환원 정책', (r) => r.policy, null, 'txt'], ['다음에 확인할 점', (r) => r.next, null, 'txt'], ['확인한 기사', (r) => link(`${md(r.asof)} 기사`, r.url), null, 'txt']], 'return_view');
    box.replaceChildren(...(box.clientWidth < 640 ? pairs(box, L) : [table([[''], [A], [B]], L.map((r) => r.slice(0, 3)), {w: [28, 36, 36]})]));
  },
  // 신용평가사가 계산한 이익과 컨센서스, 주가에 담긴 이익
  agency(box) {
    const v = D('agency_view'), {co, end} = v[0], c = `var(--${co === 'sec' ? 'a' : 'b'})`, cons = (y) => (one('cons', (r) => r.co === co && r.period === y) || {}).op, ys = Object.keys(v[0].op).sort(), mx = Math.max(...ys.map((y) => cons(y) || 0)), K = plans(co);
    const g = (y) => { const L = [...(cons(y) ? [['증권사 컨센서스', cons(y), 'var(--c3)']] : []), ...v.map((r) => [`${r.name} 시나리오`, r.op[y], null]), ...(y === ys[0] ? [['과거 PER로 구한 값', v[0].imp, null, 'hit']] : [])], e = hbars(co, '', L.map(([t, x, col, k]) => ({name: t, w: (x / mx) * 100, c: col, val: `${n(x)}조 원`, k})), {bl: '124px', br: '88px'}); e.firstChild.replaceWith(E('h3', 'cap', `${y}년`)); return e; };
    box.replaceChildren(E('p', 'unit', `${co === 'sec' ? A : B} 영업이익, 단위: 조 원`), E('div', box.clientWidth >= 860 ? 'g3' : 'stackv', ys.map(g)), E('h3', 'cap gap28', `${end}년 이익이 그 뒤로도 이어질 때의 연 수익률`), table([['지금 주가 기준'], ...K.map((r) => [[`${r.pct}%`, sm(r.pay === 'now' ? '지금 정책' : r.pay === 'all' ? '현금까지' : '')], 'r'])], v.map((r) => [[b(`${r.name} 시나리오`), sm(`${end}년 ${n(r.op_end)}조 원`)], ...K.map((k) => `${n(r[`irr_${k.pay}`])}%`)]), {cls: 'tight g4', w: [32, 17, 17, 17, 17]}));
  },
  // 자기자본을 사업에 쓰는 자본과 순현금으로 나눈다
  payeq(box) {
    const L = COS.map(([co]) => { const v = plans(co).slice(0, 3), eq = (y) => (one('annual', (x) => x.co === co && x.year === y) || {}).eq, h = D('payhist').filter((x) => x.co === co && num(x.cash) && eq(x.year)).sort(by('year')).pop(); return {co, v: [...(h ? [[`${h.year}년 말`, eq(h.year), h.cash, '실적']] : []), ...v.map((x) => [`${x.pct}% 환원`, x.eq, x.cash, `${x.year}년 말`])]}; }), mx = Math.max(...L.flatMap((x) => x.v.map((y) => y[1])));
    box.replaceChildren(key2('사업에 쓰는 자본', '순현금'), E('div', box.clientWidth >= 760 ? 'g2' : 'stackv', L.map((x) => hbars(x.co, '', x.v.map(([t, e, c, u]) => ({name: t, sub: u, w: ((e - c) / mx) * 100, w2: (c / mx) * 100, val: [`${n(e, 0)}조 원`, sm(`순현금 ${n(c, 0)}조 원`)]})), {bl: '84px', br: '112px'}))));
  },
  payroe(box) { const y = plans('sec')[0].year; grid4(box, 'payroe', 'payo', () => 'ROE', ['fc', 'in'], (co, k, p) => `${n(plans(co).find((r) => r.pay === p)[k === 'fc' ? 'roe28' : 'roe'])}%`, (co, k) => (k === 'fc' ? [`${y}년`, sm('증권사 전망')] : [`${y + 1}년 이후`, sm('주가에 담긴 이익')])); },
  paygrid(box) { grid4(box, 'paygrid', 'payg', () => '요구수익률', ['avg', '10', '12', '15'], (co, k, p) => n(one('after', (r) => r.key === `${co}-${k}-${p}`).ni, 0), (co, k) => [`${n(one('after', (r) => r.key === `${co}-${k}-now`).rate, k === 'avg' ? 1 : 0)}%`, k === 'avg' ? sm('과거 평균') : ''], 'avg'); },
  payirr(box) { const g = (co, k) => one('payirr', (r) => r.key === `${co}-${k}-now`); grid4(box, 'payirr', 'payi', () => [`${window.MMval.now('sec').from}년 이후`, E('br'), '사업 이익'], ['was', 'q', 'h'], (co, k, p) => `${n(one('payirr', (r) => r.key === `${co}-${k}-${p}`).irr)}%`, (co, k) => { const r = g(co, k); return [`${n(r.biz, 0)}조 원`, sm(k === 'was' ? `${r.year}년 실적` : `${r.year}년 전망의 ${k === 'q' ? '4분의 1' : '절반'}`)]; }); },
  payvs(box) {
    const [a, c] = ['sec', 'hyn'].map((k) => plans(k)), z = (v) => v.find((r) => r.pay === 'full');
    box.replaceChildren(E('div', '', E('h3', '', '요구수익률을 낮추는 이유'), E('p', '', `돈을 일찍 돌려받을수록 먼 미래의 이익에 덜 기대게 됩니다. 요구수익률이 1%포인트 바뀔 때 계산한 가치는 환원 비율이 ${T.ratio2()}이면 ${A} ${n(a[0].swing)}%, ${B} ${n(c[0].swing)}% 움직이고, 100%이면 ${n(z(a).swing)}%와 ${n(z(c).swing)}%만 움직입니다. 현금을 낮은 이자로 쌓아 둔다는 우려도 줄어듭니다.`)), E('div', '', E('h3', '', '요구수익률을 높이는 이유'), E('p', '', `안전한 현금이 나가면 실적이 크게 변하는 사업의 비중이 커집니다. ${one('returns').year}년 몫을 모두 돌려준 뒤의 순현금은 시가총액의 ${n(a[0].w, 0)}%와 ${n(c[0].w, 0)}%로 계산됩니다. 이 현금을 빼면 사업만의 요구수익률은 ${n(a[0].kbiz)}%와 ${n(c[0].kbiz)}%로, 회사 전체의 ${n(a[0].rate)}%와 ${n(c[0].rate)}%보다 높습니다.`)));
  },
  // 번 현금의 사용처: 설비투자 비율의 변화, 다음 해의 쓰임새
  paycash(box) {
    const wide = box.clientWidth >= 760, v = ['sec', 'hyn'].map((k) => ({...one('paycash', (r) => r.co === k), r: one('returns', (r) => r.id === k)})), T3 = [['설비투자', 'capex', 'var(--c3)'], ['주주환원', 'back', ''], ['남는 현금', 'rest', 'lt']], {r} = v[0], pc = (x) => (x.capex / x.ocf) * 100, mx = Math.max(...v.flatMap((x) => [...x.r.cx.map((y) => y[1]), pc(x)]));
    box.replaceChildren(E('p', 'unit', '영업으로 번 현금 가운데 설비투자에 쓴 비율. 빗금은 전망입니다.'), E('div', wide ? 'g2' : 'stackv', v.map((x) => hbars(x.co, '', [...x.r.cx.map(([t, y]) => ({name: t, w: (y / mx) * 100, val: `${n(y)}%`})), {name: `${x.year}년`, w: (pc(x) / mx) * 100, val: `${n(pc(x))}%`, k: 'fc'}], {bl: '118px', br: '60px'}))), E('h3', 'cap gap28', `${v[0].year}년에 버는 현금을 쓰는 곳(전망)`), E('div', wide ? 'g2' : 'stackv', v.map((x) => hbars(x.co, `영업으로 버는 현금 ${n(x.ocf, 0)}조 원`, T3.map(([t, k, c]) => ({name: t, w: (x[k] / x.ocf) * 100, c: c.startsWith('var') ? c : null, lt: c === 'lt', val: [`${n((x[k] / x.ocf) * 100, 0)}%`, sm(`${n(x[k], 0)}조 원`)]})), {bl: '84px', br: '80px'}))),
      E('p', 'note', `환원 비율이 ${T.ratio2()}이면 설비투자가 10조 원 늘 때 환원은 ${n(r.ratio / 10, 0)}조 원 줄어듭니다. 설비투자 전망은 ${r.capex_by}, 잉여현금흐름 전망은 `, link(`${r.fcf_by} 보고서를 다룬 보도`, r.fcf_url), `, 지난 비율은 `, link(r.cx_by, r.cx_url), ' 기사의 값입니다.'));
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
  payrule(box) { box.replaceChildren(facts([...D('payrule')].sort(by('order')), true, box.clientWidth >= 700)); },
  flows(box) {
    const f2 = [...D('flow2')].sort(by('order')), y = f2.find((r) => r.sec), et = f2.find((r) => r.both), L = [...(y ? [[[b(y.item.replace(/^올해/, `${y.asof.slice(0, 4)}년`)), sm(y.note, ' 출처: ', link(`${y.source}, ${md(y.asof)}`, y.url), '.')], y.sec, y.hyn]] : []), ...pair([['최근 순매도', (r) => [`${n(r.sell)}조 원`, sm(`${md(r.sell_from)}부터 ${md(r.sell_to)}까지`)]], ['자사주', (r) => r.buyback, null, 'txt'], ['최근 순매도를 확인한 기사', (r) => link(`${md(r.sell_to)} 기사`, r.url), null, 'txt']], 'flows')];
    box.replaceChildren(...(box.clientWidth < 640 ? pairs(box, L) : [table([[''], [A], [B]], L.map((r) => r.slice(0, 3)), {w: [28, 36, 36]})]), et ? E('p', 'note', b(et.item), ` ${et.both}입니다. ${et.note} 출처: `, link(`${et.source}, ${md(et.asof)}`, et.url), '.') : '');
  },
  rel(box) {
    const r = one('rel_ratio'), v = [...D('relval')].sort(by('order')), p = v.filter((x) => x.id.startsWith('per')), f = one('flows', (x) => x.id === 'hyn'), slim = box.clientWidth < 700, each = p.map((x) => E('span', {style: 'display:block'}, `${x.name} ${n(x.value)}배`)), pv = p.map((x) => x.value);
    box.replaceChildren(...rows(box, [['비교 대상'], ['지금 값'], ['과거와 비교'], ['출처', 'nw'], ...(slim ? [['종목별 값']] : [])], [[b(`${A}와 ${B}의 주가 비율`), `${n(r.ratio)}%`, `2010년 이후 하위 ${n(Math.max(1, r.pct), 0)}% 수준입니다. 비율이 12개월 평균보다 낮았던 달에도 6개월 뒤에는 중앙값으로 ${n(Math.abs(r.low6))}% 더 ${r.low6 < 0 ? '낮아졌으므로' : '높아졌으므로'}, 낮다는 이유만으로 되돌아온다고 보기는 어렵습니다.`, '종가로 계산'], [b(`${B} ADR과 국내 주가`), `ADR이 ${s(f.adr)}%`, `${md(f.adr_asof)} 종가 기준입니다. 국내 주식을 ADR로 바꾸는 물량과 절차에 제한이 있어 차이가 오래 이어지고 있습니다. 차이가 줄면 미국 투자자의 수요가 약해졌거나, 전환이 늘었거나, 국내 주가가 더 많이 올랐을 수 있습니다.`, '종가로 계산'], ...v.filter((x) => !x.id.startsWith('per')).map((x) => [b(x.name), `${n(x.value, x.value % 1 ? 1 : 0)}${x.unit}`, x.note, src(x)]), [b('12개월 선행 PER'), slim ? `${n(Math.min(...pv))}~${n(Math.max(...pv))}배` : each, '네 종목 모두 이익이 크게 줄 것이라고 가정한 가격입니다. PER은 이익이 가장 많을 때 가장 낮게 나오기 쉬우므로 저평가의 근거로만 쓰기는 어렵습니다.', [...new Map(p.map((x) => [x.url, x])).values()].flatMap((x, i) => [i ? ', ' : '', link(`${x.source} ${md(x.asof)}`, x.url)]), ...(slim ? [each] : [])]].map((k) => (slim && k.length < 5 ? [...k, '–'] : k)), {main: 1, min: 700, w: [20, 18, 49, 13]}));
  },

  rdimm(box) { const v = [...D('spot')].filter((r) => r.rdimm).sort(by('date')); lines(box, {h: 240, zero: true, label: '서버용 D램 모듈 RDIMM 32GB 현물가', fy: (x) => n(x, 0), ft: (x) => `${n(x, 0)}달러`, series: [{name: 'RDIMM 32GB', c: C.g[0], dots: true, pts: pts(v, 'rdimm', (r) => mday(day(r.date)), (r) => md(r.date))}]}); },
  // 전 분기 대비 변화율 표: 앞의 두세 줄은 통계, D램의 마지막 줄은 보도된 공급가 인상률
  pxdir(box) {
    const dram = box.dataset.k === 'dram', K = dram ? [['module', '모듈 수출 단가', '관세청'], ['dram_px', 'D램 수출물가', '한국은행']] : [['nand_px', '낸드 수출물가', '한국은행, 대표'], ['ssd_px', '기억장치 수출물가', '한국은행, SSD 포함'], ['ssd', 'SSD 수출 단가', '관세청']], z = K.map(([k]) => pxLast(k).quarter).sort().pop(), qs = [3, 2, 1, 0].map((i) => M.step(z, -i)), at = (k, q) => pxRows(k).find((r) => r.quarter === q), part = K.map(([k]) => at(k, z)).map((r) => (r && r.months < 3 ? pxMon(r) : '')), same = part.every((x) => x === part[0]), one1 = qs.every((q) => q.slice(0, 4) === z.slice(0, 4)), v = (r) => (r ? E('span', r.chg > .05 ? 'up' : r.chg < -.05 ? 'dn' : '', s(r.chg)) : '–');
    const L = K.map(([k, t, u], j) => ({c: !dram && j ? 'aux' : '', k: [[b(t), sm(u)], ...qs.map((q) => { const r = at(k, q); return [v(r), !same && r && r.months < 3 ? sm(pxMon(r)) : '']; })]}));
    if (dram && D('supplypx').length) L.push({c: 'aux', k: [[b(`${A} 공급가`), sm('전자신문 보도')], ...qs.map((q) => { const r = one('supplypx', (x) => x.quarter === q); return r ? E('span', 'up', `${r.about ? '약 ' : ''}${s(r.pct, 0)}`) : '–'; })]});
    box.replaceChildren(table([[one1 ? `${z.slice(0, 4)}년` : '지표'], ...qs.map((q, i) => [[one1 ? `${q[5]}분기` : qx(q), i === 3 && same && part[0] ? sm(part[0]) : ''], 'r'])], L, {cls: 'pxd', w: [31, 17.25, 17.25, 17.25, 17.25]}));
  },
  nandpx(box) {
    const p = pts([...D('spot')].filter((r) => r.date >= '2025-09-01').sort(by('date')), 'tlc', (r) => mday(day(r.date)), (r) => md(r.date)), c = pts([...D('contract')].filter((r) => r.month >= '2025-09').sort(by('month')), 'nand', (r) => mi(r.month) + .97, (r) => `${ym(r.month)} 계약가`);
    lines(box, {h: 300, label: '낸드 512Gb 웨이퍼 현물가와 128Gb 계약가', zero: true, fv: (x) => n(x, 2), ft: (x) => `${n(x, 2)}달러`, leg: box.clientWidth >= 520, end: 1, series: [{name: '512Gb 웨이퍼 현물가', c: C.g[0], dots: true, pts: p, end: n(last(p).v, 2)}, {name: '128Gb 계약가(구형)', c: C.g[2], pts: c, w: 3, end: n(last(c).v, 2)}]});
  },
  // 용도별 분기 전망: 최근에 끝난 분기부터 세 분기
  usefc(box) {
    const done = D('earnings').filter((r) => r.kind === '실적').map((r) => r.quarter).sort().pop(), qs = [0, 1, 2].map((i) => M.step(done, i)), at = (i, q) => one('usefc', (r) => r.item === i && r.quarter === q), date = (t) => (t.length > 7 ? md(t) : `${+t.slice(5)}월`);
    const cell = (r) => (r ? [b(useVal(r)), sm(date(r.asof)), r.prev ? sm(`이전 ${r.prev}`) : '', /카운터/.test(r.org) ? sm('카운터포인트') : ''] : E('span', 'no', '확인 안 됨'));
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
    const v = D('ladder'), mx = Math.max(...v.map((r) => Math.abs(r.chg))), W = {현물: '유통 시장의 현물가', 계약: '대형 고객과의 계약가', 수출: '수출 단가'}, sp = new Map(D('spot_now').map((r) => [r.item, Math.round((day(r.date) - day(r.ref_date)) / 7)])), slim = box.clientWidth < 640;
    const info = (r) => (r.value ? `${n(r.value, r.d)}달러, ${r.asof.length === 7 ? `${+r.asof.slice(5)}월` : md(r.asof)}` : `${Q(r.asof)}, ${r.sub}`), chg = (r) => (r.lo !== undefined ? E('span', r.chg < 0 ? 'dn' : 'up', `${s(r.lo, 0)}~${n(r.hi, 0)}%`) : P(r.chg)), base = (r, g) => { const w = [...sp].find(([k]) => r.name.includes(k.slice(0, 8)) && g === '현물'); return w ? `${w[1]}주 전보다` : r.basis; };
    if (slim) { box.replaceChildren(E('ul', 'rl', Object.keys(W).flatMap((g) => [E('li', 'rg', W[g]), ...v.filter((r) => r.group === g).map((r) => E('li', '', E('div', 'rw', E('span', 'l', b(r.name), sm(info(r))), E('span', 'r', b(chg(r)), sm(base(r, g))))))]))); return; }
    box.replaceChildren(...Object.keys(W).map((g) => E('div', {style: 'margin-bottom:24px'}, E('h3', {style: 'border-bottom:1px solid var(--line);padding-bottom:7px;margin-bottom:6px'}, W[g]), v.filter((r) => r.group === g).map((r) => { const l = E('span', {style: `position:absolute;top:0;bottom:0;border-radius:${r.chg < 0 ? '4px 0 0 4px' : '0 4px 4px 0'};background:${r.chg < 0 ? C.dn : C.up};width:${(Math.abs(r.chg) / mx) * 46}%;${r.chg < 0 ? 'right:54%' : 'left:46%'}`}); return E('div', {class: 'bar', style: '--bl:190px;--br:108px'}, E('span', '', r.name, sm(info(r))), E('div', {style: 'position:relative;height:16px'}, E('span', {style: 'position:absolute;left:46%;right:auto;top:-9px;bottom:-9px;width:1px;background:var(--line)'}), l), E('span', '', chg(r), sm(base(r, g)))); }))));
  },
  phasetable(box) { const c = one('phase_now'); box.replaceChildren(table([['오른 비율(%)'], [A, 'r'], [B, 'r'], ['관측', 'r']], D('phase_stats').map((r) => ({c: r.phase === c.phase ? 'cur' : '', k: [[b(r.phase), r.phase === c.phase ? sm('지금') : ''], n(r.sec_win, 0), n(r.hyn_win, 0), `${r.months}개월`]})))); },

  // ----- 수출 -----
  itemtable(box) { box.replaceChildren(table([['전 분기 대비'], ['단가', 'r'], ['물량', 'r']], D('cust_items').filter((r) => !r.group).map((r) => [b(r.name), P(r.pq, 0), P(r.wq, 0)]), {cls: 'vt', w: [40, 30, 30]})); },
  check(box) {
    const v = D('cust_check'), L = [['수출 단가', 'price'], ['계산에 쓴 가격', 'price_set'], ['수출 물량', 'vol'], [`${A} 출하 전망`, 'sec'], [`${B} 출하 전망`, 'hyn']];
    box.replaceChildren(E('h3', 'cap', '실적 계산의 가정과 비교'), table([['전 분기 대비'], ...v.map((r) => [r.name, 'r'])], L.map(([t, k]) => [t, ...v.map((r) => P(r[k], 0))])), E('p', 'note', '고용량 제품의 비중이 바뀌어도 수출 단가가 움직이므로 계약가 상승률과 정확히 같지는 않습니다.'));
  },
  cty(box) { box.replaceChildren(...rows(box, [['나라'], ['수출액', 'r'], ['비중', 'r'], ['1년 전 대비', 'r'], ['3개월 전 대비', 'r'], ['주요 품목']], D('cust_cty').map((r) => [b(r.country), `${n(r.usd, r.usd < 10 ? 1 : 0)}억 달러`, `${n(r.share)}%`, P(r.yoy, 0), P(r.chg3, 0), r.top]), {main: 1, side: 3, sidel: '1년 전보다 ', sub: 2, subl: '비중 ', cut: 6, unit: '곳'})); },

  sim(box) { const r = solve(), v = [['2026년', r.f0], ['2027년', r.a.fill], ['2028년', r.b.fill]].map(([k, f]) => [k, (f - 1) * 100]), m = Math.max(6, ...v.map((x) => Math.abs(x[1]))); cols(box, {h: 230, max: 84, noax: true, sign: true, ticks: [Math.min(0, ...v.map((x) => -x[1])) * 1.3, Math.max(m * .5, ...v.map((x) => -x[1])) * 1.2], label: 'D램 공급의 과부족', fl: (x) => `${x < 0 ? '부족' : '남음'} ${n(Math.abs(x))}%`, lab: 'all', rows: v.map(([k, x], i) => ({x: k, v: [-x], lab: `${x < 0 ? '부족' : '남음'} ${n(Math.abs(x))}%`, g: i > 0, now: !i, t: k, tip: [[x < 0 ? '수요보다 부족' : '수요보다 남음', `${n(Math.abs(x))}%`]]}))}); },
  houses(box) {
    const f = (r, k) => (r[`${k}t`] || (num(r[k]) ? `${s(r[k], r[k] % 1 ? 1 : 0)}%` : '–')), m = Object.fromEntries(D('house_mid').map((r) => [r.key, r])), slim = box.clientWidth < 760, K = ['s27', 'd27', 's28', 'd28'], H = [['2027년 공급', R], ['2027년 수요', R], ['2028년 공급', R], ['2028년 수요', R]], L = [...D('houses')].sort((x, y) => (x.asof < y.asof ? 1 : -1));
    box.replaceChildren(...(slim ? rows(box, [['기관'], ['핵심 견해'], ...H, ['출처']], L.map((r) => [[b(r.house), sm(md(r.asof))], r.view, ...K.map((k) => f(r, k)), link('기사 보기', r.url)]), {say: 1, min: 760, cut: 5, unit: '곳'}) : rows(box, [['기관'], ['핵심 견해'], ...H], [{c: 'sum', k: ['중앙값', '숫자로 공개된 전망만 집계', ...K.map((k) => [`${s(m[k].median)}%`, sm(`${m[k].count}곳`)])]}, ...L.map((r) => [[b(r.house), sm(md(r.asof))], link(r.view, r.url), ...K.map((k) => f(r, k))])], {cut: 7, unit: '곳'})));
  },
  // 여섯 회사의 분기 설비투자를 쌓는다
  capex(box) { const K = [['amzn', '아마존', C.g[0]], ['googl', '알파벳', C.g[1]], ['msft', '마이크로소프트', C.g[2]], ['meta', '메타', C.g[3]], ['orcl', '오라클', C.g[4]], ['spcx', '스페이스X', C.c3]], v = [...D('capex')].sort(by('quarter')); cols(box, {h: 290, stack: true, c: K.map((k) => k[2]), names: K.map((k) => k[1]), max: 70, label: '빅테크 분기 설비투자', fl: (x) => n(x, 0), lab: 'all', rows: v.map((r, i) => ({x: qx(r.quarter), v: K.map(([k]) => (r[k] || 0) * 10), now: i === v.length - 1, t: Q(r.quarter), tip: K.map(([k, t]) => [t, num(r[k]) ? `${n(r[k] * 10, 0)}억 달러` : '–'])}))}); },
  // 연간 전망: 5개사의 컨센서스에 스페이스X를 이어 붙인다
  plan(box) {
    const v = D('plan_now'), mx = Math.max(...v.map((r) => r.usd)), g = bars(v.map((r) => ({name: `${r.year}년`, w: (r.five / mx) * 100, val: [b(n(r.usd, 0)), sm(r.growth ? P(r.growth, 0) : '')]})), {bl: '64px', br: '66px'});
    v.forEach((r, i) => { const u = $('u', g.children[i]), z = E('u', ''), w = E('span', 'sk'); z.style.width = `${(r.spcx / mx) * 100}%`; z.style.background = C.c3; u.replaceWith(w); w.append(u, r.spcx ? z : ''); });
    const k = (c, t) => { const i = E('i', ''); i.style.background = c; return E('span', '', i, t); }; box.replaceChildren(E('div', 'leg', k(C.a, '스페이스X를 뺀 5곳'), k(C.c3, '스페이스X')), g);
  },
  aifund(box) { box.replaceChildren(...rows(box, [['지표'], ['값'], ['설명'], ['출처', 'nw']], [...D('aifund')].sort(by('order')).map((r) => [b(r.item), r.value, r.note, src(r)]), {say: 1, w: [20, 22, 45, 13]})); },
  demand(box) { box.replaceChildren(...rows(box, [['2027년 전망'], ['증가율', 'r'], ['D램 수요 비중', 'r'], ['출처', 'nw']], [...D('demand27')].sort(by('order')).map((r) => [b(r.item), P(r.g2027), num(r.share2026) && r.share2026 < 100 ? `${n(r.share2026)}%에서 ${n(r.share2027)}%로` : '–', src(r)]), {main: 1})); },
  invlist(box) { box.replaceChildren(...rows(box, [['대상'], ['내용'], ['공급 부담', 'nw'], ['출처', 'nw']], D('supply').filter((r) => r.kind === '재고').sort(by('order')).map((r) => [b(r.item), r.detail, {과잉: E('span', 'dn', '키움'), 부족: E('span', 'up', '줄임')}[r.effect] || '중립', src(r)]), {main: 2, say: 1})); },
  bigcapex(box) {
    const c = [...D('capex')].sort(by('quarter')), y = last(c).quarter.slice(0, 4), q = c.filter((r) => r.quarter.startsWith(y));
    box.replaceChildren(...rows(box, [['회사'], [`${y}년 1~${q.length * 3}월 집행(달러)`, 'r'], [`${y}년 계획(달러)`], ['다음 해 계획'], ['클라우드 매출 증가율', 'r'], ['출처', 'nw']], [...D('bigcapex')].sort(by('order')).map((r) => [b(r.name), `${n(q.reduce((t, x) => t + (x[r.id] || 0), 0) * 10, 0)}억`, r.plan.replace(/ 달러$/, ''), r.next, r.cloud ? E('span', 'up', r.cloud) : '–', srcs(r)]), {main: 2, side: 1, sidel: `1~${q.length * 3}월 집행 `, min: 760, w: [14, 16, 19, 25, 12, 14]}), E('p', 'note', `클라우드 매출 증가율은 ${per(last(c).quarter)} 기준이며 아마존은 AWS, 알파벳은 구글 클라우드, 마이크로소프트는 애저의 값입니다. 메타와 스페이스X는 같은 기준의 값이 없어 비워 두었습니다.`));
  },
  supplylist(box) { const v = D('supply').filter((r) => r.kind !== '재고' && !['04', '05', '06', '08', '09'].includes(r.id)).sort(by('order')); box.replaceChildren(...(v.length ? [E('h3', 'cap gap28', '새로 나온 증설 소식'), ...rows(box, [['항목'], ['내용'], ['출처', 'nw']], v.map((r) => [b(r.item), r.detail, src(r)]), {say: 1})] : [])); },

  // ----- HBM -----
  hbmfacts(box) { box.replaceChildren(facts([...D('hbmfacts')].sort(by('order')), true, box.clientWidth >= 700)); },

  // 증설 공장: 한 줄이 공장 하나, 가로가 2025~2031년. 누르면 일정과 금액이 나온다
  fabline(box) {
    const Y0 = 2025, N = 7, X = (m) => Math.max(0, Math.min(100, ((+m.slice(0, 4) - Y0 + (+m.slice(5) - 1) / 12) / N) * 100)), K = new Date(Date.parse(asof()) + 9 * 36e5), nx = ((K.getUTCFullYear() - Y0 + (K.getUTCMonth() + (K.getUTCDate() - 1) / 31) / 12) / N) * 100, raw = new Map(D('fabs').map((r) => [r.id, r])), qt = (q) => `${q.slice(2, 4)}년 ${q[5]}분기`, wide = innerWidth >= 1024;
    const part = (c, a, z) => { if (!a) return null; const x = X(a), w = (z ? X(z) : 100) - x; if (w <= 0) return null; const e = E('i', c); e.style.left = `${x}%`; e.style.width = `${w}%`; return e; }, mark = () => { const e = E('s', ''); e.style.left = `${nx}%`; return e; }, two = (t, x) => { if (!t) return null; const [p, q] = t.split('|'); return [p, x || q ? sm(x || q) : '']; };
    const row = (r) => { const o = raw.get(r.key), t = E('span', 'ft', part(r.from ? 'p1' : 'p1 pf', r.begin, r.room || r.from || (r.begin && window.MMcust.shift(r.begin, 24))), part('p2', r.room, r.from), part(`p3${r.guess ? ' gs' : ''}`, r.from, r.done), part(`p4${r.guess ? ' gs' : ''}`, r.done), mark()), dl = [['착공', two(o.begin_t)], ['준공(클린룸)', two(o.room_t)], ['양산 시작', o.start_t ? two(o.start_t) : r.from ? [Q(window.MMcust.quarter(r.from)), sm('추정')] : null], ['수율 안정화', r.quarter ? `${Q(r.quarter)} 이후` : null], ['월 생산능력', two(o.cap_t, o.cap_n)], ['투자액', two(o.inv_t, o.inv_n)], ['출처', srcs(o)]].filter((x) => x[1]);
      return E('li', '', E('details', 'fb', E('summary', '', E('span', 'fn', b(r.name), sm(r.product)), t, E('span', 'fd', r.quarter ? [qt(r.quarter), r.guess ? sm('추정') : ''] : '미정')), E('dl', '', dl.flatMap(([a, c]) => [E('dt', '', a), E('dd', '', c)])))); };
    const axis = () => { const y = E('div', 'fy', Array.from({length: N}, (_, k) => { const e = E('span', '', String(Y0 + k)); e.style.left = `${(k / N) * 100}%`; return e; }), (() => { const e = E('mark', '', '지금'); e.style.left = `${nx}%`; return e; })()); return wide ? E('div', 'fyr', E('span', '', '공장'), y, E('span', '', '수율 안정화')) : y; };
    const main = ['sec', 'hyn', 'mu'], V0 = D('fab_view'), pickd = V0.filter((r) => pick.fab === 'all' || (pick.fab === 'etc' ? !main.includes(r.co) : r.co === pick.fab)), cos = [...new Set(pickd.map((r) => r.co))];
    box.replaceChildren(E('div', 'leg fleg', [['p1', '건설'], ['p2', '장비 설치와 시험 생산'], ['p3', '양산 초기(9개월)'], ['p4', '수율 안정화 이후'], ['p4 gs', '양산 시점을 추정']].map(([c, t]) => E('span', '', E('i', c), t))), axis(), ...cos.map((k) => E('div', '', cos.length > 1 ? E('h3', 'fg', FAB[k] || k) : '', E('ul', 'fbs', pickd.filter((r) => r.co === k).map(row)))), wide ? '' : E('p', 'unit gap20', '오른쪽의 분기는 수율이 안정되는 시점입니다.'));
  },
  fabseg(box) { const wide = innerWidth >= 1024, L = [...(wide ? [['all', '전체']] : []), ['sec', A], ['hyn', B], ['mu', '마이크론'], ['etc', wide ? '그 외 업체' : '그 외']]; if (!L.some(([k]) => k === pick.fab)) pick.fab = 'sec'; const e = E('div', {class: 'seg', role: 'group', 'aria-label': '회사'}); box.replaceChildren(e); seg(e, L, 'fab', () => { draw('fabline'); say('fabline'); }); },
  fabcost(box) { const v = D('fab_cost'), w = box.clientWidth < 560; box.replaceChildren(bars(v.map((r) => ({name: `${MK[r.co] || ''} ${r.name}`, sub: `${w ? '' : `${r.product}, `}${n(r.total, r.total % 1 ? 1 : 0)}조 원 ÷ ${n(r.cap, r.cap % 1 ? 2 : 0)}만 장`, w: r.cost / v[0].cost * 100, c: /^낸드/.test(r.product) ? C.g[3] : C.g[1], val: `${n(r.cost)}조 원`})), {bl: w ? '156px' : '300px', br: '66px'})); },
  fabco(box) { box.replaceChildren(...rows(box, [['설비투자'], ['2026년'], ['2027년'], ['설명'], ['출처']], [...D('fabco')].sort(by('order')).map((r) => [b(r.name), r.y2026 || (r.y2027 ? '–' : '미공개'), r.y2027 || '–', r.note || '–', srcs(r)]), {main: 1, side: 2, sidel: '2027년 ', w: [16, 16, 16, 36, 16]})); },
  process(box) {
    const v = [...D('process')].sort(by('order'));
    if (box.clientWidth < 700) box.replaceChildren(list([['업체'], [''], ['HBM'], ['낸드'], ['보도된 수율'], ['출처']], v.map((r) => [b(r.name), r.dram ? `D램 ${r.dram}` : `낸드 ${r.nand}`, r.hbm || '–', r.dram && r.nand ? r.nand : '–', r.yield || '–', srcs(r)]), {say: 1})); else box.replaceChildren(table([['업체'], ['D램'], ['HBM'], ['낸드'], ['보도된 수율'], ['출처']], v.map((r) => [b(r.name), r.dram || '–', r.hbm || '–', r.nand || '–', r.yield || '–', srcs(r)]), {w: [11, 17, 21, 18, 20, 13]}));
  },
  sharewatch(box) { box.replaceChildren(...rows(box, [['변수'], ['내용'], ['두 회사에', 'nw'], ['출처', 'nw']], [...D('sharewatch')].sort(by('order')).map((r) => [b(r.item), r.detail, {유리: E('span', 'up', '유리'), 불리: E('span', 'dn', '불리')}[r.effect] || '중립', src(r)]), {main: 2, w: [20, 55, 11, 14]})); },
  terms(box) { box.replaceChildren(...rows(box, [['용어'], ['뜻']], TERMS.map(([t, v]) => [b(t), v]), {say: 1, cut: 8, w: [20, 80]})); },

  // ----- 바뀌지 않은 그림 -----
  matrix(box) {
    const px = box.dataset.kind === 'px', mo = D('monthly'), a = shift3(mo, 'sec'), c = shift3(mo, 'hyn'), v = new Map(px ? D('cycle').map((r) => [r.month, r.chg3]) : mo.map((r) => [r.month, a(r.month) !== null && c(r.month) !== null ? (a(r.month) + c(r.month)) / 2 : null]).filter((r) => r[1] !== null));
    const end = last([...v.keys()].sort()), y1 = Math.max(+last(mo.filter((r) => r.sec)).month.slice(0, 4), +last(D('cycle')).month.slice(0, 4)), y0 = document.documentElement.clientWidth < 700 ? y1 - 10 : 2010, cls = (x) => `${x < 0 ? 'd' : 'u'}${Math.abs(x) >= 30 ? 4 : Math.abs(x) >= 15 ? 3 : Math.abs(x) >= 5 ? 2 : 1}`, out = [E('span', 'm')];
    for (let m = 1; m <= 12; m++) out.push(E('span', 'm', m % 3 === 1 ? `${m}월` : ''));
    for (let y = y1; y >= y0; y--) { out.push(E('span', y === +end.slice(0, 4) ? 'now' : '', String(y))); for (let m = 1; m <= 12; m++) { const k = `${y}-${String(m).padStart(2, '0')}`, x = v.get(k), i = E('i', x === undefined ? 'x' : `${cls(x)}${k === end ? ' on' : ''}`); if (x !== undefined) hover(i, () => [ym(k), [['3개월 변화율', `${s(x)}%`]]]); out.push(i); } }
    box.replaceChildren(...out); box.setAttribute('role', 'img'); box.setAttribute('aria-label', `${px ? 'D램 수출가격' : '두 회사 평균 주가'}의 3개월 변화율을 달마다 색으로 표시한 그림. 가장 최근인 ${ym(end)}은 ${s(v.get(end))}%입니다.`);
  },
  peakchart(box) {
    const v = D('peak_path').filter((r) => r.co === pick.peak), cy = [...new Set(v.map((r) => r.cycle))], g = [C.c4, C.c3, C.g[3], C.g[2]];
    lines(box, {h: 300, near: true, label: '주가 고점을 100으로 놓은 이후 24개월의 주가', ticks: [40, 60, 80, 100, 120, 140, 160], x0: 0, x1: 24, xt: [[0, '고점'], [6, '6개월'], [12, '12개월'], [18, '18개월'], [24, '24개월']], ft: (x) => n(x, 0), series: cy.map((k, i) => ({name: k === '현재' ? '2026년(현재)' : `${v.find((r) => r.cycle === k).peak.slice(0, 4)}년`, end: k === '현재' ? '2026년(현재)' : `${v.find((r) => r.cycle === k).peak.slice(0, 4)}년`, nomark: k !== '현재', c: k === '현재' ? C.a : g[i], w: k === '현재' ? 4 : 2, pts: v.filter((r) => r.cycle === k && r.v <= 160).map((r) => ({x: r.t, v: r.v, t: `고점 ${r.t}개월 뒤`}))}))});
  },
  implied(box) {
    const v = D('exp_implied').filter((r) => r.month >= '2012-01'), k = (f, nm, c, w) => ({name: nm, c, w, pts: pts(v, f)});
    lines(box, {h: 320, label: '반도체 수출 증가율과 주가로 계산한 증가율', zero: true, fy: (x) => `${n(x, 0)}%`, fv: (x) => `${s(x, 0)}%`, series: [k('actual', '실제 수출', C.g[0], 2.6), k('implied', '주가로 계산', C.g[2], 2.2)], key: true});
  },
  model(box) {
    const r = compute(), qs = r.sec.qs.map((x) => x.quarter), slim = box.clientWidth < 560, ks = slim ? qs.slice(2, 8) : qs, g = (co, k) => r[co].qs.find((x) => x.quarter === k);
    cols(box, {h: 290, max: 74, label: '두 회사의 분기 영업이익 실적과 계산값', names: [`${A} 영업이익(조 원)`, `${B} 영업이익(조 원)`], lab: 'all', rows: ks.map((k) => ({x: qx(k), v: [g('sec', k).op, g('hyn', k).op], g: !g('sec', k).real, now: k === r.sec.next.quarter, t: `${Q(k)} ${g('sec', k).real ? '실적' : '계산값'}`, tip: COS.flatMap(([co, nm]) => [[`${nm} 매출`, `${n(g(co, k).rev)}조 원`], ['영업이익', `${n(g(co, k).op)}조 원`]])}))});
  },
  msens(box) {
    const r = compute(), o = setting(), v = compute({v27: o.v27 - 5}), f = compute({fx: o.fx - 50}), L = [['D램 평균 가격이 10% 낮으면', (co) => -r[co].dram27 * .1 / (1 + r[co].bonus / 100)], ['낸드 평균 가격이 10% 낮으면', (co) => -r[co].nand27 * .1 / (1 + r[co].bonus / 100)], ['D램 출하 증가율이 5%포인트 낮으면', (co) => v[co].y[2027].op - r[co].y[2027].op], ['환율이 50원 낮으면', (co) => f[co].y[2027].op - r[co].y[2027].op]];
    box.replaceChildren(table([['2027년 영업이익 변화(조 원)'], [A, 'r'], [B, 'r']], L.map(([t, g]) => [t, P(g('sec'), 0, ''), P(g('hyn'), 0, '')])));
  },
  rev(box) {
    const v = D('rev_series').filter((r) => r.target === pick.rev), k = pick.rev === '2028' ? [['sum', '두 회사 합산', C.a]] : [['sec', A, C.a], ['hyn', B, C.b]];
    lines(box, {h: 280, label: '영업이익 컨센서스의 변화', fv: (x) => n(x, 1), series: k.map(([f, nm, c]) => ({name: nm, c, dots: true, pts: v.filter((r) => num(r[f])).sort(by('date')).map((r) => ({x: mday(day(r.date)), v: r[f], t: `${md(r.date)} 기준(조 원)`}))}))});
  },
  nowcast(box) {
    box.replaceChildren(table([['단위: 조 원'], [B, 'r'], [`${A} 메모리`, 'r']], (() => { const [h, a] = ['hyn', 'sec'].map((k) => one('cust_est', (r) => r.co === k)), row = (t, f, c) => ({c, k: [t, f(h), f(a)]}); return [row([b('이번 분기 수출'), h.est_n ? sm(`${+h.est_month.slice(5)}월은 추정`) : ''], (r) => [n(r.x), sm('전 분기보다 ', P(r.exp_chg))]), row('수출로 계산한 매출', (r) => n(r.est), 'sum'), row('평균 오차 범위', (r) => `${n(r.lo, 0)}~${n(r.hi, 0)}`), row('컨센서스', (r) => (r.cons ? [n(r.cons), sm('차이 ', P(r.diff))] : '발표되지 않음')), row('직전 분기 매출', (r) => n(r.last))]; })()));
  },
  back(box) { cols(box, {h: 230, max: 46, label: 'SK하이닉스 매출의 컨센서스 대비 차이', names: ['수출로 계산한 값(%)', '실제 매출(%)'], c: [C.c4, C.b], lab: 'none', fy: (x) => `${s(x, 0)}%`, ft: (x) => (num(x) ? `${s(x)}%` : '–'), rows: D('cust_back').map((r) => ({x: qx(r.quarter), v: [r.est_gap, r.real_gap], g: r.real === null, now: r.real === null, t: Q(r.quarter)}))}); },
  flow(box) { const v = [...D('market')].filter((r) => num(r.frgn)).sort(by('month')).slice(-12); cols(box, {h: 230, sign: true, label: '외국인의 월별 코스피 순매수', fl: (x) => s(x, 0), fy: (x) => n(x, 0), ft: (x) => `${s(x)}조 원`, name: '순매수', rows: v.map((r, i) => ({x: `${+r.month.slice(5)}월`, v: [r.frgn], now: i === v.length - 1, t: ym(r.month)}))}); },
  us10(box) { lines(box, {h: 230, label: '미국 10년 국채 금리', fy: (x) => n(x, 1), fv: (x) => n(x, 2), ft: (x) => `${n(x, 2)}%`, series: [{name: '미국 10년', c: C.a, pts: pts([...D('market')].sort(by('month')), 'us10')}]}); },
  strip(box) {
    const f = frame(box, 232, '증권사의 2027년 영업이익 전망'), mx = 800, un1 = f.w < 460 ? '' : '조 원', X = (v) => (v / mx) * (f.w - 12) + 4, v = D('brokers').filter((r) => r.y2027), fc = D('cons_view');
    [0, 200, 400, 600, 800].forEach((t) => f.g.append(G('line', {class: t ? 'gl' : 'zl', x1: X(t), x2: X(t), y1: 0, y2: 206}), text(Math.min(X(t), f.w - 14), 224, n(t, 0), 'middle')));
    COS.forEach(([co, nm], i) => { const y = 58 + i * 102, c = fc.find((x) => x.co === co && x.period === '2027'); f.g.append(text(12, y - 34, nm, 'start', 'k'), G('line', {class: 'gl', x1: 4, x2: f.w, y1: y, y2: y}));
      v.filter((x) => x.co === co).forEach((x) => { const d = G('circle', {cx: X(x.y2027), cy: y, r: 6, style: `fill:${co === 'sec' ? C.a : C.b};fill-opacity:.42`}); hover(d, () => [x.house, [['2027년 영업이익', `${n(x.y2027)}조 원`]]]); f.g.append(d); });
      f.g.append(G('rect', {x: X(c.op) - 2, y: y - 14, width: 4, height: 28, rx: 2, style: `fill:var(--ink)`}), text(X(c.op), y + 30, `컨센서스 ${n(c.op, 0)}${un1}`, 'middle', 'k')); });
  },
  pbr(box) { const v = D('pbr_hist'); lines(box, {h: 270, label: '두 회사의 월별 PBR', zero: true, fy: (x) => n(x, 0), fv: (x) => `${n(x, 2)}배`, series: [{name: A, c: C.a, pts: pts(v, 'sec')}, {name: B, c: C.b, pts: pts(v, 'hyn')}]}); },
  pbrtable(box) { const now = ['sec', 'hyn'].map((k) => one('pbr_stat', (r) => r.co === k)), at = now.map((r) => (r.now <= r.q1 ? 'low' : r.now >= r.q3 ? 'high' : 'mid')), here = (k) => (at[0] === k && at[1] === k ? '지금 두 회사가 있는 구간' : at[0] === k ? `지금 ${A}가 있는 구간` : at[1] === k ? `지금 ${B}가 있는 구간` : ''); box.replaceChildren(table([['PBR 수준별 1년 뒤 주가(중앙값)'], [A, 'r'], [B, 'r']], D('pbr_return').map((r) => ({c: '', k: [[b(r.name), sm(`${r.key === 'low' ? `${n(r.sec_edge, 2)}배 이하, ${n(r.hyn_edge, 2)}배 이하` : r.key === 'high' ? `${n(r.sec_edge, 2)}배 이상, ${n(r.hyn_edge, 2)}배 이상` : '그 사이'}${here(r.key) ? `. ${here(r.key)}` : ''}`)], [P(r.sec_med, 0), sm(`오른 비율 ${n(r.sec_win, 0)}%`)], [P(r.hyn_med, 0), sm(`오른 비율 ${n(r.hyn_win, 0)}%`)]]}))), E('p', 'note', `2013~2025년의 매월 말 기준입니다. 12개월 구간이 서로 겹치고 2025~2026년의 급등이 들어 있습니다.`)); },
  scenario(box) { const v = D('scenario'); box.replaceChildren(table([['시나리오'], [un('2027년 영업이익', '조 원'), 'r'], [un('2028년 영업이익', '조 원'), 'r'], ['PER(배)', 'r'], ['PBR(배)', 'r'], ['ROE(%)', 'r']], COS.flatMap(([co, nm]) => [{c: 'grp', k: [coName(co), '', '', '', '', '']}, ...v.filter((r) => r.co === co).map((r) => [r.name, n(r.op27, 0), n(r.op28, 0), n(r.per), n(r.pbr, 2), n(r.roe, 0)])]), {tight: true, w: [16, 17, 17, 17, 17, 16]})); },
  spot(box) {
    const p = pts([...D('spot')].filter((r) => r.date >= '2025-09-01').sort(by('date')), 'ddr5', (r) => mday(day(r.date)), (r) => md(r.date)), c = pts([...D('contract')].filter((r) => r.month >= '2025-09').sort(by('month')), 'ddr5', (r) => mi(r.month) + .97, (r) => `${ym(r.month)} 계약가`);
    lines(box, {h: 300, label: 'DDR5 16Gb 현물가와 계약가', zero: true, fv: (x) => n(x, 2), ft: (x) => `${n(x, 2)}달러`, key: box.clientWidth >= 520, series: [{name: '현물가', c: C.g[0], dots: true, pts: p}, {name: '계약가', c: C.g[2], pts: c, w: 3}]});
  },
  mom(box) { const k = box.dataset.k, v = D('contract_chg').filter((r) => num(r[k])).slice(-15); cols(box, {h: 220, sign: true, label: '전월 대비 계약가 등락률', fl: (x) => s(x, 0), fy: (x) => n(x, 0), ft: (x) => `${s(x)}%`, name: '전월보다', rows: v.map((r, i) => ({x: `${+r.month.slice(5)}월`, v: [r[k]], now: i === v.length - 1, t: ym(r.month)}))}); },
  fc(box) { const k = box.dataset.k, done = D('earnings').filter((r) => r.kind === '실적').map((r) => r.quarter).sort().pop(), v = [...D('cforecast')].filter((r) => num(r[`${k}_lo`])).sort(by('quarter')); cols(box, {h: 220, sign: true, label: '분기 계약가 등락률과 전망', fy: (x) => n(x, 0), fl: (x) => s(x, 0), rows: v.map((r) => { const l = r[`${k}_lo`], h = r[`${k}_hi`], t = l === h ? (l === 0 ? '보합' : `${s(l, 0)}%`) : `${s(l, 0)}~${s(h, 0)}%`; return {x: qx(r.quarter), v: [(l + h) / 2 || .001], lab: l === h && !l ? '보합' : l < 0 ? `${s(l, 0)}~${n(h, 0)}` : `${n(l, 0)}~${n(h, 0)}`, g: r.quarter > M.step(done, 1), now: r.quarter === M.step(done, 1), t: Q(r.quarter), tip: [['전 분기보다', t]]}; })}); },
  phase(box) {
    const cy = D('cycle'), f = {'상승 가속': 'var(--u2)', '상승 둔화': 'var(--u1)', '하락 가속': 'var(--d2)', '하락 둔화': 'var(--d1)'}, bands = [], end = last(D('monthly')).month, m0 = pick.span === 'all' ? '2010-01' : M.shift(end, -60), sg = E('div', {class: 'seg', role: 'group', 'aria-label': '기간'}), g = E('div', ''); cy.forEach((r) => { const l = last(bands); if (l && l.p === r.phase) l.z = mi(r.month) + 1; else bands.push({p: r.phase, a: mi(r.month), z: mi(r.month) + 1, c: f[r.phase], o: .75}); });
    seg(sg, [['5y', '최근 5년'], ['all', '2010년부터']], 'span', () => again(box, 'phase')()); box.replaceChildren(sg, g); const v = D('monthly').filter((r) => r.sec && r.month >= m0);
    lines(g, {h: 300, log: true, label: 'D램 가격 국면과 두 회사 주가', x0: mi(m0), ticks: pick.span === 'all' ? [2e4, 5e4, 1e5, 2e5, 5e5, 1e6, 2e6] : [5e4, 1e5, 2e5, 5e5, 1e6, 2e6], fy: (x) => man(x), fv: (x) => man(x), ft: won, bands: bands.filter((q) => q.z > mi(m0)).map((q) => ({...q, a: Math.max(q.a, mi(m0))})), series: [{name: A, c: C.a, pts: pts(v, 'sec')}, {name: B, c: C.b, pts: pts(v, 'hyn')}]});
    g.prepend(legend(Object.entries(f)));
  },
  omdia(box) { const k = box.dataset.k, v = [...D('omdia')].sort(by('year')), y = +window.PAGE.stamp.year(asof()); cols(box, {h: 240, max: 76, label: k === 'asp' ? 'D램 평균 가격 전망' : 'D램 시장 매출 전망', lab: 'all', fy: (x) => n(x, k === 'asp' ? 1 : 0), fl: (x) => n(x, k === 'asp' ? 2 : 0), ft: (x) => (k === 'asp' ? `${n(x, 2)}달러` : `${n(x, 0)}억 달러`), name: k === 'asp' ? '1Gb당' : '매출', rows: v.map((r, i) => ({x: `${r.year}년`, v: [r[k]], g: r.year > y, t: `${r.year}년${r.year > y ? ' 전망' : ''}`, tip: [[k === 'asp' ? '1Gb당' : '매출', k === 'asp' ? `${n(r.asp, 2)}달러` : `${n(r.rev, 0)}억 달러`], ...(i ? [['전년보다', `${s((r[k] / v[i - 1][k] - 1) * 100)}%`]] : [])]}))}); },
  nanya(box) { const v = [...D('taiwan')].filter((r) => r.nanya).sort(by('month')).slice(-18); cols(box, {h: 240, label: '난야 월매출', fl: (x) => n(x, 0), ft: (x) => `${n(x, 0)}억 대만달러`, name: '매출', rows: v.map((r, i) => ({x: `${+r.month.slice(5)}월`, v: [r.nanya], now: i === v.length - 1, t: ym(r.month)}))}); },
  items(box) {
    const K = ['mcp', 'dram', 'module', 'nand', 'ssd'].map((k) => M.items.find((x) => x[0] === k)), c = C.g, v = D('cust').slice(box.clientWidth < 560 ? -18 : -36);
    cols(box, {h: 330, stack: true, max: 40, pad: .82, c, names: K.map((k) => k[1]), label: '품목별 월 수출액', lab: 'last', fl: (x) => n(x, 0), rows: v.map((r, i) => ({x: +r.month.slice(5) === 1 || !i ? `${r.month.slice(2, 4)}년 ${+r.month.slice(5)}월` : `${+r.month.slice(5)}월`, v: K.map(([k]) => r[k] / 100), now: i === v.length - 1, t: ym(r.month), tip: [...K.map(([k, t]) => [t, `${n(r[k] / 100)}억 달러`]), ['합계', `${n(r.usd)}억 달러`]]}))});
  },
  pv(box) { const v = D('exp_pv').slice(box.clientWidth < 560 ? -10 : -28); cols(box, {h: 300, stack: true, max: 34, c: [C.g[1], C.g[3]], names: ['가격', '물량'], label: '수출 증가의 가격과 물량 기여', sum: (r) => s(r.z, 0), fl: (x) => s(x, 0), fy: (x) => n(x, 0), lab: 'all', rows: v.map((r) => ({x: qx(r.quarter), v: [r.price, r.volume], z: r.total, g: r.part, now: r.part, t: Q(r.quarter), tip: [['가격', `${s(r.price)}%포인트`], ['물량', `${s(r.volume)}%포인트`], ['수출 증가율', `${s(r.total)}%`]]}))}); },
  site(box) { const v = D('cust').filter((r) => r.sk_usd); lines(box, {h: 270, zero: true, label: '사업장 지역별 메모리 수출', fv: (x) => n(x, 0), ft: (x) => `${n(x, 0)}억 달러`, series: [{name: '나머지(삼성전자 등)', c: C.a, pts: pts(v, 'rest_usd')}, {name: '이천·청주(SK하이닉스)', c: C.b, pts: pts(v, 'sk_usd')}]}); },
  tw(box) { const v = D('cust').filter((r) => r.tw); if (box.dataset.k === 'tw') cols(box, {h: 230, label: '대만으로 나간 HBM·복합칩 수출액', lab: 'last', fl: (x) => n(x, 0), ft: (x) => `${n(x)}억 달러`, name: '수출액', rows: v.slice(-18).map((r, i, a) => ({x: `${+r.month.slice(5)}월`, v: [r.tw / 100], now: i === a.length - 1, t: ym(r.month)}))}); else lines(box, {h: 230, zero: true, label: '대만으로 나간 HBM·복합칩 단가', fv: (x) => n(x, 0), ft: (x) => `${n(x, 0)}천 달러`, series: [{name: '단가', c: C.a, pts: pts(v.slice(-36), 'tw_price')}]}); },
  semi(box) { const v = D('export_est').slice(-18); cols(box, {h: innerWidth >= 1140 ? 352 : 260, label: '월별 반도체 수출액', fl: (x) => n(x, 0), ft: (x) => `${n(x, 0)}억 달러`, name: '수출액', rows: v.map((r) => ({x: `${+r.month.slice(5)}월`, v: [r.usd], g: r.est, now: r.est, t: ym(r.month), tip: [[r.est ? '추정치' : '수출액', `${n(r.usd, 0)}억 달러`], ['1년 전보다', `${s(r.yoy)}%`]]}))}); },
  ocf(box) { const v = [...D('capexocf')].sort(by('order')), mx = Math.max(...v.map((r) => r.ratio)); const e = bars(v.map((r) => ({name: r.name, w: (r.ratio / mx) * 100, c: r.id === 'total' ? C.g[0] : r.ratio > 100 ? C.g[1] : C.g[3], val: r.id === 'total' ? b(`${n(r.ratio, 0)}%`) : `${n(r.ratio, 0)}%`})), {bl: '112px', br: '52px'}); e.classList.add('ref'); e.style.setProperty('--at', 100 / mx); box.replaceChildren(e); },
  cds(box) { const v = D('credit').filter((r) => r.name === box.dataset.k).sort(by('date')); lines(box, {h: 220, zero: true, label: `${box.dataset.k} CDS 프리미엄`, fv: (x) => n(x, 0), ft: (x) => `${n(x, 0)}bp`, series: [{name: 'CDS', c: C.a, dots: true, pts: v.map((r) => ({x: mday(day(r.date)), v: r.bp, t: r.label || md(r.date)}))}]}); },
  dc(box) { const v = [...D('dcspend')].sort(by('month')); cols(box, {h: 230, label: '미국 데이터센터 건설지출', lab: 'last', fl: (x) => n(x, 0), ft: (x) => `${n(x, 0)}억 달러`, name: '연율', rows: v.map((r, i) => ({x: `${+r.month.slice(5)}월`, v: [r.saar * 10], now: i === v.length - 1, t: ym(r.month)}))}); },
  tsmc(box) { const v = [...D('taiwan')].filter((r) => num(r.tsmc_yoy)).sort(by('month')).slice(-13); cols(box, {h: 230, label: 'TSMC 월매출 증가율', lab: 'last', fl: (x) => n(x, 0), ft: (x) => `${s(x)}%`, name: '전년 대비', rows: v.map((r, i) => ({x: `${+r.month.slice(5)}월`, v: [r.tsmc_yoy], now: i === v.length - 1, t: ym(r.month)}))}); },
  bom(box) { const v = [...D('bom')].sort(by('order')); cols(box, {h: 230, max: 96, noax: true, c: [C.g[3], C.g[0]], names: ['1년 전(%)', `${per(v[0].q1)}(%)`], label: '제품 원가에서 메모리가 차지하는 비중', lab: 'all', fl: (x) => n(x, 0), ft: (x) => `${n(x, 0)}%`, rows: v.map((r) => ({x: r.short || r.item, v: [r.before, r.after], t: r.item}))}); box.append(E('p', 'note', '스마트폰, 노트북, TV는 메리츠증권, 저가형 스마트폰은 카운터포인트리서치의 추정치입니다.')); },
  inv(box) { const v = D('inventory').filter((r) => r.month >= '2015-01'); lines(box, {h: 280, zero: true, fill: 'var(--now)', label: '재고 증가율과 출하 증가율', fy: (x) => `${n(x, 0)}%`, fv: (x) => `${s(x, 0)}%`, ft: (x) => `${s(x)}%`, series: [{name: '재고', c: C.g[0], pts: pts(v, 'inv')}, {name: '출하', c: C.c3, dash: 1, pts: pts(v, 'ship')}]}); },
  equip(box) { lines(box, {h: 260, zero: true, label: '반도체 장비 수입 증가율', fy: (x) => `${n(x, 0)}%`, fv: (x) => `${s(x, 0)}%`, ref: [{v: 30, name: '기준 30%'}], series: [{name: '증가율', c: C.g[0], pts: pts(D('equipment').filter((r) => r.month >= '2012-01'), 'growth')}]}); },
  wafer(box) { box.replaceChildren(table([['연도'], ['범용 D램', 'r'], ['HBM', 'r']], D('hbm_wafer').map((r, k) => [b(`${r.year}년${k ? ' 전망' : ''}`), n(r.conv, 2), n(r.eq, 2)]), {cls: 'vt', w: [40, 30, 30]})); },
  hbmdemand(box) { const v = [...D('hbmdemand')].sort(by('order')); cols(box, {h: 230, max: 96, noax: true, ticks: [0, Math.max(...v.flatMap((r) => [r.y2026, r.y2027]))], c: [C.g[3], C.g[0]], names: ['2026년', '2027년 전망'], label: 'HBM 수요처별 비중', lab: 'all', fl: (x) => n(x, 0), ft: (x) => `${n(x, 0)}%`, rows: v.map((r) => ({x: r.name, v: [r.y2026, r.y2027]}))}); },
  hbmsup(box) { const f = D('sharefc').filter((r) => r.product === 'hbm' && r.sec).sort(by('period')), [x, z] = [f[f.length - 2] || f[0], last(f)]; cols(box, {h: 230, max: 96, noax: true, ticks: [0, Math.max(...['sec', 'hyn', 'mu'].flatMap((k) => [x[k], z[k]]))], c: [C.g[3], C.g[0]], names: [x.period, `${z.period} 전망`], label: 'HBM 출하량 점유율', lab: 'all', fl: (v) => n(v, 0), ft: (v) => `${n(v, 0)}%`, rows: [['hyn', B], ['sec', A], ['mu', '마이크론']].map(([k, t]) => ({x: t, v: [x[k], z[k]]}))}); },
  share3(box) {
    const p = box.dataset.k, v = D('share').filter((r) => r.product === p).sort(by('quarter')), L = [['sec', A, C.a], ['hyn', B, C.b], ...(p === 'nand' ? [['kiox', '키옥시아', C.c3, 1]] : [['mu', '마이크론', C.c3, 1]]), ...(p === 'dram' ? [['cxmt', 'CXMT', C.c3, '2 3']] : p === 'nand' ? [['ymtc', 'YMTC', C.c3, '2 3']] : [])];
    lines(box, {h: 300, names: true, ticks: [0, 20, 40, 60], x0: 0, x1: v.length - 1, xt: v.map((r, i) => [i, qx(r.quarter)]).filter(([i]) => box.clientWidth >= 420 || (v.length - 1 - i) % 2 === 0), fv: (x) => n(x, 0), ft: (x) => `${n(x, 0)}%`, label: `${{dram: 'D램', nand: '낸드', hbm: 'HBM'}[p]} 매출 점유율`, series: L.map(([k, nm, c, dash]) => ({name: nm, end: nm, c, dash, pts: v.map((r, i) => ({x: i, v: r[k], t: Q(r.quarter)})).filter((r) => num(r.v))}))});
  },
  sharetab(box) {
    const g = (p, k) => one('share_now', (r) => r.key === `${p}-${k}`), cell = (p, k) => { const r = g(p, k); return r ? [`${n(r.value, 0)}%`, sm(r.chg === null ? '' : r.chg === 0 ? '같음' : P(r.chg, 0, box.clientWidth < 560 ? '%p' : '%포인트'))] : '–'; };
    const qs = ['dram', 'nand', 'nandbit', 'hbm'].map((p) => one('share_now', (r) => r.product === p).quarter), same = qs.every((q) => q === qs[0]), hd = (t, i) => [same ? t : [t, sm(qx(qs[i]))], 'r'];
    box.replaceChildren(table([[same ? `${Q(qs[0])} 점유율` : '점유율'], hd('D램 매출', 0), hd('낸드 매출', 1), hd('낸드 출하량', 2), hd('HBM 매출', 3)], ['sec', 'hyn', 'mu', 'kiox', 'cxmt', 'ymtc'].map((k) => [b(MK[k]), ...['dram', 'nand', 'nandbit', 'hbm'].map((p) => cell(p, k))]), {tight: box.clientWidth < 560}));
  },
  caps(box) {
    const w = box.clientWidth < 560, cap = new Map(D('capacity').map((r) => [{SEC: 'sec', HYN: 'hyn', CXMT: 'cxmt'}[r.id], r])), L = D('caps').filter((r) => box.dataset.p.split(',').includes(r.product)).sort(by('order')), solo = box.dataset.p === 'HBM', num2 = (v) => `${n(v, v % 1 ? 1 : 0)}만 장`, short = (t) => (w ? t.replace('만 장', '만') : t);
    const row = (r) => { const c = r.product === 'D램' ? cap.get(r.co) : null, S = [...(c ? [[c.source, c.url]] : []), ...(r.src || [])].flatMap(([t, u], i) => [i ? ', ' : '', link(t, u)]), v = [c ? num2(c.end2026) : r.y2026, c ? num2(c.end2027) : r.y2027, r.y2028].map((x) => (x ? short(x) : '–')); return w ? [[b(r.maker), sm(S)], ...v] : [b(r.maker), ...v, S]; };
    box.replaceChildren(table([[w ? '월 웨이퍼(장)' : '월 생산능력'], ['2026년 말', 'r'], ['2027년 말', 'r'], ['2028년', 'r'], ...(w ? [] : [['출처', 'pl']])], box.dataset.p.split(',').flatMap((p) => [...(solo ? [] : [{c: 'grp', k: [p]}]), ...L.filter((r) => r.product === p).map(row)]), w ? {tight: true} : {w: [22, 16, 16, 18, 28]}), L.some((r) => r.note) ? E('p', 'note', L.filter((r) => r.note).map((r) => `${r.maker}${r.product === 'D램' ? '' : ` ${r.product}`}: ${r.note}`).join(' ')) : '');
  },
  move(box) {
    const x = +$('#mshare').value, p = +$('#mprice').value, m = window.PAGE.move(x, p); $('#v-mshare').textContent = `${x}%포인트`; $('#v-mprice').textContent = p ? `−${p}%` : '0%';
    const row = (t, f, c) => ({c, k: [t, f(m.sec), f(m.hyn)]}); box.replaceChildren(table([['2027년 영업이익(조 원)'], [A, 'r'], [B, 'r']], [row('기준 계산', (r) => n(r.base)), row('점유율 하락의 영향', (r) => (x ? P(r.share, 1, '') : '0')), row('가격 하락의 영향', (r) => (p ? P(r.price, 1, '') : '0')), row('바뀐 영업이익', (r) => [n(r.base + r.share + r.price), sm(P((r.share + r.price) / r.base * 100))], 'sum')]));
  },
  guide(box) {
    const K = [['서버용 D램 모듈 현물가', '거의 매주(보도)', '서버용 계약가의 방향', '트렌드포스를 인용한 보도'], ['PC용 D램과 낸드 웨이퍼 현물가', '수시(보도)', '유통 시장의 수급과 계약가의 방향', '트렌드포스를 인용한 보도'], ['용도별 분기 계약가 전망', '수시(보도)', '다음 분기의 판매 단가', '트렌드포스를 인용한 보도'], ['1~10일, 1~20일 수출', '매월 11일과 21일', '이번 분기 매출의 방향', '관세청'], ['품목별·시군별 수출', '매월 15일 무렵', '단가와 물량, 회사별 매출', '관세청 수출입무역통계'], ['고정거래가(계약가)', '매월 마지막 영업일', 'PC용과 구형 제품의 계약가', '트렌드포스를 인용한 보도'], ['난야·TSMC 월매출', '매월 5~10일', '범용 D램 계약가와 AI 반도체 출하', '각 사 공시'], ['수출물가·금액·물량지수', '매월 중순과 하순', '사이클의 국면, 가격과 물량의 기여', '한국은행'], ['재고와 출하', '매월 말', '재고가 쌓이는지 여부', '국가데이터처'], ['마이크론 실적', '3·6·9·12월 중하순', '다음 분기의 업황과 가격', '마이크론'], ['분기 시장 점유율', 'D램은 2·5·8·11월 초, 낸드와 HBM은 그다음 달', '업체별 판매 비중의 변화', '카운터포인트리서치를 인용한 보도'], ['공장 증설과 설비투자', '수시, 분기 실적 발표 때', '1~4년 뒤의 공급', '각 사 공시와 보도, 증권사 전망'], ['컨센서스와 증권사 전망', '수시', '시장의 실적 기대와 전망의 폭', '에프앤가이드와 증권사 자료를 인용한 보도'], ['빅테크 설비투자', '1·4·7·10월 하순', '서버용 D램과 HBM 수요', '각 사 공시, 블룸버그 컨센서스를 인용한 보도'], ['CDS와 미국 금리', '영업일마다, 매월', 'AI 투자 자금의 조달 비용', 'ICE와 LSEG를 인용한 보도, 한국은행'], ['코스피와 외국인 순매수', '영업일마다', '시장 전체의 영향', '한국은행'], ['장비 수입과 증설', '매월 중순과 수시', '1년 안팎 뒤의 공급', '한국은행, SEMI, 보도'], ['데이터센터 착공과 지출', '매월 초와 분기', '1~2년 뒤의 서버 수요', '미국 인구조사국, 클린뷰']];
    box.replaceChildren(...rows(box, [['지표'], ['발표 시점'], ['알 수 있는 것'], ['출처']], K.map((r) => [b(r[0]), ...r.slice(1)]), {sub: 1, min: 700}));
  },
};
// 안쪽 칸이 아직 화면에 없을 때 바깥 칸의 너비로 표와 목록을 고른다
const rowsAt = (box, ...a) => { const e = E('div', ''); Object.defineProperty(e, 'clientWidth', {value: box.clientWidth}); return rows(e, ...a); };

// ---------- 이익 계산: 가정은 fair.js의 한 벌을 함께 쓴다 ----------
const setting = () => now();
const compute = (change = {}) => {
  const o = {...setting(), ...change}, ship = D('shipments'), er = D('earnings');
  return Object.fromEntries(D('modelbase').map((c) => { const f = window.MMmodel(c, ship, full(o), o.fx), past = er.filter((r) => (r.kind === '실적' || r[`${c.id}_done`]) && r.quarter < f[0].quarter && r.quarter >= '2026Q1').sort(by('quarter')).map((r) => ({quarter: r.quarter, rev: r[`${c.id}_rev`], op: r[`${c.id}_op`], real: true})), qs = [...past, ...f], sum = (a, k) => a.reduce((t, r) => t + r[k], 0), year = (y) => { const v = qs.filter((r) => r.quarter.startsWith(y)); return {rev: sum(v, 'rev'), op: sum(v, 'op')}; }, y27 = f.filter((r) => r.quarter.startsWith('2027')), l0 = (f.filter((r) => r.quarter.startsWith('2026')).pop() || {level: 1}).level; return [c.id, {bonus: c.bonus, qs, next: f[0], y: {2026: year('2026'), 2027: year('2027'), 2028: year('2028')}, dram27: sum(y27, 'dram'), nand27: sum(y27, 'nand'), avg: (sum(y27, 'level') / y27.length / l0 - 1) * 100}]; }));
};
const need = (co) => { const c = one('cons_view', (x) => x.co === co && x.period === '2027'); let lo = -80, hi = 200; for (let t = 0; t < 26; t++) { const m = (lo + hi) / 2; if (compute({flat: m})[co].y[2027].op > c.op) hi = m; else lo = m; } return (lo + hi) / 2; };
// 메모리 3사의 점유율 합계가 x%포인트 낮아지고 D램 평균 가격이 p% 더 내릴 때 2027년 영업이익의 변화(기준 가정)
window.PAGE.move = (x = +$('#mshare').value, p = +$('#mprice').value) => {
  const g = (k) => one('share_now', (r) => r.key === `dram-${k}`).value, lost = x / (g('sec') + g('hyn') + g('mu')), o = {...one('modelcase', (r) => r.id === 'base'), fx: one('usdkrw').fx}, a = compute(o), z = compute({...o, v27: ((1 + o.v27 / 100) * (1 - lost) - 1) * 100});
  return {x, p, ...Object.fromEntries(COS.map(([co]) => [co, {base: a[co].y[2027].op, share: z[co].y[2027].op - a[co].y[2027].op, price: -(z[co].dram27 * p / 100) / (1 + a[co].bonus / 100)}]))};
};
const slider = (id, t, lo, hi, st, on, f) => { const o = E('output', {for: id, id: id.replace(/^m-/, 'o-').replace(/^(?!o-)/, 'v-')}), i = E('input', {type: 'range', id, min: lo, max: hi, step: st}); i.addEventListener('input', () => { o.textContent = f(+i.value); on(+i.value); }); return E('label', {class: 'sl', for: id}, E('span', '', t), o, i); };

// ---------- 수급 계산기 ----------
const SIM = {base: [22, 50, 2, 23, 33, 2], ubs: [24.5, 79, 2, 23, 33, 2], jpm: [22, 50, 2, 27, 23, 2]}, sv = [...SIM.base], SN = ['D램 공급 증가율', '서버·AI 수요 증가율', '그 외 수요 증가율(PC, 스마트폰 등)'], LIM = [[5, 40, .5], [0, 100, 1], [-20, 20, 1]];
const solveOf = (v) => { const i = v.map((x) => x / 100), f0 = .985, w0 = .482, year = (f, w, a, c, d) => { const dem = w * c + (1 - w) * d; return {dem, fill: (f * (1 + a)) / (1 + dem), w: (w * (1 + c)) / (1 + dem), even: (f * (1 + a) - 1 - (1 - w) * d) / w}; }, a = year(f0, w0, i[0], i[1], i[2]); return {f0, a, b: year(a.fill, a.w, i[3], i[4], i[5])}; }, solve = window.PAGE.solve = () => solveOf(sv);
const simDraw = () => { ['sim', 'livesim'].forEach(draw); say('sim'); }, simFill = () => { sv.splice(0, 6, ...SIM[pick.sim]); sv.forEach((v, i) => { $(`#s${i}`).value = v; $(`#v-s${i}`).textContent = `${s(v, v % 1 ? 1 : 0)}%`; range($(`#s${i}`)); }); };
[['#sim27', 0, '2027년'], ['#sim28', 3, '2028년']].forEach(([q, o, t]) => $(q).replaceChildren(E('h3', '', t), ...SN.map((nm, j) => slider(`s${o + j}`, nm, ...LIM[j], (v) => { sv[o + j] = v; pick.sim = ''; $$('#simp button').forEach((x) => x.setAttribute('aria-pressed', 'false')); simDraw(); }, (v) => `${s(v, v % 1 ? 1 : 0)}%`))));

// ---------- 접어 둔 자료의 한 줄 답 ----------
const ANS = {
  'hbm-econ': () => { const r = one('hbm_chg'); return `범용 D램 가격이 ${n(-r.fall, 0)}% 내려야 같은 웨이퍼의 매출이 같아집니다`; },
  'export-tab': () => { const v = D('cust_items').filter((r) => !r.group && num(r.pq)).sort((x, y) => y.pq - x.pq)[0]; return v ? `단가가 전 분기보다 가장 많이 오른 품목은 ${v.name}입니다` : '단가와 물량을 전 분기와 비교했습니다'; },
  'price-read': () => '현물가와 실적의 관계, 장기계약의 상한과 하한, 용량 단위를 설명합니다',
  'cycle-rules': () => '신호마다 지금 값과 켜지는 기준을 모았습니다',
  'payout-grid': () => '환원 비율 네 가지와 요구수익률 네 가지를 모두 비교합니다',
  'stock-tab': () => '주당순이익과 시나리오별 PER, 2013년 이후의 월별 PBR을 모았습니다',
  'earn-year': () => '매출과 순이익, PER, ROE까지 한 표에 모았습니다',
  'earn-now': () => { const e = one('cust_est', (r) => r.co === 'hyn'); if (!e) return '이번 분기 전망이 나오면 계산합니다'; return `${B} 매출은 ${n(e.est)}조 원으로 계산되어 컨센서스보다 ${n(Math.abs(e.diff))}% ${e.diff < 0 ? '적습니다' : '많습니다'}`; },
  'earn-brokers': () => { const r = one('broker_stat', (x) => x.key === 'sec-2027'); return `${A}의 2027년 영업이익 전망은 기관에 따라 ${n(r.lo, 0)}조~${n(r.hi, 0)}조 원입니다`; },
  'earn-peers': () => { const m = D('peers').filter((r) => num(r.opm)).map((r) => r.opm); return `메모리 업체의 영업이익률은 ${n(Math.min(...m), 0)}~${n(Math.max(...m), 0)}%입니다`; },
  'earn-lta': () => '몇 년 동안의 물량과 가격 범위를 미리 정한 계약입니다',
  'earn-track': () => { const v = D('track_view'), w = v.filter((r) => !r.actual).sort(by('due')), d = v.length - w.length; return w.length ? `${d ? `${d}개를 채점했고, ` : ''}발표 전에 적어 둔 숫자 ${w.length}개를 ${md(w[0].due)} 무렵부터 채점합니다` : `적어 둔 숫자 ${v.length}개를 모두 채점했습니다`; },
  'stock-mkt': () => { const k = one('mkt'); return `두 회사를 뺀 코스피 시가총액${k.ex < 0 ? '도' : '은'} ${+k.base.slice(5)}월 말보다 ${n(Math.abs(k.ex), 0)}% ${k.ex < 0 ? '줄었습니다' : '늘었습니다'}`; },
  'stock-flow': () => { const y = D('flow2').find((r) => r.sec); return y ? `${y.asof.slice(0, 4)}년 외국인 순매도는 ${A} ${y.sec}, ${B} ${y.hyn}입니다` : '외국인의 매매 금액과 자사주 매입 현황입니다'; },
  'stock-rel': () => { const f = one('flows', (x) => x.id === 'hyn'); return `${B} ADR은 국내 주가보다 ${n(Math.abs(f.adr), 0)}% ${f.adr < 0 ? '낮게' : '높게'} 거래됩니다`; },
  'payout-now': () => { const f = (co) => { const r = one('return_view', (x) => x.co === co); return r.left_lo === r.left_hi ? `약 ${n(r.left_lo)}조 원` : `${n(r.left_lo, 0)}~${n(r.left_hi, 0)}조 원`; }; return `${one('return_view').year}년 몫으로 ${A} ${f('sec')}, ${B} ${josa(f('hyn'), '이', '가')} 남아 있습니다`; },
  'payout-cash': () => { const g = (k) => one('returns', (r) => r.id === k).cx, [a, c] = [g('sec'), g('hyn')], z = a.length - 1; return `번 현금에서 설비투자에 쓴 비율이 ${A}는 ${n(a[0][1], 0)}%에서 ${n(a[z][1], 0)}%로, ${B}는 ${n(c[0][1], 0)}%에서 ${n(c[z][1], 0)}%로 낮아졌습니다`; },
  'payout-buy': () => { const f = (k) => { const r = plans(k)[0]; return n((sum(r.own) / 2 / r.cap) * 100, 0); }; return `환원의 절반으로 자사주를 지금 주가에 사서 없애면 2년 동안 주식이 ${A} ${f('sec')}%, ${B} ${f('hyn')}% 줄어듭니다`; },
  'payout-rule': () => '소각 의무와 지분 한도, 세금과 회계 기준이 환원의 방식과 금액에 영향을 줍니다',
  'payout-peer': () => { const v = D('paypeer').filter((r) => /100%/.test(r.policy)).map((r) => r.name); return v.length ? `${v.map((x, i) => (i < v.length - 1 ? josa(x, '과', '와') : josa(x, '은', '는'))).join(' ')} 투자하고 남은 초과 현금을 모두 돌려주겠다고 밝혔습니다` : '메모리 회사마다 환원하는 기준이 다릅니다'; },
  'stock-after': () => { const [a, c] = ['sec', 'hyn'].map((k) => window.MMval.now(k)); return `과거 평균 요구수익률로는 ${a.from}년부터 해마다 ${A} ${n(a.ni, 0)}조 원, ${B} ${n(c.ni, 0)}조 원의 순이익이 필요합니다`; },
  'stock-agency': () => { const v = D('agency_view'), r = v[v.length - 1]; return `${one('agency').source}의 ${r.name} 시나리오에서 ${r.co === 'sec' ? A : B}의 ${r.now}년 영업이익은 ${n(r.op_now)}조 원입니다`; },
  'cycle-past': () => { const a = one('peak_now', (r) => r.co === 'sec'), c = one('peak_now', (r) => r.co === 'hyn'); return `월말 종가로 비교한 주가 하락률은 ${A} ${n(-a.now, 0)}%, ${B} ${n(-c.now, 0)}%이고, 2010년 이후 가장 컸을 때는 ${n(-a.past, 0)}%와 ${n(-c.past, 0)}%였습니다`; },
  'cycle-map': () => '2018년, 2021년, 2024년에도 주가가 D램 가격보다 먼저 내렸습니다',
  'cycle-lead': () => { const r = one('lead', (x) => x.key === 'val_yoy'); return r.lag > 0 ? `주가가 반도체 수출 증가율보다 ${r.lag}개월 먼저 움직였습니다` : `반도체 수출 증가율이 주가보다 ${-r.lag}개월 먼저 움직였습니다`; },
  'cycle-implied': () => { const e = one('exp_gap'); return `과거 관계에 지금 주가를 넣으면 ${ym(e.month)} 수출은 1년 전보다 ${n(Math.abs(e.implied), 0)}% ${e.implied < 0 ? '줄어드는' : '늘어나는'} 셈입니다`; },
  'price-ladder': () => '현물가와 계약가, 수출 단가의 변화를 한 표에 모았습니다',
  'price-fc': () => '제품 일곱 가지의 분기별 전망을 그 전에 나온 값과 비교합니다',
  'price-peak': () => '지난 세 번 모두 낸드가 D램보다 먼저 또는 같은 달에 고점을 지났습니다',
  'price-long': () => { const v = [...D('omdia')].sort(by('year')), t = v.reduce((a, r) => (r.asp > a.asp ? r : a)); return `${josa(v[0].source, '은', '는')} ${t.year}년에 가장 높고 ${last(v).year}년까지 ${n((1 - last(v).asp / t.asp) * 100, 0)}% 내린다고 봅니다`; },
  'price-nanya': () => { const r = one('taiwan_now'); return `범용 D램 전문 업체의 ${+r.month.slice(5)}월 매출은 전월보다 ${n(Math.abs(r.mom))}% ${r.mom < 0 ? '줄었습니다' : '늘었습니다'}`; },
  'export-site': () => { const r = one('cust_now'); return `${B}가 있는 이천·청주의 비중은 ${n(r.share, 0)}%입니다`; },
  'export-cty': () => { const r = one('cust_china'); return `D램 칩의 ${n(r.dram, 0)}%, 낸드 칩의 ${n(r.nand, 0)}%가 중국으로 갔습니다`; },
  'demand-plan': () => `빅테크 ${D('bigcapex').length}곳이 실적 발표에서 밝힌 ${last(D('plan_now')).year - 1}년과 ${last(D('plan_now')).year}년 계획입니다`,
  'demand-fund': () => { const r = one('cds_now', (x) => x.name === '오라클'); return `오라클의 부도 위험을 보장받는 비용(CDS)은 ${ym(r.first_date.slice(0, 7))}의 ${n(r.times)}배입니다`; },
  'demand-dc': () => { const r = one('dc_now'); return `${Q(r.quarter)} 신규 착공은 직전 분기보다 ${n(Math.abs(r.chg), 0)}% ${r.chg < 0 ? '줄었습니다' : '늘었습니다'}`; },
  'demand-set': () => { const f = (k) => one('bom', (r) => r.id === k).after; return `메모리가 스마트폰 원가의 ${n(f('01'), 0)}%, 노트북 원가의 ${n(f('02'), 0)}%를 차지합니다`; },
  'supply-sim': () => { const r = solveOf(SIM.base), x = r.a.fill, z = r.b.fill, p = (f) => `${n(Math.abs(1 - f) * 100)}%`; return `기본값으로 계산하면 D램은 2027년에 ${p(x)}${(x < 1) === (z < 1) ? '' : ` ${x < 1 ? '부족하고' : '남고'}`}, 2028년에 ${p(z)} ${z < 1 ? '부족합니다' : '남습니다'}`; },
  'supply-house': () => { const v = [...D('houses')].sort((x, y) => (x.asof < y.asof ? 1 : -1)); return `기관과 메모리 회사 ${v.length}곳의 전망입니다. 가장 최근은 ${v[0].house}(${md(v[0].asof)})입니다`; },
  'supply-invlist': () => { const v = D('supply').filter((r) => r.kind === '재고'), c = v.filter((r) => r.effect === '과잉').length; return `재고 ${v.length}가지 가운데 ${c}가지가 공급 부담을 키우고 있습니다`; },
  'hbm-cap': () => { const r = one('wafer'); return `메모리 3사 웨이퍼에서 HBM의 비중은 2027년 말 ${n(r.share27, 0)}%로 높아질 전망입니다`; },
  'hbm-tw': () => { const r = one('cust_now'); return `${+r.month.slice(5)}월 수출액은 ${n(r.tw_usd)}억 달러로 1년 전보다 ${n(Math.abs(r.tw_yoy), 0)}% ${r.tw_yoy < 0 ? '줄었습니다' : '늘었습니다'}`; },
  'hbm-co': () => '2027년 물량이 얼마나 팔렸고 이익에서 얼마를 차지하는지 봅니다',
  'share-tab': () => '낸드의 출하량 점유율까지 한 표에 모았습니다',
  'share-process': () => '회사가 공개하지 않아 언론에 보도된 값입니다',
  'share-move': () => { const u = window.PAGE.move(1, 0); return `세 회사의 D램 점유율 합계가 1%포인트 낮아지면 두 회사의 이익은 약 ${n(Math.abs(u.sec.share + u.hyn.share), 0)}조 원 줄어듭니다`; },
  'share-watch': () => { const v = D('sharewatch'), c = (k) => v.filter((r) => r.effect === k).length; return `변수 ${v.length}가지 가운데 두 회사에 유리한 것은 ${c('유리')}가지, 불리한 것은 ${c('불리')}가지입니다`; },
  'fab-now': () => { const f = (k) => one('capacity', (r) => r.id === k); return `2026년 말 D램은 ${A} 월 ${n(f('SEC').end2026, f('SEC').end2026 % 1 ? 1 : 0)}만 장, ${B} ${n(f('HYN').end2026, f('HYN').end2026 % 1 ? 1 : 0)}만 장입니다`; },
  'fab-invest': () => { const c = D('fab_cost').filter((r) => /^D램/.test(r.product)).map((r) => r.cost); return `D램 공장은 월 1만 장을 만드는 데 ${n(Math.min(...c))}조~${n(Math.max(...c))}조 원이 듭니다`; },
  'fab-equip': () => { const r = one('equipment_now'); return `12개월 수입액은 1년 전보다 ${n(Math.abs(r.growth))}% ${r.growth < 0 ? '줄었습니다' : '늘었습니다'}`; },
  'method-guide': () => '지표가 언제 나오고 무엇을 알려 주는지 정리했습니다',
  'method-how': () => '실적과 신호, 주가에 담긴 이익을 구한 방법입니다',
  'method-limit': () => '언론에 보도된 자료만 써서 빠진 값이 있습니다',
};
// ---------- 주가 계산: 메모리 가격 가정 한 벌에서 이익과 주가를 함께 구한다 ----------
// 가정은 모든 화면이 함께 쓴다. 고른 묶음과 다른 값만 적어 두므로, 자료가 갱신되면 손대지 않은 가정은 새 값을 따라간다
const CRASH = {id: 'crash', name: '급락', d4: 9, d1: -17, d2: -17, d3: -1, n4: 7, n1: -17, n2: -12, v27: 25, v28: 22, w27: 18, w28: 15};
const PRE = [['crash', '급락'], ['bear', '비관'], ['base', '기준'], ['bull', '낙관'], ['cons', '증권사']], PROFIT = ['d4', 'n4', 'd1', 'd2', 'd3', 'n1', 'n2', 'v27', 'v28', 'fx'], Q0 = '2026Q3';
const S = {from: 'base', set: {}};
// 메모리 가격 수준: 관세청 통계로 구한 D램 수출 단가(칩, 모듈, HBM이 든 복합부품의 금액 합계 ÷ 중량 합계)이고, 2026년 3분기를 100으로 둔다.
// 두 회사가 발표한 평균 판매가격과의 차이가 한국은행 수출물가보다 작다(10개 분기 평균 6.5포인트와 9.5포인트)
const DR = ['dram', 'module', 'mcp'], unitq = (q, ks) => { const v = D('cust').filter((r) => M.quarter(r.month) === q && ks.every((k) => r[k] && r[`${k}_w`])), t = (f) => v.reduce((a, r) => a + ks.reduce((z, k) => z + r[`${k}${f}`], 0), 0); return v.length ? {px: t('') / t('_w'), m: v.map((r) => +r.month.slice(5))} : null; };
let pxs = null; const pxq = (q) => { pxs ??= new Map(); if (!pxs.has(q)) { const r = unitq(q, DR); pxs.set(q, r ? r.px : null); } return pxs.get(q); }, bokq = (q) => { const v = D('monthly').filter((r) => r.dram_px && M.quarter(r.month) === q); return v.reduce((t, r) => t + r.dram_px, 0) / v.length; };
const level = (...q) => (100 * q.reduce((t, x) => t + pxq(x), 0)) / q.length / pxq(Q0), year4 = (y) => [1, 2, 3, 4].map((i) => `${y}Q${i}`);
let kept = null; const rungs = () => (kept ??= [['2024년 평균', year4(2024)], ['2025년 평균', year4(2025)], ['2025년 4분기', ['2025Q4']], ['2026년 1분기', ['2026Q1']]].map(([t, q]) => [t, Math.round(level(...q))])), START = 2;
const marks = () => [...rungs(), ['2026년 2분기', level('2026Q2')], ['2026년 3분기', 100]], near = (l) => { const v = marks(); return l < v[0][1] * .8 ? `${v[0][0]}보다 낮은` : l > 118 ? '2026년 3분기보다 높은' : v.reduce((a, x) => (Math.abs(x[1] - l) < Math.abs(a[1] - l) ? x : a))[0]; };
// 수준을 문장으로 적는다. 가장 가까운 때와 15%보다 많이 다르면 비슷하다고 하지 않는다
const like = (l) => { const t = near(l), v = marks().find((x) => x[0] === t), k = v ? l / v[1] : 1; return !v ? `${t} 수준` : k > 1.15 ? `${t}보다 높은 수준` : k < .85 ? `${t}보다 낮은 수준` : `${t}${/[기반]$/.test(t) ? '와' : '과'} 비슷한 수준`; };
// 지금 쓰는 가정 전체. cons는 2028년까지 증권사 전망을 그대로 쓰는지를 뜻한다
const now = () => { const c = S.from === 'crash' ? CRASH : one('modelcase', (r) => r.id === S.from) || one('modelcase', (r) => r.id === 'base'); return {...c, fx: one('usdkrw').fx, L: rungs()[START][1], cash: 0, rate: 0, pay: null, buy: null, ...S.set, cons: S.from === 'cons' && !PROFIT.some((k) => k in S.set)}; };
const mine = () => PROFIT.some((k) => k in S.set);
// 다른 묶음을 눌러도 직접 바꾼 이익 가정은 따로 남겨 둔다
let stash = null; const part = (from, set) => ({from, set: Object.fromEntries(Object.entries(set).filter(([k]) => PROFIT.includes(k)))});
// calc.js는 증가율 0을 '값 없음'으로 읽으므로 0에 아주 가까운 값으로 바꿔 넘긴다
const full = (o) => ({...o, v27: o.v27 || 1e-9, v28: o.v28 || 1e-9});
// 쌓인 현금을 돌려받는 때: 값, 이름, 뜻
const CASH = [[0, '돌려받지 않음', '회사가 계속 갖고 있고, 이자만 이익에 더해집니다.'], [10, '10년에 나누어 받음', '2029년부터 해마다 10분의 1씩 돌려받습니다.'], [100, '한 번에 모두 받음', '2028년 말에 전부 돌려받습니다.']], cashName = (v) => CASH.find(([k]) => k === v)[1];
// 쌓인 순현금 1원의 2028년 말 값어치: 이자만 나올 때, 10년에 나누어 돌려줄 때, 2028년 말에 모두 돌려줄 때
const worth = (how, k, keep) => { if (!how) return keep / k; if (how === 100) return 1; const r = (1 + keep / 100) / (1 + k / 100); return (r * (1 - r ** 10)) / (1 - r) / 10; };
// 한 회사의 이익과 주가. calc.js의 MMmodel과 MMval을 그대로 부르고, 2029년부터의 이익은 2028년의 물량과 비용에 가격 수준만 바꿔 구한다
const fair = (co, o = now()) => {
  const V0 = window.MMval, x = V0.all(co), b = x.b, base = one('modelbase', (r) => r.id === co), f = window.MMmodel(base, D('shipments'), full(o), o.fx), ratio = b.ni_ratio / 100, rate = V0.usual(b) + o.rate, keep = V0.keep(x.rates), k = 1 + base.bonus / 100;
  const past = D('earnings').filter((r) => (r.kind === '실적' || r[`${co}_done`]) && r.quarter < f[0].quarter && r.quarter >= '2026Q1'), left = (y) => f.filter((r) => r.quarter.startsWith(y)).reduce((t, r) => t + r.op, 0), ys = ['2026', '2027', '2028'];
  const op = Object.fromEntries(ys.map((y) => [y, o.cons ? (one('cons', (r) => r.co === co && r.period === y) || {op: null}).op : past.filter((r) => r.quarter.startsWith(y)).reduce((t, r) => t + r[`${co}_op`], 0) + left(y)]));
  // 이미 발표한 순이익에 남은 분기의 영업이익만 순이익으로 바꿔 더한다
  const plan = Object.fromEntries(ys.map((y) => [y, Math.max(0, y === String(b.year) ? b.ni_ytd + left(y) * ratio : op[y] * ratio)])), q = {pay: o.pay ?? x.r.ratio, ...(o.cons ? {} : {plan})}, path = V0.path(x, q), z = last(path);
  const late = (L, vol = 1) => { const at = ((L / 100) * pxq(Q0)) / (pxq(base.quarter) || pxq(Q0)), side = co === 'sec' ? Math.min(5, Math.max(.3, 6.58 - (.022 * bokq(Q0) * (L / 100) * o.fx) / 1420.9)) : base.rest_op; let nl = 1, t = 0; for (const r of f) { const y = r.quarter.slice(0, 4); nl *= 1 + (y === '2026' ? o.n4 : y === '2027' ? o.n1 : o.n2) / 100; if (y !== '2028') continue; const cost = r.dram + r.nand + base.other - (r.op - base.rest_op) * k, m = ((r.dram / r.level) * at + (r.nand / nl) * at + base.other) * vol - cost * (1 - .6 * (1 - vol)); t += (m > 0 ? m / k : m) + side; } return t * .78; };
  // 손실이 영원히 이어진다고 볼 수는 없으므로 0에서 멈춘다. 화면에는 손실이 나는 수준이라고 적는다
  const tail = (L) => Math.max(0, late(L)), price = (L, how = o.cash) => V0.hold(x, {...q, rate, buy: o.buy ?? x.r.buy ?? 50, biz: tail(L) + (z.cash * (worth(how, rate, keep) * rate - keep)) / 100}).value;
  let lo = 2, hi = 300; for (let i = 0; i < 18; i++) { const m = (lo + hi) / 2; if (price(m) > x.q.price) hi = m; else lo = m; }
  const value = price(o.L), disc = (1 + rate / 100) ** -z.t * (1e4 / b.shares), n1 = tail(o.L), rest = (n1 / (rate / 100)) * disc, cash = z.cash * worth(o.cash, rate, keep) * disc;
  return {co, op, value, price, now: x.q.price, gap: (value / x.q.price - 1) * 100, inside: hi, bare: price(2) >= x.q.price, loss: late(o.L) < 0, later: n1, late, at: (t) => (1 + rate / 100) ** -(z.t + t) * (1e4 / b.shares), cash: z.cash, rate, next: f[0], parts: [value - rest - cash, cash, rest], pay: q.pay, buy: o.buy ?? x.r.buy ?? 50, eps: ((o.cons ? op['2027'] * ratio : plan['2027']) * 1e4) / b.shares};
};
// 한계를 설명하는 두 수: 가격이 분기마다 17%씩 나누어 내릴 때, 판매량이 20% 적을 때(비용은 물량의 60%만 따라 줄어든다)
const later2 = () => { const o = {...one('modelcase', (r) => r.id === 'base'), fx: one('usdkrw').fx, L: rungs()[START][1], cash: 0, rate: 0, pay: null, buy: null}, L = ['sec', 'hyn'].map((c) => fair(c, o)), f = (v) => { const [a, z] = v.map(Math.round).sort((x, y) => x - y); return a === z ? `약 ${a}` : `${a}~${z}`; };
  return {slow: f(L.map((x) => { let p = last(road(o))[1], t = 0; for (let i = .5; (p *= .83) > o.L; i++) t += ((x.late(p) - x.later) / 4) * x.at(i / 4); return (t / x.value) * 100; })), less: f(L.map((x) => ((x.later - x.late(o.L, .8)) / (x.rate / 100)) * x.at(0) / x.value * 100))}; };
const both = (o = now()) => ({sec: fair('sec', o), hyn: fair('hyn', o)});
// 가정이 만드는 가격의 길(2026년 3분기 = 100). 실적이 나온 분기까지는 실제 값에서 시작한다
const lastQ = () => one('modelbase').quarter, road = (o) => { const from = lastQ(); let v = level(from); const out = [[from, v]]; for (let i = 1, q = from; q < '2028Q4'; i++) { q = M.step(from, i); const y = q.slice(0, 4); v *= 1 + (y === '2026' ? o.d4 : y === '2027' ? (+q[5] < 3 ? o.d1 : o.d2) : o.d3) / 100; out.push([q, v]); } return out; };
const avgOf = (o, y) => { const m = new Map(road(o)); return year4(y).reduce((t, q) => t + (m.get(q) ?? level(q)), 0) / 4; };
// 옴디아가 본 연평균 가격의 변화율
// 옴디아가 본 업계 출하량의 증가율
const omdiaBit = (y) => { const f = (k) => (one('omdia', (r) => +r.year === k) || {}).bit, a = f(y - 1), z = f(y); return a && z ? (z / a - 1) * 100 : null; }, bitSay = (y) => { const w = omdiaBit(y); return w === null ? '' : `옴디아는 업계 출하량이 ${n(w, 0)}% 늘어난다고 봅니다.`; };
const omdia = (y) => { const f = (k) => (one('omdia', (r) => +r.year === k) || {}).asp, a = f(y - 1), z = f(y); return a && z ? (z / a - 1) * 100 : null; };
window.PAGE.fair = {S, now, fair, both, road, avgOf, omdia, rungs, near, level, CRASH};

// ---------- 가정마다 붙이는 근거: 값은 모두 자료에서 읽는다. 막대와 재는 대상이 같으면 실선, 다르면 점선이다 ----------
const uf = (i, q) => one('usefc', (r) => r.item === i && r.quarter === q), sp = (lo, hi) => (lo < 0 && hi > 0 ? `${s(lo, lo % 1 ? 1 : 0)}~${s(hi, hi % 1 ? 1 : 0)}%` : lo === hi ? `${n(lo, lo % 1 ? 1 : 0)}%` : `${n(lo, lo % 1 ? 1 : 0)}~${n(hi, hi % 1 ? 1 : 0)}%`), of2 = (k) => D('houses').map((h) => h[k]).filter(num), span3 = (k) => { const v = of2(k); return v.length ? sp(Math.round(Math.min(...v)), Math.round(Math.max(...v))) : ''; };
const customs = (q, ks) => { const a = unitq(q, ks), z = unitq(M.step(q, -1), ks); return a && z ? {chg: (a.px / z.px - 1) * 100, when: a.m.length === 3 ? `${q[5]}분기` : a.m.length === 1 ? `${a.m[0]}월` : `${a.m[0]}~${last(a.m)}월`} : null; };
const hi2 = (v) => `${n(Math.abs(v), 0)}% ${v < 0 ? '낮습니다' : '높습니다'}`, up2 = (v) => `${n(Math.abs(v), 0)}% ${v < 0 ? '내린다고' : '오른다고'}`, up3 = (v) => `${n(Math.abs(v), 0)}% ${v < 0 ? '내립니다' : '오릅니다'}`, none = '확인한 전망이 없습니다.';
const pc = (v) => `${s(v, v % 1 ? 1 : 0) || '0'}%`, yearly2 = (o, y) => { const w = omdia(y), m = avgOf(o, y) / avgOf(o, y - 1) * 100 - 100; return w === null ? '' : `옴디아는 ${y}년 평균 가격이 ${y - 1}년보다 ${up2(w)} 봅니다. 지금 가정으로는 ${up3(m)}.`; };
const laterSay = (r) => { const L = [[r.sec, A], [r.hyn, B]], up = L.filter(([q]) => !q.loss), dn = L.filter(([q]) => q.loss); return [up.length && `이 수준이면 2029년부터 해마다 순이익이 ${up.map(([q, t]) => `${t} ${n(q.later, 0)}조 원`).join(', ')}입니다(현금 이자 제외).`, dn.length && `${up.length ? '' : '이 수준이면 '}${dn.length > 1 ? '두 회사 모두' : `${dn[0][1]}는`} 해마다 손실이 나므로, 2029년 이후의 이익을 0으로 두었습니다.`].filter(Boolean).join(' '); };
const hbmup = () => { const r = D('hbmfacts').find((x) => x.item === '평균 가격'), m = r && /(\d{4})년 전망이며 (\d+)% 상승/.exec(r.note); return m ? [`HBM 평균 가격은 ${m[1]}년에 ${m[2]}% 오른다는 `, link('전망', r.url), '이 있습니다.'] : ''; };
// 한국은행 D램 수출물가가 지난 두 번의 하락기에 고점에서 얼마나 내렸는지
let fell = null; const falls = () => (fell ??= [['2018-01', '2020-12'], ['2021-01', '2023-12']].map(([a, z]) => { const v = D('monthly').filter((r) => r.dram_px && r.month >= a && r.month <= z), t = v.reduce((x, r) => (r.dram_px > x.dram_px ? r : x)); return (1 - Math.min(...v.filter((r) => r.month > t.month).map((r) => r.dram_px)) / t.dram_px) * 100; }).sort((x, y) => x - y));
const topOf = (o) => Math.max(...road(o).map((x) => x[1])), fallTo = (o) => Math.round(topOf(o) * (1 - (falls()[0] + falls()[1]) / 200));
const many = (t, k, v) => `${t} 분기에 ${pc(Math.round(((1 + v / 100) ** k - 1) * 100))}`;
// 이름, 최소, 최대, 간격, 값의 모양, 근거, 연결할 화면
const LEV = {
  d4: {t: '2026년 4분기 D램 가격', lo: -15, hi: 30, f: pc, go: 'export', ev: () => { const a = customs('2026Q4', DR), z = uf('dram', '2026Q4'); return {at: a && a.chg, part: z && [z.lo, z.hi], x: [a && `HBM을 포함한 관세청 수출 단가는 ${a.when}에 3분기보다 ${hi2(a.chg)}.`, z && `HBM을 뺀 계약가 전망은 ${sp(z.lo, z.hi)}입니다.`]}; }},
  n4: {t: '2026년 4분기 낸드 가격', lo: -15, hi: 30, f: pc, go: 'export', ev: () => { const a = customs('2026Q4', ['nand', 'ssd']), z = uf('nand', '2026Q4'); return {at: a && a.chg, line: z && [z.lo, z.hi], x: [a && `관세청 수출 단가는 ${a.when}에 3분기보다 ${hi2(a.chg)}.`, z && `계약가 전망은 ${sp(z.lo, z.hi)}입니다.`]}; }},
  d1: {t: '2027년 1~2분기 D램 가격(분기마다)', sub: (o) => [many('두', 2, o.d1)], lo: -25, hi: 25, f: pc, go: 'price', ev: (o) => { const e = customs('2027Q1', DR), a = uf('dram', '2027Q1'), z = uf('srv', '2027Q2') || uf('dram', '2027Q2'); return {at: e && e.chg, part: a && z && [(a.lo + z.lo) / 2, (a.hi + z.hi) / 2], x: [e && `HBM을 포함한 관세청 수출 단가는 ${e.when}에 전 분기보다 ${hi2(e.chg)}.`, yearly2(o, 2027), hbmup(), a && z && `점선은 HBM을 뺀 계약가 전망으로, 1분기 ${sp(a.lo, a.hi)}, 2분기 ${sp(z.lo, z.hi)}입니다.`]}; }},
  d2: {t: '2027년 3~4분기 D램 가격(분기마다)', sub: (o) => [many('두', 2, o.d2)], lo: -25, hi: 20, f: pc, go: 'price-fc', ev: () => { const v = ['2027Q3', '2027Q4'].map((q) => one('cforecast', (r) => r.quarter === q)).filter((r) => r && num(r.dram_lo)), c = /(\d+)% 하락에서 (\d+)% 상승/.exec((D('houses').find((h) => h.house === '씨티') || {}).view || ''), tf = D('houses').find((h) => h.house === '트렌드포스' && /소비자용 D램이 하반기부터 하락/.test(h.view || '')); return {part: c ? [-c[1], +c[2]] : null, x: [v.length && `${v[0].basis} 계약가는 하반기에 ${v.every((r) => !r.dram_lo && !r.dram_hi) ? '보합' : `분기마다 ${sp(Math.min(...v.map((r) => r.dram_lo)), Math.max(...v.map((r) => r.dram_hi)))}`}이라는 전망(${md(v[0].asof)})이 있습니다.`, tf && `트렌드포스는 ${md(tf.asof)}에 소비자용 D램이 하반기부터 내릴 수 있다고 보았습니다.`, c && `씨티의 2027년 전망은 분기마다 ${sp(-c[1], +c[2])}입니다.`]}; }},
  d3: {t: '2028년 D램 가격(분기마다)', sub: (o) => [many('네', 4, o.d3)], lo: -20, hi: 15, f: pc, go: 'price-long', ev: (o) => { const g = (h, re) => (re.exec((D('houses').find((x) => x.house === h) || {}).view || '') || [])[1], a = g('옴디아', /2028년 (\d+)%/), z = g('골드만삭스', /2028년 범용 D램 가격 약 (\d+)% 하락/); return {x: [yearly2(o, 2028), a && z && `HBM을 뺀 범용 D램은 옴디아가 ${a}%, 골드만삭스가 약 ${z}% 내린다고 봅니다.`]}; }},
  n1: {t: '2027년 낸드 가격(분기마다)', sub: (o) => [many('네', 4, o.n1)], lo: -25, hi: 15, f: pc, go: 'price', ev: () => { const a = uf('nand', '2027Q1'); return {line: a && [a.lo, a.hi], x: [a && `1분기 계약가 전망은 ${sp(a.lo, a.hi)}입니다.`]}; }},
  n2: {t: '2028년 낸드 가격(분기마다)', sub: (o) => [many('네', 4, o.n2)], lo: -20, hi: 15, f: pc, ev: () => ({x: []})},
  v27: {t: '2027년 D램 출하 증가율(연간)', lo: 0, hi: 45, f: pc, go: 'supply', ev: (o) => { const v = [...of2('s27'), omdiaBit(2027)].filter(num), q = D('shipments').filter((r) => r.co === 'hyn' && r.quarter.startsWith('2026')).sort(by('quarter')); let k = 1; const w = q.map((r, i) => (k *= i ? 1 + r.dram / 100 : 1)), flat = w.length === 4 ? (last(w) / (w.reduce((a, x) => a + x, 0) / 4) - 1) * 100 : 0; return {part: v.length && [Math.min(...v), Math.max(...v)], x: [v.length && `기관들은 업계 공급이 ${span3('s27')} 늘어난다고 봅니다.`, bitSay(2027), flat >= o.v27 - 2 && `${B}는 4분기 출하가 회사 전망대로 ${n(last(q).dram, 0)}% 늘면, 2027년에 분기마다 그대로여도 연간으로 ${n(flat, 0)}% 늘어납니다.`]}; }},
  v28: {t: '2028년 D램 출하 증가율(연간)', lo: 0, hi: 45, f: pc, go: 'fab', ev: () => { const v = [...of2('s28'), omdiaBit(2028)].filter(num); return {part: v.length && [Math.min(...v), Math.max(...v)], x: [v.length && `기관들은 업계 공급이 ${span3('s28')} 늘어난다고 봅니다.`, bitSay(2028)]}; }},
  fx: {t: '원/달러 환율', lo: 1100, hi: 1600, st: 10, f: (v) => `${n(v, 0)}원`, ev: () => { const r = one('usdkrw'); return {at: r.close, x: [r.asof.length > 7 ? `${md(r.asof)} 종가는 ${n(r.close)}원입니다.` : '']}; }},
  L: {t: '2029년부터의 평균 가격', lo: 10, hi: 120, f: (v) => (rungs().find((x) => x[1] === v) || [`${Q(Q0)}의 ${v}%`])[0], go: 'cycle', ev: (o, r) => ({ticks: rungs().map((x) => x[1]), dots: r.sec.bare || r.hyn.bare ? [] : [r.sec.inside, r.hyn.inside], x: [laterSay(r), r.sec.bare || r.hyn.bare ? '' : `막대 아래의 두 점은 지금 주가에 담긴 수준입니다.`]}), sub: (o) => (rungs().some((x) => x[1] === o.L) ? [`${Q(Q0)}의 ${o.L}%`] : [])},
  rate: {t: '요구수익률', lo: -5, hi: 5, st: .5, f: (v) => (v ? `과거 평균 ${s(v, v % 1 ? 1 : 0)}%포인트` : '과거 평균'), go: 'stock-after', sub: () => [[['sec', A], ['hyn', B]].map(([c, t]) => `${t} ${n(window.MMval.usual(one('valbase', (r) => r.id === c)) + now().rate)}%`).join(', ')], ev: (o, r) => { const v = one('valbase'), w = (x) => n((100 / (1e4 / one('valbase', (z) => z.id === x.co).shares)) * x.at(0), 0); return {x: [`주주가 해마다 얻고 싶어 하는 수익률입니다. 나중에 받을 돈은 이 수익률만큼 깎아 지금 가치로 바꿉니다. 지금 설정으로는 2028년 말에 받을 100만 원을 ${A} ${w(r.sec)}만 원, ${B} ${w(r.hyn)}만 원으로 계산합니다. 그래서 높일수록 계산한 주가가 내려갑니다. 과거 평균은 ${v.coe_by || '하나증권'}이 계산했습니다.`]}; }},
  pay: {t: '2027~2028년 환원 비율', lo: 0, hi: 100, st: 5, f: (v) => `${n(v, 0)}%`, go: 'payout-mix', ev: () => { const v = ['sec', 'hyn'].map((c) => one('returns', (r) => r.id === c).ratio); return {x: [`영업으로 번 현금에서 설비투자를 빼고 남은 돈(잉여현금흐름) 가운데 배당과 자사주로 돌려주는 비율입니다. 나머지는 회사에 쌓입니다. 두 회사의 지금 정책은 ${sp(Math.min(...v), Math.max(...v))}입니다.`]}; }},
  buy: {t: '환원 가운데 자사주 비중', lo: 0, hi: 100, st: 5, f: (v) => `${n(v, 0)}%`, go: 'payout-buy', ev: () => { const [a, c] = ['sec', 'hyn'].map((k) => one('returns', (r) => r.id === k)); return {x: [`돌려주는 돈 가운데 자사주를 사서 없애는 데 쓰는 비율이며, 나머지는 배당입니다. ${a.year}년 환원에서는 ${A} ${n(a.buy, 0)}%, ${B} ${n(c.buy, 0)}%입니다. 계산한 주가가 지금 주가보다 높으면 자사주가 많을수록 조금 오르고, 낮으면 조금 내립니다.`]}; }},
};
const GO = {export: '수출 자료', price: '가격 자료', 'price-fc': '가격 전망', supply: '수급 자료', 'price-long': '장기 전망', fab: '증설 자료', cycle: '사이클 자료', 'stock-after': '지금 주가에 필요한 이익', 'payout-mix': '환원 자료', 'payout-buy': '자사주 자료'};
let memo = null; const cur2 = () => { const o = now(), k = JSON.stringify(o) + asof(); if (!memo || memo.k !== k) memo = {k, o, r: both(o)}; return memo; };
// ---------- 저장과 주소: 기준과 다른 값만 적는다. 주소로 받은 가정은 고치기 전까지 내 가정을 덮어쓰지 않는다 ----------
let lent = false; const code = () => `${S.from}${Object.entries(S.set).map(([k, v]) => `,${k}=${v}`).join('')}`, keep2 = () => { try { localStorage.setItem('mm.calc', code()); } catch (e) { /* 저장하지 못해도 계산은 된다 */ } }, kept2 = () => { try { return localStorage.getItem('mm.calc') || ''; } catch (e) { return ''; } };
const readCode = (t) => { const [from, ...L] = String(t || '').split(','); if (!PRE.some(([k]) => k === from)) return false; S.from = from; S.set = {}; for (const x of L) { const [k, v] = x.split('='), d = LEV[k]; if (k === 'cash' && ['0', '10', '100'].includes(v)) { if (+v) S.set.cash = +v; } else if (d && v !== '' && Number.isFinite(+v)) S.set[k] = Math.min(d.hi, Math.max(d.lo, +v)); } return true; };
const change = (f) => { f(); lent = false; keep2(); if (location.hash.includes('~')) history.replaceState(history.state, '', '#calc'); cxDraw(); };
// 고른 묶음과 같은 값으로 돌아오면 바꾼 값에서 뺀다
const setLever = (k, v) => change(() => { const cons = S.from === 'cons' && PROFIT.includes(k); delete S.set[k]; const o = now(), was = o[k] ?? {pay: cur2().r.sec.pay}[k]; if (cons || was !== v) S.set[k] = v; if (mine()) stash = part(S.from, S.set); });
const SHORT = {d4: '4분기 D램', n4: '4분기 낸드', d1: '2027년 상반기 D램', d2: '2027년 하반기 D램', d3: '2028년 D램', n1: '2027년 낸드', n2: '2028년 낸드', v27: '2027년 출하', v28: '2028년 출하', fx: '환율', L: '2029년 이후 가격', cash: '쌓인 현금', rate: '요구수익률', pay: '환원 비율', buy: '자사주 비중'};
const moved2 = () => Object.entries(S.set).map(([k, v]) => `${SHORT[k]} ${k === 'L' ? n(v, 0) : k === 'cash' ? cashName(v) : k === 'rate' ? `${s(v, v % 1 ? 1 : 0)}%포인트` : LEV[k].f(v)}`);
const reset2 = () => { S.from = 'base'; S.set = {}; stash = null; };
const cxDraw = () => { ['cxset', 'cxtab', 'cxband', 'cxpx', 'cxs', 'cxcash', 'cxop', 'cxparts', 'cxelse', 'cxend', 'use', 'model', 'msens'].forEach(draw); ['calch', 'cxcap', 'cxpxcap', 'cxoph', 'cxopcap', 'cxper', 'cxpartsh', 'cxneed', 'how3', 'how4', 'homecalc'].forEach(say); };

const cxSeg = (label, L, on, f) => E('div', {class: 'seg', role: 'group', 'aria-label': label}, L.map(([k, t]) => { const e = E('button', {type: 'button', 'aria-pressed': String(k === on)}, t); e.addEventListener('click', () => f(k)); return e; }));
const man1 = (v) => `${n(v / 1e4, Math.abs(v) >= 1e6 ? 0 : 1)}만`, preName = () => (mine() ? '내 가정' : PRE.find(([k]) => k === S.from)[1]), nbq = (t) => t.replace(/년 (?=\d분기|상반기|평균)/g, '년\u00a0');
// 지금 주가와의 차이. 열 배가 넘으면 배수로 적는다
const gapOf = (v, was, d = 0) => (v / was >= 10.95 ? E('span', 'up', `${n(v / was, 0)}배`) : P((v / was - 1) * 100, d));
const place = (d, v) => `calc(13px + (100% - 26px)*${Math.min(1, Math.max(0, (v - d.lo) / (d.hi - d.lo))).toFixed(4)})`;
const lever = (k) => { const d = LEV[k], i = E('input', {type: 'range', id: `x-${k}`, min: d.lo, max: d.hi, step: d.st || 1}); i.addEventListener('input', () => setLever(k, +i.value)); const w = E('div', 'cx-w', i), nudge = (t, z, a) => { const e = E('button', {type: 'button', class: 'pm', 'aria-label': a}, t); e.addEventListener('click', () => setLever(k, Math.min(d.hi, Math.max(d.lo, +i.value + z)))); return e; };
  return E('div', {class: 'cx-s', id: `calc-${k}`, 'data-k': k}, E('div', 'sl', E('label', {for: `x-${k}`}, d.t), E('output', {for: `x-${k}`}), k === 'L' ? E('div', 'pmr', nudge('−', -1, '가격 수준 한 칸 낮추기'), w, nudge('+', 1, '가격 수준 한 칸 높이기')) : w), E('div', 'cx-e', E('span', ''), d.go ? E('button', {type: 'button', [document.getElementById(d.go).matches('.dt') ? 'data-open' : 'data-go']: d.go}, GO[d.go]) : '')); };
const leverSync = (e, {o, r}) => {
  const k = e.dataset.k, d = LEV[k], v = o[k] ?? {pay: r.sec.pay, buy: r.sec.buy}[k], i = $('input', e), box = $('.cx-w', e), g = d.ev(o, r) || {}, off = o.cons && PROFIT.includes(k); if (document.activeElement !== i || +i.value !== v) i.value = v; i.style.setProperty('--p', place(d, v)); e.classList.toggle('off', off);
  const sub = d.sub ? d.sub(o, r) : k === 'buy' && o.buy === null ? [`${A} ${n(r.sec.buy, 0)}%, ${B} ${n(r.hyn.buy, 0)}%`] : []; put2($('output', e), k === 'buy' && o.buy === null ? `${one('returns').year}년과 같음` : d.f(v), ...sub.map((t) => sm(t))); i.setAttribute('aria-valuetext', d.f(v));
  { const L = off ? [['v27', 'v28', 'fx'].includes(k) ? '증권사 전망을 쓸 때는 2029년부터의 이익을 구하는 데만 이 값을 씁니다.' : '증권사 전망을 쓸 때는 이 가정이 쓰이지 않습니다. 막대를 움직이면 기준 가정에서 시작합니다.'] : g.x.filter(Boolean); put2($('.cx-e>span', e), ...(L.length ? L.flatMap((t, j) => [j ? ' ' : '', t].flat()) : [none])); } $$('.ev,.dt1,.z', box).forEach((q) => q.remove());
  const add = (c, x, st = '') => { const m = E('i', {class: c, 'aria-hidden': 'true'}); m.style.cssText = `left:${place(d, x)};${st}`; box.append(m); }, wide = (a, z) => `width:calc((100% - 26px)*${Math.max(.012, (Math.min(z, d.hi) - Math.max(a, d.lo)) / (d.hi - d.lo)).toFixed(4)})`;
  if (d.lo < 0) add('z', 0); (g.ticks || []).forEach((x) => add('z', x)); if (g.part) add('ev part', Math.max(g.part[0], d.lo), wide(...g.part)); if (g.line) add('ev', Math.max(g.line[0], d.lo), wide(...g.line)); if (num(g.at)) add('ev at', g.at); (g.dots || []).forEach((x, j) => add('dt1', x, `background:var(--${'ab'[j]})`));
};
const put2 = (e, ...k) => { e.replaceChildren(); put(e, k); };

Object.assign(T, {
  calch: () => { const {o, r} = cur2(), alone = [[r.sec, A], [r.hyn, B]].filter(([q]) => q.bare).map(([, t]) => t); if (alone.length) return `${alone.length > 1 ? '두 회사' : alone[0]}의 지금 주가는 2029년 이후의 이익이 없다고 보아도 계산한 값보다 낮습니다`; const end = last(road(o))[1], [a, c] = [r.sec.inside, r.hyn.inside], w = (a + c) / 2; return Math.max(a, c) / Math.min(a, c) < 1.35 ? `지금 주가는 2029년부터 메모리 가격이 ${nbq(like(w))}${w < end * .97 || o.cons ? '으로 내린다고' : w > end * 1.03 ? '으로 오른다고' : '에 머문다고'} 본 값입니다` : `지금 주가에 담긴 2029년 이후의 메모리 가격은 ${A}가 ${nbq(like(a))}, ${B}가 ${nbq(like(c))}입니다`; },
  cxcap: () => `${now().cons ? '' : `‘지난 하락기만큼’은 지난 두 번의 하락기처럼 지금 가정의 고점에서 ${n(falls()[0], 0)}~${n(falls()[1], 0)}% 내리는 경우입니다. `}처음에는 지금 주가에 담긴 수준과 가장 가까운 때를 골라 두었습니다. 2028년 말까지 회사에 쌓인 현금은 ${{0: '돌려받지 않고 이자만 생긴다고', 10: '그 뒤 10년에 나누어 돌려받는다고', 100: '그때 한 번에 돌려받는다고'}[now().cash]} 보았습니다.`,
  cxpxcap: () => `D램 가격(HBM 포함), ${Q(Q0)} = 100. 실선은 관세청의 수출 단가${now().cons ? '입니다. 증권사 이익 전망에는 가격이 함께 나오지 않아 앞으로의 선은 그리지 않았습니다.' : '이고, 점선은 지금 가정입니다.'}`,
  cxkey: () => '막대 아래의 회색 점은 실제 통계이고, 회색 선은 전망의 범위입니다. 점선으로 그린 범위는 HBM을 뺐거나 업계 전체를 본 값이어서 기준이 다릅니다.',
  cxoph: () => { const {o, r} = cur2(), y = '2027', c = COS.map(([co]) => (one('cons', (x) => x.co === co && x.period === y) || {}).op); if (o.cons) return '2028년까지의 영업이익은 증권사 전망의 평균입니다'; if (c.some((x) => !num(x))) return '이 가정으로 계산한 영업이익입니다'; const d = COS.map(([co], i) => (r[co].op[y] / c[i] - 1) * 100), w = (v, a, z) => (Math.abs(v) < .5 ? `비슷${a}` : `${n(Math.abs(v), 0)}% ${v > 0 ? '많' : '적'}${z}`); return `${y}년 영업이익은 증권사 전망보다 ${A}는 ${w(d[0], '하고', '고')} ${B}는 ${w(d[1], '합니다', '습니다')}`; },
  foldq: () => (lastQ() >= '2026Q4' ? '낸드 가격' : '2026년 4분기와 낸드 가격'),
  cxopcap: () => (now().cons ? '단위: 조 원' : '단위: 조 원. 연도 아래의 작은 숫자는 증권사 전망과의 차이입니다.'),
  cxper: () => { const {r} = cur2(), g = (x, v) => n(v / x.eps, 1); return `계산한 주가는 ${A}가 2027년 예상 순이익의 ${g(r.sec, r.sec.value)}배, ${B}가 ${g(r.hyn, r.hyn.value)}배입니다.`; },
  cxpartsh: () => { const {r} = cur2(), v = [r.sec, r.hyn].map((x) => Math.round((x.parts[2] / x.value) * 100)); return v[0] === v[1] ? `두 회사 모두 계산한 주가의 ${v[0]}%가 2029년 이후의 이익입니다` : `계산한 주가에서 2029년 이후의 이익은 ${A} ${v[0]}%, ${B} ${v[1]}%입니다`; },
  how1: () => '최근 분기의 제품별 매출에 가격, 출하, 환율의 변화를 곱해 매출을 구하고, 출하 증가와 분기 2% 상승을 반영한 비용을 뺍니다. 삼성전자는 D램과 낸드를 합한 메모리 매출만 발표하므로, 제품별 매출은 트렌드포스가 집계한 두 제품 매출의 비율로 나눈 추정값입니다. 삼성전자의 2026년 4분기 출하 증가율은 회사 계획(D램 10%대 중후반, 낸드 10%대 중반)보다 낮은 13%와 12%를 썼습니다. 12월 하순에 보도된 증권사 두 곳의 추정(D램 11%와 15%, 낸드 모두 12%)을 평균한 값입니다. 같은 방법으로 2026년 2분기에서 3분기를 계산하면 실제 영업이익보다 삼성전자 반도체 부문은 약 0.5% 많고 SK하이닉스는 약 4% 적습니다.',
  how2: () => '출하량과 비용은 2028년 값을 그대로 두고 메모리 가격만 고른 수준으로 바꾼 뒤(낸드도 D램과 같은 비율로 바뀐다고 봅니다), 세금 22%를 뺀 순이익이 해마다 이어진다고 봅니다. 쌓인 현금에서 나오는 이자는 여기에 넣지 않고 따로 더합니다. 손실이 나는 수준이면 이익을 0으로 둡니다. 삼성전자의 메모리 이외 사업은 메모리 가격이 내리면 이익이 늘어난다고 보았습니다. 최근 분기 실적에서 두 값이 반대로 움직였기 때문이며, 분기에 0.3조~5조 원 범위로 제한했습니다.',
  how3: () => { const {r, o} = cur2(), [a, z] = [29, 38], g = (co, l) => `${man1(r[co].price(l))} 원`; return `관세청 통계에서 구한 D램 수출 단가(칩, 모듈, HBM이 든 복합부품의 금액 ÷ 중량)를 쓰고 2026년 3분기를 100으로 놓았습니다. 견주어 본 네 가지 통계 가운데 두 회사가 발표한 평균 판매가격과 가장 비슷하게 움직였습니다. 지난 하락기의 하락 폭은 기간이 더 긴 한국은행 수출물가로 구했습니다. 재는 방법에 따라 2025년 4분기는 ${a}(삼성전자 발표)에서 ${z}(한국은행 수출물가)까지 다르고, 계산한 주가도 ${A} ${g('sec', a)}에서 ${g('sec', z)}, ${B} ${g('hyn', a)}에서 ${g('hyn', z)}으로 달라집니다.`; },
  how4: () => { const {r} = cur2(), keep = window.MMval.keep(D('rates')), w = (co, how) => n(worth(how, r[co].rate, keep) * 100, 0); return `2028년까지 받는 배당과 자사주 소각, 2028년 말에 쌓인 현금, 2029년부터 해마다 남는 이익을 각각 요구수익률로 할인해 더합니다. 요구수익률은 주주가 바라는 연 수익률이며, 처음 값은 회사마다 다른 과거 평균입니다. 쌓인 현금에는 세후 연 ${n(keep, 1)}%의 이자가 붙는다고 봅니다(국고채 10년 금리 기준). 그래서 2028년 말의 현금 100원은 돌려받지 않으면 ${A} ${w('sec', 0)}원과 ${B} ${w('hyn', 0)}원, 10년에 나누어 받으면 ${w('sec', 10)}원과 ${w('hyn', 10)}원의 가치로 계산합니다.`; },
  how5: () => { const m = later2(); return `2029년에 가격이 고른 수준으로 한 번에 바뀐다고 봅니다. 기준 가정에서 분기마다 17%씩 나누어 내린다면 계산한 주가는 ${m.slow}% 높아집니다. 가격이 내려도 생산을 줄이지 않는다고 보았으며, 판매량이 20% 줄면 계산한 주가는 ${m.less}% 낮아집니다. 물가 상승에 따른 이익 증가도 넣지 않았습니다.`; },
  cxneed: () => { if (now().cons) return ''; const r = compute(), y = '2027'; return `${y}년 컨센서스를 이루려면 그해 D램 평균 가격이 ${r.sec.qs.filter((x) => x.quarter.startsWith('2026')).length ? '2026년 4분기' : '직전 분기'}보다 ${A} ${s(need('sec'), 0)}%, ${B} ${s(need('hyn'), 0)}%여야 합니다. 지금 가정에서는 ${s(r.sec.avg, 0)}%입니다.`; },
  pxhigh: () => { const v = COS.map(([co, nm]) => { const h = highOf(co); return `${nm} ${won(h[0])}(${md(h[1])}${h[2] ? ' 종가' : ''})`; }); const all = COS.every(([co]) => !highOf(co)[2]); return [link('사상 최고가', HIGH.url), `는 한국거래소 장중 기준으로 ${v.join(', ')}입니다.`, ...(all ? [' ', link('넥스트레이드', 'https://www.metroseoul.co.kr/article/20261218500424'), '를 포함하면 380,000원과 3,002,000원입니다.'] : [])]; },
  homecalc: () => { const {r} = cur2(), [a, c] = [r.sec.inside, r.hyn.inside], lone = r.sec.bare || r.hyn.bare, nm = mine() ? '내 가정' : {crash: '급락 가정', bear: '비관 가정', base: '기준 가정', bull: '낙관 가정', cons: '증권사 전망'}[S.from]; if (lone) return `${nm}으로 계산한 주가는 ${A} ${won(hun(r.sec.value))}, ${B} ${won(hun(r.hyn.value))}입니다.`; return Math.max(a, c) / Math.min(a, c) < 1.35 ? `${nm}으로 계산하면, 지금 주가는 2029년부터 메모리 가격이 ${nbq(like((a + c) / 2))}이라고 본 값입니다.` : `${nm}으로 계산하면, 지금 주가에 담긴 2029년 이후의 메모리 가격은 ${A}가 ${nbq(like(a))}, ${B}가 ${nbq(like(c))}입니다.`; },
});
Object.assign(V, {
  // 이익 가정의 묶음
  cxset(box) {
    const {o} = cur2(), why = {crash: '한국기업평가의 SK하이닉스 기본 시나리오와 이익이 비슷합니다.', bear: '키움증권의 이익 전망과 비슷합니다.', base: '트렌드포스와 옴디아의 전망에 맞췄습니다.', bull: '노무라와 LS증권 전망의 중간 수준입니다.'}[S.from], own = mine(), had = box.contains(document.activeElement), L = moved2(), few = `${L.slice(0, 3).join(', ')}${L.length > 3 ? ` 외 ${L.length - 3}개` : ''}`, btn = (t, go) => { const e = E('button', {type: 'button'}, t); e.addEventListener('click', go); return e; };
    const say1 = o.cons ? '2028년까지 증권사 이익 전망의 평균을 그대로 씁니다.' : `D램 가격이 분기마다 2027년 상반기 ${pc(o.d1)}, 하반기 ${pc(o.d2)}, 2028년 ${pc(o.d3)} 바뀌는 경우입니다.${own ? '' : ` ${why}`}`;
    box.replaceChildren(E('p', 'lab', '2028년까지의 이익 전망'), cxSeg('2028년까지의 이익 전망', [...PRE, ...(own || stash ? [['mine', '내 가정']] : [])], own ? 'mine' : S.from, (k) => change(() => { if (k === 'mine') { if (!mine() && stash) { S.from = stash.from; Object.assign(S.set, stash.set); } return; } if (mine()) stash = part(S.from, S.set); S.from = k; PROFIT.forEach((q) => delete S.set[q]); })), E('p', 'say1', say1),
      lent ? E('p', 'lent', `주소로 받은 가정입니다${L.length ? `(${few})` : ''}. `, btn(kept2() ? '내 가정으로 돌아가기' : '기준 가정으로 돌아가기', () => { if (!readCode(kept2())) { S.from = 'base'; S.set = {}; } lent = false; if (location.hash.includes('~')) history.replaceState(history.state, '', '#calc'); cxDraw(); })) : L.length ? E('p', 'lent', `바꾼 값: ${few}. `, btn('처음 값으로', () => change(reset2))) : '');
    if (had) ($('[aria-pressed=true]', box) || box).focus({preventScroll: true});
  },
  // 가격 수준마다 계산한 주가. 줄을 누르면 그 수준이 아래 막대에도 들어간다
  cxtab(box) {
    const {o, r} = cur2(), had = box.contains(document.activeElement), L = rungs().map(([t, l]) => [nbq(t), l]), fall = fallTo(o); if (!o.cons && !L.some((x) => x[1] === fall)) L.push(['지난 하락기만큼', fall]); if (!L.some((x) => x[1] === o.L)) L.push(['내가 정한 수준', o.L]); L.sort((x, y) => x[1] - y[1]);
    box.replaceChildren(E('p', 'lab', '2029년 이후의 메모리 가격에 따라 계산한 주가(원)'), E('div', 'r hd', E('span', '', '가격 수준', sm(`${Q(Q0)}`, ' =\u00a0100')), COS.map(([co, nm, c]) => E('span', '', E('b', '', dot(`var(--${c})`), nm), `지금 ${man1(r[co].now)}`))), ...L.map(([t, l]) => { const e = E('button', {type: 'button', class: 'r', 'aria-pressed': String(l === o.L)}, E('span', '', t, E('i', 'lv', String(l))), COS.map(([co]) => { const v = l === o.L ? r[co].value : r[co].price(l); return E('span', '', b(man1(v)), sm(gapOf(v, r[co].now))); })); e.addEventListener('click', () => setLever('L', l)); return e; }), E('div', 'r in', E('span', '', '지금 주가에 담긴 수준'), COS.map(([co]) => E('span', '', b(r[co].bare ? '–' : n(r[co].inside, 0)))))); if (had) $('[aria-pressed=true]', box).focus({preventScroll: true});
  },
  cxband(box) { const {o, r} = cur2(); box.replaceChildren(...COS.map(([co, nm, c]) => E('div', '', E('p', '', E('span', 'co', dot(`var(--${c})`), nm), gapOf(r[co].value, r[co].now, 1)), b(won(hun(r[co].value))), E('span', '', `2027년 영업이익 ${n(r[co].op['2027'], 0)}조 원`)))); box.setAttribute('aria-label', o.L); },
  cxs(box) { const ks = box.dataset.k.split(',').filter((k) => !(['d4', 'n4'].includes(k) && lastQ() >= '2026Q4')); if ($$('.cx-s', box).length !== ks.length) box.replaceChildren(...ks.map(lever)); const m = cur2(); $$('.cx-s', box).forEach((e) => leverSync(e, m)); },
  // 과거의 D램 가격과 지금 가정이 만드는 앞으로의 가격을 한 줄로 잇는다
  cxpx(box) {
    const {o, r} = cur2(), wide = box.clientWidth >= 520, f = frame(box, wide ? 236 : 196, '과거의 D램 가격과 가정이 만드는 앞으로의 가격'), y0 = 2022, qi = (q) => +q.slice(0, 4) + (+q[5] - .5) / 4, hist = []; for (let q = `${y0}Q1`; q <= lastQ(); q = M.step(q, 1)) { const v = pxq(q); if (v) hist.push([q, (100 * v) / pxq(Q0)]); }
    const way = o.cons ? road(o).slice(0, 1) : road(o), zx = 2031.6, mb = 24, mt = 26, hi = Math.max(125, ...way.map((x) => x[1] * 1.06), o.L * 1.08), lb = tw('100') + 8, X = (v) => lb + ((v - y0) / (zx - y0)) * (f.w - lb - 34), Y = (v) => f.h - mb - (v / hi) * (f.h - mb - mt), path = (L) => L.map(([x, v], i) => `${i ? 'L' : 'M'}${X(x).toFixed(1)},${Y(v).toFixed(1)}`).join(''), add = (...k) => f.g.append(...k), ln = (d, st) => G('path', {d, style: `fill:none;stroke-linejoin:round;stroke-linecap:round;${st}`});
    add(G('rect', {x: X(2029), y: mt - 8, width: X(zx) - X(2029), height: f.h - mb - mt + 8, style: 'fill:var(--wash)'}), text((X(2029) + X(zx)) / 2, 11, wide ? '2029년부터' : '2029년~', 'middle', 'k')); [0, 50, 100].forEach((v) => add(G('line', {class: v ? 'gl' : 'zl', x1: lb, x2: X(zx), y1: Y(v), y2: Y(v)}), text(lb - 8, Y(v) + 4, String(v), 'end'))); for (let y = y0; y <= 2031; y += wide ? 1 : 2) add(text(X(y + .5), f.h - 6, wide && f.w > 640 ? `${y}년` : `${String(y).slice(2)}년`, 'middle'));
    add(ln(path([[y0, o.L], [2029, o.L]]), 'stroke:var(--c4);stroke-width:1.2;stroke-dasharray:2 4'), ln(path(hist.map(([q, v]) => [qi(q), v])), `stroke:${C.g[0]};stroke-width:2.4`), ln(path(way.map(([q, v]) => [qi(q), v])), `stroke:${C.g[0]};stroke-width:2.4;stroke-dasharray:5 5`), ln(path([[last(way)[0] ? 2029 : 2029, o.L], [zx, o.L]]), `stroke:${C.g[0]};stroke-width:3.4`));
    COS.forEach(([co, , c], i) => r[co].bare || add(G('circle', {cx: X(zx) - 26 + i * 13, cy: Y(r[co].inside), r: 5, style: `fill:var(--${c});stroke:var(--wash);stroke-width:2`}))); add(text(X(zx) + 6, Y(o.L) + 5, `${o.L}`, 'start', 'k'), G('circle', {cx: X(qi(way[0][0])), cy: Y(way[0][1]), r: 4, style: `fill:${C.g[0]}`}));
    const all = [...hist, ...way.slice(1)]; hover(f.g, (v) => { const k = f.g.getBoundingClientRect(), x = y0 + ((v.clientX - k.left - lb) / (f.w - lb - 34)) * (zx - y0); if (x > 2029) return ['2029년부터', [['지금 가정', `${o.L}`], [`${A} 주가에 담긴 수준`, n(r.sec.inside, 0)], [`${B} 주가에 담긴 수준`, n(r.hyn.inside, 0)]]]; const p = all.reduce((a, c) => (Math.abs(qi(c[0]) - x) < Math.abs(qi(a[0]) - x) ? c : a)); return [`${Q(p[0])}${p[0] > lastQ() ? ' 가정' : ''}`, [['D램 가격', n(p[1], 0)]]]; });
  },
  // 쌓인 현금을 어떻게 보느냐에 따라 달라지는 주가
  cxcash(box) {
    const {o, r} = cur2(), had = box.contains(document.activeElement); box.replaceChildren(E('h3', 'ct', '쌓인 현금을 언제 돌려받는다고 볼까요?'), E('p', 'cx-e', `배당과 자사주로 돌려주지 않은 돈은 회사에 남습니다. 지금 가정으로는 2028년 말에 ${A} ${n(r.sec.cash, 0)}조 원, ${B} ${n(r.hyn.cash, 0)}조 원이 쌓여 있게 됩니다(지금 가진 현금을 포함하고 빚을 뺀 금액).`),
      E('div', {class: 'whn', role: 'group', 'aria-label': '쌓인 현금을 돌려받는 때'}, E('p', 'hd', E('span', '', '계산한 주가(원)'), COS.map(([, nm]) => E('span', '', nm))), CASH.map(([k, t, why]) => { const e = E('button', {type: 'button', 'aria-pressed': String(k === o.cash)}, b(t), COS.map(([co, nm]) => E('span', '', E('span', 'sr', `${nm} `), man1(r[co].price(o.L, k)))), sm(why)); e.addEventListener('click', () => change(() => { if (k) S.set.cash = k; else delete S.set.cash; })); return e; })),
      E('p', 'cx-e', '일찍 돌려받을수록 계산한 주가가 높아집니다. 처음 값은 가장 낮게 나오는 ‘돌려받지 않음’⁠이며, 주가와 환원 화면도 이 기준으로 계산합니다.')); if (had) $('[aria-pressed=true]', box).focus({preventScroll: true});
  },
  // 연도별 영업이익과 증권사 전망의 차이
  cxop(box) {
    const {o, r} = cur2(), fold = $('#calc-op details'); fold.hidden = o.cons; const q = r.sec.next.quarter, d = (k, dv) => fair(k, {...o, d4: o.d4 + dv, d1: q >= '2027Q1' ? o.d1 + dv : o.d1}).next.op, c = (co, p) => (one('cons', (x) => x.co === co && x.period === p) || {}).op, one2 = (co, p, v, note) => [n(v, p.includes('Q') ? 1 : 0), note || (num(c(co, p)) && !o.cons ? sm(P((v / c(co, p) - 1) * 100)) : '')];
    box.replaceChildren(table([['기간'], [A, 'r'], [B, 'r']], [...(o.cons ? [] : [[[b(per(q)), sm('D램 가격이 ±5%포인트\u00a0다를\u00a0때')], ...COS.map(([co]) => one2(co, q, r[co].next.op, sm(`${n(d(co, -5), 0)}~${n(d(co, 5), 0)}`)))]]), ...['2026', '2027', '2028'].map((y) => ({c: y === '2027' ? 'sum' : '', k: [b(`${y}년`), ...COS.map(([co]) => one2(co, y, r[co].op[y]))]}))], {cls: 'vt', w: [36, 32, 32]}));
  },
  // 계산한 주가를 이루는 세 부분
  cxparts(box) {
    const {r} = cur2(), K = [['2028년까지 받는 환원', 'g1'], ['2028년 말에 쌓인 현금', 'g2'], ['2029년 이후의 이익', 'g3']], pct = (x, i) => (x.parts[i] / x.value) * 100;
    box.replaceChildren(E('div', 'pts', COS.map(([co, nm, c]) => { const e = E('div', {class: 'stack3', role: 'img', 'aria-label': `${nm} ${K.map(([t], i) => `${t} ${n(pct(r[co], i), 0)}%`).join(', ')}`, style: `--c:var(--${c})`}, K.map(([, k], i) => { const u = E('u', k); u.style.width = `${Math.max(0, pct(r[co], i))}%`; return u; })); return E('div', '', E('p', '', coName(co), b(won(hun(r[co].value)))), e); })), table([['주당 금액(원)'], [A, 'r'], [B, 'r']], K.map(([t, k], i) => [[E('i', {class: `sw ${k}`, 'aria-hidden': 'true'}), t], ...COS.map(([co]) => [n(hun(r[co].parts[i]), 0), sm(`${n(pct(r[co], i), 0)}%`)])]), {cls: 'vt', w: [44, 26, 30]}));
  },
  // 표에 넣지 않은 다른 기준: 증권사 목표주가가 전제하는 가격 수준도 거꾸로 구한다
  cxelse(box) {
    const {o, r} = cur2(), z = one('omdia', (x) => +x.year === 2030), a = one('omdia', (x) => +x.year === 2026), back = (co, p) => { let lo = 2, hi = 400; for (let i = 0; i < 20; i++) { const m = (lo + hi) / 2; if (r[co].price(m) > p) hi = m; else lo = m; } return hi; }, tg = (co) => one('valbase', (x) => x.id === co).target, L = [['2026년 2분기 가격', Math.round(level('2026Q2'))], ...(z && a ? [['옴디아의 2030년 전망', Math.round((z.asp / a.asp) * avgOf(now2('base'), 2026))]] : [])];
    box.replaceChildren(table([['기준'], [A, 'r'], [B, 'r']], [...L.map(([t, l]) => [[t, sm(`${Q(Q0)}의 ${l}%`)], ...COS.map(([co]) => `${man1(r[co].price(l))} 원`)]), [['증권사 목표주가 평균', sm(link(`${md(one('valbase').target_asof)} 집계`, one('valbase').target_url), ', 거꾸로 계산한 수준')], ...COS.map(([co]) => [`${man1(tg(co))} 원`, sm(`${n(back(co, tg(co)), 0)}%`)])]], {cls: 'vt', w: [44, 28, 28]}));
  },
  cxend(box) {
    const c = E('button', {type: 'button', class: 'more'}, '이 가정의 주소 복사'), z = E('button', {type: 'button', class: 'more'}, '처음 가정으로 되돌리기'); c.addEventListener('click', async () => { const u = `${location.href.split('#')[0]}#calc~${code()}`; try { await navigator.clipboard.writeText(u); c.textContent = '주소를 복사했습니다'; } catch (e) { const i = E('input', {class: 'addr', readonly: '', value: u, 'aria-label': '이 가정의 주소'}); c.replaceWith(i); i.focus(); i.select(); } });
    z.addEventListener('click', () => change(reset2)); box.replaceChildren(c, z);
  },
  // 자료 화면에서 그 자료로 정하는 가정을 보여 주고, 누르면 계산 화면의 막대로 간다
  use(box) { const {o, r} = cur2(), ks = box.dataset.k.split(',').map((k) => (lastQ() >= '2026Q4' ? {d4: 'd1', n4: 'n1'}[k] : '') || k); box.replaceChildren(E('h2', '', '이 자료로 정하는 가정'), E('div', '', ks.map((k) => { const d = LEV[k], v = k === 'cash' ? cashName(o.cash) : k === 'buy' && o.buy === null ? `${one('returns').year}년과 같음` : d.f(o[k] ?? {pay: r.sec.pay, buy: r.sec.buy}[k]); return E('button', {type: 'button', class: 'ur', 'data-go': `calc-${k}`}, E('span', '', k === 'cash' ? '쌓인 현금을 돌려받는 때' : d.t), b(v), E('i', {class: 'chev', 'aria-hidden': 'true'})); }))); },
});
const now2 = (k) => ({...one('modelcase', (r) => r.id === k)});
// ---------- 새 화면의 문장: 제목만 읽어도 내용이 전해지게 쓴다 ----------
const plus = (v) => (v > .05 ? 1 : v < -.05 ? -1 : 0), nextY = () => +window.PAGE.stamp.year(asof()) + 1, op2 = (y) => { const f = (co) => (one('cons', (r) => r.co === co && r.period === String(y)) || one('annual', (r) => r.co === co && r.year === y) || {}).op; return [f('sec'), f('hyn')]; };
const kstDay = () => new Date(Date.now() + 9 * 36e5).toISOString().slice(0, 10); // 보는 날의 한국 날짜
const lastDone = () => D('earnings').filter((r) => r.kind === '실적').map((r) => r.quarter).sort().pop(), wks = (r) => Math.round((day(r.date) - day(r.ref_date)) / 7), pay0 = (k) => one('payplan', (r) => r.key === `${k}-now`);
const range2 = (a, z, u) => (n(a, 0) === n(z, 0) ? `${n(a, 0)}${u}` : `${n(Math.min(a, z), 0)}~${n(Math.max(a, z), 0)}${u}`);
Object.assign(T, {
  briefh: () => { const r = [...D('brief')].sort(by('at')).pop(), d = r ? new Date(Date.parse(r.at) + 9 * 36e5).toISOString().slice(0, 10) : ''; return d && d !== kstDay() ? `${md(d)}에 달라진 점` : '오늘 달라진 점'; },
  briefat: () => { const r = [...D('brief')].sort(by('at')).pop(); return r && Math.abs(Date.parse(r.at) - Date.parse(asof())) > 36e5 ? `${stampOf(Date.parse(r.at))} 기준` : ''; },
  today: () => ({'상승 가속': 'D램 수출가격이 점점 더 빠르게 오르고 있습니다', '상승 둔화': 'D램 수출가격은 아직 오르지만, 오르는 속도가 줄고 있습니다', '하락 가속': 'D램 수출가격이 점점 더 빠르게 내리고 있습니다', '하락 둔화': 'D램 수출가격은 아직 내리지만, 내리는 속도가 줄고 있습니다'}[last(D('cycle')).phase]),
  todaylead: () => { const up = last(D('cycle')).phase.startsWith('상승'), v = one('spot_now', (r) => r.key === 'ddr5').chg4w; return up && v < -.05 ? '유통 시장의 현물가는 이미 내리고 있습니다.' : !up && v > .05 ? '유통 시장의 현물가는 다시 오르고 있습니다.' : `유통 시장의 현물가도 ${v < 0 ? '내리고' : '오르고'} 있습니다.`; },
  wavecap: () => { const c = last(D('cycle')); return `${+c.month.slice(5)}월까지의 D램 수출가격으로 판단한 위치입니다. ${window.PAGE.T.when0()}`; },
  when0: () => { const a = stampOf(Date.parse(asof())), z = stampOf(slotOf(Date.now())), d = (t) => t.slice(0, t.lastIndexOf(' ')); return `${a} 기준, 다음 갱신 ${d(a) === d(z) ? z.slice(z.lastIndexOf(' ') + 1) : z}`.replace(/(\d+월) (\d+일) /g, '$1\u00a0$2\u00a0').replace(/ 기준/, '\u00a0기준').replace(/갱신 /, '갱신\u00a0'); },
  news: () => { const k = starred(), g = k.filter((r) => r.stance === '긍정').length, m = k.filter((r) => r.stance === '부정').length; return !k.length ? '최근 일주일에는 새로 실린 소식이 없습니다' : Math.abs(g - m) < 3 ? '최근 일주일에는 유리한 소식과 불리한 소식이 비슷했습니다' : `최근 일주일에는 메모리에 ${g > m ? '유리한' : '불리한'} 소식이 더 많았습니다`; },
  newscap: () => { const k = starred(), c = k.filter((r) => r.stance !== '긍정' && r.stance !== '부정').length, w = voiced(3, 8).length, L = [c && `어느 쪽도 아닌 소식 ${c}건`, w && `리더 발언 ${w}건`].filter(Boolean); return `점 하나가 소식 하나입니다.${L.length ? ` ${L.length > 1 ? `${josa(L[0], '과', '와')} ${L[1]}` : L[0]}은 그림에서 뺐습니다.` : ''}`; },
  earn: () => { const y = +one('head').year, a = op2(y - 1), z = op2(y), g = ((z[0] + z[1]) / (a[0] + a[1]) - 1) * 100; return `${y}년 영업이익은 ${y - 1}년보다 ${n(Math.abs(g), 0)}% ${g < 0 ? '줄어들' : '늘어날'} 전망입니다`; },
  opcap: () => `영업이익, 단위: 조 원. 증가율은 두 회사 합계입니다. 빗금은 증권사 전망의 평균(컨센서스)이며, 에프앤가이드 집계를 ${md(D('cons_view').map((x) => x.asof).sort().pop())}까지의 보도로 확인했습니다.`,
  nextq: () => { const c = D('cons_view').filter((r) => r.quarter); if (!c.length) return ''; const q = c[0].period, e = one('earnings', (r) => r.quarter === M.step(q, -1)), d = c.map((r) => r.op / e[`${r.co}_op`] - 1); return d.every((x) => x > .005) ? `${q[5]}분기 영업이익은 ${+M.step(q, -1)[5]}분기보다 ${n((c.reduce((a, r) => a + r.op, 0) / c.reduce((a, r) => a + e[`${r.co}_op`], 0) - 1) * 100, 0)}% 늘어날 전망입니다` : d.every((x) => x < -.005) ? `${q[5]}분기 영업이익은 ${+M.step(q, -1)[5]}분기보다 ${n((1 - c.reduce((a, r) => a + r.op, 0) / c.reduce((a, r) => a + e[`${r.co}_op`], 0)) * 100, 0)}% 줄어들 전망입니다` : `${q[5]}분기 영업이익 전망은 회사마다 엇갈립니다`; },
  nextqcap: () => { const c = D('cons_view').filter((r) => r.quarter), L = [['sec', /삼성전자.*실적/, A], ['hyn', /SK하이닉스.*실적/, B]].map(([, x, t]) => { const r = [...D('calendar')].filter((e) => x.test(e.event) && e.date >= asof().slice(0, 10)).sort(by('date'))[0]; return r ? `${t}는 ${md(r.date)}${r.certainty === '확정' ? '' : ' 무렵'}` : ''; }).filter(Boolean); return `단위: 조 원. 증가율은 두 회사 합계입니다.${L.length ? ` 발표일은 ${L.join(', ')}입니다.` : ''}`; },
  revh: () => { const g = D('rev_now').filter((r) => r.target === pick.rev), v = (pick.rev === '2028' ? g.filter((r) => r.co === 'sum') : g.filter((r) => r.co !== 'sum')).map((r) => r.chg), t = pick.rev.includes('Q') ? `${pick.rev[5]}분기 전망` : `${pick.rev}년 전망`; return v.every((x) => x > -1) ? `${t}은 가장 높았던 때와 거의 같습니다` : `${t}이 가장 높았던 때보다 ${range2(...(v.length > 1 ? v.map((x) => -x) : [-v[0], -v[0]]), '%')} 낮아졌습니다`.replace(/0~(\d+%)/, '최대 $1'); },
  stockh: () => { const h = one('head'), g = last(window.PAGE.gapdata().op), up = g ? g.v - 100 : 0, z = last(window.PAGE.gapdata().px).v - 100, w = z <= -44 && z >= -56 ? '주가는 절반으로 내렸습니다' : z < -3 ? `주가는 ${n(-z, 0)}% 내렸습니다` : z > 3 ? '주가도 올랐습니다' : '주가는 제자리입니다'; return up >= 3 ? `이익 전망은 올랐는데, ${w}` : up <= -3 ? (z < -3 ? '이익 전망과 주가가 함께 내리고 있습니다' : `이익 전망은 낮아졌는데, ${w}`) : `이익 전망은 그대로인데, ${w}`; },
  valh: () => { const v = D('valuation').filter((r) => r.period === pick.val).map((r) => r.per).sort((x, y) => x - y), t = {ttm: '최근 1년 순이익'}[pick.val] || `${pick.val}년 예상 순이익`; return `지금 주가는 ${t}의 ${n(v[0], 1)}~${n(last(v), 1)}배입니다`; },
  valcap: () => `${md(one('stock_now').asof)} 종가 기준`,
  g64h: () => { const v = g64r().filter((r) => r.c && r.s && r.c[4] && r.id >= '2026-09'), g = (r) => { const [a, z] = [r.s[4], r.s[5]].map((x) => Math.round((x / r.c[4] - 1) * 100)); return a === z ? `${s(a, 0)}%` : a > 0 ? `+${n(a, 0)}~${n(z, 0)}%` : `${s(a, 0)}~${s(z, 0)}%`; }, m = (r) => r.t.replace(/^\d{4}년 /, ''), a = v[0], z = last(v); return a === z ? `서버용 64GB 모듈의 현물가는 계약가와 ${g(a)} 차이입니다` : `서버용 64GB 모듈의 현물가와 계약가 차이는 ${m(a)} ${g(a)}, ${m(z)} ${g(z)}입니다`; },
  payhead: () => { const [a, c] = ['sec', 'hyn'].map(pay0); return `${a.years[0]}년에는 시가총액의 ${range2(a.part[0], c.part[0], '%')}를 돌려줄 전망입니다`; },
  paycap: () => `배당과 자사주를 합한 금액, 단위: 조 원. ${one('return_view').year}년은 회사 계획이고, 빗금은 지금 정책이 이어진다고 보고 계산한 값입니다.`,
  cycle: () => { const h = one('head'); return `고점 신호 ${h.total}개 가운데 ${h.on}개가 켜졌습니다`; },
  phaseh: () => { const c = one('phase_now'); return `D램 가격의 ${c.phase} 국면이 ${c.run}개월째 이어지고 있습니다`; },
  phaseaft: () => { const c = one('phase_now'), r = one('phase_stats', (x) => x.phase === c.phase), a = plus(r.sec_med), z = plus(r.hyn_med); return `과거 ${c.phase} 국면에서 6개월 뒤 주가는 ${a > 0 && z > 0 ? '두 회사 모두 올랐습니다' : a < 0 && z < 0 ? '두 회사 모두 내렸습니다' : '회사마다 방향이 달랐습니다'}`; },
  phasenote: () => { const v = D('phase_stats'); return `한국은행 D램 수출물가지수의 최근 3개월 변화율을 그 전 3개월과 비교해 국면을 나눕니다. 매월 말에 그 시점까지 발표된 자료만 썼습니다. 국면마다 ${Math.min(...v.map((r) => r.months))}~${Math.max(...v.map((r) => r.months))}개월, ${Math.min(...v.map((r) => r.episodes))}~${Math.max(...v.map((r) => r.episodes))}차례를 관측했습니다. 구간이 겹치므로 국면 사이의 차이를 비교하는 용도로만 보셔야 합니다.`; },
  price: () => { const r = one('rdimm_now'), L = ['module', 'dram_px'].map((k) => pxLast(k).chg), up = L.every((x) => x > .05), dn = L.every((x) => x < -.05), s0 = plus(r.chg4w); return up ? (s0 < 0 ? 'D램 현물가는 내리고, 계약가는 아직 오르고 있습니다' : 'D램 현물가와 계약가가 함께 오르고 있습니다') : dn ? (s0 > 0 ? 'D램 계약가는 내리지만, 현물가는 다시 오르고 있습니다' : 'D램 현물가와 계약가가 함께 내리고 있습니다') : `D램 현물가는 ${s0 < 0 ? '내리고' : '오르고'}, 계약가 지표는 엇갈리고 있습니다`; },
  pxcap: () => { const r = one('rdimm_now'), g = one('gap'), m = pxLast('module'); const d5 = one('spot_now', (x) => x.key === 'ddr5'), tl = one('spot_now', (x) => x.key === 'tlc'), D3 = [['서버용', r.date, wks(r)], ['DDR5', d5.date, wks(d5)], ['낸드', tl.date, wks(tl)]], same = new Set(D3.map((x) => x[2])).size === 1, by1 = [...new Set(D3.map((x) => `${x[1]}|${x[2]}`))].sort(), dt = by1.map((x) => `${josa(D3.filter((y) => `${y[1]}|${y[2]}` === x).map((y) => y[0]).join(', ').replace(/^([^,]+), ([^,]+)$/, (m, a, z) => `${josa(a, '과', '와')} ${z}`), '이', '가')} ${md(x.slice(0, 10))}${same ? '' : ` 가격을 ${x.slice(11)}주 전과`}`).join(', '); return `현물가는 ${dt}${same ? ` 가격을 ${wks(r)}주 전과` : ''} 비교했습니다. 계약가는 서버용이 ${pxMon(m)} 수출 지표를 전 분기와, 소비자용이 ${+g.month.slice(5)}월 가격을 전월과 비교했습니다.`; },
  rdimmh: () => { const r = one('rdimm_now'); return r.from_peak > -1 ? '서버용 D램 현물가가 확인한 값 가운데 가장 높습니다' : `서버용 D램 현물가는 ${md(r.peak_date)}보다 ${n(-r.from_peak, 0)}% 낮습니다`; },
  rdimmcap: () => `RDIMM 32GB, 단위: 달러. ${md(one('rdimm_now').date)}까지 보도로 확인한 값이며, 그 가운데 ${md(one('rdimm_now').peak_date)}이 가장 높습니다.${one('pxfact', (x) => x.id === 'rdimm') ? ` ${one('pxfact', (x) => x.id === 'rdimm').text}` : ''}`,
  dirh: () => { const k = pick.dir === 'dram' ? 'dram_px' : 'nand_px', v = pxRows(k).slice(-4), z = last(v), t = pick.dir === 'dram' ? 'D램' : '낸드', mx = Math.max(...v.map((r) => r.chg)); return z.chg > .05 ? (z.chg < mx / 2 ? `${t} 계약가 지표는 아직 오르지만, 오르는 폭이 크게 줄었습니다` : `${t} 계약가 지표가 계속 오르고 있습니다`) : z.chg < -.05 ? `${t} 계약가 지표가 내리기 시작했습니다` : `${t} 계약가 지표가 제자리입니다`; },
  dircap: () => { const z = pxLast(pick.dir === 'dram' ? 'dram_px' : 'nand_px'); return `전 분기 대비 변화율(%). ${+z.quarter[5]}분기는 ${pxMon(z)}까지의 값입니다. 서버용만 따로 집계한 지표가 아니어서 방향만 봅니다.`; },
  mixnote: () => { const [a, c] = ['sec', 'hyn'].map(pay0), k = one('rates', (r) => r.id === 'kr10'); return `${a.year + 1}년 이후 ROE는 사업에서 해마다 지금 주가에 담긴 만큼(${A} ${n(a.biz, 0)}조 원, ${B} ${n(c.biz, 0)}조 원) 벌고, 남은 현금에서는 세후 연 ${n(window.MMval.keep(D('rates')))}%의 이자가 나온다고 보고 계산했습니다. 주가 계산 화면의 ‘돌려받지 않음’과 같은 가정입니다. 필요한 순이익에는 과거 평균 요구수익률(${A} ${n(a.rate)}%, ${B} ${n(c.rate)}%)을 썼습니다. 국고채 10년 금리는 ${n(k.value, 2)}%입니다(${md(k.asof)}, 한국은행).`; },
  conspx: () => { if (pick.cpx === 'nand') { const t = one('spot_now', (r) => r.key === 'tlc'); return `낸드 현물가는 ${wks(t)}주 동안 ${n(Math.abs(t.chg4w), 0)}% ${t.chg4w < 0 ? '내렸습니다' : '올랐습니다'}`; } const g = one('gap'); return Math.abs(g.pct) < .05 ? 'PC용 D램의 현물가와 계약가가 같습니다' : `PC용 D램 현물가가 계약가보다 ${n(Math.abs(g.pct))}% ${g.pct < 0 ? '낮습니다' : '높습니다'}`; },
  conscap: () => (pick.cpx === 'nand' ? `512Gb 웨이퍼 현물가(${md(one('spot_now', (r) => r.key === 'tlc').date)})와 128Gb 계약가, 단위: 달러. 두 제품은 용량이 달라 방향만 비교합니다.` : `DDR5 16Gb, 단위: 달러. 현물가는 ${md(one('gap').date)}, 계약가는 ${+one('gap').month.slice(5)}월까지의 값입니다.`),
  consnote2: () => (pick.cpx === 'nand' ? T.nandnote() : T.spotnote()),
  consay: () => (pick.cpx === 'nand' ? '두 가격 모두 서버용이 아닌 제품의 시세이므로, 기업용 SSD의 가격과는 다르게 움직일 수 있습니다.' : one('gap').pct < 0 ? '현물가가 계약가 아래에 머물면 구매사가 다음 협상에서 가격 인하를 요구할 근거가 생깁니다.' : '현물가가 계약가보다 높으면 공급사가 다음 협상에서 가격을 지키기 쉽습니다.'),
  fcnow: () => { const q = M.step(lastDone(), 2), f = (k) => one('usefc', (r) => r.item === k && r.quarter === q), a = f('dram') || f('srv'), z = f('nand'), w = (r) => (r.lo >= 0 ? 1 : r.hi <= 0 ? -1 : 0); if (!a || !z) return `${Q(q)} 계약가 전망입니다`; const x = w(a), y = w(z); return x > 0 && y > 0 ? `${Q(q)}에는 D램과 낸드 계약가가 모두 오를 전망입니다` : x > 0 && y <= 0 ? `${Q(q)} 계약가는 D램이 오르고 낸드는 ${y < 0 ? '내릴' : '제자리일'} 전망입니다` : x < 0 && y < 0 ? `${Q(q)}에는 D램과 낸드 계약가가 모두 내릴 전망입니다` : `${Q(q)} 계약가는 제품마다 방향이 다를 전망입니다`; },
  fccap: () => { const q = M.step(lastDone(), 2), p = M.step(q, -1); return `전 분기 대비 계약가 변화율(%). 진한 막대가 ${Q(q)}, 옅은 막대가 ${p[5]}분기 전망입니다. 트렌드포스 등 조사업체의 발표를 보도한 값입니다.`; },
  export: () => { const r = one('cust_now'), k = 1 + r.yoy / 100; return r.yoy < 0 ? `${+r.month.slice(5)}월 메모리 수출은 1년 전보다 ${n(-r.yoy, 0)}% 줄었습니다` : k < 1.5 ? `${+r.month.slice(5)}월 메모리 수출은 1년 전보다 ${n(r.yoy, 0)}% 늘었습니다` : `${+r.month.slice(5)}월 메모리 수출은 1년\u00a0전의 ${n(k)}배입니다`; },
  itemh: () => { const v = D('cust_items').filter((r) => !r.group), d = v.filter((r) => ['dram', 'module'].includes(r.key)).reduce((t, r) => t + r.share, 0); return `D램 칩과 모듈이 메모리 수출의 ${n(d, 0)}%를 차지합니다`; },
  itemcap: () => { const c = one('cust_now'); return `관세청이 집계한 ${ym(c.month)} 수출액(억 달러)과 1년 전 대비 증가율입니다. HBM·복합칩 가운데 HBM은 ${n(c.hbm_usd, 0)}억 달러로 추정하며, 1년 전보다 ${n(Math.abs(c.hbm_yoy), 0)}% ${c.hbm_yoy < 0 ? '줄었습니다' : '늘었습니다'}.`; },
  semih: () => { const r = one('export_now'); return `${+r.month.slice(5)}월 ${r.span} 반도체 수출은 1년 전보다 ${grewOf(r.yoy)}`; },
  pvh: () => { const r = one('exp_pv_now'), t = r.price + r.volume, k = r.price / t; return t <= 0 ? '이번 분기 수출은 전 분기보다 줄었습니다' : k > .6 ? '이번 분기 수출은 주로 가격이 올라서 늘었습니다' : k < .4 ? '이번 분기 수출은 주로 물량이 늘어서 증가했습니다' : '이번 분기 수출은 가격과 물량이 절반씩 끌어올렸습니다'; },
  scalecap: () => { const m = Object.fromEntries(D('house_mid').map((r) => [r.key, r.count])); return `D램 증가율 전망의 중앙값입니다. 숫자로 공개한 기관만 집계했습니다(수요 ${range2(m.d27, m.d28, '곳')}, 공급 ${range2(m.s27, m.s28, '곳')}).${D('houses').some((r) => ['s27', 'd27', 's28', 'd28'].some((k) => num(r[k]) && r[`${k}t`])) ? ' ‘20%대 중반’은 25%, ‘최대 20%’는 20%로 넣었습니다.' : ''}`; },
  capexh: () => { const c = last(D('capex_sum')), k = 1 + c.yoy / 100; return Math.abs(k - Math.round(k)) < .06 && k > 1.5 ? `빅테크 ${c.count}곳의 투자는 1년 전의 ${['', '', '두', '세', '네', '다섯'][Math.round(k)] || n(k, 0)}\u00a0배로 늘었습니다` : `빅테크 ${c.count}곳의 투자는 1년 전보다 ${grewOf(c.yoy)}`; },
  ocfh: () => { const f = one('fund_now'); return f.ratio > 100 ? '빅테크는 번 현금보다 더 많은 돈을 투자하고 있습니다' : `빅테크는 번 현금의 ${n(f.ratio, 0)}%를 투자하고 있습니다`; },
  ocfcap: () => { const f = one('fund_now'), u = (k) => (one('capexocf', (r) => r.id === k) || {}).url; return [`${f.period} 영업으로 번 현금과 비교한 설비투자(%). ${f.n}곳을 합하면 1년 전에는 ${n(f.prev, 0)}%였습니다. 출처: `, link('뉴스핌', u('total')), ', ', link('스페이스X 발표문', u('spcx')), '.']; },
  invh: () => { const r = one('inventory_now'); return r.gap > 0 ? '재고가 출하보다 빠르게 늘고 있습니다' : '출하가 재고보다 빠르게 늘고 있습니다'; },
  invcap: () => `1년 전 대비 증가율의 3개월 평균(%), ${ym(one('inventory_now').month)}까지. 국가데이터처의 전자부품·컴퓨터 업종 지수입니다. 색을 칠한 부분은 재고가 더 빠르게 늘어난 기간입니다.`,
  hbmh: () => { const r = one('hbm_chg'); return r.ratio1 < 97 ? `같은 웨이퍼로 만들면 HBM 매출은 ${r.year}년에도 범용 D램보다 적습니다` : `${r.year}년에는 같은 웨이퍼로 HBM이 범용 D램만큼 벌 전망입니다`; },
  hbmcap: () => { const r = one('hbmecon'); return ['웨이퍼 한 장에서 나오는 매출을 범용 D램을 100으로 놓고 비교했습니다. 가격은 유진투자증권이 추정한 삼성전자 제품 기준입니다(', link(`서울경제, ${md(r.asof)}`, r.url), ').']; },
  hbmfacth: () => { const r = one('hbmfacts', (x) => x.id === '1'); return r ? `HBM 시장은 ${/\d{4}년/.exec(r.value) ? /\d{4}년/.exec(r.value)[0] : '내년'}에 크게 커질 전망입니다` : 'HBM의 가격과 세대별 비중입니다'; },
  hbmwho: () => { if (pick.hwho === 'sell') { const f = D('sharefc').filter((r) => r.product === 'hbm' && r.sec).sort(by('period')), z = last(f), v = [['sec', A], ['hyn', B], ['mu', '마이크론']].sort((x, y) => z[y[0]] - z[x[0]]); return `${z.period} HBM 출하량은 ${josa(v[0][1], '이', '가')} 가장 많을 전망입니다`; } const v = [...D('hbmdemand')].sort(by('order')), dn = v.reduce((a, r) => (r.y2027 - r.y2026 < a.y2027 - a.y2026 ? r : a)), up = v.reduce((a, r) => (r.y2027 - r.y2026 > a.y2027 - a.y2026 ? r : a)); return `HBM 수요에서 ${dn.name} 비중은 낮아지고 ${up.name} 비중은 높아질 전망입니다`; },
  hbmwhocap: () => (pick.hwho === 'sell' ? '전체 HBM 출하량에서 차지하는 비중(%), 카운터포인트리서치 전망' : `전체 HBM 수요에서 차지하는 비중(%), ${one('hbmdemand').source} 전망`),
  share: () => { const v = D('share_now'), g = new Map(); [['dram', 'D램'], ['nand', '낸드'], ['hbm', 'HBM']].forEach(([p, t]) => { const r = v.filter((x) => x.product === p).sort((x, y) => y.value - x.value), m = r[0].value === r[1].value ? `${MK[r[0].maker]}와 ${MK[r[1].maker]}` : MK[r[0].maker]; g.set(m, [...(g.get(m) || []), t]); }); return `${[...g].map(([m, t]) => `${josa(t.join('과 ').replace('낸드과', '낸드와'), '은', '는')} ${josa(m, '이', '가')}`).join(', ')} 1위입니다`; },
  wafercap: () => { const q = one('share_now', (r) => r.product === pick.prod).quarter; return `칩 하나가 매출 점유율 1%입니다. ${Q(q)}, 카운터포인트리서치 집계를 보도한 값이며 작은 숫자는 1년 전과의 차이입니다.`; },
  shareline: () => { const t = {dram: 'D램', nand: '낸드', hbm: 'HBM'}[pick.prod], v = D('share_now').filter((r) => r.product === pick.prod && num(r.chg)), u = v.reduce((a, r) => (r.chg > a.chg ? r : a), v[0]), d = v.reduce((a, r) => (r.chg < a.chg ? r : a), v[0]); return u.chg > 0 ? `${t}에서는 1년 동안 ${MK[u.maker]}의 몫이 가장 많이 늘었습니다` : d.chg < 0 ? `${t}에서는 1년 동안 ${MK[d.maker]}의 몫이 가장 많이 줄었습니다` : `${t} 점유율은 1년 전과 비슷합니다`; },
  sharecap: () => `${{dram: 'D램', nand: '낸드', hbm: 'HBM'}[pick.prod]} 분기별 매출 점유율(%)`,
  fabhead: () => { const w = D('fab_view').filter((r) => r.kind === 'wafer'), y = nextY(); return `새 공장 ${w.length}곳 가운데 ${y}년까지 수율이 안정될 곳은 ${w.filter((r) => r.done && r.done <= `${y}-12`).length}곳입니다`; },
  fabcap: () => '그림 하나가 새 웨이퍼 공장 한 곳이고, 수율이 안정되는 해에 놓았습니다. HBM 패키징 공장은 뺐습니다.',
  fabline: () => { const k = pick.fab, main = ['sec', 'hyn', 'mu'], v = D('fab_view').filter((r) => r.quarter && r.done && (k === 'all' || (k === 'etc' ? !main.includes(r.co) : r.co === k))).sort(by('done')), z = v.find((r) => r.done >= asof().slice(0, 7)) || v[0], nm = k === 'all' ? '새 공장' : k === 'etc' ? '그 외 업체의 새 공장' : `${FAB[k]}의 새 공장`; return z ? `${nm} 가운데 ${z.name}${josa(z.name.replace(/\([^)]*\)$/, ''), '이', '가').slice(-1)} 가장 먼저 안정됩니다` : `${nm}의 일정입니다`; },
  caph: () => { const v = D('capadd_view'), r = v[Math.min(pick.capi, v.length - 1)]; return `${r.year}년 ${r.product} 생산능력은 ${josa(r.items[0].name, '이', '가')} 가장 많이 늘릴 전망입니다`; },
  payrulesay: () => { const f = (k) => { const v = window.MMval.path(window.MMval.all(k)).find((y) => y.own), r = pay0(k); return {y: v.year, d: v.ni / 4, p: (v.ni / 4 / r.own[0]) * 100}; }, a = f('sec'), c = f('hyn'), t = D('payrule').some((r) => /자사주의 취득 금액/.test(r.note)); return `${a.y}년 순이익 전망의 25%는 ${A} ${n(a.d, 0)}조 원, ${B} ${n(c.d, 0)}조 원이고, 지금 정책으로 계산한 환원 금액의 ${n(a.p, 0)}%와 ${n(c.p, 0)}%에 해당합니다.${t ? ' 2027년부터는 없앤 자사주의 취득 금액도 더해 판정하므로, 배당만으로 이 금액을 채우지 않아도 분리과세 요건을 맞출 수 있습니다.' : ''}`; },
});
const grewOf = (v) => `${n(Math.abs(v), 0)}% ${v < 0 ? '줄었습니다' : '늘었습니다'}`;

// ---------- 큰 그림(보드) ----------
// 사이클의 위치: 최근 3개월 변화율을 이번 상승기나 하락기의 최고치와 비교해 물결 위의 각도로 바꾼다
const phasePos = () => {
  const runs = []; D('cycle').forEach((r) => { const w = r.phase.slice(0, 2), l = last(runs); if (l && l.w === w) l.v.push(r); else runs.push({w, v: [r]}); }); runs.forEach((x) => { x.top = Math.max(...x.v.map((r) => Math.abs(r.chg3))); });
  const run = last(runs), old = runs.slice(0, -1).filter((x) => x.w === run.w && x.v.length > 3).map((x) => x.top).sort((x, y) => x - y), ref = old.length ? old[Math.floor(old.length / 2)] : run.top, k = (r, a) => Math.max(6, Math.min(83, (Math.acos(Math.min(1, Math.abs(r.chg3) / (a || 1))) * 180) / Math.PI));
  const at = (r) => ({'상승 가속': -k(r, Math.max(run.top, ref)), '상승 둔화': k(r, run.top), '하락 가속': 180 - k(r, Math.max(run.top, ref)), '하락 둔화': 180 + k(r, run.top)})[r.phase], now = last(run.v);
  return {phase: now.phase, t: at(now), month: now.month, trail: run.v.slice(-7, -1).filter((r) => r.phase === now.phase).map(at)};
};
const fabIcon = 'M0 19V7.4L5.4 3.6v3.8l5.4-3.8v3.8l5.4-3.8V19z';
Object.assign(V, {
  wave(box) {
    const p = phasePos(), N = ['상승 가속', '상승 둔화', '하락 가속', '하락 둔화'], k = N.indexOf(p.phase), wide = box.clientWidth >= 480, slim = box.clientWidth < 340, f = frame(box, wide ? 262 : slim ? 210 : 196, `D램 가격 사이클에서 지금은 ${p.phase} 구간입니다.`), top = 50, bot = f.h - (slim ? 56 : 40);
    const X = (t) => 3 + ((t + 90) / 360) * (f.w - 6), Y = (t) => (top + bot) / 2 - (Math.sin((t * Math.PI) / 180) * (bot - top)) / 2, path = (a, z) => Array.from({length: 73}, (_, i) => a + ((z - a) * i) / 72).map((t, i) => `${i ? 'L' : 'M'}${X(t).toFixed(1)},${Y(t).toFixed(1)}`).join('');
    N.forEach((t, i) => { const a = -90 + i * 90, z = a + 90, on = i === k, [q, w] = t.split(' '), cx = (X(a) + X(z)) / 2; f.g.append(G('path', {d: `${path(a, z)}L${X(z).toFixed(1)},${bot + 9}L${X(a).toFixed(1)},${bot + 9}Z`, class: `wf${on ? ' on' : ''}`})); f.g.append(text(cx, bot + 30, f.w >= 340 ? t : q, 'middle', on ? 'k on' : '')); if (f.w < 340) f.g.append(text(cx, bot + 46, w, 'middle', on ? 'k on' : '')); });
    [0, 90, 180].forEach((t) => f.g.append(G('line', {x1: X(t), x2: X(t), y1: Y(t) + 2, y2: bot + 9, class: 'wv'})));
    f.g.append(G('path', {d: path(p.t, 270), class: 'wl next'}), G('path', {d: path(-90, p.t), class: 'wl'}), ...p.trail.map((t, i) => G('circle', {cx: X(t), cy: Y(t), r: 2.6, class: 'wt', style: `opacity:${(.25 + (.5 * i) / Math.max(1, p.trail.length)).toFixed(2)}`})));
    const cx = X(p.t), cy = Y(p.t), t = `지금(${+p.month.slice(5)}월)`, w = tw(t) + 20, lx = Math.max(w / 2 + 2, Math.min(f.w - w / 2 - 2, cx)); f.g.append(G('circle', {cx, cy, r: 15, class: 'wh'}), G('circle', {cx, cy, r: 8, class: 'wd'}), G('path', {d: `M${cx - 5} ${cy - 21}h10l-5 6z`, class: 'wp'}), G('rect', {x: lx - w / 2, y: cy - 46, width: w, height: 26, rx: 13, class: 'wp'}), text(lx, cy - 28.5, t, 'middle', 'wn'));
  },
  pips(box) {
    const S = D('signals'); box.replaceChildren(...['고점', '저점'].map((g) => { const v = S.filter((r) => r.grp === g), on = v.filter((r) => r.on).length, e = E('button', {type: 'button', class: 'pip', 'aria-label': `${g} 신호 ${v.length}개 가운데 ${on}개가 켜졌습니다. 자세히 보기`}, E('span', '', `${g} 신호`), b(String(on), E('i', '', `/${v.length}`)), E('span', {class: 'pd', 'aria-hidden': 'true'}, v.map((r, i) => E('i', i < on ? 'on' : '')))); e.addEventListener('click', () => { pick.sig = g; pick.chip = ''; go('cycle'); }); return e; }));
  },
  // 하루에 한 칸씩, 유리한 소식은 위로, 불리한 소식은 아래로 쌓는다
  newsdots(box) {
    const v = starred(), t0 = Date.parse(`${asof().slice(0, 10)}T00:00:00Z`), days = Array.from({length: 8}, (_, i) => new Date(t0 - (7 - i) * 864e5).toISOString().slice(0, 10)), of = (d, k) => v.filter((r) => r.date === d && r.stance === k), up = days.map((d) => of(d, '긍정')), dn = days.map((d) => of(d, '부정')), sumOf = (a) => a.reduce((t, x) => t + x.length, 0);
    const w0 = Math.max(250, box.clientWidth), ml = 56, W = (w0 - ml) / 8, per = W >= 44 ? 3 : 2, R = Math.min(w0 >= 480 ? 7.4 : 6, W / per / 2 - 1.2), st = R * 2 + 2.4, rows1 = (a) => Math.max(1, Math.ceil(Math.max(0, ...a.map((x) => x.length)) / per)), hu = Math.max(48, rows1(up) * st + 8), hd = Math.max(50, rows1(dn) * st + 8), h = hu + hd + 30, f = frame(box, h, `유리한 소식 ${sumOf(up)}건, 불리한 소식 ${sumOf(dn)}건`);
    f.g.append(G('line', {class: 'zl', x1: 0, x2: f.w, y1: hu, y2: hu}), text(0, Math.max(14, hu / 2 - 4), '유리', 'start', 'upt'), text(0, Math.max(34, hu / 2 + 17), String(sumOf(up)), 'start', 'big'), text(0, hu + Math.max(17, hd / 2 - 6), '불리', 'start', 'dnt'), text(0, hu + Math.max(38, hd / 2 + 15), String(sumOf(dn)), 'start', 'big'));
    days.forEach((d, i) => { const cx = ml + W * (i + .5), put1 = (a, s0, c) => a.forEach((r, j) => { const e = G('circle', {cx: cx + ((j % per) - (Math.min(per, a.length) - 1) / 2) * st, cy: hu + s0 * (R + 5 + Math.floor(j / per) * st), r: R, class: c}); hover(e, () => [r.title, `${r.outlet}, ${md(r.date)}`]); f.g.append(e); }); put1(up[i], -1, 'nu'); put1(dn[i], 1, 'nd'); f.g.append(text(cx, h - 6, d === kstDay() ? '오늘' : `${+d.slice(8)}일`, 'middle', i === 7 ? 'k' : '')); });
  },
  opbars(box) {
    const L = ['sec', 'hyn'].map((co) => new Map(yearly(co).map((r) => [r.year, r]))), ys = [...L[0].keys()].filter((y) => L[1].has(y)).slice(-5);
    cols(box, {h: box.clientWidth >= 480 ? 262 : 222, noax: true, ticks: [0, Math.max(...L.flatMap((m) => ys.map((y) => m.get(y).op)))], lab: 'all', pad: .9, max: 104, names: [A, B], c: [C.a, C.b], fl: (x) => n(x, 0), ft: (x) => `${n(x)}조 원`, label: '두 회사의 연도별 영업이익', rows: ys.map((y) => ({x: `${y}년`, v: L.map((m) => m.get(y).op), g: !L[0].get(y).real, t: `${y}년 영업이익${L[0].get(y).real ? '' : ' 전망'}`}))});
  },
  paybars(box) {
    const L = COS.map(([co]) => { const r = one('return_view', (x) => x.co === co), p = pay0(co); return {cap: r.cap, y: r.year, v: [...D('payhist').filter((x) => x.co === co).sort(by('year')).slice(-1).map((x) => [x.year, x.div + x.buy]), [r.year, (r.lo + r.hi) / 2], ...p.years.map((y, i) => [y, p.own[i], 1])]}; });
    cols(box, {h: box.clientWidth >= 480 ? 262 : 222, noax: true, ticks: [0, Math.max(...L.flatMap((x) => x.v.map((y) => y[1])))], lab: 'all', pad: .86, max: 110, names: [A, B], c: [C.a, C.b], fl: (x) => n(x, 0), label: '두 회사의 연도별 주주환원 금액', rows: L[0].v.map(([y, , g], i) => ({x: `${y}년`, v: L.map((x) => x.v[i][1]), g, t: `${y}년 주주환원${g ? ' 전망' : y === L[0].y ? ' 계획' : ''}`, tip: L.map((x, j) => [COS[j][1], `${n(x.v[i][1])}조 원(시가총액의 ${n((x.v[i][1] / x.cap) * 100)}%)`])}))});
  },
  // 신호판: 칩 하나가 신호 하나이고, 누르면 아래에 값과 기준이 나온다
  chips(box) {
    const S = [...D('signals')].sort(by('order')), N = {T1: '수출가격 둔화', T2: '현물가 역전', T3: '현물가 급락', T4: 'D램 계약가', T5: '낸드 계약가', T6: '재고 증가', T7: '장비투자 급증', T8: '빅테크 투자', T9: '착공 감소', T10: '실적 전망', B1: '수출가격 둔화', B2: '현물가 반등', B3: '현물가 역전', B4: '재고 완화', B5: '장비투자 감소', B6: '주가 하락률', B7: '저점 PBR'}, y0 = window.PAGE.stamp.year(asof()), since = (d) => `${d.slice(0, 4) === y0 ? '' : `${d.slice(0, 4)}년 `}${+d.slice(5, 7)}월${d.length === 7 ? '' : ` ${+d.slice(8, 10)}일`}부터`;
    const of = (g) => S.filter((r) => r.grp === g), cnt = (g) => `${of(g).filter((r) => r.on).length}/${of(g).length}`, v = of(pick.sig), on = v.filter((r) => r.on), cur = v.find((r) => r.id === pick.chip) || [...on].sort((x, y) => (String(x.since) < String(y.since) ? 1 : -1))[0] || v[0];
    const sg = chooser(box, 'chips', '신호의 종류', ['고점', '저점'].map((g) => [g, `${g} 신호 ${cnt(g)}`]), 'sig'), side = E('div', {class: 'cd', 'aria-live': 'polite'}), chipsE = v.map((r) => { const [p, q] = (N[r.id] || r.name.slice(0, 9)).split(' '), e = E('button', {type: 'button', class: `chip${r.on ? ' on' : ''}`, 'aria-label': `${r.name}, ${r.on ? '켜짐' : '꺼짐'}`}, p, E('br'), q || ''); e.addEventListener('click', () => { pick.chip = r.id; show(r); }); return [r, e]; });
    const show = (r) => { chipsE.forEach(([x, e]) => e.setAttribute('aria-pressed', String(x === r))); side.replaceChildren(E('p', 'cn', b(r.name), E('span', `lamp${r.on ? ' on' : ''}`, r.on ? `켜짐${r.since ? `, ${since(r.since)}` : ''}` : '꺼짐')), E('p', 'cvv', sigVal(r)), E('p', 'cr', `켜지는 기준: ${r.rule}`)); };
    box.replaceChildren(sg, E('div', {class: `mod n${v.length}`}, chipsE.map((x) => x[1])), side); show(cur);
  },
  // 품목 네 가지의 현물가와 계약가 방향
  pxboard(box) {
    const r = one('rdimm_now'), sp = (k) => one('spot_now', (x) => x.key === k), g = one('gap'), c = last(D('contract_chg').filter((x) => num(x.nand))), way = (v) => (v > .05 ? 'up' : v < -.05 ? 'dn' : 'no');
    const line = (t, v, p) => E('p', '', E('span', '', t), num(v) ? E('b', way(v), E('i', {'aria-hidden': 'true'}), E('span', 'sr', way(v) === 'up' ? '상승 ' : way(v) === 'dn' ? '하락 ' : '보합 '), `${s(v)}%`) : E('em', '', '공개 자료 없음'), p ? sm(p) : ''), cell = (h, u, a, z) => E('div', 'px4', E('h3', '', h, sm(u)), a, z);
    const d5 = sp('ddr5'), tl = sp('tlc'), m = pxLast('module'), nd = pxLast('nand_px');
    box.replaceChildren(E('div', 'quad', cell('서버용 D램', 'RDIMM 32GB', line('현물가', r.chg4w, `${n(r.price, 0)}달러`), line('계약가', m.chg, '모듈 수출 단가')), cell('서버용 낸드', '기업용 SSD', line('현물가', null), line('계약가', nd.chg, '낸드 수출물가')), cell('소비자용 D램', 'DDR5 16Gb', line('현물가', d5.chg4w, `${n(d5.price, 2)}달러`), line('계약가', g.mom, `${n(g.contract, 2)}달러`)), cell('소비자용 낸드', '512Gb 웨이퍼', line('현물가', tl.chg4w, `${n(tl.price, 2)}달러`), line('계약가', c.nand, '128Gb 기준'))));
  },
  // 수요와 공급 가운데 더 빨리 느는 쪽으로 기우는 저울
  scales(box) {
    const m = Object.fromEntries(D('house_mid').map((r) => [r.key, r.median])), v1 = (v) => +n(v).replace('−', '-').replace(/,/g, ''), wide = box.clientWidth >= 480;
    box.replaceChildren(E('div', 'scl', ['27', '28'].map((y) => { const d = m[`d${y}`], q = m[`s${y}`], g = v1(d) - v1(q), W = 160, H = 150, cx = W / 2, cy = 104, L = 50, a = (Math.max(-13, Math.min(13, g * 2.4)) * Math.PI) / 180, e = G('svg', {viewBox: `0 0 ${W} ${H}`, 'aria-hidden': 'true'}), end = (sg) => [cx + sg * L * Math.cos(a), cy - sg * L * Math.sin(a) * -1 * -1];
      const lx = cx - L * Math.cos(a), ly = cy + L * Math.sin(a), rx = cx + L * Math.cos(a), ry = cy - L * Math.sin(a), bh = (v) => Math.max(10, v * 1.75), blk = (x, y0, v, c, t) => [G('rect', {x: x - 23, y: y0 - bh(v) - 3, width: 46, height: bh(v), rx: 5, class: c}), text(x, y0 - bh(v) - 10, `${s(v)}%`, 'middle', 'k'), text(x, y0 - 3 - bh(v) / 2 + 4.5, t, 'middle', `bt ${c}t`)];
      e.append(G('path', {d: `M${cx} ${cy + 2}l13 30h-26z`, class: 'sf'}), G('line', {x1: cx - 30, x2: cx + 30, y1: cy + 32, y2: cy + 32, class: 'sg'}), G('line', {x1: lx - (23 * Math.cos(a)), y1: ly + 23 * Math.sin(a), x2: rx + 23 * Math.cos(a), y2: ry - 23 * Math.sin(a), class: 'sb'}), ...blk(lx, ly, d, 'dem', '수요'), ...blk(rx, ry, q, 'sup', '공급'));
      return E('figure', '', E('figcaption', '', `20${y}년`), e, E('p', '', Math.abs(g) < .05 ? '같은 속도로 늘어납니다' : [`${g > 0 ? '수요가' : '공급이'} `, b(`${n(Math.abs(g))}%포인트`), ' 더 빠릅니다'])); })));
  },
  // 웨이퍼 한 장의 매출을 칩을 쌓은 높이로 그린다
  hbmstack(box) {
    const h = one('hbm_chg'), v = [['범용 D램', `${h.year}년 전망`, 100, 'c'], ['HBM', `${h.year - 1}년`, h.ratio0, 'h'], ['HBM', `${h.year}년 전망`, h.ratio1, 'h n']], wide = box.clientWidth >= 480, f = frame(box, wide ? 286 : 244, v.map((x) => `${x[0]} ${x[1]} ${n(x[2], 0)}`).join(', ')), W = f.w / 3, u = 5, H = (f.h - 92) / (Math.max(...v.map((x) => x[2])) / u), w = Math.min(92, W * .62), dx = 13, dy = 9, base = f.h - 46;
    v.forEach(([t, y, x, c], i) => { const k = Math.max(1, Math.round(x / u)), x0 = W * (i + .5) - (w + dx) / 2, top = base - k * H; f.g.append(G('path', {d: `M${x0} ${top}l${dx} ${-dy}h${w}l${-dx} ${dy}z`, class: `st ${c}`}), G('path', {d: `M${x0 + w} ${top}l${dx} ${-dy}v${k * H}l${-dx} ${dy}z`, class: `ss ${c}`}));
      for (let j = 0; j < k; j++) f.g.append(G('rect', {x: x0, y: base - (j + 1) * H, width: w, height: H - 1.6, class: `sd ${c}`})); f.g.append(text(x0 + (w + dx) / 2, top - dy - 9, n(x, 0), 'middle', 'big'), text(W * (i + .5), base + 21, t, 'middle', 'k'), text(W * (i + .5), base + 39, y, 'middle')); });
  },
  // 웨이퍼 한 장에 칩 100개를 놓고 회사별 점유율만큼 색을 칠한다
  wafermap(box) {
    const P3 = [['dram', 'D램'], ['nand', '낸드'], ['hbm', 'HBM']], v = D('share_now').filter((r) => r.product === pick.prod).sort((x, y) => y.value - x.value), col = {sec: 'w1', hyn: 'w2', mu: 'w3', kiox: 'w3'}, rest = Math.round(100 - v.reduce((t, r) => t + r.value, 0)), L = [...v.map((r) => [MK[r.maker], Math.round(r.value), col[r.maker] || 'w4', r.chg]), ...(rest > 0 ? [['그 외', rest, 'w5', null]] : [])];
    const sg = E('div', {class: 'seg', role: 'group', 'aria-label': '제품'}); seg(sg, P3, 'prod', () => { again(box, 'wafermap')(); ['shareline', 'sharecap', 'wafercap'].forEach(say); draw('sharelines'); });
    const NX = 11, NY = 12, cells = []; for (let x = 0; x < NX; x++) for (let y = 0; y < NY; y++) cells.push([x, y, ((x - 5) * 1.1) ** 2 + (y - 5.5) ** 2]); const use = cells.sort((p, q) => p[2] - q[2]).slice(0, 100).sort((p, q) => p[0] - q[0] || p[1] - q[1]), cw = 15.4, ch = 14, S = 200, g = G('svg', {viewBox: `0 0 ${S} ${S}`, role: 'img', 'aria-label': L.map(([t, x]) => `${t} ${x}%`).join(', ')}); let i = 0;
    g.append(G('path', {d: `M${S / 2 - 6} ${S - 4.2}a96 96 0 1 1 12 0l-6 -5z`, class: 'wb'})); L.forEach(([t, k, c]) => { for (let j = 0; j < k && i < 100; j++, i++) { const [x, y] = use[i]; g.append(G('rect', {x: S / 2 + (x - 5) * cw - cw / 2 + .9, y: S / 2 + (y - 5.5) * ch - ch / 2 + .9, width: cw - 1.8, height: ch - 1.8, rx: 1.6, class: c})); } });
    box.replaceChildren(sg, E('div', 'wfr', g, E('ul', '', L.map(([t, x, c, d]) => E('li', '', E('i', {class: c, 'aria-hidden': 'true'}), E('span', '', t), b(`${x}%`), num(d) ? sm(d === 0 ? '같음' : P(d, 0, '%p')) : sm(''))))));
  },
  // 공장 그림 하나가 새 공장 한 곳이다. 수율이 안정되는 해에 놓는다
  fabmap(box) {
    const v = D('fab_view').filter((r) => r.kind === 'wafer'), y1 = nextY(), y0 = Math.min(y1, ...v.filter((r) => r.done).map((r) => +r.done.slice(0, 4))), ys = [...Array.from({length: 5}, (_, i) => y0 + i), 0], of = (y) => v.filter((r) => (y ? r.done && +r.done.slice(0, 4) === y : !r.done || +r.done.slice(0, 4) > ys[4])).sort((p, q) => ['sec', 'hyn', 'mu'].indexOf(q.co) - ['sec', 'hyn', 'mu'].indexOf(p.co)), cl = (c) => ({sec: 'f1', hyn: 'f2', mu: 'f3'})[c] || 'f4';
    const wide = box.clientWidth >= 480, w0 = Math.max(250, box.clientWidth), W = w0 / 6, sc = Math.min(wide ? 1.75 : 1.35, (W - 10) / 36), per = 2, rows1 = Math.ceil(Math.max(...ys.map((y) => of(y).length)) / per), rh = 24 * sc, h = rows1 * rh + 62, f = frame(box, h, ys.map((y) => `${y ? `${y}년` : '이후나 미정'} ${of(y).length}곳`).join(', '));
    ys.forEach((y, i) => { const a = of(y), cx = W * (i + .5), hot = y && y <= y1; if (hot) f.g.append(G('rect', {x: W * i + 3, y: 2, width: W - 6, height: h - 4, rx: 12, class: 'fh0'})); a.forEach((r, j) => { const e = G('g', {transform: `translate(${(cx + ((j % per) - (Math.min(per, a.length) - 1) / 2) * 18.4 * sc - 8.1 * sc).toFixed(1)} ${(h - 58 - (Math.floor(j / per) + .75) * rh).toFixed(1)}) scale(${sc.toFixed(3)})`, class: cl(r.co)}, G('path', {d: fabIcon})); hover(e, () => [r.name, [[FAB[r.co] || r.co, r.product], ['수율 안정', r.quarter ? Q(r.quarter) : '미정']]]); f.g.append(e); });
      f.g.append(text(cx, h - 32, `${a.length}곳`, 'middle', 'k'), text(cx, h - 13, y ? `${y}년` : '이후·미정', 'middle', hot ? 'k on' : '')); });
    box.append(E('div', 'leg', [[A, 'f1'], [B, 'f2'], ['마이크론', 'f3'], ['그 외', 'f4']].map(([t, c]) => E('span', '', E('i', c), t))));
  },

  // ---------- 서버용 64GB 모듈: 언론이 보도한 값만 적는다 ----------
  g64(box) {
    const v = (r, k) => { const x = r[k]; return x ? [link(x[0], x[3]), sm(`${x[1]}${x[1] ? ', ' : ''}${x[2]}`)] : E('span', 'no', '–'); };
    const L = g64r(); // 넓은 화면에서는 시점을 옆으로 늘어놓는다
    if (box.clientWidth >= 700) { const p = L.slice(-6); box.replaceChildren(table([['가격'], ...p.map((r) => [r.t, 'r'])], [['계약가', 'c'], ['현물가', 's']].map(([t, k]) => [E('b', '', t), ...p.map((r) => v(r, k))]), {cls: 'vt m64', w: [10, ...p.map(() => 90 / p.length)]})); return; }
    box.replaceChildren(table([['시점'], ['계약가', 'r'], ['현물가', 'r']], L.map((r) => [E('b', '', r.t), v(r, 'c'), v(r, 's')]), {cls: 'vt m64', w: [30, 35, 35]}));
  },
  // ---------- 카드 ----------
  brief3(box) {
    const r = [...D('brief')].sort(by('at')).pop(); if (!r) { box.replaceChildren(); return; } const f = (t) => { const v = String(t).split('다. '); return v.length > 1 ? `${v[0]}다.` : v[0]; };
    box.replaceChildren(E('dl', 'b3', [['바뀐 점', r.changed], ['의미', r.meaning], ['확인할 것', r.next]].flatMap(([t, v]) => [E('dt', '', t), E('dd', '', f(v))])), toBtn('나머지 해석까지 읽기', 'today-all'));
  },
  tiles(box) {
    const m = (v, o) => mini(v, o), r = one('rdimm_now'), c = one('cust_now'), cx = D('capex_sum'), cs = last(cx), y = +one('head').year, S2 = (k) => { const v = op2(k); return v[0] + v[1]; }, L = COS.map(([co]) => ({p: pay0(co), r: one('return_view', (x) => x.co === co)})), own = L[0].p.own[0] + L[1].p.own[0], cap = L[0].r.cap + L[1].r.cap, hf = one('hbmfacts', (x) => x.id === '1'), hv = hf && /약?\s?[\d,]+억 달러/.exec(hf.value), d = D('share_now').filter((x) => x.product === 'dram').sort((p, q) => q.value - p.value), w = D('fab_view').filter((x) => x.kind === 'wafer'), y1 = nextY(), k = w.filter((x) => x.done && x.done <= `${y1}-12`).length, cust = D('cust').slice(-9).map((x) => x.usd), hist = D('payhist'), y9 = Math.max(...hist.map((x) => x.year));
    const T8 = [
      ['price', '서버용 D램 32GB 현물가', `${n(r.price, 0)}달러`, [`${wks(r)}주 전보다 `, P(r.chg4w, 0)], m([...D('spot')].filter((x) => x.rdimm).sort(by('date')).map((x) => x.rdimm), {line: 1})],
      ['export', `${+c.month.slice(5)}월 메모리 수출`, `${n(c.usd, 0)}억 달러`, ['1년 전보다 ', P(c.yoy, 0)], m(cust)],
      ['supply', `빅테크 투자(${qx(cs.quarter)})`, `${n(cs.total, 0)}억 달러`, ['1년 전보다 ', P(cs.yoy, 0)], m(cx.map((x) => x.total))],
      ['earn', `두 회사 ${y}년 영업이익`, `${n(S2(y), 0)}조 원`, [`${y - 1}년보다 `, P((S2(y) / S2(y - 1) - 1) * 100, 0)], m([y - 2, y - 1, y, y + 1].map(S2), {fc: 3, hi: 2})],
      ['payout', `두 회사 ${L[0].p.years[0]}년 주주환원`, `${n(own, 0)}조 원`, `시가총액의 ${n((own / cap) * 100, 0)}%`, m([hist.filter((x) => x.year === y9).reduce((t, x) => t + x.div + x.buy, 0), L.reduce((t, x) => t + (x.r.lo + x.r.hi) / 2, 0), own], {fc: 1})],
      ['hbm', `${(hf && /\d{4}년/.exec(hf.value) || [''])[0]} HBM 시장`, hv ? hv[0].replace(/^약\s?/, '약 ') : '–', hf ? hf.note.split('다. ')[0].replace(/입니다\.?$/, '').replace(/입니$/, '') : '', m([1, 3], {fc: 1})],
      ['share', 'D램 점유율 1위', `${MK[d[0].maker]} ${n(d[0].value, 0)}%`, num(d[0].chg) ? ['1년 전보다 ', P(d[0].chg, 0, '%포인트')] : '', E('div', 'strip', d.map((x) => { const e = E('i', {class: {sec: 'w1', hyn: 'w2', mu: 'w3'}[x.maker] || 'w4'}); e.style.flex = String(x.value); return e; }), (() => { const e = E('i', 'w5'); e.style.flex = String(Math.max(0, 100 - d.reduce((t, x) => t + x.value, 0))); return e; })())],
      ['fab', '수율이 안정될 새 공장', `${w.length}곳 중 ${k}곳`, `${y1}년 말까지의 계획`, E('div', 'dots', w.map((x, i) => E('i', i < k ? 'on' : '')))],
    ];
    const nm = {...Object.fromEntries(tabs.map((t) => [id0(t), t.textContent])), payout: '환원'};
    box.replaceChildren(...T8.map(([id, t, v, u, g]) => { const e = E('button', {type: 'button', class: 'tile'}, E('span', 'th', nm[id], E('i', {class: 'chev', 'aria-hidden': 'true'})), E('span', 'tl', t), b(v), E('span', 'tu', u), g); e.addEventListener('click', () => go(id === 'payout' ? 'payout-size' : id)); return e; }));
  },
  next3(box) { V.events(box, 3); box.append(toBtn('일정 모두 보기', 'today-cal')); },
  // 직전 분기 실적, 증권사 전망, 자체 계산을 한 줄씩 놓는다
  nextq(box) {
    const none = !D('cons_view').some((r) => r.quarter); box.closest('.s').hidden = none; if (none) return;
    const L = COS.map(([co]) => { const r = one('cons_view', (x) => x.co === co && x.quarter), p = M.step(r.period, -1), e = one('earnings', (x) => x.quarter === p); return {co, r, p, v: e[`${co}_op`]}; }), mx = Math.max(...L.flatMap((x) => [x.v, x.r.op, x.r.est || 0]));
    box.replaceChildren(E('div', box.clientWidth >= 640 ? 'g2' : 'stackv', L.map(({co, r, p, v}) => hbars(co, r.n ? `증권사 전망 ${n(r.lo, 0)}~${n(r.hi, 0)}조 원` : '', [{name: `${p[5]}분기 실적`, w: (v / mx) * 100, val: n(v)}, {name: `${r.period[5]}분기 전망`, w: (r.op / mx) * 100, val: n(r.op), k: 'fc hit0'}, ...(num(r.est) ? [{name: '기준 가정 계산', w: (r.est / mx) * 100, val: n(r.est), k: 'fc'}] : [])], {bl: '98px', br: '52px'}))));
  },
  pxval(box) {
    const v = D('valuation'), pd = [...new Set(v.map((r) => r.period))], pn = (p) => (/^\d{4}$/.test(p) ? `${p}년` : '최근 1년'), avg = Object.fromEntries(D('valbase').map((r) => [r.id, r.per_avg])); if (!pd.includes(pick.val)) pick.val = pd[0];
    const g = COS.map(([co]) => v.find((r) => r.co === co && r.period === pick.val)), st = COS.map(([, nm]) => one('stock_now', (r) => r.name === nm)), sg = E('div', {class: 'seg', role: 'group', 'aria-label': '이익의 기준'}); seg(sg, pd.map((p) => [p, pn(p)]), 'val', () => { again(box, 'pxval')(); say('valh'); });
    const K = [['PER', '배', (r) => n(r.per), (co) => `약 ${n(avg[co], 0)}`], ['PBR', '배', (r) => n(r.pbr, 2), (co) => n(one('pbr_stat', (r) => r.co === co).mean, 2)], ['ROE', '%', (r) => n(r.roe, 0), (co) => n(one('roe_avg', (r) => r.co === co).mean, 0)]];
    box.replaceChildren(sg, table([['', ''], [coName('sec'), 'r'], [coName('hyn'), 'r']], [[un('현재 주가', '원'), ...st.map((r) => [n(r.price, 0), sm(P(r.chg))])], ...K.map(([t, u, f, a]) => [un(t, u), ...g.map((r, i) => [r ? f(r) : '–', sm(`과거 평균 ${a(COS[i][0])}`)])])], {cls: 'vt', w: [30, 35, 35]}));
  },
  paymix(box) {
    const K = [['now', `${n(pay0('sec').pct, 0)}%, 지금`], ['mid', '75%'], ['full', '100%'], ['all', '현금까지']], y = pay0('sec'), sg = E('div', {class: 'seg', role: 'group', 'aria-label': '잉여현금흐름에서 돌려주는 비율'}); seg(sg, K, 'mix', () => again(box, 'paymix')());
    const g = (co, p) => plans(co).find((r) => r.pay === p), ir = (co, p) => one('payirr', (r) => r.key === `${co}-was-${p}`), cur = pick.mix !== 'now', cell = (f, d, u, h) => COS.map(([co]) => { const a = f(co, pick.mix), z = f(co, 'now'); return [`${n(a, d)}${u}`, h ? sm(h(co, pick.mix)) : cur ? sm(`지금은 ${n(z, d)}${u}`) : '']; });
    const R1 = [[`${y.years[0]}~${last(y.years)}년 환원 합계`, ...cell((c, p) => sum(g(c, p).own) + g(c, p).more, 0, '조 원', (c, p) => `시가총액의 ${n(((sum(g(c, p).own) + g(c, p).more) / g(c, p).cap) * 100, 0)}%`)], [`${y.year}년 말 자기자본`, ...cell((c, p) => g(c, p).eq, 0, '조 원')], [`${y.year + 1}년 이후 ROE`, ...cell((c, p) => g(c, p).roe, 1, '%')], [`${y.year + 1}년부터 해마다 필요한 순이익(현금 이자 포함)`, ...cell((c, p) => g(c, p).need, 0, '조 원')], [`이익이 ${ir('sec', 'now').year}년 수준으로 돌아가도 얻는 연 수익률`, ...cell((c, p) => ir(c, p).irr, 1, '%')]];
    box.replaceChildren(sg, box.clientWidth >= 760 ? table([['', ''], ...R1.map((r) => [r[0], 'r'])], COS.map(([co], i) => [coName(co), ...R1.map((r) => r[i + 1])]), {cls: `vt mixt${cur ? ' on' : ''}`, w: [15, 15, 15, 14, 20, 21]}) : E('div', `mixr${cur ? ' on' : ''}`, ...pairs(box, R1)));
  },
  payask(box) {
    const [a, c] = ['sec', 'hyn'].map((k) => plans(k)), z = (v) => v.find((r) => r.pay === 'full'), t = E('div', ''); V.payvs(t); const p = $$('p', t).map((e) => e.textContent);
    askCard(box, '환원이 늘면 요구수익률은 낮아질까요, 높아질까요?', '낮추는 이유와 높이는 이유가 함께 생깁니다', [['낮아지는 이유', p[0], ''], ['높아지는 이유', p[1], '']], '');
  },
  phaseafter(box) {
    const c = one('phase_now').phase, v = D('phase_stats'), mx = Math.max(...v.flatMap((r) => [Math.abs(r.sec_med), Math.abs(r.hyn_med)])), rh = 58 + bend(box) / v.length, f = frame(box, v.length * rh + 4, v.map((r) => `${r.phase} ${A} ${s(r.sec_med)}%, ${B} ${s(r.hyn_med)}%`).join('. ')), lw = 84, pad = 50, lo = Math.min(0, ...v.flatMap((r) => [r.sec_med, r.hyn_med])), hi = Math.max(0, ...v.flatMap((r) => [r.sec_med, r.hyn_med])), X = (x) => lw + pad + ((x - lo) / (hi - lo)) * (f.w - lw - pad * 2);
    v.forEach((r, i) => { const y = i * rh + 6 + (rh - 58) / 2, on = r.phase === c; if (on) f.g.append(G('rect', {x: 0, y: y - 4, width: f.w, height: 54, rx: 12, class: 'hot'})); f.g.append(text(10, y + 20, r.phase, 'start', 'k'), text(10, y + 38, on ? '지금' : `${r.episodes}차례`, 'start', on ? 'nowt' : ''), G('line', {x1: X(0), x2: X(0), y1: y, y2: y + 46, class: 'zl'})); [['sec_med', C.a, A, 'sec_win'], ['hyn_med', C.b, B, 'hyn_win']].forEach(([k, col, nm, w], j) => { const x = r[k], yy = y + 6 + j * 20, e = G('rect', {x: Math.min(X(0), X(x)), y: yy, width: Math.max(1.5, Math.abs(X(x) - X(0))), height: 14, rx: 3, style: `fill:${col}`}); hover(e, () => [`${r.phase}, ${nm}`, [['6개월 뒤 중앙값', `${s(x)}%`], ['오른 비율', `${n(r[w], 0)}%`]]]); f.g.append(e, text(x < 0 ? X(x) - 6 : X(x) + 6, yy + 11.5, s(x), x < 0 ? 'end' : 'start', x > 0 ? 'upv' : 'dnv')); }); });
    box.prepend(legend([[A, C.a], [B, C.b]]));
  },
  dirbars(box) {
    const dram = pick.dir === 'dram', K = dram ? [['module', '모듈 수출 단가(관세청)', C.g[0]], ['dram_px', 'D램 수출물가(한국은행)', C.g[2]]] : [['nand_px', '낸드 수출물가(한국은행)', C.g[0]], ['ssd', 'SSD 수출 단가(관세청)', C.g[2]]], z = K.map(([k]) => pxLast(k).quarter).sort().pop(), qs = [3, 2, 1, 0].map((i) => M.step(z, -i)), at = (k, q) => pxRows(k).find((r) => r.quarter === q), sg = E('div', {class: 'seg', role: 'group', 'aria-label': '제품'}), g = E('div', ''); seg(sg, [['dram', 'D램'], ['nand', '낸드']], 'dir', () => { again(box, 'dirbars')(); ['dirh', 'dircap'].forEach(say); });
    box.replaceChildren(sg, g); const all = qs.flatMap((q) => K.map(([k]) => (at(k, q) || {}).chg || 0)); cols(g, {h: 222, noax: true, ticks: [Math.min(0, ...all), Math.max(0, ...all)], lab: 'all', pad: .93, max: 120, names: K.map((k) => k[1]), c: K.map((k) => k[2]), fl: (x) => s(x, 0), ft: (x) => `${s(x)}%`, label: '분기별 계약가 지표의 변화율', rows: qs.map((q) => ({x: qx(q), v: K.map(([k]) => (at(k, q) || {}).chg), t: Q(q)}))});
  },
  conspx(box) { const sg = E('div', {class: 'seg', role: 'group', 'aria-label': '제품'}), g = E('div', ''); seg(sg, [['dram', 'D램'], ['nand', '낸드']], 'cpx', () => { again(box, 'conspx')(); ['conspx', 'conscap', 'consnote2'].forEach(say); }); box.replaceChildren(sg, g); V[pick.cpx === 'nand' ? 'nandpx' : 'spot'](g); },
  // 다음 분기 계약가 전망의 범위를 이번 분기와 겹쳐 그린다
  fcnow(box) {
    const q = M.step(lastDone(), 2), p = M.step(q, -1), g = (k, x) => one('usefc', (r) => r.item === k && r.quarter === x), v = USE.map(([k, t]) => [t, g(k, q), g(k, p)]).filter(([, a, z]) => a || z), all = v.flatMap(([, a, z]) => [a, z]).filter(Boolean).flatMap((r) => [r.lo, r.hi]), lo = Math.min(0, ...all), hi = Math.max(0, ...all), lw = 92, rw = 74, rh = 40 + bend(box) / v.length, f = frame(box, v.length * rh + 26, v.map(([t, a]) => (a ? `${t} ${useTxt(a)}` : '')).filter(Boolean).join(', ')), X = (x) => lw + ((x - lo) / (hi - lo)) * (f.w - lw - rw - 6);
    nice(lo, hi, 4).filter((x) => x >= lo && x <= hi).forEach((x) => f.g.append(G('line', {class: x ? 'gl' : 'zl', x1: X(x), x2: X(x), y1: 0, y2: v.length * rh}), text(X(x), v.length * rh + 18, s(x, 0) || '0', 'middle')));
    v.forEach(([t, a, z], i) => { const y = (i + .5) * rh, bar = (r, c, h) => G('rect', {x: X(r.lo) - (r.hi - r.lo < .5 ? 2 : 0), y: y - h / 2, width: Math.max(4, X(r.hi) - X(r.lo)), height: h, rx: 4, class: c}); if (z) f.g.append(bar(z, 'fc0', 18)); if (a) f.g.append(bar(a, a.hi <= 0 ? 'fc1 dn1' : 'fc1', 10)); f.g.append(text(0, y + 4.5, t, 'start', 'k'), text(f.w, y + 4.5, a ? useTxt(a) : '확인 안 됨', 'end', a ? 'k' : '')); });
  },
  itembars(box) { const v = D('cust_items').filter((r) => !r.group).sort((x, y) => y.usd - x.usd), mx = v[0].usd; box.replaceChildren(bars(v.map((r) => ({name: r.name, w: (r.usd / mx) * 100, c: C.g[1], val: [b(n(r.usd, 0)), sm(P(r.yoy, 0))]})), {bl: '92px', br: '66px'})); },
  hbmwho(box) { const sg = E('div', {class: 'seg', role: 'group', 'aria-label': '사는 쪽과 파는 쪽'}), g = E('div', ''); seg(sg, [['buy', '사는 회사'], ['sell', '파는 회사']], 'hwho', () => { again(box, 'hbmwho')(); ['hbmwho', 'hbmwhocap'].forEach(say); }); box.replaceChildren(sg, g); V[pick.hwho === 'sell' ? 'hbmsup' : 'hbmdemand'](g); },
  sharelines(box) { box.dataset.k = pick.prod; V.share3(box); },
  capadd(box) {
    const v = D('capadd_view'), col = {sec: C.a, hyn: C.b}, i = Math.min(pick.capi, v.length - 1), r = v[i], sg = E('div', {class: 'seg', role: 'group', 'aria-label': '연도와 제품'}); pick.capi = i; seg(sg, v.map((x, j) => [j, `${x.year}년 ${x.product}`]), 'capi', () => { again(box, 'capadd')(); say('caph'); });
    box.replaceChildren(sg, bars(r.items.map((x) => ({name: x.name, w: (x.v / r.items[0].v) * 100, c: col[x.k] || C.c3, val: `+${n(x.v)}`})), {bl: '92px', br: '48px'}), E('p', 'note', link(`${r.source}, ${md(r.asof)} 보도`, r.url), '. 조사업체마다 집계 기준이 다릅니다.'));
  },
  // 의견이 갈리는 질문
  ask(box) {
    const r = one('debates', (x) => x.id === box.dataset.q); if (!r) { box.hidden = true; return; } box.hidden = false;
    askCard(box, asking(r.topic), '', [['유리한 근거', r.bull, 'up'], ['불리한 근거', r.bear, 'dn']], r.next);
  },
  rules(box) {
    const S = [...D('signals')].sort(by('order')), li = (r) => E('li', '', E('div', '', b(r.name), sm(sigVal(r)), sm('기준: ', r.rule)), E('span', `pill${r.on ? ' on' : ''}`, r.on ? '켜짐' : '꺼짐')), of = (g, t) => S.filter((r) => r.grp === g && !!r.tested === t);
    box.replaceChildren(E('div', 'stackv sig', ['고점', '저점'].map((g) => E('div', '', E('h3', '', `${g} 신호`), E('p', 'gt2', '과거 사이클에서 확인된 신호'), E('ul', '', of(g, true).map(li)), E('p', 'gt2', '업계에서 먼저 보는 신호(장기 검증 전)'), E('ul', '', of(g, false).map(li))))));
  },
});
// 카드 아래의 작은 단추: 창을 연다
const toBtn = (t, id) => { const e = E('button', {type: 'button', class: 'to'}, t); e.addEventListener('click', () => show(id)); return e; };
// 숫자 묶음의 작은 그림: 막대나 선
const mini = (v, o = {}) => {
  const W = 120, H = 34, g = G('svg', {class: 'mini', viewBox: `0 0 ${W} ${H}`, preserveAspectRatio: 'none', 'aria-hidden': 'true'}), mx = Math.max(...v), mn = o.line ? Math.min(...v) : 0, Y = (x) => H - 3 - ((x - mn) / (mx - mn || 1)) * (H - 7);
  if (o.line) { const d = v.map((x, i) => `${i ? 'L' : 'M'}${((i / (v.length - 1)) * (W - 2) + 1).toFixed(1)},${Y(x).toFixed(1)}`).join(''); g.append(G('path', {d: `${d}L${W - 1},${H}L1,${H}Z`, class: 'ma'}), G('path', {d, class: 'ml'})); return g; }
  const w = W / v.length; v.forEach((x, i) => g.append(G('rect', {x: (i * w + w * .14).toFixed(1), y: Y(x).toFixed(1), width: (w * .72).toFixed(1), height: (H - Y(x)).toFixed(1), class: `mb${i === (o.hi ?? v.length - 1) ? ' on' : ''}${o.fc && i >= v.length - o.fc ? ' fc' : ''}`}))); return g;
};
// 질문 카드: 양쪽 근거를 두 줄씩 먼저 보여 주고, 누르면 끝까지 펼친다
const asking = (t) => String(t).replace(/이끄는지, 물량이 이끄는지$/, '이끌까요, 물량이 이끌까요').replace(/되었는지$/, '되었을까요').replace(/있는지$/, '있을까요').replace(/되는지$/, '될까요').replace(/어지는지$/, '어질까요').replace(/주는지$/, '줄까요').replace(/내리는지$/, '내릴까요').replace(/넘는지$/, '넘을까요').replace(/는지$/, '는가요').replace(/질지$/, '질까요') + '?';
const askCard = (box, q, now, L, next) => {
  const open = box.dataset.all === '1', bt = E('button', {type: 'button', class: 'aq', 'aria-expanded': String(open)}, E('span', '', b(q), now ? sm(now) : ''), E('i', {class: 'chev', 'aria-hidden': 'true'})), body = E('div', 'two', L.map(([t, x, c]) => E('div', '', E('h3', c, t), E('p', '', x)))), nx = next ? E('p', 'nx', b('다음에 확인할 자료'), ' ', next) : '';
  const flip = () => { const on = box.dataset.all !== '1'; box.dataset.all = on ? '1' : ''; box.classList.toggle('open', on); bt.setAttribute('aria-expanded', String(on)); gloss(); }; bt.addEventListener('click', flip); body.addEventListener('click', (e) => { if (!e.target.closest('a') && !String(getSelection())) flip(); }); box.classList.toggle('open', open); box.replaceChildren(bt, body, nx);
};
// ---------- 뉴스 ----------
const feed = () => (pick.news === 'voice' ? voiced(pick.nstar) : [...starred(pick.nstar), ...voiced(pick.nstar, 8)].sort(newest));
const voice0 = () => D('voices').map((r) => r.date).sort()[0] || asof().slice(0, 10); // 모아 둔 발언 가운데 가장 이른 날
const effect = (r) => E('span', `ef ${{긍정: 'up', 부정: 'dn'}[r.stance] || ''}`, {긍정: '유리', 부정: '불리'}[r.stance] || '중립');
const stars = (k) => E('span', {class: 'st', role: 'img', 'aria-label': `중요도 별 ${k}개`}, '★'.repeat(k), k < 5 ? E('i', '', '★'.repeat(5 - k)) : '');
const newsMeta = (r, voice) => E('span', 'nh', r.time ? E('time', {datetime: `${r.date}T${r.time}+09:00`}, r.time) : '', E('span', 'tp', voice ? '리더 발언' : r.topic), stars(r.star), effect(r));
// 별 5개인 소식은 요약까지 보여 주고, 나머지는 제목만 보이다가 누르면 요약과 기사 주소가 나온다
const newsRow = (r) => {
  if (r.who) return E('li', 'v', newsMeta(r, 1), E('h4', 'who', r.who, ' ', E('span', '', r.role)), E('p', 'say', r.say), E('details', 'src', E('summary', '', '배경과 출처'), E('p', '', r.note, ' ', link(`${r.outlet} 보도`, r.url), r.said ? ` (${md(r.said)}, ${r.place})` : ` (${r.place})`)));
  const d = E('details', '', E('summary', '', newsMeta(r), E('span', 'nt', E('h4', '', r.title), E('i', {class: 'chev', 'aria-hidden': 'true'}))), E('p', '', r.sum), E('p', 'go', link(`${r.outlet} 기사 보기`, r.url))); d.open = r.star === 5; return E('li', `k${r.star}`, d);
};
Object.assign(V, {
  brief(box) { const r = [...D('brief')].sort(by('at')).pop(); if (!r) { box.replaceChildren(); return; } const cut = (t) => String(t).split('다. ').map((x, i, a) => (i < a.length - 1 ? `${x}다.` : x)).filter((x) => x.trim()); box.replaceChildren(E('div', 'brief', [['바뀐 점', r.changed], ['의미', r.meaning], ['다음에 확인할 것', r.next]].map(([t, v]) => E('div', '', E('h3', '', t), E('ul', '', cut(v).map((x) => E('li', '', x))))))); },
  newstop(box) { const v = starred(5).slice(0, 3); box.replaceChildren(v.length ? E('ul', 'top3', v.map((r) => { const e = E('button', {type: 'button'}, b(r.title), E('span', '', `${md(r.date)} ${r.outlet}`, effect(r))); e.addEventListener('click', () => { pick.news = 'all'; pick.nstar = 5; go('news'); }); return E('li', '', e); })) : E('p', 'note', '최근 일주일에는 별 5개인 소식이 없습니다.'), (() => { const e = E('button', {type: 'button', class: 'to'}, '뉴스 모두 보기'); e.addEventListener('click', () => { pick.news = 'all'; pick.nstar = 3; go('news'); }); return e; })()); },
  newsstar(box) { seg(box, [[3, '별 3개 이상'], [4, '4개 이상'], [5, '5개만']], 'nstar', () => { pick.ncut = 12; $('#nstar').value = pick.nstar; draw('newscat'); draw('newsall'); }); $('#nstar').value = pick.nstar; },
  newscat(box) {
    $('#nstar').value = pick.nstar; const ppl = box.nextElementSibling, S = [...starred(pick.nstar)], Vc = voiced(pick.nstar), all = [...S, ...voiced(pick.nstar, 8)];
    const choose = (k, who) => { pick[who ? 'who' : 'news'] = k; if (!who) pick.who = 'all'; pick.ncut = 12; draw('newscat'); draw('newsall'); if (!sh.open && $('[data-v=newsall]').getBoundingClientRect().top < -4) toTop($('[data-v=newsall]'), true); };
    const bt = (k, t, c, who) => { const on = who ? pick.who === k || (!k.startsWith('g:') && pick.who === k) || (k.startsWith('g:') && LEADGROUPS[groupOf(pick.who)] && !pick.who.startsWith('g:') && pick.who !== 'all' && LEADGROUPS[groupOf(pick.who)][0] === k.slice(2)) : pick.news === k, e = E('button', {type: 'button', 'aria-pressed': String(!!on)}, E('span', '', t), c === undefined ? '' : E('span', {class: 'ct', 'aria-label': `${c}건`}, String(c))); e.addEventListener('click', () => choose(k, who)); return e; };
    box.replaceChildren(bt('all', '전체', all.length), bt('voice', `리더 발언(${+voice0().slice(5, 7)}월부터)`, Vc.length), ...TOPICS.map(([k]) => bt(k, k, S.filter((r) => r.topic === k).length)));
    ppl.hidden = pick.news !== 'voice'; if (pick.news === 'voice') { const have = [...new Set(voiced().map((r) => r.who))], g = pick.who === 'all' ? '' : pick.who.startsWith('g:') ? pick.who.slice(2) : LEADGROUPS[groupOf(pick.who)][0], gs = LEADGROUPS.map(([t], i) => [t, i]).filter(([, i]) => have.some((k) => groupOf(k) === i)); ppl.replaceChildren(bt('all', '모든 인물', undefined, 1), ...gs.map(([t]) => bt(`g:${t}`, t, undefined, 1)), ...(g ? [E('hr', ''), ...have.filter((k) => LEADGROUPS[groupOf(k)][0] === g).map((k) => bt(k, k, undefined, 1))] : [])); }
    const on = $('[aria-pressed=true]', box); if (on && box.scrollWidth > box.clientWidth + 4) box.scrollLeft = Math.max(0, on.offsetLeft - box.offsetLeft - 60);
  },
  newsall(box) {
    const voice = pick.news === 'voice', who = pick.who, v = feed().filter((r) => (voice ? who === 'all' || (who.startsWith('g:') ? LEADGROUPS[groupOf(r.who)][0] === who.slice(2) : r.who === who) : pick.news === 'all' || r.topic === pick.news && !r.who)), t = voice ? (who === 'all' ? null : who.startsWith('g:') ? LEADGROUPS.find(([k]) => k === who.slice(2)) : LEADERS.find(([k]) => k === who)) : TOPICS.find(([k]) => k === pick.news), what = voice ? '발언' : '소식', now = kstDay();
    const cut = v.length - pick.ncut < 4 ? v.length : pick.ncut, use = v.slice(0, cut), days = [...new Set(use.map((r) => r.date))];
    box.replaceChildren(t ? E('p', 'why', t[1]) : voice ? E('p', 'why', `${md(voice0())}부터의 발언입니다. ‘전체’에는 최근 일주일의 발언만 들어 있습니다.`) : '', ...(v.length ? days.map((d) => E('section', 'nd', E('h3', 'dh', d === now ? '오늘' : `${md(d)} ${week(d)}`), E('ul', 'news', use.filter((r) => r.date === d).map(newsRow)))) : [E('p', 'note', `${voice ? '' : '최근 일주일에는 '}이 조건에 맞는 ${josa(what, '이', '가')} 없습니다.${pick.nstar > 3 ? ' 중요도를 별 3개 이상으로 바꾸면 더 볼 수 있습니다.' : ''}`)]));
    $('.fab span').textContent = pick.news === 'all' ? '골라 보기' : voice ? '리더 발언' : pick.news; $('.sho').textContent = v.length ? `${v.length}건 보기` : `조건에 맞는 ${josa(what, '이', '가')} 없습니다`;
    if (v.length > cut) { const e = E('button', {type: 'button', class: 'more'}, `이전 ${what} 더 보기(${v.length - cut}건 남음)`); e.addEventListener('click', () => { pick.ncut = cut + 15; draw('newsall'); }); box.append(e); }
  },
});
// ---------- 그리기 ----------
const shutIn = (e) => !!e.closest('details:not([open])');
// 큰 제목은 쉼표 뒤에서 줄이 바뀌게 묶는다
const clause = (t) => (typeof t === 'string' ? t.split(', ').flatMap((x, i, a) => [i ? ' ' : '', E('span', '', i < a.length - 1 ? `${x},` : x)]) : t);
const say = (k) => { $$(`[data-t="${k}"]`).forEach((e) => { try { e.replaceChildren(); put(e, [e.tagName === 'H1' ? clause(T[k]()) : T[k]()]); } catch (x) { e.textContent = ''; console.error('문장', k, x); } }); gloss(); };
function draw(k) { $$(`[data-v="${k}"]`).forEach((e) => { if (!e.clientWidth || shutIn(e)) return; try { V[k](e); } catch (x) { e.replaceChildren(E('p', 'note', '이 자료를 표시하지 못했습니다.')); console.error('그림', k, x); } }); gloss(); }
const reply = (root) => $$('.an[data-a]', root).forEach((e) => { try { e.replaceChildren(); put(e, [ANS[e.dataset.a]()]); } catch (x) { e.textContent = ''; console.error('한 줄 답', e.dataset.a, x); } });
const range = (i) => i.style.setProperty('--p', `calc(13px + (100% - 26px)*${((i.value - i.min) / (i.max - i.min)).toFixed(4)})`), ranges = () => $$('input[type=range]').forEach(range);
const paint = (root) => { $$('[data-grow]', root).forEach((e) => { delete e.dataset.grow; }); new Set($$('[data-t]', root).map((e) => e.dataset.t)).forEach(say); reply(root); new Set($$('[data-v]', root).map((e) => e.dataset.v)).forEach(draw); ranges(); fit(root); };
// 넓은 화면에서 나란히 놓인 상자의 높이가 다르면, 낮은 쪽의 그림과 막대 간격을 늘려 빈자리를 줄인다
const fit = (p) => {
  if (!wideNav.matches || !p.matches('[role=tabpanel]')) return; const L = $$('.bento>.s:not(.full)', p).filter((e) => e.clientWidth && $('[data-v]', e)).map((e) => [e, $('[data-v]', e)]); L.forEach(([, x]) => x.style.removeProperty('--air'));
  const gap = L.map(([e]) => { const z = [...e.children].filter((c) => c.offsetHeight).pop(); return e.getBoundingClientRect().bottom - parseFloat(getComputedStyle(e).paddingBottom) - z.getBoundingClientRect().bottom; });
  L.forEach(([, x], i) => { if (gap[i] < 14) return; const k = $$('.bar', x).length; if (x.dataset.flex) { x.dataset.grow = Math.min(170, Math.floor(gap[i])); draw(x.dataset.v); } else if (k) x.style.setProperty('--air', `${Math.min(10, gap[i] / k / 2).toFixed(1)}px`); });
};
const panel = () => $('main>[role=tabpanel]:not([hidden])');

// ---------- 용어 풀이: 화면마다 처음 나온 말에만 점선 밑줄을 긋는다 ----------
let glossed = 0;
// 휴대폰에서는 용어 풀이를 손가락에 가리지 않도록 아래쪽에 띄운다
const note = (t, why) => { const e = $('#tip'); clearTimeout(e.t); lift(); e.replaceChildren(b(t), E('p', '', why)); e.className = `card${sh.open ? ' low' : ''}`; e.style.transform = ''; e.style.opacity = 1; };
function gloss() { cancelAnimationFrame(glossed); glossed = requestAnimationFrame(() => {
  const root = sh.open ? cur : panel(); if (!root || root.id === 'method') return;
  $$('.term', root).forEach((e) => { const u = e.parentNode; e.replaceWith(...e.childNodes); u.normalize(); });
  const left = new Map(TERMS), spots = $$('.lead, .unit, .cap, .d, .note, .src p, .b3 dd, .brief p, .brief li, .two p, .nx', root).filter((e) => !e.closest('.tool') && !shutIn(e) && e.clientWidth && !(e.closest('.ask') && !e.closest('.open')));
  for (const e of spots) { const w = document.createTreeWalker(e, NodeFilter.SHOW_TEXT), list = []; while (w.nextNode()) if (!w.currentNode.parentElement.closest('a,button')) list.push(w.currentNode);
    for (let node of list) for (let go = true; go;) { go = false; let hit = null; for (const [t] of left) { const m = new RegExp(`(^|[^A-Za-z가-힣])(${t})(?![A-Za-z0-9]|격|율표)`).exec(node.data); if (m && (!hit || m.index + m[1].length < hit.at)) hit = {t, at: m.index + m[1].length}; }
      if (hit) { const mid = node.splitText(hit.at), rest = mid.splitText(hit.t.length), k = E('span', {class: 'term', role: 'button', tabindex: '0', 'aria-label': `${hit.t}: ${left.get(hit.t)}`}), why = left.get(hit.t); mid.replaceWith(k); k.append(mid); left.delete(hit.t); const say1 = () => { if (!wideNav.matches) { note(hit.t, why); return; } const r = k.getBoundingClientRect(); showTip(r.left + r.width / 2 + scrollX, r.bottom + scrollY - 6, hit.t, why); }; ['pointerenter', 'focus', 'click'].forEach((ev) => k.addEventListener(ev, say1)); ['pointerleave', 'blur'].forEach((ev) => k.addEventListener(ev, hideTip)); node = rest; go = true; } } }
}); }

// ---------- 창: 자세한 자료는 화면을 길게 늘이지 않고 창에서 연다 ----------
const sh = $('#sheet'), shb = $('.shb', sh), store = $('#store'); let cur = null, from = null, popping = false, skip = false;
function show(id, keep) {
  const x = document.getElementById(id); if (!x || x === cur) return; hideTip(); const tip = $('#tip'); if (tip.matches(':popover-open')) tip.hidePopover();
  if (cur) store.append(cur); if (!sh.open) from = document.activeElement; cur = x; $('#sh-t').textContent = x.dataset.h; shb.replaceChildren(x); sh.classList.toggle('slim', id === 'news-pick'); if (!sh.open) sh.showModal(); shb.scrollTop = 0; paint(x); ranges();
  if (!keep) { const y = scrollY; clearTimeout(rest); if (history.state && history.state.s) history.replaceState({y, s: id}, '', `#${id}`); else { history.replaceState({...(history.state || {}), y}, ''); history.pushState({y, s: id}, '', `#${id}`); } }
}
sh.addEventListener('close', () => { if (cur) store.append(cur); cur = null; sh.style.transform = ''; hideTip(); if (!popping) { if (history.state && history.state.s) { skip = true; history.back(); } else history.replaceState(history.state, '', `#${panel().id}`); } popping = false; if (from && from.isConnected) from.focus({preventScroll: true}); gloss(); });
$('.shx').addEventListener('click', () => sh.close()); $('.shf button').addEventListener('click', () => sh.close()); sh.addEventListener('click', (e) => { if (e.target === sh) sh.close(); });
// 창의 머리를 아래로 끌어 내려도 닫힌다
let pull = null; $('.shh').addEventListener('touchstart', (e) => { pull = wideNav.matches ? null : e.touches[0].clientY; }, {passive: true}); $('.shh').addEventListener('touchmove', (e) => { if (pull === null) return; sh.style.transform = `translateY(${Math.max(0, e.touches[0].clientY - pull)}px)`; }, {passive: true}); $('.shh').addEventListener('touchend', (e) => { if (pull === null) return; const d = e.changedTouches[0].clientY - pull; pull = null; if (d > 90) sh.close(); else sh.style.transform = ''; });
document.addEventListener('toggle', (e) => { const x = e.target; if (x.matches && x.matches('details') && x.open) { $$('[data-t]', x).forEach((v) => say(v.dataset.t)); $$('[data-v]', x).forEach((v) => draw(v.dataset.v)); ranges(); gloss(); } }, true);
document.addEventListener('click', (e) => { const x = e.target.closest('[data-open],[data-go]'); if (!x) return; if (x.dataset.open) show(x.dataset.open); else go(x.dataset.go); });
// 화면마다 더 볼 수 있는 자료를 한 줄 답과 함께 적는다
$$('.more-of').forEach((box) => { const L = $$(`:scope>.dt[data-in="${box.dataset.of}"]:not([data-x])`, store); box.replaceChildren(E('h2', '', box.dataset.of === 'method' ? '자료와 계산' : '더 자세한 자료'), E('div', 'ml', L.map((x) => E('button', {type: 'button', class: `mr${x.dataset.wide ? ' wideonly' : ''}`, 'data-open': x.id}, E('span', '', b(x.dataset.h), E('small', {class: 'an', 'data-a': x.id})), E('i', {class: 'chev', 'aria-hidden': 'true'}))))); });

// ---------- 화면 이동 ----------
const tabs = $$('.tabs [role=tab]'), groups = $$('.dock button'), id0 = (t) => t.id.slice(2), of = (t) => t.parentElement.dataset.g, was = {}, wideNav = matchMedia('(min-width:1024px)');
const still = () => matchMedia('(prefers-reduced-motion:reduce)').matches;
// 예전 주소로 들어와도 같은 내용이 있는 곳을 연다
const MOVED = {payout: 'payout-size', 'earn-model': 'calc', 'payout-try': 'calc', 'stock-future': 'calc', 'stock-imp': 'earn-brokers', 'stock-px': 'calc', 'stock-late': 'stock-after', 'price-gap': 'price-64', debate: 'today', demand: 'supply', 'today-sig': 'cycle', 'today-gap': 'stock', 'today-duo': 'earn', 'stock-price': 'stock', 'payout-eq': 'payout-mix', 'payout-price': 'payout-mix', 'payout-rate': 'payout-mix', 'cycle-sig': 'cycle', 'price-now': 'price', 'price-nand': 'price-spot', 'demand-capex': 'supply-capex', 'demand-ocf': 'supply-ocf', 'supply-bal': 'supply', 'share-share': 'share', 'stock-scn': 'stock-tab', 'stock-pbr': 'stock-tab', 'earn-mu': 'earn-peers', 'price-mom': 'price-ladder', 'price-flow': 'price-ladder', 'fab-tab': 'fab-line', ...Object.fromEntries(['rev', 'mix', 'spot', 'priced', 'roe', 'payout', 'hbm', 'bom', 'fund', 'china'].map((k) => [`debate-${k}`, `q-${k}`]))};
$$('.ask[data-q]').forEach((e) => { e.id = `q-${e.dataset.q}`; });
function toTop(el, quick) { const y = el.getBoundingClientRect().top + scrollY - (el.closest('#calc') ? 104 : 14), far = y - scrollY; if (!quick && Math.abs(far) > 1400) scrollTo({top: y - Math.sign(far) * 360, behavior: 'auto'}); scrollTo({top: y, behavior: quick || still() ? 'auto' : 'smooth'}); }
// 가정 막대로 바로 갈 때는 접힌 칸을 먼저 편다
const reach = (h) => { const k = h.startsWith('calc-') ? h.slice(5) : '', box = k && $$('#calc [data-v=cxs]').find((e) => e.dataset.k.split(',').includes(k)); if (box) { const d = box.closest('details'); if (d) d.open = true; draw('cxs'); } return document.getElementById(h); };
let since = 0, rest = 0; const open = (hash, keep) => {
  // 주소에 담긴 가정을 읽는다. 주소는 읽는 사람이 값을 고칠 때까지 그대로 둔다
  const cut = (hash || '').indexOf('~'); if (cut > 0) { const t = hash.slice(cut + 1); if (readCode(t)) lent = code() !== (kept2() || 'base'); hash = hash.slice(0, cut); }
  const h = MOVED[hash] || hash || '', el = h && document.getElementById(h), dt = el && el.matches('.dt') ? el : null, pid = dt ? dt.dataset.in : el && el.closest('[role=tabpanel]') ? el.closest('[role=tabpanel]').id : h.split('-')[0], t = tabs.find((x) => id0(x) === pid) || tabs[0], p = $(`#${id0(t)}`), on0 = tabs.find((x) => x.getAttribute('aria-selected') === 'true'), same = on0 === t && !p.hidden, y0 = scrollY;
  tabs.forEach((x) => { const on = x === t; x.setAttribute('aria-selected', String(on)); x.tabIndex = on ? 0 : -1; $(`#${id0(x)}`).hidden = !on; }); was[of(t)] = id0(t);
  groups.forEach((x) => x.setAttribute('aria-pressed', String(x.dataset.g === of(t)))); $$('.tabs span').forEach((x) => x.classList.toggle('on', x.dataset.g === of(t)));
  $('.app').dataset.g = of(t); document.documentElement.classList.toggle('one', !!t.closest('.solo')); hideTip();
  if (!same || keep) paint(p);
  // 뒤로 가기를 누르면 직전에 보던 화면과 위치로 돌아가도록 기록을 남긴다. 다른 화면으로 가려고 잠깐 지나친 화면은 기록하지 않는다
  if (!keep) { clearTimeout(rest); if (!same) { if (Date.now() - since > 1500) { history.replaceState({y: y0}, ''); history.pushState({y: 0}, '', `#${id0(t)}`); } else history.replaceState({y: 0}, '', `#${id0(t)}`); since = Date.now(); } scrollTo({top: 0, behavior: same && !still() ? 'smooth' : 'auto'}); }
  if (!keep && !same && on0 && !still() && p.animate) p.animate([{opacity: .4, transform: `translateX(${tabs.indexOf(t) > tabs.indexOf(on0) ? 12 : -12}px)`}, {opacity: 1, transform: 'none'}], {duration: 170, easing: 'ease-out'});
  fabShow(); bandShow(); if (dt) { show(dt.id, keep); return; }
  const spot = el || (pid === 'calc' && h !== 'calc' ? reach(h) : null); if (spot && spot.closest('details')) reach(h);
  if (spot && spot !== p && p.contains(spot)) { const el = spot; if (el.matches('.ask')) { el.dataset.all = '1'; draw('ask'); } requestAnimationFrame(() => { toTop(el, true); history.replaceState(history.state, '', `#${el.id}`); }); }
};
const go = (hash) => { open(hash); const t = $(`#t-${panel().id}`); if (t && wideNav.matches) t.focus({preventScroll: true}); };
tabs.forEach((t, i) => { t.addEventListener('click', () => { if (t.getAttribute('aria-selected') === 'true') { scrollTo({top: 0, behavior: still() ? 'auto' : 'smooth'}); return; } open(id0(t)); }); t.addEventListener('keydown', (e) => { const d = {ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1}[e.key]; if (d) { e.preventDefault(); const x = tabs[(i + d + tabs.length) % tabs.length]; open(id0(x)); x.focus({preventScroll: true}); } }); });
// 지금 보는 묶음을 다시 누르면 맨 위로 올라간다
groups.forEach((x) => x.addEventListener('click', () => { if (x.getAttribute('aria-pressed') === 'true') { scrollTo({top: 0, behavior: still() ? 'auto' : 'smooth'}); return; } open(was[x.dataset.g] || id0(tabs.find((t) => of(t) === x.dataset.g))); }));
// 뒤로 가기, 앞으로 가기, 주소 직접 입력
if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
let done = null; const travel = (e) => { if (skip) { skip = false; done = location.hash.slice(1); return; } const h = location.hash.slice(1); if (e.type === 'hashchange' && done === h) { done = null; return; } done = e.type === 'popstate' ? h : null; if (!ready) return; const y = e.state ? e.state.y : h.split('~')[0].includes('-') ? null : 0; clearTimeout(rest); since = 0; const x = document.getElementById(MOVED[h] || h); if (sh.open && !(x && x.matches('.dt'))) { popping = true; sh.close(); } const at = panel().id; open(h, true); if (y !== null && !(x && x.matches('.dt') && panel().id === at)) requestAnimationFrame(() => requestAnimationFrame(() => scrollTo(0, y))); };
addEventListener('popstate', travel); addEventListener('hashchange', travel);
// 뉴스에서 고르는 줄이 화면 밖으로 올라가면 엄지 가까이에 단추를 띄운다
const fab = $('.fab'); function fabShow() { fab.hidden = wideNav.matches || $('#news').hidden || $('#news .filter').getBoundingClientRect().bottom > 6; }
fab.addEventListener('click', () => show('news-pick')); $('.sho').addEventListener('click', () => { sh.close(); setTimeout(() => toTop($('[data-v=newsall]'), true), 60); });
// 계산 화면의 결과 표가 위로 사라지면 결과 띠를 붙여, 막대를 움직이는 동안에도 결과가 보이게 한다
function bandShow() { $('.cx-band').classList.toggle('on', !$('#calc').hidden && $('[data-v=cxtab]').getBoundingClientRect().bottom < 48); }
wideNav.addEventListener('change', () => { if (sh.open) sh.close(); fabShow(); bandShow(); });
// 화면을 옆으로 밀면 같은 묶음의 옆 화면으로 넘어간다. 표나 조절 막대처럼 옆으로 움직이는 곳에서는 작동하지 않는다
let sw = null; $('main').addEventListener('touchstart', (e) => { const f = e.touches[0]; sw = !wideNav.matches && e.touches.length === 1 && f.clientX > 26 && f.clientX < innerWidth - 26 && !e.target.closest('.scroll,.cats,.seg,input,select,svg,dialog') && !(window.visualViewport && visualViewport.scale > 1.05) ? {x: f.clientX, y: f.clientY, t: e.timeStamp} : null; }, {passive: true});
$('main').addEventListener('touchend', (e) => { if (!sw || e.touches.length) return; const f = e.changedTouches[0], dx = f.clientX - sw.x, dy = f.clientY - sw.y, long = e.timeStamp - sw.t > 600; sw = null; if (long || Math.abs(dx) < 72 || Math.abs(dx) < Math.abs(dy) * 2.4 || String(getSelection())) return; const on = tabs.find((x) => x.getAttribute('aria-selected') === 'true'), near = tabs.filter((x) => of(x) === of(on)), to = near[near.indexOf(on) + (dx < 0 ? 1 : -1)]; if (to) open(id0(to)); }, {passive: true});
let tick = 0; addEventListener('scroll', () => { if (!tick) tick = requestAnimationFrame(() => { tick = 0; if (!sh.open) hideTip(); fabShow(); bandShow(); }); clearTimeout(rest); if (!sh.open) rest = setTimeout(() => { if (!sh.open) history.replaceState({...(history.state || {}), y: scrollY}, ''); }, 400); }, {passive: true}); shb.addEventListener('scroll', hideTip, {passive: true});
$('#nstar').addEventListener('change', (e) => { pick.nstar = +e.target.value; pick.ncut = 12; draw('newsstar'); draw('newscat'); draw('newsall'); });
document.addEventListener('input', (e) => { if (e.target.type === 'range') range(e.target); });
// 휴대폰에서 화면을 밀다가 막대에 손가락이 닿으면 브라우저가 값을 먼저 바꾼다. 화면이 움직이기 시작하면 원래 값으로 되돌린다
let grip = null; addEventListener('pointerdown', (e) => { const i = e.target; grip = e.pointerType !== 'mouse' && i.matches && i.matches('input[type=range]') ? {i, v: i.value, set: {...S.set}, from: S.from, stash} : null; }, true); addEventListener('pointerup', () => { grip = null; }, true);
addEventListener('pointercancel', () => { const g = grip; grip = null; if (!g || g.i.value === g.v) return; g.i.value = g.v; if (g.i.closest('.cx-s')) { S.from = g.from; S.set = g.set; stash = g.stash; keep2(); cxDraw(); } else g.i.dispatchEvent(new Event('input', {bubbles: true})); }, true);
const orient = () => $('.tabs').setAttribute('aria-orientation', wideNav.matches ? 'vertical' : 'horizontal'); orient(); wideNav.addEventListener('change', orient);

// ---------- 시작 ----------
let ready = false; const start = (d) => {
  // 100일이 지난 증권사 전망은 표와 계산에서 뺀다
  dash.load({...window.HIST, ...d.d, brokers: d.d.brokers.filter((r) => Date.parse(d.at) - Date.parse(r.asof) < 864e7)}); tickWhen(d.at); $('.app').classList.remove('wait'); ['when', 'foot'].forEach(say);
  kept = pxs = memo = fell = null; seg($('#simp'), [['base', '기본값'], ['ubs', 'UBS 전망'], ['jpm', 'JP모건 비관 전망']], 'sim', () => { simFill(); simDraw(); });
  seg($('[data-co=peak]'), [['sec', A], ['hyn', B]], 'peak', () => ['peakchart', 'peaktable'].forEach(draw)); const nq = last(D('rev_series').filter((r) => r.target.includes('Q')).map((r) => r.target).sort()) || '2026Q4'; seg($('[data-co=rev]'), [[nq, `${nq[5]}분기`], ['2027', '2027년'], ['2028', '2028년 합산']], 'rev', () => { draw('rev'); say('revh'); say('revnote'); });
  if (!pick.fab) pick.fab = wideNav.matches ? 'all' : 'sec';
  if (!ready) { simFill(); if (!readCode(kept2())) { S.from = 'base'; S.set = {}; } ['#mshare', '#mprice'].forEach((q) => $(q).addEventListener('input', () => { draw('move'); say('move'); })); ready = true; open(location.hash.slice(1), true); } else { paint(panel()); if (cur) paint(cur); }
};
// 창을 열면 PC에서 스크롤 막대가 사라져 너비가 조금 바뀐다. 이때는 다시 그리지 않는다
let w = 0, tm; new ResizeObserver(() => { const x = document.documentElement.clientWidth; if (!ready || x === w || sh.open && Math.abs(x - w) < 24) return; w = x; clearTimeout(tm); tm = setTimeout(() => { paint(panel()); if (cur) paint(cur); }, 120); }).observe(document.body);
// 글꼴과 그림이 자리 잡은 뒤, 주소로 지정한 위치를 한 번 더 맞춘다. 읽는 사람이 이미 움직였으면 그대로 둔다
let moved = false; ['wheel', 'touchmove', 'keydown', 'pointerdown'].forEach((k) => addEventListener(k, () => { moved = true; }, {passive: true, once: true}));
const settle = () => { if (moved || sh.open) return; if (history.state && history.state.y > 0) { scrollTo(0, history.state.y); return; } const s0 = location.hash.slice(1), x = s0.includes('-') && document.getElementById(s0); if (x && panel().contains(x)) requestAnimationFrame(() => toTop(x, true)); };
const get = async (u) => { const r = await fetch(u, {cache: 'no-cache'}); if (!r.ok) throw new Error(u); return r.json(); };
Promise.all([get('hist.json'), get('data.json')]).then(async ([h, d]) => {
  window.HIST = h; start(d); if (document.fonts) document.fonts.ready.then(() => { paint(panel()); if (cur) paint(cur); settle(); }); if (document.readyState !== 'complete') addEventListener('load', () => setTimeout(settle, 60));
  // 화면을 켜 둔 채 다시 돌아오면 새 자료가 있는지 확인한다
  let at = d.at, seen = Date.now();
  document.addEventListener('visibilitychange', async () => { if (document.hidden || Date.now() - seen < 6e5) return; seen = Date.now(); try { const n = await get('data.json'); if (Date.parse(n.at) > Date.parse(at)) { at = n.at; start(n); } } catch (x) { /* 연결이 끊겼으면 보던 자료를 그대로 둔다 */ } });
}).catch((x) => { console.error(x); $('.app').classList.remove('wait'); $('main').prepend(E('p', 'note', '자료를 불러오지 못했습니다. 잠시 뒤에 새로 고침해 주십시오.')); });
}
// 방문할 때 설치를 권하는 띠가 저절로 뜨지 않게 한다. 브라우저 메뉴의 '홈 화면에 추가'는 그대로 쓸 수 있다
addEventListener('beforeinstallprompt', (e) => e.preventDefault());
