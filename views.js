{
const {T, starred, voiced, newest, LEADERS, LEADGROUPS, groupOf, TOPICS, put, D, E, G, n, s, P, b, sm, ym, md, Q, qx, per, link, one, last, by, mi, im, day, tw, C, table, list, rows, short, pairs, parts, src, nice, frame, text, legend, lines, cols, bars, pts, pick, seg, mday, num, $, $$, M, A, B, COS, futureCalc, tickWhen, hover, asof, srcs, MK, FAB, TERMS, josa, showTip, hideTip, cites, pxRows, pxLast, pxMon} = window.PAGE;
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
const stars = (k) => E('span', {class: 'st', role: 'img', 'aria-label': `중요도 별 ${k}개`}, '★'.repeat(k), k < 5 ? E('i', '', '★'.repeat(5 - k)) : '');
const effect = (r) => E('span', 'ef', '메모리에 ', {긍정: E('span', 'up', '유리'), 부정: E('span', 'dn', '불리')}[r.stance] || E('span', '', '중립'));
// 테크 리더의 발언: 이름과 직함, 말한 내용, 배경 순서로 적는다
const voiceRow = (r, o) => E('li', `v k${r.star}`, E('div', 'nh', E('time', {datetime: `${r.date}T${r.time}+09:00`}, r.time), E('b', '', pick.kind === 'voice' ? r.topic : '리더 발언'), stars(r.star)), E(o.h || 'h3', 'who', r.who, ' ', E('span', '', r.role)), E('p', 'say', link(r.say, r.url)), E('p', '', r.note), E('div', 'nf', E('span', '', `${r.said ? `${md(r.said)} ` : ''}${r.place}, ${r.outlet} 보도`), effect(r)));
const newsRow = (r, o) => (r.who ? voiceRow(r, o) : E('li', `k${r.star}`, E('div', 'nh', r.time ? E('time', {datetime: `${r.date}T${r.time}+09:00`}, r.time) : '', E('b', '', r.topic), stars(r.star)), E(o.h || 'h3', '', link(r.title, r.url)), E('p', '', r.sum), E('div', 'nf', E('span', '', r.outlet), effect(r))));
const feed = () => (pick.kind === 'voice' ? voiced(pick.nstar) : pick.kind === 'news' ? starred(pick.nstar) : [...starred(pick.nstar), ...voiced(pick.nstar, 8)].sort(newest));
const newsTop = () => { const e = $('[data-v=newsall]'); if (e.getBoundingClientRect().top < -4) toTop(e, !!$('.sheet[open]')); };
// 같은 필터가 화면 안과 아래 창에 하나씩 있으므로, 한쪽을 바꾸면 다른 쪽도 다시 그린다
const twin = (k, box) => $$(`[data-v="${k}"]`).forEach((x) => { if (x !== box && x.clientWidth) V[k](x); });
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
const hbars = (co, right, rows, o) => { const g = bars(rows, o); g.classList.add('af'); g.style.setProperty('--c', co === 'sec' ? C.a : C.b); rows.forEach((r, i) => { const e = g.children[i], u = $('u', e); if (r.k) e.classList.add(r.k); if (r.lt) u.className = 'lt'; if (num(r.w2)) { const z = E('u', 'lt'), w = E('span', 'sk'); z.style.width = `${r.w2}%`; u.replaceWith(w); w.append(u, r.w2 > 0 ? z : ''); } }); return E('div', '', E('div', 'afh', E('h3', '', coName(co)), E('span', '', right)), g); };
const key2 = (a, z) => E('div', 'leg k2', E('span', '', E('i', ''), a), E('span', '', E('i', 'lt'), z));
// 환원 비율 네 가지를 열로 놓는 표. 좁은 화면에서는 회사를 고른다
const grid4 = (box, name, key, head, K, cell, label, cur) => {
  const wide = box.clientWidth >= 860, H = (co) => plans(co).map((r) => [[`${r.pct}%`, sm(r.pay === 'now' ? '지금 정책' : r.pay === 'all' ? '현금까지' : '')], 'r']), t = (co) => E('div', '', wide ? E('h3', 'cap', coName(co)) : '', table([[head()], ...H(co)], K.map((k) => ({c: k === cur ? 'sum' : '', k: [label(co, k), ...plans(co).map((r) => cell(co, k, r.pay))]})), {cls: 'tight g4', w: [32, 17, 17, 17, 17]}));
  box.replaceChildren(wide ? '' : chooser(box, name, '회사', [['sec', A], ['hyn', B]], key), wide ? E('div', 'g2', t('sec'), t('hyn')) : t(pick[key]));
};
// 조절 막대가 처음 자리에 있으면 반올림하지 않은 값을 쓴다
const payCalc = () => {
  const co = pick.payco, x = window.MMval.all(co), g = (k) => { const e = $(`#p-${k}`); return e.value === e.dataset.v0 ? +e.dataset.x0 : +e.value; }, o = {pay: g('pay'), cut: g('cut') / 100}, rate = g('rate'), biz = g('biz'), v = window.MMval.path(x, o), z = last(v), ni = biz + (z.cash * window.MMval.keep(x.rates)) / 100, late = v.filter((y) => y.own || y.year > x.r.year), cap = (x.q.price * x.b.shares) / 1e4, a = one('roe_avg', (r) => r.co === co), own = sum(late.map((y) => y.own));
  return {x, cap, rate, biz, late, value: window.MMval.value(x, {rate, ni, ...o}), irr: window.MMval.irr(x, {biz, ...o}), y0: late[0].year, y1: z.year, sum: own, eq: z.eq, cash: z.cash, roe: (ni / z.eq) * 100, mean: a.mean, was: a.eq, to: a.to, cut: Math.min(95, ((own * g('buy')) / 100 / cap) * 100)};
};
const newsList = (v, o = {}) => E('ul', 'news', v.map((r) => newsRow(r, o)));
const V = {
  // ----- 요약 -----
  stocks(box) {
    const m = D('monthly').filter((r) => r.sec && r.hyn).slice(-12);
    box.replaceChildren(...COS.map(([co, nm, c]) => { const r = one('stock_now', (x) => x.name === nm), still = box.dataset.still, e = E(still ? 'div' : 'button', {type: still ? null : 'button', class: 'row stk'}, E('i', {class: `av ${c}`, 'aria-hidden': 'true'}, co === 'sec' ? '삼성' : 'SK'), E('span', 'l', b(nm), sm(`고점보다 ${s(r.from_peak, 0)}%`)), spark(m.map((x) => x[co]), c === 'a' ? C.a : C.b), E('span', 'r', b(won(r.price)), E('small', r.chg > 0 ? 'up' : r.chg < 0 ? 'dn' : '', `${s(r.chg)}%`))); if (!still) e.addEventListener('click', () => go('stock')); return e; }));
  },
  // 신호판: 칩 하나가 신호 하나이고, 자리는 바뀌지 않는다
  board(box) {
    const S = [...D('signals')].sort(by('order')), N = {T1: ['수출가격', '둔화'], T2: ['현물가', '역전'], T3: ['현물가', '급락'], T4: ['D램', '계약가'], T5: ['낸드', '계약가'], T6: ['재고', '증가'], T7: ['장비투자', '급증'], T8: ['빅테크', '투자'], T9: ['착공', '감소'], T10: ['실적', '전망']};
    const top = S.filter((r) => r.grp === '고점'), low = S.filter((r) => r.grp === '저점'), on = top.filter((r) => r.on), off = top.filter((r) => !r.on), lon = low.filter((r) => r.on), names = (v) => v.map((r) => r.name).join(', ');
    const chip = (r) => { const t = N[r.id] || [r.name.slice(0, 5), r.name.slice(5, 10)], e = E('span', `chip${r.on ? ' on' : ''}`, t[0], E('br'), t[1]); hover(e, () => [r.name, `${r.on ? '켜짐' : '꺼짐'}. ${r.value}`]); return e; };
    const row = E('button', {type: 'button', class: 'row'}, E('span', 'l', b('저점 신호'), sm(lon.length ? `켜진 신호: ${names(lon)}` : '아직 켜진 신호가 없습니다.')), E('span', 'r', b(`${lon.length}/${low.length}`))), all = E('button', {type: 'button', class: 'more'}, `신호 ${S.length}개 모두 보기`);
    row.addEventListener('click', () => { pick.sig = '저점'; go('cycle-sig'); }); all.addEventListener('click', () => { pick.sig = '고점'; go('cycle-sig'); });
    box.replaceChildren(E('div', {class: 'mod', role: 'img', 'aria-label': `고점 신호 ${top.length}개 가운데 ${on.length}개가 켜져 있습니다. 켜진 신호: ${names(on)}`}, top.map(chip), E('span', 'pins')), E('p', 'note', off.length ? `아직 꺼진 신호는 ${names(off)}입니다.` : '모든 신호가 켜졌습니다. 이제 저점 신호가 켜지는지를 함께 확인하시면 됩니다.'), row, all);
  },
  nums(box) {
    const g = one('gap'), sp = (k) => one('spot_now', (r) => r.key === k), e = one('export_now'), c = last(D('capex_sum')), dc = one('dc_now'), d5 = sp('ddr5'), tl = sp('tlc'), wk = (p) => `${Math.round((day(p.date) - day(p.ref_date)) / 7)}주 전보다 `;
    const rd = one('rdimm_now'), md1 = pxLast('module'), L = [['서버용 D램 현물가', `RDIMM 32GB, ${md(rd.date)}`, `${n(rd.price, 0)}달러`, [wk(rd), P(rd.chg4w)], 'price-server'], ['서버용 D램 계약가 방향', `모듈 수출 단가, ${pxMon(md1)}`, P(md1.chg), '전 분기보다', 'price-dir'], ['PC용 D램 현물가', `DDR5 16Gb, ${md(d5.date)}`, `${n(d5.price, 2)}달러`, [wk(d5), P(d5.chg4w)], 'price-spot'], ['PC용 D램 계약가', `DDR5 16Gb, ${+g.month.slice(5)}월`, `${n(g.contract, 2)}달러`, ['전월보다 ', P(g.mom)], 'price-spot'], ...(tl ? [['소비자용 낸드 현물가', `512Gb 웨이퍼, ${md(tl.date)}`, `${n(tl.price, 2)}달러`, [wk(tl), P(tl.chg4w)], 'price-nand']] : []), ['반도체 수출', `${+e.month.slice(5)}월 ${e.span}`, `${n(e.usd, 0)}억 달러`, ['1년 전보다 ', P(e.yoy, 0)], 'export-semi'], ['빅테크 설비투자', Q(c.quarter), `${n(c.total, 0)}억 달러`, ['1년 전보다 ', P(c.yoy, 0)], 'demand-capex'], ...(dc ? [['미국 데이터센터 착공', Q(dc.quarter), `${n(dc.gw)}GW`, ['직전 분기보다 ', P(dc.chg, 0)], 'demand-dc']] : [])];
    box.replaceChildren(...L.map(([t, u, v, x, to]) => { const e2 = E('button', {type: 'button', class: 'row'}, E('span', 'l', b(t), sm(u)), E('span', 'r', b(v), sm(x))); e2.addEventListener('click', () => go(to)); return e2; }));
  },
  gapline(box) {
    const v = window.PAGE.gapdata(), x9 = last(v.px).x, l9 = last(v.op); if (l9 && l9.x < x9) v.op.push({...l9, x: x9});
    const at100 = mi(v.base) + .97, tail = v.px.filter((r) => r.x >= at100 - .01), z = [last(v.op), last(v.px)], end = (t, r) => `${t} ${s(r.v - 100, 0)}%`;
    lines(box, {h: innerWidth >= 1140 ? 360 : 240, label: `${v.year}년 영업이익 전망은 ${n(z[0].v, 0)}, 두 회사 평균 주가는 ${n(z[1].v, 0)}입니다. ${ym(v.base)}이 100입니다.`, ticks: [0, 50, 100, 150], names: true, fy: (x) => n(x, 0), ft: (x) => n(x, 0), area: [{pts: v.op, low: tail, c: C.a, o: .1}],
      series: [{name: '실적 전망', end: end('실적 전망', z[0]), c: C.a, w: 3.2, pts: v.op}, {name: '주가', end: end('주가', z[1]), c: C.c3, w: 3.2, pts: v.px}]});
  },
  duo(box) {
    const v = ['sec', 'hyn'].map((k) => one('summary', (r) => r.co === k)), x = v[0], L = [
      [`${Q(x.quarter)} 영업이익`, (r) => [jo(r.q_op), sm('자체 계산과 차이 ', P(r.q_diff))]],
      ['2027년 영업이익', (r) => [jo(r.op27), sm('2026년보다 ', P(r.yoy27, 0))]],
      ['주가에 담긴 2027년 영업이익', (r) => [`${n(r.imp, 0)}조 원`, sm('증권사 전망보다 ', P(r.imp_gap, 0))]],
      ['2027년 예상 PER', (r) => [`${n(r.per27)}배`, sm(`PBR ${n(r.pbr27)}배`)]],
      ['2028년 영업이익', (r) => [jo(r.op28), sm('2027년보다 ', P(r.yoy28, 0))]],
      [`${x.ret_year}년 몫의 남은 주주환원`, (r) => [`${r.left_lo === r.left_hi ? `약 ${n(r.left_lo)}` : `${n(r.left_lo, 0)}~${n(r.left_hi, 0)}`}조 원`, sm(`${x.next_year}년 여력은 시가총액의 약 ${n(r.next_pct, 0)}%`)]],
      ['외국인 지분율', (r) => [`${n(r.own)}%`, sm('2025년 말보다 ', P(r.own_chg, 1, '%포인트'))]]];
    if (box.clientWidth < 720) box.replaceChildren(...pairs(box, L.map(([t, f]) => [t, f(v[0]), f(v[1])]), {cut: 4}));
    else box.replaceChildren(table([[''], [coName('sec')], [coName('hyn')]], L.map(([t, f]) => [t, ...v.map((r) => { const [q, w] = f(r); return E('span', 'dv', b(q), w); })]), {cls: 'duo', w: [28, 36, 36]}));
  },
  signals(box) {
    const S = [...D('signals')].sort(by('order')), y0 = window.PAGE.stamp.year(asof()), since = (d) => `${d.slice(0, 4) === y0 ? '' : `${d.slice(0, 4)}년 `}${+d.slice(5, 7)}월${d.length === 7 ? '' : ` ${+d.slice(8, 10)}일`}부터`, li = (r) => E('li', r.on ? 'on' : '', E('div', '', b(r.name), sm(r.value)), E('span', 'sw', E('span', `pill${r.on ? ' on' : ''}`, r.on ? '켜짐' : '꺼짐'), r.on && r.since ? sm(since(r.since)) : '')), G2 = ['고점', '저점'], of = (g) => S.filter((r) => r.grp === g), cnt = (g) => `${of(g).filter((r) => r.on).length}/${of(g).length}`;
    const col = (g, h) => E('div', '', h ? E('h3', '', `${g} 신호`, E('span', '', cnt(g))) : '', E('p', 'gt2', '과거 사이클에서 확인된 신호'), E('ul', '', of(g).filter((r) => r.tested).map(li)), E('p', 'gt2', '업계에서 먼저 보는 신호(장기 검증 전)'), E('ul', '', of(g).filter((r) => !r.tested).map(li)));
    if (box.clientWidth >= 700) box.replaceChildren(E('div', 'g2 sig', G2.map((g) => col(g, 1)))); else box.replaceChildren(chooser(box, 'signals', '신호의 종류', G2.map((g) => [g, `${g} 신호 ${cnt(g)}`]), 'sig'), E('div', 'sig', col(pick.sig, 0)));
    $('#rules').replaceChildren(E('summary', '', '신호를 켜는 기준 보기'), E('div', '', ...rowsAt(box, [['신호'], ['켜지는 조건']], S.map((r) => [b(r.name), r.rule]), {say: 1})));
  },
  events(box) {
    const today = new Date(Date.now() + 9 * 36e5).toISOString().slice(0, 10), c = last([...D('contract')].filter((r) => r.ddr5).sort(by('month'))), e = one('cust_est', (r) => r.co === 'hyn'), q = D('cons_view').filter((r) => r.quarter), inv = one('inventory_now'), t = one('taiwan_now'), x = one('export_now'), pl = last(D('plan_now')), ex = last([...D('exports')].sort(by('month'))), full = one('export_est', (r) => r.est);
    let v0; const same = (t) => { const k = t.match(/(\d)분기/); return !k || q.every((r) => r.period[5] === k[1]); }, L = [[/고정거래가/, () => [`${n(c.ddr5, 2)}달러`, `지금 DDR5 16Gb 계약가입니다. ${one('signals', (r) => r.id === 'T4').on ? '이보다 낮으면 D램 계약가의 하락이 이어지는 것입니다.' : '이보다 낮으면 D램 계약가의 첫 하락이고 고점 신호가 하나 더 켜집니다.'}`]], [/품목별/, () => (e.need ? [`${n(e.need, 0)}억 달러`, `이천·청주의 수출이 이보다 많으면 ${B} 매출이 컨센서스를 웃돌 가능성이 커집니다.`] : null)], [/삼성전자.*잠정실적/, () => (same(v0.event) ? [jo(q.find((r) => r.co === 'sec').op), '영업이익 컨센서스입니다. 이보다 많은지 확인합니다.'] : null)], [/확정실적/, () => (same(v0.event) ? [jo(q.find((r) => r.co === 'hyn').op), `${B}의 영업이익 컨센서스입니다. 실적보다 투자 계획과 재고 발언이 중요합니다.`] : null)], [/산업활동/, () => [`재고 ${s(inv.inv, 0)}%`, `지난달 재고 증가율이며, 출하 증가율은 ${s(inv.ship)}%였습니다. 재고가 출하보다 계속 빠르게 느는지 확인합니다.`]], [/수출입 동향/, () => (full ? [`${n(full.usd, 0)}억 달러`, '1~20일 증가율로 추정한 반도체 수출입니다. 이보다 적으면 분기 매출 추정이 낮아집니다.'] : null)], [/1~10일|1~20일/, () => [`${s(ex.d20_yoy || ex.d10_yoy, 0)}%`, '지난달의 전년 대비 증가율입니다. 증가율이 낮아지는 속도를 봅니다.']], [/난야/, () => [`${n(t.nanya, 0)}억 대만달러`, '지난달 매출입니다. 이보다 줄면 범용 D램 계약가가 약해졌다는 뜻입니다.']], [/TSMC/, () => [`${s(t.tsmc_yoy, 0)}%`, '지난달의 전년 대비 증가율입니다. AI 반도체 출하가 이어지는지 확인합니다.']], [/배당.*(매수일|기준일)/, () => { const co = v0.event.startsWith(A) ? 'sec' : 'hyn', x = one('return_view', (r) => r.co === co); return [`주당 ${won(x.dps_last)}`, co === 'sec' ? '결산배당 컨센서스입니다. 12월 29일이 배당락일입니다.' : '결산배당 컨센서스입니다.']; }], [/빅테크/, () => [`${n(pl.usd, 0)}억 달러`, `${pl.year}년 투자 전망입니다. 3% 이상 낮아지면 고점 신호가 하나 더 켜집니다.`]]];
    const items = [...D('calendar')].filter((r) => r.date >= today).sort(by('date')).slice(0, 9).map((r) => { v0 = r; const f = L.find(([k]) => k.test(r.event)), v = f && f[1](), d = Math.round((Date.parse(r.date) - Date.parse(today)) / 864e5); return E('li', '', E('details', '', E('summary', '', E('span', `dday${d <= 3 ? ' soon' : ''}`, d ? `D-${d}` : '오늘'), E('span', 'l', b(r.event), sm(`${md(r.date)} ${week(r.date)}${r.certainty === '확정' ? '' : ' 예상'}`)), v ? E('span', 'r', v[0]) : ''), E('p', '', v ? v[1] : r.why))); });
    box.replaceChildren(E('ul', 'ev', items), short(box, items, 5));
  },
  // 첫 문장만 먼저 읽고, 나머지는 펼쳐서 읽는다. 넓은 화면에서는 모두 보인다
  brief(box) {
    const r = [...D('brief')].sort(by('at')).pop(); if (!r) { box.replaceChildren(); return; }
    const cut = (t) => String(t).split('다. ').map((x, i, a) => (i < a.length - 1 ? `${x}다.` : x)).filter((x) => x.trim()), w = E('div', `brief${box.dataset.all ? '' : ' few'}`, [['바뀐 점', r.changed], ['의미', r.meaning], ['다음에 확인할 것', r.next]].map(([t, v]) => { const [a, ...z] = cut(v); return E('div', '', E('h3', '', t), E('p', 'f1', a), z.length ? E('ul', '', z.map((x) => E('li', '', x))) : ''); }));
    const e = E('button', {type: 'button', class: 'more'}, box.dataset.all ? '접기' : '자세히 보기'); e.addEventListener('click', () => { if (box.dataset.all) delete box.dataset.all; else box.dataset.all = '1'; w.classList.toggle('few', !box.dataset.all); e.textContent = box.dataset.all ? '접기' : '자세히 보기'; gloss(); }); box.replaceChildren(w, e);
  },
  newstop(box) { const v = starred(5).slice(0, 5); box.replaceChildren(v.length ? E('ul', 'news top4', v.map((r) => E('li', '', E('h3', '', link(r.title, r.url)), E('div', 'nf', E('span', '', `${md(r.date)} ${r.outlet}`), effect(r))))) : E('p', 'note', '최근 일주일에는 별 5개인 소식이 없습니다.')); },
  newskind(box) { seg(box, [['all', '전체'], ['news', '소식'], ['voice', '리더 발언']], 'kind', () => { pick.ncut = 12; twin('newskind', box); draw('newscat'); draw('newsall'); newsTop(); }); },
  newsstar(box) { seg(box, [[3, '별 3개 이상'], [4, '4개 이상'], [5, '5개만']], 'nstar', () => { pick.ncut = 12; $('#nstar').value = pick.nstar; draw('newscat'); draw('newsall'); newsTop(); }); },
  newscat(box) {
    const v = feed(), voice = pick.kind === 'voice', ppl = box.nextElementSibling, key = voice ? 'who' : 'news';
    const mark = () => { const g = pick.who.startsWith('g:') ? pick.who.slice(2) : pick.who === 'all' ? '' : LEADGROUPS[groupOf(pick.who)][0]; $$('button', box).forEach((e) => e.setAttribute('aria-pressed', String(e.dataset.k === pick[key] || (voice && e.dataset.k === `g:${g}`)))); $$('button', ppl).forEach((e) => { e.hidden = e.dataset.g !== g; e.setAttribute('aria-pressed', String(e.dataset.k === pick.who)); }); ppl.hidden = !voice || !g; const on = $('[aria-pressed=true]', box); if (on && box.scrollWidth > box.clientWidth) box.scrollTo({left: on.offsetLeft - box.offsetLeft - 60, behavior: 'smooth'}); };
    const choose = (k) => { pick[key] = pick[key] === k && voice && !k.startsWith('g:') && k !== 'all' ? `g:${LEADGROUPS[groupOf(k)][0]}` : k; pick.ncut = 12; mark(); twin('newscat', box); draw('newsall'); newsTop(); };
    const bt = (k, t, c, g) => { const e = E('button', {type: 'button', 'data-k': k, 'data-g': g}, E('span', '', t), c === undefined ? '' : E('span', {class: 'ct', 'aria-label': `${c}건`}, String(c))); e.addEventListener('click', () => choose(k)); return e; };
    box.setAttribute('aria-label', voice ? '인물의 묶음' : '분야'); if (box.closest('.sheet')) $('.shk').textContent = voice ? '인물' : '분야'; ppl.replaceChildren();
    if (!voice) box.replaceChildren(bt('all', '전체', v.length), ...TOPICS.map(([k]) => bt(k, k, v.filter((r) => r.topic === k).length)));
    else { const have = [...new Set(voiced().map((r) => r.who))], names = [...LEADERS.map(([k]) => k).filter((k) => have.includes(k)), ...have.filter((k) => groupOf(k) === 4)], use = LEADGROUPS.map(([g], i) => [g, names.filter((k) => groupOf(k) === i), i]).filter((x) => x[1].length); box.replaceChildren(bt('all', '전체', v.length), ...use.map(([g, , i]) => bt(`g:${g}`, g, v.filter((r) => groupOf(r.who) === i).length))); ppl.replaceChildren(...use.flatMap(([g, w]) => w.map((k) => bt(k, k, undefined, g)))); }
    mark();
  },
  newsall(box) {
    const voice = pick.kind === 'voice', want = voice ? pick.who : pick.news, grp = voice && want.startsWith('g:') ? want.slice(2) : '', v = feed().filter((r) => want === 'all' || (grp ? LEADGROUPS[groupOf(r.who)][0] === grp : r[voice ? 'who' : 'topic'] === want)), t = grp ? LEADGROUPS.find(([k]) => k === grp) : (voice ? LEADERS : TOPICS).find(([k]) => k === want), span = voice ? '석 달' : '일주일', what = voice ? '발언' : '소식', now = D('status')[0].at.slice(0, 10), step = 15;
    const cut = v.length - pick.ncut < 4 ? v.length : pick.ncut, use = v.slice(0, cut), rest = v.length - cut, days = [...new Set(use.map((r) => r.date))];
    box.replaceChildren(t ? E('p', 'why', b(t[0]), ' ', t[1]) : '', ...(v.length ? days.map((d) => E('section', 'nd', E('h3', 'dh', `${md(d)} ${week(d)}`, d === now ? E('mark', '', '오늘') : ''), newsList(use.filter((r) => r.date === d), {h: 'h4'}))) : [E('p', 'note', `최근 ${span}에는 이 조건에 맞는 ${josa(what, '이', '가')} 없습니다.${pick.nstar > 3 ? ' 중요도를 별 3개 이상으로 바꾸면 더 볼 수 있습니다.' : ''}`)]));
    $('.fab span').textContent = want === 'all' ? '골라 보기' : grp || want; $('.sho').textContent = v.length ? `${v.length}건 보기` : `조건에 맞는 ${josa(what, '이', '가')} 없습니다`;
    if (rest) { const e = E('button', {type: 'button', class: 'more'}, `이전 ${what} 더 보기(${rest}건 남음)`); e.addEventListener('click', () => { pick.ncut = cut + step; draw('newsall'); const a = $$('.news a', box)[cut]; if (a) a.focus({preventScroll: true}); }); box.append(e); }
  },

  // ----- 쟁점 -----
  debates(box) {
    const e = one('cust_est', (r) => r.co === 'hyn'), p = one('exp_pv_now'), g = one('gap'), sp = one('spot_now', (r) => r.key === 'ddr5'), st = ['005930', '000660'].map((t) => one('stock_now', (r) => r.ticker === t)), ig = one('exp_gap'), h = one('hbm_chg'), bm = D('bom'), f = one('fund_now'), c = one('cds_now', (x) => x.name === '오라클'), cn = one('share_now', (r) => r.key === 'dram-cxmt'), was = new Set($$('details[open]', box).map((x) => x.id));
    const af = ['sec', 'hyn'].map((k) => window.MMval.now(k)), am = ['sec', 'hyn'].map((k) => one('roe_avg', (r) => r.co === k).mean), now = {roe: `주가에 담긴 ${af[0].from}년 이후 ROE는 ${A} ${n(af[0].roe)}%, ${B} ${n(af[1].roe)}%${af.every((r, i) => r.roe < am[i]) ? `로 과거 평균(${n(am[0])}%, ${n(am[1])}%)보다 낮습니다` : `이고, 과거 평균은 ${n(am[0])}%와 ${n(am[1])}%입니다`}`, payout: `지금 기준은 ${A}가 잉여현금흐름의 ${/이상/.test(one('returns', (r) => r.id === 'sec').policy) ? '50% 이상' : `${n(one('returns', (r) => r.id === 'sec').ratio, 0)}%`}, ${B}가 ${n(one('returns', (r) => r.id === 'hyn').ratio, 0)}%${/이상/.test(one('returns', (r) => r.id === 'hyn').policy) ? ' 이상' : ''}입니다`, rev: `수출로 계산한 매출은 ${n(e.est)}조 원, 컨센서스는 ${n(e.cons)}조 원입니다`, mix: `이번 분기 수출 ${s(p.total, 0)}% 가운데 가격이 ${s(p.price, 0)}, 물량이 ${s(p.volume, 0)}%포인트입니다`, spot: `현물가는 ${n(sp.price, 2)}달러로 계약가보다 ${n(Math.abs(g.pct))}% ${g.pct < 0 ? '낮습니다' : '높습니다'}`, priced: `주가는 고점보다 ${n(-st[0].from_peak, 0)}%, ${n(-st[1].from_peak, 0)}% 낮습니다`, hbm: `같은 웨이퍼에서 HBM의 매출은 범용의 ${n(h.ratio1, 0)}%입니다(${h.year}년 가격 전망)`, bom: `메모리가 스마트폰 원가의 ${n(bm.find((r) => r.id === '01')?.after, 0)}%, 노트북 원가의 ${n(bm.find((r) => r.id === '02')?.after, 0)}%입니다`, fund: `빅테크는 번 현금의 ${n(f.ratio, 0)}%를 투자하고, 오라클 CDS는 ${n(c.bp, 0)}bp입니다`, china: `CXMT의 D램 점유율은 ${n(cn.value, 0)}%${cn.chg === null ? '' : `로 1년 전보다 ${n(Math.abs(cn.chg), 0)}%포인트 ${cn.chg < 0 ? '낮습니다' : '높습니다'}`}`};
    const L = [...D('debates')].sort(by('order')).map((r) => { const d = E('details', {class: 's', id: `debate-${r.id}`}, E('summary', '', E('h2', '', r.topic), E('span', 'an', now[r.id] || '')), E('div', 'in', E('p', 'd', now[r.id] ? `${now[r.id]}.` : ''), E('div', 'vs', E('div', '', E('h3', '', '이익에 유리한 근거'), E('p', '', r.bull)), E('div', '', E('h3', '', '이익에 불리한 근거'), E('p', '', r.bear))), E('p', 'nx', sm('다음에 확인할 자료'), r.next))); d.open = was.has(d.id); return d; });
    box.replaceChildren(...L); foldHead(box, '의견이 갈리는 질문');
  },
  peaktable(box) {
    const cy = D('cycles'), co = pick.peak, ago = (r, x) => { const k = mi(x) - mi(r.peak); return k ? `주가 고점 ${Math.abs(k)}개월 ${k > 0 ? '뒤' : '전'}` : '주가 고점과 같은 달'; };
    box.replaceChildren(...rows(box, [['주가 고점'], ['가격 상승률 정점'], ['D램 가격 고점'], ['이익 고점'], ['주가 최대 하락', 'r'], ['이익 최대 감소', 'r']], D('peak_op').filter((r) => r.co === co).map((r) => { const c = cy.find((x) => x[`${co}_peak`] === r.peak); return {c: r.open ? 'cur' : '', k: [[b(ym(r.peak)), r.open ? sm('진행 중') : ''], c ? [ym(c.mom_month), sm(`3개월 ${s(c.mom, 0)}%`)] : '–', c ? (c.px_open ? ['아직 확인되지 않음', sm(`${ym(c.px_month)}이 최고치`)] : [ym(c.px_month), sm(ago(r, c.px_month))]) : '–', [Q(r.top_q), sm(r.top_q < M.quarter(r.peak) ? '이익이 먼저 꺾임' : r.open ? `지금까지 ${s(r.top_chg, 0)}% 더 늘어남` : `${s(r.top_chg, 0)}% 더 늘어남`)], [P(r.drop, 0), sm(`${r.low_t}개월 뒤`)], r.bot_q ? [P(r.worst, 0), sm(Q(r.bot_q))] : '아직 없음']}; }), {main: 4, min: 760}));
  },
  lead(box) { box.replaceChildren(...rows(box, [['지표'], ['주가와의 시차'], ['상관계수', 'r'], ['지금 값', 'r'], ['2010년 이후 위치'], [`6개월 뒤 ${A}`, 'r'], [`6개월 뒤 ${B}`, 'r']], D('lead').map((r) => (r.key === 'all' ? {c: 'sum', k: [r.name, '', '', '', '', P(r.sec), P(r.hyn)]} : [[b(r.name), sm(r.sub)], r.corr < .2 ? '뚜렷한 관계 없음' : r.lag > 0 ? `주가가 ${r.lag}개월 먼저` : r.lag < 0 ? `지표가 ${-r.lag}개월 먼저` : '같은 달', n(r.corr, 2), r.key === 'gap' ? `${s(r.value)}%포인트` : `${s(r.value)}%`, r.zone, P(r.sec), P(r.hyn)])), {main: 1, min: 760})); },

  // ----- 실적 -----
  cons(box) {
    const v = D('cons_view'), P4 = [...new Set(v.map((r) => r.period))].sort((x, y) => (x.includes('Q') ? -1 : y.includes('Q') ? 1 : x < y ? -1 : 1)), nm4 = (p) => (p.includes('Q') ? `${p[5]}분기` : `${p}년`), note = E('p', 'note', '전망 범위는 아래 증권사별 전망에서 확인한 기관만 집계했습니다. 자체 계산은 가격과 출하 가정으로 구한 값입니다.');
    if (box.clientWidth >= 720) { box.replaceChildren(E('div', 'g2', COS.map(([co]) => { const g = P4.map((p) => v.find((r) => r.co === co && r.period === p)), row = (t, f, c) => ({c, k: [t, ...g.map((r) => (r ? f(r) : '–'))]}); return E('div', '', E('h3', 'cap', coName(co)), table([['단위: 조 원'], ...P4.map((p) => [nm4(p), 'r'])], [row('영업이익', (r) => n(r.op), 'sum'), row('증가율', (r) => P(r.yoy, 0)), row('매출', (r) => n(r.rev)), row('전망 범위', (r) => (r.n ? [`${n(r.lo, 0)}~${n(r.hi, 0)}`, sm(`${r.n}곳`)] : '–')), row('자체 계산', (r) => [n(r.est), sm(P(r.diff))])], {tight: true})); })), note); return; }
    if (!P4.includes(pick.cons)) pick.cons = P4[0]; const p = pick.cons, [x, z] = ['sec', 'hyn'].map((co) => v.find((r) => r.co === co && r.period === p)), f = (t, g, c) => [t, x ? g(x) : '–', z ? g(z) : '–', c];
    box.replaceChildren(chooser(box, 'cons', '기간', P4.map((q) => [q, nm4(q)]), 'cons'), ...pairs(box, [f(`${per(p)} 영업이익`, (r) => [jo(r.op), sm(p.includes('Q') ? '1년 전보다 ' : '전년보다 ', P(r.yoy, 0))], 'big'), f('매출', (r) => (r.rev ? jo(r.rev) : '보도되지 않음')), f('영업이익 전망 범위', (r) => (r.n ? [`${n(r.lo, 0)}~${n(r.hi, 0)}조 원`, sm(`증권사 ${r.n}곳`)] : '–')), f('자체 계산한 영업이익', (r) => [jo(r.est), sm('증권사 평균보다 ', P(r.diff))])]), note);
  },
  // 계산기의 결론: 2027년 영업이익과 컨센서스의 차이
  // 연도별 실적과 컨센서스
  annual(box) {
    const slim = box.clientWidth < 860, yr = D('status')[0].at.slice(0, 4), d1 = (v) => n(v, Math.abs(v) < 100 ? 1 : 0), per = (r) => (r.loss ? '적자' : n(r.per));
    const make = (co) => {
      const v = yearly(co), g = E('div', ''), f = (r) => (slim ? [`${r.year}년`, n(r.rev, 0), n(r.op), n(r.ni), per(r), n(r.roe, 0)] : [`${r.year}년`, n(r.rev, 0), n(r.op), n((r.op / r.rev) * 100, 0), n(r.ni), n(r.eps, 0), per(r), n(r.pbr, 2), n(r.roe, 0)]);
      const H = slim ? ['매출', '영업이익', '순이익', 'PER', 'ROE'] : ['매출', '영업이익', '이익률', '순이익', '주당순이익', 'PER', 'PBR', 'ROE'], R0 = v.filter((r) => r.real), R1 = v.filter((r) => !r.real);
      const t = table([['연도'], ...H.map((x) => [x, R])], [{c: 'grp', k: ['발표된 실적(연말 주가 기준)']}, ...R0.map(f), {c: 'grp', k: ['컨센서스(현재 주가 기준)']}, ...R1.map(f)], {tight: true});
      return [E('div', '', slim ? '' : E('h3', 'cap', coName(co)), E('p', 'unit', '영업이익, 단위: 조 원. 빗금은 컨센서스입니다.'), g, E('p', 'unit gap20', `매출, 영업이익, 순이익은 조 원, ${slim ? '' : '주당순이익은 원, '}PER${slim ? '은' : '과 PBR은'} 배, ${slim ? '' : '이익률과 '}ROE는 %입니다.`), t), () => cols(g, {h: 214, max: 46, noax: true, lab: 'all', c: [co === 'sec' ? C.a : C.b], fl: d1, label: `${co === 'sec' ? A : B} 연도별 영업이익`, rows: v.map((r) => ({x: `${r.year}`, v: [r.op], g: !r.real, now: `${r.year}` === yr, t: `${r.year}년 ${r.real ? '실적' : '컨센서스'}`, tip: [['영업이익', jo(r.op)], ['매출', jo(r.rev)], ['순이익', jo(r.ni)]]}))})];
    };
    const L = (slim ? [pick.yco] : ['sec', 'hyn']).map(make), nv = (c, t) => link(t, `https://stock.naver.com/domestic/stock/${c}/info/consensus`);
    box.replaceChildren(slim ? chooser(box, 'annual', '회사', [['sec', A], ['hyn', B]], 'yco') : '', E('div', slim ? '' : 'g2', L.map((x) => x[0])),
      E('p', 'note', '발표된 실적은 ', link('삼성전자', 'https://images.samsung.com/kdp/ir/financial-info/2025/2025_con_quarter04_soi.pdf'), '와 ', link('SK하이닉스', 'https://news.skhynix.co.kr/presscenter/business-results-2024'), '의 공시입니다. 컨센서스의 매출과 영업이익은 언론에 보도된 에프앤가이드 집계이며, 순이익과 PER, ROE는 그 값으로 직접 계산했습니다. 매출 컨센서스가 보도되지 않은 해는 비워 두었습니다.'),
      E('p', 'note', '네이버증권의 종목분석과 리서치에서 더 많은 항목과 증권사 보고서를 볼 수 있습니다: ', nv('005930', A), ', ', nv('000660', B), '.')); L.forEach((x) => x[1]());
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
  liveearn(box) { const r = compute(), f = (co) => b(`${n(r[co].y[2027].op, 0)}조 원`); box.replaceChildren(E('span', '', '2027년', E('br'), '영업이익'), E('span', '', A, f('sec')), E('span', '', B, f('hyn'))); },
  livesim(box) { const r = solve(), f = (v) => b(`${n(Math.abs(v - 1) * 100)}% ${v < 1 ? '부족' : '남음'}`); box.replaceChildren(E('span', '', 'D램', E('br'), '수급'), E('span', '', '2027년', f(r.a.fill)), E('span', '', '2028년', f(r.b.fill))); },
  mbig(box) { const r = compute(), cv = D('cons_view'), f = (co) => { const v = r[co].y[2027].op, c = cv.find((x) => x.co === co && x.period === '2027'); return [`${n(v, 0)}조 원`, sm('컨센서스보다 ', c ? P((v / c.op - 1) * 100) : '–')]; }; box.replaceChildren(...pairs(box, [['계산한 2027년 영업이익', f('sec'), f('hyn'), 'big']])); },
  mrows(box) {
    const r = compute(), cv = D('cons_view'), P4 = [r.sec.next.quarter, '2026', '2027', '2028'];
    box.replaceChildren(table([['영업이익(조 원)'], [A, 'r'], ['차이', 'r'], [B, 'r'], ['차이', 'r']], P4.map((p) => ({c: p === '2027' ? 'sum' : '', k: [per(p), ...COS.flatMap(([co]) => { const v = p.includes('Q') ? r[co].next : r[co].y[p], c = cv.find((x) => x.co === co && x.period === p); return [n(v.op, p.includes('Q') ? 1 : 0), c ? P((v.op / c.op - 1) * 100) : '–']; })]})), {tight: box.clientWidth < 440}), E('p', 'note', `차이는 컨센서스와 비교한 값입니다. 2027년 컨센서스를 이루려면 2027년 D램 평균 가격이 2026년 4분기보다 ${A} 기준 ${s(need('sec'), 0)}%, ${B} 기준 ${s(need('hyn'), 0)}%여야 합니다. 지금 가정에서는 ${s(r.sec.avg, 0)}%입니다.`));
  },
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
    box.replaceChildren(...rows(box, [['업체'], ['매출(조 원)'], ['영업이익률', 'r'], ['매출총이익률', 'r'], ['다음 분기 전망'], ['출처', 'nw']], v.map((r) => { const u = E('u', ''), own = /원$/.test(r.rev) ? '' : r.rev; u.style.width = `${Math.max(3, (r.krw / mx) * 110)}px`; u.style.background = col[r.id] || C.c3; return [[b(r.name), sm(slim && own ? `${r.period}, ${own}` : r.period)], slim ? n(r.krw, 1) : [E('span', 'ib', u, b(n(r.krw, 1))), own ? sm(own) : ''], num(r.opm) ? `${n(r.opm)}%` : '–', num(r.gpm) ? `${n(r.gpm)}%` : '–', next(r), src(r)]; }), {main: 1, side: 2, sidel: '영업이익률 ', min: 760, w: [15, 23, 11, 12, 26, 13]}), E('p', 'note', '삼성전자는 반도체 부문이며 파운드리가 들어 있습니다. 원화 금액은 보도된 환산액이거나 같은 날 보도의 환율로 계산한 값입니다. 마이크론과 샌디스크의 이익률은 일회성 항목을 뺀 기준입니다.'));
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
  // 좁은 화면에서는 기간을 고르고 두 회사를 같은 줄에 놓는다. 넓은 화면에서는 두 표의 줄을 맞춘다
  valuation(box) {
    const v = D('valuation'), pd = [...new Set(v.map((r) => r.period))], avg = Object.fromEntries(D('valbase').map((r) => [r.id, r.per_avg])), pn = (p) => (/^\d{4}$/.test(p) ? `${p}년` : '최근 1년'), w = box.clientWidth, K = [['PER', '배', (r) => n(r.per), (co) => n(avg[co], 1)], ['PBR', '배', (r) => n(r.pbr, 2), (co) => n(one('pbr_stat', (r) => r.co === co).mean, 2)], ['ROE', '%', (r) => n(r.roe, 0), (co) => n(one('roe_avg', (r) => r.co === co).mean, 0)], ['주당순이익', '원', (r) => n(r.eps, 0)], ['주당순자산', '원', (r) => n(r.bps, 0)], ['배당수익률', '%', (r) => (num(r.dy) ? n(r.dy) : '–')]];
    if (w >= 860) { box.replaceChildren(E('div', 'g2 val', COS.map(([co]) => { const g = pd.map((p) => v.find((r) => r.co === co && r.period === p)); return E('div', '', E('h3', 'cap', coName(co)), table([['현재 주가 기준'], ...pd.map((p) => [pn(p), 'r']), ['과거 평균', 'r']], K.map(([t, u, f, a]) => [un(t, u), ...g.map((r) => (r ? f(r) : '–')), a ? a(co) : '–']), {tight: true, w: [23, 15.4, 15.4, 15.4, 18.4, 12.4]})); }))); return; }
    if (!pd.includes(pick.val)) pick.val = pd[0]; const g = COS.map(([co]) => v.find((r) => r.co === co && r.period === pick.val));
    box.replaceChildren(chooser(box, 'valuation', '기간', pd.map((p) => [p, pn(p)]), 'val'), table([['현재 주가 기준'], [A, 'r'], [B, 'r']], K.map(([t, u, f, a]) => [un(t, u), ...g.map((r, i) => [r ? f(r) : '–', a ? sm(`과거 평균 ${a(COS[i][0])}`) : ''])]), {cls: 'vt', w: [32, 34, 34]}));
  },
  returns(box) {
    const rg = (a, c) => (a === c ? `약 ${n(a, a % 1 ? 1 : 0)}` : `${n(a, 0)}~${n(c, 0)}`), L = pair([['2026년 몫의 남은 금액', (r) => [`${rg(r.left_lo, r.left_hi)}조 원`, sm(`시가총액의 ${r.left_lo === r.left_hi ? `약 ${n(r.left_lo_pct)}` : `${n(r.left_lo_pct)}~${n(r.left_hi_pct)}`}%`)]], ['2026년 환원 규모', (r) => [`${rg(r.lo, r.hi)}조 원`, sm(`시가총액의 ${rg(r.total_lo, r.total_hi)}%`)]], ['집행했거나 확정한 금액', (r) => `${n(r.done, r.done % 1 ? 1 : 0)}조 원`], ['2026년 주당배당금 컨센서스', (r) => [won(r.dps), sm(`배당수익률 ${n(r.dy)}%`)]], ['결산배당', (r) => [won(r.dps_last), sm(`기준일 ${r.record}`)]], ['환원 정책', (r) => r.policy, null, 'txt'], ['다음에 확인할 점', (r) => r.next, null, 'txt'], ['확인한 기사', (r) => link(`${md(r.asof)} 기사`, r.url), null, 'txt']], 'return_view');
    box.replaceChildren(...(box.clientWidth < 640 ? pairs(box, L) : [table([[''], [A], [B]], L.map((r) => r.slice(0, 3)), {w: [28, 36, 36]})]));
  },
  // 신용평가사가 계산한 이익과 컨센서스, 주가에 담긴 이익
  agency(box) {
    const v = D('agency_view'), {co, end} = v[0], c = `var(--${co === 'sec' ? 'a' : 'b'})`, cons = (y) => (one('cons', (r) => r.co === co && r.period === y) || {}).op, ys = Object.keys(v[0].op).sort(), mx = Math.max(...ys.map((y) => cons(y) || 0)), K = plans(co);
    const g = (y) => { const L = [...(cons(y) ? [['증권사 컨센서스', cons(y), 'var(--c3)']] : []), ...v.map((r) => [`${r.name} 시나리오`, r.op[y], null]), ...(y === ys[0] ? [['주가에 담긴 이익', v[0].imp, null, 'hit']] : [])], e = hbars(co, '', L.map(([t, x, col, k]) => ({name: t, w: (x / mx) * 100, c: col, val: `${n(x)}조 원`, k})), {bl: '124px', br: '88px'}); e.firstChild.replaceWith(E('h3', 'cap', `${y}년`)); return e; };
    box.replaceChildren(E('p', 'unit', `${co === 'sec' ? A : B} 영업이익, 단위: 조 원`), E('div', box.clientWidth >= 860 ? 'g3' : 'stackv', ys.map(g)), E('h3', 'cap gap28', `${end}년 이익이 그 뒤로도 이어질 때의 연 수익률`), table([['지금 주가 기준'], ...K.map((r) => [[`${r.pct}%`, sm(r.pay === 'now' ? '지금 정책' : r.pay === 'all' ? '현금까지' : '')], 'r'])], v.map((r) => [[b(`${r.name} 시나리오`), sm(`${end}년 ${n(r.op_end)}조 원`)], ...K.map((k) => `${n(r[`irr_${k.pay}`])}%`)]), {cls: 'tight g4', w: [32, 17, 17, 17, 17]}));
  },
  // ----- 환원 -----
  // 배당과 자사주를 합한 금액: 발표된 해, 회사 계획, 전망으로 계산한 해
  paysize(box) {
    const L = COS.map(([co]) => { const r = one('return_view', (x) => x.co === co), p = one('payplan', (x) => x.key === `${co}-now`); return {co, cap: r.cap, v: [...D('payhist').filter((x) => x.co === co).sort(by('year')).map((x) => [`${x.year}년`, x.div + x.buy, n(x.div + x.buy)]), [`${r.year}년 계획`, (r.lo + r.hi) / 2, r.lo === r.hi ? `약 ${n(r.lo, 0)}` : `${n(r.lo, 0)}~${n(r.hi, 0)}`], ...p.years.map((y, i) => [`${y}년`, p.own[i], n(p.own[i], 0), 'fc'])]}; }), mx = Math.max(...L.flatMap((x) => x.v.map((y) => y[1])));
    box.replaceChildren(E('div', box.clientWidth >= 760 ? 'g2' : 'stackv', L.map((x) => hbars(x.co, `시가총액 ${n(x.cap, 0)}조 원`, x.v.map(([t, y, z, k]) => ({name: t, w: (y / mx) * 100, val: [`${z}조 원`, sm(`시가총액의 ${n((y / x.cap) * 100)}%`)], k})), {bl: '84px', br: '112px'}))));
  },
  // 자기자본을 사업에 쓰는 자본과 순현금으로 나눈다
  payeq(box) {
    const L = COS.map(([co]) => { const v = plans(co).slice(0, 3), eq = (y) => (one('annual', (x) => x.co === co && x.year === y) || {}).eq, h = D('payhist').filter((x) => x.co === co && num(x.cash) && eq(x.year)).sort(by('year')).pop(); return {co, v: [...(h ? [[`${h.year}년 말`, eq(h.year), h.cash, '실적']] : []), ...v.map((x) => [`${x.pct}% 환원`, x.eq, x.cash, `${x.year}년 말`])]}; }), mx = Math.max(...L.flatMap((x) => x.v.map((y) => y[1])));
    box.replaceChildren(key2('사업에 쓰는 자본', '순현금'), E('div', box.clientWidth >= 760 ? 'g2' : 'stackv', L.map((x) => hbars(x.co, '', x.v.map(([t, e, c, u]) => ({name: t, sub: u, w: ((e - c) / mx) * 100, w2: (c / mx) * 100, val: [`${n(e, 0)}조 원`, sm(`순현금 ${n(c, 0)}조 원`)]})), {bl: '84px', br: '112px'}))));
  },
  payroe(box) { const y = plans('sec')[0].year; grid4(box, 'payroe', 'payo', () => 'ROE', ['fc', 'in'], (co, k, p) => `${n(plans(co).find((r) => r.pay === p)[k === 'fc' ? 'roe28' : 'roe'])}%`, (co, k) => (k === 'fc' ? [`${y}년`, sm('증권사 전망')] : [`${y + 1}년 이후`, sm('주가에 담긴 이익')])); },
  // 지금 주가에 필요한 이익의 범위: 쌓인 현금을 모두 돌려받을 때와 이자만 나올 때
  payprice(box) {
    const L = COS.map(([co]) => { const v = plans(co).slice(0, 3), a = one('roe_avg', (x) => x.co === co); return {co, v: [[`${a.to}년 실적`, a.ni, a.ni], ...v.map((x) => [`${x.pct}% 환원`, x.low, x.need])]}; }), mx = Math.max(...L.flatMap((x) => x.v.map((y) => y[2])));
    box.replaceChildren(key2('쌓인 현금까지 모두 돌려받을 때', '쌓인 현금에서 이자만 나올 때'), E('div', box.clientWidth >= 760 ? 'g2' : 'stackv', L.map((x) => hbars(x.co, `요구수익률 ${n(plans(x.co)[0].rate)}%`, x.v.map(([t, a, z]) => ({name: t, w: (a / mx) * 100, w2: ((z - a) / mx) * 100, val: a === z ? `${n(a, 0)}조 원` : `${n(a, 0)}~${n(z, 0)}조 원`})), {bl: '84px', br: '100px'}))));
  },
  paygrid(box) { grid4(box, 'paygrid', 'payg', () => '요구수익률', ['avg', '10', '12', '15'], (co, k, p) => n(one('after', (r) => r.key === `${co}-${k}-${p}`).ni, 0), (co, k) => [`${n(one('after', (r) => r.key === `${co}-${k}-now`).rate, k === 'avg' ? 1 : 0)}%`, k === 'avg' ? sm('과거 평균') : ''], 'avg'); },
  payirr(box) { const g = (co, k) => one('payirr', (r) => r.key === `${co}-${k}-now`); grid4(box, 'payirr', 'payi', () => [`${window.MMval.now('sec').from}년 이후`, E('br'), '사업 이익'], ['was', 'q', 'h'], (co, k, p) => `${n(one('payirr', (r) => r.key === `${co}-${k}-${p}`).irr)}%`, (co, k) => { const r = g(co, k); return [`${n(r.biz, 0)}조 원`, sm(k === 'was' ? `${r.year}년 실적` : `${r.year}년 전망의 ${k === 'q' ? '4분의 1' : '절반'}`)]; }); },
  payvs(box) {
    const [a, c] = ['sec', 'hyn'].map((k) => plans(k)), z = (v) => v.find((r) => r.pay === 'full');
    box.replaceChildren(E('div', '', E('h3', '', '요구수익률을 낮추는 이유'), E('p', '', `돈을 일찍 돌려받을수록 먼 미래의 이익에 덜 기대게 됩니다. 요구수익률이 1%포인트 바뀔 때 계산한 가치는 환원 비율이 ${T.ratio2()}이면 ${A} ${n(a[0].swing)}%, ${B} ${n(c[0].swing)}% 움직이고, 100%이면 ${n(z(a).swing)}%와 ${n(z(c).swing)}%만 움직입니다. 현금을 낮은 이자로 쌓아 둔다는 우려도 줄어듭니다.`)), E('div', '', E('h3', '', '요구수익률을 높이는 이유'), E('p', '', `안전한 현금이 나가면 실적이 크게 변하는 사업의 비중이 커집니다. ${one('returns').year}년 몫을 모두 돌려준 뒤의 순현금은 시가총액의 ${n(a[0].w, 0)}%와 ${n(c[0].w, 0)}%로 계산됩니다. 이 현금을 빼면 사업만의 요구수익률은 ${n(a[0].kbiz)}%와 ${n(c[0].kbiz)}%로, 회사 전체의 ${n(a[0].rate)}%와 ${n(c[0].rate)}%보다 높습니다.`)));
  },
  // 직접 계산하기: 처음 값은 지금 주가와 같아지게 맞춘다
  payres(box) {
    const r = payCalc(), gap = (r.value / r.x.q.price - 1) * 100, same = Math.abs(gap) < .05, L = [[`${r.y0}~${r.y1}년 환원`, '두 해 합계', `${n(r.sum, 0)}조 원`, `시가총액의 ${n((r.sum / r.cap) * 100, 0)}%`], [`${r.y1}년 말 자기자본`, `순현금 ${n(r.cash, 0)}조 원 포함`, `${n(r.eq, 0)}조 원`, `${r.to}년 말의 ${n(r.eq / r.was)}배`], [`${r.y1 + 1}년 이후 ROE`, '현금 이자를 더한 이익 기준', `${n(r.roe)}%`, `과거 평균 ${n(r.mean)}%`], ['소각으로 줄어드는 주식', '지금 주가로 산다고 가정', `${n(r.cut)}%`, `주당순이익 ${s((1 / (1 - r.cut / 100) - 1) * 100)}%`], ['지금 주가에서 얻는 수익률', '위의 이익과 환원 기준', `연 ${n(r.irr)}%`, `요구수익률 ${n(r.rate)}%`]];
    box.replaceChildren(E('div', 'pbig', sm('계산한 주당 가치'), b(won(Math.round(r.value / 100) * 100)), E('span', '', same ? '지금 주가와 같습니다' : ['지금 주가보다 ', P(gap)])), E('ul', 'rl', L.map(([t, u, v, w]) => E('li', '', E('div', 'rw', E('span', 'l', b(t), sm(u)), E('span', 'r', b(v), sm(w)))))));
  },
  livepay(box) { const r = payCalc(), gap = (r.value / r.x.q.price - 1) * 100; box.replaceChildren(E('span', '', '계산한', E('br'), '주당 가치'), E('span', '', pick.payco === 'sec' ? A : B, b(won(Math.round(r.value / 100) * 100))), E('span', '', '지금 주가와 비교', b(Math.abs(gap) < .05 ? '같음' : P(gap)))); },
  // 번 현금의 사용처: 설비투자 비율의 변화, 다음 해의 쓰임새
  paycash(box) {
    const f = one('fund_now'), wide = box.clientWidth >= 760, v = ['sec', 'hyn'].map((k) => ({...one('paycash', (r) => r.co === k), r: one('returns', (r) => r.id === k)})), T3 = [['설비투자', 'capex', 'var(--c3)'], ['주주환원', 'back', ''], ['남는 현금', 'rest', 'lt']], {r} = v[0], pc = (x) => (x.capex / x.ocf) * 100, mx = Math.max(...v.flatMap((x) => [...x.r.cx.map((y) => y[1]), pc(x)]));
    box.replaceChildren(E('p', 'unit', '영업으로 번 현금 가운데 설비투자에 쓴 비율. 빗금은 전망입니다.'), E('div', wide ? 'g2' : 'stackv', v.map((x) => hbars(x.co, '', [...x.r.cx.map(([t, y]) => ({name: t, w: (y / mx) * 100, val: `${n(y)}%`})), {name: `${x.year}년`, w: (pc(x) / mx) * 100, val: `${n(pc(x))}%`, k: 'fc'}], {bl: '118px', br: '60px'}))), E('h3', 'cap gap28', `${v[0].year}년에 버는 현금을 쓰는 곳(전망)`), E('div', wide ? 'g2' : 'stackv', v.map((x) => hbars(x.co, `영업으로 버는 현금 ${n(x.ocf, 0)}조 원`, T3.map(([t, k, c]) => ({name: t, w: (x[k] / x.ocf) * 100, c: c.startsWith('var') ? c : null, lt: c === 'lt', val: [`${n((x[k] / x.ocf) * 100, 0)}%`, sm(`${n(x[k], 0)}조 원`)]})), {bl: '84px', br: '80px'}))),
      E('p', 'note', `미국 빅테크 ${f.n}곳은 ${f.period}에 번 현금의 ${n(f.ratio, 0)}%를 설비에 썼습니다. 이 투자가 메모리 회사의 매출이 되고, 메모리 회사는 번 현금의 일부만 설비에 쓰기 때문에 남는 돈이 큽니다. 환원 비율이 ${T.ratio2()}이면 설비투자가 10조 원 늘 때 환원은 ${n(r.ratio / 10, 0)}조 원 줄어듭니다. 설비투자 전망은 ${r.capex_by}, 잉여현금흐름 전망은 `, link(r.fcf_by, r.fcf_url), `, 지난 비율은 `, link(r.cx_by, r.cx_url), ' 기사의 값입니다.'));
  },
  // 자사주: 같은 금액으로 없앨 수 있는 주식은 주가에 따라 달라진다
  paybuy(box) {
    const L = ['sec', 'hyn'].map((k) => plans(k)[0]), f = (r, up) => { const x = (sum(r.own) / 2 / (r.cap * (1 + up))) * 100; return [`${n(x)}%`, sm(`주당순이익 ${s((1 / (1 - x / 100) - 1) * 100, 0)}%`)]; };
    box.replaceChildren(table([['매입 가격'], [A, 'r'], [B, 'r']], [[-.2, '20% 낮을 때'], [0, '지금 주가'], [.2, '20% 높을 때'], [.5, '50% 높을 때']].map(([u, t]) => ({c: u ? '' : 'cur', k: [b(t), f(L[0], u), f(L[1], u)]})), {cls: 'vt', w: [28, 36, 36]}), (() => { const p = one('relval', (r) => r.id === 'pref'); return p ? E('p', 'note', `${A} 우선주는 보통주보다 ${n(p.value)}% 싸게 거래됩니다(${md(p.asof)}). 같은 금액으로 우선주를 사면 보통주보다 ${n((1 / (1 - p.value / 100) - 1) * 100, 0)}% 많은 주식을 없앨 수 있고, 두 주식의 배당금이 거의 같아 앞으로 줄 배당도 그만큼 더 줄어듭니다.`) : ''; })());
  },
  // 다른 메모리 회사의 환원 기준
  paypeer(box) {
    const me = D('returns').slice().sort(by('order')).map((r) => [b(r.name), r.policy, `${r.year}년 ${r.lo === r.hi ? `약 ${n(r.lo, 0)}` : `${n(r.lo, 0)}~${n(r.hi, 0)}`}조 원을 계획했고, 이 가운데 ${n(r.done, r.done % 1 ? 1 : 0)}조 원을 집행했거나 확정했습니다.`, link(`${md(r.asof)} 기사`, r.url)]);
    box.replaceChildren(...rows(box, [['회사'], ['환원 기준'], ['최근 환원'], ['출처', 'nw']], [...me, ...[...D('paypeer')].sort(by('order')).map((r) => [b(r.name), r.policy, r.recent, srcs(r)])], {main: 1, w: [15, 24, 45, 16]}));
  },
  payrule(box) { box.replaceChildren(facts([...D('payrule')].sort(by('order')), true, box.clientWidth >= 700)); },
  flows(box) {
    const f2 = [...D('flow2')].sort(by('order')), y = f2.find((r) => r.sec), et = f2.find((r) => r.both), L = [...(y ? [[[b(y.item), sm(y.note)], y.sec, y.hyn]] : []), ...pair([['외국인 지분율', (r) => [`${n(r.own)}%`, sm(`2025년 말 ${n(r.own_base)}%. ${r.own_note}`)]], ['12월 외국인 순매도', (r) => [`${n(r.sell)}조 원`, sm(`${md(r.sell_from)}부터 ${md(r.sell_to)}까지`)]], ['공매도 잔고', (r) => [`${n(r.short_now, 0)}만 주`, sm(`${md(r.short_from)}에는 ${n(r.short_prev, r.short_prev < 10 ? 1 : 0)}만 주`)]], ['자사주 매입', (r) => r.buyback, null, 'txt'], ['확인한 기사', (r) => link('기사 보기', r.url), null, 'txt']], 'flows')];
    box.replaceChildren(...(box.clientWidth < 640 ? pairs(box, L) : [table([[''], [A], [B]], L.map((r) => r.slice(0, 3)), {w: [28, 36, 36]})]), et ? E('p', 'note', b(et.item), ` ${et.both}입니다. ${et.note} 출처: `, link(`${et.source}, ${md(et.asof)}`, et.url), '.') : '');
  },
  rel(box) {
    const r = one('rel_ratio'), v = [...D('relval')].sort(by('order')), p = v.filter((x) => x.id.startsWith('per')), f = one('flows', (x) => x.id === 'hyn'), slim = box.clientWidth < 700, each = p.map((x) => E('span', {style: 'display:block'}, `${x.name} ${n(x.value)}배`)), pv = p.map((x) => x.value);
    box.replaceChildren(...rows(box, [['비교 대상'], ['지금 값'], ['과거와 비교'], ['출처', 'nw'], ...(slim ? [['종목별 값']] : [])], [[b(`${A}와 ${B}의 주가 비율`), `${n(r.ratio)}%`, `2010년 이후 하위 ${n(Math.max(1, r.pct), 0)}% 수준입니다. 비율이 12개월 평균보다 낮았던 달에도 6개월 뒤에는 중앙값으로 ${n(Math.abs(r.low6))}% 더 ${r.low6 < 0 ? '낮아졌으므로' : '높아졌으므로'}, 낮다는 이유만으로 되돌아온다고 보기는 어렵습니다.`, '종가로 계산'], [b(`${B} ADR과 국내 주가`), `ADR이 ${s(f.adr)}%`, `${md(f.adr_asof)} 종가 기준입니다. 국내 주식을 ADR로 바꾸는 물량과 절차에 제한이 있어 차이가 오래 이어지고 있습니다. 차이가 줄면 미국 투자자의 수요가 약해졌거나 전환이 늘었다는 뜻입니다.`, '종가로 계산'], ...v.filter((x) => !x.id.startsWith('per')).map((x) => [b(x.name), `${n(x.value, x.value % 1 ? 1 : 0)}${x.unit}`, x.note, src(x)]), [b('12개월 선행 PER'), slim ? `${n(Math.min(...pv))}~${n(Math.max(...pv))}배` : each, '네 종목 모두 이익이 크게 줄 것이라고 가정한 가격입니다. PER은 이익이 가장 많을 때 가장 낮게 보이므로 저평가의 근거로만 쓰기는 어렵습니다.', src(p[p.length - 1]), ...(slim ? [each] : [])]].map((k) => (slim && k.length < 5 ? [...k, '–'] : k)), {main: 1, min: 700, w: [20, 18, 49, 13]}));
  },

  // ----- 가격 -----
  // 맨 위 표: 네 품목의 현물가와 계약가 방향
  pxtop(box) {
    const r = one('rdimm_now'), sp = (k) => one('spot_now', (x) => x.key === k), g = one('gap'), c = last(D('contract_chg').filter((x) => num(x.nand))), wk = (x) => `${Math.round((day(x.date) - day(x.ref_date)) / 7)}주 전보다 `, no = E('span', 'no', '공개 자료 없음');
    const d5 = sp('ddr5'), tl = sp('tlc'), m = pxLast('module'), nd = pxLast('nand_px'), wks = [r, d5, tl].map(wk), one1 = wks.every((x) => x === wks[0]);
    const spot = (v, x) => [b(v), sm(one1 ? '' : wk(x), P(x.chg4w)), sm(md(x.date))], way = (v, t, m, base) => [E('b', v > .05 ? 'up' : v < -.05 ? 'dn' : '', v > .05 ? '상승 ' : v < -.05 ? '하락 ' : '보합 ', E('span', '', s(v), '%')), sm(t), sm(m, ', ', E('span', 'nw', base))];
    const L = [['서버용 D램', 'RDIMM 32GB', spot(`${n(r.price, 0)}달러`, r), way(m.chg, 'D램 모듈 수출 단가', pxMon(m), '전 분기보다')], ['서버용 낸드', '기업용 SSD', no, way(nd.chg, '낸드 수출물가', pxMon(nd), '전 분기보다')], ['소비자용 D램', 'PC용 DDR5 16Gb', spot(`${n(d5.price, 2)}달러`, d5), way(g.mom, 'DDR5 16Gb 계약가', `${+g.month.slice(5)}월`, '전월보다')], ['소비자용 낸드', '512Gb 웨이퍼', spot(`${n(tl.price, 2)}달러`, tl), way(c.nand, '128Gb 계약가', `${+c.month.slice(5)}월`, '전월보다')]];
    box.replaceChildren(table([['품목'], [['현물가', one1 ? sm(wks[0]) : '']], ['계약가 방향']], L.map(([t, u, x, y]) => [[b(t), sm(u)], x, y]), {cls: 'pxt', w: [30, 29, 41]}));
  },
  steps(box) {
    const r = one('rdimm_now'), d5 = one('spot_now', (x) => x.key === 'ddr5'), g = one('gap'), m = pxLast('module'), done = D('earnings').filter((x) => x.kind === '실적').map((x) => x.quarter).sort().pop(), use = (q) => one('usefc', (x) => x.item === 'srv' && x.quarter === q), wk = (x) => `${Math.round((day(x.date) - day(x.ref_date)) / 7)}주 전보다`, now = use(M.step(done, 1)), nx = use(M.step(done, 2));
    const L = [['현물가', ['서버용 RDIMM 32GB', `${n(r.price, 0)}달러, ${md(r.date)}`, P(r.chg4w), wk(r)], ['PC용 DDR5 16Gb', `${n(d5.price, 2)}달러`, P(d5.chg4w)]], ['계약가', now ? ['서버용 D램 전망', `${Q(now.quarter)}, ${now.org}`, useVal(now), '전 분기보다'] : null, ['PC용 DDR5 16Gb', `${n(g.contract, 2)}달러, ${+g.month.slice(5)}월`, P(g.mom)]], ['수출 단가', ['D램 모듈', `${pxMon(m)}, 관세청`, P(m.chg), '전 분기보다']], ['다음 분기 계약가 전망', nx ? ['서버용 D램', `${Q(nx.quarter)}, ${nx.org}`, useVal(nx), '전 분기보다'] : null]];
    box.replaceChildren(E('ol', 'steps two2', L.filter(([, v]) => v).map(([t, v, x]) => E('li', '', E('h3', '', t), E('div', 'row', E('span', 'l', b(v[0]), sm(v[1])), E('span', 'r', b(v[2]), sm(v[3]))), x ? E('p', 'aux', E('span', '', x[0]), E('span', '', x[1], ' ', x[2])) : ''))));
  },
  rdimm(box) { const v = [...D('spot')].filter((r) => r.rdimm).sort(by('date')); lines(box, {h: 240, zero: true, label: '서버용 D램 모듈 RDIMM 32GB 현물가', fy: (x) => n(x, 0), ft: (x) => `${n(x, 0)}달러`, series: [{name: 'RDIMM 32GB', c: C.g[0], dots: true, pts: pts(v, 'rdimm', (r) => mday(day(r.date)), (r) => md(r.date))}]}); },
  mod64(box) { box.replaceChildren(table([['시점'], ['현물가(달러)', 'r'], ['계약가(달러)', 'r'], ['괴리율', 'r']], [...D('mod64')].sort(by('order')).map((r) => [b(r.name), n(r.spot, 0), n(r.contract, 0), [b(`${s((r.spot / r.contract - 1) * 100, 0)}%`), r.one ? '' : sm('참고값')]]), {cls: 'm64'})); },
  mod64src(box) { const f = (id) => one('pxfact', (r) => r.id === id); box.replaceChildren(E('div', 'prose', [...D('mod64')].sort(by('order')).filter((r) => r.note).map((r) => E('p', '', r.note, ' 출처: ', ...cites(r.src), '.')), ['citi', 'sks'].map(f).filter(Boolean).map((r) => E('p', '', r.text, ' 출처: ', ...cites(r.src), '.')))); },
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
    const v = D('ladder'), mx = Math.max(...v.map((r) => Math.abs(r.chg))), W = {현물: '유통 시장의 현물가', 계약: '대형 고객과의 계약가', 수출: '수출 단가', 전망: '다음 분기 계약가 전망'}, sp = new Map(D('spot_now').map((r) => [r.item, Math.round((day(r.date) - day(r.ref_date)) / 7)])), slim = box.clientWidth < 640;
    const info = (r) => (r.value ? `${n(r.value, r.d)}달러, ${r.asof.length === 7 ? `${+r.asof.slice(5)}월` : md(r.asof)}` : `${Q(r.asof)}, ${r.sub}`), chg = (r) => (r.lo !== undefined ? E('span', r.chg < 0 ? 'dn' : 'up', `${s(r.lo, 0)}~${n(r.hi, 0)}%`) : P(r.chg)), base = (r, g) => { const w = [...sp].find(([k]) => r.name.includes(k.slice(0, 8)) && g === '현물'); return w ? `${w[1]}주 전보다` : r.basis; };
    if (slim) { box.replaceChildren(E('ul', 'rl', Object.keys(W).flatMap((g) => [E('li', 'rg', W[g]), ...v.filter((r) => r.group === g).map((r) => E('li', '', E('div', 'rw', E('span', 'l', b(r.name), sm(info(r))), E('span', 'r', b(chg(r)), sm(base(r, g))))))]))); return; }
    box.replaceChildren(...Object.keys(W).map((g) => E('div', {style: 'margin-bottom:24px'}, E('h3', {style: 'border-bottom:1px solid var(--line);padding-bottom:7px;margin-bottom:6px'}, W[g]), v.filter((r) => r.group === g).map((r) => { const l = E('span', {style: `position:absolute;top:0;bottom:0;border-radius:${r.chg < 0 ? '4px 0 0 4px' : '0 4px 4px 0'};background:${r.chg < 0 ? C.dn : C.up};width:${(Math.abs(r.chg) / mx) * 46}%;${r.chg < 0 ? 'right:54%' : 'left:46%'}`}); return E('div', {class: 'bar', style: '--bl:190px;--br:108px'}, E('span', '', r.name, sm(info(r))), E('div', {style: 'position:relative;height:16px'}, E('span', {style: 'position:absolute;left:46%;right:auto;top:-9px;bottom:-9px;width:1px;background:var(--line)'}), l), E('span', '', chg(r), sm(base(r, g)))); }))));
  },
  phasetable(box) { const c = one('phase_now'); box.replaceChildren(table([['국면'], [A, 'r'], [B, 'r'], ['관측', 'r']], D('phase_stats').map((r) => ({c: r.phase === c.phase ? 'cur' : '', k: [[b(r.phase), r.phase === c.phase ? sm('지금') : ''], [P(r.sec_med), sm(`오른 비율 ${n(r.sec_win, 0)}%`)], [P(r.hyn_med), sm(`오른 비율 ${n(r.hyn_win, 0)}%`)], [`${r.months}개월`, sm(`${r.episodes}차례`)]]})))); },

  // ----- 수출 -----
  itemtable(box) { box.replaceChildren(...rows(box, [['품목'], ['수출액', 'r'], ['1년 전 대비', 'r'], ['단가(전 분기 대비)', 'r'], ['물량(전 분기 대비)', 'r']], D('cust_items').filter((r) => !r.group).map((r) => [b(r.name), `${n(r.usd, 0)}억 달러`, P(r.yoy, 0), P(r.pq, 0), P(r.wq, 0)]), {main: 1, side: 2, sidel: '1년 전보다 '})); },
  check(box) {
    const v = D('cust_check'), L = [['수출 단가', 'price'], ['계산에 쓴 가격', 'price_set'], ['수출 물량', 'vol'], [`${A} 출하 전망`, 'sec'], [`${B} 출하 전망`, 'hyn']];
    box.replaceChildren(E('h3', 'cap', '실적 계산의 가정과 비교'), table([['전 분기 대비'], ...v.map((r) => [r.name, 'r'])], L.map(([t, k]) => [t, ...v.map((r) => P(r[k], 0))])), E('p', 'note', '고용량 제품의 비중이 바뀌어도 수출 단가가 움직이므로 계약가 상승률과 정확히 같지는 않습니다.'));
  },
  cty(box) { box.replaceChildren(...rows(box, [['나라'], ['수출액', 'r'], ['비중', 'r'], ['1년 전 대비', 'r'], ['3개월 전 대비', 'r'], ['주요 품목']], D('cust_cty').map((r) => [b(r.country), `${n(r.usd, r.usd < 10 ? 1 : 0)}억 달러`, `${n(r.share)}%`, P(r.yoy, 0), P(r.chg3, 0), r.top]), {main: 1, side: 3, sidel: '1년 전보다 ', sub: 2, subl: '비중 ', cut: 6, unit: '곳'})); },

  // ----- 수급 -----
  balance(box) {
    const m = Object.fromEntries(D('house_mid').map((r) => [r.key, r])), mx = Math.max(...Object.values(m).map((r) => r.median));
    box.replaceChildren(E('div', 'duel', ['27', '28'].map((y) => { const d = m[`d${y}`], q = m[`s${y}`], v1 = (v) => +n(v).replace('−', '-').replace(/,/g, ''), g = v1(d.median) - v1(q.median); return E('div', '', E('h3', '', `20${y}년`), bars([{name: '수요', w: (d.median / mx) * 100, c: C.g[0], val: `${s(d.median)}%`}, {name: '공급', w: (q.median / mx) * 100, c: C.g[3], val: `${s(q.median)}%`}], {bl: '40px', br: '66px'}), E('p', '', b(Math.abs(g) < .05 ? '수요와 공급이 같은 속도로 늘어납니다.' : `${g > 0 ? '수요가' : '공급이'} ${n(Math.abs(g))}%포인트 더 빠르게 늘어납니다.`)), E('p', 'unit', `숫자로 공개한 기관만 집계했습니다(수요 ${d.count}곳, 공급 ${q.count}곳).`)); })));
  },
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

  // ----- 점유율 -----
  shares(box) {
    const P3 = [['dram', 'D램'], ['nand', '낸드'], ['hbm', 'HBM']], wide = box.clientWidth >= 760, col = {sec: C.a, hyn: C.b}, draws = [];
    const one3 = ([p, t]) => { const v = D('share_now').filter((r) => r.product === p).sort((x, y) => y.value - x.value), ch = E('div', {'data-k': p}); draws.push(ch); return E('div', '', wide ? E('h3', 'cap', t) : '', E('div', {style: wide ? 'min-height:226px' : null}, bars(v.map((r) => ({name: MK[r.maker], w: (r.value / v[0].value) * 100, c: col[r.maker] || C.c3, val: [b(`${n(r.value, 0)}%`), r.chg === null ? '' : sm(r.chg === 0 ? '같음' : P(r.chg, 0, '%포인트'))]})), {bl: '92px', br: '74px'})), E('p', 'unit gap20', '분기별 매출 점유율(%)'), ch); };
    box.replaceChildren(...(wide ? [E('div', 'g3', P3.map(one3))] : [chooser(box, 'shares', '제품', P3, 'prod'), one3(P3.find(([k]) => k === pick.prod))])); draws.forEach((e) => V.share3(e));
  },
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
  fabseg(box) { const wide = innerWidth >= 1024, L = [...(wide ? [['all', '전체']] : []), ['sec', A], ['hyn', B], ['mu', '마이크론'], ['etc', wide ? '그 외 업체' : '그 외']]; if (!L.some(([k]) => k === pick.fab)) pick.fab = 'sec'; const e = E('div', {class: 'seg', role: 'group', 'aria-label': '회사'}); box.replaceChildren(e); seg(e, L, 'fab', () => draw('fabline')); },
  fabtab(box) {
    const V0 = new Map(D('fab_view').map((r) => [r.key, r])), all = [...D('fabs')].sort(by('order')), two = (t, s2) => { if (!t) return '–'; const [x, y] = t.split('|'); return [x, s2 || y ? sm(s2 || y) : '']; };
    const row = (r) => { const v = V0.get(r.id); return [[b(r.name), sm(r.product)], two(r.begin_t), two(r.room_t), r.start_t ? two(r.start_t) : v.from ? [Q(window.MMcust.quarter(v.from)), sm('추정')] : '–', v.quarter ? Q(v.quarter) : '–', two(r.cap_t, r.cap_n), two(r.inv_t, r.inv_n), srcs(r)]; };
    box.replaceChildren(...rows(box, [['공장'], ['착공'], ['준공(클린룸)'], ['양산 시작'], ['수율 안정화'], ['월 생산능력'], ['투자액'], ['출처']], [...new Set(all.map((r) => r.co))].flatMap((k) => [{c: 'grp', k: [FAB[k] || k]}, ...all.filter((r) => r.co === k).map(row)]), {main: 4, min: 860, w: [17, 11, 12, 11, 11, 14, 12, 12]}));
  },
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
    lines(box, {h: 280, label: '영업이익 컨센서스의 변화', fv: (x) => n(x, 1), series: k.map(([f, nm, c]) => ({name: nm, c, dots: true, pts: v.filter((r) => num(r[f])).sort(by('date')).map((r) => ({x: mday(day(r.date)), v: r[f], t: `${md(r.date)} 보도(조 원)`}))}))});
  },
  nowcast(box) {
    box.replaceChildren(table([['단위: 조 원'], [B, 'r'], [`${A} 메모리`, 'r']], (() => { const [h, a] = ['hyn', 'sec'].map((k) => one('cust_est', (r) => r.co === k)), row = (t, f, c) => ({c, k: [t, f(h), f(a)]}); return [row('이번 분기 수출', (r) => [n(r.x), sm('전 분기보다 ', P(r.exp_chg))]), row('수출로 계산한 매출', (r) => n(r.est), 'sum'), row('평균 오차 범위', (r) => `${n(r.lo, 0)}~${n(r.hi, 0)}`), row('컨센서스', (r) => (r.cons ? [n(r.cons), sm('차이 ', P(r.diff))] : '발표되지 않음')), row('직전 분기 매출', (r) => n(r.last))]; })()));
  },
  back(box) { cols(box, {h: 230, max: 46, label: 'SK하이닉스 매출의 컨센서스 대비 차이', names: ['수출로 계산한 값(%)', '실제 매출(%)'], c: [C.c4, C.b], lab: 'none', fy: (x) => `${s(x, 0)}%`, ft: (x) => (num(x) ? `${s(x)}%` : '–'), rows: D('cust_back').map((r) => ({x: qx(r.quarter), v: [r.est_gap, r.real_gap], g: r.real === null, now: r.real === null, t: Q(r.quarter)}))}); },
  flow(box) { const v = [...D('market')].filter((r) => num(r.frgn)).sort(by('month')).slice(-12); cols(box, {h: 230, sign: true, label: '외국인의 월별 코스피 순매수', fl: (x) => s(x, 0), fy: (x) => n(x, 0), ft: (x) => `${s(x)}조 원`, name: '순매수', rows: v.map((r, i) => ({x: `${+r.month.slice(5)}월`, v: [r.frgn], now: i === v.length - 1, t: ym(r.month)}))}); },
  us10(box) { lines(box, {h: 230, label: '미국 10년 국채 금리', fy: (x) => n(x, 1), fv: (x) => n(x, 2), ft: (x) => `${n(x, 2)}%`, series: [{name: '미국 10년', c: C.a, pts: pts([...D('market')].sort(by('month')), 'us10')}]}); },
  future(box) {
    const v = futureCalc(); $('#fperv').textContent = `${n(v.k, v.k % 1 ? 1 : 0)}배`;
    box.replaceChildren(...D('future').map((r, i) => { const hi = r.eps * v.k, p = v.p[i], e = E('em', '', `현재 ${won(r.price)}`), x = E('div', 'fut', E('div', 'ax'), e, E('span', {style: 'left:0'}, '과거 수준으로 돌아감', b(won(Math.round(r.low / 1e3) * 1e3))), E('span', {style: 'right:0;text-align:right'}, '이익 유지', b(won(Math.round(hi / 1e3) * 1e3)))); e.style.left = `min(max(0px, calc(${p}% - 60px)), calc(100% - 150px))`; const W = box.clientWidth, w = tw(`현재 ${won(r.price)}`) * 1.16 + 16, left = Math.min(Math.max(0, (W * p) / 100 - w / 2), W - w); e.style.left = `${left}px`; e.style.setProperty('--p', `${(W * p) / 100 - left}px`); return E('div', {style: 'margin-top:14px'}, E('h3', '', `${r.name}: 이익이 유지될 가능성 ${n(p, 0)}%`), x); }));
  },
  strip(box) {
    const f = frame(box, 232, '증권사 전망과 주가에 담긴 영업이익'), mx = 800, un1 = f.w < 460 ? '' : '조 원', X = (v) => (v / mx) * (f.w - 12) + 4, v = D('brokers').filter((r) => r.y2027), fc = D('cons_view');
    [0, 200, 400, 600, 800].forEach((t) => f.g.append(G('line', {class: t ? 'gl' : 'zl', x1: X(t), x2: X(t), y1: 0, y2: 206}), text(Math.min(X(t), f.w - 14), 224, n(t, 0), 'middle')));
    COS.forEach(([co, nm], i) => { const y = 58 + i * 102, r = one('implied', (x) => x.co === co), c = fc.find((x) => x.co === co && x.period === '2027'); f.g.append(text(12, y - 34, nm, 'start', 'k'), G('line', {class: 'gl', x1: 4, x2: f.w, y1: y, y2: y}));
      v.filter((x) => x.co === co).forEach((x) => { const d = G('circle', {cx: X(x.y2027), cy: y, r: 6, style: `fill:${co === 'sec' ? C.a : C.b};fill-opacity:.42`}); hover(d, () => [x.house, [['2027년 영업이익', `${n(x.y2027)}조 원`]]]); f.g.append(d); });
      f.g.append(G('rect', {x: X(c.op) - 2, y: y - 14, width: 4, height: 28, rx: 2, style: `fill:var(--ink)`}), text(X(c.op), y + 30, `컨센서스 ${n(c.op, 0)}${un1}`, 'middle', 'k'), G('circle', {cx: X(r.op), cy: y, r: 7, style: `fill:var(--paper);stroke:${C.up};stroke-width:3.5`}), text(X(r.op), y + 30, `주가에 담긴 이익 ${n(r.op, 0)}${un1}`, 'middle', 'k')); });
  },
  pbr(box) { const v = D('pbr_hist'); lines(box, {h: 270, label: '두 회사의 월별 PBR', zero: true, fy: (x) => n(x, 0), fv: (x) => `${n(x, 2)}배`, series: [{name: A, c: C.a, pts: pts(v, 'sec')}, {name: B, c: C.b, pts: pts(v, 'hyn')}]}); },
  pbrtable(box) { const now = ['sec', 'hyn'].map((k) => one('pbr_stat', (r) => r.co === k)); box.replaceChildren(table([['PBR 수준별 1년 뒤 주가(중앙값)'], [A, 'r'], [B, 'r']], D('pbr_return').map((r) => ({c: '', k: [[b(r.name), sm(r.key === 'low' ? `${n(r.sec_edge, 2)}배 이하, ${n(r.hyn_edge, 2)}배 이하` : r.key === 'high' ? `${n(r.sec_edge, 2)}배 이상, ${n(r.hyn_edge, 2)}배 이상. 지금 두 회사가 있는 구간` : '그 사이')], [P(r.sec_med, 0), sm(`오른 비율 ${n(r.sec_win, 0)}%`)], [P(r.hyn_med, 0), sm(`오른 비율 ${n(r.hyn_win, 0)}%`)]]}))), E('p', 'note', `2013~2025년의 매월 말 기준입니다. 12개월 구간이 서로 겹치고 2025~2026년의 급등이 들어 있습니다.`)); },
  scenario(box) { const v = D('scenario'); box.replaceChildren(table([['시나리오'], [un('2027년 영업이익', '조 원'), 'r'], [un('2028년 영업이익', '조 원'), 'r'], ['PER(배)', 'r'], ['PBR(배)', 'r'], ['ROE(%)', 'r']], COS.flatMap(([co, nm]) => [{c: 'grp', k: [coName(co), '', '', '', '', '']}, ...v.filter((r) => r.co === co).map((r) => [r.name, n(r.op27, 0), n(r.op28, 0), n(r.per), n(r.pbr, 2), n(r.roe, 0)])]), {tight: true, w: [16, 17, 17, 17, 17, 16]})); },
  spot(box) {
    const p = pts([...D('spot')].filter((r) => r.date >= '2025-09-01').sort(by('date')), 'ddr5', (r) => mday(day(r.date)), (r) => md(r.date)), c = pts([...D('contract')].filter((r) => r.month >= '2025-09').sort(by('month')), 'ddr5', (r) => mi(r.month) + .97, (r) => `${ym(r.month)} 계약가`);
    lines(box, {h: 300, label: 'DDR5 16Gb 현물가와 계약가', zero: true, fv: (x) => n(x, 2), ft: (x) => `${n(x, 2)}달러`, key: box.clientWidth >= 520, series: [{name: '현물가', c: C.g[0], dots: true, pts: p}, {name: '계약가', c: C.g[2], pts: c, w: 3}]});
  },
  mom(box) { const k = box.dataset.k, v = D('contract_chg').filter((r) => num(r[k])).slice(-15); cols(box, {h: 220, sign: true, label: '전월 대비 계약가 등락률', fl: (x) => s(x, 0), fy: (x) => n(x, 0), ft: (x) => `${s(x)}%`, name: '전월보다', rows: v.map((r, i) => ({x: `${+r.month.slice(5)}월`, v: [r[k]], now: i === v.length - 1, t: ym(r.month)}))}); },
  fc(box) { const k = box.dataset.k, done = D('earnings').filter((r) => r.kind === '실적').map((r) => r.quarter).sort().pop(), v = [...D('cforecast')].filter((r) => num(r[`${k}_lo`])).sort(by('quarter')); cols(box, {h: 220, sign: true, label: '분기 계약가 등락률과 전망', fy: (x) => n(x, 0), fl: (x) => s(x, 0), rows: v.map((r) => { const l = r[`${k}_lo`], h = r[`${k}_hi`], t = l === h ? (l === 0 ? '보합' : `${s(l, 0)}%`) : `${s(l, 0)}~${s(h, 0)}%`; return {x: qx(r.quarter), v: [(l + h) / 2 || .001], lab: l === h && !l ? '보합' : l < 0 ? `${s(l, 0)}~${n(h, 0)}` : `${n(l, 0)}~${n(h, 0)}`, g: r.quarter > M.step(done, 1), now: r.quarter === M.step(done, 1), t: Q(r.quarter), tip: [['전 분기보다', t]]}; })}); },
  phase(box) {
    const cy = D('cycle'), f = {'상승 가속': 'var(--u2)', '상승 둔화': 'var(--u1)', '하락 가속': 'var(--d2)', '하락 둔화': 'var(--d1)'}, bands = []; cy.forEach((r) => { const l = last(bands); if (l && l.p === r.phase) l.z = mi(r.month) + 1; else bands.push({p: r.phase, a: mi(r.month), z: mi(r.month) + 1, c: f[r.phase], o: .6}); });
    const v = D('monthly').filter((r) => r.sec && r.month >= '2010-01');
    lines(box, {h: 330, log: true, label: 'D램 가격 국면과 두 회사 주가', x0: mi('2010-01'), ticks: [2e4, 5e4, 1e5, 2e5, 5e5, 1e6, 2e6], fy: (x) => man(x), fv: (x) => man(x), ft: won, bands: bands.filter((q) => q.z > mi('2010-01')).map((q) => ({...q, a: Math.max(q.a, mi('2010-01'))})), series: [{name: A, c: C.a, pts: pts(v, 'sec')}, {name: B, c: C.b, pts: pts(v, 'hyn')}]});
    box.prepend(legend(Object.entries(f)));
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
  ocf(box) { const v = [...D('capexocf')].sort(by('order')), mx = Math.max(...v.map((r) => r.ratio)); box.replaceChildren(bars(v.map((r) => ({name: r.name, w: (r.ratio / mx) * 100, c: r.id === 'total' ? C.g[0] : C.g[2], val: r.id === 'total' ? b(`${n(r.ratio, 0)}%`) : `${n(r.ratio, 0)}%`})), {bl: '112px', br: '52px'}), E('p', 'note', `${v[0].period} 기준입니다. 100%를 넘으면 번 현금보다 더 많이 투자했다는 뜻입니다.`)); },
  cds(box) { const v = D('credit').filter((r) => r.name === box.dataset.k).sort(by('date')); lines(box, {h: 220, zero: true, label: `${box.dataset.k} CDS 프리미엄`, fv: (x) => n(x, 0), ft: (x) => `${n(x, 0)}bp`, series: [{name: 'CDS', c: C.a, dots: true, pts: v.map((r) => ({x: mday(day(r.date)), v: r.bp, t: md(r.date)}))}]}); },
  dc(box) { const v = [...D('dcspend')].sort(by('month')); cols(box, {h: 230, label: '미국 데이터센터 건설지출', lab: 'last', fl: (x) => n(x, 0), ft: (x) => `${n(x, 0)}억 달러`, name: '연율', rows: v.map((r, i) => ({x: `${+r.month.slice(5)}월`, v: [r.saar * 10], now: i === v.length - 1, t: ym(r.month)}))}); },
  tsmc(box) { const v = [...D('taiwan')].filter((r) => num(r.tsmc_yoy)).sort(by('month')).slice(-13); cols(box, {h: 230, label: 'TSMC 월매출 증가율', lab: 'last', fl: (x) => n(x, 0), ft: (x) => `${s(x)}%`, name: '전년 대비', rows: v.map((r, i) => ({x: `${+r.month.slice(5)}월`, v: [r.tsmc_yoy], now: i === v.length - 1, t: ym(r.month)}))}); },
  bom(box) { const v = [...D('bom')].sort(by('order')); cols(box, {h: 230, max: 96, noax: true, c: [C.g[3], C.g[0]], names: ['1년 전(%)', `${per(v[0].q1)}(%)`], label: '제품 원가에서 메모리가 차지하는 비중', lab: 'all', fl: (x) => n(x, 0), ft: (x) => `${n(x, 0)}%`, rows: v.map((r) => ({x: r.short || r.item, v: [r.before, r.after], t: r.item}))}); box.append(E('p', 'note', '스마트폰, 노트북, TV는 메리츠증권, 저가형 스마트폰은 카운터포인트리서치의 추정치입니다.')); },
  inv(box) { const v = D('inventory').filter((r) => r.month >= '2015-01'); lines(box, {h: 280, zero: true, fill: 'var(--now)', label: '재고 증가율과 출하 증가율', fy: (x) => `${n(x, 0)}%`, fv: (x) => `${s(x, 0)}%`, ft: (x) => `${s(x)}%`, series: [{name: '재고', c: C.g[0], pts: pts(v, 'inv')}, {name: '출하', c: C.c3, dash: 1, pts: pts(v, 'ship')}]}); },
  equip(box) { lines(box, {h: 260, zero: true, label: '반도체 장비 수입 증가율', fy: (x) => `${n(x, 0)}%`, fv: (x) => `${s(x, 0)}%`, ref: [{v: 30, name: '기준 30%'}], series: [{name: '증가율', c: C.g[0], pts: pts(D('equipment').filter((r) => r.month >= '2012-01'), 'growth')}]}); },
  wafer(box) { cols(box, {h: 240, max: 120, noax: true, c: [C.g[0], C.g[3]], names: ['범용 D램', 'HBM'], lab: 'all', label: 'HBM과 범용 D램의 웨이퍼당 매출', fl: (x) => n(x, 2), ft: (x) => `${n(x, 2)}달러`, rows: D('hbm_wafer').map((r, i) => ({x: `${r.year}년`, v: [r.conv, r.eq], g: i > 0, t: `${r.year}년`}))}); },
  hbmdemand(box) { const v = [...D('hbmdemand')].sort(by('order')); cols(box, {h: 240, max: 96, noax: true, c: [C.g[3], C.g[0]], names: ['2026년', '2027년 전망'], label: 'HBM 수요처별 비중', lab: 'all', fl: (x) => n(x, 0), ft: (x) => `${n(x, 0)}%`, rows: v.map((r) => ({x: r.name, v: [r.y2026, r.y2027]}))}); },
  hbmsup(box) { const f = D('sharefc').filter((r) => r.product === 'hbm' && r.sec).sort(by('period')), [x, z] = [f[f.length - 2] || f[0], last(f)]; cols(box, {h: 240, max: 96, noax: true, c: [C.g[3], C.g[0]], names: [x.period, `${z.period} 전망`], label: 'HBM 출하량 점유율', lab: 'all', fl: (v) => n(v, 0), ft: (v) => `${n(v, 0)}%`, rows: [['hyn', B], ['sec', A], ['mu', '마이크론']].map(([k, t]) => ({x: t, v: [x[k], z[k]]}))}); },
  share3(box) {
    const p = box.dataset.k, v = D('share').filter((r) => r.product === p).sort(by('quarter')), L = [['sec', A, C.a], ['hyn', B, C.b], ...(p === 'nand' ? [['kiox', '키옥시아', C.c3, 1]] : [['mu', '마이크론', C.c3, 1]]), ...(p === 'dram' ? [['cxmt', 'CXMT', C.c3, '2 3']] : p === 'nand' ? [['ymtc', 'YMTC', C.c3, '2 3']] : [])];
    lines(box, {h: 300, names: true, ticks: [0, 20, 40, 60], x0: 0, x1: v.length - 1, xt: v.map((r, i) => [i, qx(r.quarter)]).filter(([i]) => box.clientWidth >= 420 || (v.length - 1 - i) % 2 === 0), fv: (x) => n(x, 0), ft: (x) => `${n(x, 0)}%`, label: `${{dram: 'D램', nand: '낸드', hbm: 'HBM'}[p]} 매출 점유율`, series: L.map(([k, nm, c, dash]) => ({name: nm, c, dash, pts: v.map((r, i) => ({x: i, v: r[k], t: Q(r.quarter)})).filter((r) => num(r.v))}))});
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
  capadd(box) {
    const col = {sec: C.a, hyn: C.b}; box.replaceChildren(...D('capadd_view').map((r) => E('div', '', E('h3', 'cap', `${r.year}년 ${r.product} 증가 폭(만 장)`), bars(r.items.map((x) => ({name: x.name, w: (x.v / r.items[0].v) * 100, c: col[x.k] || C.c3, val: `+${n(x.v)}`})), {bl: '88px', br: '44px'}), E('p', 'note', link(`${r.source}, ${md(r.asof)} 보도`, r.url)))), E('p', 'note wide3', '월 생산능력이 1년 동안 늘어나는 폭입니다. 조사업체마다 집계 기준이 다릅니다.'));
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

// ---------- 실적 계산기 ----------
const KEYS = [['D램 가격(분기마다)', [['d4', '2026년 4분기', -15, 30], ['d1', '2027년 1~2분기', -25, 25], ['d2', '2027년 3~4분기', -25, 20], ['d3', '2028년', -20, 15]]], ['낸드 가격(분기마다)', [['n1', '2027년', -25, 15], ['n2', '2028년', -20, 15]]], ['출하와 환율', [['v27', '2027년 D램 출하 증가율', 0, 45], ['v28', '2028년 D램 출하 증가율', 0, 45], ['fx', '원/달러 환율', 1100, 1600]]]];
const vals = {}, setting = () => ({...(one('modelcase', (r) => r.id === pick.case) || one('modelcase', (r) => r.id === 'base')), ...vals});
const compute = (change = {}) => {
  const o = {...setting(), ...change}, ship = D('shipments'), er = D('earnings');
  return Object.fromEntries(D('modelbase').map((c) => { const f = window.MMmodel(c, ship, o, o.fx), past = er.filter((r) => (r.kind === '실적' || r[`${c.id}_done`]) && r.quarter < f[0].quarter && r.quarter >= '2026Q1').sort(by('quarter')).map((r) => ({quarter: r.quarter, rev: r[`${c.id}_rev`], op: r[`${c.id}_op`], real: true})), qs = [...past, ...f], sum = (a, k) => a.reduce((t, r) => t + r[k], 0), year = (y) => { const v = qs.filter((r) => r.quarter.startsWith(y)); return {rev: sum(v, 'rev'), op: sum(v, 'op')}; }, y27 = f.filter((r) => r.quarter.startsWith('2027')), l0 = (f.filter((r) => r.quarter.startsWith('2026')).pop() || {level: 1}).level; return [c.id, {bonus: c.bonus, qs, next: f[0], y: {2026: year('2026'), 2027: year('2027'), 2028: year('2028')}, dram27: sum(y27, 'dram'), nand27: sum(y27, 'nand'), avg: (sum(y27, 'level') / y27.length / l0 - 1) * 100}]; }));
};
const need = (co) => { const c = one('cons_view', (x) => x.co === co && x.period === '2027'); let lo = -80, hi = 200; for (let t = 0; t < 26; t++) { const m = (lo + hi) / 2; if (compute({flat: m})[co].y[2027].op > c.op) hi = m; else lo = m; } return (lo + hi) / 2; };
// 메모리 3사의 점유율 합계가 x%포인트 낮아지고 D램 평균 가격이 p% 더 내릴 때 2027년 영업이익의 변화(기준 가정)
window.PAGE.move = (x = +$('#mshare').value, p = +$('#mprice').value) => {
  const g = (k) => one('share_now', (r) => r.key === `dram-${k}`).value, lost = x / (g('sec') + g('hyn') + g('mu')), o = {...one('modelcase', (r) => r.id === 'base'), fx: one('usdkrw').fx}, a = compute(o), z = compute({...o, v27: ((1 + o.v27 / 100) * (1 - lost) - 1) * 100});
  return {x, p, ...Object.fromEntries(COS.map(([co]) => [co, {base: a[co].y[2027].op, share: z[co].y[2027].op - a[co].y[2027].op, price: -(z[co].dram27 * p / 100) / (1 + a[co].bonus / 100)}]))};
};
const model = () => { ['mbig', 'model', 'mrows', 'msens', 'liveearn'].forEach(draw); say('mnote'); };
const fill = () => { const c = one('modelcase', (r) => r.id === pick.case); for (const [, L] of KEYS) for (const [k] of L) { const e = $(`#m-${k}`); vals[k] = k === 'fx' ? one('usdkrw').fx : c[k]; e.value = vals[k]; $(`#o-${k}`).textContent = k === 'fx' ? `${n(vals[k], 0)}원` : `${s(vals[k], 0) || 0}%`; range(e); } };
const slider = (id, t, lo, hi, st, on, f) => { const o = E('output', {for: id, id: id.replace(/^m-/, 'o-').replace(/^(?!o-)/, 'v-')}), i = E('input', {type: 'range', id, min: lo, max: hi, step: st}); i.addEventListener('input', () => { o.textContent = f(+i.value); on(+i.value); }); return E('label', {class: 'sl', for: id}, E('span', '', t), o, i); };
$('#sliders').replaceChildren(...KEYS.map(([t, L]) => E('div', '', E('h3', '', t), L.map(([k, nm, lo, hi]) => slider(`m-${k}`, nm, lo, hi, k === 'fx' ? 10 : 1, (v) => { vals[k] = v; pick.case = ''; $$('#cases button').forEach((q) => q.setAttribute('aria-pressed', 'false')); model(); }, (v) => (k === 'fx' ? `${n(v, 0)}원` : `${s(v, 0)}%`))))));

// ---------- 수급 계산기 ----------
const SIM = {base: [22, 50, 2, 23, 33, 2], ubs: [24.5, 79, 2, 23, 33, 2], jpm: [22, 50, 2, 27, 23, 2]}, sv = [...SIM.base], SN = ['D램 공급 증가율', '서버·AI 수요 증가율', '그 외 수요 증가율(PC, 스마트폰 등)'], LIM = [[5, 40, .5], [0, 100, 1], [-20, 20, 1]];
const solveOf = (v) => { const i = v.map((x) => x / 100), f0 = .985, w0 = .482, year = (f, w, a, c, d) => { const dem = w * c + (1 - w) * d; return {dem, fill: (f * (1 + a)) / (1 + dem), w: (w * (1 + c)) / (1 + dem), even: (f * (1 + a) - 1 - (1 - w) * d) / w}; }, a = year(f0, w0, i[0], i[1], i[2]); return {f0, a, b: year(a.fill, a.w, i[3], i[4], i[5])}; }, solve = window.PAGE.solve = () => solveOf(sv);
const simDraw = () => { ['sim', 'livesim'].forEach(draw); say('sim'); }, simFill = () => { sv.splice(0, 6, ...SIM[pick.sim]); sv.forEach((v, i) => { $(`#s${i}`).value = v; $(`#v-s${i}`).textContent = `${s(v, v % 1 ? 1 : 0)}%`; range($(`#s${i}`)); }); };
[['#sim27', 0, '2027년'], ['#sim28', 3, '2028년']].forEach(([q, o, t]) => $(q).replaceChildren(E('h3', '', t), ...SN.map((nm, j) => slider(`s${o + j}`, nm, ...LIM[j], (v) => { sv[o + j] = v; pick.sim = ''; $$('#simp button').forEach((x) => x.setAttribute('aria-pressed', 'false')); simDraw(); }, (v) => `${s(v, v % 1 ? 1 : 0)}%`))));

// ---------- 접어 둔 자료의 한 줄 답 ----------
const ANS = {
  'earn-model': () => { const f = (co) => one('cons_view', (r) => r.co === co && r.period === '2027').est; return `기준 가정으로 계산한 2027년 영업이익은 ${A} ${n(f('sec'), 0)}조 원, ${B} ${n(f('hyn'), 0)}조 원입니다`; },
  'earn-now': () => { const e = one('cust_est', (r) => r.co === 'hyn'); return `${B} 매출은 ${n(e.est)}조 원으로 계산되어 컨센서스보다 ${n(Math.abs(e.diff))}% ${e.diff < 0 ? '적습니다' : '많습니다'}`; },
  'earn-brokers': () => { const r = one('broker_stat', (x) => x.key === 'sec-2027'); return `${A}의 2027년 영업이익 전망은 기관에 따라 ${n(r.lo, 0)}조~${n(r.hi, 0)}조 원입니다`; },
  'earn-peers': () => { const m = D('peers').filter((r) => num(r.opm)).map((r) => r.opm); return `메모리 업체의 영업이익률은 ${n(Math.min(...m), 0)}~${n(Math.max(...m), 0)}%입니다`; },
  'earn-mu': () => { const r = [...D('mufacts')].sort(by('order'))[0]; return `${md(r.asof)} 발표에서 다음 분기 ${josa(r.value.replace(/^매출 /, '매출을 '), '으로', '로')} 전망했습니다`; },
  'earn-lta': () => '몇 년 동안의 물량과 가격 범위를 미리 정한 계약입니다',
  'earn-track': () => { const v = D('track_view'), w = v.filter((r) => !r.actual).sort(by('due')), d = v.length - w.length; return w.length ? `${d ? `${d}개를 채점했고, ` : ''}발표 전에 적어 둔 숫자 ${w.length}개를 ${md(w[0].due)} 무렵부터 채점합니다` : `적어 둔 숫자 ${v.length}개를 모두 채점했습니다`; },
  'stock-future': () => { const v = futureCalc(); return `PER ${n(v.k, v.k % 1 ? 1 : 0)}배를 인정하면 ${A} ${n(v.p[0], 0)}%, ${B} ${n(v.p[1], 0)}%로 계산됩니다`; },
  'stock-mkt': () => { const k = one('mkt'); return `두 회사를 뺀 코스피 시가총액${k.ex < 0 ? '도' : '은'} ${+k.base.slice(5)}월 말보다 ${n(Math.abs(k.ex), 0)}% ${k.ex < 0 ? '줄었습니다' : '늘었습니다'}`; },
  'stock-pbr': () => { const [a, c] = ['sec', 'hyn'].map((k) => one('pbr_stat', (r) => r.co === k)); return `지금은 ${A} ${n(a.now, 2)}배, ${B} ${n(c.now, 2)}배이고, 과거 평균은 ${n(a.mean, 2)}배와 ${n(c.mean, 2)}배입니다`; },
  'stock-scn': () => { const v = D('scenario').map((r) => r.per); return `비관에서 낙관까지 2027년 PER은 ${n(Math.min(...v))}~${n(Math.max(...v))}배입니다`; },
  'stock-flow': () => { const f = (co) => one('flows', (r) => r.id === co).own; return `외국인 지분율은 ${A} ${n(f('sec'))}%, ${B} ${n(f('hyn'))}%입니다`; },
  'stock-rel': () => { const f = one('flows', (x) => x.id === 'hyn'); return `${B} ADR은 국내 주가보다 ${n(Math.abs(f.adr), 0)}% ${f.adr < 0 ? '낮게' : '높게'} 거래됩니다`; },
  'payout-now': () => { const f = (co) => { const r = one('return_view', (x) => x.co === co); return r.left_lo === r.left_hi ? `약 ${n(r.left_lo)}조 원` : `${n(r.left_lo, 0)}~${n(r.left_hi, 0)}조 원`; }; return `${one('return_view').year}년 몫으로 ${A} ${f('sec')}, ${B} ${josa(f('hyn'), '이', '가')} 남아 있습니다`; },
  'payout-cash': () => { const g = (k) => one('returns', (r) => r.id === k).cx, [a, c] = [g('sec'), g('hyn')], z = a.length - 1; return `번 현금에서 설비투자에 쓴 비율이 ${A}는 ${n(a[0][1], 0)}%에서 ${n(a[z][1], 0)}%로, ${B}는 ${n(c[0][1], 0)}%에서 ${n(c[z][1], 0)}%로 낮아졌습니다`; },
  'payout-buy': () => { const f = (k) => { const r = plans(k)[0]; return n((sum(r.own) / 2 / r.cap) * 100, 0); }; return `환원의 절반으로 자사주를 사서 없애면 2년 동안 주식이 ${A} ${f('sec')}%, ${B} ${f('hyn')}% 줄어듭니다`; },
  'payout-rule': () => '소각 의무와 지분 한도, 세금과 회계 기준이 환원의 방식과 금액에 영향을 줍니다',
  'payout-peer': () => { const v = D('paypeer').filter((r) => /100%/.test(r.policy)).map((r) => r.name); return v.length ? `${v.map((x, i) => (i < v.length - 1 ? josa(x, '과', '와') : josa(x, '은', '는'))).join(' ')} 투자하고 남은 초과 현금을 모두 돌려주겠다고 밝혔습니다` : '메모리 회사마다 환원하는 기준이 다릅니다'; },
  'stock-agency': () => { const v = D('agency_view'), r = v[v.length - 1]; return `${one('agency').source}의 ${r.name} 시나리오에서 ${r.co === 'sec' ? A : B}의 ${r.now}년 영업이익은 ${n(r.op_now)}조 원입니다`; },
  'cycle-past': () => { const a = one('peak_now', (r) => r.co === 'sec'), c = one('peak_now', (r) => r.co === 'hyn'); return `주가 하락률은 ${A} ${n(-a.now, 0)}%, ${B} ${n(-c.now, 0)}%이고, 과거에 가장 컸을 때는 ${n(-a.past, 0)}%와 ${n(-c.past, 0)}%였습니다`; },
  'cycle-map': () => '2018년, 2021년, 2024년에도 주가가 D램 가격보다 먼저 내렸습니다',
  'cycle-lead': () => { const r = one('lead', (x) => x.key === 'val_yoy'); return r.lag > 0 ? `주가가 반도체 수출 증가율보다 ${r.lag}개월 먼저 움직였습니다` : `반도체 수출 증가율이 주가보다 ${-r.lag}개월 먼저 움직였습니다`; },
  'cycle-implied': () => { const e = one('exp_gap'); return `과거 관계에 지금 주가를 넣으면 ${ym(e.month)} 수출은 1년 전보다 ${n(Math.abs(e.implied), 0)}% ${e.implied < 0 ? '줄어드는' : '늘어나는'} 셈입니다`; },
  'price-ladder': () => { const v = D('spot_now').reduce((a, r) => (Math.abs(r.chg4w) > Math.abs(a.chg4w) ? r : a)); return `${v.item} 현물가는 ${Math.round((day(v.date) - day(v.ref_date)) / 7)}주 동안 ${n(Math.abs(v.chg4w))}% ${v.chg4w < 0 ? '내렸습니다' : '올랐습니다'}`; },
  'price-mom': () => { const v = last(D('contract_chg').filter((r) => num(r.ddr4) && num(r.nand))), f = (x, e) => (x === 0 ? '그대로' : `${n(Math.abs(x))}% ${x < 0 ? '내렸' : '올랐'}`) + e; return `${+v.month.slice(5)}월에 D램은 ${f(v.ddr4, '고')}, 낸드는 ${f(v.nand, '습니다')}`; },
  'price-fc': () => { const done = D('earnings').filter((r) => r.kind === '실적').map((r) => r.quarter).sort().pop(), q = M.step(done, 2), f = (k) => one('usefc', (r) => r.item === k && r.quarter === q), w = (r) => (r.lo >= 0 ? `${n(r.lo, 0)}~${n(r.hi, 0)}% 상승` : r.hi <= 0 ? `${n(-r.hi, 0)}~${n(-r.lo, 0)}% 하락` : useTxt(r)), a = f('srv'), z = f('nand'); return a && z ? `${Q(q)}에는 서버용 D램 ${w(a)}, 낸드 ${josa(w(z), '으로', '로')} 전망됩니다` : '서버용, PC용, 모바일용의 전망을 비교합니다'; },
  'price-peak': () => '지난 세 번 모두 낸드가 D램보다 먼저 또는 같은 달에 고점을 지났습니다',
  'price-long': () => { const v = [...D('omdia')].sort(by('year')), t = v.reduce((a, r) => (r.asp > a.asp ? r : a)); return `${josa(v[0].source, '은', '는')} ${t.year}년에 가장 높고 ${last(v).year}년까지 ${n((1 - last(v).asp / t.asp) * 100, 0)}% 내린다고 봅니다`; },
  'price-nanya': () => { const r = one('taiwan_now'); return `범용 D램 전문 업체의 ${+r.month.slice(5)}월 매출은 전월보다 ${n(Math.abs(r.mom))}% ${r.mom < 0 ? '줄었습니다' : '늘었습니다'}`; },
  'export-pv': () => { const r = one('exp_pv_now'); return `전 분기보다 늘어난 ${n(r.total, 0)}% 가운데 가격이 ${n(r.price, 0)}%포인트, 물량이 ${n(r.volume, 0)}%포인트입니다`; },
  'export-site': () => { const r = one('cust_now'); return `${B}가 있는 이천·청주의 비중은 ${n(r.share, 0)}%입니다`; },
  'export-cty': () => { const r = one('cust_china'); return `D램 칩의 ${n(r.dram, 0)}%, 낸드 칩의 ${n(r.nand, 0)}%가 중국으로 갔습니다`; },
  'demand-plan': () => `빅테크 ${D('bigcapex').length}곳이 실적 발표에서 밝힌 올해와 다음 해 계획입니다`,
  'demand-fund': () => { const r = one('cds_now', (x) => x.name === '오라클'); return `오라클의 부도 위험을 보장받는 비용(CDS)은 ${ym(r.first_date.slice(0, 7))}의 ${n(r.times)}배입니다`; },
  'demand-dc': () => { const r = one('dc_now'); return `${Q(r.quarter)} 신규 착공은 직전 분기보다 ${n(Math.abs(r.chg), 0)}% ${r.chg < 0 ? '줄었습니다' : '늘었습니다'}`; },
  'demand-set': () => { const f = (k) => one('bom', (r) => r.id === k).after; return `메모리가 스마트폰 원가의 ${n(f('01'), 0)}%, 노트북 원가의 ${n(f('02'), 0)}%를 차지합니다`; },
  'supply-sim': () => { const r = solveOf(SIM.base), x = r.a.fill, z = r.b.fill, p = (f) => `${n(Math.abs(1 - f) * 100)}%`; return `기본값으로 계산하면 D램은 2027년에 ${p(x)}${(x < 1) === (z < 1) ? '' : ` ${x < 1 ? '부족하고' : '남고'}`}, 2028년에 ${p(z)} ${z < 1 ? '부족합니다' : '남습니다'}`; },
  'supply-house': () => { const v = [...D('houses')].sort((x, y) => (x.asof < y.asof ? 1 : -1)); return `기관 ${v.length}곳의 전망입니다. 가장 최근은 ${v[0].house}(${md(v[0].asof)})입니다`; },
  'supply-invlist': () => { const v = D('supply').filter((r) => r.kind === '재고'), c = v.filter((r) => r.effect === '과잉').length; return `재고 ${v.length}가지 가운데 ${c}가지가 공급 부담을 키우고 있습니다`; },
  'hbm-buy': () => { const v = [...D('hbmdemand')].sort(by('order')), [x, g] = v; return `2027년 수요 비중은 ${x.name} ${n(x.y2027, 0)}%, ${g.name} ${n(g.y2027, 0)}%로 전망됩니다`; },
  'hbm-cap': () => { const r = one('wafer'); return `메모리 3사 웨이퍼에서 HBM의 비중은 2027년 말 ${n(r.share27, 0)}%로 높아질 전망입니다`; },
  'hbm-tw': () => { const r = one('cust_now'); return `${+r.month.slice(5)}월 수출액은 ${n(r.tw_usd)}억 달러로 1년 전보다 ${n(Math.abs(r.tw_yoy), 0)}% ${r.tw_yoy < 0 ? '줄었습니다' : '늘었습니다'}`; },
  'hbm-co': () => '2027년 물량이 얼마나 팔렸고 이익에서 얼마를 차지하는지 봅니다',
  'share-tab': () => '낸드의 출하량 점유율까지 한 표에 모았습니다',
  'share-process': () => '회사가 공개하지 않아 언론에 보도된 값입니다',
  'share-move': () => { const u = window.PAGE.move(1, 0); return `세 회사의 D램 점유율 합계가 1%포인트 낮아지면 두 회사의 이익은 약 ${n(Math.abs(u.sec.share + u.hyn.share), 0)}조 원 줄어듭니다`; },
  'share-watch': () => { const v = D('sharewatch'), c = (k) => v.filter((r) => r.effect === k).length; return `변수 ${v.length}가지 가운데 두 회사에 유리한 것은 ${c('유리')}가지, 불리한 것은 ${c('불리')}가지입니다`; },
  'fab-tab': () => '착공부터 투자액까지 모든 공장을 한 표에 모았습니다',
  'fab-now': () => { const f = (k) => one('capacity', (r) => r.id === k); return `2026년 말 D램은 ${A} 월 ${n(f('SEC').end2026, f('SEC').end2026 % 1 ? 1 : 0)}만 장, ${B} ${n(f('HYN').end2026, f('HYN').end2026 % 1 ? 1 : 0)}만 장입니다`; },
  'fab-invest': () => { const c = D('fab_cost').filter((r) => /^D램/.test(r.product)).map((r) => r.cost); return `D램 공장은 월 1만 장을 만드는 데 ${n(Math.min(...c))}조~${n(Math.max(...c))}조 원이 듭니다`; },
  'fab-equip': () => { const r = one('equipment_now'); return `12개월 수입액은 1년 전보다 ${n(Math.abs(r.growth))}% ${r.growth < 0 ? '줄었습니다' : '늘었습니다'}`; },
  'method-guide': () => '지표가 언제 나오고 무엇을 알려 주는지 정리했습니다',
  'method-how': () => '실적과 신호, 주가에 담긴 이익을 구한 방법입니다',
  'method-limit': () => '언론에 보도된 자료만 써서 빠진 값이 있습니다',
};

// ---------- 그리기 ----------
const shut = (e) => !!e.closest('details.s:not([open])');
// 제목은 쉼표 뒤에서 줄이 바뀌게 묶는다
const clause = (t) => (typeof t === 'string' ? t.split(', ').flatMap((x, i, a) => [i ? ' ' : '', E('span', '', i < a.length - 1 ? `${x},` : x)]) : t);
const say = (k) => { $$(`[data-t="${k}"]`).forEach((e) => { try { e.replaceChildren(); put(e, [e.tagName === 'H1' ? clause(T[k]()) : T[k]()]); } catch (x) { e.textContent = ''; console.error('문장', k, x); } }); gloss(); };
function draw(k) { $$(`[data-v="${k}"]`).forEach((e) => { if (!e.clientWidth || shut(e)) return; try { V[k](e); } catch (x) { e.replaceChildren(E('p', 'note', '이 자료를 표시하지 못했습니다.')); console.error('그림', k, x); } }); }
const reply = (root) => $$('.an[data-a]', root).forEach((e) => { try { e.replaceChildren(); put(e, [ANS[e.dataset.a]()]); } catch (x) { e.textContent = ''; console.error('한 줄 답', e.dataset.a, x); } });
const range = (i) => i.style.setProperty('--p', `${((i.value - i.min) / (i.max - i.min)) * 100}%`), ranges = () => $$('input[type=range]').forEach(range);
const paint = (root) => { $$('[data-t]', root).forEach((e) => say(e.dataset.t)); reply(root); [...new Set($$('[data-v]', root).map((e) => e.dataset.v))].forEach(draw); ranges(); };
const panel = () => $('main>[role=tabpanel]:not([hidden])');

// ---------- 용어 풀이: 화면마다 처음 나온 말에만 점선 밑줄을 긋는다 ----------
let glossed = 0;
// 휴대폰에서는 용어 풀이를 손가락에 가리지 않도록 메뉴 바로 위에 띄운다
const note = (t, why) => { const e = $('#tip'); clearTimeout(e.t); e.replaceChildren(b(t), E('p', '', why)); e.className = 'card'; e.style.transform = ''; e.style.opacity = 1; };
function gloss() { cancelAnimationFrame(glossed); glossed = requestAnimationFrame(() => {
  const root = panel(); if (!root || root.id === 'method') return;
  $$('.term', root).forEach((e) => { const u = e.parentNode; e.replaceWith(...e.childNodes); u.normalize(); });
  const left = new Map(TERMS), spots = $$('.s>header p, .d, .brief p, .brief li, .note', root).filter((e) => !e.closest('.tool') && !e.closest('details:not([open])') && e.clientWidth);
  for (const e of spots) { const w = document.createTreeWalker(e, NodeFilter.SHOW_TEXT), list = []; while (w.nextNode()) if (!w.currentNode.parentElement.closest('a,button')) list.push(w.currentNode);
    for (let node of list) for (let go = true; go;) { go = false; let hit = null; for (const [t] of left) { const m = new RegExp(`(^|[^A-Za-z가-힣])(${t})(?![A-Za-z0-9]|격|율표)`).exec(node.data); if (m && (!hit || m.index + m[1].length < hit.at)) hit = {t, at: m.index + m[1].length}; }
      if (hit) { const mid = node.splitText(hit.at), rest = mid.splitText(hit.t.length), k = E('span', {class: 'term', role: 'button', tabindex: '0', 'aria-label': `${hit.t}: ${left.get(hit.t)}`}), why = left.get(hit.t); mid.replaceWith(k); k.append(mid); left.delete(hit.t); const show = () => { if (!wideNav.matches) { note(hit.t, why); return; } const r = k.getBoundingClientRect(); showTip(r.left + r.width / 2 + scrollX, r.bottom + scrollY - 6, hit.t, why); }; ['pointerenter', 'focus', 'click'].forEach((ev) => k.addEventListener(ev, show)); ['pointerleave', 'blur'].forEach((ev) => k.addEventListener(ev, hideTip)); node = rest; go = true; } } }
}); }

// ---------- 접고 펼치기 ----------
function foldHead(box, title) {
  const S = $$(':scope>details.s', box), e = E('button', {type: 'button'}, ''), label = () => { e.textContent = S.every((x) => x.open) ? '모두 접기' : '모두 펼치기'; };
  e.addEventListener('click', () => { const on = !S.every((x) => x.open); S.forEach((x) => { x.open = on; }); }); S.forEach((x) => x.addEventListener('toggle', label)); label(); box.prepend(E('div', 'fh', E('p', '', title), e));
}
$$('.folds:not([data-v])').forEach((box) => { $$(':scope>details.s', box).forEach((x) => $('summary', x).append(E('span', {class: 'an', 'data-a': x.id}))); foldHead(box, '더 자세한 자료'); });
document.addEventListener('toggle', (e) => { const x = e.target; if (!x.matches) return; if (x.matches('details.s') && x.open) paint(x); else if (x.matches('details') && x.open) { $$('[data-v]', x).forEach((v) => draw(v.dataset.v)); ranges(); } if (x.matches('details.s')) kept.open = $$('details.s[open]').map((v) => v.id); }, true);

// ---------- 화면 이동 ----------
const tabs = $$('.tabs [role=tab]'), groups = $$('.dock button'), id0 = (t) => t.id.slice(2), of = (t) => t.parentElement.dataset.g, was = {}, wideNav = matchMedia('(min-width:1024px)');
const ABOUT = {today: ['오늘 요약', ''], news: ['뉴스', '메모리와 AI 소식, 테크 리더의 발언'], debate: ['쟁점', '의견이 갈리는 질문과 양쪽의 근거'], earn: ['실적', '증권사 전망과 실적 계산기'], stock: ['주가', '이익과 자산으로 본 주가'], payout: ['환원', '배당과 자사주가 늘면 달라지는 것'], cycle: ['사이클', '고점과 저점 신호, 과거와 비교'], price: ['가격', '현물가와 계약가, 2030년까지의 전망'], export: ['수출', '관세청 통계로 본 메모리 수출'], demand: ['수요', '빅테크 투자와 완제품 업체의 부담'], supply: ['수급', '수요와 공급, 재고'], hbm: ['HBM', '시장 규모와 가격, 수요처'], share: ['점유율', '업체별 점유율과 공정'], fab: ['증설', '회사별 공장 일정과 투자액'], method: ['용어와 방법', '용어의 뜻과 자료 출처, 계산 방법']};
const still = () => matchMedia('(prefers-reduced-motion:reduce)').matches;
function toTop(el, quick) { const y = el.getBoundingClientRect().top + scrollY - 14, far = y - scrollY; if (!quick && Math.abs(far) > 1400) scrollTo({top: y - Math.sign(far) * 360, behavior: 'auto'}); scrollTo({top: y, behavior: quick || still() ? 'auto' : 'smooth'}); }
let since = 0, rest = 0; const open = (hash, keep) => {
  const [id, sec] = [(hash || '').split('-')[0], $(`#${CSS.escape(hash || '-')}`)], t = tabs.find((x) => id0(x) === id) || tabs[0], p = $(`#${id0(t)}`), same = t.getAttribute('aria-selected') === 'true' && !p.hidden, y0 = scrollY, from = tabs.find((x) => x.getAttribute('aria-selected') === 'true');
  tabs.forEach((x) => { const on = x === t; x.setAttribute('aria-selected', String(on)); x.tabIndex = on ? 0 : -1; $(`#${id0(x)}`).hidden = !on; }); was[of(t)] = id0(t);
  groups.forEach((x) => x.setAttribute('aria-pressed', String(x.dataset.g === of(t)))); $$('.tabs span').forEach((x) => x.classList.toggle('on', x.dataset.g === of(t)));
  $('.app').dataset.g = of(t); $('nav.menu').style.setProperty('--g', groups.findIndex((x) => x.dataset.g === of(t)));
  if (!same || keep) paint(p); hideTip();
  // 뒤로 가기를 누르면 직전에 보던 화면과 위치로 돌아가도록 기록을 남긴다. 다른 화면으로 가려고 잠깐 지나친 화면은 기록하지 않는다
  if (!keep) { clearTimeout(rest); if (!same) { if (Date.now() - since > 1500) { history.replaceState({y: y0}, ''); history.pushState({y: 0}, '', `#${id0(t)}`); } else history.replaceState({y: 0}, '', `#${id0(t)}`); since = Date.now(); } scrollTo({top: 0, behavior: same && !still() ? 'smooth' : 'auto'}); }
  if (!keep && !same && from && !still() && p.animate) p.animate([{opacity: .35, transform: `translateX(${tabs.indexOf(t) > tabs.indexOf(from) ? 14 : -14}px)`}, {opacity: 1, transform: 'none'}], {duration: 170, easing: 'ease-out'});
  fabShow();
  const part = sec || $(`#${CSS.escape(hash || '-')}`);
  if (part && part !== p && p.contains(part)) { if (part.matches('details')) part.open = true; requestAnimationFrame(() => { toTop(part, true); history.replaceState(history.state, '', `#${part.id}`); }); }
};
const go = (hash) => { open(hash); if (hash.startsWith('cycle')) draw('signals'); const t = $(`#t-${hash.split('-')[0]}`); if (t) t.focus({preventScroll: true}); };
tabs.forEach((t, i) => {
  const z = tabs[i + 1], p = $(`#${id0(t)}`);
  if (z) { const k = ABOUT[id0(z)], e = E('button', {type: 'button', class: 'pn'}, E('span', '', sm(`다음 화면: ${k[0]}`), b(k[1])), E('i', {class: 'chev', 'aria-hidden': 'true'})); e.addEventListener('click', () => go(id0(z))); $('.cards', p).append(e); }
  t.addEventListener('click', () => open(id0(t))); t.addEventListener('keydown', (e) => { const d = {ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1}[e.key]; if (d) { e.preventDefault(); const x = tabs[(i + d + tabs.length) % tabs.length]; open(id0(x)); x.focus({preventScroll: true}); } });
});
// 지금 보는 묶음을 다시 누르면 맨 위로 올라간다
groups.forEach((x) => x.addEventListener('click', () => { if (x.getAttribute('aria-pressed') === 'true' && scrollY > 4) { scrollTo({top: 0, behavior: still() ? 'auto' : 'smooth'}); return; } open(was[x.dataset.g] || id0(tabs.find((t) => of(t) === x.dataset.g))); }));
// 넓은 화면의 묶음 이름에는 아래 메뉴와 같은 그림을 붙이고, 누르면 그 묶음을 연다
$$('.tabs b').forEach((x) => { const k = x.parentElement.dataset.g; x.prepend($(`.dock [data-g=${k}] svg`).cloneNode(true)); x.addEventListener('click', () => open(was[k] || id0(tabs.find((t) => of(t) === k)))); });
$$('[data-go]').forEach((e) => e.addEventListener('click', () => go(e.dataset.at || e.dataset.go)));
// 뒤로 가기, 앞으로 가기, 주소 직접 입력
if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
let done = null; const travel = (e) => { const h = location.hash.slice(1); if (e.type === 'hashchange' && done === h) { done = null; return; } done = e.type === 'popstate' ? h : null; if (!ready) return; const y = e.state ? e.state.y : h.includes('-') ? null : 0; clearTimeout(rest); since = 0; if (sheet.open) sheet.close(); open(h, true); if (y !== null) requestAnimationFrame(() => requestAnimationFrame(() => scrollTo(0, y))); };
addEventListener('popstate', travel); addEventListener('hashchange', travel);
// 뉴스에서 필터가 화면 밖으로 올라가면 아래쪽에 단추를 띄우고, 누르면 아래에서 창이 올라온다. 목록이 끝나면 단추를 감춘다
const fab = $('.fab'), sheet = $('.sheet'); function fabShow() { fab.hidden = wideNav.matches || $('#news').hidden || $('.frow').getBoundingClientRect().bottom > 6 || $('#news .pn').getBoundingClientRect().top < innerHeight - 150; $('.app').classList.toggle('far', scrollY > 640); }
fab.addEventListener('click', () => { sheet.showModal(); ['newskind', 'newsstar', 'newscat'].forEach(draw); });
$('.shx').addEventListener('click', () => sheet.close()); $('.sho').addEventListener('click', () => { sheet.close(); toTop($('[data-v=newsall]'), true); });
sheet.addEventListener('click', (e) => { if (e.target === sheet) sheet.close(); }); wideNav.addEventListener('change', () => { if (sheet.open) sheet.close(); fabShow(); });
// 화면을 옆으로 밀면 같은 묶음의 옆 화면으로 넘어간다. 표나 조절 막대처럼 옆으로 움직이는 곳에서는 작동하지 않는다
let sw = null; $('main').addEventListener('touchstart', (e) => { const f = e.touches[0]; sw = !wideNav.matches && e.touches.length === 1 && f.clientX > 26 && f.clientX < innerWidth - 26 && !e.target.closest('.scroll,.cats,.seg,input,select,svg,dialog') && !(window.visualViewport && visualViewport.scale > 1.05) ? {x: f.clientX, y: f.clientY, t: e.timeStamp} : null; }, {passive: true});
$('main').addEventListener('touchend', (e) => { if (!sw || e.touches.length) return; const f = e.changedTouches[0], dx = f.clientX - sw.x, dy = f.clientY - sw.y, long = e.timeStamp - sw.t > 600; sw = null; if (long || Math.abs(dx) < 72 || Math.abs(dx) < Math.abs(dy) * 2.4 || String(getSelection())) return; const on = tabs.find((x) => x.getAttribute('aria-selected') === 'true'), near = tabs.filter((x) => of(x) === of(on)), to = near[near.indexOf(on) + (dx < 0 ? 1 : -1)]; if (to) open(id0(to)); }, {passive: true});
let tick = 0; addEventListener('scroll', () => { if (!tick) tick = requestAnimationFrame(() => { tick = 0; hideTip(); fabShow(); }); clearTimeout(rest); rest = setTimeout(() => history.replaceState({y: scrollY}, ''), 400); }, {passive: true});
$('#nstar').addEventListener('change', (e) => { pick.nstar = +e.target.value; pick.ncut = 12; draw('newscat'); draw('newsall'); newsTop(); });
const kept = {seg: {}, val: {}, open: []}, group = (x) => x.parentElement.id || x.parentElement.dataset.co, drop = (re) => Object.keys(kept.val).forEach((k) => { if (re.test(k)) delete kept.val[k]; });
document.addEventListener('click', (e) => { const x = e.isTrusted && e.target.closest('.seg button'); if (!x || !group(x)) return; kept.seg[group(x)] = [...x.parentElement.children].indexOf(x); if (group(x) === 'cases') drop(/^m-/); if (group(x) === 'simp') drop(/^s\d/); if (group(x) === 'payco') drop(/^p-/); });
document.addEventListener('input', (e) => { if (e.target.type === 'range') range(e.target); if (e.isTrusted && e.target.type === 'range') kept.val[e.target.id] = e.target.value; });
const restore = (k) => { if (!k || !k.seg) return; for (const [g, i] of Object.entries(k.seg)) { const x = $(`#${g}, [data-co="${g}"]`); if (x && x.children[i]) x.children[i].click(); } for (const [i, v] of Object.entries(k.val || {})) { const x = $(`#${i}`); if (x) { x.value = v; x.dispatchEvent(new Event('input', {bubbles: true})); } } (k.open || []).forEach((i) => { const x = document.getElementById(i); if (x) x.open = true; }); Object.assign(kept.seg, k.seg); Object.assign(kept.val, k.val); };
const orient = () => $('.tabs').setAttribute('aria-orientation', wideNav.matches ? 'vertical' : 'horizontal'); orient(); wideNav.addEventListener('change', orient);
// 환원 계산기: 막대의 처음 자리를 지금 정책과 지금 주가에 맞춘다
const payDraw = () => { [['pay', (v) => `${n(v, 0)}%`], ['buy', (v) => `${n(v, 0)}%`], ['cut', (v) => `${n(v, 0)}%`], ['biz', (v) => `${n(v, 0)}조 원`], ['rate', (v) => `${n(v)}%`]].forEach(([k, f]) => { const e = $(`#p-${k}`); $(`#p-${k}v`).textContent = f(e.value === e.dataset.v0 ? +e.dataset.x0 : +e.value); }); $('#p-cutv').append(...payCalc().late.map((y) => sm(`${y.year}년 ${n(y.ni, 0)}조 원`))); ranges(); ['payres', 'livepay'].forEach(draw); };
function payFill() { const x = window.MMval.all(pick.payco), a = window.MMval.after(x), set = (k, v) => { const e = $(`#p-${k}`); e.value = v; e.dataset.v0 = e.value; e.dataset.x0 = v; }; $('#p-biz').max = {sec: 600, hyn: 500}[pick.payco]; set('pay', x.r.ratio); set('buy', x.r.buy ?? 50); set('cut', 100); set('biz', a.biz); set('rate', a.rate); $$('[data-py]').forEach((e) => { const own = a.path.filter((y) => y.year > x.r.year); e.textContent = {a: `${own[0].year}년부터`, b: `${own[0].year}~${last(own).year}년`, c: `${a.from}년 이후`}[e.dataset.py]; }); }
let ready = false; const start = (d) => {
  // 100일이 지난 증권사 전망은 표와 계산에서 뺀다
  dash.load({...window.HIST, ...d.d, brokers: d.d.brokers.filter((r) => Date.parse(d.at) - Date.parse(r.asof) < 864e7)}); tickWhen(d.at); $('.app').classList.remove('wait'); ['when', 'whenS', 'foot'].forEach(say);
  seg($('#cases'), [['bear', '비관'], ['base', '기준'], ['bull', '낙관']], 'case', () => { fill(); model(); }); seg($('#simp'), [['base', '기본값'], ['ubs', 'UBS 전망'], ['jpm', 'JP모건 비관 전망']], 'sim', () => { simFill(); simDraw(); });
  seg($('[data-co=peak]'), [['sec', A], ['hyn', B]], 'peak', () => ['peakchart', 'peaktable'].forEach(draw)); const nq = last(D('rev_series').filter((r) => r.target.includes('Q')).map((r) => r.target).sort()) || '2026Q4'; seg($('[data-co=rev]'), [[nq, `${nq[5]}분기`], ['2027', '2027년'], ['2028', '2028년 합산']], 'rev', () => draw('rev'));
  $('#m-d4').closest('label').hidden = one('modelbase').quarter >= '2026Q4'; if (!pick.fab) pick.fab = wideNav.matches ? 'all' : 'sec';
  seg($('#payco'), [['sec', A], ['hyn', B]], 'payco', () => { payFill(); payDraw(); }); if (!ready || $$('[id^=p-][type=range]').every((e) => e.value === e.dataset.v0)) { payFill(); payDraw(); }
  if (!ready) { fill(); simFill(); $$('[id^=p-][type=range]').forEach((e) => e.addEventListener('input', payDraw)); $('#payzero').addEventListener('click', () => { payFill(); payDraw(); }); $('#fper').addEventListener('input', () => { draw('future'); say('future'); }); ['#mshare', '#mprice'].forEach((q) => $(q).addEventListener('input', () => { draw('move'); say('move'); })); ready = true; open(location.hash.slice(1), true); } else open(location.hash.slice(1).split('-')[0], true);
};
let w = 0, tm; new ResizeObserver(() => { const x = document.documentElement.clientWidth; if (!ready || x === w) return; w = x; clearTimeout(tm); tm = setTimeout(() => paint(panel()), 120); }).observe(document.body);
// 글꼴과 그림이 자리 잡은 뒤, 주소로 지정한 위치를 한 번 더 맞춘다. 읽는 사람이 이미 움직였으면 그대로 둔다
let moved = false; ['wheel', 'touchmove', 'keydown', 'pointerdown'].forEach((k) => addEventListener(k, () => { moved = true; }, {passive: true, once: true}));
const settle = () => { if (!moved && history.state && history.state.y > 0) { scrollTo(0, history.state.y); return; } const s = location.hash.slice(1), x = s.includes('-') && document.getElementById(s); if (x && !moved && panel().contains(x)) requestAnimationFrame(() => toTop(x, true)); };
const get = async (u) => { const r = await fetch(u, {cache: 'no-cache'}); if (!r.ok) throw new Error(u); return r.json(); };
Promise.all([get('hist.json'), get('data.json')]).then(async ([h, d]) => {
  window.HIST = h; start(d); if (document.fonts) document.fonts.ready.then(() => { paint(panel()); settle(); }); if (document.readyState !== 'complete') addEventListener('load', () => setTimeout(settle, 60));
  // 화면을 켜 둔 채 다시 돌아오면 새 자료가 있는지 확인한다
  let at = d.at, seen = Date.now();
  document.addEventListener('visibilitychange', async () => { if (document.hidden || Date.now() - seen < 6e5) return; seen = Date.now(); try { const n = await get('data.json'); if (Date.parse(n.at) > Date.parse(at)) { at = n.at; start(n); restore(kept); } } catch (x) { /* 연결이 끊겼으면 보던 자료를 그대로 둔다 */ } });
}).catch((x) => { console.error(x); $('.app').classList.remove('wait'); $('main').prepend(E('p', 'note', '자료를 불러오지 못했습니다. 잠시 뒤에 새로 고침해 주십시오.')); });
}
// 방문할 때 설치를 권하는 띠가 저절로 뜨지 않게 한다. 브라우저 메뉴의 '홈 화면에 추가'는 그대로 쓸 수 있다
addEventListener('beforeinstallprompt', (e) => e.preventDefault());
