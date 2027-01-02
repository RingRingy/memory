(function(){var b='885bc1ea',h=document.documentElement,n=0;if(h.getAttribute('data-b')===b||window.MMold)return;try{n=+sessionStorage.getItem('mm.new.'+b)||0;if(n>1)return;sessionStorage.setItem('mm.new.'+b,n+1)}catch(e){return}window.MMold=1;if(n)location.replace(location.pathname+'?v='+b+location.hash);else location.reload()})();
{
const {T, starred, voiced, newest, LEADERS, LEADGROUPS, groupOf, TOPICS, put, D, E, G, n, s, P, b, sm, ym, md, Q, qx, per, link, one, last, by, mi, im, day, tw, C, table, rows, short, nice, frame, bend, text, legend, spread, lines, cols, bars, pts, pick, seg, mday, num, $, $$, M, A, B, COS, tickWhen, hover, asof, srcs, MK, FAB, TERMS, josa, showTip, hideTip, lift, stamp: stampOf} = window.PAGE;
// 한 회사가 먼저 발표한 분기 실적(삼성전자 잠정실적)과 발표 전 전망의 차이. 두 회사가 모두 발표하면 cons_view가 다음 분기로 넘어가 null이 된다
const early = (co) => { const r = D('cons_view').find((x) => x.co === co && x.quarter); if (!r || !num(r.real)) return null; const e = one('earnings', (x) => x.quarter === r.period), g = (r.real / r.op - 1) * 100, t = one('track', (x) => x.id === `${co}-op-${r.period}`), w = (a, z, m) => (Math.abs(g) < 1 ? `과 거의 ${m}` : `보다 ${n(Math.abs(g))}% ${g > 0 ? a : z}`); return {q: r.period, op: r.real, cons: r.op, gap: g, est: r.est, nm: co === 'sec' && !num(e.sec_mem) && !num(e.ds_op) ? '잠정실적' : '실적', day: (t && t.done) || null, now: w('많습니다', '적습니다', '같습니다'), was: w('많았습니다', '적었습니다', '같았습니다')}; };
const dot = (c) => { const i = E('i', {'aria-hidden': 'true'}); i.style.background = c; return i; }, coName = (co) => E('span', 'co', dot(co === 'sec' ? C.a : C.b), co === 'sec' ? A : B);
const un = (t, u) => [t, E('wbr'), E('span', 'nw', `(${u})`)], won = (v) => `${n(v, 0)}원`, jo = (v) => (num(v) ? `${n(v)}조 원` : '–'), man = (v) => `${n(v / 1e4, v % 1e4 ? 1 : 0)}만`, R = 'r nw';
// 가로로 나란한 두 이름이 겹치면 서로 밀어내고, 밀어낸 만큼을 d에 적는다
const apart = (a, c, lo, hi) => { const [l, r] = a.x <= c.x ? [a, c] : [c, a], gap = (l.w + r.w) / 2 + 9; let p = l.x, q = r.x; if (q - p < gap) { const z = (gap - (q - p)) / 2; p -= z; q += z; } p = Math.max(lo + l.w / 2, p); q = Math.max(q, p + gap); if (q > hi - r.w / 2) { q = hi - r.w / 2; p = Math.min(p, q - gap); } l.d = p - l.x; r.d = q - r.x; };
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
const hun = (v) => Math.round(v / 100) * 100, span2 = (a, z) => (a === z ? `${a}년` : `${a}~${z}년`);
// 장중 사상 최고가. 저장된 자료에는 월말 종가만 있어 보도로 확인한 값을 적어 둔다. 그보다 높은 종가가 나오면 그 종가를 쓴다
const HIGH = {sec: [374500, '2026-06-19'], hyn: [2987000, '2026-06-25'], url: 'https://www.segye.com/newsView/20261221500566'};
const highOf = (co) => D('closes').reduce((a, r) => (r[co] > a[0] ? [r[co], r.date, 1] : a), HIGH[co]);
// 세 달 평균인 값의 기간: '8~10월'
const span3m = (m) => `${+M.shift(m, -2).slice(5)}~${+m.slice(5)}월`;
// 신호에 적힌 값 가운데 세 달 평균인 것은 그렇다고 밝혀 적는다
const sigVal = (r) => (r.wait ? waitSay(r) : keyOf(r) === 'inv' ? `${r.value}(1년 전 대비, 3개월 평균)` : keyOf(r) === 'cap' || keyOf(r) === 'export' ? `${r.value}(3개월 평균)` : r.value);
// 일정 표에 없지만 저점을 알아보는 데 쓰는 두 발표: 트렌드포스의 서버용 D램 계약가와 한국은행의 D램 수출가격. 날짜가 정해지지 않아 달의 언제쯤인지만 적는다(when)
const soonPx = () => {
  const q = pairOf('srv'), c = last(D('cycle')), now = kstDay(), row = (m, at, k, x) => (`${m}-28` < now ? [] : [{date: `${m}-${at}` < now ? now : `${m}-${at}`, when: `${mon(m)} ${k}`, ...x}]);
  return [...(q ? row(M.shift(q.z.m, 1), '10', '둘째 주', {event: `서버용 D램 ${mon(M.shift(q.z.m, 1))} 계약가`, v: [usd('srv', q.z), `32GB 모듈의 ${mon(q.z.m)} 계약가입니다. 이보다 낮으면 먼저 내린 현물가를 따라 내리기 시작한 것입니다.`, `${mon(q.z.m)} 계약가`]}) : []), ...(c && num(c.chg3) ? row(M.shift(c.month, 2), '15', '중순', {event: `${mon(M.shift(c.month, 1))} D램 수출가격`, v: [`${s(c.chg3, 0)}%`, `한국은행이 발표하는 수출가격이 ${mon(c.month)}까지 석 달 동안 달라진 비율입니다. 내리기 시작하면 D램 가격이 고점을 지난 것입니다.`, `${mon(c.month)}까지 석 달`]}) : [])];
};
const V = {
  // ----- 요약 -----
  gapline(box) {
    const v = window.PAGE.gapdata(), x9 = last(v.px).x, l9 = last(v.op); if (l9 && l9.x < x9) v.op.push({...l9, x: x9});
    const z = [last(v.op), last(v.px)], b0 = mi(v.base), wide = box.clientWidth >= 480 || innerWidth >= 1024, dn = z[1].v < 100, d9 = one('stock_now').asof, tail = (L) => L.filter((r) => r.x >= b0);
    const {g, h, X, Y} = lines(box, {h: wide ? 320 : 230, noend: true, mr: box.clientWidth >= 440 ? 104 : 88, top: Math.max(125, ...v.op.map((r) => r.v + 6), ...v.px.map((r) => r.v + 6)), xt: [[v.px[0].x, `${v.px[0].t.slice(2, 4)}년 ${v.px[0].t.split(' ')[1]}`], [b0, `${+v.base.slice(5)}월 말`], [x9, x9 === mi(d9) ? md(d9) : im(x9).slice(5) * 1 + '월']], area: v.op.length > 1 ? [{pts: tail(v.op), low: tail(v.px), c: 'var(--ink)', o: .11}] : [], label: `${v.year}년 영업이익 전망은 ${n(z[0].v, 0)}, 두 회사 평균 주가는 ${n(z[1].v, 0)}입니다. 이익 전망은 ${v.from ? md(v.from) : ''}, 주가는 ${ym(v.base)} 말이 100입니다.`, ticks: [0, 50, 100], names: true, fy: (x) => n(x, 0), ft: (x) => n(x, 0),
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
    let v0; const same = (t) => { const k = t.match(/(\d)분기/); return !k || q.every((r) => r.period[5] === k[1]); }, cp = one('contract', (r) => r.month === M.shift(c.month, -1)), L = [[/고정거래가/, () => (v0.date.slice(0, 7) === c.month && cp && num(cp.ddr5) ? [`${n(c.ddr5, 2)}달러`, `이미 나왔습니다. ${+c.month.slice(5)}월의 DDR5 16Gb 계약가는 ${+cp.month.slice(5)}월의 ${n(cp.ddr5, 2)}달러${c.ddr5 === cp.ddr5 ? '와 같습니다' : `보다 ${n(Math.abs(c.ddr5 / cp.ddr5 - 1) * 100)}% ${c.ddr5 < cp.ddr5 ? '내렸습니다' : '올랐습니다'}`}.`, `${+c.month.slice(5)}월 계약가, 발표됨`] : [`${n(c.ddr5, 2)}달러`, `${+c.month.slice(5)}월의 DDR5 16Gb 계약가입니다. 이보다 낮으면 ${chipRead()[1]}`, `${+c.month.slice(5)}월 계약가`])], [/품목별/, () => (e.need ? [`${n(e.need, 0)}억 달러`, `이천·청주의 수출이 이보다 많으면 ${B} 매출이 컨센서스를 웃돌 가능성이 커집니다.`, '이천·청주 기준선'] : null)], [/삼성전자.*잠정실적/, () => (same(v0.event) && early('sec') ? [jo(early('sec').op), `이미 나왔습니다. 영업이익이 발표 전 전망 ${jo(early('sec').cons)}${early('sec').now}.`, '영업이익, 발표됨'] : same(v0.event) ? [jo(q.find((r) => r.co === 'sec').op), '영업이익 컨센서스입니다. 이보다 많은지 확인합니다.', '영업이익 컨센서스'] : null)], [/확정실적/, () => (same(v0.event) ? [jo(q.find((r) => r.co === 'hyn').op), `${B}의 영업이익 컨센서스입니다. 실적보다 투자 계획과 재고 발언이 중요합니다.`, `${B} 컨센서스`] : null)], [/산업활동/, () => { const r = D('supply').find((q) => /^국내 반도체 재고/.test(q.item)), k = r && /1년 전보다 ([\d.]+)% (증가|감소)/.exec(r.detail || ''), m0 = r && /\((\d+)월\)/.exec(r.item); return k && m0 ? [`${k[2] === '감소' ? '−' : '+'}${n(+k[1], 0)}%`, `${m0[1]}월 반도체 재고가 1년 전보다 늘어난 폭입니다. 이 사이트의 재고 신호는 반도체가 들어 있는 전자부품·컴퓨터 업종의 3개월 평균(재고 ${s(inv.inv, 0)}%, 출하 ${s(inv.ship, 0)}%)으로 판단합니다.`, `${m0[1]}월 반도체 재고`] : [`재고 ${s(inv.inv, 0)}%`, `전자부품·컴퓨터 업종의 재고 증가율(${span3m(inv.month)} 평균)이며, 출하 증가율은 ${s(inv.ship)}%입니다.`, `${span3m(inv.month)} 평균`]; }], [/수출입 동향/, () => (full ? [`${n(full.usd, 0)}억 달러`, '1~20일 증가율로 추정한 반도체 수출입니다. 이보다 적으면 분기 매출 추정이 낮아집니다. 같은 자료에 DDR5와 낸드의 계약가도 나옵니다.', '1~20일로 추정'] : null)], [/1~10일|1~20일/, () => { const k = (/1~10일/.test(v0.event) && num(ex.d10_yoy)) || !num(ex.d20_yoy) ? '10' : '20'; return [`${s(ex[`d${k}_yoy`], 0)}%`, `${+ex.month.slice(5)}월 1~${k}일 수출의 1년 전 대비 증가율입니다. 증가율이 낮아지는 속도를 봅니다.`, `${+ex.month.slice(5)}월 1~${k}일`]; }], [/난야/, () => [`${n(t.nanya, 0)}억 대만달러`, `${+t.month.slice(5)}월 매출입니다. 이보다 줄면 범용 D램의 계약가가 내렸거나 출하가 줄었을 수 있습니다.`, `${+t.month.slice(5)}월 매출`]], [/TSMC/, () => [`${s(t.tsmc_yoy, 0)}%`, `${+t.tsmc_month.slice(5)}월 매출의 1년 전 대비 증가율입니다. AI 반도체 출하가 이어지는지 확인합니다.`, `${+t.tsmc_month.slice(5)}월 매출 증가율`]], [/배당.*(매수일|기준일)/, () => { const co = v0.event.startsWith(A) ? 'sec' : 'hyn', x = one('return_view', (r) => r.co === co); return [`주당 ${won(x.dps_last)}`, `결산배당 컨센서스입니다.${x.exdate ? ` ${md(x.exdate)}이 배당락일입니다.` : ''}`, '증권사 예상']; }], [/빅테크/, () => { const m = new Map(D('capex').map((x) => [x.quarter, x.amzn + x.googl + x.msft + x.meta + x.orcl])), q0 = [...m.keys()].sort().pop(), q1 = M.step(q0, 1), v1 = (m.get(M.step(q1, -4)) * m.get(q0)) / m.get(M.step(q0, -4)), z = num(v1) ? {q: q1[5], v: v1} : null, r = sigOf('고점', 'capex'); return [usdE(pl.five), `스페이스X를 뺀 5곳의 ${pl.year}년 투자 전망입니다.${z && r && !r.on ? ` ${z.q}분기 투자가 ${usdE(z.v * 10)}보다 적으면 증가율이 낮아져 고점 신호가 하나 더 켜집니다.` : ''}`, `${pl.year}년 5곳 투자`]; }]];
    const items = [...D('calendar'), ...soonPx()].filter((r) => r.date >= today).sort(by('date')).slice(0, typeof k === 'number' ? k : 16).map((r) => { v0 = r; const f = L.find(([k]) => k.test(r.event)), v = r.v || (f && f[1]()), d = Math.round((Date.parse(r.date) - Date.parse(today)) / 864e5); return E('li', '', E('details', '', E('summary', '', E('span', `dday${d <= 3 && !r.when ? ' soon' : ''}`, r.when ? mon(r.date.slice(0, 7)) : d ? `D-${d}` : '오늘'), E('span', 'l', b(r.event.replace('고정거래가', '계약가(고정거래가)')), sm(r.when || `${md(r.date)} ${week(r.date)}${r.certainty === '확정' ? '' : ' 무렵'}`)), v ? E('span', 'r', v[0], v[2] ? sm(v[2]) : '') : ''), E('p', '', v ? v[1] : r.why))); });
    box.replaceChildren(E('ul', 'ev', items));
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
    const L = (slim ? [pick.yco] : ['sec', 'hyn']).map(make);
    box.replaceChildren(slim ? chooser(box, 'annual', '회사', [['sec', A], ['hyn', B]], 'yco') : '', E('div', slim ? '' : 'g2', L),
      E('p', 'note', '컨센서스 연도의 순이익은 영업이익 전망으로 계산했습니다. 자료: 회사 공시, 에프앤가이드', ...(() => { const v = [...new Set(D('cons').filter((r) => /증가율/.test(r.note || '') && !r.period.includes('Q')).map((r) => r.period))].sort(); return v.length ? [` ${v.join('년과 ')}년의 영업이익은 보도된 증가율로 계산한 값입니다.`] : []; })()));
  },

  // 자사주: 같은 금액으로 없앨 수 있는 주식은 주가에 따라 달라진다
  paybuy(box) {
    const L = ['sec', 'hyn'].map((k) => plans(k)[0]), f = (r, up) => { const x = (sum(r.own) / 2 / (r.cap * (1 + up))) * 100; return [`${n(x)}%`, sm(`주당순이익 ${s((1 / (1 - x / 100) - 1) * 100, 0)}%`)]; };
    box.replaceChildren(table([['매입 가격'], [A, 'r'], [B, 'r']], [[-.2, '20% 낮을 때'], [0, '지금 주가'], [.2, '20% 높을 때'], [.5, '50% 높을 때']].map(([u, t]) => ({c: u ? '' : 'cur', k: [b(t), f(L[0], u), f(L[1], u)]})), {cls: 'vt', w: [28, 36, 36]}));
  },



  houses(box) {
    const v = (r, y) => { const w = r[`b${y}`], g = gapOf(r, y), a = num(g) ? `${n(Math.abs(g), g % 1 ? 1 : 0)}%` : ''; return !w ? '–' : w === '균형' ? [w, a ? sm(`${a} ${g < 0 ? '부족' : '남음'}`) : ''] : E('span', w === '부족' ? 'up' : 'dn', a ? `${w} ${a}` : w); };
    const used = (r) => inTime(r) && !!(r.b27 || r.b28), L = [...D('houses')].sort((x, y) => used(y) - used(x) || (x.asof < y.asof ? 1 : x.asof > y.asof ? -1 : 0));
    box.replaceChildren(...rows(box, [['기관'], ['2027년', 'r'], ['2028년', 'r'], ['핵심 견해']], L.map((r) => [[b(r.house), sm(`${kindOf(r)}, ${md(r.asof)}${used(r) ? '' : ', 집계에서 뺌'}`)], v(r, '27'), v(r, '28'), r.view]), {main: 1, side: 2, sidel: '2028년 ', say: 3, min: 760, cut: 6, unit: '곳', w: [22, 12, 12, 54]}));
  },
  // 여섯 회사의 분기 설비투자를 쌓는다
  capex(box) { const K = [['amzn', '아마존', C.g[0]], ['googl', '알파벳', C.g[1]], ['msft', '마이크로소프트', C.g[2]], ['meta', '메타', C.g[3]], ['orcl', '오라클', C.g[4]], ['spcx', '스페이스X', C.c3]], v = [...D('capex')].sort(by('quarter')); cols(box, {h: 290, stack: true, noax: true, ticks: [0, Math.max(...v.map((r) => K.reduce((t, [k]) => t + (r[k] || 0) * 10, 0)))], c: K.map((k) => k[2]), names: K.map((k) => k[1]), side: 1, max: 70, label: '빅테크 분기 설비투자', fl: (x) => n(x, 0), lab: 'all', rows: v.map((r, i) => ({x: qx(r.quarter), v: K.map(([k]) => (r[k] || 0) * 10), now: i === v.length - 1, t: Q(r.quarter), tip: K.map(([k, t]) => [t, num(r[k]) ? `${n(r[k] * 10, 0)}억 달러` : '–'])}))}); },
  // 연간 전망: 5개사의 컨센서스에 스페이스X를 이어 붙인다
  plan(box) {
    const v = D('plan_now'), mx = Math.max(...v.map((r) => r.usd)), g = bars(v.map((r) => ({name: `${r.year}년`, c: C.g[1], w: (r.five / mx) * 100, val: [b(n(r.usd, 0)), sm(r.growth ? P(r.growth, 0) : '')]})), {bl: '64px', br: '66px'});
    v.forEach((r, i) => { const u = $('u', g.children[i]), z = E('u', ''), w = E('span', 'sk'); z.style.width = `${(r.spcx / mx) * 100}%`; z.style.background = C.c3; u.replaceWith(w); w.append(u, r.spcx ? z : ''); });
    const k = (c, t) => { const i = E('i', ''); i.style.background = c; return E('span', '', i, t); }; box.replaceChildren(E('div', 'leg', k(C.g[1], '스페이스X를 뺀 5곳'), k(C.c3, '스페이스X')), g);
  },
  bigcapex(box) {
    const c = [...D('capex')].sort(by('quarter')), y = last(c).quarter.slice(0, 4), q = c.filter((r) => r.quarter.startsWith(y));
    box.replaceChildren(...rows(box, [['회사'], [`${y}년 1~${q.length * 3}월 집행(달러)`, 'r'], [`${y}년 계획(달러)`], ['다음 해 계획'], ['클라우드 매출 증가율', 'r']], [...D('bigcapex')].sort(by('order')).map((r) => [b(r.name), `${n(q.reduce((t, x) => t + (x[r.id] || 0), 0) * 10, 0)}억`, r.plan.replace(/ 달러$/, ''), r.next, r.cloud ? E('span', 'up', r.cloud) : '–']), {main: 2, side: 1, sidel: `1~${q.length * 3}월 집행 `, min: 760, w: [15, 18, 21, 31, 15]}), E('p', 'note', box.clientWidth < 760 ? `회사를 누르면 다음 해 계획과 클라우드 매출 증가율(${per(last(c).quarter)}, 1년 전 대비)이 나옵니다.` : `클라우드 매출 증가율은 ${per(last(c).quarter)}의 1년 전 대비 값입니다.`));
  },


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
  // 용어를 글자로 찾는다. 이름과 뜻을 함께 살핀다
  terms(box) {
    const q = E('input', {type: 'search', class: 'find1', placeholder: '용어 찾기(예: 현물가, PBR)', 'aria-label': '용어 찾기', autocomplete: 'off'}), L = E('div', ''), go1 = () => { const k = q.value.trim().toLowerCase(), v = TERMS.filter(([t, x]) => !k || `${t} ${x}`.toLowerCase().includes(k)).sort((a, z) => (k ? z[0].toLowerCase().includes(k) - a[0].toLowerCase().includes(k) : 0)); if (v.length) L.replaceChildren(...rows(L, [['용어'], ['뜻']], v.map(([t, x]) => [b(t), x]), {say: 1, cut: k ? 0 : 8, w: [20, 80]})); else L.replaceChildren(E('p', 'note', '찾는 말이 없습니다. 더 짧은 말로 찾아 주십시오.')); };
    q.addEventListener('input', go1); box.replaceChildren(q, L); go1();
  },

  rev(box) {
    const v = D('rev_series').filter((r) => r.target === pick.rev), k = pick.rev === '2028' ? [['sum', '두 회사 합산', 'var(--two)']] : [['sec', A, C.a], ['hyn', B, C.b]];
    lines(box, {h: 280, label: '영업이익 컨센서스의 변화', fv: (x) => n(x, 1), series: k.map(([f, nm, c]) => ({name: nm, c, dots: true, pts: v.filter((r) => num(r[f])).sort(by('date')).map((r) => ({x: mday(day(r.date)), v: r[f], t: `${md(r.date)} 기준(조 원)`}))}))});
  },
  nowcast(box) {
    box.replaceChildren(table([['단위: 조 원'], [B, 'r'], [`${A} 메모리`, 'r']], (() => { const [h, a] = ['hyn', 'sec'].map((k) => one('cust_est', (r) => r.co === k)), row = (t, f, c) => ({c, k: [t, f(h), f(a)]}); return [row([b(`${h.quarter[5]}분기 수출`), h.est_n ? sm(`${+h.est_month.slice(5)}월은 추정`) : ''], (r) => [n(r.x), sm('전 분기보다 ', P(r.exp_chg))]), row('수출로 계산한 매출', (r) => n(r.est), 'sum'), row('평균 오차 범위', (r) => `${n(r.lo, 0)}~${n(r.hi, 0)}`), row('컨센서스', (r) => (r.cons ? [n(r.cons), sm('차이 ', P(r.diff))] : '발표되지 않음')), row('직전 분기 매출', (r) => n(r.last))]; })()));
  },
  // 1년 뒤 순자산으로 나눈 선은 발표된 이익만 들어간 달까지 실선, 전망이 섞인 달부터 점선이다
  pbr(box) {
    const P2 = pbTwo(), fw = pickPb() === 'fwd', k = fw ? 'f' : 't', m = COS.map(([co]) => P2[co][k].mean).sort((x, y) => x - y), g = E('div', ''), cut = P2.rows.findIndex((r) => !r.done), sg = E('div', {class: 'seg', role: 'group', 'aria-label': '순자산의 기준'});
    if (P2.ok) seg(sg, [['fwd', '1년 뒤 순자산'], ['ttm', '지금 순자산']], 'pbm', () => { again(box, 'pbr')(); say('stockcap'); }); box.replaceChildren(P2.ok ? sg : '', g);
    const S = (nm, c, key) => (!fw ? [{name: nm, c, pts: pts(P2.H, key)}] : cut < 1 ? [{name: nm, c, pts: pts(P2.rows, key), ...(cut ? {} : {dash: 1})}] : [{name: nm, c, pts: pts(P2.rows.slice(0, cut), key), quiet: 1, nomark: 1}, {name: nm, c, pts: pts(P2.rows.slice(cut - 1), key), dash: '3 4', nokey: 1}]);
    lines(g, {h: 262, label: `두 회사의 월별 ${fw ? '선행' : '후행'} PBR과 과거 평균`, zero: true, ...(fw && Math.max(...P2.rows.flatMap((r) => [r.sec, r.hyn])) <= 4 ? {ticks: [0, 2, 4]} : {}), ref: [{v: m[1], name: '과거 평균'}, {v: m[0], name: ''}], fy: (x) => n(x, 0), fv: (x) => `${n(x, 2)}배`, key: 1, names: wideNav.matches, series: [...S(A, C.a, 'sec'), ...S(B, C.b, 'hyn')]});
  },
  pbrtable(box) { const now = ['sec', 'hyn'].map((k) => one('pbr_stat', (r) => r.co === k)), at = now.map((r) => (r.now <= r.q1 ? 'low' : r.now >= r.q3 ? 'high' : 'mid')), here = (k) => (at[0] === k && at[1] === k ? '지금 두 회사가 있는 구간' : at[0] === k ? `지금 ${A}가 있는 구간` : at[1] === k ? `지금 ${B}가 있는 구간` : ''); box.replaceChildren(table([['PBR 수준별 1년 뒤 주가(중앙값)'], [A, 'r'], [B, 'r']], D('pbr_return').map((r) => ({c: '', k: [[b(r.name), sm(`${r.key === 'low' ? `${n(r.sec_edge, 2)}배 이하, ${n(r.hyn_edge, 2)}배 이하` : r.key === 'high' ? `${n(r.sec_edge, 2)}배 이상, ${n(r.hyn_edge, 2)}배 이상` : '그 사이'}${here(r.key) ? `. ${here(r.key)}` : ''}`)], [P(r.sec_med, 0), sm(`오른 비율 ${n(r.sec_win, 0)}%`)], [P(r.hyn_med, 0), sm(`오른 비율 ${n(r.hyn_win, 0)}%`)]]}))), E('p', 'note', `2013~2025년의 매월 말 기준입니다. 12개월 구간이 서로 겹치고 2025~2026년의 급등이 들어 있습니다.`)); },
  omdia(box) { const k = box.dataset.k, v = [...D('omdia')].sort(by('year')), y = +window.PAGE.stamp.year(asof()); cols(box, {h: 240, max: 76, label: k === 'asp' ? 'D램 평균 가격 전망' : 'D램 시장 매출 전망', lab: 'all', fy: (x) => n(x, k === 'asp' ? 1 : 0), fl: (x) => n(x, k === 'asp' ? 2 : 0), ft: (x) => (k === 'asp' ? `${n(x, 2)}달러` : `${n(x, 0)}억 달러`), name: k === 'asp' ? '1Gb당' : '매출', rows: v.map((r, i) => ({x: `${r.year}년`, v: [r[k]], g: r.year >= y, t: `${r.year}년${r.year >= y ? ' 전망' : ''}`, tip: [[k === 'asp' ? '1Gb당' : '매출', k === 'asp' ? `${n(r.asp, 2)}달러` : `${n(r.rev, 0)}억 달러`], ...(i ? [['전년보다', `${s((r[k] / v[i - 1][k] - 1) * 100)}%`]] : [])]}))}); },
  items(box) {
    const K = ['mcp', 'dram', 'module', 'nand', 'ssd'].map((k) => M.items.find((x) => x[0] === k)), c = C.g, v = D('cust').slice(box.clientWidth < 560 ? -18 : -36);
    cols(box, {h: 330, stack: true, max: 40, pad: .82, c, names: K.map((k) => k[1]), side: 1, label: '품목별 월 수출액', lab: 'last', fl: (x) => n(x, 0), rows: v.map((r, i) => ({x: `${+r.month.slice(5)}월`, v: K.map(([k]) => r[k] / 100), now: i === v.length - 1, t: ym(r.month), tip: [...K.map(([k, t]) => [t, `${n(r[k] / 100)}억 달러`]), ['합계', `${n(r.usd)}억 달러`]]}))});
  },
  pv(box) { const v = D('exp_pv').slice(box.clientWidth < 560 ? -10 : box.clientWidth < 800 ? -20 : -28); cols(box, {h: 300, stack: true, max: 34, c: [C.g[1], C.g[3]], names: ['가격', '물량'], label: '수출 증가의 가격과 물량 기여', sum: (r) => s(r.z, 0), fl: (x) => s(x, 0), fy: (x) => n(x, 0), lab: 'all', rows: v.map((r) => ({x: qx(r.quarter), v: [r.price, r.volume], z: r.total, g: r.part, now: r.part, t: Q(r.quarter), tip: [['가격', `${s(r.price)}%포인트`], ['물량', `${s(r.volume)}%포인트`], ['수출 증가율', `${s(r.total)}%`]]}))}); },
  ocf(box) { const v = [...D('capexocf')].sort(by('order')), mx = Math.max(...v.map((r) => r.ratio)); const e = bars(v.map((r) => ({name: r.name, w: (r.ratio / mx) * 100, c: r.id === 'total' ? C.g[0] : r.ratio > 100 ? C.g[1] : C.g[3], val: r.id === 'total' ? b(`${n(r.ratio, 0)}%`) : `${n(r.ratio, 0)}%`})), {bl: '112px', br: '52px'}); e.classList.add('ref'); e.style.setProperty('--at', 100 / mx); box.replaceChildren(e); },
  inv(box) { const v = D('inventory').filter((r) => r.month >= '2015-01'); lines(box, {h: 280, zero: true, fill: 'var(--now)', label: '재고 증가율과 출하 증가율', fy: (x) => `${n(x, 0)}%`, fv: (x) => `${s(x, 0)}%`, ft: (x) => `${s(x)}%`, series: [{name: '재고', c: C.g[0], pts: pts(v, 'inv')}, {name: '출하', c: C.c3, dash: 1, pts: pts(v, 'ship')}]}); },
  share3(box) {
    const p = box.dataset.k, v = D('share').filter((r) => r.product === p).sort(by('quarter')), L = [['sec', A, C.a], ['hyn', B, C.b], ...(p === 'nand' ? [['kiox', '키옥시아', C.c3, 1]] : [['mu', '마이크론', C.c3, 1]]), ...(p === 'dram' ? [['cxmt', 'CXMT', C.c3, '2 3']] : p === 'nand' ? [['ymtc', 'YMTC', C.c3, '2 3']] : [])];
    lines(box, {h: box.clientWidth < 480 ? 240 : 280, names: true, brk: 1, ticks: Array.from({length: Math.ceil(Math.max(...v.flatMap((r) => L.map(([k]) => r[k] || 0))) / 20) + 1}, (_, i) => i * 20), x0: 0, x1: v.length - 1, xt: v.map((r, i) => [i, Q(r.quarter).slice(2)]).filter(([i]) => box.clientWidth >= 520 || (v.length - 1 - i) % 2 === 0), fv: (x) => n(x, 0), ft: (x) => `${n(x, 0)}%`, label: `${{dram: 'D램', nand: '낸드', hbm: 'HBM'}[p]} 매출 점유율`, series: L.map(([k, nm, c, dash]) => ({name: nm, c, dash, dots: 1, pts: v.map((r, i) => ({x: i, v: r[k], t: Q(r.quarter)})).filter((r) => num(r.v))}))});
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
window.PAGE.move = (x, p) => {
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
// ---------- 주가 계산: 지금 주가에서 시작한다. 전망이 있는 해의 이익과 그 뒤 해마다 버는 이익을 따로 정한다 ----------
// 가정은 모든 화면이 함께 쓴다. 처음 값과 다른 것만 적어 두므로, 자료가 갱신되면 손대지 않은 가정은 새 값을 따라간다
// rs, rh: 2029년부터 해마다 버는 순이익(증권사가 전망한 두 해 평균의 몇 %). 두 해의 이익을 바꾸어도 이 금액은 그대로 둔다('과거 평균'을 고른 때만 두 해의 이익에서 나온 순자산을 따라 바뀐다). g: 두 해의 이익을 전망보다 몇 % 바꿨는지. ks, kh: 요구수익률. 나머지는 메모리 가격의 가정이다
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
const man1 = (v) => `${n(v / 1e4, v >= 1e6 ? 0 : 1)}만`, about = (v) => `약 ${man1(v)} 원`, same = (a, c) => Math.abs(a / c - 1) < 1e-5;
const more1 = (v) => `${n(Math.abs(v), v % 1 ? 1 : 0)}% ${v < 0 ? '적게' : '많게'}`, pc = (v) => `${s(v, v % 1 ? 1 : 0) || '0'}%`;
// 증권사 목표주가: 평균과 목록의 최저, 최고, 최근 한 달 평균
const targets = (co) => { const v = D('brokers').filter((r) => r.co === co && r.target), t = v.map((r) => r.target), z1 = Math.max(0, ...D('brokers').map((r) => Date.parse(r.asof))), new1 = v.filter((r) => Date.parse(asof()) - z1 < 36 * 864e5 && z1 - Date.parse(r.asof) < 31 * 864e5).map((r) => r.target), vb = one('valbase', (r) => r.id === co); return {avg: vb.target, at: vb.target_asof, url: vb.target_url, n: t.length, lo: Math.min(...t), hi: Math.max(...t), m: new1.length ? sum(new1) / new1.length : null, mn: new1.length, list: v}; };
// 목표주가 평균을 확인한 회사만 목표주가를 적는다
const goalOk = (co) => num(one('valbase', (r) => r.id === co).target), goalAll = () => COS.every(([co]) => goalOk(co)), listSay = (t) => (t.n ? `보고서나 기사로 확인한 ${t.n}곳은 ${wonSpan(t.lo, t.hi)} 원입니다.` : '');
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
  d2: {t: '2027년 하반기 D램', sub: (v) => many('두', 2, v), lo: -25, hi: 20, f: eachq, go: 'price', ev: () => { const v = ['2027Q3', '2027Q4'].map((q) => one('cforecast', (r) => r.quarter === q)).filter((r) => r && num(r.dram_lo)), c = /(\d+)% 하락에서 (\d+)% 상승/.exec((D('houses').find((h) => h.house === '씨티') || {}).view || ''), tf = D('houses').find((h) => h.house === '트렌드포스' && /소비자용 D램이 하반기부터 하락/.test(h.view || '')); return [v.length && `${v[0].basis} 계약가는 하반기에 ${v.every((r) => !r.dram_lo && !r.dram_hi) ? '그대로' : `분기마다 ${sp(Math.min(...v.map((r) => r.dram_lo)), Math.max(...v.map((r) => r.dram_hi)))}`}일 것이라는 전망(${md(v[0].asof)})이 있습니다.`, tf && `트렌드포스는 ${md(tf.asof)}에 소비자용 D램이 하반기부터 내릴 수 있다고 보았습니다.`, c && `씨티의 2027년 전망은 분기마다 ${sp(-c[1], +c[2])}입니다.`]; }},
  d3: {t: '2028년 D램', sub: (v) => many('네', 4, v), lo: -20, hi: 15, f: eachq, go: 'price-long', ev: (o) => { const g = (h, re) => (re.exec((D('houses').find((x) => x.house === h) || {}).view || '') || [])[1], a = g('옴디아', /2028년 (\d+)%/), z = g('골드만삭스', /2028년 범용 D램 가격 약 (\d+)% 하락/); return [yearly2(o, 2028), a && z && `HBM을 뺀 범용 D램은 옴디아가 ${a}%, 골드만삭스가 약 ${z}% 내린다고 봅니다.`]; }},
  n1: {t: '2027년 낸드', sub: (v) => many('네', 4, v), lo: -25, hi: 15, f: eachq, go: 'price', ev: () => { const a = uf('nand', '2027Q1'); return [a && `1분기 계약가 전망은 ${sp(a.lo, a.hi)}입니다.`]; }},
  n2: {t: '2028년 낸드', sub: (v) => many('네', 4, v), lo: -20, hi: 15, f: eachq, ev: () => []},
  v27: {t: '2027년 D램 출하', lo: 0, hi: 45, f: (v) => `1년 전보다 ${pc(v)}`, go: 'supply', ev: (o) => { const v = of2('s27'), q = D('shipments').filter((r) => r.co === 'hyn' && r.quarter.startsWith('2026')).sort(by('quarter')); let k = 1; const w = q.map((r, i) => (k *= i ? 1 + r.dram / 100 : 1)), flat = w.length === 4 ? (last(w) / (w.reduce((a, x) => a + x, 0) / 4) - 1) * 100 : 0; return [v.length && `기관들은 업계 공급이 ${span3('s27')} 늘어난다고 봅니다.`, bitSay(2027), flat >= o.v27 - 2 && `${B}는 4분기 출하가 회사 전망대로 ${n(last(q).dram, 0)}% 늘면, 2027년에 분기마다 그대로여도 연간으로 ${n(flat, 0)}% 늘어납니다.`]; }},
  v28: {t: '2028년 D램 출하', lo: 0, hi: 45, f: (v) => `1년 전보다 ${pc(v)}`, go: 'fab', ev: () => { const v = of2('s28'); return [v.length && `기관들은 업계 공급이 ${span3('s28')} 늘어난다고 봅니다.`, bitSay(2028)]; }},
  fx: {t: '원/달러 환율', lo: 1100, hi: 1600, st: 10, f: (v) => `${n(v, 0)}원`, ev: () => { const r = one('usdkrw'); return [r.asof.length > 7 ? `${md(r.asof)} 종가는 ${n(r.close)}원입니다.` : '']; }},
  ks: {t: A, lo: 8, hi: 20, st: .1, was: () => VM.usual(one('valbase', (r) => r.id === 'sec')), f: rt, ev: (o, r) => [rateSay(r.sec)]},
  kh: {t: B, lo: 8, hi: 20, st: .1, was: () => VM.usual(one('valbase', (r) => r.id === 'hyn')), f: rt, ev: (o, r) => [rateSay(r.hyn)]},
  pay: {t: () => `${YR().span} 환원 비율`, u: '두 회사에 함께 적용합니다', lo: 0, hi: 100, st: 5, was: () => one('returns').ratio, f: (v) => `${n(v, 0)}%`, go: 'payout-size', ev: () => { const v = ['sec', 'hyn'].map((c) => one('returns', (r) => r.id === c).ratio); return [`설비투자를 하고 남은 현금 가운데 배당과 자사주로 돌려주는 비율입니다. 두 회사의 지금 정책은 ${sp(Math.min(...v), Math.max(...v))}입니다.`]; }},
};
// 1%포인트 높이면 계산한 주가가 몇 % 달라지는지
const rateSay = (r) => { const z = fair(r.co, {...r.o, [RK[r.co]]: r.rate + 1}, r.share); return `1%포인트 높이면 계산한 주가는 ${n(Math.abs(z.value / r.value - 1) * 100, 0)}% 내려갑니다.`; };
const GO = {export: '수출 자료 보기', price: '가격 자료 보기', supply: '수급 자료 보기', 'price-long': '장기 전망 보기', fab: '증설 자료 보기', 'payout-size': '환원 금액 보기'};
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
const setLever = (k, v) => change(() => { const L = k === 'g' || PXK.includes(k) ? roeOf() : []; v = +(+v).toFixed(2); if (k === 'g') PXK.forEach((q) => delete S.set[q]); if (PXK.includes(k)) delete S.set.g; if (v === wasOf(k)) delete S.set[k]; else S.set[k] = v; putRoe(L); });
const setWay = (id) => change(() => { const L = roeOf(); delete S.set.g; const c = wayOf(id), z = base0(); PXK.forEach((q) => delete S.set[q]); WAYK.forEach((q) => { if (c[q] !== z[q]) S.set[q] = c[q]; }); putRoe(L); });
// 해마다 버는 순이익(조 원)을 정한다. 저장하는 값은 증권사가 전망한 두 해 평균에 대한 비율이다
const putLate = (co, ni) => { const z = origin(co), k = z.avg > 0 ? (Math.max(0, ni) / z.avg) * 100 : 0; if (Math.abs(k - origin(co).ratio) < 1e-6) delete S.set[RR[co]]; else S.set[RR[co]] = +k.toFixed(7); };
const setLate = (co, ni) => change(() => putLate(co, ni));
const fitTo = (f) => { const {r} = cur2(), L = COS.map(([co]) => [co, f(r[co])]).filter(([, p]) => num(p)); change(() => L.forEach(([co, p]) => putLate(co, r[co].need(p)))); };
// 바꾼 값의 목록: 이름, 지금 값, 처음 값, 되돌리는 방법
const changed = () => { const {r} = cur2(), y = YR(), out = []; COS.forEach(([co, nm]) => { if (RR[co] in S.set) out.push({k: RR[co], co, t: `${nm}, ${y.n}년부터 해마다 버는 순이익`, v: `${n(r[co].late, 0)}조 원`, was: `${n(origin(co).late, 0)}조 원`}); }); Object.keys(S.set).filter((k) => !['rs', 'rh', 'cash'].includes(k)).forEach((k) => out.push({k, t: ['ks', 'kh'].includes(k) ? `${nameOf(k)} 요구수익률` : PXK.includes(k) && k !== 'fx' ? `${nameOf(k)}${/^v/.test(k) ? '' : ' 가격'}` : nameOf(k), v: LEV[k].f(S.set[k]), was: LEV[k].f(wasOf(k))})); if ('cash' in S.set) out.push({k: 'cash', t: '쌓인 현금', v: cashK().find(([k]) => k === S.set.cash)[2], was: cashK()[0][2]}); return out; };
const cxDraw = () => { ['cxco', 'cxin', 'cxdet', 'cxst', 'cxband', 'cxlad', 'cxlive', 'cxs', 'cxpxr', 'cxcash', 'cxrate', 'cxres'].forEach(draw); ['calch', 'cxlead', 'cxminesay', 'cxladh', 'cxladcap', 'cxcashsay', 'cxi-cash', 'cxv-cash', 'cxi-rate', 'cxv-rate', 'cxi-pay', 'cxv-pay', 'cxi-price', 'cxv-price', 'how2', 'how4'].forEach(say); };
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
// '과거 평균'만은 전망이 끝나는 해 말의 순자산에 과거 평균 ROE를 곱한 금액이므로 첫 번째 질문의 답을 따라간다. 홈의 '얼마가 맞나' 표와 같은 금액이 나와야 한다
const NEAR = [['crash', '급락'], ['bear', '하락'], ['cons', '전망대로'], ['bull', '상승']];
// 두 해의 평균 순이익이 증권사 전망보다 몇 % 다른지(두 회사의 평균). 메모리 가격으로 정한 이익도 같은 막대에 놓기 위해 쓴다
const offOf = (v) => sum(COS.map(([co]) => (v[co] / origin(co).avg - 1) * 100)) / COS.length;
let pre0 = null; const presets = () => {
  if (pre0 && pre0.at === asof()) return pre0; const a = calmNi(), o0 = START(), two = (f) => Object.fromEntries(COS.map(([co]) => [co, Math.max(0, f(co))]));
  const near = NEAR.map(([k, t]) => { const o = k === 'cons' ? {} : {...wayOf(k), id: undefined, px: true}, v = two((co) => profit(co, {...o0, ...o}).avg); return {k, t, o, v, roe: two((co) => roeNi(co, core(co, {...o0, ...o}))), g: k === 'cons' ? 0 : offOf(v)}; });
  const late = [{k: 'calm', t: `${a.year}년만큼`, v: two((co) => a[co])}, {k: 'now', t: '지금 주가', h: '지금 주가 기준', v: two((co) => origin(co).late)}, {k: 'roe', t: '과거 평균', v: two(roeNi)}, ...(goalAll() ? [{k: 'goal', t: '목표주가', h: '목표주가 기준', v: two((co) => origin(co).need(origin(co).goal))}] : [])].sort((x, z) => x.v.sec - z.v.sec);
  return (pre0 = {at: asof(), near, late, a});
};
// 첫 번째 질문의 답에서 '과거 평균'이 되는 금액과, 두 번째 질문의 단추에 적을 금액
let roe0 = null; const roeOn = () => { const k = nearKey(), q = k && presets().near.find((x) => x.k === k); if (q) return q.roe; const o = now(), a = {...START(), g: o.g, px: o.px, ...Object.fromEntries(PXK.map((x) => [x, o[x]]))}, key = JSON.stringify(a) + asof(); if (!roe0 || roe0.key !== key) roe0 = {key, v: Object.fromEntries(COS.map(([co]) => [co, roeNi(co, core(co, a))]))}; return roe0.v; };
const lateV = (x) => (x.k === 'roe' ? roeOn() : x.v), roeOf = () => COS.map(([co]) => co).filter((co) => lateKey(co) === 'roe'), putRoe = (L) => { if (L.length) { const v = roeOn(); L.forEach((co) => putLate(co, v[co])); } };
// 지금 고른 단추의 이름. 막대로 직접 정했으면 비어 있다
const nearKey = () => (now().g ? '' : wayNow()), offNow = () => { const {o, r} = cur2(); return o.px ? offOf({sec: r.sec.avg, hyn: r.hyn.avg}) : o.g; }, lateKey = (co) => { const v = cur2().r[co].late, q = presets().late.find((x) => Math.abs(lateV(x)[co] - v) < .5); return q ? q.k : ''; }, allKey = (L) => { const k = L.map(lateKey); return k.every((x) => x === k[0]) ? k[0] : ''; };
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
const seen2 = () => (wideNav.matches ? COS.map(([co]) => co) : [S.co]);
Object.assign(T, {
  // 필요한 이익은 올해나 내년의 이익이 아니라 전망이 끝난 뒤의 이익이므로, 제목에 언제부터인지를 꼭 적는다
  calch: () => {
    const y = YR(), {r} = cur2(), w = mine(), f = `${y.n}년부터`, L = seen2(), cons = nearKey() === 'cons', amt = L.map((co) => `${L.length > 1 ? `${nameOf2(co)} ` : ''}${n(r[co].late, 0)}조 원`).join(', '), all = (g) => L.every((co) => num(g(co)) && same(r[co].value, g(co))), need1 = (t) => `${josa(t, '이', '가')} 되려면 ${f} 해마다 순이익 ${amt}을 벌어야 합니다`;
    if (all((co) => (goalOk(co) ? r[co].goal : null))) return need1('목표주가'); if (all((co) => r[co].now)) return cons ? `지금 주가는 ${f} 해마다 순이익 ${amt}을 벌 때의 가격입니다` : need1('지금 주가'); if (all((co) => w[co])) return need1('내가 산 가격');
    if (L.length > 1) return `계산한 주가는 ${L.map((co) => `${nameOf2(co)} ${about(r[co].value)}`).join(', ')}입니다`; const x = r[S.co], d = Math.round((x.value / x.now - 1) * 100); return `계산한 주가는 ${about(x.value)}, 지금${d ? `보다 ${n(Math.abs(d), 0)}% ${d > 0 ? '높습니다' : '낮습니다'}` : '과 비슷합니다'}`;
  },
  // 제목의 금액은 그 전까지의 이익을 어떻게 보았는지에 따라 달라지므로, 그 가정을 제목 바로 아래에 적는다
  cxlead: () => { const {o, r} = cur2(), y = YR(), w = wayS(), a = w ? `${y.span}에는 메모리 가격이 ${w[0]} 경우만큼 번다고 보았습니다.` : o.px ? `${y.z}년까지는 직접 정한 메모리 가격을 적용했습니다.` : o.g ? `${y.span} 이익을 전망보다 ${n(Math.abs(o.g), o.g % 1 ? 1 : 0)}% ${o.g < 0 ? '낮췄습니다' : '높였습니다'}.` : `${y.z}년까지는 증권사 전망대로 번다고 보았습니다.`, L = wideNav.matches ? COS.map(([co]) => co) : [seen2()[0]], at0 = goalAll() && L.every((co) => same(r[co].value, r[co].goal)), amt = L.map((co) => `${L.length > 1 ? `${nameOf2(co)} ` : ''}${n(r[co].need(at0 ? r[co].now : r[co].goal), 0)}조 원`).join(', '); return `${a}${!goalAll() ? '' : at0 ? ` 지금 주가는 해마다 ${amt}을 벌 때의 가격입니다.` : ` 증권사 목표주가 평균이 되려면 해마다 ${amt}을 벌어야 합니다.`}`; },
  cxminesay: () => `주가를 적으면 그 주가가 되는 데 필요한 순이익을 보여 드립니다.${goalAll() ? ' 칸에는 증권사 목표주가의 평균이 먼저 들어 있습니다.' : ''}`,
  // 첫 번째 질문: 고른 금액이 무엇인지 막대 아래에 적는다
  cxn1: () => { const {o, r} = cur2(), y = YR(), k = nearKey(), c = k && wayOf(k); return `${o.g ? `증권사 전망보다 ${more1(o.g)} 버는 경우입니다.` : k === 'cons' ? '증권사가 전망한 영업이익의 평균에서 세금 등을 뺀 값입니다.' : k === 'crash' ? `D램 가격이 ${y.a}년에 분기마다 ${n(Math.abs(c.d1), 0)}% 내리는 경우입니다.` : k === 'bear' ? `D램 가격이 ${y.a}년 하반기부터 내리는 경우입니다.` : k === 'bull' ? `D램 가격이 ${y.a}년에도 계속 오르는 경우입니다.` : '세부 가정에서 정한 메모리 가격으로 구한 값입니다.'}${wideNav.matches ? ` ${COS.map(([co]) => `${nameOf2(co)}는 ${r[co].open.map((q) => `${q}년 ${n(r[co].ni[q], 0)}조`).join(', ')}`).join(', ')} 원입니다.` : ` ${r[S.co].open.map((q) => `${q}년 ${n(r[S.co].ni[q], 0)}조`).join(', ')} 원입니다.`}`; },
  // 두 번째 질문: 고른 금액의 뜻과, 메모리 가격이 어느 정도일 때의 이익인지
  cxn2: () => { const {o, r} = cur2(), y = YR(), L = seen2(), k = allKey(L), v = L.map((co) => Math.round(levelOf(co, o, r[co].late))), a = presets().a, over = o.px || o.g ? L.filter((co) => r[co].late > r[co].ni[y.z] + .5) : []; if (over.length) return `이 경우의 ${y.z}년 이익(${over.map((co) => `${nameOf2(co)} ${n(r[co].ni[y.z], 0)}조 원`).join(', ')})보다 많아, 호황이 끝난 뒤에 더 많이 번다고 보는 셈입니다. 막대를 낮추어 함께 보시기 바랍니다.`; return `${{calm: `${a.year}년에 실제로 번 금액입니다.`, now: '증권사 전망대로 번 뒤에 지금 주가가 되는 금액입니다.', roe: `${y.z}년 말의 순자산에 과거 평균 ROE를 곱한 금액입니다.`, goal: '증권사 전망대로 번 뒤에 목표주가 평균이 되는 금액입니다.'}[k] || '직접 정한 금액입니다.'} 메모리 가격이 ${Q(Q0)}의 ${v.every((x) => x === v[0]) ? v[0] : v.join('%와 ')}%일 때의 이익입니다.`; },
  // 세부 가정: 이름 아래에는 바꾸면 주가가 얼마나 달라지는지, 오른쪽에는 지금 쓰는 값을 적는다
  'cxv-cash': () => marked('cash' in S.set, cashK().find(([k]) => k === now().cash)[2]), 'cxv-rate': () => { const {r} = cur2(); return marked('ks' in S.set || 'kh' in S.set, `${rt(r.sec.rate)}, ${rt(r.hyn.rate)}`); }, 'cxv-pay': () => marked('pay' in S.set, `${n(cur2().r.sec.pay, 0)}%`), 'cxv-price': () => { const {o} = cur2(), w = wayNow(); return marked(o.px && !w, o.g ? '쓰지 않음' : w ? (w === 'cons' ? '증권사 전망대로' : NEAR.find(([k]) => k === w)[1]) : '직접 정함'); },
  'cxi-cash': () => 'cash' in S.set ? `처음 값은 ‘${cashK().find(([k]) => k === START().cash)[2]}’입니다` : `${YR().z}년 말에 모두 받는다고 보면 주가가 ${tilt1((co, o) => ({...o, cash: 100}), (o) => ({...o, cash: 0}))}`, 'cxi-rate': () => 'ks' in S.set || 'kh' in S.set ? `처음 값은 ${COS.map(([co]) => rt(origin(co).rate)).join(', ')}입니다` : `1%포인트 높이면 주가가 ${tilt1((co, o, x) => ({...o, [RK[co]]: x.rate + 1}))}`, 'cxi-pay': () => 'pay' in S.set ? `처음 값은 ${n(origin('sec').pay, 0)}%입니다` : `10%포인트 높이면 주가가 ${tilt1((co, o, x) => ({...o, pay: Math.min(100, x.pay + 10)}))}`, 'cxi-price': () => now().px && !wayNow() ? '처음 값은 ‘증권사 전망대로’입니다' : `‘급락’(분기마다 ${n(Math.abs(CRASH.d1), 0)}% 하락)이면 ${YR().n}년부터의 이익을 그대로 두어도 주가가 ${tilt1((co, o) => ({...o, g: 0, ...wayOf('crash'), px: true}), (o) => ({...o, ...base0(), g: 0, px: false}))}`,
  cxnand: () => (lastQ() >= '2026Q4' ? '낸드 가격' : '낸드와 2026년 4분기 가격'),
  cxladh: () => { const f = (co) => { const g = grid2(co), v = g.rows.flatMap((q) => g.cols.map((c) => g.at(c, q))); return `${man1(Math.min(...v))}~${man1(Math.max(...v))} 원`; }; return seen2().length > 1 ? `두 이익의 조합에 따라 ${A}는 ${f('sec')}, ${B}는 ${f('hyn')}으로 계산됩니다` : `두 이익의 조합에 따라 ${S.co === 'sec' ? A : B}는 ${f(S.co)}으로 계산됩니다`; },
  cxladcap: () => '단위: 만 원. 지금 주가보다 높으면 빨간색, 낮으면 파란색입니다. 칸을 누르면 위의 두 막대가 그 값으로 바뀝니다.',
  cxcashsay: () => { const {r} = cur2(), y = YR(); return `배당과 자사주로 돌려주고 남은 돈은 회사에 쌓입니다. 지금 가정으로는 ${y.z}년 말에 ${A} ${n(r.sec.end.cash, 0)}조 원, ${B} ${n(r.hyn.end.cash, 0)}조 원이 쌓여 있게 됩니다(지금 가진 현금을 포함하고 빚을 뺀 금액). 주주가 이 돈을 언제 받는다고 볼지 골라 주세요.`; },
  cxrateh: () => `처음 값 ${COS.map(([co]) => rt(VM.usual(one('valbase', (r) => r.id === co)))).join('와 ')}를 정한 방법`,
  how1: () => '최근 분기의 제품별 매출에 가격, 출하, 환율의 변화를 곱해 매출을 구하고 비용을 뺍니다. 처음 가격으로 구한 이익과의 차이만 증권사 전망에 더하거나 뺍니다. 같은 방법으로 2026년 3분기를 계산하면 실제 영업이익보다 삼성전자 반도체 부문은 약 0.5% 많고 SK하이닉스는 약 4% 적습니다.',
  how2: () => { const y = YR(), v = COS.map(([co, nm]) => { const z = origin(co); return {nm, z, all: core(co, {...START(), cash: 100}).need(z.now)}; }); return `증권사가 전망하지 않은 ${y.n}년부터는 해마다 같은 금액을 번다고 봅니다. 처음 값(${v.map((q) => `${q.nm} ${n(q.z.late, 0)}조 원`).join(', ')})은 계산한 주가가 지금 주가와 같아지도록 거꾸로 구한 금액이며, 증권사가 발표한 전망이 아닙니다. 회사에 쌓인 현금을 ${y.z}년 말에 주주가 모두 받는다고 보면 ${v.map((q) => `${q.nm} ${n(Math.max(0, q.all), 0)}조 원`).join(', ')}으로 줄어듭니다.`; },
  how3: () => `계산 화면의 ‘메모리 가격이 ${Q(Q0)}의 몇 %일 때의 이익’은 ${YR().z}년의 판매량과 비용이 그대로 이어지고 세금 22%를 낸다고 보고 구했습니다. 정한 순이익이 많은지 적은지 가늠하는 데만 쓰며, 이 값 때문에 계산한 주가가 바뀌지는 않습니다.`,
  how4: () => { const {r} = cur2(), y = YR(), k = VM.keep(D('rates')), z = COS.map(([co]) => origin(co)), left = z.map((x) => { const v = x.path.filter((q) => q.open); return sum(v.map((q) => q.fcf)) / sum(v.map((q) => q.ni)); }), more2 = COS.map(([, nm], i) => `${nm} ${n(z[i].late, 0)}조 원에서 ${n(z[i].late / left[i], 0)}조 원`); return `${r.sec.b.year}년 몫으로 아직 주지 않은 환원, ${y.span}의 환원, ${y.z}년 말에 쌓인 현금, ${y.n}년부터 해마다 버는 순이익을 각각 요구수익률만큼 줄여 지금 가치로 바꾼 다음 더합니다. 쌓인 현금에는 세후 연 ${n(k, 1)}%의 이자가 붙는다고 봅니다(국고채 10년 금리 기준). ${y.n}년부터는 이익이 늘지 않으므로 공장을 새로 짓지 않고, 순이익이 모두 주주의 몫이 된다고 보았습니다.${left.every((x) => x < .995) ? ` ${y.span}만큼 투자를 계속한다고 보면 지금 주가가 되는 데 필요한 순이익은 ${more2.join(', ')}으로 늘어납니다.` : ''}`; },
  how6: () => '물가와 시장이 커지면서 늘어나는 이익, 계산한 주가보다 싼 값에 자사주를 사서 없애는 효과, 업황이 나빠질 때 생산이나 투자를 줄이는 것은 넣지 않았습니다.',
});
// ---------- 그림과 칸 ----------
// 금액을 적는 칸: 숫자만 남기고 쉼표를 넣어 보여 주며, 글자를 적던 자리를 지킨다
const readNo = (i) => +i.value.split('.')[0].replace(/[^\d]/g, '').slice(0, 9), typeNo = (i, f) => { i.addEventListener('input', () => { const at = i.value.length - i.selectionEnd, p = readNo(i); i.value = p ? n(p, 0) : ''; const k = Math.max(0, i.value.length - at); i.setSelectionRange(k, k); f(p); }); i.addEventListener('focus', () => i.select()); };
// 호황 전의 이익: 순이익이 두 회사 모두 전망의 절반보다 적었던 가장 최근의 해
const calmNi = () => { const v = D('annual'), at = (co, y) => (v.find((q) => q.co === co && q.year === y) || {}).ni, ys = [...new Set(v.map((q) => q.year))].sort((a, z) => z - a), ok = ys.find((y) => COS.every(([co]) => num(at(co, y)) && at(co, y) < origin(co).avg / 2)) ?? last(ys); return {year: ok, sec: at('sec', ok), hyn: at('hyn', ok)}; };
// 과거 평균 ROE로 벌 때의 순이익: 전망이 끝나는 해 말의 자기자본에 평균 ROE를 곱하고, 쌓인 현금의 이자는 따로 세므로 뺀다. c는 그때까지의 이익을 정한 계산(core)이다
const roeNi = (co, c = origin(co)) => Math.max(0, (c.end.eq * one('roe_avg', (q) => q.co === co).mean - c.end.cash * VM.keep(D('rates'))) / 100);
// 두 질문의 답을 가로와 세로로 놓은 표. 세부 가정은 지금 쓰는 값을 그대로 쓴다. 칸의 주가는 2028년까지의 몫에 해마다 버는 이익의 몫을 더한 값이므로 열마다 한 번만 계산한다
let memo2 = {}; const grid2 = (co) => {
  const {o, r} = cur2(), P = presets(), d = {cash: o.cash, pay: o.pay, ks: o.ks, kh: o.kh}, key = JSON.stringify(d) + asof(), kN = nearKey(), kL = lateKey(co), x = r[co]; if (memo2.key !== key) memo2 = {key};
  const cols = (memo2[co] ??= P.near.map((q) => ({k: q.k, t: q.t, v: q.v[co], roe: q.roe[co], c: core(co, {...START(), ...q.o, ...d})}))).map((q) => ({...q, on: q.k === kN})), rows = P.late.map((q) => ({k: q.k, t: q.h || q.t, v: lateV(q)[co], on: q.k === kL}));
  if (!kN) cols.push({k: '', t: '직접', v: x.avg, roe: roeOn()[co], c: x, on: true}); if (!kL) rows.push({k: '', t: '직접 정함', v: x.late, on: true}); [cols, rows].forEach((L) => L.sort((a, z) => a.v - z.v));
  return {cols, rows, at: (c, q) => c.c.early + c.c.pile + (q.k === 'roe' ? c.roe : q.v) * c.c.unit1};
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
      q.K2 = opt(P.late, (x) => change(() => { const v = lateV(x); COS.forEach(([co]) => putLate(co, v[co])); })); q.a2 = ask1(2, `${y.n}년부터 해마다`, E('div', 'cqr', q.r2.map((x) => x.e)), q.K2, `${y.n}년부터 해마다 버는 순이익`); box.replaceChildren(q.a1.e, q.a2.e);
    }
    const q = box._q, L = seen2(), at = (x) => Math.min(1, Math.max(0, (x - g.lo) / (g.hi - g.lo))), off = offNow(), jo = (f) => L.map((co) => `${n(f(co), 0)}조`).join(', '), big = (f) => (wide ? L.map((co) => `${nameOf2(co)} ${n(f(co), 0)}조`).join(', ') : [sm(nameOf2(S.co)), `${n(f(S.co), 0)}조`]);
    q.r1.i.value = off; q.r1.i.setAttribute('aria-valuetext', `${L.map((co) => `${nameOf2(co)} ${n(r[co].avg, 0)}조 원`).join(', ')}, 증권사 전망${Math.abs(off) < .5 ? '대로' : `보다 ${more1(Math.round(off))}`}`); railSync(q.r1, at(0), at(off), q.K1.map((x) => at(x.g))); put2(q.a1.v, big((co) => r[co].avg), ' 원'); put2(q.a1.cap, T.cxn1()); const k1 = nearKey(); q.K1.forEach((x) => { x.e.setAttribute('aria-pressed', String(x.k === k1)); put2(x.s1, jo((co) => x.v[co])); });
    q.r2.forEach((w) => { const x = r[w.co], top = origin(w.co).top; w.e.classList.toggle('off', !wide && w.co !== S.co); if (Math.abs(+w.i.value - x.late) > 2.5) w.i.value = x.late; w.i.setAttribute('aria-valuetext', `한 해 ${n(x.late, 0)}조 원, 계산한 주가 ${about(x.value)}`); railSync(w, origin(w.co).late / top, x.late / top, q.K2.map((k) => lateV(k)[w.co] / top)); put2(w.v, `${n(x.late, 0)}조`); }); put2(q.a2.v, wide ? '' : [big((co) => r[co].late), ' 원']); put2(q.a2.cap, T.cxn2()); const k2 = allKey(L); q.K2.forEach((x) => { x.e.setAttribute('aria-pressed', String(x.k === k2)); put2(x.s1, jo((co) => lateV(x)[co])); });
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
  cxs(box) { const ks = box.dataset.k.split(',').filter((k) => !(['d4', 'n4'].includes(k) && lastQ() >= '2026Q4')); if ($$('.lv2', box).length !== ks.length) box.replaceChildren(...ks.map(lever)); const m = cur2(); $$('.lv2', box).forEach((e) => leverSync(e, m)); },
  // 세부 가정만 처음 값으로 되돌린다. 첫 화면의 두 질문은 그대로 둔다
  cxres(box) { const k = detK(), had = box.contains(document.activeElement), e = E('button', {type: 'button', class: 'to', disabled: k ? null : ''}, k ? '세부 가정을 모두 처음 값으로' : '모두 처음 값입니다'); e.addEventListener('click', resetDet); box.replaceChildren(e); if (had && k) e.focus({preventScroll: true}); },
  // 창 안에서 값을 바꾸는 동안에도 결과가 보이게 맨 위에 붙인다
  cxlive(box) { const {r} = cur2(); box.replaceChildren(E('p', '', '계산한', E('br'), '주가'), ...COS.map(([co, nm, c]) => E('p', '', dot(`var(--${c})`), nm, b(about(r[co].value)), num(r[co].now) ? E('small', 'nowp', `지금 ${man(r[co].now)} 원`) : ''))); },
  // 가로는 첫 번째 질문, 세로는 두 번째 질문이다. 지금 고른 줄과 칸을 진하게 표시하고, 칸을 누르면 두 질문의 답이 함께 바뀐다
  cxlad(box) {
    const L = seen2(), y = YR(), P = presets(), {r} = cur2(), had = box.contains(document.activeElement) ? document.activeElement.dataset.i : null, no = (k) => E('i', {class: 'cqn', 'aria-hidden': 'true'}, String(k)), man0 = (v) => n(v / 1e4, v >= 1e6 ? 0 : 1);
    box.replaceChildren(...L.flatMap((co) => { const m = grid2(co), now1 = r[co].now, pick1 = (c, q) => change(() => { if (c.k) { delete S.set.g; const w = wayOf(c.k), z = base0(); PXK.forEach((k) => delete S.set[k]); WAYK.forEach((k) => { if (w[k] !== z[k]) S.set[k] = w[k]; }); } if (q.k) { const v = lateV(P.late.find((x) => x.k === q.k)); COS.forEach(([c1]) => putLate(c1, v[c1])); } }); return E('div', '', L.length > 1 ? E('h3', '', coName(co)) : '', E('table', {class: `cmx${m.cols.length > 4 ? ' five' : ''}`}, E('thead', '', E('tr', '', E('td', ''), E('th', {colspan: m.cols.length, scope: 'colgroup'}, no(1), `${y.span} 평균`)), E('tr', '', E('th', {scope: 'col', class: 'cmc'}, no(2), `${y.n}년부터`), m.cols.map((c) => E('th', {scope: 'col', class: c.on ? 'on' : null}, c.t.length > 3 ? [c.t.slice(0, 2), E('wbr'), c.t.slice(2)] : c.t, sm(`${n(c.v, 0)}조`))))), E('tbody', '', m.rows.map((q) => E('tr', '', E('th', {scope: 'row', class: q.on ? 'on' : null}, q.t, sm(q.k === 'roe' ? `${range2(Math.min(...m.cols.map((c) => c.roe)), Math.max(...m.cols.map((c) => c.roe)), '조')}` : `${n(q.v, 0)}조`)), m.cols.map((c) => { const v = m.at(c, q), d = Math.round((v / now1 - 1) * 100), e = E('button', {type: 'button', class: d > 0 ? 'up' : d < 0 ? 'dn' : null, 'data-i': `${co}${c.k}-${q.k}`, 'aria-pressed': String(c.on && q.on), 'aria-label': `${y.span} ${c.t}, ${y.n}년부터 ${q.t}: ${about(v)}`}, man0(v)); e.addEventListener('click', () => pick1(c, q)); return E('td', c.on || q.on ? 'on' : '', e); })))))); })); if (had !== null) { const e = $(`[data-i="${had}"]`, box) || $('[aria-pressed=true]', box); if (e) e.focus({preventScroll: true}); }
  },
  // 메모리 가격을 바꾼 결과: 증권사 전망에서 얼마나 달라졌는지, 그 뒤의 이익을 어떻게 보느냐에 따라 주가가 얼마나 다른지
  cxpxr(box) {
    const {o, r} = cur2(), y = YR(), a = calmNi(), cell = (co, q) => { const v = Math.round(r[co].op[q]), z = Math.round(r[co].cons[q]); return [`${n(v, 0)}조 원`, sm(v === z ? '전망대로' : `전망 ${n(z, 0)}에서 ${s(v - z, 0)}`)]; }, at = (f) => COS.map(([co]) => { const v = Math.max(0, f(co)); return {v, p: fairAt(co, o, v).value}; }), row = (t, L, c) => ({c, k: [t, ...L.map((x) => [about(x.p), sm(`해마다 ${n(x.v, 0)}조 원`)])]});
    const K = o.px || o.g ? [row(`${y.n}년부터 ${a.year}년만큼 벌 때의 주가`, at((co) => a[co])), row(`${y.n}년부터 지금 정한 만큼 벌 때의 주가`, at((co) => r[co].late), 'sum'), row(`${y.n}년부터 ${y.z}년만큼 벌 때의 주가`, at((co) => r[co].ni[y.z]))] : [];
    box.replaceChildren(table([['계산한 결과'], [A, 'r'], [B, 'r']], [...r.sec.open.map((q) => [`${q}년 영업이익`, ...COS.map(([co]) => cell(co, q))]), ...K], {cls: 'vt', w: [40, 30, 30]}), K.length ? E('p', 'note', `${y.n}년 이후의 이익을 어떻게 보느냐에 따라 주가가 크게 달라집니다. 셋 가운데 어느 것이 맞을지는 알 수 없습니다. ${y.n}년부터의 금액은 계산 화면의 두 번째 막대에서 바꿀 수 있습니다.`) : '');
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
    const u = 'https://www.hanaroetf.com/_upload/public/fund-content/6kM5fPMP8JvZmr2u/yn9mRF4BlqVT9EHk.pdf', K = ['증권사 세 곳의 평균', '실제로 번 이익', '국고채 금리와 위험 프리미엄'];
    box.replaceChildren(table([['방법'], [A, 'r'], [B, 'r']], [...K.map((t, k) => [t, ...COS.map(([co]) => `${n(RATE3[co][k], 2)}%`)]), {c: 'sum', k: ['세 값의 평균', ...COS.map(([co]) => `${n(sum(RATE3[co]) / 3, 2)}%`)]}], {cls: 'vt', w: [44, 26, 30]}), E('p', 'note', '2026년 12월 31일에 이 평균을 반올림해 정했고, 해마다 1월 말에 확정 실적이 나온 뒤에만 다시 살펴봅니다. 첫 줄은 증권사가 목표주가를 계산할 때 쓴 값이고(', link('교보증권', u), ', ', link('키움증권', 'https://bbn.kiwoom.com/rfCR12522'), ', ', link('NH투자증권', 'https://www.news1.kr/finance/general-stock/6174803'), ', ', link('KB증권', 'https://marketin.edaily.co.kr/News/ReadE?newsId=03034006645617840'), '), 둘째 줄은 평균 ROE를 평균 PBR로 나눈 값입니다. 셋째 줄은 국고채 10년 금리에 주가의 흔들림만큼 위험 프리미엄을 더하고 성장률을 뺀 값입니다.'));
  },
  // 가격을 적으면 그 가격이 되는 데 필요한 순이익을 바로 보여 준다
  cxbuy(box) {
    const w = mine(), {r} = cur2(), y = YR(), had = COS.some(([co]) => w[co]), read = readNo, F1 = COS.map(([co, nm]) => { const i = E('input', {inputmode: 'numeric', autocomplete: 'off', 'aria-label': `${nm} 주가(원)`, value: n(w[co] || r[co].goal, 0)}), a = E('p', 'ans'), tell = () => { const p = read(i), x = r[co], v = x.need(p); put2(a, !p ? '가격을 적어 주세요.' : v < 0 ? `${y.z}년까지 받을 돈과 쌓인 현금의 가치인 ${won(hun(x.early + x.pile))}보다 낮아, 그 뒤의 이익이 없어도 되는 가격입니다.` : `${y.n}년부터 해마다 순이익 ${n(v, 0)}조 원을 벌어야 합니다. ${y.span} 평균의 ${n((v / x.avg) * 100, 0)}%입니다.`); }, q = {co, nm, i, a, tell, typed: !!w[co]}; typeNo(i, () => { q.typed = true; tell(); }); tell(); return q; });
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
const lowSay = () => { const L = pbTwo().lows; return `저점은 월말 주가가 가장 낮았던 과거 ${['', '한', '두', '세', '네', '다섯', '여섯', '일곱'][L.length] || L.length} 번(${L.map((m) => `${m.slice(0, 4)}년`).join(', ')})의 값입니다.`; };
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
  stockh: () => { const t = side((r) => r.t.now / r.t.mean); if (!pbTwo().ok) return `주가는 순자산의 ${two((r) => r.t.now)}로, 과거 평균${t > 0 ? '보다 높습니다' : t ? '보다 낮습니다' : '과 비교할 수 있습니다'}`; const f = side((r) => r.f.now / r.f.mean), w = (x, e) => (x > 0 ? ['높고', '높습니다'] : ['낮고', '낮습니다'])[e]; return f && t && f !== t ? (f < 0 ? '지금 주가가 싼지는 이익 전망이 맞는지에 달려 있습니다' : `이익이 전망대로면 PBR은 과거 평균보다 ${w(f, 0)}, 지금 순자산으로는 ${w(t, 1)}`) : f && t ? `PBR은 지금 순자산으로도, 1년 뒤 순자산으로도 과거 평균보다 ${w(t, 1)}` : `PBR은 1년 뒤 순자산으로 ${two((r) => r.f.now)}, 지금 순자산으로 ${two((r) => r.t.now)}입니다`; },
  stockcap: () => { const y = '과거 평균(2013~2025년)은 ', {sec: p1, hyn: p2} = pbTwo(), mix = pbTwo().ok && [p1, p2].every((r) => r.f.now < r.f.mean && r.t.now > r.t.mean); return pickPb() === 'fwd' ? (mix ? `이익이 전망대로 쌓인 1년 뒤 순자산으로는 과거 평균(${two((r) => r.f.mean)})보다 낮지만, 지금 순자산으로는 ${two((r) => r.t.now)}로 과거 평균(${two((r) => r.t.mean)})보다 높습니다. 값은 ${A}, ${B} 순서입니다. 그림은 월말 주가를 1년 뒤 순자산으로 나눈 값이고(선행 PBR), 점선은 증권사 전망을 넣어 계산한 구간입니다.` : `월말 주가를 1년 뒤 순자산으로 나눈 값입니다(선행 PBR). ${y}${two((r) => r.f.mean)}이고, 점선은 증권사 전망을 넣어 계산한 구간입니다.`) : `월말 주가를 그때의 순자산으로 나눈 값입니다(후행 PBR). ${y}${two((r) => r.t.mean)}입니다.${COS.every(([co]) => pbTwo()[co].grow >= 1.25) ? ` 순자산이 1년 만에 ${two((r) => r.grow, 1)}로 늘어, 지난 분기의 순자산으로 나눈 이 값은 높게 나오기 쉽습니다.` : ''}`; },
  // 밸류 표의 제목: 두 가지 PBR을 과거에 주가가 가장 낮았던 달과 견준다. 두 회사가 다르면 더 낮은 쪽의 회사를 적는다
  valh: () => {
    const P2 = pbTwo(), k = (g) => COS.map(([co]) => { const r = P2[co][g]; return r.now < r.low[0] * .97 ? 0 : r.now <= r.low[1] ? 1 : r.now <= r.low[1] * 1.15 ? 2 : 3; });
    const s1 = (g) => { const [p, q] = k(g); return p === q ? [p, ''] : [Math.min(p, q), `${p < q ? A : B}만 `]; }, L = '과거 저점', W = [['보다 낮', '습니다'], ['과 비슷', '합니다'], ['에 가깝', '습니다'], ['보다 높', '습니다']], full = ([x, who], e) => `${who}${L}${W[x][0]}${e || W[x][1]}`;
    if (!P2.ok) return `후행 PBR은 ${full(s1('t'))}`;
    const f = s1('f'), z = s1('t'); if (f[0] === z[0] && f[1] === z[1]) return `두 가지 PBR 모두 ${full(f)}`;
    return `선행 PBR은 ${full(f, `${f[0] === 1 ? '하' : ''}${(f[0] === 3) !== (z[0] === 3) ? '지만' : '고'}`)}, 후행 PBR은 ${z[1]}${['더 낮습니다', '비슷합니다', '가깝습니다', '아직 높습니다'][z[0]]}`;
  },
  // 가격 전망이 이익에 주는 뜻. 제목에는 가격의 방향과 그 분기의 이익을, 그림 아래에는 그다음 분기의 가격 전망과 이익 전망이 서로 맞는지를 적는다
  fcnow: () => {
    const F = fcView(); if (!F) return '다음 분기 계약가 전망입니다';
    const {z, p} = F, a = fcWay(z.d, p.d), c = fcWay(z.n, p.n), odd = (z.d.v < 0 && z.g >= .5) || (z.d.v > 0 && z.g <= -.5), e = num(z.g) ? (odd ? 2 : 1) : 3, w = a === c ? `D램과 낸드가 모두 ${a[e]}` : `D램은 ${a[0]} 낸드는 ${c[e]}`, qn = F.q.slice(0, 4) === window.PAGE.stamp.year(asof()) ? `${F.q[5]}분기` : Q(F.q);
    if (!num(z.g)) return `${qn} 계약가는 ${w.replace('D램은', 'D램이')} 전망입니다`;
    return `${w}, ${qn} 이익은 ${p.q[5]}분기보다 ${Math.abs(z.g) < .5 ? '거의 늘지 않을' : z.g > 0 ? `${n(z.g, 0)}%${num(p.g) && z.g < p.g ? '만' : ''} 늘어날` : `${n(-z.g, 0)}% 줄어들`} 전망입니다`;
  },
  fccap: () => '전 분기보다 달라진 비율(%)이며, 빗금은 전망입니다. 이익은 두 회사 영업이익의 합계입니다. 자료: 트렌드포스, 에프앤가이드',
  fcsay: () => {
    const F = fcView(), x = F && F.x; if (!x || !num(x.g) || !num(F.z.g)) return '';
    const q = `${F.nx[5]}분기`, dn = x.n && (x.n.t === '하락' || x.n.v < 0), less = x.d && F.z.d.v > 0 && (/축소/.test(x.d.t || '') || (x.d.v > 0 && x.d.v < F.z.d.v)), fall = x.d && x.d.v < 0 && x.d.hi <= 0, more = x.d && x.d.v > 0 && x.d.v >= F.z.d.v, w = fall ? (dn ? 'D램과 낸드가 모두 내린다는' : 'D램이 내린다는') : less ? `D램이 더 적게 ${dn ? '오르고 낸드는 내린다는' : '오른다는'}` : dn && !more ? '낸드가 내린다는' : '';
    if (!w) return '';
    return x.g >= .5 && x.g > F.z.g ? `${q}에는 ${w} 전망인데도, 증권사는 이익이 ${n(x.g, 0)}% 늘어난다고 봅니다. 판매량이 크게 늘지 않으면 ${q} 이익 전망은 낮아질 수 있습니다.` : `${q}에는 ${w} 전망이며, 증권사도 이익이 ${x.g >= .5 ? `${n(x.g, 0)}%만 늘어난다고` : x.g > -.5 ? '거의 늘지 않는다고' : `${n(-x.g, 0)}% 줄어든다고`} 봅니다.`;
  },
  // 수출이 이익 전망에 무엇을 뜻하는지: 이천·청주의 수출로 계산한 SK하이닉스의 분기 매출을 컨센서스와 견준다
  exportlead: () => {
    const e = one('cust_est', (r) => r.co === 'hyn'); if (!e || !num(e.est) || !num(e.cons)) return '';
    const go1 = E('button', {type: 'button', class: 'un'}, '계산한 방법 보기'), w = Math.abs(e.diff) < e.err; go1.addEventListener('click', () => show('earn-now'));
    return [`이천·청주의 메모리 수출로 계산한 ${B}의 ${e.quarter[5]}분기 매출은 ${n(e.est)}조 원입니다. ${w ? `컨센서스 ${n(e.cons)}조 원과 비슷해서, 수출로 보면 ${e.quarter[5]}분기 매출 전망은 크게 어긋나지 않습니다.` : `컨센서스 ${n(e.cons)}조 원보다 ${n(Math.abs(e.diff), 0)}% ${e.diff > 0 ? '많아, 실제 매출이 전망보다 많을' : '적어, 실제 매출이 전망에 못 미칠'} 가능성을 보여 줍니다.`} `, go1];
  },
  export: () => { const r = one('cust_now'), k = 1 + r.yoy / 100; return r.yoy < 0 ? `${+r.month.slice(5)}월 메모리 수출은 1년 전보다 ${n(-r.yoy, 0)}% 줄었습니다` : k < 1.5 ? `${+r.month.slice(5)}월 메모리 수출은 1년 전보다 ${n(r.yoy, 0)}% 늘었습니다` : `${+r.month.slice(5)}월 메모리 수출은 1년\u00a0전의 ${n(k)}배입니다`; },
  pvcap: () => { const z = last(D('exp_pv')); return `전 분기 대비 수출 증가율(%)을 가격과 물량의 몫으로 나누었습니다.${z.part ? ` 빗금은 분기의 첫 ${z.months === 1 ? '한' : '두'} 달입니다.` : ''} 자료: 한국은행`; },
  // 가격의 몫이 플러스에서 마이너스로 바뀐 분기마다, 몇 분기 뒤에 수출이 처음 줄었는지 센다. 2018년부터 모두 두 분기 안이었을 때만 적는다
  pvsay: () => {
    const v = D('exp_pv').filter((r) => !r.part), t = v.flatMap((r, i) => (i && r.quarter >= '2018Q1' && r.price < 0 && v[i - 1].price > 0 ? [v.slice(i + 1).findIndex((x) => x.total < 0) + 1] : [])), z = one('exp_pv_now'), ok = t.length > 2 && t.every((k) => k === 1 || k === 2);
    return ok ? `2018년 이후 가격이 수출을 끌어내리기 시작한 ${TIMES2[t.length] || t.length} 번은 모두 한두 분기 뒤 수출이 줄었습니다. ${z.price > 0 ? `${z.quarter[5]}분기에는 가격이 아직 수출을 끌어올리고 있${pvNext(z.quarter)}` : `${z.quarter[5]}분기에는 가격이 수출을 끌어내리고 있습니다.`}` : '물량의 몫이 커질수록 매출이 늘어도 이익률은 더 높아지기 어렵습니다.';
  },
  pvh: () => {
    const r = one('exp_pv_now'), q = `${r.quarter[5]}분기`, t = r.price + r.volume, sh = (x) => x.price / (x.price + x.volume), k = sh(r), m = D('exp_pv').filter((x) => x.quarter < r.quarter).slice(-3).filter((x) => x.price > 0 && x.volume > 0).sort((x, y) => sh(y) - sh(x))[0];
    if (t > 0 && r.price > 0 && r.volume > 0 && m && sh(m) - k > .15) return `수출 증가에서 가격의 몫은 ${m.quarter[5]}분기\u00a0${n(sh(m) * 100, 0)}%에서 ${q}\u00a0${n(k * 100, 0)}%로 줄었습니다`;
    return t <= 0 ? `${q} 수출은 전 분기보다 줄었습니다` : k > .6 ? `${q} 수출은 주로 가격이 올라서 늘었습니다` : k < .4 ? `${q} 수출은 주로 물량이 늘어서 증가했습니다` : `${q} 수출은 가격과 물량이 절반씩 끌어올렸습니다`;
  },
plannote: () => { const p = planG(), c = [...D('capexplan')].filter((x) => x.y2025 && x.y2026).sort(by('asof')).pop(), r = one('bigcapex', (x) => x.id === 'spcx'); return `${p ? `스페이스X를 뺀 5곳의 증가율은 2026년 ${n(p.a, 0)}%, 2027년 ${n(p.b, 0)}%입니다. ` : ''}${r && /엔비디아 칩 구매액/.test(r.ynote || '') ? '스페이스X의 2027년은 보도된 엔비디아 칩 구매액만 넣어, 실제 투자는 더 클 수 있습니다. ' : ''}${c ? `자료: ${c.source}` : ''}`; },
  capexh: () => { const c = last(D('capex_sum')), p = planG(); return !p ? `빅테크 ${c.count}곳의 투자는 1년 전${capexUp(c)}` : p.b <= -1 ? `빅테크 투자는 2027년에 ${n(-p.b, 0)}% 줄어들 전망입니다` : p.b < p.a - 3 ? `빅테크 투자는 2027년에도 늘지만, 증가율은 ${n(p.a, 0)}%에서 ${n(Math.max(0, p.b), 0)}%로 낮아질 전망입니다` : p.b > p.a + 3 ? `빅테크 투자의 증가율은 2027년에 ${n(p.a, 0)}%에서 ${n(p.b, 0)}%로 높아질 전망입니다` : `빅테크 투자는 2027년에도 ${n(p.b, 0)}% 늘어날 전망입니다`; },
  capexcap: () => { const c = last(D('capex_sum')); return `회사들이 발표한 분기 설비투자(억 달러)이며, ${c.quarter[5]}분기 합계는 1년 전${capexUp(c)}.`; },
  capexsay: () => { const p = planG(); return p ? `${p.b <= -1 ? '투자가 줄면 서버용 메모리의 수요도 줄어듭니다.' : p.b < p.a - 3 ? '투자가 줄지는 않아 서버용 메모리의 수요는 이어지지만, 수요가 늘어나는 속도는 느려집니다.' : '투자가 계속 늘면 서버용 메모리의 수요도 이어집니다.'} 증가율은 스페이스X를 뺀 5곳의 전망입니다. 자료: ${p.src}` : ''; },
  ocfh: () => { const f = one('fund_now'); return f.ratio > 100 ? '빅테크는 번 현금보다 더 많은 돈을 투자하고 있습니다' : `빅테크는 번 현금의 ${n(f.ratio, 0)}%를 투자하고 있습니다`; },
  ocfcap: () => { const f = one('fund_now'); return `${f.period}에 영업으로 번 현금과 비교한 설비투자(%)입니다. ${f.n}곳을 합하면 1년 전에는 ${n(f.prev, 0)}%였습니다.`; },
  // 번 돈보다 많이 투자하는 쪽이 메모리 회사가 아니라 고객이라는 점을 함께 적는다
  ocfmem: () => { const v = COS.map(([co, nm]) => { const r = one('returns', (x) => x.id === co), c = r && last(r.cx || []); return c ? {nm, t: c[0], v: c[1]} : null; }), f = one('fund_now'); return !f || !v.every(Boolean) || v[0].t !== v[1].t || f.ratio <= 100 || v.some((x) => x.v >= 60) ? '' : `메모리 회사는 번 현금의 ${v.map((x) => `${n(x.v, 0)}%(${x.nm})`).join('와 ')}만 투자했습니다. 그래서 고객인 빅테크가 투자를 이어 갈 수 있는지가 더 중요합니다.`; },
  rpoh: () => { const v = rpoRows(), z = last(v), k = rpoSlow(), g = z.v / v[v.length - 5].v; return `클라우드 4곳이 받아 둔 주문은 1년 전의 ${times(g).replace('약 ', '')}이지만, ${k > 1 ? `늘어나는 폭은 ${['', '', '두', '세', '네', '다섯'][k] || k} 분기째 줄었습니다` : k ? '늘어나는 폭은 줄었습니다' : '아직 매출이 되지 않은 금액입니다'}`; },
  rpocap: () => `${RPOC.join(', ')}이 계약했지만 아직 매출로 잡지 않은 금액입니다. 막대 위의 숫자는 그 분기에 늘어난 금액(억 달러)입니다.`,
  rposay: () => '한국은행은 이 주문의 약 38%가 오픈AI와 앤트로픽 등 AI 개발사와 맺은 거래라고 추정했습니다. AI 개발사의 매출이 늘어야 주문이 이어집니다.',
  invh: () => { const r = one('inventory_now'); return r.gap > 0 ? '재고가 출하보다 빠르게 늘고 있습니다' : '출하가 재고보다 빠르게 늘고 있습니다'; },
  invcap: () => '전자부품·컴퓨터 업종의 1년 전 대비 증가율(%, 3개월 평균)입니다. 색을 칠한 부분은 재고가 더 빠르게 늘어난 기간입니다. 자료: 국가데이터처',
  hbmh: () => { const r = one('hbm_chg'); return r.ratio1 < 97 ? `같은 웨이퍼로 만들면 HBM 매출은 ${r.year}년에도 범용 D램보다 적습니다` : `${r.year}년에는 같은 웨이퍼로 HBM이 범용 D램만큼 벌 전망입니다`; },
  hbmcap: () => { const r = one('hbmecon'); return ['웨이퍼 한 장에서 나오는 매출을 범용 D램을 100으로 놓고 비교했습니다. 가격은 유진투자증권이 추정한 삼성전자 제품 기준입니다(', link(`서울경제, ${md(r.asof)}`, r.url), ').']; },
  share: () => { const v = D('share_now'), g = new Map(); [['dram', 'D램'], ['nand', '낸드'], ['hbm', 'HBM']].forEach(([p, t]) => { const r = v.filter((x) => x.product === p).sort((x, y) => y.value - x.value), m = r[0].value === r[1].value ? `${MK[r[0].maker]}와 ${MK[r[1].maker]}` : MK[r[0].maker]; g.set(m, [...(g.get(m) || []), t]); }); return `${[...g].map(([m, t]) => `${josa(t.join('과 ').replace('낸드과', '낸드와'), '은', '는')} ${josa(m, '이', '가')}`).join(', ')} 1위입니다`; },
  wafercap: () => `칩 하나가 매출 점유율 1%이고, 작은 숫자는 1년 전과의 차이입니다(${Q(one('share_now', (r) => r.product === pick.prod).quarter)}). 자료: 카운터포인트리서치`,
  shareline: () => { const t = {dram: 'D램', nand: '낸드', hbm: 'HBM'}[pick.prod], v = D('share_now').filter((r) => r.product === pick.prod && num(r.chg)), u = v.reduce((a, r) => (r.chg > a.chg ? r : a), v[0]), d = v.reduce((a, r) => (r.chg < a.chg ? r : a), v[0]); return u.chg > 0 ? `${t}에서는 1년 동안 ${MK[u.maker]}의 몫이 가장 많이 늘었습니다` : d.chg < 0 ? `${t}에서는 1년 동안 ${MK[d.maker]}의 몫이 가장 많이 줄었습니다` : `${t} 점유율은 1년 전과 비슷합니다`; },
  caph: () => {
    const v = D('capadd_view'), r = v[Math.min(pick.capi, v.length - 1)], top = (x) => josa(x.items[0].name, '이', '가'), [a, c] = v;
    if (wideNav.matches && v.length === 2 && a.year === c.year) return `${a.year}년 ${a.items[0].name === c.items[0].name ? `${josa(a.product, '과', '와')} ${c.product} 생산능력은 모두 ${top(a)}` : `${a.product} 생산능력은 ${top(a)}, ${josa(c.product, '은', '는')} ${top(c)}`} 가장 많이 늘릴 전망입니다`;
    return `${r.year}년 ${r.product} 생산능력은 ${top(r)} 가장 많이 늘릴 전망입니다`;
  },
});
// 트렌드포스의 분기 계약가(cforecast)와 두 회사 영업이익이 전 분기보다 몇 % 달라지는지. q는 D램과 낸드의 값이 모두 나온 마지막 분기이고, 그 앞의 네 분기와 그다음 분기(nx)를 함께 놓는다
// 그다음 분기는 방향만 나온 때가 많다. 용도별 전망(usefc)의 말이나 숫자를 쓰고, 낸드는 pxfact에 적은 트렌드포스의 말을 쓴다
const fcCell = (lo, hi) => (num(lo) && num(hi) ? {lo, hi, v: (lo + hi) / 2} : null), fcMid = (x) => (x < 0 ? `\u2212${n(-x, x % 1 ? 1 : 0)}` : n(x, x % 1 ? 1 : 0)), fcTxt = (c) => (c.lo === c.hi ? fcMid(+c.v.toFixed(0)) : `${fcMid(c.lo)}~${fcMid(c.hi)}`);
const fcView = () => {
  const q = D('cforecast').filter((r) => r.basis === '범용 D램' && num(r.dram_lo) && num(r.nand_lo)).map((r) => r.quarter).sort().pop(); if (!q) return null;
  const at = (k) => one('cforecast', (r) => r.quarter === k) || {}, real = COS.map(([co]) => opAll(co)), fut = COS.map(([co]) => new Map(futOp(co))), op = (k) => { const v = real.map((m, i) => m.get(k) ?? fut[i].get(k)); return v.every(num) ? v[0] + v[1] : null; }, done = lastDone(), nx = M.step(q, 1);
  const row = (k, d, c) => { const a = op(M.step(k, -1)), b1 = op(k); return {q: k, d, n: c, op: b1, g: num(a) && a > 0 && num(b1) ? (b1 / a - 1) * 100 : null, soft: k > done}; }, rows = [4, 3, 2, 1, 0].map((i) => M.step(q, -i)).map((k) => row(k, fcCell(at(k).dram_lo, at(k).dram_hi), fcCell(at(k).nand_lo, at(k).nand_hi)));
  const say1 = (...k) => { const r = k.map((i) => one('usefc', (x) => x.item === i && x.quarter === nx)).find(Boolean); return r ? fcCell(r.lo, r.hi) || {t: r.t} : null; }, m = D('pxfact').map((r) => /(\d{4})년 (\d)분기부터 .*모든 낸드의 계약가가 내린다/.exec(r.text)).find(Boolean), x = row(nx, say1('dram', 'srv', 'pc'), say1('nand') || (m && `${m[1]}Q${m[2]}` <= nx ? {t: '하락'} : null));
  return {q, nx, rows: x.d || x.n ? [...rows, x] : rows, z: last(rows), p: rows[3], x: x.d || x.n ? x : null};
};
// 그 분기의 가격이 앞 분기와 견주어 어떤지: [이어 쓰는 말, 까닭으로 쓰는 말, 뒤집는 말, 전망 앞에 쓰는 말]
const FCW = {less: ['덜 오르고', '덜 올라', '덜 오르지만', '덜 오를'], more: ['더 오르고', '더 올라', '더 오르지만', '더 오를'], start: ['오르고', '올라', '오르지만', '오를'], flat: ['제자리이고', '제자리여서', '제자리이지만', '제자리일'], down: ['내리고', '내려', '내리지만', '내릴'], worse: ['더 내리고', '더 내려', '더 내리지만', '더 내릴'], mild: ['덜 내리고', '덜 내려', '덜 내리지만', '덜 내릴']};
const fcWay = (c, c0) => { const d = (x) => (!x ? 0 : x.lo >= 0 && x.hi > 0 ? 1 : x.hi <= 0 && x.lo < 0 ? -1 : 0), a = d(c), z = d(c0); return FCW[a > 0 ? (z <= 0 ? 'start' : c.v < c0.v ? 'less' : 'more') : a < 0 ? (z >= 0 ? 'down' : c.v < c0.v ? 'worse' : 'mild') : 'flat']; };
const fcTip = (r) => { const t = (c) => (!c ? '–' : num(c.v) ? (c.lo < 0 ? `${fcTxt(c)}%` : `+${fcTxt(c)}%`) : c.t); return [['D램 계약가', t(r.d)], ['낸드 계약가', t(r.n)], [`영업이익${r.soft ? ' 전망' : ''}`, num(r.op) ? `${n(r.op)}조 원(${s(r.g, 0)}%)` : '–']]; };
// 빅테크 다섯 곳(스페이스X 제외)의 2026년과 2027년 투자 증가율 전망, 분기 투자가 1년 전보다 얼마나 늘었는지
const planG = () => { const p = last([...D('capexplan')].filter((r) => num(r.y2025) && num(r.y2026) && num(r.y2027)).sort(by('asof'))); return p ? {a: (p.y2026 / p.y2025 - 1) * 100, b: (p.y2027 / p.y2026 - 1) * 100, src: p.source} : null; };
const capexUp = (c) => { const k = 1 + c.yoy / 100; return Math.abs(k - Math.round(k)) < .06 && k > 1.5 ? `의 ${['', '', '두', '세', '네', '다섯'][Math.round(k)] || n(k, 0)}\u00a0배로 늘었습니다` : `보다 ${grewOf(c.yoy)}`; };
// 다음 분기 계약가 전망이 이번 분기보다 약하면, 수출에서 가격의 몫이 어떻게 달라질지 잇는 말
const pvNext = (q) => {
  const F = fcView(), at = (x) => F && F.rows.find((r) => r.q === x), c = at(q), z = at(M.step(q, 1)), ok = (r) => r && r.d && r.n && num(r.d.v) && num(r.n.v), t = `${M.step(q, 1)[5]}분기`; if (!ok(c) || !ok(z) || z.d.v + z.n.v > c.d.v + c.n.v - 3) return '습니다.';
  return z.d.v < 0 && z.n.v < 0 ? `지만, ${t}에는 계약가가 모두 내린다는 전망이어서 가격이 수출을 끌어내리기 시작할 수 있습니다.` : `지만, ${t} 계약가가 전망대로 ${z.n.v < 0 ? `D램은 ${fcTxt(z.d)}%만 오르고 낸드는 내리면` : z.d.v < 0 ? `D램은 내리고 낸드는 ${fcTxt(z.n)}%만 오르면` : `D램은 ${fcTxt(z.d)}%, 낸드는 ${fcTxt(z.n)}%만 오르면`} 가격의 몫은 더 작아집니다.`;
};
// 새 공장이 가장 많이 정상 생산에 들어가는 해와 그 수. 올해부터 다섯 해를 본다
const fabTop = () => { const y0 = nextY() - 1, c = new Map(); D('fab_view').filter((r) => r.kind === 'wafer' && r.done).forEach((r) => { const y = +r.done.slice(0, 4); if (y >= y0 && y < y0 + 5) c.set(y, (c.get(y) || 0) + 1); }); return [...c].sort((p, q) => q[1] - p[1] || p[0] - q[0])[0] || null; };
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
    const y0 = window.PAGE.stamp.year(asof()), since = (d) => `${d.slice(0, 4) === y0 ? '' : `${d.slice(0, 4)}년 `}${+d.slice(5, 7)}월${d.length === 7 ? '' : ` ${+d.slice(8, 10)}일`}부터`, g = pick.sig, cnt = (q) => `${q} 신호${q === '저점' && !lowOpen() ? '는 D램이 내린 뒤에 셉니다' : ` ${sigsOf(q).length}개 중 ${sigsOf(q).filter(lit).length}개`}`;
    const v = sigsOf(g), on = v.filter(lit), Z = g === '고점' && lowSig(), cur = v.find((r) => keyOf(r) === pick.chip) || (Z && Z.live && Z.left.length && sigOf(g, Z.left[0])) || [...on].sort((x, y) => (String(x.since) < String(y.since) ? 1 : -1))[0] || v[0];
    ['cycle', 'sigcap'].forEach(say); const sg = chooser(box, 'chips', '신호의 종류', ['고점', '저점'].map((q) => [q, cnt(q)]), 'sig'), side = E('div', {class: 'cd', 'aria-live': 'polite'}), chipsE = v.map((r) => { const q = SIG[keyOf(r)], e = E('button', {type: 'button', class: `chip${lit(r) ? ' on' : ''}${r.wait ? ' hold' : ''}`, 'aria-label': `${r.name}, ${r.wait ? '확인 중' : r.on ? '켜짐' : '꺼짐'}`}, nameSig(keyOf(r)), E('br'), wordOf(r)); e.addEventListener('click', () => { pick.chip = keyOf(r); show(r); }); return [r, e]; }), more = E('p', 'cr cm', '신호를 누르면 켜지는 기준과 과거 기록이 나옵니다.');
    const show = (r) => { const k = keyOf(r); chipsE.forEach(([y, e]) => e.setAttribute('aria-pressed', String(y === r))); side.replaceChildren(E('p', 'cn', b(r.name.replace(SIG[k].n, nameSig(k))), E('span', `lamp${lit(r) ? ' on' : ''}`, r.wait ? '확인 중' : r.on ? `켜짐${r.since ? `, ${since(r.since)}` : ''}` : '꺼짐')), E('p', 'cvv', sigVal(r)), k === 'spot' && spotNote() ? E('p', 'cr', spotNote()) : '', Z && Z.live && Z.left.includes(k) && onSay(k) ? E('p', 'cr', onSay(k)) : '', E('p', 'cr', `${r.wait ? `마지막 판단은 ${r.on ? '켜짐' : '꺼짐'}이었습니다. ` : r.met && !r.on ? '숫자는 기준에 맞지만, D램 가격이 아직 내리지 않아 켜지 않습니다. ' : ''}켜지는 기준: ${ruleOf(r)}`), E('p', 'cr', `과거 기록: ${pastSay(r)}`), more); side.classList.toggle('open', !!pick.chip); gloss(); };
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
    const sg = E('div', {class: 'seg', role: 'group', 'aria-label': '제품'}); seg(sg, P3, 'prod', () => { again(box, 'wafermap')(); ['sharelead', 'shareline', 'sharecap', 'wafercap', 'sharewhy'].forEach(say); draw('sharelines'); });
    const NX = 11, NY = 12, cells = []; for (let x = 0; x < NX; x++) for (let y = 0; y < NY; y++) cells.push([x, y, ((x - 5) * 1.1) ** 2 + (y - 5.5) ** 2]); const use = cells.sort((p, q) => p[2] - q[2]).slice(0, 100).sort((p, q) => p[0] - q[0] || p[1] - q[1]), cw = 15.4, ch = 14, S = 200, g = G('svg', {viewBox: `0 0 ${S} ${S}`, role: 'img', 'aria-label': L.map(([t, x]) => `${t} ${x}%`).join(', ')}); let i = 0;
    g.append(G('path', {d: `M${S / 2 - 6} ${S - 4.2}a96 96 0 1 1 12 0l-6 -5z`, class: 'wb'})); L.forEach(([t, k, c]) => { for (let j = 0; j < k && i < 100; j++, i++) { const [x, y] = use[i]; g.append(G('rect', {x: S / 2 + (x - 5) * cw - cw / 2 + .9, y: S / 2 + (y - 5.5) * ch - ch / 2 + .9, width: cw - 1.8, height: ch - 1.8, rx: 1.6, class: c})); } });
    box.replaceChildren(sg, E('div', 'wfr', g, E('ul', '', L.map(([t, x, c, d, l]) => E('li', '', E('i', {class: c, 'aria-hidden': 'true'}), E('span', '', t, l ? sm(l) : ''), b(`${x}%`), num(d) ? sm(d === 0 ? '같음' : P(d, 0, '%p')) : sm(''))))));
  },
  // 공장 그림 하나가 새 공장 한 곳이다. 수율이 안정되는 해에 놓는다
  fabmap(box) {
    const v = D('fab_view').filter((r) => r.kind === 'wafer'), top = (fabTop() || [])[0], y1 = nextY(), y0 = Math.min(y1, ...v.filter((r) => r.done).map((r) => +r.done.slice(0, 4))), ys = [...Array.from({length: 5}, (_, i) => y0 + i), 0], of = (y) => v.filter((r) => (y ? r.done && +r.done.slice(0, 4) === y : !r.done || +r.done.slice(0, 4) > ys[4])).sort((p, q) => ['sec', 'hyn', 'mu'].indexOf(q.co) - ['sec', 'hyn', 'mu'].indexOf(p.co)), cl = (c) => ({sec: 'f1', hyn: 'f2', mu: 'f3'})[c] || 'f4';
    const wide = box.clientWidth >= 480, w0 = Math.max(250, box.clientWidth), W = w0 / 6, sc = Math.min(wide ? 1.75 : 1.35, (W - 10) / 36), per = 2, rows1 = Math.ceil(Math.max(...ys.map((y) => of(y).length)) / per), rh = 24 * sc, h = rows1 * rh + 62, f = frame(box, h, ys.map((y) => `${y ? `${y}년` : '이후나 미정'} ${of(y).length}곳`).join(', '));
    ys.forEach((y, i) => { const a = of(y), cx = W * (i + .5), hot = y && y === top; if (hot) f.g.append(G('rect', {x: W * i + 3, y: 2, width: W - 6, height: h - 4, rx: 12, class: 'fh0'})); a.forEach((r, j) => { const e = G('g', {transform: `translate(${(cx + ((j % per) - (Math.min(per, a.length) - 1) / 2) * 18.4 * sc - 8.1 * sc).toFixed(1)} ${(h - 58 - (Math.floor(j / per) + .75) * rh).toFixed(1)}) scale(${sc.toFixed(3)})`, class: cl(r.co)}, G('path', {d: fabIcon})); hover(e, () => [r.name, [[FAB[r.co] || r.co, r.product], ['정상 생산', r.quarter ? Q(r.quarter) : '미정']]]); f.g.append(e); });
      f.g.append(text(cx, h - 32, `${a.length}곳`, 'middle', 'k'), text(cx, h - 13, y ? `${y}년` : '이후·미정', 'middle', hot ? 'k on' : '')); });
    box.append(E('div', 'leg', [[A, 'f1'], [B, 'f2'], ['마이크론', 'f3'], ['그 외', 'f4']].map(([t, c]) => E('span', '', E('i', c), t))));
  },

  // 직전 분기 실적, 증권사 전망, 자체 계산을 한 줄씩 놓는다
  nextq(box) {
    const none = !D('cons_view').some((r) => r.quarter); box.closest('.s').hidden = none; if (none) return;
    const L = COS.map(([co]) => { const r = one('cons_view', (x) => x.co === co && x.quarter), p = M.step((r || one('cons_view', (x) => x.quarter)).period, -1), e = one('earnings', (x) => x.quarter === p); return {co, r, p, v: e[`${co}_op`]}; }), F = L.every((x) => x.r) ? nextFq(L[0].r.period) : [], mx = Math.max(...L.flatMap((x) => [x.v, ...(x.r ? [x.r.op, x.r.est || 0, x.r.real || 0] : [])]), ...F.flatMap((x) => x.v));
    box.replaceChildren(E('div', box.clientWidth >= 640 ? 'g2' : 'stackv', L.map(({co, r, p, v}, ci) => !r ? hbars(co, `${+M.step(p, 1)[5]}분기 컨센서스는 아직 보도되지 않았습니다`, [{name: `${p[5]}분기 실적`, w: (v / mx) * 100, val: n(v)}], {bl: '108px', br: '52px'}) : hbars(co, early(co) ? `발표 전 전망 ${n(r.op)}조 원` : r.n ? `증권사 전망 ${n(r.lo, 0)}~${n(r.hi, 0)}조 원` : '', [{name: `${p[5]}분기 실적`, w: (v / mx) * 100, val: n(v)}, early(co) ? {name: `${r.period[5]}분기 ${early(co).nm}`, w: (r.real / mx) * 100, val: n(r.real), k: 'hit0'} : {name: `${r.period[5]}분기 전망`, w: (r.op / mx) * 100, val: n(r.op), k: 'fc hit0'}, ...F.map((x) => ({name: `${x.q.slice(0, 4) === r.period.slice(0, 4) ? '' : `${x.q.slice(2, 4)}년 `}${x.q[5]}분기 전망`, w: (x.v[ci] / mx) * 100, val: n(x.v[ci]), k: 'fc'})), ...(num(r.est) && !F.length ? [{name: '이 사이트의 계산', w: (r.est / mx) * 100, val: n(r.est), k: 'fc'}] : [])], {bl: '108px', br: '52px'}))));
  },
  pxval(box) {
    const y = String(fwdY()), v = D('valuation'), at = (co) => v.find((r) => r.co === co && r.period === y), ev = pbTwo().ok ? COS.map(([co]) => (1 - pbTwo()[co].even(pbTwo()[co].f.mean)) * 100) : [], avg = Object.fromEntries(D('valbase').map((r) => [r.id, r.per_avg])), P2 = pbTwo(), cell = (g) => COS.map(([co]) => { const r = P2[co][g]; return [n(r.now, 2), sm(`과거 평균 ${n(r.mean, 2)}`), sm(`저점 ${rg2(r.low)}`)]; }), lab = (t, u, w) => [un(t, u), sm(w)];
    box.replaceChildren(table([['', ''], [coName('sec'), 'r'], [coName('hyn'), 'r']], [[un('현재 주가', '원'), ...COS.map(([, nm]) => { const r = one('stock_now', (x) => x.name === nm); return [n(r.price, 0), sm(P(r.chg))]; })], ...(P2.ok ? [[lab('선행 PBR', '배', '1년 뒤 순자산'), ...cell('f')]] : []), [lab('후행 PBR', '배', '지금 순자산'), ...cell('t')], ...(COS.every(([co]) => at(co)) ? [[lab('PER', '배', `${y}년 이익`), ...COS.map(([co]) => [n(at(co).per), sm(`과거 평균 약 ${n(avg[co], 0)}`)])], [lab('ROE', '%', `${y}년`), ...COS.map(([co]) => [n(at(co).roe, 0), sm(`과거 평균 ${n(one('roe_avg', (r) => r.co === co).mean, 0)}`)])]] : [])], {cls: 'vt', w: box.clientWidth < 330 ? [29.5, 37, 33.5] : [31, 35, 34]}), P2.ok ? E('p', 'note', `앞으로 1년의 이익이 ${ev.every((x) => x >= 1 && x < 99.5) ? `전망보다 ${A}는 ${n(ev[0], 0)}%, ${B}는 ${n(ev[1], 0)}% 적으면 선행 PBR은 과거 평균과 같아집니다` : `전망의 절반이면 선행 PBR은 ${two((r) => r.cut(.5))}로 높아집니다`}. 후행 PBR은 이미 번 돈만 쓰므로 전망이 틀려도 달라지지 않습니다.`) : '');
  },
  // 그해 몫의 환원: 회사마다 막대 하나를 자사주, 배당, 남은 금액으로 나눈다
  mix(box) {
    const v = mixRows(), mx = Math.max(...v.map((x) => x.r.done + x.left)), rg = (a, z) => jo2(a, z).replace(/조.*/, '');
    const part = (t, x, w, k) => (w > 0 ? E('span', {class: k, style: `flex-grow:${w}`}, sm(t), b(x), E('u', '')) : '');
    box.replaceChildren(...v.map(({co, r, buy, div, left}) => E('div', {class: 'mz', style: `--c:${co === 'sec' ? C.a : C.b}`}, E('div', 'afh', E('h3', '', coName(co)), E('span', '', `계획 ${plan2(r)}, 시가총액의 ${capPct(r)}`)), E('div', {class: 'mzr', style: `width:${((r.done + left) / mx) * 100}%`}, part('자사주', rg(buy, buy), buy, 'mz1'), part('배당', rg(div, div), div, 'mz2'), part('남은 금액', rg(r.left_lo, r.left_hi), left, 'mz3')))),
      E('div', 'mzn', v.map(({co, r}) => E('p', 'note', b(nameOf2(co)), ` ${String(r.next).split(/(?<=다\.)\s/)[0]}`))));
  },
  // 이익이 전망보다 적을 때의 선행 PBR
  pbrcut(box) {
    const P2 = pbTwo(); box.parentElement.hidden = !P2.ok; if (!P2.ok) return;
    box.replaceChildren(table([['앞으로 1년의 이익', ''], [coName('sec'), 'r'], [coName('hyn'), 'r']], [[1, '전망대로'], [.75, '전망의 75%'], [.5, '전망의 절반'], [0, '이익 없음']].map(([x, t]) => [t, ...COS.map(([co]) => `${n(P2[co].cut(x), 2)}배`)]), {cls: 'vt', w: [32, 34, 34]}));
  },
  // 과거의 PBR을 지금의 순자산과 1년 뒤의 순자산에 적용한 금액
  pbrpx(box) {
    const P2 = pbTwo(), g = P2.ok && pick.bpx !== 'ttm' ? 'f' : 't', w = (r, x) => `${s((x / r.now - 1) * 100, 0)}`;
    box.replaceChildren(P2.ok ? chooser(box, 'pbrpx', '순자산의 기준', [['fwd', '1년 뒤 순자산'], ['ttm', '지금 순자산']], 'bpx') : '', table([['', ''], [coName('sec'), 'r'], [coName('hyn'), 'r']], [['저점', ...COS.map(([co]) => { const r = P2[co][g]; return [`${man(cheon(r.low[0] * r.book))}~${man(cheon(r.low[1] * r.book))}\u00a0원`, sm(`${rg2(r.low)}배`), sm(`지금보다 ${w(r, r.low[0])}~${w(r, r.low[1])}%`)]; })], ...[['평균', 'mean'], ['최고', 'max']].map(([t, k]) => [t, ...COS.map(([co]) => { const r = P2[co][g]; return [`${n(cheon(r[k] * r.book), 0)}원`, sm(`${n(r[k], 2)}배${k === 'max' ? `(${ym(r.maxm)})` : ''}`), sm(`지금보다 ${w(r, r[k])}%`)]; })])], {cls: 'vt m64', w: [18, 41, 41]}), P2.ok ? '' : E('p', 'note', lowSay()));
  },
  // 자사주를 사고 없앤 기록. 환원 제도(payrule) 표에 id가 bb로 시작하는 줄로 적는다
  bblog(box) { box.replaceChildren(facts(D('payrule').filter((r) => /^bb/.test(r.id)).sort(by('order')), true, box.clientWidth >= 700)); },
  // 분기를 가로로 놓고 D램 가격, 낸드 가격, 이익의 변화율을 같은 눈금의 막대로 위아래에 놓는다. 제목에서 말한 분기는 세 줄을 잇는 바탕색으로 표시한다
  fcnow(box) {
    const F = fcView(); box.closest('.s').hidden = !F; if (!F) return;
    const R = F.rows, L = [['D램 계약가(HBM 제외)', 'd'], ['낸드 계약가', 'n'], ['두 회사 영업이익', 'o']].map(([t, k]) => [t, R.map((r) => (k === 'o' ? (num(r.g) ? {lo: r.g, hi: r.g, v: r.g} : null) : r[k]))]), up = (v) => Math.max(0, ...v.map((c) => (c && num(c.v) ? c.v : 0))), dn = (v) => Math.max(0, ...v.map((c) => (c && num(c.v) ? -c.v : 0))), wide = box.clientWidth >= 640, top = 46, tall = (wide ? 210 : 138) / Math.max(1, sum(L.map(([, v]) => up(v) + dn(v)))), hs = L.map(([, v]) => [Math.max(up(v) * tall, 20), dn(v) * tall]), f = frame(box, top + sum(hs.map(([a, c]) => a + c + 54)) - 6, R.map((r) => `${Q(r.q)} ${fcTip(r).map((x) => x.join(' ')).join(', ')}`).join('. ')), W = f.w / R.length, bw = Math.min(64, W * .58), cx = (i) => W * (i + .5), hat = {};
    const hot = R.findIndex((r) => r.q === F.q); f.g.append(G('rect', {x: W * hot + 2, y: 0, width: W - 4, height: f.h, rx: 12, class: 'fcb'}));
    R.forEach((r, i) => { f.g.append(text(cx(i), 36, `${r.q[5]}분기`, 'middle', i === hot ? 'k' : '')); if (!i || r.q[5] === '1') f.g.append(text(cx(i), 17, `${r.q.slice(W < 54 ? 2 : 0, 4)}년`, 'middle', i === hot ? 'k' : '')); });
    let y = top; L.forEach(([t, v], j) => {
      const z = y + 42 + hs[j][0]; f.g.append(text(0, y + 15, t, 'start', 'k fct'), G('line', {class: 'zl', x1: 0, x2: f.w, y1: z, y2: z}));
      v.forEach((c, i) => {
        if (!c) { f.g.append(text(cx(i), z - 7, '–', 'middle')); return; }
        if (!num(c.v)) { const w = String(c.t).split(' '), m = tw(c.t) > W - 4 && w.length > 1 ? [w.slice(0, -1).join(' '), last(w)] : [c.t]; m.forEach((s1, k) => f.g.append(text(cx(i), z - 7 - (m.length - 1 - k) * 16, s1, 'middle'))); return; }
        const h = Math.max(1.5, Math.abs(c.v) * tall), col = c.v < 0 ? 'var(--d3)' : C.g[1], soft = R[i].soft; if (c.v) f.g.append(G('rect', {x: cx(i) - bw / 2, y: c.v < 0 ? z : z - h, width: bw, height: h, rx: h > 6 ? 2 : 0, style: `fill:${soft ? (hat[col] ||= window.PAGE.hatch(f.g, col)) : col}${soft ? `;stroke:${col};stroke-width:1` : ''}`}));
        f.g.append(text(cx(i), (c.v > 0 ? z - h : z) - 6, fcTxt(c), 'middle', `${c.v < 0 ? 'dnt' : 'k'}${W < 48 ? ' thin' : ''}`));
      });
      y = z + hs[j][1] + 12;
    });
    hover(f.g, (e) => { const r = R[Math.floor((e.clientX - f.g.getBoundingClientRect().left) / W)]; return r ? [Q(r.q), fcTip(r)] : null; });
  },
  sharelines(box) { box.dataset.k = pick.prod; V.share3(box); },
  capadd(box) {
    const v = D('capadd_view'), col = {sec: C.a, hyn: C.b}, i = Math.max(0, Math.min(pick.capi, v.length - 1)), r = v[i], sg = E('div', {class: 'seg', role: 'group', 'aria-label': '연도와 제품'}); pick.capi = i; seg(sg, v.map((x, j) => [j, `${x.year}년 ${x.product}`]), 'capi', () => { again(box, 'capadd')(); say('caph'); });
    const one1 = (q, mx) => bars(q.items.map((x) => ({name: x.name, w: (x.v / mx) * 100, c: col[x.k] || C.c3, val: `+${n(x.v)}`})), {bl: '92px', br: '48px'}), by1 = (q) => `${q.source}(${md(q.asof)} 보도)`;
    // 넓은 화면에서는 제품을 고르지 않아도 되게 나란히 놓고, 막대의 길이를 서로 견줄 수 있게 눈금을 하나로 맞춘다
    if (wideNav.matches && v.length > 1) { const mx = Math.max(...v.map((q) => q.items[0].v)); box.replaceChildren(E('div', 'g2', v.map((q) => E('div', '', E('h3', '', `${q.year}년 ${q.product}`), one1(q, mx)))), E('p', 'note', `자료: ${v.map((q) => `${josa(q.product, '은', '는')} ${by1(q)}`).join(', ')}`)); return; }
    box.replaceChildren(sg, one1(r, r.items[0].v), E('p', 'note', `자료: ${by1(r)}`));
  },
  // 의견이 갈리는 질문
  ask(box) {
    const r = one('debates', (x) => x.id === box.dataset.q); if (!r) { box.hidden = true; return; } box.hidden = false;
    askCard(box, asking(r.topic), '', [['유리한 근거', r.bull, 'up'], ['불리한 근거', r.bear, 'dn']], r.next);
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
// 이 사이트의 계산이 그 분기의 실제 영업이익과 몇 % 달랐는지. 발표 전에 적어 둔 예측(track)이 있으면 그것을 쓰고, 2026년 3분기는 2분기 실적에서 같은 방법으로 다시 계산한 값이다(실제보다 삼성전자 반도체 부문은 0.5% 많고 SK하이닉스는 4% 적음)
const EST0 = {'2026Q3': [[`${A} 반도체`, .5], [B, 4]]}, estBack = (q) => { const v = COS.map(([co, nm]) => { const r = D('track').find((x) => x.period === q && x.co === co && /영업이익/.test(x.item) && num(x.actual)); return r && [nm, +Math.abs(((r.last_est || r.est) / r.actual - 1) * 100).toFixed(1)]; }); return v.every(Boolean) ? {q, v} : EST0[q] ? {q, v: EST0[q], re: 1} : null; };
const toBtn = (t, id) => { const e = E('button', {type: 'button', class: 'to'}, t); e.addEventListener('click', () => show(id)); return e; };
// 질문 카드: 양쪽 근거를 두 줄씩 먼저 보여 주고, 누르면 끝까지 펼친다
const asking = (t) => String(t).replace(/이끄는지, 물량이 이끄는지$/, '이끌까요, 물량이 이끌까요').replace(/되었는지$/, '되었을까요').replace(/있는지$/, '있을까요').replace(/되는지$/, '될까요').replace(/어지는지$/, '어질까요').replace(/주는지$/, '줄까요').replace(/내리는지$/, '내릴까요').replace(/넘는지$/, '넘을까요').replace(/는지$/, '는가요').replace(/질지$/, '질까요') + '?';
const first = (x) => { const t = String(x), m = /^.{18,}?[다요]\.(?=\s)/.exec(t); return m ? [m[0], t.slice(m[0].length).trim()] : [t, '']; };
const askCard = (box, q, now, L, next) => {
  const open = box.dataset.all === '1', bt = E('button', {type: 'button', class: 'aq', 'aria-expanded': String(open)}, E('span', '', b(q), now ? sm(now) : ''), E('i', {class: 'chev', 'aria-hidden': 'true'})), body = E('div', 'two', L.map(([t, x, c]) => { const [p, r] = first(x); return E('div', '', E('h3', c, t), E('p', '', p, r ? E('span', 'rest', ` ${r}`) : '')); })), nx = next ? E('p', 'nx', b('다음에 확인할 자료'), ' ', next) : '';
  const flip = () => { const on = box.dataset.all !== '1'; box.dataset.all = on ? '1' : ''; box.classList.toggle('open', on); bt.setAttribute('aria-expanded', String(on)); gloss(); }; bt.addEventListener('click', flip); body.addEventListener('click', (e) => { if (!e.target.closest('a,.term') && !String(getSelection())) flip(); }); box.classList.toggle('open', open); box.replaceChildren(bt, body, nx);
};

// 삼성전자의 이익은 회사 전체의 금액이다. 반도체가 얼마인지 최근 분기로 알려 준다
// ---------- 두 종목의 주가와 목표주가, 배당 ----------
// 목표주가의 집계일이 회사마다 다르면 더 오래된 날을 적는다
const tgAt = () => COS.map(([co]) => targets(co).at).sort()[0], divOf = (co) => one('return_view', (r) => r.co === co), nameOf2 = (co) => (co === 'sec' ? A : B);
// 집행한 금액(done)에서 소각하려고 산 자사주(buy)를 뺀 나머지가 배당이다. 남은 금액은 범위의 가운데로 막대를 그린다
const mixRows = () => COS.map(([co]) => { const r = divOf(co), buy = Math.min(r.buy || 0, r.done); return {co, r, year: r.year, buy, div: r.done - buy, left: (r.left_lo + r.left_hi) / 2}; });
// 발행주식 수의 변화(sh): 첫 줄은 처음의 발행주식 수이고, 그 뒤의 줄은 음수가 소각, 양수가 새로 발행한 주식이다
const jo2 = (a, z) => `${a === z ? n(a, a % 1 ? 1 : 0) : `${n(a, 0)}~${n(z, 0)}`}조\u00a0원`, plan2 = (r) => (r.lo === r.hi ? '약 ' : '') + jo2(r.lo, r.hi), capPct = (r) => (n(r.total_lo, 0) === n(r.total_hi, 0) ? `약 ${n(r.total_lo, 0)}%` : `${n(r.total_lo, 0)}~${n(r.total_hi, 0)}%`);
const mixWay = (x) => (x.buy > x.div ? '자사주' : '배당');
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
  opcap: () => { const c = ['sec', 'hyn'].map((co) => one('cons_view', (r) => r.co === co && r.period === '2028')), few = c.every((r) => r && r.n && r.n < 6 && r.hi > r.lo * 1.5), k = few ? [...new Set(c.map((r) => r.n))].sort((x, y) => x - y).join('~') : ''; return [`단위: 조 원. 빗금은 증권사 전망의 평균이고, 증가율은 두 회사 합계입니다.${few ? ` 2028년은 확인한 증권사 전망이 ${k}곳뿐이고, ${A} ${n(c[0].lo, 0)}조~${n(c[0].hi, 0)}조 원, ${B} ${n(c[1].lo, 0)}조~${n(c[1].hi, 0)}조 원으로 크게 다릅니다.` : ''} 자료: 에프앤가이드(${md(D('cons_view').filter((x) => !x.quarter).map((x) => x.asof).sort().pop())}) `, E('button', {type: 'button', class: 'lnk', 'data-open': 'earn-year'}, '매출과 순이익까지 표로 보기')]; },
  nextqcap: () => { const E1 = COS.filter(([co]) => early(co)), L = [['sec', /삼성전자.*실적/, A], ['hyn', /SK하이닉스.*실적/, B]].map(([co, x, t]) => { if (early(co)) return ''; const r = [...D('calendar')].filter((e) => x.test(e.event) && e.date >= asof().slice(0, 10)).sort(by('date'))[0]; return r ? `${t} ${md(r.date)}${r.certainty === '확정' ? '' : ' 무렵'}` : ''; }).filter(Boolean); return `단위: 조 원.${E1.length < 2 ? ' 증가율은 두 회사 합계입니다.' : ''}${L.length ? ` 발표일은 ${L.join(', ')}입니다.` : ''}`; },
  // 이 사이트가 계산한 값과, 증권사가 다음 해 하반기를 어떻게 보는지를 한 문장씩 적는다
  nextqnote: () => {
    const c = D('cons_view').filter((r) => r.quarter); if (c.length < 2 || !c.every((r) => num(r.est))) return ''; const back = estBack(M.step(c[0].period, -1));
    return `이 사이트가 메모리 가격과 출하로 계산한 ${c[0].period[5]}분기 영업이익은 ${COS.map(([co, nm]) => `${nm} ${n(c.find((r) => r.co === co).est)}조 원`).join(', ')}입니다.${COS.map(([co, nm]) => { const e = early(co), g = e && num(e.est) ? (e.est / e.op - 1) * 100 : null; return g === null ? '' : ` ${nm}의 계산값은 ${Math.abs(g) < 1 ? '실제와 거의 같았습니다' : `실제보다 ${n(Math.abs(g))}% ${g > 0 ? '많았습니다' : '적었습니다'}`}.`; }).join('')}${back ? ` ${back.q[5]}분기를 ${back.re ? '같은 방법으로 다시 계산하면' : '미리 계산한 값은'} 실제와 ${back.v.map(([nm, x]) => `${josa(nm, '은', '는')} 약 ${n(Math.abs(x), x % 1 ? 1 : 0)}%`).join(', ')} ${back.re ? '다릅니다' : '달랐습니다'}.` : ''}${D('track').some((r) => num(r.actual)) ? '' : ' 발표 전에 적어 둔 예측을 실제와 견주는 것은 이번이 처음입니다.'}`;
  },
  tgth: () => { if (!COS.every(([co]) => goalOk(co))) return '증권사 목표주가입니다'; const [a, c] = COS.map(([co]) => won(targets(co).avg)); return wideNav.matches ? `증권사 목표주가의 평균은 ${A} ${a}, ${B} ${c}입니다` : `${nameOf2(pick.house)}의 목표주가 평균은 ${pick.house === 'sec' ? a : c}입니다`; },
  tgtcap: () => { const k = COS.map(([co]) => targets(co)), use = wideNav.matches ? k : [k[pick.house === 'sec' ? 0 : 1]]; if (!k.every((x) => x.n && num(x.avg))) return ''; const one1 = use.length === 1, lag = tgtLag(one1 ? [pick.house === 'sec' ? 'sec' : 'hyn'] : ['sec', 'hyn']); return `${lag}${!lag && one1 && use[0].m && Math.abs(use[0].m / use[0].avg - 1) > .02 ? `${monOut()} ${use[0].mn}곳의 평균은 ${won(hun(use[0].m))}으로 더 ${use[0].m < use[0].avg ? '낮습니다' : '높습니다'}. ` : ''}점 하나가 증권사 한 곳의 목표주가입니다(최근 100일, ${use.map((t) => `${t.n}곳`).join('과 ')}).`; },
  tgtnote: () => ['평균은 에프앤가이드 집계(', link(md(tgAt()), targets('sec').url), ')여서 위 목록의 평균과 다릅니다. 목표주가는 증권사의 의견이며 이 사이트의 의견이 아닙니다.'],
  // ----- 밸류·환원 -----
  divh: () => { const r = lastBuy('sec'), L = COS.map(([co]) => co).filter((co) => !gone(co)), v = L.map((co) => divOf(co).last_dy); return r ? `${A} 결산배당은 ${md(r.date)}까지 산 주식에 지급됩니다` : L.length === 1 ? `${nameOf2(L[0])} 주식을 지금 사면 받는 결산배당은 주가의 ${n(v[0])}%로 예상됩니다` : L.length ? `지금 사면 받는 결산배당은 주가의 ${n(Math.min(...v))}~${n(Math.max(...v))}%로 예상됩니다` : '두 회사 모두 결산배당을 받을 주식이 정해졌습니다'; },
  divcap: () => { const x = divOf('sec').exdate; return `증권사 전망의 평균이며 확정된 배당이 아닙니다.${lastBuy('sec') && x ? ` ${A}의 배당락일은 ${md(x)}입니다.` : ''}`; },
  divnote: () => (lastBuy('sec') ? `${A} 주식을 이미 가지고 있다면 ${md(lastBuy('sec').date)} 장이 끝날 때까지 팔지 않아야 결산배당을 받습니다.` : ''),
  valcap: () => `${md(one('stock_now').asof)} 종가 기준입니다. ${lowSay()}`,
  // 그해 몫의 환원을 자사주, 배당, 남은 금액으로 나눈다
  mixh: () => { const v = mixRows(), k = v.map(mixWay); return `${v[0].year}년 환원은 지금까지 ${k[0] === k[1] ? `두 회사 모두 ${k[0]}` : `${josa(A, '이', '가')} ${k[0]}, ${josa(B, '이', '가')} ${k[1]}`} 중심입니다`; },
  mixcap: () => `단위: 조\u00a0원. ${divOf('sec').year}년 몫의 환원 계획을 방식별로 나누었습니다. 임직원 보상에 쓰는 자사주는 뺐습니다.`,
  bbh: () => `${(shareRows(divOf('sec').sh) || {when: '최근에'}).when} 없앤 주식과 새로 발행한 주식`,
  bbsay: () => `${COS.map(([co, nm]) => { const x = shareRows(divOf(co).sh); if (!x) return ''; const did = [x.cut && `${manju(x.cut)}를 없`, x.add && `${manju(x.add)}를 새로 발행`].filter(Boolean); return `${josa(nm, '은', '는')} ${x.cut && x.add ? `${did[0]}애고 ${did[1]}해 ` : x.cut ? `${did[0]}애 ` : x.add ? `${did[0]}해 ` : ''}발행주식이 ${x.y}년 초${Math.abs(x.net / x.base) < 5e-4 ? '와 거의 같습니다' : `보다 ${n(Math.abs(x.net / x.base) * 100)}% ${x.net < 0 ? '줄었습니다' : '늘었습니다'}`}.`; }).join(' ')} 없앤 주식이 새로 발행한 주식보다 많아야 남은 주식의 몫이 커집니다.`,
  pbrcutsay: () => {
    const P2 = pbTwo(); if (!P2.ok) return ''; const m = COS.map(([co]) => P2[co].f.mean), k = [[1, '전망대로 벌어도'], [.75, '이익이 전망의 75%이면'], [.5, '이익이 전망의 절반이면'], [0, '이익이 없으면']].find(([x]) => COS.every(([co], i) => P2[co].cut(x) > m[i]));
    return `이익이 전망보다 적으면 선행 PBR은 높아집니다.${k ? ` ${k[1]} 두 회사 모두 과거 평균(${A} ${n(m[0], 2)}배, ${B} ${n(m[1], 2)}배)보다 높습니다.` : ` 과거 평균은 ${A} ${n(m[0], 2)}배, ${B} ${n(m[1], 2)}배입니다.`}`;
  },
  pbrpxsay: () => '과거의 PBR에 주당순자산을 곱한 금액입니다. 과거와 비교하는 계산이며, 예상 주가나 목표주가가 아닙니다.',
  payhead: () => { const [a, c] = ['sec', 'hyn'].map(pay0); return `${a.pct === 50 && c.pct === 50 ? '지금처럼 절반을 돌려주면' : '지금 정책이 이어지면'} ${a.years[0]}년 환원은 시가총액의 ${range2(a.part[0], c.part[0], '%')}입니다`; },
  paycap: () => '단위: 조\u00a0원. 배당과 자사주를 합한 금액이며 배당수익률이 아닙니다.',
  paynote: () => `${one('return_view').year}년은 회사 계획이고, 빗금은 투자하고 남은 현금(잉여현금흐름)의 ${T.ratio2()}를 돌려준다고 보고 계산한 값입니다.`,
  // ----- 업황 -----
  fabhead: () => { const t = fabTop(); return t ? `정상 생산에 들어가는 새 공장은 ${t[0]}년이 ${t[1]}곳으로 가장 많아, 공급 부담이 커질 수 있습니다` : '새 메모리 공장의 일정입니다'; },
  // 2027년은 트렌드포스가 본 세 회사의 생산능력, 새 공장이 가장 많은 해는 그해에 D램이 부족하다고 보는 기관의 수
  fablead: () => {
    const c = [...D('capacity')].sort(by('order')), ks = [...new Set(c.flatMap((r) => Object.keys(r).filter((k) => /^end\d{4}$/.test(k) && num(r[k]))))].sort().slice(-2), g = ks.length === 2 && c.every((r) => ks.every((k) => num(r[k]))) ? (sum(c.map((r) => r[ks[1]])) / sum(c.map((r) => r[ks[0]])) - 1) * 100 : null, t = fabTop(), p = t && ['2027', '2028'].includes(String(t[0])) ? poll(String(t[0]).slice(2)) : null;
    return [num(g) && g > 0 ? `${josa(c[0].source, '은', '는')} ${ks[1].slice(3)}년에 ${c.map((r) => r.maker).join(', ')}의 D램 생산능력이 ${ks[0].slice(3)}년보다 ${n(g, 0)}% 늘어난다고 봅니다.` : '', p && p.n > 2 ? (p.lack / p.n >= .5 ? `새 공장이 더해지는 ${t[0]}년에도 D램이 부족하다고 보는 기관이 ${p.n}곳 가운데 ${p.lack}곳입니다.` : `새 공장이 더해지는 ${t[0]}년에 D램이 부족하다고 보는 기관은 ${p.n}곳 가운데 ${p.lack}곳뿐입니다.`) : ''].filter(Boolean).join(' ');
  },
  fabcap: () => '그림 하나가 새 웨이퍼 공장 한 곳이며, 정상 생산을 시작하는 해에 놓았습니다. 정상 생산은 양산 시작에 9개월을 더한 때입니다.',
  fabline: () => { const k = pick.fab, main = ['sec', 'hyn', 'mu'], v = D('fab_view').filter((r) => r.quarter && r.done && (k === 'all' || (k === 'etc' ? !main.includes(r.co) : r.co === k))).sort(by('done')), z = v.find((r) => r.done >= asof().slice(0, 7)) || v[0], nm = k === 'all' ? '' : k === 'etc' ? '그 외 업체의 ' : `${FAB[k]}의 `; return z && z.done >= asof().slice(0, 7) ? `${nm}다음 새 공장은 ${Q(z.quarter)}에 정상 생산에 들어가는 ${z.name}입니다` : `${nm}새 공장의 일정입니다`; },
  newscap: () => { const k = starred(), c = k.filter((r) => r.stance !== '긍정' && r.stance !== '부정').length, w = voiced(3, 8).length, L = [c && `어느 쪽도 아닌 소식 ${c}건`, w && `리더 발언 ${w}건`].filter(Boolean); return `점 하나가 소식 하나입니다. 유리와 불리는 메모리 업황을 기준으로 이 사이트가 나누었습니다.${L.length ? ` ${L.length > 1 ? `${josa(L[0], '과', '와')} ${L[1]}` : L[0]}은 그림에서 뺐습니다.` : ''}`; },
  foot: () => '개인이 공개 자료를 모아 만든 참고 자료이며, 금융회사의 조사분석자료가 아닙니다. 특정 종목의 매수나 매도를 권하지 않습니다. 자료: 산업통상부, 관세청, 한국은행, 국가데이터처, 각 사 공시와 실적 발표, 언론 보도, 증권사 보고서.',
});
Object.assign(V, {
  // 휴대폰의 맨 위: 두 회사의 주가. 누르면 그 종목의 창이 열린다
  tick(box) { box.replaceChildren(...COS.map(([co, nm, c]) => { const r = one('stock_now', (x) => x.name === nm), e = E('button', {type: 'button', style: `--c:var(--${c})`, 'aria-haspopup': 'dialog'}, E('span', '', E('i', {'aria-hidden': 'true'}), nm, E('em', r.chg > 0 ? 'up' : r.chg < 0 ? 'dn' : '', `${s(r.chg)}%`)), b(won(r.price), E('i', {class: 'chev', 'aria-hidden': 'true'}))); e.addEventListener('click', () => show(`today-${co}`)); return e; }), E('p', '', T.pxat().replace('종가', '주가(종가)'))); },
  // 종목 하나의 주가, 목표주가, 이익 전망, PBR과 PER, 주주환원, 배당, 일정을 한 창에 모은다
  co1(box) {
    const co = box.dataset.k, nm = nameOf2(co), r = one('stock_now', (x) => x.name === nm), h = highOf(co), t = targets(co), d = divOf(co), y = fwdY(), pe = D('valuation').find((x) => x.co === co && x.period === String(y)), vb = one('valbase', (x) => x.id === co), pb = one('pbr_stat', (x) => x.co === co), mz = mixRows().find((x) => x.co === co), op = (p) => (one('cons', (x) => x.co === co && x.period === String(p)) || {}).op, buy = lastBuy(co), q = D('cons_view').find((x) => x.co === co && x.quarter);
    const e0 = early(co), ev = [...D('calendar')].filter((x) => x.date >= kstDay() && x.event.includes(nm) && !(e0 && /잠정실적/.test(x.event) && x.event.includes(`${e0.q[5]}분기`))).sort((x, z) => /실적|배당|이사회|주주총회/.test(z.event) - /실적|배당|이사회|주주총회/.test(x.event) || (x.date < z.date ? -1 : 1)).slice(0, 2), sayEv = (x) => { const e = x.event.replace(/^(삼성전자·SK하이닉스|삼성전자|SK하이닉스) /, ''); return `${md(x.date)}${x.certainty === '확정' ? '' : ' 무렵'} ${e}${q && /실적/.test(e) && e.includes(`${q.period[5]}분기`) ? (e0 ? `(${e0.nm} ${n(e0.op)}조 원)` : `(영업이익 전망 ${n(q.op)}조 원)`) : ''}`; }, k = [...starred(), ...voiced(3, 8)].filter((x) => aboutCo(x, `c:${co}`)).length;
    const li = (a, v, ...w) => E('div', '', E('dt', '', a), E('dd', '', b(v), w.filter(Boolean).map((x) => sm(x)))), bt = (x, c, f) => { const e = E('button', {type: 'button', class: `more ${c}`}, x); e.addEventListener('click', f); return e; }, low = (r.price / h[0] - 1) * 100;
    box.replaceChildren(E('p', 'hd1', b(won(r.price)), E('span', r.chg > 0 ? 'up' : r.chg < 0 ? 'dn' : '', `${s(r.chg)}%`), sm(`${md(r.asof)} 종가입니다. `, link(h[2] ? '종가로 가장 높았던 값' : '한국거래소 장중 최고가', h[2] ? '' : HIGH.url), `${h[2] ? '은' : '는'} ${md(h[1])}의 ${won(h[0])}이며, 지금 주가는 그${low < -.5 ? `보다 ${n(-low, 0)}% 낮습니다.` : '와 거의 같습니다.'}`)),
      E('dl', 'kv', li('증권사 목표주가', num(t.avg) ? `평균 ${won(t.avg)}` : '확인한 평균 없음', `${num(t.avg) ? `${md(t.at)} 집계입니다. ` : ''}${listSay(t)}`), li('영업이익 전망', `${y}년 ${n(op(y), 0)}조 원`, `증권사 전망의 평균입니다.${op(y - 1) ? ` ${y - 1}년은 ${n(op(y - 1), 0)}조 원` : ''}${op(y + 1) ? `, ${y + 1}년은 ${n(op(y + 1), 0)}조 원입니다.` : op(y - 1) ? '입니다.' : ''}`), li('PBR', `${n(pb.now, 2)}배`, `지금 순자산 기준이며 과거 평균은 ${n(pb.mean, 2)}배입니다.${pbTwo().ok ? ` 1년 뒤 순자산으로는 ${n(pbTwo()[co].f.now, 2)}배이고, 과거 평균은 ${n(pbTwo()[co].f.mean, 2)}배입니다.` : ''}`), pe ? li('PER', `${n(pe.per)}배`, `${y}년 예상 순이익 기준이며 과거 평균은 약 ${n(vb.per_avg, 0)}배입니다. 이익이 가장 많을 때 낮아지기 쉬워, 싸다는 근거로만 쓰기는 어렵습니다.`) : '', li('주주환원', `${d.year}년 계획 ${plan2(d)}`, `시가총액의 ${capPct(d)}입니다. 지금까지 ${[mz.buy && `자사주 ${jo2(mz.buy, mz.buy)}`, mz.div && `배당 ${jo2(mz.div, mz.div)}`].filter(Boolean).join(', ')}을 집행했거나 확정했습니다.`), li('예상 배당', `주당 ${won(d.dps)}(${n(d.dy)}%)`, `${d.year}년 합계의 전망입니다. 결산배당은 ${won(d.dps_last)}으로 예상되며, ${buy ? `${md(buy.date)}까지 산 주식에 지급됩니다.` : gone(co) ? '받을 사람이 이미 정해져 지금 사면 받지 못합니다.' : `기준일은 ${d.record}입니다.`}`), ev.length ? li('다음 일정', sayEv(ev[0]), ev[1] ? sayEv(ev[1]) : '') : ''),
      E('div', 'cx-end', bt(`관련 소식 ${k}건`, '', () => { pick.news = `c:${co}`; pick.nstar = 3; pick.ncut = 12; hop('news'); }), bt('주가 계산하기', 'go1', () => { S.co = co; hop('calc'); })));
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
    box.replaceChildren(slim ? chooser(box, 'brokers', '회사', [['sec', A], ['hyn', B]], 'house') : '', E('div', 'gap10', sg), t, short(box, $$('tbody>tr', t), 12, '곳'));
  },
  divs(box) {
    const g = COS.map(([co]) => ({co, r: divOf(co), buy: lastBuy(co)})), y = g[0].r.year;
    box.replaceChildren(table([['', ''], [coName('sec'), 'r'], [coName('hyn'), 'r']], [['지금 사면 받는 결산배당', ...g.map((x) => (gone(x.co) ? ['마감', sm(`주당 ${won(x.r.dps_last)}`)] : [`${n(x.r.last_dy)}%`, sm(`주당 ${won(x.r.dps_last)}`)]))], ['받을 수 있는 주식', ...g.map((x) => (x.buy ? [E('span', 'mid1', `${md(x.buy.date)}까지`), sm('산 주식')] : gone(x.co) ? [E('span', 'mid1', '정해졌습니다')] : [E('span', 'mid1', String(x.r.record).replace(/\(예상\)$/, '')), sm(`기준일${/예상/.test(x.r.record) ? '(예상)' : ''}`)]))], [[`${y}년 배당 합계`, sm('정해진 분기배당 포함')], ...g.map((x) => [`${n(x.r.dy)}%`, sm(`주당 ${won(x.r.dps)}`)])]], {cls: 'vt tdv', w: [30, 33, 37]}));
  },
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
const hbmh0 = T.hbmh, hbmcap0 = T.hbmcap;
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
  hbmcap: () => { const r = hbmrev(); if (!r) return hbmcap0(); const [a, c] = r.src; return `칩 한 장이 HBM 매출 ${chipJo(r)}조 원입니다. 시장 크기(${a.source})에 점유율 전망(${c.source})을 곱해 계산했습니다.`; },
  hbmparth: () => { const p = hbmpart(); if (!p) return '이익에서 HBM이 차지하는 비중입니다'; const m = 100 - Math.max(p.sec, p.hyn), k = Math.floor(m / 10) * 10; return !num(p.hyn) ? `${A} 이익의 ${k}% 이상은 HBM이 아닌 곳에서 나옵니다` : k >= 60 ? `두 회사 이익의 ${k}% 이상은 HBM이 아닌 곳에서 나옵니다` : `두 회사 이익에서 HBM은 ${range2(Math.min(p.sec, p.hyn), Math.max(p.sec, p.hyn), '%')}를 차지합니다`; },
  hbmpartcap: () => { const p = hbmpart(); return p ? `${p.year}년 영업이익에서 차지하는 비중(%), 증권사 추정` : ''; },
  hbmpartsay: () => {
    const p = hbmpart(); return p && Math.max(p.sec, p.hyn) < 30 ? E('p', '', '가격이 같은 폭으로 움직이면, HBM보다 범용 D램 쪽이 이익을 더 크게 바꿉니다.') : '';
  },
  hbmwho: () => { const [a, c] = buyers(), k = Math.floor((a.y2027 + c.y2027) / 10) * 10; return `HBM의 ${k}% 이상을 ${josa(a.name, '과', '와')} ${josa(c.name, '이', '가')} 삽니다`; },
  hbmwhocap: () => `전체 HBM 수요(용량)에서 차지하는 비중(%), ${one('hbmdemand').source}`,
  hbmwhosay: () => {
    const [a, c] = buyers(), x = buyup(), g = hbmpx(), up = c.y2027 > c.y2026 + 3;
    return why(x > 1.02 ? ['양과 가격', `${josa(one('hbmdemand').source, '은', '는')} 2027년에 클라우드 AI 가속기용 HBM 수요가 용량으로 ${n(SELL.grow.v, 0)}% 늘어난다고 봅니다. 그러면 비중이 낮아지는 ${a.name}도 약 ${n((x - 1) * 100, 0)}% 더 사게 됩니다.${g ? ` 트렌드포스는 HBM의 평균 가격이 ${n((g - 1) * 100, 0)}% 오른다고 봅니다.${(() => { const r = hbmrev(), v = (1 + SELL.grow.v / 100) * g; return r && Math.abs(v / r.x - 1) > .15 ? ` 기관이 다른 두 숫자를 곱한 어림값은 약 ${n(v)}배로, 위 그림에 쓴 ${r.src[0].source}의 전망(${times(r.x)})보다 ${v > r.x ? '큽니다' : '작습니다'}.` : ''; })()}` : ''}`] : null, sellok() ? ['파는 회사', `엔비디아에는 ${josa(B, '이', '가')}, 구글에는 ${josa(A, '이', '가')} 더 많이 파는 것으로 추정됩니다.${up ? ` 구글의 비중이 커지면 점유율은 ${A}에 유리합니다.` : ''}`] : null);
  },
});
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
    const d = one('debates', (x) => x.id === box.dataset.q), r = one('wafer'), c = one('capacity'), e = one('hbm_chg'); box.hidden = !d; box.classList.remove('aqon'); if (!d) return;
    const [f, z] = first(d.bear), more = e && e.fall < -5 && e.year === 2027 ? `같은 웨이퍼로 버는 돈은 범용 D램이 더 많아서, 범용 D램 가격이 ${n(-e.fall, 0)}% 내려야 HBM과 같아집니다. ` : '';
    askCard(box, asking(d.topic), '', [['막아 준다고 보는 근거', d.bull, 'up'], ['막지 못한다고 보는 근거', `${f} ${more}${z}`.trim(), 'dn']], d.next);
    if (!r || !num(r.rest) || !(r.total > 0) || r.rest >= r.total) return; const w = (t, v) => ({name: t, w: Math.max(0, v) / r.total * 100, c: C.g[1], val: `${s(v)}%`}), few = r.rest <= r.total * .4;
    box.classList.add('aqon'); $('.two', box).before(E('div', 'aqp', E('p', '', few ? '공급이 느는 속도는 늦추지만, 가격 하락을 막는다고 장담할 수는 없습니다.' : '공급을 줄이는 효과가 크지 않아, 가격 하락을 막기는 어렵습니다.'), E('p', 'aqn', `HBM에 웨이퍼를 더 쓰느라, 두 회사가 범용 D램에 쓰는 웨이퍼는 2027년 한 해 동안 ${r.rest >= 0 ? `${n(r.rest)}%${few ? '만' : ''} 늘어나는` : `${n(-r.rest)}% 줄어드는`} 것으로 계산됩니다.`), bars([w('D램 전체 웨이퍼', r.total), w('범용 D램 웨이퍼', r.rest)], {bl: '118px', br: '58px'}), c ? E('p', 'note', `자료: ${c.source}의 전망으로 계산`) : ''));
  },
  hbmnext(box) {
    const r = hbmwatch(), e = [...D('calendar')].filter((x) => /SK하이닉스.*확정실적/.test(x.event) && x.date >= kstDay()).sort(by('date'))[0]; box.hidden = !r; if (!r) return;
    box.replaceChildren(E('header', '', E('h2', '', `다음에 확인할 것은 ${r.item}입니다`)), E('div', 'd wsy', E('p', '', r.detail), e ? E('p', '', b('확인할 때'), `${md(e.date)}${e.certainty === '확정' ? '' : ' 무렵'}에 ${/삼성전자/.test(e.event) ? '두 회사의' : `${B}의`} 분기 확정실적이 나옵니다.`) : ''));
  },
  hbmbuy(box) { const [a, c] = buyers(); box.replaceChildren(...[['2026년', 'y2026'], ['2027년 전망', 'y2027']].map(([t, k]) => b100(t, [[a.name, a[k], 'bx4', `${a.name} ${n(a[k], 0)}`], [c.name, c[k], 'bx5', `${c.name} ${n(c[k], 0)}`], ['그 외', 100 - a[k] - c[k], 'bx3', `그 외 ${n(100 - a[k] - c[k], 0)}`]]))); },
});
// ---------- 점유율 ----------
// 한 분기에만 맞는 설명은 그 분기의 점유율이 화면에 있을 때만 쓴다
const SAID = [
  {p: 'dram', q: '2026Q3', ok: (z, y) => z.sec > y.sec && z.hyn < y.hyn, t: '범용 D램의 값이 같은 용량의 HBM보다 비싸졌습니다. 그래서 HBM 비중이 가장 큰 SK하이닉스의 몫이 줄고, 범용 D램이 많은 삼성전자의 몫이 늘었습니다.', src: [['서울경제, 12월 20일', 'https://www.sedaily.com/article/20128940']]},
  {p: 'hbm', q: '2026Q3', ok: (z, y) => z.sec > y.sec, t: '삼성전자는 3분기 HBM 매출의 약 60%를 6세대 제품인 HBM4에서 냈습니다.', next: '카운터포인트리서치는 삼성전자의 점유율이 계속 높아질 것으로 봅니다.', src: [['디지털데일리, 12월 23일', 'https://www.ddaily.co.kr/page/view/2026122313481658666'], ['한국경제, 12월 13일', 'https://www.hankyung.com/article/2026121368677']]},
  {p: 'nand', q: '2026Q3', t: 'YMTC는 서버용 제품의 비중이 작아 매출 점유율이 낮다고 카운터포인트리서치는 설명합니다.', src: [['전자신문, 12월 4일', 'https://www.etnews.com/20261204000199']]},
];
const PN = {dram: 'D램', nand: '낸드', hbm: 'HBM'};
const shareq = (p) => D('share').filter((r) => r.product === p).sort(by('quarter')), said = (p) => { const v = shareq(p), z = last(v), y = v.find((r) => r.quarter === M.step(z.quarter, -4)); return SAID.find((x) => x.p === p && x.q === z.quarter && (!x.ok || (y && x.ok(z, y)))); };
Object.assign(T, {
  sharelead: () => {
    const g = (k) => one('share_now', (r) => r.key === `${pick.prod}-${k}`), a = g('sec'), c = g('hyn'); if (!a || !c) return ''; const now = a.value + c.value, has = num(a.prev) && num(c.prev), d = has ? now - a.prev - c.prev : 0, x1 = has ? a.prev - c.prev : 0, x2 = a.value - c.value, w = x2 >= 0 ? A : B, head = `두 회사의 ${PN[pick.prod]} 점유율 합계는 ${n(now, 0)}%`;
    return !has ? `${head}입니다.` : `${head}로 1년 전${Math.abs(d) < .5 ? '과 같고' : Math.abs(d) < 1.5 ? '과 비슷하고' : `보다 ${pp(d)} ${d < 0 ? '낮고' : '높고'}`}, ${Math.sign(x1) * Math.sign(x2) < 0 ? `순서가 바뀌어 지금은 ${josa(w, '이', '가')} ${pp(x2)} 높습니다.` : Math.abs(Math.abs(x1) - Math.abs(x2)) < .5 ? `차이도 ${pp(x2)}로 그대로입니다.` : `차이는 ${Math.abs(d) < 1.5 ? `${n(Math.abs(x1), 0)}에서 ` : ''}${pp(x2)}로 ${Math.abs(x2) < Math.abs(x1) ? '줄었습니다' : '벌어졌습니다'}.`}`;
  },
  sharewhy: () => {
    const x = said(pick.prod), p = hbmpart(), go2 = E('button', {type: 'button', class: 'lnk', 'data-go': 'hbm'}, `${(hbmrev() || {y1: nextY()}).y1}년 전망 보기`), m = one('modelbase', (r) => r.id === 'hyn'), own = m && m.dram > 0 ? m.dram / (m.dram + m.nand + (m.other || 0) + (m.rest_rev || 0)) * 100 : null;
    if (pick.prod === 'dram') return why(x ? ['1년 동안', x.t] : null, p && p.conv ? ['이익 비중', `D램(HBM 포함)은 ${A} ${p.year}년 영업이익의 약 ${n(p.sec + p.conv, 0)}%${own > 50 ? `, ${B} ${m.quarter[5]}분기 매출의 약 ${n(own, 0)}%` : ''}를 차지해 이익에 가장 중요합니다.`] : null);
    if (pick.prod === 'hbm') return why(x ? ['최근 한 분기', x.t] : null, ['앞으로', x ? `${x.next} ` : '', go2], p ? ['이익 비중', num(p.hyn) ? `HBM은 두 회사 ${p.year}년 영업이익의 ${range2(Math.min(p.sec, p.hyn), Math.max(p.sec, p.hyn), '%')}로 추정됩니다.` : `HBM은 ${A} ${p.year}년 영업이익의 약 ${n(p.sec, 0)}%로 추정됩니다.`] : null);
    const L = nandpx(), hi = L[0], lo = last(L), k = hi && lo && hi !== lo && hi.x > 1.05 && lo.x < .95 ? `${josa(hi.t, '은', '는')} 저장용량의 ${n(hi.b, 0)}%를 팔아 매출의 ${n(hi.v, 0)}%를, ${josa(lo.t, '은', '는')} ${n(lo.b, 0)}%를 팔아 ${n(lo.v, 0)}%를 차지했습니다.` : '', y = x && (!k || lo.k === 'ymtc') ? x.t : '';
    return why(k || y ? ['매출과 출하량', `${k}${k && y ? ' ' : ''}${y}`] : null, p && p.conv ? ['이익 비중', `${A}의 ${p.year}년 영업이익에서 낸드 등의 비중은 약 ${n(100 - p.sec - p.conv, 0)}%로 추정됩니다. D램보다 이익에 주는 영향이 작습니다.`] : null);
  },
  sharecap: () => { const q = M.step(last(shareq(pick.prod)).quarter, 1), dr = pick.prod === 'dram', m = [5, 8, 11, 14][q[5] - 1] + (dr ? 0 : 1); return `${PN[pick.prod]} 분기별 매출 점유율(%), 다음 발표는 ${(m - 1) % 12 + 1}월${dr ? ' 초' : ''}쯤`; },
  sharepxh: () => '가격은 두 회사 이익을 함께 바꾸고, 둘 사이의 점유율은 한쪽만 늘립니다',
  sharepxcap: () => 'D램의 가격이나 점유율만 바꾸어 계산한 2027년 영업이익의 변화',
  sharepxsay: () => {
    const d = duel(), q = d.row.quarter, p = `${+q.slice(0, 4) - 1}${q.slice(4)}`, e = (x) => one('earnings', (r) => r.quarter === x && r.kind === '실적'), k = `${d.l}_op`, a = e(p), z = e(q), nm = nameOf2(d.l), v = a && z && a[k] > 0 && z[k] > 0 ? z[k] / a[k] : null;
    return why(['가격', d.real && v >= 1.1 ? `${josa(nm, '은', '는')} 1년 동안 D램 점유율이 ${n(d.row.prev, 0)}%에서 ${n(d.row.value, 0)}%로 내려갔지만, ${MKT.q === q ? `시장이 ${n(MKT.x)}배로 커져` : '메모리 가격이 올라'} ${q[5]}분기 영업이익은 1년 전의 ${n(v)}배가 되었습니다.` : 'D램 가격은 한 해에 수십 %씩 움직여 두 회사의 이익을 함께 바꿉니다.'], ['점유율', '한 해에 몇 %포인트만 바뀌지만, 한쪽의 이익을 늘리고 다른 쪽의 이익을 줄입니다.']);
  },
});
const nandpx = () => { const m = last(shareq('nand')), q = last(shareq('nandbit')); return !m || !q || m.quarter !== q.quarter ? [] : ['sec', 'hyn', 'mu', 'kiox', 'cxmt', 'ymtc'].filter((k) => num(m[k]) && num(q[k]) && q[k] > 0).map((k) => ({k, t: MK[k], v: m[k], b: q[k], x: m[k] / q[k]})).sort((p, q1) => q1.x - p.x); };
Object.assign(V, {
  // 가운데 선에서 왼쪽은 줄어드는 금액, 오른쪽은 늘어나는 금액이다
  sharepx(box) {
    const d = duel(), p = window.PAGE.move(0, 30), wl = nameOf2(d.l), ww = nameOf2(d.w), G2 = [['D램 가격이 30% 내리면', COS.map(([k]) => [k, p[k].price])], [`D램 점유율 ${n(d.x, 0)}%포인트가 ${wl}에서 ${josa(ww, '으로', '로')} 옮겨 가면`, COS.map(([k]) => [k, k === d.l ? swing(k, -d.x) : swing(k, d.x)])]].map(([t, v]) => [t, v.map(([k, x]) => [k, x, x / p[k].base * 100])]), all = G2.flatMap(([, v]) => v.map((x) => x[2])), lo = Math.min(0, ...all), hi = Math.max(0, ...all), z = -lo / (hi - lo) * 100;
    box.replaceChildren(E('div', 'dvg', G2.map(([t, v]) => E('div', '', E('h3', '', t), v.map(([k, x, q]) => { const u = E('u', k === 'sec' ? 'bxa' : 'bxb'), i = E('i', ''); u.style.width = `${Math.abs(q) / (hi - lo) * 100}%`; if (q < 0) u.style.right = `${100 - z}%`; else u.style.left = `${z}%`; i.style.left = `${z}%`; return E('div', 'dv', E('span', '', nameOf2(k)), E('div', '', i, u), b(P(q, 0, '%'), sm(P(x, 0, '조 원')))); })))));
  },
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
// 화면에 적는 지표의 이름. 홈은 낸드의 현물가와 2028년 이익 전망이 내렸다고 적으므로, 이 신호가 수출가격과 그 앞 해의 전망을 보는 것임을 이름에서 알 수 있게 한다
const nameSig = (k) => ({dram: 'D램 수출가격', nand: '낸드 수출가격', cons: `${String(YR().a).slice(2)}년 이익 전망`}[k] || SIG[k].n);
// 칩의 둘째 줄: 이름에서 지표를 뺀 말
const wordOf = (r) => { const k = keyOf(r), q = SIG[k], z = k === 'spot' && r.grp === '고점' && chipDn(); if (z) return `${mon(M.shift(z.m, -1))} 계약가 아래`; return r.name.startsWith(`${q.n} `) ? r.name.slice(q.n.length + 1) : q.c[r.grp === '고점' ? 0 : 1]; };
// 신호의 분야를 정해 둔 순서대로 돌려준다
const themesOf = (g) => [...new Set(sigsOf(g).map((r) => r.theme))];
// ---------- 업황 신호의 과거 기록 ----------
// 매월 말에 그때까지 발표된 자료로 지표마다 어느 쪽인지 다시 판단한다: -1은 고점 쪽, 1은 저점 쪽, 0은 어느 쪽도 아님, null은 자료 없음. 통계는 전월 값, 투자는 그 전 분기 값, 주가는 그달 값을 쓴다
// 기준은 갱신 도구(r8.py의 signals)와 같다. 빅테크 투자는 2025년까지는 hist.json의 증가율, 그 뒤는 capex 표로 계산한다
const PASTK = Object.keys(SIG).filter((k) => SIG[k].h);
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
  const lo = (m) => { const v = PASTK.map((k) => side[k].get(m)); return v.some((x) => x === null || x === undefined) ? null : fell.get(m) ? v.filter((x) => x === 1).length : 0; };
  // 고른 달들의 h달 뒤에 값이 w 방향으로 움직인 횟수
  const later = (L, h, k, w) => { const v = L.filter((m) => num(px[k].get(m)) && num(px[k].get(S(m, h)))); return {n: v.length, y: v.filter((m) => (px[k].get(S(m, h)) - px[k].get(m)) * w > 0).length}; }, ms11 = ms.filter((m) => m >= '2011-01');
  pastBox = {at: asof(), ms, px, edge, off, side, lo, drop: drop(last([...px.dram.keys()].sort())), one: (k, w) => { const v = ms11.filter((m) => num(side[k].get(m)) && (w < 0 || fell.get(m))); return [true, false].map((q) => later(v.filter((m) => (side[k].get(m) === w) === q), SIG[k].h, 'dram', w)); }};
  return pastBox;
};
const rate = (z) => n((z.y / z.n) * 100, 0), pastOn = (g) => sigsOf(g).filter((r) => PASTK.includes(keyOf(r)) && lit(r)).length;
// 저점 신호를 세기 시작했는지: D램 수출가격이 최근 1년의 최고보다 10% 넘게 내렸는지
const lowOpen = () => sigPast().drop < -10;
const pastSay = (r) => {
  const k = keyOf(r), h = SIG[k].h; if (!h) { const t = k === 'spot' && one('pxfact', (x) => x.id === 'cross18'); return `긴 자료가 없어 세지 못했습니다.${t ? ` ${t.text}` : ''}`; }
  const hi = r.grp === '고점', P1 = sigPast(), [x, y] = P1.one(k, hi ? -1 : 1), t = h === 12 ? '1년' : '여섯 달', L = lowMonths(), c = L.filter((m) => P1.side[k].get(m) === -1).length, N = `지난 ${TIMES2[L.length]} 번의 주가 저점`;
  return hi ? `${c === L.length ? `${N}에 모두 켜져 있었습니다.` : c ? `${N} 가운데 ${TIMES2[c]} 번 켜져 있었습니다.` : `${N}에는 켜져 있지 않았습니다.`} ${t} 뒤 D램 가격이 내린 비율은 켜진 달 ${rate(x)}%, 꺼진 달 ${rate(y)}%입니다.` : `D램 가격이 10% 넘게 내린 뒤로 좁혀 보면, ${t} 뒤 가격이 오른 비율은 켜진 달 ${rate(x)}%, 꺼진 달 ${rate(y)}%입니다.`;
};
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
});
Object.assign(V, {
  // 자료마다 어느 기관의 것인지 한 줄로 적는다
  guide(box) {
    const K = [['메모리 계약가', '산업통상부, 트렌드포스, 차이나플래시마켓'], ['메모리 현물가', '트렌드포스, 게이츠할스(서버용 낸드)'], ['수출액과 수출 단가', '산업통상부, 관세청'], ['수출물가와 재고', '한국은행, 국가데이터처'], ['실적, 배당, 자사주', '회사 공시'], ['이익 전망과 목표주가', '에프앤가이드, 증권사 보고서'], ['가격과 수급 전망', '트렌드포스, 조사업체와 증권사(보도)'], ['HBM과 점유율', '카운터포인트리서치, 트렌드포스'], ['빅테크 투자', '회사 발표, 블룸버그 컨센서스(보도)'], ['공장 일정', '회사 발표, 언론 보도'], ['주가와 환율', '마감 기사']];
    box.replaceChildren(E('p', 'd', '평일 아침과 저녁, 토요일 아침에 새 값을 확인합니다. 수출이나 두 회사의 실적이 나오는 날에는 점심에도 확인합니다.'), table([['자료'], ['출처']], K.map(([k, x]) => [b(k), x]), {w: [36, 64]}));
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
  pxcap: () => { const r = pairOf('essd'); return `단위: 달러, %는 전월 대비. 계약가는 대형 고객과 미리 정하는 가격이고, 현물가는 유통 시장에서 그날 거래되는 가격입니다.${r && num(r.gap) ? ' 서버용 낸드는 계산한 계약가와 온라인 최저가입니다.' : ''}`; },
  // 제목은 그림에서 읽을 수 있는 변화를 적고, 숫자는 아래 문장에 적는다
  conspx: () => {
    const k = pick.cpx, r = pairOf(k), t = PAIR[k].t; if (!r) return `${t}의 계약가와 현물가`; if (!num(r.gap)) return `${t} 계약가는 ${cMon(r.z)}에 ${usd(k, r.z)}였습니다`; const g = r.gap, top = r.top.g, sm1 = spotMove(k);
    if (r.way < 0 && num(r.mom) && num(sm1) && sm1 <= -3) return `${t} 계약가가 현물가를 따라 내렸습니다`;
    return nearK(k, g) ? `${t} 현물가가 계약가와 ${top - g >= 10 ? '비슷해졌습니다' : '거의 같습니다'}` : g > 0 ? (top - g >= 10 ? `${t} 현물가가 계약가에 가까워졌습니다` : `${t} 현물가가 계약가보다 높습니다`) : g <= -50 ? `${t} 현물가는 계약가의 절반도 안 됩니다` : top > .5 ? `${t} 현물가가 계약가보다 낮아졌습니다` : `${t} 현물가가 계약가보다 낮습니다`;
  },
  conscap: () => { const k = pick.cpx, r = pairOf(k), s0 = lineS(k)[0], y0 = T0.slice(0, 4), e = k === 'essd'; return `${PAIR[k].one}, 단위: 달러. 굵은 선이 계약가${r ? `(${cMon(r.z)}까지${e ? ', 계산한 값' : ''})` : ''}이고, 점선이 ${e ? '온라인 최저가' : '현물가'}${r ? `(${dayS(r.x)}까지)` : ''}입니다.${s0 && s0.d.slice(0, 4) > y0 ? ` ${y0}년의 현물가는 공개된 값을 찾지 못했습니다.` : ''} 자료: ${{srv: '트렌드포스, 차이나플래시마켓', essd: '카운터포인트리서치, 게이츠할스'}[k] || '트렌드포스'}`; },
  // 그동안 얼마나 올랐는지, 현물가와의 차이가 어떻게 바뀌었는지, 다음에 무엇을 확인할지
  consay: () => {
    const k = pick.cpx, r = pairOf(k); if (!r) return '두 값을 모두 확인하지 못했습니다.'; if (!num(r.gap)) return '계약가와 현물가는 두 달 넘게 떨어져 있어 비교하지 않았습니다.';
    const z0 = r.z, {gap: g, top: t} = r, a = n(Math.abs(g), 0), b1 = n(Math.abs(t.g), 0), ab = t.about ? '약 ' : '', az = r.x.about ? '약 ' : '', eq = nearK(k, g);
    // 기업용 SSD의 계약가는 분기가 끝난 뒤에 나오므로, 현물가가 더 새것이면 몇 분기의 계약가와 견주는지 적는다
    const d0 = dayS(r.x), up = (x) => (x > 0 ? '높았' : '낮았'), lq = k === 'essd' && mi(r.x.d) > mi(z0.e) ? `${cMon(z0)} 계약가` : '', s1 = eq ? (nearK(k, t.g) ? '' : `현물가가 계약가보다 ${dayS(t)}에는 ${ab}${b1}% ${up(t.g)}지만, ${d0}에는 ${lq ? `${lq}와 ` : ''}비슷해졌습니다.`) : t.d === r.x.d || near0(t.g) ? `현물가가 ${lq || '계약가'}보다 ${d0}에 ${az}${a}% ${up(g)}습니다.` : (t.g > 0) === (g > 0) ? `현물가가 계약가보다 ${dayS(t)}에는 ${ab}${b1}%, ${d0}에는 ${lq ? `${lq}보다 ` : ''}${az}${a}% ${up(g)}습니다.` : `현물가가 계약가보다 ${dayS(t)}에는 ${ab}${b1}% ${up(t.g)}고, ${d0}에는 ${lq ? `${lq}보다 ` : ''}${az}${a}% ${up(g)}습니다.`;
    // 용량이 큰 서버용 모듈의 현물가가 먼저 계약가보다 낮아졌는지
    const low = k === 'srv' && g > 0 ? capRows().filter((x) => x.gb > 32 && x.z < -.5).map((x) => `${x.gb}GB`).join('와 ') : '', s6 = low ? `용량이 큰 ${low}는 이미 계약가보다 낮습니다.` : '';
    const s4 = k === 'dram' && g <= -.5 && r.way >= 0 && one('pxfact', (x) => x.id === 'cross18') ? '2018년에는 현물가가 계약가보다 낮아지고 약 석 달 뒤에 계약가가 내렸습니다.' : '', e = k === 'essd' && leapOf(), top6 = Math.max(...r.s.filter((x) => daysOld(x.d) - daysOld(r.x.d) <= 183).map((x) => x.v)), lead = e && g <= -10 && r.x.v < top6 * .95;
    // 기업용 SSD는 현물가가 먼저 오르고 먼저 내린 것을 적는다
    const s2 = e ? `현물가는 ${e.x.w}에 먼저 뛰었고, 계약가는 ${e.c.q.slice(0, 4) === e.x.d.slice(0, 4) ? cMon(e.c) : cYear(e.c)}에 따라 올랐습니다.${lead ? ` 지금은 현물가가 먼저 내려 ${lq || '계약가'}보다 ${az}${a}% 낮습니다.` : ''}` : '';
    // 다음 달의 계약가가 이미 나왔을 때인데 새 값이 없으면, 기다리라고 적지 않고 확인하지 못했다고 적는다
    const more = r.way < 0 ? '하락이 이어지는 것입니다' : '계약가도 내리기 시작한 것입니다', late = k !== 'essd' && M.shift(r.z.m, 1) < asof().slice(0, 7), nf = k === 'nand' && nandFact();
    const s3 = late ? `${mon(r.z.m)} 뒤의 계약가는 금액을 확인하지 못했습니다.${nf ? ` ${nf.text}` : ''}` : k === 'essd' ? `${M.step(z0.q, 1)[5]}분기 계약가도 내리면 ${more}.` : `${mon(M.shift(r.z.m, 1))} 계약가가 ${usd(k, r.z)}보다 낮게 나오면 ${more}.`;
    // 계약가가 현물가를 따라 내린 달에는 그달의 계약가가 아니라 전월의 계약가와 견주어야 순서가 보인다
    const dn = k === 'dram' && chipDn(), hi6 = dn && dn.x.v < dn.p && r.s.filter((x) => daysOld(x.d) - daysOld(r.x.d) <= 183).reduce((m, x) => (x.v > m.v ? x : m), r.x), s5 = hi6 && hi6 !== r.x ? `현물가는 ${dayS(hi6)} ${usd(k, hi6)}에서 ${d0} ${usd(k, r.x)}로 먼저 내려, ${mon(M.shift(dn.m, -1))} 계약가인 ${dolx(dn.p)}달러보다 낮아졌습니다.` : '';
    return [s2, lead || s5 ? '' : s1, s6, s5, s4, s3].filter(Boolean).join(' ');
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
    const sg = E('div', {class: 'seg s4', role: 'group', 'aria-label': '제품'}), g = E('div', ''); seg(sg, Object.keys(PAIR).filter((k) => k !== 'essd' || pairOf(k)).map((k) => [k, PAIR[k].t]), 'cpx', () => { again(box, 'conspx')(); ['conspx', 'conscap', 'consay'].forEach(say); });
    box.replaceChildren(sg, g); V.pairpx(g);
  },
  // 굵은 선이 계약가, 점선이 현물가. 계약가에 빠진 달이 둘 이상이거나 값이 적으면 확인한 달에 동그라미를 넣는다. 네 그림의 가로축은 같다
  pairpx(box) {
    const k = pick.cpx, q = PAIR[k], a = lineC(k), z = lineS(k); if (!a.length && !z.length) { box.replaceChildren(E('p', 'd', '확인한 값이 없습니다.')); return; }
    const f = (x) => n(x, q.d), when = (r) => r.w || `${+r.d.slice(0, 4)}년 ${md(r.d)}`, x1 = Math.max(...Object.keys(PAIR).flatMap((j) => [...lineC(j), ...lineS(j)].map((r) => r.x))), hi = Math.max(...a.map((r) => r.v), ...z.map((r) => r.v)), st = [1, 2, 5, 10, 20, 50, 100, 200, 500, 1000, 2000, 5000].find((x) => hi / x <= 5.2) || 1e4, full = a.length > 8 && mi(last(a).m) - mi(a[0].m) <= a.length;
    lines(box, {h: innerWidth >= 1024 ? 430 : 260, x0: mi(T0), x1, tk: box.clientWidth >= 440 ? 410 : 240, zero: true, ticks: Array.from({length: Math.ceil(hi / st) + 1}, (_, i) => i * st), names: true, label: `${q.t} ${q.u}의 계약가와 현물가`, fy: (x) => n(x, 0), fv: f, ft: (x) => `${dolx(x)}달러`, marks: full ? [] : a.map((x) => ({x: x.x, v: x.v, c: C.g[0]})), series: [a.length && {name: '계약가', c: C.g[0], w: 3.4, end: `계약가 ${last(a).about ? '약 ' : ''}${last(a).about ? dolx(last(a).v) : f(last(a).v)}`, pts: a.map((x) => ({x: x.x, v: x.v, t: `${cYear(x)}${x.q ? '(계산)' : x.about ? '(어림값)' : ''}`}))}, z.length && {name: '현물가', c: C.g[2], dash: 1, dots: k !== 'essd', ...(last(z).about ? {end: `현물가 약 ${dolx(last(z).v)}`} : {}), pts: z.map((x) => ({x: x.x, v: x.v, t: `${when(x)}${x.about ? '(어림값)' : ''}`}))}].filter(Boolean)});
  },
});
// ---------- 반도체 수출의 증가율(수출 화면) ----------
// 분기 수출액이 1년 전 같은 분기보다 몇 % 늘었는지. z는 세 달이 모두 나온 마지막 분기이고, 그 뒤의 네 분기는 z의 수출액이 그대로 이어진다고 놓고 계산한다
const exGrow = () => {
  const at = new Map(); D('export_est').filter((r) => num(r.usd) && !r.est).forEach((r) => { const q = M.quarter(r.month); at.set(q, [...(at.get(q) || []), r.usd]); });
  const full = new Map([...at].filter(([, v]) => v.length === 3).map(([q, v]) => [q, sum(v)])), z = [...full.keys()].sort().pop(); if (!z) return null;
  const rows = [-3, -2, -1, 0, 1, 2, 3, 4].map((i) => { const q = M.step(z, i), v = i > 0 ? full.get(z) : full.get(q), p = full.get(M.step(q, -4)); return {q, v, g: p && num(v) ? (v / p - 1) * 100 : null, fc: i > 0}; }).filter((r) => num(r.g)), now = rows.find((r) => r.q === z), nx = rows.filter((r) => r.fc);
  return now && nx.length === 4 ? {z, rows, now, nx, usd: full.get(z)} : null;
}, pct0 = (v) => `${v <= -.5 ? '\u2212' : ''}${n(Math.abs(v), 0)}%`, qIn = (q) => `${+q.slice(0, 4) === nextY() - 1 ? '' : `${q.slice(0, 4)}년 `}${q[5]}분기`;
Object.assign(T, {
  semih: () => {
    const x = exGrow(); if (!x) return '반도체 수출의 증가율입니다'; const a = x.now.g, c = x.nx[2], q = qIn(c.q);
    return Math.abs(c.g - a) < 5 ? `수출이 지금만큼 이어지면 증가율은 ${pct0(a)} 안팎을 유지합니다` : c.g < a ? (c.g <= -.5 ? `수출이 지금만큼 이어져도 ${q}에는 1년 전보다 ${n(-c.g, 0)}% 줄어듭니다` : `수출이 지금만큼 이어져도 증가율은 ${pct0(a)}에서 ${q}\u00a0${pct0(c.g)}로 낮아집니다`) : a < 0 && c.g >= .5 ? `수출이 지금만큼만 이어져도 ${q}에는 1년 전보다 ${n(c.g, 0)}% 늘어납니다` : `수출이 지금만큼만 이어져도 증가율은 ${pct0(a)}에서 ${q}\u00a0${pct0(c.g)}로 높아집니다`;
  },
  semicap: () => { const x = exGrow(); return x ? `반도체 수출이 1년 전 같은 분기보다 늘어난 비율(%)입니다. 빗금은 ${x.z[5]}분기의 수출액(${n(x.usd, 0)}억 달러)이 이어질 때의 값입니다. 자료: 산업통상부` : ''; },
  // 과거 세 번의 주가 고점(삼성전자 2017-10, 2021-02, 2024-07, SK하이닉스 2018-05, 2021-02, 2024-06)에서 수출이 1년 전보다 처음 줄어든 달(2018-12, 2022-08, 2025-02)까지 7~18개월이다. 수출은 한국은행 수출금액지수로 보았다
  semisay: () => {
    const x = exGrow(), r = one('export_now'); if (!x) return ''; const k = x.nx[0], q = qIn(k.q), dn = k.g < x.now.g;
    return `${r ? `가장 최근 집계인 ${+r.month.slice(5)}월${r.span === '전체' ? '' : ` ${r.span}`}에는 1년 전보다 ${grewOf(r.yoy)}. ` : ''}1년 전 값이 ${dn ? '커져 증가율은 저절로 낮아지므로' : '작아져 증가율은 저절로 높아지므로'}, ${q} 증가율이 ${pct0(k.g)}보다 ${dn ? '낮아야 수출이 실제로 줄어든' : '높아야 수출이 실제로 늘어난'} 것입니다.${x.now.g > 0 ? ' 과거 세 번도 주가는 수출이 1년 전보다 줄기 시작하기 7~18개월 전에 먼저 고점을 지났습니다.' : ''}`;
  },
});
Object.assign(V, {
  semi(box) { const x = exGrow(); box.closest('.s').hidden = !x; if (x) cols(box, {h: innerWidth >= 1140 ? 330 : 250, noax: true, lab: 'all', pad: .72, label: '분기별 반도체 수출의 증가율', fl: (v) => (Math.abs(v) < .5 ? '0' : s(v, 0)), rows: x.rows.map((r) => ({x: qx(r.q), v: [r.g], g: r.fc, now: r.q === x.z, t: Q(r.q), tip: [[r.fc ? `${x.z[5]}분기와 같을 때의 수출액` : '수출액', `${n(r.v, 0)}억 달러`], ['1년 전보다', `${Math.abs(r.g) < .5 ? '0' : s(r.g, 0)}%`]]}))}); },
});
Object.assign(T, {
  supplylead: () => { const p = poll('27'), t = D('houses').find((r) => r.house === '트렌드포스' && inTime(r)), g = t && gapOf(t, '27'); return p.n ? `2027년은 전망한 ${p.n}곳 가운데 ${p.lack}곳이 부족하다고 봅니다.${t && t.b27 === '과잉' ? ` 조사업체 트렌드포스는 ${md(t.asof)}에 공급이 ${num(g) ? `${n(g, 0)}% ` : ''}남는다고 전망했습니다(보도).` : ''}` : ''; },
  supply: () => { const [p, q] = ['27', '28'].map((y) => poll(y)), kd = (v) => (!v.n ? -1 : v.lack / v.n >= 2 / 3 ? 0 : v.rest / v.n >= 2 / 3 ? 1 : 2), a = kd(p), c = kd(q), nm = ['부족 전망이 많', '균형이나 공급 과잉 전망이 많', '수급 의견이 갈리'], end = (k) => nm[k].replace('갈리', '갈립니다').replace(/많$/, '많습니다'), gap = p.mid < 0 && q.mid < 0 ? q.mid - p.mid : 0; return a < 0 || c < 0 ? '기관들이 밝힌 D램 수급 전망입니다' : a !== c ? `2027년은 D램 ${nm[a]}고, 2028년은 ${end(c).replace('수급 ', '')}` : !a && px28('2028').n > 2 && px28('2028').dn.length === px28('2028').n ? `D램은 2028년에도 부족하다는 전망이 많지만, 가격을 숫자로 밝힌 ${px28('2028').n}곳은 모두 내린다고 봅니다` : !a && gap ? `D램 부족 전망이 ${gap > 0 ? '많지만' : '많고'}, 2028년에는 부족이 ${gap > 0 ? '줄어듭니다' : '더 커집니다'}` : `2027년과 2028년 모두 D램 ${end(a)}`; },
  scalecap: () => { const a = poll('27'), c = poll('28'), mk = (y) => poll(y, (r) => MK3.includes(r.house)), [p, q] = [mk('27'), mk('28')], o = poll('28', (r) => !MK3.includes(r.house)), go1 = E('button', {type: 'button', class: 'un'}, '기관별로 보기'); go1.addEventListener('click', () => show('supply-house')); return [`${a.n || c.n ? '점 하나가 최근 100일 안에 전망한 기관 한 곳입니다. ' : ''}${p.n && p.n === p.lack && q.n === p.n && q.n === q.lack && o.rest ? `메모리 회사 ${p.n}곳을 빼면 2028년은 부족 ${o.lack}곳, ${o.nm} ${o.rest}곳입니다. ` : ''}`, (() => { const h = px28('2028'); return h.n > 2 && h.dn.length === h.n && c.lack > c.rest ? `HBM을 뺀 D램의 가격을 숫자로 밝힌 ${h.n}곳은 모두 2028년에 ${h.dn[0]}~${last(h.dn)}% 내린다고 봅니다. 부족이 이어져도 그 폭이 줄면 가격은 내릴 수 있습니다. ` : ''; })(), go1]; },
  houselead: () => '최근에 밝힌 순서입니다. %는 수요와 견주어 공급이 모자라거나 남는 정도입니다.',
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
// ---------- 과거와 견주기: 겹치는 달이 아니라 서로 떨어진 시기로 센다 ----------
// 같은 국면이 이어진 구간
const phaseRuns = () => { const L = []; D('cycle').filter((r) => r.month >= '2010-01').forEach((r) => { const z = last(L); if (z && z.p === r.phase) { z.b = r.month; z.n += 1; } else L.push({p: r.phase, a: r.month, b: r.month, n: 1}); }); return L; };
// 끝난 '상승 둔화' 구간마다: 몇 달 이어졌고, 다음에 무엇이 왔고, 그동안 두 회사 주가가 12개월 고점보다 평균 몇 %까지 내렸는지
const slowRuns = () => { const {edge} = sigPast(), L = phaseRuns(); return L.flatMap((r, i) => { if (r.p !== '상승 둔화' || !L[i + 1]) return []; const v = []; for (let m = r.a; m <= M.shift(r.b, 1); m = M.shift(m, 1)) { const x = edge(m, Math.max); if (num(x)) v.push(x); } return [{...r, up: L[i + 1].p.startsWith('상승'), deep: v.length ? -Math.min(...v) : null}]; }); };
// 이번 하락이 시작된 뒤에 끝난 구간은 빼고 지난 것만 센다
const slowPast = () => slowRuns().filter((r) => r.b < one('mkt').base);
// 가까운 값끼리 묶어 '두 번은 4개월, 세 번은 15~16개월'처럼 적는다
const TIMES2 = ['', '한', '두', '세', '네', '다섯', '여섯', '일곱', '여덟', '아홉', '열'], groupSay = (v, u) => { const L = []; [...v].sort((a, z) => a - z).forEach((x) => { const g = last(L); if (g && x - last(g) <= 5) g.push(x); else L.push([x]); }); return L.map((g) => `${TIMES2[g.length] || g.length} 번은 ${range2(g[0], last(g), u)}`).join(', '); };
Object.assign(T, {
  // ----- 사이클의 신호 상자와 '과거 주가 저점과 비교' 창 -----
  // 제목: 지난 주가 저점마다 상태가 같았던 신호가 지금 얼마나 같은지로, 지금이 저점인지에 답한다
  cycle: () => {
    const g = pick.sig, Z = lowSig(), v = sigsOf(g), all = themesOf(g), on = all.filter((t) => v.some((r) => r.theme === t && lit(r))), off = all.filter((t) => !on.includes(t)), lag = lowLag(), late = range2(Math.min(...lag), Math.max(...lag), '개월');
    if (g === '고점' && Z.live) {
      const N = `과거 주가 저점마다 같았던 ${TIMES2[Z.K.length]} 신호`, c = Z.left.length, up = Z.left.filter(Z.want), eq = up.length < c;
      if (Z.met) return `${N}가 ${ym(Z.met)}에 모두 같아졌고, 과거에는 그 뒤 길어도 ${Math.max(...Z.first.map((r) => r.k))}개월 안에 저점이 왔습니다`;
      if (!c) return `${N} 가운데 ${TIMES2[Z.same.length]} 개가 같고, 나머지는 새 값을 기다립니다`;
      return !named() ? `${N} 가운데 ${TIMES2[c]} 개가 아직 달라, 저점으로 보기에는 이릅니다` : `${up.length ? `${josa(two2(up.map(bentOf)), '이', '가')} 꺾이지 ${eq ? '않았고 ' : '않아, '}` : ''}${eq ? `장비 투자${up.length ? '도' : '가 아직'} 빠르게 늘어, ` : ''}과거대로라면 아직 주가 저점이 아닙니다`;
    }
    if (g === '고점' && lowNow()) return T.sigh();
    if (g === '저점' && !on.length && !heldN(v)) return `업황 저점 신호는 아직 없고, 과거에는 주가 저점 ${late} 뒤에야 절반 넘게 켜졌습니다`;
    if (g === '저점' && pastOn(g) >= 5) return `업황 저점 신호가 절반 넘게 켜졌고, 과거에는 이때가 주가 저점 ${late} 뒤였습니다`;
    return !on.length ? `업황 ${g} 신호 ${v.length}개 가운데 켜진 것이 없습니다` : !off.length ? `모든 분야에서 업황 ${g} 신호가 켜졌습니다` : off.length === 1 && on.length > 1 ? `${josa(off[0], '을', '를')} 뺀 모든 분야에서 업황 ${g} 신호가 켜졌습니다` : `${on.length === 2 && !on.some((t) => t.includes(' ')) ? `${josa(on[0], '과', '와')} ${on[1]}` : on.join(', ')}에서 업황 ${g} 신호가 켜졌습니다`;
  },
  sigcap: () => {
    const g = pick.sig, w = heldN(sigsOf(g)), held1 = w ? ` 새 값이 나오지 않은 신호 ${w}개는 판단을 미루었습니다.` : '', P1 = sigPast(), Z = lowSig(), c = Z.left.length, at = leftAt(), N = `지난 ${TIMES2[Z.L.length]} 번의 주가 저점마다 같았던 ${TIMES2[Z.K.length]} 신호 가운데`;
    if (g === '고점') return `${Z.live && Z.met ? `${c ? `지금은 그 가운데 ${TIMES2[c]} 개가 다시 달라졌습니다. ` : ''}${firstSay()}` : !Z.live || !c ? `${N} 지금은 ${Z.same.length ? `${TIMES2[Z.same.length]} 개가 그때와 같습니다` : '그때와 같은 것이 없습니다'}.` : `${N} ${named() ? (c > 1 ? `이 ${TIMES2[c]} 신호가` : '이 신호만') : josa(two2(Z.left.map((k) => SHORT[k])), '이', '가')} 아직 다릅니다.${at ? ` ${at}의 통계에서 그때와 같아질 가능성이 높습니다.` : ''}`}${Z.live && !Z.met && Z.left.includes('equip') && !Z.want('equip') ? lateBy() : ''}${held1}`;
    const up = lowMonths().flatMap((m) => { const i = lagOf(m); return num(i) ? [half2(m, M.shift(m, i))] : []; }), past = `과거에 지표 ${PASTK.length}개 가운데 5개 이상 켜졌을 때는 주가가 저점보다 이미 ${range2(Math.min(...up), Math.max(...up), '%')} 올라 있었습니다.`;
    return `${lowOpen() ? `D램 수출가격이 최근 1년의 최고보다 ${n(-P1.drop, 0)}% 낮아져 저점 신호를 셉니다. 과거와 비교할 수 있는 지표 ${PASTK.length}개로 세면 지금은 ${pastOn(g)}개입니다.` : `저점 신호는 D램 수출가격이 최근 1년의 최고보다 10% 넘게 내린 뒤부터 켜지는데, 지금은 ${P1.drop > -.5 ? '최고 수준입니다' : `최고보다 ${n(-P1.drop, 0)}% 낮은 정도입니다`}.`} ${past}${held1}`;
  },
  sigh: () => { const Z = lowSig(), c = Z.left.length, z = lowNow(), N = `과거 저점마다 같았던 ${TIMES2[Z.K.length]} 신호`; return !Z.live ? (z ? `주가가 10개월 평균보다 높아져, ${ym(z)}에 저점을 지났을 가능성이 높습니다` : '주가가 10개월 평균보다 높아, 지금은 저점을 찾는 때가 아닙니다') : Z.met ? `${N}가 ${ym(Z.met)}에 모두 같아졌습니다` : c ? `${N} 가운데 ${c > 1 ? `${TIMES2[c]} 개가` : '하나가'} 달라, 아직 저점으로 보기 어렵습니다` : `${N} 가운데 새 값을 확인하지 못한 것이 있습니다`; },
  sigunit: () => { const Z = lowSig(), on = Z.K.filter(Z.want), no = Z.K.filter((k) => !Z.want(k)), c = Z.same.length, nm = (k) => `${nameSig(k)} ${wordOf(sigOf('고점', k))}`; return `지난 ${TIMES2[Z.L.length]} 번의 주가 저점에는 ${TIMES2[on.length]} 신호가 모두 켜져 있었${no.length ? `고, ${josa(two2(no.map(nm)), '은', '는')} 모두 꺼져 있었습니다` : '습니다'}.${c === Z.K.length || (Z.live && Z.left.length && !Z.met) ? '' : ` 지금은 ${c ? `${TIMES2[c]} 개가 그때와 같습니다` : '그때와 같은 것이 없습니다'}.`}`; },
  sigrest: () => { const {K} = lowSig(), no = Object.keys(SIG).filter((k) => !SIG[k].h), nm = (v) => v.map(nameSig); return `저점은 두 회사 월말 주가의 평균이 가장 낮았던 달입니다. ${nm(PASTK.filter((k) => !K.includes(k))).join(', ')} 신호는 저점마다 달라서, ${josa(two2(nm(no)), '은', '는')} 긴 자료가 없어서 뺐습니다. 자료: 한국은행, 산업통상부, 트렌드포스`; },
  // ----- 홈: 다시 오를까. 이번 주가 저점의 때와 그렇게 보는 까닭 -----
  turnh: () => lowAns(),
  turnunit: () => '지난 다섯 번의 하락과 견준 이 사이트의 판단입니다. 저점은 두 회사 월말 주가의 평균이 가장 낮은 달입니다.',
  turnsay: () => {
    const v = lowView(), N = TIMES2[v.R.length], f = v.R.map((r) => -r.fall), x = v.near.v.length, deep = -v.fall > Math.max(...f), e = eqSplit(); if (v.st === 'past') return `지난 ${N} 번의 저점은 모두 월말 주가가 10개월 평균보다 2% 이상 높아졌을 때 확인됐고, 이번에도 그렇게 되었습니다.${fakeSay() ? ` 다만 ${fakeSay()}` : ''}`;
    // 빠른 쪽과 늦은 쪽의 근거를 하나씩 적는다. 주가 고점부터의 기간이 빠른 쪽을 넘겼으면 빠른 쪽의 근거로 쓰지 않는다
    const on = e && e.now ? e.on : [], g = on.map((r) => r.low), a = `주가가 ${v.k}개월 만에 ${n(-v.fall, 0)}% 내려 과거 ${N} 번(${range2(Math.min(...f), Math.max(...f), '%')})${deep ? '보다 깊' : '과 비슷하'}고`, c = `주가 고점부터 세면 ${x === v.R.length ? `${N} 번 모두` : `${N} 번 중 ${TIMES2[x]} 번이`}`;
    return [v.soon ? `빠른 쪽의 가능성을 더 높게 보는 까닭은 ${a}, ${c} 빠른 쪽이었기 때문입니다.` : `${c.replace('번이', '번은')} ${range2(...v.near.k, '개월')} 만에 저점이 나왔는데, 이번은 ${v.gone}개월째입니다.`, on.length ? `늦은 쪽의 근거는 장비 투자입니다. 장비 투자가 지금처럼 빠르게 늘던 ${TIMES2[on.length]} 번은 모두 D램 가격이 꺾이고 ${range2(Math.min(...g), Math.max(...g), '개월')} 뒤가 저점이었습니다(나머지 ${TIMES2[e.off.length]} 번은 ${range2(Math.min(...e.off.map((r) => r.low)), Math.max(...e.off.map((r) => r.low)), '개월')}).` : ''].filter(Boolean).join(' ');
  },
// ----- 홈: 무엇으로 알아보나. 이익이 나아진 것을 보고 나면 늦다는 과거의 기록과, 먼저 볼 자료의 수 -----
  nexth: () => { const k = TIMES2[watch().length]; return lateSay() ? `이익이 나아지기를 기다리면 늦으므로, 이 ${k} 가지를 먼저 봅니다` : `앞으로의 방향은 이 ${k} 가지로 확인합니다`; },
  nextsay: () => lateSay() || '발표가 나오면 지금 값과 견주어 봅니다.',
  // ----- 홈: 과거 이맘때 샀다면 -----
  holdh: () => { const {buy, back} = heldRows(), [a, z] = back, f = (r) => { const k = r.v.filter((x) => x.v < 0).length, N = TIMES2[r.v.length]; return !k ? '모두 이익' : k === r.v.length ? `${N} 번 모두 손실` : `${N} 번 중 ${TIMES2[k]} 번 손실`; }, p = f(a), q = f(z); return buy.some((r) => r.d <= 2) && buy.some((r) => r.d > 2) ? '과거 이맘때 산 결과는 저점까지 얼마나 남았는지에 따라 크게 달랐습니다' : p === q ? `과거 이맘때 샀다면, 1년 뒤와 2년 뒤에 ${p}이었습니다` : `과거 이맘때 샀다면, 1년 뒤에는 ${p}, 2년 뒤에는 ${q}이었습니다`; },
  holdunit: () => { const {k, at} = heldRows(); return `주가가 고점이던 달에서 ${k}개월 뒤, 이번으로 치면 ${ym(at)} 말에 두 회사를 반씩 샀을 때의 수익률입니다.`; },
  // 저점 무렵에 산 것과 저점보다 훨씬 먼저 산 것을 나누어 적고, 이번 저점이 빠른 쪽일 때와 늦은 쪽일 때 지금이 얼마나 먼저 사는 것인지 견준다
  holdsay: () => {
    const {at, buy, back, solo} = heldRows(), V1 = lowView(), [p1, p2] = back, of = (r, p) => (p.v.find((x) => x.nm === r.nm) || {}).v, near = buy.filter((r) => r.d <= 2 && num(of(r, p1))), late = near.some((r) => r.d < -2), far = buy.filter((r) => r.d > 2 && num(of(r, p1)) && num(of(r, p2))), g = near.map((r) => of(r, p1)), gap = (m) => mi(m) - mi(at), y1 = V1.near.z.slice(0, 4);
    const back0 = (v) => (v < -3 ? `${n(-v, 0)}% 손실이었습니다` : v <= 3 ? '산 값으로 돌아왔습니다' : `${n(v, 0)}% 올랐습니다`);
    return [
      near.length && far.length ? `${late ? '저점 무렵이나 그 뒤에' : '저점 앞뒤 두 달 안에'} 산 ${TIMES2[near.length]} 번은 1년 뒤에 ${Math.min(...g) > 0 ? '모두 ' : ''}${Math.min(...g) < 0 ? `${s(Math.min(...g), 0)}%에서 ${s(Math.max(...g), 0)}%까지 달라졌` : `${range2(Math.min(...g), Math.max(...g), '%')} 올랐`}습니다. ${far.map((r) => { const v = of(r, p1), lose = solo.find((x) => x.nm === r.nm); return `저점보다 ${r.d}개월 먼저 산 ${r.nm}은 1년 뒤 ${n(Math.abs(v), 0)}% ${v < 0 ? '손실이었고' : '이익이었고'}, 2년 뒤에${of(r, p2) <= 3 ? '야' : ''} ${back0(of(r, p2))}${lose ? `(${nameOf2(lose.co)}만 샀다면 그때도 ${n(-lose.v, 0)}% 손실)` : ''}.`; }).join(' ')}` : '',
      far.length && V1.st === 'near' && V1.far && gap(V1.near.z) > 2 && V1.far.a.slice(0, 4) > y1 ? `이번 저점이 ${y1}년 안이면 지금은 저점보다 길어야 ${gap(V1.near.z)}개월 먼저, ${V1.far.a.slice(0, 4)}년이면 ${range2(gap(V1.far.a), gap(V1.far.z), '개월')} 먼저 사는 것이어서, 저점이 늦어지면 ${far[0].nm}과 비슷해집니다.` : '',
      `아무 달에나 샀을 때 이익이던 비율은 1년 뒤 ${n(p1.base, 0)}%, 2년 뒤 ${n(p2.base, 0)}%였습니다.`, pbrSay(),
    ].filter(Boolean).join(' ');
  },
  // 이미 산 사람: 본전까지 얼마나 올라야 하는지와, 전망대로 벌어도 그 주가가 맞는지
  duoh: () => { const {n: N, dn, up} = duoRows(), v = fromTop(); return v.every((r) => r.up > 5) ? `${+lowView().top.slice(5)}월 말에 샀다면 본전까지 ${v.map((r) => `${josa(nameOf2(r.co), '은', '는')} ${n(r.up, 0)}%`).join(', ')} 올라야 합니다` : `${B}가 더 내린 것은 ${TIMES2[N]} 번 중 ${TIMES2[dn]} 번, 저점 뒤에 더 오른 것은 ${TIMES2[up]} 번입니다`; },
  duosay: () => {
    const {n: N, dn, up} = duoRows(), v = fromTop(), y = YR(), m = +lowView().top.slice(5);
    return [dn > N / 2 && up > N / 2 ? `지난 ${TIMES2[N]} 번 가운데 ${TIMES2[dn]} 번은 저점까지 ${A}가 덜 내렸고, ${TIMES2[up]} 번은 저점 뒤 1년 동안 ${B}가 더 올랐습니다.` : '', v.every((r) => r.fair < -3) ? `증권사 전망대로 벌고 ${y.n}년부터 과거 평균만큼 번다고 보아도, 맞는 주가는 ${m}월 말보다 ${v.map((r) => `${josa(nameOf2(r.co), '은', '는')} ${n(-r.fair, 0)}%`).join(', ')} 낮습니다. ${m}월 말의 주가로 돌아가려면 그보다 많이 벌어야 합니다.` : ''].filter(Boolean).join(' ');
  },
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
const CUTNOW = {to: '2027-01-27', s1: '2027년 투자', d: '10월 28~29일, 12월 3일', t: '삼성전자와 SK하이닉스는 2027년 투자를 2026년보다 크게 늘릴 계획입니다. 낸드에서는 SK하이닉스의 솔리다임이 미국 뉴욕 공장 계획(450억 달러)을 철회했습니다.', s: [['조선비즈', 'https://biz.chosun.com/it-science/ict/2026/10/28/CGUWVPVRKFFTXNVWVNVVQ2UBOU/'], ['디일렉', 'https://www.thelec.kr/news/articleView.html?idxno=66431']]};
const cutsOf = () => CUTS.filter((r) => lowMonths().includes(r.m)), cutsAll = () => cutsOf().length === lowMonths().length;
// 지난 다섯 번의 주가 저점이 있던 달
const lowMonths = () => seqRows().old.map((r) => M.shift(r.pm, r.low));
// 이번 D램 수출가격의 고점(m1). 마지막 달의 가격이 가장 높으면 고점은 아직 확인되지 않은 것이므로, 이 사이트가 가장 가능성이 높다고 보는 경우(cases의 bear)에 가격이 가장 높은 분기(q)의 가운데 달을 m2로 함께 쓴다. 가격이 실제로 내리기 시작하면 m2는 없어지고, 그만큼 날짜가 빨라진다
const peakAt = () => { const {now} = seqRows(), q = now.up ? cases().v.find((r) => r.k === 'bear').q[0] : '', m2 = q ? im(qMid(q)) : ''; return m2 > now.pm ? {m1: now.pm, m2, q} : {m1: now.pm, m2: '', q: ''}; };
// 지난 주가 저점마다 같았던 신호가 이번에 모두 같아지는 달. 하나라도 구하지 못하거나 이미 같아졌으면 빈 글이다
const sigAt = () => { const Z = lowSig(), v = Z.live && !Z.met ? Z.left.map(nextOn) : []; return v.length && v.every(Boolean) ? v.map((r) => r.m).sort().pop() : ''; };
// 이번 주가 저점의 때에 대한 이 사이트의 판단. 홈의 답과 제목, 사이클의 날짜와 창이 모두 이 함수를 쓴다. 2027년 1월 3일에, 모니터만 본 판단과 따로 조사한 판단을 견준 뒤 화면마다 달랐던 날짜를 이 하나로 모았다.
// 지난 다섯 번을 두 가지로 센다. k는 주가 고점부터 저점까지, d는 D램 수출가격의 고점부터 주가 저점까지 걸린 달이다. 각각 크게 벌어진 곳에서 빠른 쪽과 늦은 쪽으로 나누어, k는 이번 주가 고점(top)에, d는 peakAt의 두 달에 더한다.
// near는 빠른 쪽, far는 늦은 쪽이고 a와 z는 그 가운데 가장 이른 달과 가장 늦은 달이다. 저점마다 같았던 신호가 모두 같아지는 달(sig)이 더 늦으면 near.z는 그 달이다. near.v와 far.v는 k로 나눈 사이클이고, K와 L은 k와 d를 [빠른 쪽, 늦은 쪽]으로 나눈 달의 수이다. eq는 장비 투자 신호가 꺼지는 달이고, gone은 주가 고점이던 달에서 이번 달까지의 달 수이다.
// 두 방법의 답이 크게 다르므로 한쪽만 적지 않는다. 주가 고점부터의 기간이 아직 빠른 쪽 안이면(soon. 홈의 표 첫 줄에 '지남'이 나오기 전까지) 빠른 쪽의 가능성을 더 높게 보고, 그 기간을 넘기면 어느 쪽이 더 높다고 적지 않는다. st는 저점을 지났으면 past, 빠른 쪽의 때가 남았으면 near, 지났으면 far, 둘 다 지났으면 over이다
let viewBox = null; const lowView = () => {
  const key = kstDay() + asof(); if (viewBox && viewBox.key === key) return viewBox;
  const {old, now} = seqRows(), S = M.shift, top = S(now.pm, now.q), m0 = kstDay().slice(0, 7), {m1, m2} = peakAt(), M2 = [m1, m2].filter(Boolean), R = old.map((r) => ({nm: r.nm, pk: S(r.pm, r.q), lo: S(r.pm, r.low), k: r.low - r.q, d: r.low, led: r.q < 0, fall: r.fall}));
  const halves = (f) => { const v = [...R].sort((a, z) => a[f] - z[f]), i = v.findIndex((r, j) => j && r[f] - v[j - 1][f] > 5); return i < 0 ? [v, []] : [v.slice(0, i), v.slice(i)]; }, [k1, k2] = halves('k'), [d1, d2] = halves('d'), at = (ks, ds) => [...ks.map((x) => S(top, x)), ...M2.flatMap((m) => ds.map((r) => S(m, r.d)))].sort();
  const sig = sigAt(), Z = lowSig(), eq = Z.live && !Z.met && Z.left.includes('equip') && !Z.want('equip') ? (nextOn('equip') || {}).m || '' : '', p = at([last(k1).k], d1), q = at(k2.map((r) => r.k), d2), k = now.low - now.q;
  const near = {v: k1, k: [k1[0].k, last(k1).k], a: p[0], z: sig > last(p) ? sig : last(p)}, far = q.length ? {v: k2, a: q[0], z: last(q)} : null;
  return (viewBox = {key, R, top, k, fall: now.fall, near, far, sig, eq, K: [k1, k2].map((v) => v.map((r) => r.k)), L: [d1, d2].map((v) => v.map((r) => r.d)), gone: mi(m0) - mi(top), soon: mi(m0) - mi(top) <= near.k[1], st: lowNow() ? 'past' : near.z >= m0 ? 'near' : far && far.z >= m0 ? 'far' : 'over'});
};
// '2027년 상반기까지', '2027년 안에'. 늦어질 때는 늦은 쪽의 마지막 달('2028년 9월')이며, 홈의 표에서 '늦은 쪽'에 적는 달 가운데 가장 늦은 것과 같다
const untilY = (m) => `${m.slice(0, 4)}년 ${+m.slice(5) <= 6 ? '상반기까지' : '안에'}`, lateYm = () => { const {near, far} = lowView(); return far && far.z > near.z ? ym(far.z) : ''; };
const lowAns = () => { const v = lowView(), f = lateYm(), a = untilY(v.near.z); return v.st === 'past' ? `주가는 ${ym(lowNow())}에 저점을 지났을 가능성이 높습니다` : v.st === 'near' ? (!f ? `주가 저점은 ${a} 나올 가능성이 높습니다` : v.soon ? `주가 저점은 ${a} 나올 가능성이 더 높지만, ${f}까지 늦어질 수도 있습니다` : `주가 저점은 이르면 ${a}, 늦으면 ${f}까지 나올 수 있습니다`) : v.st === 'far' ? `저점이 빨랐던 때의 기간은 지났고, 아직 저점을 지나지 않았다면 ${f}까지 나올 수 있습니다` : '주가의 하락이 과거 다섯 번보다 길어졌습니다'; };
// 장비 투자가 아직 빠르게 늘고 있을 때, 그래서 저점이 얼마나 늦어질 수 있는지
const lateBy = () => { const f = lateYm(); return lowView().st === 'near' && f ? ` 장비 투자가 계속 늘면 저점은 ${f}까지 늦어질 수 있습니다.` : ''; };
// 오래 걸린 때(2021년)와 이번이 같은 점: 미국 10년 금리가 올랐다. 두 때 모두 연준이 집계한 월평균(FRED의 GS10, 2027년 1월 3일에 확인)이며, 앞의 것은 그때의 주가 고점과 저점이던 달이고 뒤의 것은 이번 주가 고점이던 달과 가장 최근 달이다
const GS21 = {'2021-02': 1.26, '2022-12': 3.62}, rateUp = () => { const {far, top} = lowView(), f = far && far.v.length === 1 && far.v[0], p = f && GS21[f.pk], z = f && GS21[f.lo], v = D('market').filter((r) => num(r.us10)).sort(by('month')), a = (v.find((r) => r.month === top) || {}).us10, e = last(v); return p && z && num(a) ? {f, p, z, a, e: e.us10, m: e.month, on: e.us10 >= a + .2} : null; };
const longSay = () => { const r = rateUp(), t = r && `${r.f.k}개월이 걸린 ${r.f.nm}에는 주가 고점에서 저점까지 미국 10년 금리가 ${n(r.p, 2)}%에서 ${n(r.z, 2)}%로 올랐습니다`; return !r ? '' : r.on ? `${t.replace('올랐습니다', '올랐고')}, 이번에도 주가 고점 때의 ${n(r.a, 2)}%에서 ${mon(r.m)}의 ${n(r.e, 2)}%로 올랐습니다(월평균).` : `${t}(월평균).`; };
// 홈의 표: 어디서부터 세는지에 따라 이번 주가 저점이 언제인지. t는 기준, x는 지난 다섯 번의 기간이나 지금 있는 근거, v는 [빠른 쪽, 늦은 쪽]이고, cur은 이 사이트가 D램 가격의 고점으로 보는 때이다. 마지막 줄(one)은 가격이 꺾이지 않고 다시 빨라질 때이다
const turnRows = () => {
  const {m1, m2, q} = peakAt(), {top, K, L} = lowView(), m0 = kstDay().slice(0, 7), when = (m, v) => { const x = v.map((k) => M.shift(m, k)).sort(), a = x[0], e = last(x); return !a ? '–' : e < m0 ? '지남' : a < m0 ? `${ym(e)}까지` : spanYm(a, e); }, at = (m, G) => G.map((v) => when(m, v));
  const z = chipDn(), sv = srvChg(), d = lowDay(), run = last(phaseRuns()), slow = slowPast(), re = slow.filter((r) => r.up), mx = Math.max(0, ...re.map((r) => r.n)), yy = (m) => (m.slice(0, 4) === m0.slice(0, 4) || M.shift(m0, -6) <= m ? mon(m) : ym(m));
  return [
    {t: '주가 고점부터 세면', x: `지난 ${groupSay(K.flat(), '개월')}이 걸렸습니다`, v: at(top, K)},
    {t: `D램 가격이 ${yy(m1)}에 꺾였다면`, x: z ? `소비자용 계약가는 ${mon(z.m)}에 ${n(z.g)}% 내렸습니다` : '', v: at(m1, L), cur: !m2},
    m2 && {t: `D램 가격이 ${q.slice(0, 4) === m0.slice(0, 4) ? '' : `${q.slice(0, 4)}년 `}${q[5]}분기까지 오르면`, x: `이 사이트의 판단입니다${sv && sv.g > 0 ? `. 서버용 계약가는 ${mon(sv.m)}에 ${n(sv.g)}% 올랐습니다` : ''}`, v: at(m2, L), cur: true},
    m2 && run.p === '상승 둔화' && d && d[0][1] === d[1][1] && {t: 'D램 가격이 다시 빨리 오르면', x: re.length ? `과거에는 상승이 느려진 지 ${mx}개월 안에만 그랬고, 이번은 ${run.n}개월째입니다` : '', one: `종가가 가장 낮던 ${md(d[0][1])}에 지났을 수 있음`},
  ].filter(Boolean);
};
// 서버용 D램 계약가의 한 달 변화율(%)
const srvChg = () => { const q = pairOf('srv'), z = q && q.z, p = z && q.c.find((r) => r.m === M.shift(z.m, -1)); return p ? {m: z.m, g: (z.v / p.v - 1) * 100} : null; };
// 이번 하락에서 두 회사의 가장 낮은 종가. 12월 18일까지는 보도로 확인했고(2026년 11월 25일. 세계일보 https://www.segye.com/newsView/20261204512903), 그 뒤는 closes 표에서 찾는다. closes 표는 최근 70거래일만 남으므로, 보도로 확인한 값은 2027년 4월 5일까지만 쓴다
const LOW1 = {sec: [170700, '2026-11-25'], hyn: [1030000, '2026-11-25']}, lowDay = () => { const v = COS.map(([co]) => D('closes').reduce((a, r) => (num(r[co]) && r[co] < a[0] ? [r[co], r.date] : a), LOW1[co])); return kstDay() > '2027-04-05' && v.some((x, i) => x === LOW1[COS[i][0]]) ? null : v; };
// 달 a의 말에 두 회사를 같은 금액씩 사서 달 z의 말까지 두었을 때의 변화율(%). 배당은 넣지 않는다
const half2 = (a, z) => { const {px} = sigPast(), v = COS.map(([co]) => [px[co].get(a), px[co].get(z)]); return v.every((x) => x.every(num)) ? (sum(v.map(([p, q]) => q / p)) / 2 - 1) * 100 : null; };
// 저점을 지난 것을 주가로 확인한 때: 두 회사의 월말 주가가 10개월 평균보다 2% 이상 높아져 '주가' 신호가 저점 쪽으로 바뀐 달이다(기준은 신호와 같다).
// lows는 지난 저점마다 몇 달 뒤였고 그때까지 몇 % 올랐는지, all은 석 달 넘게 평균보다 낮다가 그렇게 된 모든 때이고, y1은 그 뒤 1년의 변화율이다(두 회사 평균)
const backRows = () => {
  const {side, ms} = sigPast(), S = M.shift, on = (m) => side.stock.get(m) === 1, yr = (m) => half2(m, S(m, 12)), v1 = ms.filter((m) => m >= '2011-01').map(yr).filter(num), lows = lowMonths().map((m) => { const k = Array.from({length: 18}, (_, i) => i + 1).find((i) => on(S(m, i))), z = k ? S(m, k) : null; return {m, k, z, up: z && half2(m, z), y1: z && yr(z)}; }).filter((r) => r.k);
  return {lows, base: (v1.filter((x) => x > 0).length / v1.length) * 100, all: ms.filter((m) => m >= '2011-01' && on(m) && [1, 2, 3].every((i) => side.stock.get(S(m, -i)) === -1)).map((m) => ({m, y1: yr(m)})).filter((r) => num(r.y1))};
};
const fakeSay = () => { const v = backRows().all.filter((r) => r.y1 < -20); return v.length === 1 ? `${ym(v[0].m)}에는 이렇게 된 뒤에도 1년 동안 ${n(-v[0].y1, 0)}% 더 내렸습니다.` : ''; };
// 지난 저점마다 저점 신호가 5개 이상 켜지기까지 몇 달이 걸렸는지
const lagOf = (m) => { const P1 = sigPast(); for (let i = 0; i < 18; i++) if (P1.lo(M.shift(m, i)) >= 5) return i; return null; }, lowLag = () => lowMonths().map(lagOf).filter(num);
// 지난 주가 저점마다 상태가 같았던 고점 신호(K)를 지금과 견준다. want는 그때 켜져 있었는지이다(다섯 개는 모두 켜져 있었고, 장비 투자 급증은 모두 꺼져 있었다). same은 지금도 같은 것, hold는 새 값이 없어 판단을 미룬 것, left는 아직 다른 것이다. 과거의 상태는 sigPast로 본다(월말 주가와, 그때까지 발표된 통계).
// first는 저점마다 주가가 고점을 지난 뒤 K가 처음 모두 같아진 달(m)부터 저점까지의 달의 수(k)와 두 회사 주가의 변화율(g)이고, met은 이번에 처음 모두 같아진 달이다(아직이면 빈 글). live는 주가가 아직 10개월 평균보다 낮은지이고, 아니면 지금을 저점과 견주지 않는다
let lowBox = null; const lowSig = () => {
  if (lowBox && lowBox.at === asof()) return lowBox; const {side, ms} = sigPast(), S = M.shift, L = lowMonths(), r = (k) => sigOf('고점', k), was = (k, m) => side[k].get(m) === -1, want = (k) => was(k, L[0]), K0 = PASTK.filter((k) => L.every((m) => num(side[k].get(m)) && was(k, m) === want(k))).sort((a, z) => want(z) - want(a));
  const all = (m) => K0.every((k) => was(k, m) === want(k)), {old, now} = seqRows(), hold = K0.filter((k) => r(k).wait), same = K0.filter((k) => !r(k).wait && lit(r(k)) === want(k)), left = K0.filter((k) => !hold.includes(k) && !same.includes(k)), met = ms.find((m) => m >= S(now.pm, now.q) && all(m)) || (left.length + hold.length ? '' : kstDay().slice(0, 7)), first = old.map((x, i) => { let m = S(x.pm, x.q); while (m < L[i] && !all(m)) m = S(m, 1); return {m, k: mi(L[i]) - mi(m), g: half2(m, L[i])}; });
  return (lowBox = {at: asof(), L, K: [...same, ...hold, ...left], want, same, hold, left, first, met, live: !!r('stock').on});
};
// '꺾이지 않아'와 함께 쓰는 이름, 짧은 이름
const bentOf = (k) => { const c = {dram: 'dram_px', nand: 'nand_px'}[k], m = c && last(D('monthly').filter((r) => num(r[c]))); return m ? `${mon(m.month)} ${BENT[k]}` : BENT[k]; }, BENT = {dram: 'D램 수출가격', nand: '낸드 수출가격', export: '반도체 수출', capex: '빅테크 투자', sox: '미국 반도체 주가'}, SHORT = {dram: 'D램', nand: '낸드', export: '수출', stock: '두 회사 주가', sox: '미국 반도체', equip: '장비 투자', inv: '재고', cap: '생산능력', capex: '빅테크 투자'};
// 아직 다른 신호의 이름을 상자의 제목에 모두 적을 수 있는지
const named = () => { const Z = lowSig(), up = Z.left.filter(Z.want); return up.length < 3 && up.every((k) => BENT[k]) && Z.left.every((k) => Z.want(k) || k === 'equip'); };
// 아직 다른 신호가 몇 월 통계에서 그때와 같아지는지. 아직 나오지 않은 달은 마지막 값이 이어진다고 보고 반년(장비는 1년) 안에서 찾는다. 수출은 산업통상부가 먼저 발표한 달까지 넣고(한국은행 지수와 같은 비율로 움직인다), 낸드는 다음 분기부터 계약가 전망 가운데 가장 적게 내리는 쪽을 앞 분기 평균에 곱한다.
// m은 같아지는 달, end는 값이 있는 마지막 달, f는 계산에 쓴 내린다는 전망, up은 수출이 매달 몇 %씩 늘어도 같은 달에 켜지는지이다
const nextOn = (k) => {
  const c = {dram: 'dram_px', nand: 'nand_px', export: 'semi_val', equip: 'equip'}[k]; if (!c) return null; const S = M.shift, x0 = new Map(D('monthly').filter((r) => num(r[c])).map((r) => [r.month, r[c]])), m0 = [...x0.keys()].sort().pop(); let end = m0;
  if (k === 'export') { const u = new Map(D('exports').filter((r) => num(r.usd)).map((r) => [r.month, r.usd])), q = x0.get(m0) / u.get(m0); while (num(q) && u.has(S(end, 1))) { end = S(end, 1); x0.set(end, u.get(end) * q); } }
  const run = (g) => {
    const x = new Map(x0), yoy = (m) => x.get(m) / x.get(S(m, -12)), y3 = (m) => yoy(m) + yoy(S(m, -1)) + yoy(S(m, -2)), yr = (m) => sum(Array.from({length: 12}, (_, j) => x.get(S(m, -j)))), low = {dram: (m) => yoy(m) < yoy(S(m, -3)), nand: (m) => x.get(m) < x.get(S(m, -3)), export: (m) => y3(m) < y3(S(m, -3)), equip: (m) => yr(m) <= yr(S(m, -12)) * 1.2}[k]; let f = null;
    for (let i = 1; i <= (k === 'equip' ? 12 : 6); i++) {
      const m = S(m0, i), q0 = im(Math.floor(mi(m) / 3) * 3), z = k === 'nand' && M.quarter(m) !== M.quarter(m0) && D('cforecast').find((r) => r.quarter === M.quarter(m) && num(r.nand_hi)); if (z && z.nand_hi < 0) f = f || z;
      if (!x.has(m)) x.set(m, z ? ([1, 2, 3].reduce((a, j) => a + x.get(S(q0, -j)), 0) / 3) * (1 + z.nand_hi / 100) : x.get(S(m, -1)) * (1 + g / 100)); if (low(m)) return {m, f};
    } return null;
  }, r = run(0); let up = 0; while (r && k === 'export' && up < 20 && (run(up + 1) || {}).m === r.m) up += 1; return r && {...r, end, up};
};
// 그 통계가 나오는 때. 올해가 아니면 해를 붙인다
const outAt = (m) => { const p = M.shift(m, 1); return p.slice(0, 4) === kstDay().slice(0, 4) ? mon(p) : ym(p); };
// 남은 신호가 몇 월 통계에서 같아지는지('낸드와 수출은 2월, 장비 투자는 8월 이후'). 하나라도 구하지 못하면 빈 글이다. 장비 투자는 회사들이 늘릴 계획이라, 수입이 지금 수준에 머물 때의 달을 가장 이른 때로 적는다
const leftAt = () => {
  const v = lowSig().left.map((k) => ({k, x: nextOn(k)})); if (!v.length || !v.every((r) => r.x)) return ''; const at = (m) => (m.slice(0, 4) === kstDay().slice(0, 4) ? mon(m) : ym(m)), e = v.find((r) => r.k === 'equip'), g = new Map(); v.filter((r) => r !== e).forEach((r) => g.set(r.x.m, [...(g.get(r.x.m) || []), SHORT[r.k]]));
  return [...[...g.keys()].sort().map((m) => `${josa(two2(g.get(m)), '은', '는')} ${at(m)}`), ...(e ? [`장비 투자는 ${at(e.x.m)} 이후`] : [])].join(', ');
};
const onSay = (k) => {
  const x = nextOn(k); if (!x) return k === 'equip' ? '장비 수입이 지금 수준이면 1년 안에는 꺼지지 않습니다.' : ''; const e = mon(x.end), at = (t, w) => `${outAt(x.m)} 중순에 나오는 ${mon(x.m)} ${t}에서 ${w}집니다.`;
  if (k === 'nand') { const c = nandFact(), t = c ? `${c.text} ` : ''; return `${t}${x.f ? `${t ? '' : '트렌드포스 '}전망대로 ${x.f.quarter[5]}분기 낸드 계약가가 ${range2(-x.f.nand_hi, -x.f.nand_lo, '%')} 내리면` : `수출가격이 ${e} 수준에 머물면`}, ${at('수출가격', '켜')}`; }
  return k === 'equip' ? `장비 수입이 ${e} 수준에 머물면 1년 전보다 늘어난 비율이 낮아져, ${at('통계', '꺼')} 수입이 더 늘면 그만큼 늦어집니다.` : k === 'dram' ? `D램 수출가격이 ${e} 수준에서 더 오르지 않으면 1년 전보다 오른 비율이 낮아져, ${at('수출가격', '켜')}` : `수출이 ${x.up > 2 ? `${e} 뒤로 매달 ${x.up}%씩 늘어도` : `${e} 수준에서 더 늘지 않으면`} 1년 전보다 늘어난 비율은 낮아져, ${at('통계', '켜')}`;
};
// 여섯 신호가 처음 모두 같아진 뒤 저점까지 걸린 시간과 그사이의 주가
const firstSay = () => { const Z = lowSig(), v = Z.first, a = v.filter((r) => !r.k), z = v.filter((r) => r.k), k = z.map((r) => r.k), g = z.map((r) => -r.g); return `${a.length ? `${TIMES2[a.length]} 번은 ${TIMES2[Z.K.length]} 신호가 처음 모두 같아진 달이 저점이었${z.length ? '지만, ' : '습니다.'}` : ''}${z.length ? `${TIMES2[z.length]} 번은 ${range2(Math.min(...k), Math.max(...k), '개월')} 뒤에 저점이 왔고 그사이 두 회사 주가가 평균 ${range2(Math.min(...g), Math.max(...g), '%')} 더 내렸습니다.` : ''}`; };
// 장비 수입의 1년 합계가 그 전 1년보다 늘어난 비율(%). 아직 나오지 않은 달은 마지막 값이 이어진다고 본다
const eqGrow = (m) => { const x = new Map(D('monthly').filter((r) => num(r.equip)).map((r) => [r.month, r.equip])), z = [...x.keys()].sort().pop(), yr = (k) => sum(Array.from({length: 12}, (_, j) => x.get(M.shift(k, -j)) ?? (M.shift(k, -j) > z ? x.get(z) : NaN))); return (yr(m) / yr(M.shift(m, -12)) - 1) * 100; };
// 주가 저점이 늦었던 사이클과 빨랐던 사이클이 장비 투자로 나뉘는지. on은 D램 수출가격의 고점 석 달 뒤에도 '장비 투자 급증' 신호가 켜져 있던 사이클, off는 아닌 사이클이고, on의 저점이 모두 다섯 달 넘게 늦었고 저점 때에는 늘 신호가 꺼져 있었을 때만 돌려준다. now는 이번에도 고점 석 달 뒤에 켜져 있는지(아직이면 수입이 지금 수준일 때)이다.
// 2010년 8월은 hist.json에 2008년 값이 없어, 한국은행 통계에서 따로 구한 그해 7월의 증가율(+211%)로 판단해 적어 둔다
const eqSplit = () => {
  const {side} = sigPast(), S = M.shift, {old, now} = seqRows(), on = old.filter((r) => { const m = S(r.pm, 3); return m === '2010-08' || side.equip.get(m) === -1; }), off = old.filter((r) => !on.includes(r)), w = (v) => v.map((r) => r.low);
  return on.length && off.length && Math.min(...w(on)) > Math.max(...w(off)) + 5 && lowMonths().every((m) => side.equip.get(m) !== -1) ? {on, off, now: eqGrow(S(now.pm, 2)) > 20} : null;
};
// 창 '과거 주가 저점과 비교'에 적는 이번 저점의 때. [제목, 설명]. 제목은 홈과 같은 판단(lowAns)이고, 설명에는 늦은 쪽의 근거인 장비 투자와 그 한계를 함께 적는다
const lowWhen = () => {
  const v = lowView(), e = v.st === 'past' ? null : eqSplit(), nm = (x) => two2(x.map((r) => r.nm)), after = v.R.filter((r) => !r.led && e && e.on.some((x) => x.nm === r.nm));
  return [lowAns(), [`주가가 고점이던 달부터 세면 지난 저점까지 ${groupSay(v.R.map((r) => r.k), '개월')}이 걸렸습니다.`, e && e.now ? `늦은 쪽의 근거는 장비 투자입니다. D램 가격의 고점 석 달 뒤에도 장비 투자가 빠르게 늘던 ${nm(e.on)}은 그 고점에서 ${range2(Math.min(...e.on.map((r) => r.low)), Math.max(...e.on.map((r) => r.low)), '개월')} 뒤가 저점이었고, 이번에도 빠르게 늘고 있습니다.${after.length ? ` 다만 ${nm(after)}은 주가가 D램 가격보다 늦게 꺾여 이번과 순서가 다릅니다.` : ''}` : ''].filter(Boolean).join(' ')];
};
// 과거 이맘때 샀다면: 산 달은 주가가 고점이던 달에서 k달 뒤이고, k는 이번 주가 고점 뒤로 다 지난 달의 수이다(2027년 1월 3일에 D램 수출가격의 고점 기준에서 바꾸었다. 이번에는 주가가 먼저 꺾였고, D램 가격은 아직 고점이 확인되지 않았기 때문이다).
// buy의 d는 산 달에서 그때의 주가 저점까지 남은 달이다(저점 뒤에 샀으면 0보다 작다). back은 1년 뒤와 2년 뒤의 변화율과 2010년 이후 아무 달에나 샀을 때 오른 비율(base), low는 2년 안에 가장 낮았을 때이다. solo는 한 회사만 샀을 때 2년 뒤에도 손실이던 것이다(co는 회사, m은 산 달)
let heldBox = null; const heldRows = () => {
  const key = kstDay() + asof(); if (heldBox && heldBox.key === key) return heldBox; const S = M.shift, {ms, px} = sigPast(), V1 = lowView(), at = S(kstDay().slice(0, 7), -1), k = Math.max(1, mi(at) - mi(V1.top)), buy = V1.R.map((r) => { const m = S(r.pk, k); return {nm: r.nm, m, d: mi(r.lo) - mi(m)}; });
  const back = [12, 24].map((h) => { const all = ms.filter((m) => m >= '2010-01').map((m) => half2(m, S(m, h))).filter(num); return {h, v: buy.map((r) => ({nm: r.nm, v: half2(r.m, S(r.m, h))})).filter((r) => num(r.v)), base: (all.filter((x) => x > 0).length / all.length) * 100}; });
  const low = buy.map((r) => Array.from({length: 25}, (_, i) => ({nm: r.nm, v: half2(r.m, S(r.m, i))})).filter((x) => num(x.v)).reduce((a, x) => (x.v < a.v ? x : a)));
  return (heldBox = {key, k, at, buy, back, low, solo: COS.flatMap(([co]) => buy.map(({nm, m}) => ({co, nm, m, v: (px[co].get(S(m, 24)) / px[co].get(m) - 1) * 100})).filter((r) => r.v < 0))});
};
// 지금 순자산으로 본 PBR이 두 회사 모두 과거의 상위 25%에 들 때, 그때 산 주식의 1년 뒤 기록(주가 화면의 창과 같은 자료)
const pbrSay = () => { const h = D('pbr_return').find((r) => r.key === 'high'), on = COS.every(([co]) => { const r = one('pbr_stat', (x) => x.co === co); return r && r.now >= r.q3; }), f = (v) => `${s(v, 0)}%`; return h && on ? `지금처럼 후행 PBR이 과거의 상위 25%일 때 샀다면, 1년 뒤 변화율의 중앙값은 ${A} ${f(h.sec_med)}, ${B} ${f(h.hyn_med)}였습니다.` : ''; };
// 주가가 고점이던 달 말에 산 사람: 본전까지 올라야 하는 폭(up)과, 증권사 전망대로 벌고 그 뒤에는 과거 평균만큼 번다고 볼 때의 주가가 산 값보다 몇 % 높은지(fair)
const fromTop = () => { const {top} = lowView(), mo = D('monthly').find((r) => r.month === top), c = cases().v.find((r) => r.k === 'cons').r; return c.map((r) => ({co: r.co, up: (mo[r.co] / r.now - 1) * 100, fair: (r.px / mo[r.co] - 1) * 100})); };
// 두 회사를 나누어 본 지난 다섯 번: 주가 고점이던 달 말에서 저점이던 달 말까지 내린 폭(dn), 저점 뒤 1년(y1), 고점에 산 사람이 본전을 찾기까지 걸린 달의 수(back). dn과 up은 SK하이닉스가 더 내리고 더 오른 횟수이다
let duoBox = null; const duoRows = () => {
  if (duoBox && duoBox.at === asof()) return duoBox; const {px} = sigPast(), S = M.shift, {R, top, k} = lowView();
  const v = COS.map(([co]) => R.map((r) => { const p = px[co], a = p.get(r.pk), z = p.get(r.lo); let i = r.k + 1; while (p.has(S(r.pk, i)) && p.get(S(r.pk, i)) < a) i += 1; return {dn: (z / a - 1) * 100, y1: (p.get(S(r.lo, 12)) / z - 1) * 100, back: p.has(S(r.pk, i)) ? i : null}; }));
  return (duoBox = {at: asof(), v, n: R.length, now: COS.map(([co]) => (px[co].get(S(top, k)) / px[co].get(top) - 1) * 100), dn: R.filter((_, i) => v[1][i].dn < v[0][i].dn).length, up: R.filter((_, i) => v[1][i].y1 > v[0][i].y1).length});
};
// 이익이 가장 적던 분기가 끝났을 때 주가가 이미 얼마나 올라 있었는지. 저점을 지난 것이 확인되면 적지 않는다
const lateSay = () => { const v = ahead(), d = v.map((r) => r.dbot); return lowNow() || v.length < 2 || Math.min(...d) < 5 ? '' : `최근 ${TIMES2[v.length]} 번은 ${B}의 이익이 가장 적던 분기가 끝났을 때 주가가 이미 저점보다 ${range2(Math.min(...d), Math.max(...d), '%')} 올라 있었습니다.`; };
// 과거에 D램 가격이 고점이던 달에 이미 재고가 출하보다 빨리 늘고 있었는지(at), 아니면 고점을 지나고 몇 달 안에 그렇게 되었는지(aft). 반년 안에 그렇게 되지 않은 때는 적지 않는다
const invAt = () => { const iv = new Map(D('inventory').map((r) => [r.month, r.gap])), v = cyc('hyn').slice(0, -1).filter((r) => iv.has(r.pm)), at = v.filter((r) => iv.get(r.pm) > 0), aft = v.filter((r) => !(iv.get(r.pm) > 0)).flatMap((r) => { const k = [1, 2, 3, 4, 5, 6].find((i) => iv.get(M.shift(r.pm, i)) > 0); return k ? [{nm: r.nm, k}] : []; }), ks = aft.map((r) => r.k); return [at.length && `D램 가격이 고점이던 달에 이미 이랬던 때는 지난 ${TIMES2[v.length]} 번 가운데 ${two2(at.map((r) => r.nm))}${at.length === 1 ? '뿐' : ''}이었${at.length === 1 ? `고, 그 뒤 가격이 ${n(-at[0].dn, 0)}% 내렸습니다.` : '습니다.'}`, aft.length && `${two2(aft.map((r) => r.nm))}에는 고점을 지나고 ${range2(Math.min(...ks), Math.max(...ks), '개월')} 뒤에 이렇게 되었습니다.`].filter(Boolean).join(' '); };
Object.assign(T, {invpast: () => { const v = D('inventory'), L = v.slice(); let k = 0; while (L.length && L[L.length - 1].gap > 0) { k++; L.pop(); } const c = ['', '한', '두', '석', '넉', '다섯', '여섯', '일곱', '여덟', '아홉', '열', '열한', '열두'][k] || String(k); return `${k ? `이번에는 ${ym(v[v.length - k].month)}부터 ${c} 달째입니다. ` : ''}${invAt()}`; }});
// 메모리 회사가 투자나 생산을 줄인다는 새 발표. 자동 갱신이 supply 표에 id가 cut-으로 시작하는 줄로 넣는다
const cutNew = () => D('supply').filter((r) => /^cut-/.test(r.id) && Date.parse(asof()) - Date.parse(r.asof) <= 200 * 864e5).sort(by('asof')).pop();
// 과거에 주가가 저점을 지날 무렵 나오던 변화를 나오던 순서로 적고, 지금 나왔는지 본다. 앞의 넷은 가격이 내린 뒤에 저점이 온 때이고(지난 다섯 번 모두), 마지막(g)은 가격이 내리지 않고 다시 빨라진 때이다.
// sign은 다시 오를 신호로 세는 것이다(D램 가격 하락은 저점의 조건일 뿐이라 세지 않는다). on이 null이면 새로 확인하지 못한 것이다
const turnList = () => {
  const c = one('phase_now'), d3 = last(D('cycle')), st = sigOf('고점', 'stock'), lo = pastOn('저점'), cut = cutNew(), old1 = kstDay() > CUTNOW.to, {off, ms} = sigPast(), gap = off(last(ms)), {old} = seqRows(), span1 = (v, w) => `저점 ${range2(Math.min(...v), Math.max(...v), `개월 ${w}`)}`, slow = slowPast(), re = slow.filter((r) => r.up);
  return [
    {k: 'fall', w: span1(old.map((r) => r.low), '전'), t: 'D램 수출가격이 내립니다', on: c.phase.startsWith('하락'), now: `${s(d3.chg3, 0)}%`, sub: `${mon(d3.month)}까지 석 달`},
    {k: 'cut', sign: 1, w: '저점 앞뒤 3개월', t: '회사가 투자나 생산을 줄입니다', on: cut ? true : old1 ? null : false, now: cut ? '줄임' : old1 ? '확인 필요' : '늘릴 계획', sub: cut ? `${md(cut.asof)} ${cut.item}` : old1 ? '새 투자 계획' : CUTNOW.s1},
    {k: 'avg', sign: 1, w: span1(backRows().lows.map((r) => r.k), '뒤'), t: '주가가 10개월 평균을 넘습니다', on: !st || st.wait ? null : !st.on, now: `${n(Math.abs(gap), 0)}% ${gap < 0 ? '낮음' : '높음'}`, sub: '평균보다'},
    {k: 'sig', sign: 1, w: span1(lowLag(), '뒤'), t: '저점 신호가 5개 이상 켜집니다', on: lo >= 5, now: `${lo}개`, sub: `${PASTK.length}개 가운데`},
    {k: 'up', g: 1, w: `둔화된 ${slow.length}번 중 ${re.length}번, ${Math.max(...re.map((r) => r.n))}개월 안`, t: '가격 상승이 다시 빨라집니다', on: c.phase === '상승 가속', now: c.phase, sub: `${c.run}개월째`},
  ];
};
Object.assign(V, {
  // 지난 주가 저점마다 상태가 같았던 신호와 지금. 칠한 칸이 켜진 것이고, 지금은 오른쪽에 떼어 적는다. 지금도 같은 것과 아직 다른 것을 나누어 놓는다
  siglow(box) {
    const Z = lowSig(), th = (t, c, o) => E('th', {scope: 'col', class: c || null, ...o}, t), cell = (on, t) => E('i', on ? 'on' : '', t || (on ? '켜짐' : '꺼짐'));
    const row = (k) => { const r = sigOf('고점', k); return E('tr', '', E('th', {scope: 'row'}, nameSig(k), sm(wordOf(r))), Z.L.map(() => E('td', '', cell(Z.want(k)))), E('td', 'now', cell(lit(r), r.wait ? '확인 중' : ''))); }, grp = (t, v) => (v.length ? [E('tr', 'lwg', E('th', {colspan: Z.L.length + 2, scope: 'colgroup'}, t)), ...v.map(row)] : []);
    box.replaceChildren(E('table', 'lwx', E('thead', '', E('tr', '', E('td', {rowspan: 2}), th('주가 저점', 'lwp', {colspan: Z.L.length, scope: 'colgroup'}), th('지금', 'now', {rowspan: 2})), E('tr', '', Z.L.map((m) => th([m.slice(0, 4), E('span', 'sr', '년 '), E('br'), mon(m)])))), E('tbody', '', grp('지금도 그때와 같은 신호', Z.same), grp('새 값을 기다리는 신호', Z.hold), grp(Z.live && !Z.met ? '아직 그때와 다른 신호' : '지금은 그때와 다른 신호', Z.left))));
  },
  // 아직 다른 신호마다 지금 값과 몇 월 통계에서 같아질 수 있는지, 그 아래에는 이번 저점의 때
  sigleft(box) {
    const Z = lowSig(), at = Z.met ? '' : leftAt(), v = [...(Z.met ? [] : Z.left), ...Z.hold]; if (!Z.live) { box.replaceChildren(); return; } const [h, t] = lowWhen();
    box.replaceChildren(E('div', 'stackv', v.length ? E('div', '', E('h3', 'big3', at ? `${at}의 통계에서 그때와 같아질 가능성이 높습니다` : '아직 남은 신호'), E('div', 'lwl', v.map((x) => { const r = sigOf('고점', x); return E('div', '', E('p', 'cn', b(r.name.replace(SIG[x].n, nameSig(x))), E('span', `lamp${lit(r) ? ' on' : ''}`, r.wait ? '확인 중' : r.on ? '켜짐' : '꺼짐')), E('p', 'cvv', sigVal(r)), E('p', 'cr', r.wait ? '새 값이 나오면 다시 판단합니다.' : onSay(x) || `켜지는 기준: ${ruleOf(r)}`)); })), E('p', 'note', firstSay())) : '', E('div', '', E('h3', 'big3', h), E('p', 'd', Z.met ? `${firstSay()} ${t}` : t))));
  },
  // 홈: 어떻게 되면 저점이 언제인지. 저점을 지난 뒤에는 지난 저점들과 그 뒤 1년의 변화율을 적는다
  lows(box) {
    const v = lowView(); if (v.st === 'past') { box.replaceChildren(table([['주가 저점'], ['고점에서', 'r'], ['저점 뒤 1년', 'r']], v.R.map((r) => [ym(r.lo), P(r.fall, 0), P(half2(r.lo, M.shift(r.lo, 12)), 0)]), {cls: 'hld', w: [40, 30, 30]})); return; }
    box.replaceChildren(table([['이번 주가 저점'], ['빠른 쪽', 'r'], ['늦은 쪽', 'r']], turnRows().map((r) => ({c: r.cur ? 'cur' : '', k: [[b(r.t), r.x ? sm(r.x) : ''], ...(r.one ? [{span: 2, v: r.one}] : r.v)]})), {cls: 'hld lwb', w: [48, 26, 26]}));
  },
});
Object.assign(V, {
  // 홈: 과거 이맘때 샀을 때의 결과를 해마다 한 줄로 적는다
  held(box) {
    const {buy, back, low} = heldRows(), v = (L, nm) => { const r = L.find((x) => x.nm === nm); return r ? P(r.v, 0) : sm('아직'); };
    box.replaceChildren(table([['산 때'], ['2년 안의 최저', 'r'], ...back.map((r) => [`${r.h / 12}년 뒤`, 'r'])], buy.map((r) => [[ym(r.m), sm(r.d ? `저점 ${Math.abs(r.d)}개월 ${r.d > 0 ? '전' : '뒤'}` : '저점이던 달')], v(low, r.nm), ...back.map((q) => v(q.v, r.nm))]), {cls: 'hld', w: [32, 26, 21, 21]}));
  },
  // 홈: 두 회사를 나란히 견준 지난 다섯 번과 이번
  duo(box) {
    const {v, now} = duoRows(), rg = (k, f) => v.map((L) => { const x = L.map((r) => r[k]).filter(num); return f(Math.min(...x), Math.max(...x)); }), pc2 = (a, z) => (z < 0 ? E('span', 'dn', `−${n(-z, 0)}~−${n(-a, 0)}%`) : a > 0 ? E('span', 'up', `+${range2(a, z, '%')}`) : [P(a, 0), '~', P(z, 0)]);
    box.replaceChildren(table([['지난 다섯 번'], ...COS.map(([co]) => [coName(co), 'r'])], [['고점에서 저점까지', ...rg('dn', pc2)], {c: 'cur', k: [[b('이번'), sm(`${mon(M.shift(lowView().top, lowView().k))} 말까지`)], ...now.map((x) => P(x, 0))]}, ['저점 뒤 1년', ...rg('y1', pc2)], [['본전까지', sm('고점 달 말에 산 뒤')], ...rg('back', (a, z) => range2(a, z, '개월'))]], {cls: 'hld', w: [36, 32, 32]}));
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
// 지금 주가가 되려면 2029년부터 메모리 가격이 몇 % 낮아야 하는지(두 회사). 과거의 하락은 고점에서 저점까지 잰 것이므로, 이번에도 그 경우의 가격이 가장 높은 분기(q)에서 잰다(2027년 1월 3일에 2026년 3분기 기준에서 바꾸었다).
// 이 사이트가 가장 가능성이 높다고 보는 경우(cases의 bear)로 센다. roe와 calm은 같은 경우에 과거 평균만큼, 호황 전의 해만큼 버는 가격이고, soft는 전망이 끝나는 해까지 증권사 전망대로 벌 때 지금 주가가 되는 가격이다
let fallBox = null; const priced = () => {
  if (fallBox && fallBox.at === asof()) return fallBox; const o = START(), P = presets(), C1 = cases(), calm = P.late.find((r) => r.k === 'calm').v, pick1 = (k) => C1.v.find((x) => x.k === k);
  const at = (k) => { const o1 = {...o, ...P.near.find((x) => x.k === k).o}, top = Math.max(...road(o1).map((r) => r[1])); return (co, ni) => 100 - (levelOf(co, o1, ni) / top) * 100; }, f = at('bear'), f0 = at('cons'), L = pick1('bear').r.map((r) => ({co: r.co, v: f(r.co, r.need), roe: f(r.co, r.roe), calm: f(r.co, calm[r.co])})), v = L.map((r) => r.v), mid = sum(v) / 2, near = Math.abs(v[0] - v[1]) <= 5, rg = (k) => [Math.min(...L.map((r) => r[k])), Math.max(...L.map((r) => r[k]))];
  return (fallBox = {at: asof(), L, mid, near, lo: near ? mid : Math.min(...v), hi: near ? mid : Math.max(...v), q: pick1('bear').q[0], roe: rg('roe'), calm: rg('calm'), soft: sum(pick1('cons').r.map((r) => f0(r.co, r.need))) / 2});
};
// 과거의 순서를 이번 D램 가격의 고점에 맞추어 날짜로 옮긴다. 고점이 아직 확인되지 않았으면 이 사이트가 고점으로 보는 분기(peakAt의 m2)에 맞춘다. 주가 저점은 이번 주가 고점에 맞춘 것(low)과 D램 가격의 고점에 맞춘 것(low2)을 모두 둔다. 두 답이 크게 다르기 때문이다. x는 달의 번호(mi)이고, 분기로만 아는 것은 그 분기의 가운데 달에 놓는다
const qMid = (q) => mi(`${q.slice(0, 4)}-${String(q[5] * 3 - 1).padStart(2, '0')}`), qGap = (a, z) => (+z.slice(0, 4) - +a.slice(0, 4)) * 4 + (+z[5] - +a[5]);
const whenRows = () => {
  const L = cyc('hyn'), now = last(L), old = L.slice(0, -1), {m1, m2} = peakAt(), m0 = mi(m2 || m1), q0 = M.quarter(m2 || m1), nm = (r) => r.nm.slice(2, 4);
  const qs = (k) => { const g = old.map((r) => qGap(M.quarter(r.pm), r[k])), a = Math.min(...g), z = Math.max(...g); return {v: old.map((r, i) => ({nm: nm(r), x: qMid(M.step(q0, g[i])), q: M.step(q0, g[i])})), a: M.step(q0, a), z: M.step(q0, z), g: [a, z], q: 1}; }, ms = (f, b0 = m0) => { const g = old.map((r) => f(r)), a = Math.min(...g), z = Math.max(...g); return {v: old.map((r, i) => ({nm: nm(r), x: b0 + g[i]})), a: im(b0 + a), z: im(b0 + z), g: [a, z]}; };
  return [{k: 'top', t: `${B} 이익 고점`, c: C.b, ...qs('top')}, {k: 'low', t: '주가 저점: 주가 기준', c: 'var(--two)', ...ms((r) => r.low - r.q, mi(now.pm) + now.q)}, {k: 'low2', t: '주가 저점: D램 기준', c: 'var(--two)', ...ms((r) => r.low)}, {k: 'bot', t: `${B} 이익 저점`, c: C.b, ...qs('bot')}, {k: 'px', t: 'D램 가격 저점', c: 'var(--d3)', ...ms((r) => r.t)}];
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
  const L = cyc('hyn'), now = last(L), old = L.slice(0, -1), N = TIMES2[old.length], out = [], rg = (v, d = 0) => `${n(Math.min(...v), d)}~${n(Math.max(...v), d)}`;
  const e0 = old.map((r) => -r.fall), e1 = -now.fall;
  if (e1 > Math.max(...e0) + 5) out.push({id: 'px', g: 1, t: `주가가 이미 지난 ${N} 번보다 많이 내렸습니다`, a: `${rg(e0)}%`, z: `${n(e1, 0)}%`, p: `두 회사의 월말 주가가 고점에서 내린 폭입니다. ${now.dn > -.5 ? '다만 D램 수출가격은 아직 내리지 않았습니다.' : `D램 수출가격은 고점보다 ${n(-now.dn, 0)}% 내렸습니다.`}`});
  const pe = D('peers').find((r) => r.id === 'hyn'), m0 = Object.values(OPM5);
  if (pe && pe.opm > Math.max(...m0)) out.push({id: 'opm', g: 1, t: '가격이 크게 내려도 적자가 되기 어렵습니다', a: `${rg(m0)}%`, z: `${n(pe.opm, 0)}%`, p: `${B}의 이익이 가장 많던 분기의 영업이익률입니다. 비용이 그대로면 가격이 ${n(pe.opm, 0)}% 내려야 이익이 없어집니다.`});
  const lt = D('lta').find((r) => r.id === 'hyn'), lv = lt && /(\d{4})년과 (\d{4})년 생산능력의 (\d+)% 이상/.exec(lt.volume || '');
  if (lv) out.push({id: 'lta', g: 1, t: '팔 물량의 절반 이상을 미리 계약했습니다', a: '분기마다 계약', z: `${lv[3]}% 이상`, p: `${B}의 ${lv[1]}~${lv[2]}년 생산능력 가운데 장기계약의 몫입니다(보도). ${/하한 가격/.test((D('lta').find((r) => r.id === 'sec') || {}).price || '') ? `${A}는 범용 제품의 장기계약에 하한 가격을 두었습니다.` : '가격은 정한 범위 안에서 움직입니다.'}`});
  const iv = new Map(D('inventory').map((r) => [r.month, r.gap])), g0 = old.map((r) => ({nm: r.nm, v: iv.get(r.pm), dn: r.dn})).filter((r) => num(r.v)), g1 = one('inventory_now'), plus = g0.filter((r) => r.v > 0);
  if (g1.gap > 0 && plus.length === 1) out.push({id: 'inv', g: -1, t: '재고가 벌써 출하보다 빨리 늘고 있습니다', a: `${TIMES2[g0.length - 1]} 번은 느렸음`, z: `${n(g1.gap, 0)}%p 빠름`, p: `D램 가격이 고점일 때 이랬던 때는 ${plus[0].nm}뿐이었고, 그 뒤 가격이 ${n(-plus[0].dn, 0)}% 내렸습니다.`});
  const c1 = cutNew(), fresh = kstDay() <= CUTNOW.to;
  if (cutsAll() && !c1 && fresh) out.push({id: 'cut', g: -1, t: '두 회사가 투자를 크게 늘릴 계획입니다', a: `${N} 번 모두 축소`, z: '2027년 확대', p: '과거에는 월말 주가의 저점 앞뒤 석 달 안에 메모리 회사가 투자나 생산을 줄인다고 밝혔습니다. 이번에는 낸드를 만드는 솔리다임이 미국 공장 계획을 철회했습니다.'});
  if (cutsAll() && c1) out.push({id: 'cut', g: 1, t: '투자나 생산을 줄이겠다는 발표가 나왔습니다', a: `${N} 번 모두 축소`, z: '축소 발표', p: `${md(c1.asof)}: ${c1.detail} 지난 ${N} 번의 주가 저점은 모두 이런 발표 앞뒤 석 달 안에 있었습니다.`});
  const cx = D('share').filter((r) => r.product === 'dram' && num(r.cxmt)).sort(by('quarter')).pop();
  if (cx && cx.cxmt >= 5) out.push({id: 'cxmt', g: -1, t: '중국 CXMT가 네 번째로 큰 D램 회사가 되었습니다', a: '1% 미만', z: `${n(cx.cxmt, 0)}%`, p: `D램 매출 점유율이며 과거의 값은 2023년입니다. 세 회사가 생산을 줄여도 공급이 덜 줄어듭니다.`});
  return out;
};
Object.assign(T, {
  // ----- 맨 위: 지금 주가에 담긴 가격 하락 -----
  fallh: () => { const p = priced(); return p.lo < 3 ? '지금 주가에는 메모리 가격의 하락이 담겨 있지 않습니다' : `지금 주가는 메모리 가격이 고점보다 약 ${range2(p.lo, p.hi, '%')} 낮은 채로 이어진다고 본 값입니다`; },
  fallsay: () => {
    const p = priced(), L = cyc('hyn'), old = L.slice(0, -1), deep = old.filter((r) => -r.dn > p.mid), k = old.length - deep.length, N = TIMES2[old.length];
    if (p.lo < 3) { const y = YR(), v = old.map((r) => -r.dn); return `두 회사가 ${y.z}년까지 증권사 전망대로 벌고, 그 뒤에도 메모리 가격이 고점보다 낮아지지 않아야 지금 주가가 됩니다. 지난 ${N} 번은 가격이 고점에서 ${n(Math.min(...v), 0)}~${n(Math.max(...v), 0)}% 내렸습니다.`; }
    const past = !deep.length ? `지난 ${N} 번의 하락은 모두 이보다 작았습니다.` : !k ? `지난 ${N} 번의 하락은 모두 이보다 컸습니다.` : `지난 ${N} 번 가운데 이보다 많이 내린 때는 ${deep.map((r) => `${r.nm}(${n(-r.dn, 0)}%)`).join(', ')}${deep.length === 1 ? '뿐' : ''}입니다.`;
    return `${past} ${YR().n}년부터의 가격이 이보다 높으면 주가가 지나치게 내린 것이고, 낮으면 덜 내린 것입니다.`;
  },
  fallcap: () => { const p = priced(), y = YR(), bar = '과거의 막대는 D램 수출가격이 고점에서 저점까지 내린 폭입니다.'; return p.lo < 3 ? bar : `이 사이트의 판단대로 가격이 ${Q(p.q)}에 가장 높았다가 내리고, ${y.n}년부터 그 고점보다 ${n(p.mid, 0)}% 낮은 가격이 이어진다고 볼 때입니다.${Math.abs(p.soft - p.mid) >= 1 ? ` ${y.z}년까지 증권사 전망대로 번다면 ${n(p.soft, 0)}%까지 내려야 지금 주가가 됩니다.` : ''} ${bar}`; },
  // ----- 고점과 저점 때의 이익 -----
  seqh: () => { const k = ahead().length; return k > 1 ? `최근 ${TIMES2[k]} 번은 주가가 이익보다 먼저 내리고 먼저 올랐습니다` : '주가와 이익 가운데 먼저 움직인 쪽은 사이클마다 달랐습니다'; },
  sequnit: () => '막대는 분기 영업이익(조 원)이고, 색칠한 막대가 주가 고점과 저점 때입니다. 왼쪽의 주가는 주가 고점에서 저점까지, 이익은 이익이 가장 많던 분기에서 가장 적던 분기까지의 변화입니다.',
  seqsay: () => {
    const v = ahead(), now = last(cyc('hyn')), f = (k) => v.map((r) => Math.abs(r[k])), rg = (x) => range2(Math.round(Math.min(...x)), Math.round(Math.max(...x)), '%');
    return `메모리가 주력인 ${B}의 이익이 가장 많던 분기 말에 주가는 이미 고점보다 평균 ${rg(f('dtop'))} 낮았고, 이익이 가장 적던 분기 말에는 이미 저점보다 ${rg(f('dbot'))} 높았습니다. ${now.more ? (now.fall < -10 ? `이번에도 이익은 늘고 있는데 두 회사 주가는 이미 고점보다 평균 ${n(-now.fall, 0)}% 내렸습니다.` : '지금은 이익이 늘고 있고 주가도 고점에 가깝습니다.') : '이번에는 이익도 줄기 시작했습니다.'}`;
  },
  // ----- 과거의 순서를 옮긴 날짜 -----
  whenh: () => lowAns(),
  whenunit: () => { const v = lowView(), {m1, m2, q} = peakAt(); return `주가 저점의 ‘주가 기준’은 ${ym(v.top)}의 주가 고점부터 센 것이고, 나머지는 D램 수출가격이 ${m2 ? `${Q(q)}에 가장 높을 것으로 보고` : `${ym(m1)}에 고점이었다고 보고`} 셌습니다. 점 하나가 과거의 한 번입니다.`; },
  // ----- 이번에 다른 점 -----
  difh: () => { const v = difs(), a = v.some((r) => r.id === 'opm'), z = v.some((r) => r.id === 'cut' && r.g < 0); return a && z ? '이번에는 적자까지 갈 가능성은 작지만, 하락이 길어질 수 있습니다' : a ? '이번에는 가격이 크게 내려도 적자까지 갈 가능성이 작습니다' : '이번에는 이런 점이 과거와 다릅니다'; },
  difunit: () => '지난 다섯 번과 견준 것이며, 제목은 이 사이트의 판단입니다.',
});
Object.assign(V, {
  // 지난 다섯 번의 D램 가격 하락과 지금 주가에 담긴 하락. 점선은 지금 주가에 담긴 폭이다. 이익은 여기에 적지 않는다(바로 아래 상자에 두 회사의 값이 있다)
  falls(box) {
    const p = priced(), rh = box.clientWidth >= 480 ? 46 : 35, top = 32, lw = 82, hh = rh + 16, both = p.L.every((r) => Math.round(r.v) === Math.round(p.mid)) ? '두 회사 모두' : '두 회사 평균', R = [...cyc('hyn').slice(0, -1).map((r) => ({nm: r.nm, v: -r.dn, tip: [['D램 수출가격', `${ym(r.pm)}부터 ${r.t}개월 동안 ${s(r.dn, 0)}%`]]})), {nm: '지금 주가', v: Math.max(0, p.mid), hot: 1, none: p.lo < 3, tip: [...p.L.map((r) => [nameOf2(r.co), `약 ${n(r.v, 0)}% 내리는 경우`]), [`${YR().z}년까지 전망대로 벌면`, `약 ${n(p.soft, 0)}%`]]}];
    const yL = top + (R.length - 1) * rh, f = frame(box, yL + hh + 2, R.map((r) => `${r.nm}${r.hot ? `(${both})` : ''} ${n(r.v, 0)}% 하락`).join('. ')), mx = Math.max(84, ...R.map((r) => r.v)), X = (v) => lw + (v / mx) * (f.w - lw - 54), xn = X(last(R).v);
    f.g.append(text(lw, 14, '메모리 가격이 내린 폭', 'start'), G('rect', {x: 0, y: yL, width: f.w, height: hh, rx: 10, style: 'fill:rgb(255 255 255/.1)'}), G('line', {x1: xn, x2: xn, y1: top - 6, y2: yL + hh / 2 - 9, style: 'stroke:var(--down);stroke-width:1.6;stroke-dasharray:3 4'}));
    R.forEach((r, i) => {
      const h = r.hot ? hh : rh, y = top + i * rh + h / 2, w = Math.max(0, X(r.v) - lw - 4).toFixed(1), e = G('rect', {x: 0, y: y - h / 2, width: f.w, height: h, style: 'fill:transparent'});
      f.g.append(text(r.hot ? 10 : 0, r.hot ? y - 4 : y + 5, r.nm, 'start', 'k'), r.hot ? text(10, y + 14, both, 'start') : '', G('path', {d: `M${lw} ${y - 9}h${w}a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4h-${w}z`, style: `fill:${r.hot ? 'var(--down)' : 'var(--g4)'}`}), r.hot ? '' : G('rect', {x: X(r.v) + 5, y: y - 9, width: tw(`−${n(r.v, 0)}%`) + 7, height: 18, style: 'fill:var(--paper)'}), text(X(r.v) + 8, y + 5, r.none ? '없음' : `−${n(r.v, 0)}%`, 'start', 'k'));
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
    const g = E('div', ''); box.replaceChildren(chooser(box, 'seq', '회사', COS.map(([co, nm]) => [co, nm]), 'seqco'), leg, g); one1(pick.seqco, g);
  },
  // 과거의 순서를 이번 날짜로 옮긴 점
  whenline(box) {
    const R = whenRows(), now = last(cyc('hyn')), rh = 52, top = 26, all = R.flatMap((r) => r.v.map((x) => x.x)), t0 = mi(kstDay().slice(0, 7)) + (+kstDay().slice(8) - 1) / 30, x0 = Math.min(mi(now.pm), t0) - 2.6, x1 = Math.max(...all) + 1.4, f = frame(box, top + R.length * rh, R.map((r) => `${r.t}: ${spanOf(r)}`).join('. ')), X = (m) => 7 + ((m - x0) / (x1 - x0)) * (f.w - 14), yE = top + R.length * rh - 6;
    let e0 = 0; for (let y = Math.ceil(x0 / 12); y * 12 < x1; y++) { const t = `${y}년`, x = Math.min(X(y * 12) + 5, f.w - tw(t)); f.g.append(G('line', {x1: X(y * 12), x2: X(y * 12), y1: top - 6, y2: yE, class: 'gl'}), x >= e0 + 10 ? text(x, 14, t, 'start') : ''); e0 = x + tw(t); }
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
    const R = whenRows(), N = TIMES2[seqRows().old.length], y = YR(), top1 = R.find((r) => r.k === 'top'), z = chipDn(), sv = srvChg(), P1 = sigPast(), off = P1.off(last(P1.ms)), ok = FIRST.filter((r) => r.down).length, v = lowView(), {m1, m2, q} = peakAt(), long1 = v.st === 'past' ? '' : longSay(), out = [];
    const nx = M.shift(one('phase_now').month, 1), cf = D('cforecast').filter((r) => r.quarter >= M.quarter(kstDay().slice(0, 7)) && num(r.dram_lo) && r.dram_lo > 0).sort(by('quarter'))[0], ops = [y.a, y.z].map((p) => (one('cons', (r) => r.co === 'hyn' && r.period === String(p)) || {}).op);
    if (m2) out.push(['D램 가격의 고점은 아직 확인되지 않았습니다', [
      z ? `소비자용 계약가는 ${mon(z.m)}에 ${n(z.g)}% 내렸지만${sv && sv.g > 0 ? ` 서버용은 ${n(sv.g)}% 올랐고,` : ''}${cf ? ` 트렌드포스는 ${cf.quarter[5]}분기 D램 계약가가 ${range2(cf.dram_lo, cf.dram_hi, '%')} 오른다고 봅니다.` : ' D램 수출가격은 아직 내리지 않았습니다.'}` : 'D램 수출가격은 아직 내리지 않았습니다.',
      `그래서 ${q[5]}분기를 고점으로 보았습니다. ${mon(m1)}이 고점이었다면 주가 기준을 뺀 날짜는 모두 ${mi(m2) - mi(m1)}개월 빨라집니다.`,
      z && z.g >= 8.9 ? `2018년 이후 소비자용 계약가가 한 달에 9% 안팎 넘게 내리기 시작한 ${TIMES2[FIRST.length]} 번 가운데 ${TIMES2[ok]} 번은 하락이 이어졌습니다.` : '',
      `${mon(M.shift(nx, 1))} 중순에 나오는 ${mon(nx)} 수출가격으로 확인할 수 있습니다.`].filter(Boolean).join(' ')]);
    // 두 기준의 저점이 크게 다르므로, 왜 다르고 이 사이트가 어느 쪽에 무게를 두는지 적는다
    const q1 = seqRows(), led = q1.old.filter((r) => r.q < 0).map((r) => -r.q), far1 = mi(m2 || m1) - mi(v.top), e1 = eqSplit(), on1 = e1 && e1.now ? e1.on : [], g1 = on1.map((r) => r.low);
    if (v.st !== 'past' && led.length && far1 > Math.max(...led)) out.push(['두 기준의 저점이 다른 까닭', `과거에는 주가가 D램 가격보다 길어야 ${Math.max(...led)}개월 먼저 꺾였는데, 이번에는 ${m2 ? `${q[5]}분기가 고점이면 ` : ''}${far1}개월 먼저입니다.${v.soon && -v.fall > Math.max(...v.R.map((r) => -r.fall)) ? ' 주가가 이미 과거보다 깊이 내려, 이 사이트는 주가 기준에 더 무게를 둡니다.' : ''}${on1.length ? ` 다만 장비 투자가 지금처럼 빠르게 늘던 ${TIMES2[on1.length]} 번은 D램 가격이 꺾이고 ${range2(Math.min(...g1), Math.max(...g1), '개월')} 뒤가 저점이었습니다.` : ''}`]);
    // 증권사 전망의 평균은 다음다음 해에도 이익이 늘어난다는 것이어서 과거의 순서와 맞지 않는다
    if (ops.every(num) && ops[1] > ops[0] && top1.z < `${y.z}Q1`) out.push(['이익 전망과 맞지 않습니다', `과거 순서로는 ${B}의 이익이 늦어도 ${Q(top1.z)}에 고점인데, 증권사 전망의 평균은 ${y.z}년에도 늘어납니다(${n(ops[0], 0)}조 원에서 ${n(ops[1], 0)}조 원). 가격이 더 오르거나 이익 전망이 낮아져야 합니다.`]);
    if (long1) out.push(['더 늦게 올 수도 있는 까닭', long1]);
    if (lowNow()) out.push(['저점을 지났다고 보는 까닭', `지난 ${N} 번의 저점은 월말 주가가 10개월 평균보다 2% 이상 높아졌을 때 확인됐습니다. 지금 주가는 평균보다 ${n(Math.abs(off), 0)}% ${off < 0 ? '낮습니다' : '높습니다'}.`]);
    box.replaceChildren(E('dl', 'wl', out.map(([t, p]) => E('div', '', E('dt', '', t), E('dd', '', p)))));
  },
  // 이번에 다른 점: 과거와 지금의 값을 나란히 놓고 뜻을 한두 문장으로 적는다
  differ(box) {
    const v = difs(), one1 = (r) => E('li', '', E('h4', '', r.t), E('p', 'dv2', E('span', '', sm('과거'), ' ', b(r.a)), E('i', {class: 'chev', 'aria-hidden': 'true'}), E('span', 'on', sm('지금'), ' ', b(r.z))), E('p', 'dp', r.p)), grp = (g, t, c) => { const L = v.filter((r) => r.g === g); return L.length ? E('div', '', E('h3', c, t), E('ul', 'df', L.map(one1))) : ''; };
    box.replaceChildren(E('div', 'dfw', grp(1, '과거보다 유리한 점', 'up'), grp(-1, '과거보다 불리한 점', 'dn')));
  },
});
// ---------- 홈: 결론과 네 가지 답, 달라진 점, 왜 내렸나, 업황은 어디쯤, 다시 오를까, 얼마가 맞나, 지금 산다면 ----------
// 달러 값: 소수점 아래가 없으면 적지 않는다. 억 달러가 만을 넘으면 조와 억으로 나눈다
const dol = (v) => n(v, Math.abs(v % 1) < .005 ? 0 : 2), usdE = (v) => (v >= 1e4 ? `${Math.floor(v / 1e4)}조 ${n(Math.round(v % 1e4), 0)}억 달러` : `${n(v, 0)}억 달러`);
const NOTE1 = '개인이 만든 참고 자료이며 투자 권유가 아닙니다.';
// 기준 달 뒤로 다음 해 이익 전망과 두 회사의 평균 주가가 몇 % 달라졌는지
const gapNow = () => { const v = window.PAGE.gapdata(), g = last(v.op), p = last(v.px); return {year: v.year, base: v.base, up: g ? g.v - 100 : 0, px: p.v - 100, top: p.x === mi(v.base)}; };
const pxSay = (z) => (z <= -44 && z >= -56 ? '주가는 절반으로 내렸습니다' : z < -3 ? `주가는 ${n(-z, 0)}% 내렸습니다` : z > 3 ? `주가도 ${n(z, 0)}% 올랐습니다` : '주가는 제자리입니다');
const mark1 = (t) => E('span', '', t, E('i', {class: 'chev', 'aria-hidden': 'true'})), jump = (id) => (document.getElementById(id).matches('.dt') ? show(id) : sh.open ? hop(id) : go(id));
// 전망이 끝나는 해의 D램 가격을 숫자로 밝힌 기관. 내린다고 본 곳과 오른다고 본 곳을 나눈다
const px28 = (y) => {
  const L = D('houses').filter((r) => inTime(r) && /D램 가격/.test(r.view || '')).flatMap((r) => { const f = (w) => new RegExp(`${y}년[^.]*?(?:(\\d+)%|(절반))[^.]*?${w}`).exec(r.view), d = f('(?:하락|내)'), u = f('(?:상승|오)'), v = (m) => (m[1] ? +m[1] : 50); return d ? [{house: r.house, v: -v(d)}] : u ? [{house: r.house, v: v(u)}] : []; });
  return {n: L.length, dn: L.filter((x) => x.v < 0).map((x) => -x.v).sort((a, z) => a - z), list: L};
};
// 그 기관들 가운데 하락 폭이 첫째 경우(전망대로)에 더 가까운 곳. 경계는 첫째와 둘째 경우의 연평균 가격 변화율의 가운데이다
const mild28 = () => { const y = YR(), P = presets().near, g = (k) => { const o1 = {...START(), ...P.find((r) => r.k === k).o}; return (1 - avgOf(o1, String(y.z)) / avgOf(o1, String(y.a))) * 100; }, cut = (g('cons') + g('bear')) / 2, h = px28(String(y.z)); return {...h, mild: h.n > 2 && h.dn.length === h.n ? h.dn.filter((v) => v < cut) : []}; };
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
  if (m && m[2] === z && h.n > 2) R.push({t: `${z}년에 팔 물량과 가격`, go: 'price-long', l: [`${m[3]}% 이상 계약`, `${B} 생산능력 가운데(보도)`, true], r: [h.dn.length === h.n ? `${h.n}곳 모두 하락` : `${h.n}곳 중 ${h.dn.length}곳 하락`, `가격을 숫자로 밝힌 곳, ${h.dn[0]}~${last(h.dn)}%(HBM 제외)`, h.dn.length > h.n / 2]});
  const c = last(D('capex_sum')), f = one('fund_now');
  if (c && f) R.push({t: `빅테크 ${c.count}곳의 AI 투자`, go: 'supply-ocf', l: [c.yoy >= 40 ? times(1 + c.yoy / 100) : `${s(c.yoy, 0)}%`, `${c.quarter[5]}분기, 1년 전과 비교`, c.yoy > 0], r: [`번 돈의 ${n(f.ratio, 0)}%`, `1~9월 투자. 1년 전 ${n(f.prev, 0)}%`.replace('1~9월', String(f.period).replace(/^\d{4}년 /, '')), f.ratio > 100]});
  return {R, far, a, z};
};
// 새로 켜진 고점 신호를 문장으로 잇는다. [이어질 때, 끝날 때]. 계약가가 내린 달의 현물가는 신호의 기준과 같이 내리기 전 계약가와 견준다. 1년 변화율을 보는 신호는 이름에 적힌 방향을 그대로 옮긴다
const TURN = {nand: ['낸드 가격이 내리고', '낸드 가격이 내렸습니다.'], spot: ['D램 현물가가 계약가보다 낮아지고', 'D램 현물가가 계약가보다 낮아졌습니다.'], inv: ['재고가 출하보다 빠르게 늘고', '재고가 출하보다 빠르게 늘었습니다.'], equip: ['장비 투자가 크게 늘고', '장비 투자가 크게 늘었습니다.'], cap: ['생산능력이 크게 늘고', '생산능력이 크게 늘었습니다.'], cons: ['이익 전망이 낮아지고', '이익 전망이 낮아졌습니다.']}, turnOf = (r) => { const m = /^(\S+ \S+) (\S+?)(세 둔화|세 확대| 전환)$/.exec(r.name); if (!m) { const k = keyOf(r), z = k === 'spot' && chipDn(), x = z && `소비자용 D램 현물가가 ${mon(M.shift(z.m, -1))} 계약가(${dol(z.p)}달러)보다 낮아`; return z ? [`${x}지고`, `${x}졌습니다.`] : TURN[k]; } const q = `${m[1]}의 ${m[2]}세가 `; return m[3] === '세 둔화' ? [`${q}약해지고`, `${q}약해졌습니다.`] : m[3] === '세 확대' ? [`${q}커지고`, `${q}커졌습니다.`] : [`${josa(m[1], '이', '가')} ${m[2]}로 돌아서고`, `${josa(m[1], '이', '가')} ${m[2]}로 돌아섰습니다.`]; }, turned = (v) => { const L = v.slice(0, 3).map(turnOf); return L.map((x, i) => x[i === L.length - 1 ? 1 : 0]).join(', '); };
// 다음 해 두 회사의 영업이익 전망을 더한 값 가운데 최근 100일의 최고. 한 회사만 새로 나온 날에는 다른 회사의 마지막 값을 쓴다(r8.py와 같다)
const consSums = (y) => { let a, z; return [...D('consensus')].filter((r) => String(r.year) === y).sort(by('date')).flatMap((r) => { a = r.sec || a; z = r.hyn || z; return a && z ? [[r.date, a + z]] : []; }); }, consTop = (y) => { const v = consSums(y), e = v.length && Date.parse(last(v)[0]); return v.length ? Math.max(...v.filter((r) => e - Date.parse(r[0]) <= 100 * 864e5).map((r) => r[1])) : null; };
// 저점이 가까워졌는지 알려 주는 자료. 날짜는 일정에서 읽고, 지금 값(now)과 함께 이보다 좋은 쪽(up)과 나쁜 쪽(dn)이 무엇을 뜻하는지 한 문장씩 적는다. got은 이미 발표된 결과이다
const watch = () => {
  const today = kstDay(), ev = (re) => D('calendar').filter((r) => r.date >= today && re.test(r.event)).sort(by('date')), y = String(YR().a), out = [], add = (e, r) => out.push({d: e.date, sure: e.certainty === '확정', ...r});
  const iv = ev(/산업활동/)[0], st = D('supply').find((r) => /^국내 반도체 재고/.test(r.item)), sm1 = st && /1년 전보다 ([\d.]+)% (증가|감소)/.exec(st.detail || ''), im = st && /\((\d+)월\)/.exec(st.item);
  if (iv && sm1 && im) add(iv, {rank: 3, t: `${(/(\d+)월/.exec(iv.event) || ['', ''])[1]}월 반도체 재고`, now: `${sm1[2] === '감소' ? '−' : '+'}${n(+sm1[1], 0)}%`, sub: `${im[1]}월, 1년 전보다`, up: '증가율이 낮아지면 재고가 덜 쌓이는 것입니다.', dn: '증가율이 더 높아지면 재고가 계속 쌓이는 것입니다.', go: 'supply-inv'});
  const c = last([...D('contract')].filter((r) => num(r.ddr5)).sort(by('month'))), L = ev(/고정거래가/).map((e) => ({e, m: +(/(\d+)월/.exec(e.event) || [0, 0])[1]})).filter((x) => x.m && !(c && x.m === +c.month.slice(5))), first1 = L.find((x) => x.m % 3 === 1 && daysTo(x.e.date) <= 45), px = first1 || L[0];
  if (px && c) add(px.e, {rank: 2, m: px.m, t: `소비자용 D램 ${px.m}월 계약가`, now: `${dol(c.ddr5)}달러`, sub: `${mon(c.month)}, DDR5 16Gb`, up: `이보다 낮아지지 않으면 ${chipRead()[0]}`, dn: `이보다 낮아지면 ${chipRead()[1]}`, go: 'price'});
  const q = pairOf('srv'); if (q) { const m = M.shift(q.z.m, 1), d = `${m}-10`; if (daysTo(`${m}-28`) >= 0) add({date: d < today ? today : d}, {when: `${mon(m)} 둘째 주`, t: `서버용 D램 ${mon(m)} 계약가`, now: usd('srv', q.z), sub: `${mon(q.z.m)}, 모듈 32GB`, up: '이보다 낮아지지 않으면 이익이 가장 많이 나오는 제품은 아직 꺾이지 않은 것입니다.', dn: '이보다 낮아지면 먼저 내린 현물가를 따라 내리기 시작한 것이며, 이익은 ‘1분기부터 급락’하는 경우에 가까워집니다.', go: 'price'}); }
  const cv = (co, e) => { const r = D('cons_view').find((x) => x.co === co && x.quarter), k = /(\d)분기/.exec(e.event); return r && k && r.period[5] === k[1] ? r : null; }, top = consTop(y), offL = (k) => { const r = sigOf('고점', k); return r && !r.on; };
  const e1 = ev(/삼성전자.*잠정실적/)[0], r1 = e1 && cv('sec', e1), e2 = ev(/확정실적/)[0], r2 = e2 && cv('hyn', e2);
  const g1 = early('sec'); if (g1 && g1.day && daysTo(g1.day) >= -10) out.push({d: g1.day, when: `${md(g1.day)} 발표`, t: `${A} ${g1.q[5]}분기 ${g1.nm}`, now: `${n(g1.op)}조 원`, sub: `발표 전 전망 ${n(g1.cons)}조 원`, got: `영업이익이 발표 전 전망${g1.now}. ${g1.gap >= 1 ? `증권사들이 ${y}년 전망을 높이는지 이어서 봅니다.` : g1.gap <= -1 ? `증권사들이 ${y}년 전망을 더 낮추는지 이어서 봅니다.` : `이 실적만으로는 ${y}년 전망이 크게 바뀌지 않을 수 있습니다.`}`, go: 'earn-cons'});
  if (r1 && !g1) add(e1, {t: `${A} ${r1.period[5]}분기 잠정실적`, now: `${n(r1.op)}조 원`, sub: '영업이익 전망 평균', up: `이보다 많으면 ${y}년 이익 전망이 높아질 수 있습니다.`, dn: num(top) && offL('cons') ? `이보다 적고 두 회사의 ${y}년 전망을 더한 값이 ${n(top * .97, 0)}조 원보다 낮아지면, 이익 전망까지 꺾인 것입니다.` : `이보다 적으면 ${y}년 이익 전망이 더 낮아질 수 있습니다.`, go: 'earn-cons'});
  if (r2) add(e2, {t: `${B} ${r2.period[5]}분기 실적과 투자 계획`, now: `${n(r2.op)}조 원`, sub: '영업이익 전망 평균', up: turnList().find((r) => r.k === 'cut').on ? `고객의 주문이 ${+y + 1}년까지 이어진다고 밝히면 이익이 오래간다는 쪽의 근거가 됩니다.` : '투자나 생산을 줄인다고 밝히면 과거 다섯 번의 저점마다 나온 변화가 나온 것입니다. 지금은 늘릴 계획입니다.', dn: '투자를 더 늘리거나 재고가 늘었다고 밝히면 하락이 길어질 수 있습니다.', go: 'earn-cons'});
  const e3 = ev(/빅테크/)[0], pl = last([...D('capexplan')].filter((r) => r[`y${y}`]).sort(by('asof'))); if (e3 && pl) add(e3, {t: '빅테크 실적과 투자 계획', now: usdE(pl[`y${y}`] * 10), sub: `메모리를 사는 5곳의 ${y}년 투자 전망`, up: `${y}년 계획을 유지하거나 높이면 서버용 메모리의 수요가 이어집니다.`, dn: `${y}년 계획을 낮춰 이 전망이 작아지면 서버용 메모리의 수요도 약해질 수 있습니다.`, go: 'supply-capex'});
  // 날짜가 있는 것은 네 줄까지만 둔다. 넘치면 rank가 큰 것(재고, 그다음은 먼저 내린 소비자용 계약가)부터 뺀다(다른 일정은 창에 모두 있다)
  const at1 = (a, z) => (a.d < z.d ? -1 : a.d > z.d ? 1 : 0), L1 = out.sort((a, z) => (a.rank || 1) - (z.rank || 1) || at1(a, z)).slice(0, 4).sort(at1);
  // 주가로 확인하는 것은 날짜가 없으므로 맨 뒤에 둔다: 10개월 평균을 넘으면 저점을 지났을 가능성이 높고, 이번의 최저 종가보다 낮아지면 하락이 이어지는 것이다
  const P1 = sigPast(), gap = P1.off(last(P1.ms)), k = backRows().lows.map((r) => r.k), lo = lowDay(), won1 = (v) => (v % 1e4 ? `${n(Math.floor(v / 1e4), 0)}만 ${n(v % 1e4, 0)}원` : `${n(v / 1e4, 0)}만 원`), same1 = lo && lo[0][1] === lo[1][1];
  if (num(gap) && !lowNow()) L1.push({t: '두 회사 주가', when: '날마다', now: `${n(Math.abs(gap), 0)}% ${gap < 0 ? '낮음' : '높음'}`, sub: '10개월 평균보다', up: `월말 주가가 평균보다 2% 넘게 높아지면 저점을 지났을 가능성이 높습니다. 지난 ${TIMES2[k.length]} 번은 저점 ${range2(Math.min(...k), Math.max(...k), '개월')} 뒤에 이렇게 되었습니다.${fakeSay() ? ` 다만 ${fakeSay()}` : ''}`, dn: lo ? `${same1 ? `${md(lo[0][1])}의 ` : ''}최저 종가(${A} ${won1(lo[0][0])}, ${B} ${won1(lo[1][0])})보다 낮아지면 하락이 이어지는 것입니다.` : '평균보다 낮은 동안에는 저점을 지났다고 보기 이릅니다.', go: 'cycle-sig'});
  return L1;
};
// 증권사 평균 전망과 실제: 그해가 시작되기 직전 12월의 평균. [연도, 회사, 전망, 날짜, 기사, 실제, 기사]
const WERE = [
  [2019, 'sec', 54.094, '2018-12-18', ['더비즈', 'https://www.the-biz.co.kr/news/articleView.html?idxno=40003'], 27.7685], [2019, 'hyn', 19.0735, '2018-12-18', null, 2.7127],
  [2023, 'sec', 31.2595, '2022-12-26', ['파이낸셜뉴스', 'https://www.fnnews.com/news/202212261826477897'], 6.567], [2023, 'hyn', -2.0438, '2022-12-26', null, -7.7303],
  [2024, 'sec', 34.0527, '2023-12-03', ['뉴스1', 'https://www.news1.kr/articles/5248924'], 32.726], [2024, 'hyn', 8.4696, '2023-12-03', null, 23.4673],
  [2026, 'sec', 85.4387, '2025-12-22', ['SBS Biz', 'https://biz.sbs.co.kr/article_hub/20000280509?division=NAVER'], null], [2026, 'hyn', 76.1434, '2025-12-22', null, null],
];
// 이름과 날짜를 밝힌 두 쪽의 의견. 45일이 지나면 화면에서 뺀다. [날짜, 기관, 의견, 매체, 주소]
const OPIN = {up: [
  ['2026-12-16', 'KB증권', '고점보다 50% 넘게 내린 것은 지나치다고 봅니다. HBM 시장은 2027년에 세 배로 커진다고 전망했습니다.', '파이낸셜뉴스', 'https://www.fnnews.com/news/202612191126207944'],
  ['2026-12-26', 'iM증권', '2028년 이익이 2027년보다 삼성전자 77%, SK하이닉스 60% 줄어드는 경우까지 이미 주가에 반영되었다고 봅니다.', '이투데이', 'https://www.etoday.co.kr/news/view/2665089'],
  ['2026-12-26', '유안타증권', '현물가 하락은 중국 유통 시장에 쌓인 재고가 풀린 결과라고 봅니다.', '이투데이', 'https://www.etoday.co.kr/news/view/2665089'],
  ['2026-12-04', '맥쿼리', '이익 전망이 40% 줄어도 두 회사의 PER은 3.3배로, 과거 저점의 평균인 5.2배보다 낮다고 계산했습니다. 이익 전망이 맞을 때만 뜻이 있다는 단서를 붙였습니다.', '조선비즈', 'https://biz.chosun.com/stock/stock_general/2026/12/20/C373D76Z4ZBEFO7IRPPYENNOFA/'],
], dn: [
  ['2026-11-20', 'BNK투자증권', 'SK하이닉스의 영업이익이 2027년 314조 원에서 2028년 35조 원으로 89% 줄어든다고 전망했습니다.', '헤럴드경제', 'https://biz.heraldcorp.com/article/10969702'],
  ['2026-12-14', '키움증권', '범용 D램 가격이 2027년 2분기부터 내리고, 삼성전자의 분기 영업이익은 2분기 132조 원에서 4분기 89조 원으로 줄어든다고 전망했습니다.', '파이낸셜뉴스', 'https://www.fnnews.com/news/202612191126207944'],
  ['2026-12-17', '이주완 인더스트리 애널리스트', '메모리 가격이 2027년 1분기에 정점을 지나 1년 안에 정점보다 50% 내리며, 장기계약은 하락을 막지 못한다고 봅니다.', '파이낸셜뉴스', 'https://www.fnnews.com/news/202612180644291642'],
  ['2026-12-07', '번스타인', '메모리 가격의 정점이 가깝다고 보고, 마이크론의 목표주가를 1,300달러에서 760달러로 낮추었습니다.', '아시아경제', 'https://view.asiae.co.kr/article/2026120809323049175'],
]};
const opinOf = (k) => OPIN[k].filter(([d]) => Date.parse(asof()) - Date.parse(d) <= 45 * 864e5).sort((a, z) => (a[0] < z[0] ? 1 : -1));
// ---------- 홈의 결론과 세 가지 답 ----------
const pm1 = (v) => (v.every((x) => x >= .5) ? `${range2(Math.min(...v), Math.max(...v), '%')} 높은` : v.every((x) => x <= -.5) ? `${range2(-Math.max(...v), -Math.min(...v), '%')} 낮은` : '비슷한');
// 주가, 메모리 가격, 이익이 최근 1년 가운데 언제 가장 높았고 그 뒤로 몇 % 달라졌는지. s가 -1이면 가장 높았던 때(top)보다 2% 넘게 낮은 것, 1이면 석 달 전(분기는 앞 분기)보다 1% 넘게 높은 것이다.
// re는 내린 뒤 가장 낮았던 때보다 다시 오른 폭(%)이다. x는 달의 번호(mi)이고 소수는 그달 안의 때이다. 석 달 반 넘게 새 값이 없는 숫자는 뺀다
let stepBox = null; const steps = () => {
  if (stepBox && stepBox.at === asof()) return stepBox; const g0 = window.PAGE.gapdata(), d9 = one('stock_now').asof, x9 = mday(day(d9)), now = Math.max(x9, mday(day(asof().slice(0, 10)))), x0 = Math.floor(now) - 12, z = String(YR().z), on = (r) => ({x: r.x, v: r.v, l: r.w || md(r.d)}), by1 = (r) => ({x: r.x, v: r.v, l: ym(r.m)});
  const qv = COS.map(([co]) => new Map([...futOp(co).map(([q, v]) => [q, [v, 1]]), ...[...opAll(co)].map(([q, v]) => [q, [v, 0]])])), qe = M.step(COS.map(([co]) => doneQ(opAll(co))).sort()[0], 1);
  const K = [
    {k: 'px', t: '두 회사 주가', f: (v) => n(v, 0), p: g0.px.map((r) => (r.x === Math.floor(x9) ? {x: x9, v: r.v, l: md(d9)} : {x: r.x + .97, v: r.v, l: `${r.t} 말`}))},
    {k: 'nand', t: '낸드 현물가', f: (v) => `${dol(v)}달러`, p: lineS('nand').map(on)},
    {k: 'spot', ram: 1, t: '서버용 D램 현물가', f: (v) => `${n(v, 0)}달러`, p: lineS('srv').map(on)},
    {k: 'chip', ram: 1, t: '소비자용 D램 계약가', f: (v) => `${dol(v)}달러`, p: lineC('dram').map(by1)},
    {k: 'far', t: `${z}년 이익 전망`, f: (v) => `${n(v, 0)}조 원`, p: D('revisions').filter((r) => r.target === z && num(r.sum)).sort(by('date')).map((r) => ({x: mday(day(r.date)), v: r.sum, l: md(r.date)}))},
    {k: 'cont', ram: 1, t: '서버용 D램 계약가', f: (v) => `${n(v, 0)}달러`, p: lineC('srv').map(by1)},
    {k: 'exp', ram: 1, t: 'D램 수출가격', f: (v) => n(v), p: D('monthly').filter((r) => num(r.dram_px)).map((r) => ({x: mi(r.month) + .5, v: r.dram_px, l: ym(r.month)}))},
    {k: 'op', t: '분기 영업이익', f: (v) => `${n(v, 0)}조 원`, p: [...qv[0].keys()].filter((q) => qv[1].has(q) && q <= qe).sort().map((q) => { const v = qv.map((m) => m.get(q)); return {x: Math.min(qMid(q) + .5, now), v: v[0][0] + v[1][0], q, g: v[0][1] || v[1][1], l: `${Q(q)}${v[0][1] && v[1][1] ? ' 전망' : ''}`}; })},
  ];
  const L = K.flatMap((r) => {
    const p = r.p.filter((c) => num(c.v) && c.x >= x0).sort((a, c) => a.x - c.x), e = last(p); if (p.length < 3 || now - e.x > 3.5) return []; const top = p.reduce((a, c) => (c.v >= a.v ? c : a)), was = r.k === 'op' ? p[p.length - 2] : p.filter((c) => c.x <= e.x - 2.6).pop(), dn = (e.v / top.v - 1) * 100, up = was ? (e.v / was.v - 1) * 100 : 0;
    return [{...r, p, e, top, was, dn, up, re: (e.v / Math.min(...p.filter((c) => c.x >= top.x).map((c) => c.v)) - 1) * 100, s: dn <= -2 ? -1 : up >= 1 ? 1 : 0}];
  });
  const px = L.find((r) => r.k === 'px'), down = L.filter((r) => r.s < 0).sort((a, c) => a.top.x - c.top.x), ram = down.filter((r) => r.ram); return (stepBox = {at: asof(), x0, now, L, px, down, ram, first: ram.find((r) => r.top.x > px.top.x)});
};
// 메모리 가격이 움직이는 세 경우의 이익과 그때 맞는 주가. 계산 화면의 첫 번째 질문의 단추(전망대로, 하락, 급락)와 같은 가정이며, 그 화면에서 무엇을 바꾸어도 달라지지 않는다.
// op는 전망이 있는 두 해의 영업이익(조 원)이다. 그다음 해부터 해마다 버는 순이익은 두 가지로 본다. roe는 그 경우의 순자산에 과거 평균 ROE를 곱한 금액(쌓인 현금의 이자는 따로 세므로 뺀다)이고 px는 그때 맞는 주가이다. low는 호황 전의 해(base)만큼만 벌 때의 주가이다
// need는 지금 주가가 되려면 그다음 해부터 해마다 벌어야 하는 순이익(조 원)이다. worse는 과거 평균만큼 벌 때의 주가를 두 가지 나쁜 가정으로 다시 구한 것이다: 요구수익률이 1%포인트 높을 때와, 그다음 해부터도 전망 기간만큼(순이익에서 차지하는 몫) 투자를 계속할 때(계산 방법 창의 how4와 같은 비율)이다. dn은 D램 가격이 가장 높은 분기에서 그 뒤의 가장 낮은 분기까지 내리는 폭(%)이고, q는 그 두 분기이다
let caseBox = null; const cases = () => {
  if (caseBox && caseBox.at === asof()) return caseBox; const P = presets(), o = START(), y = YR(), calm = P.late.find((r) => r.k === 'calm');
  const v = ['cons', 'bear', 'crash'].map((k) => { const o1 = {...o, ...P.near.find((r) => r.k === k).o}, R = road(o1), i = R.reduce((a, r, j) => (r[1] >= R[a][1] ? j : a), 0), lo = R.slice(i).reduce((a, r) => (r[1] < a[1] ? r : a)); return {k, dn: (lo[1] / R[i][1] - 1) * 100, q: [R[i][0], lo[0]], r: COS.map(([co]) => { const c = core(co, o1), roe = roeNi(co, c), at = (x) => c.early + c.pile + x * c.unit1; const c1 = core(co, {...o1, [RK[co]]: c.rate + 1}), open1 = c.path.filter((q) => q.open), left = Math.min(1, sum(open1.map((q) => q.fcf)) / sum(open1.map((q) => q.ni))); return {co, op: [y.a, y.z].map((x) => c.op[x]), roe, px: at(roe), low: at(calm.v[co]), need: Math.max(0, c.need(c.now)), now: c.now, worse: [c1.early + c1.pile + roeNi(co, c1) * c1.unit1, at(roe * left)]}; })}; });
  return (caseBox = {at: asof(), v, calm: calm.t, base: calm.v, y0: P.a.year});
}, // 메모리 가격이 과거만큼 내릴 때의 분기 영업이익(두 회사의 합): 가장 많은 분기(t)와 전망의 마지막 분기(e), 그 사이에 줄어드는 폭(dn, %)
bearPath = () => { const o1 = {...START(), ...presets().near.find((r) => r.k === 'bear').o}, v = COS.map(([co]) => quarters(co, o1)), L = v[0].map((r, i) => [r.quarter, r.op + v[1][i].op]), t = L.reduce((a, r) => (r[1] >= a[1] ? r : a)), e = last(L); return {t: t[0], e: e[0], dn: (1 - e[1] / t[1]) * 100}; }, caseGap = (k, f = 'px') => cases().v.find((x) => x.k === k).r.map((c) => (c[f] / c.now - 1) * 100);
// 지금 주가에 담긴 메모리 가격 하락보다 더 많이 내린 과거의 하락기
const deeper = () => cyc('hyn').slice(0, -1).filter((r) => -r.dn > priced().mid);
// 확인한 증권사가 모두 다음 해의 이익이 늘어난다고 볼 때의 문장
const allUp = () => { const y = String(YR().a); return COS.every(([co]) => { const v = D('brokers').filter((r) => r.co === co && num(r[`y${y}`])).map((r) => r[`y${y}`]), c = one('cons', (r) => r.co === co && r.period === String(+y - 1)); return v.length > 4 && c && Math.min(...v) > c.op; }) ? `확인한 증권사는 모두 ${y}년 이익이 늘어난다고 봅니다.` : ''; };
// 가장 최근의 해석과, 그 글의 앞 k문장
const briefNow = () => [...D('brief')].sort(by('at')).pop(), cut1 = (t, k) => String(t).split('다. ').slice(0, k).map((x) => `${x.replace(/다\.?$/, '')}다.`).join(' ');
// 맨 위의 결론: 주가에 나쁜 전망이 얼마나 담겼는지와, 과거 저점 무렵에 나오던 변화가 나왔는지를 잇는다
const gist = () => {
  const p = priced().mid, a = p < 20 ? ['주가에는 나쁜 전망이 거의 담기지 않았', 0] : deeper().length <= 1 ? ['나쁜 전망은 주가에 많이 담겼', 1] : ['나쁜 전망은 주가에 어느 정도 담겼', 1], L = turnList(), v = L.filter((r) => r.sign), k = v.filter((r) => r.on).length;
  const z = lowNow() ? ['주가가 저점을 지났을 가능성이 높습니다', 1] : L.some((r) => r.g && r.on) ? ['메모리 가격이 다시 빠르게 오르고 있습니다', 1] : k ? [`다시 오를 신호는 ${TIMES2[v.length]} 가지 가운데 ${TIMES2[k]} 가지가 나왔습니다`, 1] : [`다시 오를 신호${a[1] ? '는' : '도'} 아직 없습니다`, 0]; return `${a[0]}${a[1] === z[1] ? '고' : '지만'}, ${z[0]}`;
};
// 이익은 늘었는데 주가가 내렸으면, 같은 이익에 매기는 값(PER)이 얼마나 낮아졌는지가 하락의 전부이다. per는 전망이 시작하는 해의 예상 이익에 견준 주가의 두 회사 평균이며, [주가가 고점이던 달 말, 지금]이다
const split = () => {
  const g = gapNow(), {from} = window.PAGE.gapdata(), C1 = D('consensus').filter((r) => String(r.year) === g.year).sort(by('date')), a = C1.find((r) => r.date === from), z = (co) => last(C1.filter((r) => num(r[co]))), mo = (co) => (D('monthly').find((r) => r.month === g.base) || {})[co];
  const per1 = COS.map(([co, nm]) => { const v = one('valuation', (r) => r.co === co && r.period === g.year), p1 = one('stock_now', (x) => x.name === nm).price, p0 = mo(co); return v && num(v.per) && a && num(a[co]) && p0 ? [v.per * (p0 / p1) * (z(co)[co] / a[co]), v.per] : null; });
  return {...g, mult: ((1 + g.px / 100) / (1 + g.up / 100) - 1) * 100, sum: COS.reduce((t, [co]) => t + ((z(co) || {})[co] || 0), 0), per: per1.every(Boolean) ? [0, 1].map((i) => (per1[0][i] + per1[1][i]) / 2) : null};
};
// 제품마다 지금 어디쯤인지 한 마디로. 낸드는 현물가, D램은 업황의 국면과 먼저 내린 가격의 수, HBM은 다음 해의 평균 가격 전망으로 정한다
const hbmUp = () => { const r = D('hbmfacts').find((x) => x.item === '평균 가격'), m = r && /(\d{4})년 전망이며 (\d+)% (상승|하락)/.exec(r.note || ''); return m && +m[1] >= +kstDay().slice(0, 4) ? {y: m[1], v: +m[2] * (m[3] === '하락' ? -1 : 1), by: r.source} : null; };
const places = () => {
  const {L, ram} = steps(), nd = L.find((r) => r.k === 'nand'), ph = one('phase_now').phase, h = hbmUp();
  return [nd && ['낸드는', nd.s < 0 ? ['내리고 있고', '내리고 있습니다'] : nd.s > 0 ? ['오르고 있고', '오르고 있습니다'] : ['제자리이고', '제자리입니다']], ['D램은', ph.startsWith('하락') ? ['내리고 있으며', '내리고 있습니다'] : ph === '상승 둔화' && ram.length ? ['고점 부근이며', '고점 부근입니다'] : ph === '상승 둔화' ? ['상승이 느려졌으며', '상승이 느려졌습니다'] : ['다시 빠르게 오르고 있으며', '다시 빠르게 오르고 있습니다']], h && ['HBM은', h.v > 0 ? ['더 오르고', '더 오를 전망입니다'] : ['내리고', '내릴 전망입니다']]].filter(Boolean);
}, placeSay = () => { const v = places(); return v.map(([t, x], i) => `${t} ${x[i === v.length - 1 ? 1 : 0]}`).join(', '); };
// 가장 가능성이 높다고 보는 경우(하반기부터 하락)에, 그 뒤의 이익을 두 가지로 볼 때 맞는 주가
const inAns = () => { const y = YR(), c = cases(), [a, z] = ['px', 'low'].map((f) => caseGap('bear', f)), at = (v) => (pm1(v) === '비슷한' ? '지금과 비슷한' : `지금보다 ${pm1(v)}`); return `메모리 가격이 ${y.a}년 하반기부터 ${a.every((x) => x >= .5) ? '내려도' : '내리면'}, ${y.n}년부터 과거 평균만큼 벌 때는 ${at(a)} 주가가, ${c.calm} 벌 때는 ${at(z).replace('지금보다 ', '')} 주가가 맞습니다.`; };
// 네 질문의 답을 한 문장씩: [카드, 질문, 답]
const answers = () => {
  const {px} = steps(), k = split(), fell = px.s < 0 && px.dn <= -10, why = !fell ? `두 회사 주가는 ${ym(im(Math.floor(px.top.x)))} 말의 고점${px.dn > -2 ? '과 비슷합니다.' : `보다 ${n(-px.dn, 0)}% 낮습니다.`}` : k.up >= 1.5 ? `이익 전망은 올랐지만, 그 이익이 오래가지 못한다는 걱정에 ${k.per ? `PER이 ${n(k.per[0])}배에서 ${n(k.per[1])}배로 낮아졌습니다.` : '주가가 내렸습니다.'}` : k.up <= -1.5 ? `이익 전망이 ${n(-k.up, 0)}% 낮아지면서 주가도 내렸습니다.` : '이익 전망은 그대로인데, 그 이익이 오래가지 못한다는 걱정에 내렸습니다.';
  return [['today-where', '업황은 어디쯤', `${placeSay()}.`], ['today-why', '왜 내렸나', why], ['today-way', '다시 오를까', `${lowAns()}.`], ['today-in', '얼마가 맞나', inAns()]];
};
// 크게 내린 날과 그날의 기사가 꼽은 까닭. [날짜, 삼성전자, SK하이닉스(%), 까닭, 매체, 주소]. 크게 내린 날을 모두 모은 것은 아니며, 기사로 하락률과 까닭을 함께 확인한 날만 적는다
const FELL = [
  ['2026-06-26', -5.3, -8.36, '고점 직후에 외국인과 기관이 함께 팔았습니다.', '서울신문', 'https://www.seoul.co.kr/news/2026/06/26/20260626500208'],
  ['2026-07-13', -10.7, -15.37, 'SK하이닉스의 미국 상장 뒤 차익을 실현하려는 매도와 메모리 정점 걱정이 겹쳤습니다.', '뉴시스', 'https://www.newsis.com/view/NISX20260713_0003707289'],
  ['2026-07-28', -13.39, -14.65, '중국 창신메모리(CXMT)의 주가가 폭등했고, 중국이 자체 노광장비를 생산한다는 소식이 나왔습니다.', '머니투데이', 'https://www.mt.co.kr/stock/2026/07/28/2026072816223678548'],
  ['2026-11-25', -9.87, -11.05, 'AI 투자에 쓸 돈을 계속 구할 수 있을지 걱정이 커졌습니다.', '전자신문', 'https://www.etnews.com/20261125000461'],
  ['2026-12-11', -5.89, -8.12, '영국 AI 클라우드 기업의 자금 조달이 막히고, 미국이 금리를 더 올릴 수 있다는 걱정이 커졌습니다.', '머니투데이', 'https://www.mt.co.kr/article/2026121115435141074'],
];
// 주가가 고점에 이르기까지 다섯 달 동안 외국인이 코스피에서 판 금액(조 원)과 첫 달. 내린 뒤에 판 금액과 견준다
const soldUp = () => { const k = one('mkt'), v = D('market').filter((r) => r.month <= k.base && r.month >= M.shift(k.base, -4) && num(r.frgn)).sort(by('month')); return {sold: -sum(v.map((r) => r.frgn)), from: v.length ? v[0].month : k.base}; };
// 빚내서 산 주식(유가증권시장과 코스닥시장의 신용융자 잔고, 조 원): 가장 많던 날, 그 뒤로 줄어든 마지막 날, 기사에 나온 마지막 날. 뉴시스 2026년 12월 27일. 45일이 지나면 화면에서 뺀다
const LOAN = {a: [38.6328, '2026-06-24'], m: [24.5107, '2026-12-02'], z: [26.0372, '2026-12-23'], u: 'https://www.newsis.com/view/NISX20261227_0003924640'};
// 트렌드포스가 본 D램 계약가의 길(HBM 제외). 앞에 다음 분기의 전망이 오도록 문장의 뒷부분만 적는다. 2026년 11월 27일 발표문(https://www.trendforce.com/presscenter/news/20261127-13327.html)의 기본 경우와 나쁜 경우이다. 120일이 지나면 화면에서 뺀다
const PATH1 = {d: '2026-11-27', t: '하반기에 상승을 멈출 수 있으며, 서버 출하의 증가가 느려지면 2028년 1분기, 나쁜 경우에는 2027년 4분기부터 내린다고 봅니다.'};
Object.assign(T, {
  note1: () => NOTE1,
  // ----- 맨 위: 결론 한 문장, 그림의 제목 -----
  today: () => (gapNow().top ? '두 회사 주가가 최근 2년 가운데 가장 높습니다' : gist()),
  gaph: () => { const {up, px} = gapNow(); return up >= 1.5 ? `이익 전망은 ${n(up, 0)}% 올랐는데, ${pxSay(px)}` : up <= -1.5 ? (px < -3 ? `이익 전망은 ${n(-up, 0)}%, 주가는 ${n(-px, 0)}% 내렸습니다` : `이익 전망은 ${n(-up, 0)}% 낮아졌는데, ${pxSay(px)}`) : `이익 전망은 그대로인데, ${pxSay(px)}`; },
  // ----- 왜 내렸나 -----
  whyh: () => { const {px} = steps(), at = `${ym(im(Math.floor(px.top.x)))} 말`, {up} = gapNow(); return px.s >= 0 || px.dn > -10 ? (px.dn > -2 ? '두 회사 주가가 최근 1년 가운데 가장 높은 수준입니다' : `두 회사 주가는 ${at}의 고점보다 ${n(-px.dn, 0)}% 낮습니다`) : up >= 1.5 ? '이익이 줄어서가 아니라, 그 이익이 오래가지 못한다는 걱정에 내렸다고 봅니다' : up <= -1.5 ? '이익 전망이 낮아지면서 주가도 내렸습니다' : '이익 전망은 그대로인데, 그 이익이 오래가지 못한다는 걱정에 내렸다고 봅니다'; },
  whyunit: () => `${ym(gapNow().base)} 말의 주가 고점 뒤로 달라진 것입니다.`,
  whysay: () => { const g = gapNow(), z = YR().z; return `${g.px <= -10 && daysOld(last(FELL)[0]) <= 120 ? '크게 내린 날의 기사는 메모리 가격의 정점, 중국의 추격, AI 투자에 쓸 돈에 대한 걱정을 까닭으로 꼽았습니다. ' : ''}${g.px <= -10 && g.up > -1.5 ? `그래서 주가가 다시 오르려면 이익이 더 늘어나는 것보다, 그 이익이 ${z}년에도 이어진다는 근거가 나와야 합니다.` : ''}`.trim(); },
  // ----- 업황은 어디쯤 -----
  whereh: () => placeSay(),
  whereunit: () => '최근 1년의 움직임이며, 검은 점이 가장 높았던 때입니다.',
  wheresay: () => {
    const q1 = [...D('cforecast')].filter((r) => r.quarter >= `${kstDay().slice(0, 4)}Q${Math.ceil(+kstDay().slice(5, 7) / 3)}` && num(r.nand_hi) && num(r.dram_hi)).sort(by('quarter'))[0], h = hbmUp(), f = (lo, hi) => (lo >= 0 ? [`${range2(lo, hi, '%')} 오르고`, `${range2(lo, hi, '%')} 오른다고`] : hi <= 0 ? [`${range2(-hi, -lo, '%')} 내리고`, `${range2(-hi, -lo, '%')} 내린다고`] : ['거의 그대로이고', '거의 그대로라고']), path = q1 && q1.dram_lo >= 0 && Date.parse(asof()) - Date.parse(PATH1.d) <= 120 * 864e5;
    const w = bearPath(), up1 = one('phase_now').phase === '상승 둔화' && steps().ram.length && w.dn >= 10 && w.t >= `${kstDay().slice(0, 4)}Q${Math.ceil(+kstDay().slice(5, 7) / 3)}`, who = h && h.by && h.by !== '트렌드포스' ? `${josa(h.by, '은', '는')} ` : '', hb = h && `HBM의 평균 가격은 ${h.y}년에 ${n(Math.abs(h.v), 0)}% ${h.v > 0 ? '오른다고' : '내린다고'} 봅니다.`;
    return [up1 && `이 사이트는 두 회사의 분기 이익이 ${Q(w.t)}까지 늘고, ${Q(w.e)}에는 그때보다 ${n(w.dn, 0)}% 적다고 봅니다.`, q1 && `트렌드포스는 HBM을 뺀 D램 계약가가 ${q1.quarter[5]}분기에 ${f(q1.dram_lo, q1.dram_hi)[path ? 0 : 1]} ${path ? PATH1.t : '봅니다.'}`, q1 && (h && !who ? `낸드 계약가는 ${q1.quarter[5]}분기에 ${f(q1.nand_lo, q1.nand_hi)[0]}, ${hb}` : `낸드 계약가는 ${q1.quarter[5]}분기에 ${f(q1.nand_lo, q1.nand_hi)[1]} 봅니다.`), h && (who || !q1) && `${who}${hb}`].filter(Boolean).join(' ');
  },
  // ----- 두 시각(창) -----
  twoh: () => { const {far, a, z} = views(); if (!far) return '실적을 보는 쪽과 주가를 보는 쪽의 시각이 갈립니다'; const v = D('brokers').filter((r) => nameOf2(r.co) === far.nm && num(r[`y${a}`])).map((r) => r[`y${a}`]); return (far.hi - far.lo) / far.c > 1.5 * ((Math.max(...v) - Math.min(...v)) / far.p) ? `두 시각은 ${a}년보다 ${z}년 이익을 두고 크게 갈립니다` : `두 시각은 ${a}년 이후의 이익을 두고 갈립니다`; },
  twosay: () => `${allUp() ? `${allUp()} ` : ''}${YR().z}년부터 메모리 가격이 얼마나 내리는지를 두고 갈립니다.`,
  fcasth: () => '한 해 전 12월의 이익 전망은 업황이 바뀔 때 크게 빗나갔습니다',
  fcastsay: () => '2019년과 2023년에는 전망이 실제보다 훨씬 높았고, 2024년의 SK하이닉스는 훨씬 낮았습니다. 이익 전망이 아직 높다는 것만으로는 안심할 수 없습니다.',
  // ----- 두 시각이 함께 맞을 수 있는 까닭: 비용이 그대로일 때 가격이 절반이 되면 이익률과 이익이 어떻게 되는지 -----
  bothh: () => (half() ? '이익률이 높다는 말과 이익이 크게 줄어든다는 말은 함께 맞을 수 있습니다' : ''),
  bothsay: () => { const h = half(); return h ? `${h.nm}의 ${h.q}분기 영업이익률은 ${n(h.m)}%입니다. 비용이 그대로이고 가격만 절반이 되면 이익률은 ${n(h.m2, 0)}%로 여전히 높지만, 이익은 지금보다 ${n(-h.d, 0)}% 줄어듭니다.` : ''; },
  // ----- 얼마가 맞나 -----
  inh: () => { const c = cases(), a = caseGap('bear'), z = caseGap('bear', 'low'), w = Math.max(...a) <= 20 ? '조금 싸' : '싸'; return a.every((x) => x >= 3) && z.every((x) => x <= -3) ? `메모리 가격이 하반기부터 내려도 과거 평균만큼 벌면 지금 주가는 ${w}고, ${c.calm} 벌면 비쌉니다` : z.every((x) => x > -3) ? '메모리 가격이 하반기부터 내려도 지금 주가는 싼 편입니다' : a.every((x) => x < 3) ? '메모리 가격이 하반기부터 내리면 지금 주가는 비싼 편입니다' : `지금 주가가 싼지는 ${YR().n}년부터 얼마나 버는지에 달려 있습니다`; },
  inunit: () => `맞는 주가는 이익을 요구수익률(${COS.map(([co, nm]) => `${nm} ${rt(origin(co).rate)}`).join(', ')})로 줄여 지금 가치로 바꾼 값이며, 목표주가가 아닙니다.`,
  // 둘째 경우를 가장 높게 보는 까닭(과거의 하락과 먼저 내린 가격), 그와 다른 전망, 셋째 경우를 낮게 보는 까닭
  insay: () => {
    const y = YR(), h = mild28(), q1 = D('cforecast').filter((x) => x.quarter >= M.quarter(kstDay().slice(0, 7)) && num(x.dram_lo)).sort(by('quarter'))[0], dn = cyc('hyn').slice(0, -1).map((r) => -r.dn), big = dn.filter((v) => v >= 20), {ram} = steps(), pre = ram.length ? `이번에도 ${josa(two2(ram.map((r) => r.t)), '이', '가')} 이미 내렸` : '';
    return [`이 사이트는 둘째 경우의 가능성을 절반쯤으로 가장 높게 봅니다.`, big.length > dn.length / 2 ? `지난 ${TIMES2[dn.length]} 번 ${big.length === dn.length ? '모두' : `중 ${TIMES2[big.length]} 번은`} D램 수출가격이 고점에서 ${range2(Math.min(...big), Math.max(...big), '%')} 내렸${pre ? `고, ${pre}` : ''}기 때문입니다.` : '', h.mild.length ? `다만 HBM을 뺀 D램의 ${y.z}년 가격을 숫자로 전망한 ${h.n}곳 ${h.mild.length === h.n ? '모두' : `중 ${h.mild.length}곳은`} ${y.a}년보다 ${range2(h.mild[0], last(h.mild), '%')}만 내린다고 보며, 이 전망이 맞으면 이익은 첫째 경우에 가깝습니다.` : '', q1 && q1.dram_lo > 0 ? `셋째 경우는 트렌드포스가 ${q1.quarter[5]}분기 D램 계약가의 상승을 전망해 가능성을 낮게 봅니다.` : ''].filter(Boolean).join(' ');
  },
  // 지금 주가와 표의 두 이익이 각각 메모리 가격으로는 얼마인지, 가정이 조금 나빠지면 결론이 어떻게 되는지
  inhow: () => {
    const y = YR(), c = cases(), r = c.v.find((x) => x.k === 'bear').r, p = priced(), each = (f) => r.map((q) => `${nameOf2(q.co)} ${n(q[f], 0)}조 원`).join(', '), bad = r.flatMap((q) => q.worse.map((v) => (v / q.now - 1) * 100)), a = Math.min(...bad), z = Math.max(...bad);
return [`표의 과거 평균은 ${y.z}년 말 순자산에 과거 평균 ROE를 곱한 순이익이며, 둘째 경우에 ${each('roe')}입니다. 메모리 가격으로 바꾸면 과거 평균은 고점보다 ${range2(...p.roe, '%')}, 지금 주가는 약 ${range2(p.lo, p.hi, '%')}, ${c.calm}은 ${range2(...p.calm, '%')} 낮은 채로 이어지는 것입니다.`, z <= 8 ? `요구수익률이 1%포인트 높거나 ${y.n}년 뒤에도 투자를 계속해야 한다면, 과거 평균만큼 벌어도 맞는 주가는 ${a >= -8 ? '지금과 비슷합니다' : '지금보다 낮아집니다'}(${s(a, 0)}%에서 ${s(z, 0)}%).` : ''].filter(Boolean).join(' ');
  },
  // ----- 달라진 점 -----
  briefk: () => { const r = briefNow(), d = r ? new Date(Date.parse(r.at) + 9 * 36e5).toISOString().slice(0, 10) : ''; return d && d !== kstDay() ? `${md(d)}에 달라진 점` : '오늘 달라진 점'; },
  briefh: () => { const r = briefNow(); return r ? cut1(r.changed, 1).replace(/\.$/, '') : ''; },
  briefat: () => { const r = briefNow(); return r ? `${stampOf(Date.parse(r.at)).split(' ').pop()} 기준` : ''; },
  usline: () => { const v = [['SOX', '필라델피아 반도체지수'], ['MU', '마이크론'], ['SKHY', 'SK하이닉스 미국 예탁증서']].map(([t, nm]) => [nm, D('quotes').find((r) => r.ticker === t)]).filter(([, r]) => r && num(r.chg)); if (!v.length) return ''; const d = v.map(([, r]) => r.asof).sort().pop(); return [`미국 증시(${md(d)}): `, ...v.filter(([, r]) => r.asof === d).flatMap(([nm, r], i) => [i ? ', ' : '', `${nm} `, E('span', `nw ${r.chg > 0 ? 'up' : r.chg < 0 ? 'dn' : ''}`, `${s(r.chg)}%`)])]; },
});
Object.assign(V, {
  // 결론 아래의 네 줄. 누르면 그 답의 근거가 있는 카드로 간다
  three(box) { box.replaceChildren(E('div', 'tri', answers().map(([id, q, t]) => E('button', {type: 'button', 'data-go': id}, E('span', '', b(q), t), E('i', {class: 'chev', 'aria-hidden': 'true'}))))); },
  // 숫자마다 최근 1년의 움직임을 같은 시간 위에 놓는다. 내린 숫자는 먼저 꺾인 것부터 늘어놓고, 점이 가장 높았던 때이다. 세로 점선은 주가가 가장 높았던 때이다
  steps(box) {
    const {x0, now, L, px, down} = steps(), on = (x) => mon(im(Math.floor(x))), G1 = [['이미 내린 숫자, 먼저 꺾인 순서', down], ['아직 오르는 숫자', L.filter((r) => r.s > 0)], ['제자리인 숫자', L.filter((r) => !r.s)]].filter((g) => g[1].length), cell = [];
    const row = (r) => { const e = E('div', 'spk'); cell.push([e, r]); const v = r.s < 0 ? r.dn : r.up, vs = r.s < 0 ? `${on(r.top.x)}${r.k === 'px' ? ' 말' : ''}보다` : r.k === 'op' ? `${r.was.q[5]}분기보다` : '석 달 전보다'; return [[b(r.t), r.k === 'nand' ? sm('소비자용 512Gb') : r.k === 'op' && r.e.g ? sm(`${r.e.q[5]}분기는 전망`) : ''], e, [b(P(v, 0)), sm(vs)]]; };
    box.replaceChildren(table([['숫자'], [E('div', 'spk')], ['변화', 'r']], G1.flatMap(([t, v]) => [{c: 'grp', k: [t]}, ...v.map(row)]), {cls: 'stp', w: [37, 39, 24]}));
    const w = Math.floor($('.spk', box).clientWidth), h = 38, X = (x) => 5 + ((x - x0) / (Math.max(now, ...L.map((r) => r.e.x)) - x0)) * (w - 10), xp = X(px.top.x); if (w < 40) return;
    const hd = G('svg', {width: w, height: 16, 'aria-hidden': 'true'}), t0 = mon(im(x0)), t1 = on(now - .04), tp = `${on(px.top.x)} 말`; hd.append(text(0, 12, t0, 'start'), text(w, 12, t1, 'end')); if (px.s < 0 && xp - tw(tp) / 2 > tw(t0) + 6 && xp + tw(tp) / 2 < w - tw(t1) - 6) hd.append(text(xp, 12, tp, 'middle', 'k')); $('.spk', box).append(hd);
    cell.forEach(([e, r]) => {
      const v = r.p.map((p) => p.v), lo = Math.min(...v), hi = Math.max(...v), Y = (x) => 7 + ((hi - x) / (hi - lo || 1)) * (h - 14), at = (p) => `${X(p.x).toFixed(1)} ${Y(p.v).toFixed(1)}`, way = (q) => q.map((p, i) => `${i ? 'L' : 'M'}${at(p)}`).join(''), i = r.p.indexOf(r.s < 0 ? r.top : r.was), col = r.s < 0 ? C.dn : r.s > 0 ? C.up : 'var(--ink)', g = G('svg', {width: w, height: h, role: 'img', 'aria-label': `${r.t}: ${r.s < 0 ? `${r.top.l} ${r.f(r.top.v)}에서 ` : ''}${r.e.l} ${r.f(r.e.v)}`});
      if (px.s < 0) g.append(G('line', {x1: xp, x2: xp, y1: -6, y2: h + 6, style: 'stroke:var(--c4);stroke-width:1;stroke-dasharray:2 3'}));
      g.append(G('path', {d: way(r.p.slice(0, i + 1)), style: 'fill:none;stroke:var(--c4);stroke-width:2;stroke-linejoin:round;stroke-linecap:round'}), G('path', {d: way(r.p.slice(i)), style: `fill:none;stroke:${col};stroke-width:2.6;stroke-linejoin:round;stroke-linecap:round${r.e.g ? ';stroke-dasharray:3 5' : ''}`}));
      if (r.s < 0) g.append(G('circle', {cx: X(r.top.x), cy: Y(r.top.v), r: 4.5, style: 'fill:var(--ink);stroke:var(--paper);stroke-width:1.5'})); g.append(G('circle', {cx: X(r.e.x), cy: Y(r.e.v), r: 3.6, style: r.e.g ? `fill:var(--paper);stroke:${col};stroke-width:2` : `fill:${col};stroke:var(--paper);stroke-width:1`})); e.append(g);
      hover(g, () => [r.t, [...(r.s < 0 ? [['가장 높았던 때', `${r.top.l}, ${r.f(r.top.v)}`]] : [[r.was.l, r.f(r.was.v)]]), [r.e.l, r.f(r.e.v)]]]);
    });
  },
  // 왜 내렸나: 주가를 이익과 이익에 매기는 값으로 나누고, 그 값이 낮아진 까닭과 내림폭을 키운 것을 적는다
  why(box) {
    const g = split(), y = YR(), {far} = views(), f = one('fund_now'), k = one('mkt'), was = soldUp(), iv = one('inventory_now'), loan = daysOld(LOAN.z[1]) <= 45, row = (t, x, v, w) => [[b(t), x ? sm(x) : ''], [b(v), w ? sm(w) : '']];
    const G1 = [
      [g.up >= 1.5 ? '이익이 아니라 이익에 매기는 값이 내렸습니다' : '이익과 이익에 매기는 값', [row(`${g.year}년 이익 전망`, `두 회사를 더해 ${n(g.sum, 0)}조 원`, P(g.up, 0)), row('이익에 견준 주가(PER)', g.per ? `약 ${n(g.per[0])}배에서 ${n(g.per[1])}배로` : '', P(g.mult, 0))]],
      ['이익이 오래가지 못한다고 보는 까닭', [far && far.hi > far.lo * 2 && row(`${y.z}년 이익을 알기 어렵습니다`, `증권사의 ${far.nm} 전망`, `${n(far.lo, 0)}~${n(far.hi, 0)}조 원`), f && f.ratio > 100 && row('빅테크가 번 돈보다 많이 투자합니다', `${String(f.period).replace(/^\d{4}년 /, '')}. 1년 전에는 ${n(f.prev, 0)}%`, `번 돈의 ${n(f.ratio, 0)}%`), iv && iv.gap > 0 && row('재고가 출하보다 빨리 늘고 있습니다', `전자부품·컴퓨터 업종, ${span3m(iv.month)}, 1년 전보다`, `${s(iv.inv, 0)}%, ${s(iv.ship, 0)}%`)]],
      ['함께 일어난 일', [k.flow < 0 && row('외국인이 코스피 주식을 팔았습니다', `${mon(k.base)} 말 이후의 순매도.${was.sold > 0 ? ` 주가가 오르던 ${mon(was.from).slice(0, -1)}~${mon(k.base)}에는 ${n(was.sold, 0)}조 원을 팔았습니다` : ''}`, `${n(-k.flow, 0)}조 원`), loan && row('빚내서 산 주식이 줄었습니다', `시장 전체, ${md(LOAN.a[1])}~${md(LOAN.m[1])}. 그 뒤에는 ${n(LOAN.z[0])}조로 늘었습니다`, `${n(LOAN.a[0])}→${n(LOAN.m[0])}조`), k.ex < -3 && row('시장 전체도 내렸습니다', '두 회사를 뺀 코스피', P(k.ex, 0))]],
    ].map(([t, v]) => [t, v.filter(Boolean)]).filter(([, v]) => v.length);
    box.replaceChildren(table([['달라진 것'], ['', 'r']], G1.flatMap(([t, v]) => [{c: 'grp', k: [t]}, ...v]), {cls: 'trn nohd', w: [62, 38]}));
  },
  // 세 경우의 영업이익과, 그 뒤의 이익을 두 가지로 볼 때 맞는 주가. 회사마다 표 하나이고, 가능성이 가장 높다고 보는 경우에 표시한다
  cases(box) {
    const c = cases(), y = YR(), yy = (v) => `${String(v).slice(2)}년`, nm = {cons: '증권사 전망대로', bear: '하반기부터 하락', crash: '1분기부터 급락'}, was = {bear: '과거만큼', crash: '1년 만에'}, px = (v, now) => [b(man1(v)), E('small', '', P((v / now - 1) * 100, 0))];
    box.replaceChildren(E('div', 'g2', COS.map(([co], i) => { const o = opSpan(co, y.z); return E('div', '', E('h3', 'big3', coName(co), sm(`지금 ${man1(c.v[0].r[i].now)} 원`)), table([['메모리 가격이'], [['영업이익 ', E('br'), `${yy(y.a)}→${yy(y.z)}`], 'r'], [[`${yy(y.n)}부터 `, E('br'), '과거 평균'], 'r'], [[`${yy(y.n)}부터 `, E('br'), c.calm], 'r']], c.v.map((r) => { const q = r.r[i]; return {c: r.k === 'bear' ? 'cur' : '', k: [[b(nm[r.k]), was[r.k] ? sm(`${n(r.dn, 0)}%, ${was[r.k]}`) : ''], [b(q.op.map((v) => n(v, 0)).join('→')), r.k === 'cons' && o && o.n > 2 ? sm(`${yy(y.z)} ${n(o.lo, 0)}~${n(o.hi, 0)}`) : ''], px(q.px, q.now), px(q.low, q.now)]}; }), {cls: 'est', w: [29, 28, 19, 24]})); })));
  },
  // 함께 일어난 일을 숫자와 함께 늘어놓고, 그것만으로 설명되지 않는 까닭을 옆에 적는다
  reasons(box) {
    const k = one('mkt'), m = `${+k.base.slice(5)}월`, mk = [...D('market')].filter((r) => r.cap).sort(by('month')), c0 = mk.find((r) => r.month === k.base), c1 = last(mk), part = c0 && c1 && c0.cap > c1.cap ? ((c0.cap * k.w0 - c1.cap * k.w1) / (c0.cap - c1.cap)) : null, on = sinceBase(), led = seqRows().old.filter((r) => r.q < 0).map((r) => -r.q), {sold, from} = soldUp(), y = String(YR().a);
    const us0 = (one('market', (r) => r.month === k.base) || {}).us10, us9 = last(mk.filter((r) => num(r.us10))), fell = FELL.filter((r) => r[0] >= k.base && daysOld(r[0]) <= 250), fx1 = one('usdkrw'), f0 = (D('monthly').find((r) => r.month === k.base) || {}).usdkrw, fz = f0 ? (fx1.close / f0 - 1) * 100 : null, eff = COS.map(([co]) => { const o = START(), p = profit(co, {...o, fx: o.fx * .9, px: true}); return (p.op[y] / p.cons[y] - 1) * 100; }), was1 = D('monthly').find((r) => r.month === M.shift(k.base, -12)), top = D('monthly').find((r) => r.month === k.base), up = was1 && top ? [top.sec / was1.sec, top.hyn / was1.hyn] : null;
    const L = [
      k.ex < -3 && ['시장 전체가 내렸습니다', `나머지 코스피 ${s(k.ex, 0)}%`, num(part) ? `다만 ${m} 말 이후 줄어든 코스피 시가총액의 ${n(part, 0)}%는 두 회사의 몫입니다. 시장이 두 회사를 끌어내린 것과 두 회사가 시장을 끌어내린 것이 섞여 있습니다.` : ''],
      on.length && ['업황에서 새 고점 신호가 켜졌습니다', `주가를 뺀 신호 ${on.length}개`, `${turned(on)}${chipDn() ? ` ${mon(chipDn().m)}에는 소비자용 D램 계약가도 전월보다 ${n(chipDn().g)}% 내렸습니다.` : ''}${led.length > 2 ? ` 최근 ${TIMES2[led.length]} 번도 주가가 D램 수출가격보다 ${range2(Math.min(...led), Math.max(...led), '개월')} 먼저 꺾였습니다.` : ''}`],
      up && up.every((x) => x > 2) && [`${m} 말까지 1년 동안 많이 올랐습니다`, `${n(up[0])}배, ${n(up[1])}배`, `${A}와 ${B}의 월말 주가를 1년 전과 비교한 값입니다. 많이 오른 뒤에는 같은 걱정에도 더 크게 내릴 수 있습니다.`],
      k.flow < 0 && ['외국인이 코스피 주식을 팔았습니다', `${n(-k.flow, 0)}조 원 순매도`, sold > 0 ? `다만 주가가 오르던 ${mon(from)}부터 ${m}까지는 ${n(sold, 0)}조 원을 팔았습니다. 외국인의 매도만으로는 설명되지 않습니다.` : ''],
      num(fz) && fz < -3 && ['원화가 강해졌습니다', `원/달러 ${s(fz, 0)}%`, `${m} 평균 ${n(f0, 0)}원에서 ${md(fx1.asof)} ${n(fx1.close, 0)}원으로 내렸습니다. 메모리는 달러로 팔기 때문에, 이 사이트의 계산으로는 환율이 10% 내리면 ${y}년 영업이익이 약 ${n(-(eff[0] + eff[1]) / 2, 0)}% 줄어듭니다.`],
      num(us0) && us9.us10 >= us0 + .2 && ['미국 금리가 올랐습니다', `10년 금리 ${n(us9.us10, 2)}%`, `${m} 평균 ${n(us0, 2)}%에서 ${mon(us9.month)} 평균 ${n(us9.us10, 2)}%로 올랐습니다. 금리가 오르면 몇 년 뒤에 벌 이익의 지금 가치가 작아지고, 돈을 빌려 AI에 투자하는 기업의 부담도 커집니다.`],
    ].filter(Boolean);
    box.replaceChildren(...(fell.length > 1 ? [E('h3', 'big3', '크게 내린 날에 나온 까닭'), table([['날짜와 까닭'], ...COS.map(([, nm]) => [nm, 'r'])], fell.map(([d, p, h, x, o, u]) => [[b(md(d)), E('small', '', `${x} `, link(o, u))], P(p, 0), P(h, 0)]), {cls: 'hld fel', w: [52, 21, 27]}), E('h3', 'big3 gap28', '함께 일어난 일')] : []), E('p', 'd', `${m} 말 이후에 함께 일어난 일입니다. 어느 하나가 원인이라고 단정할 수는 없습니다.`), E('ul', 'rsn', L.map(([t, v, x]) => E('li', '', E('p', '', b(t), E('span', '', v)), x ? E('p', '', x) : ''))),
      E('h3', 'big3 gap28', '그런데 이익 전망은 왜 내리지 않았을까요'), E('p', 'd', `증권사 전망은 업황이 바뀔 때 늦게 바뀌었습니다. 2018년 12월에 나온 2019년 이익 전망은 실제 이익의 ${n(WERE[0][2] / WERE[0][5])}배(${A})와 ${n(WERE[1][2] / WERE[1][5])}배(${B})였습니다. 이번에는 ${y}년 물량의 많은 부분이 장기계약으로 묶여 있어 다르다는 의견도 있습니다.`), E('div', 'cx-end', E('button', {type: 'button', class: 'more', 'data-open': 'today-view', 'data-at': 'view-past'}, '과거의 전망과 실제')));
  },
  // 처음 온 사람이 묻는 것과 답이 있는 곳
  qna(box) {
    const K = [['왜 이렇게 내렸나요?', 'today-why', '이익과 이익에 매기는 값으로 나누어 봅니다'], ['실적이 좋은데 왜 의견이 갈리나요?', 'today-view', '두 쪽의 의견과 과거 전망의 기록을 봅니다'], ['이익이 줄면 주가는 얼마가 맞나요?', 'today-in', '메모리 가격이 움직이는 세 경우로 봅니다'], ['다시 오르는 것은 무엇으로 알 수 있나요?', 'today-next', '발표마다 좋은 쪽과 나쁜 쪽의 기준을 봅니다'], ['지금 사면 얼마나 기다려야 하나요?', 'today-hold', '과거 이맘때 샀을 때의 1년 뒤와 2년 뒤를 봅니다'], ['이익을 직접 넣어 볼 수 있나요?', 'calc', '막대를 움직여 주가를 계산합니다'], ['지금 주가는 비싼가요, 싼가요?', 'stock-val', 'PBR과 PER을 과거의 평균, 저점과 비교합니다'], ['배당은 언제 얼마를 받나요?', 'stock-div', '금액과 받을 수 있는 날을 봅니다'], ['AI 투자는 계속될 수 있나요?', 'q-fund', '빅테크의 자금 사정을 함께 봅니다']];
    box.replaceChildren(E('div', 'ml', K.map(([t, id, x]) => E('button', {type: 'button', class: 'mr', [document.getElementById(id).matches('.dt') ? 'data-open' : 'data-go']: id}, E('span', '', b(t), E('small', '', x)), E('i', {class: 'chev', 'aria-hidden': 'true'})))));
  },
  // 홈의 ‘몇 곳 모두 하락’이 어느 기관의 전망인지, 물량은 얼마나 계약했는지 보여 준다
  px28l(box) {
    const z = String(YR().z), h = px28(z), L = [...h.list].sort((p, q) => q.v - p.v), mx = Math.max(...L.map((x) => Math.abs(x.v))), c = D('lta').find((r) => r.id === 'hyn'); box.hidden = L.length < 3; if (box.hidden) return;
    box.replaceChildren(E('h3', 'big3', `${z}년 D램 가격은 ${h.dn.length === h.n ? `${h.n}곳이 모두 내린다고 봅니다` : `${h.n}곳 가운데 ${h.dn.length}곳이 내린다고 봅니다`}`), E('p', 'unit', 'HBM을 뺀 범용 D램 가격의 전년 대비 변화율(%)입니다. 위의 그림은 HBM을 넣은 평균이어서 값이 다릅니다.'), bars(L.map((x) => ({name: x.house, w: Math.abs(x.v) / mx * 100, c: x.v < 0 ? 'var(--d3)' : 'var(--u3)', val: `${s(x.v, 0)}%`})), {bl: '112px', br: '52px'}), E('p', 'note', c && /생산능력/.test(c.volume || '') ? `${B}는 ${c.volume}을 장기계약으로 팔기로 했다고 보도되었습니다.` : ''), E('div', 'cx-end', E('button', {type: 'button', class: 'more', 'data-open': 'supply-house'}, '기관별 전망')));
  },
  two(box) {
    const {R} = views(), cell = (x, k) => E('span', `vc ${k}${x[2] ? '' : ' no'}`, b(x[0]), sm(x[1]), x[2] ? '' : E('em', '', '지금은 근거가 되지 않음'));
    box.replaceChildren(E('p', 'vh', E('span', 'up', '실적이 이어진다는 쪽'), E('span', 'dn', '곧 꺾인다는 쪽')), ...R.map((r) => { const e = E('button', {type: 'button', class: 'vr'}, E('span', 'vt1', mark1(r.t)), cell(r.l, 'l'), cell(r.r, 'r')); e.addEventListener('click', () => { if (r.co) { pick.house = r.co; pick.bsort = `y${YR().z}`; } jump(r.go); if (r.rev) { const y1 = [...document.querySelectorAll('[data-co=rev] button')].find((x) => x.textContent.startsWith(r.rev)); if (y1) y1.click(); } }); return e; }));
  },
  // 창: 이름과 날짜를 밝힌 의견, 과거의 전망과 실제
  said(box) {
    const L = [['up', '걱정이 지나치다는 쪽'], ['dn', '곧 꺾인다는 쪽']].map(([k, t]) => [k, t, opinOf(k)]); box.hidden = L.some((x) => x[2].length < 2); if (box.hidden) return;
    box.replaceChildren(E('h3', 'big3', '기관과 전문가의 의견'), E('p', 'd', '최근 45일 안에 기사로 나온 의견입니다.'), E('div', 'said', L.map(([k, t, v]) => E('div', '', E('h4', k, t), E('ul', '', v.map(([d, who, x, o, u]) => E('li', '', b(who), E('span', '', x), sm(`${md(d)}, `, link(o, u)))))))));
  },
  fcast(box) {
    const now1 = (co) => (one('cons', (r) => r.co === co && r.period === '2026') || {}).op;
    box.replaceChildren(table([['이익을 낸 해'], ['12월의 전망', 'r'], ['실제 이익', 'r'], ['차이', 'r']], COS.flatMap(([co]) => [{c: 'grp', k: [coName(co)]}, ...WERE.filter((r) => r[1] === co).map((r) => { const open = r[5] === null, a = open ? now1(co) : r[5], d = (x) => (Math.abs(x) >= 100 ? 0 : 1); return [[b(`${r[0]}년`), sm(`전망은 ${String(r[3]).slice(0, 4)}년`)], n(r[2]), [n(a, d(a)), open ? sm('지금 전망') : ''], P(a - r[2], d(a - r[2]), '')]; })]), {cls: 'vt fct', w: [31, 25, 23, 21]}));
  },
  // 무엇으로 알아보나: 휴대폰에서는 한 줄을 이름과 지금 값, 좋은 쪽, 나쁜 쪽의 세 층으로 쌓고, 넓은 화면에서는 네 칸으로 놓는다. 누르면 그 자료가 있는 화면으로 간다
  watch(box) {
    const L = watch(), at = (r) => { const d = r.when ? 99 : daysTo(r.d); return r.when || `${md(r.d)} ${week(r.d)}${r.sure ? '' : ' 무렵'}${d <= 7 ? `, ${d > 0 ? `${d}일 뒤` : '오늘'}` : ''}`; };
    box.replaceChildren(E('div', 'wk', E('p', 'wkh', E('span', '', '자료와 날짜'), E('span', '', '지금'), E('span', 'up', '좋은 쪽'), E('span', 'dn', '나쁜 쪽')), L.map((r) => { const e = E('button', {type: 'button'}, E('span', 'l', sm(at(r)), b(r.t)), E('span', 'r', b(r.now), sm(r.sub)), ...(r.got ? [E('span', 'w got', r.got)] : [['up', '좋은 쪽', r.up], ['dn', '나쁜 쪽', r.dn]].map(([c, t, x]) => E('span', 'w', E('i', c, t), x)))); e.addEventListener('click', () => jump(r.go)); return e; })), toBtn('다른 일정 모두 보기', 'today-cal'));
  },
  brief3(box) {
    const r = briefNow(); if (!r) { box.replaceChildren(); return; } const pc = wideNav.matches;
    box.replaceChildren(E('dl', 'b3', [['의미', r.meaning], ...(pc ? [['확인할 것', r.next]] : [])].map(([t, v]) => E('div', '', E('dt', '', t), E('dd', '', cut1(v, pc ? 2 : 1))))));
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
const range = (i) => i.style.setProperty('--p', `calc(13px + (100% - 26px)*${((i.value - i.min) / (i.max - i.min)).toFixed(4)})`), ranges = () => $$('input[type=range]').forEach(range);
const paint = (root) => { $$('[data-grow]', root).forEach((e) => { delete e.dataset.grow; }); new Set($$('[data-t]', root).map((e) => e.dataset.t)).forEach(say); new Set($$('[data-v]', root).map((e) => e.dataset.v)).forEach(draw); ranges(); fit(root); };
// 넓은 화면에서 나란히 놓인 상자의 높이가 다르면 낮은 쪽의 아래가 빈다. 접어 둔 설명을 펴고, 그림, 막대 간격, 줄 사이, 문단 사이의 순서로 늘려 높이를 맞춘다
const room = (e) => { const s = getComputedStyle(e), k = [...e.children].filter((c) => c.offsetHeight), z = k.pop(); if (!z) return 0; const y = z.getBoundingClientRect(); return e.getBoundingClientRect().bottom - parseFloat(s.paddingBottom) - y.bottom + (s.display === 'flex' && k.length ? Math.max(0, y.top - last(k).getBoundingClientRect().bottom - 16) : 0); };
const fill = (e) => {
  let g = room(e); if (g < 3) return; const x = $('[data-v]', e) || e, f = $('[data-flex]', e), d = $('details[data-fill]:not([open],[data-mine])', e);
  if (d) { const h = e.offsetHeight; d.open = true; d.dataset.auto = '1'; if (e.offsetHeight > h + 1) { d.open = false; delete d.dataset.auto; } g = room(e); }
  if (f && g >= 14) { f.dataset.grow = Math.min(240, Math.floor(g)); draw(f.dataset.v); g = room(e); }
  const k = f ? 0 : $$('.bar', x).length; if (k && g >= 6) { x.style.setProperty('--air', `${Math.min(12, g / k / 2).toFixed(1)}px`); g = room(e); }
  const R = ($('table', x) ? $$('tbody tr', x) : $$(':scope>ul>li', x)).filter((r) => r.offsetHeight);
  if (R.length > 2 && g >= 6) { const a = Math.min(11, g / R.length / 2); R.forEach((r) => (r.tagName === 'TR' ? [...r.children] : [r]).forEach((c) => { const s = getComputedStyle(c), u = parseFloat(s.paddingTop), w = parseFloat(s.paddingBottom); c.style.paddingTop = `${u + a}px`; c.style.paddingBottom = `${w + a}px`; c.dataset.pd = '1'; })); g = room(e); }
  if (g < 3) return; const q = [...e.children].filter((c) => c.offsetHeight).length - 1 + $$(':scope>.wsy>p+p,:scope>[data-v]>.b100+.b100,:scope>[data-v]>*+.to', e).length; if (q > 0) { e.classList.add('sp'); e.style.setProperty('--sp', `${Math.min(40, g / q).toFixed(1)}px`); }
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
  const left = new Map(TERMS.filter(([, , at]) => !at || at === root.id)), spots = $$('.lead, .unit, .cap, .cap2, .stp td:first-child b, .trn td:first-child b, .cr, .d, .note, .hc, .wl dd, .dp, .src p, .b3 dd, .brief p, .brief li, .two p, .nx, .aqp p', root).filter((e) => !e.closest('.tool') && !shutIn(e) && e.clientWidth && !(e.closest('.ask') && !e.closest('.open') && !e.closest('.aqp')));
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

$$('[data-send]').forEach((e) => e.addEventListener('click', () => send(e)));

// ---------- 화면 이동 ----------
// 사파리는 30초에 100번 넘게 주소 기록을 고치면 오류를 낸다. 기록이 빠져도 화면은 바뀌게 한다
for (const k of ['replaceState', 'pushState']) { const f = history[k]; history[k] = (...a) => { try { f.apply(history, a); } catch (e) { /* 기록만 빠진다 */ } }; }
const tabs = $$('.tabs [role=tab]'), groups = $$('.dock button'), id0 = (t) => t.id.slice(2), of = (t) => t.parentElement.dataset.g, was = {}, wideNav = matchMedia('(min-width:1024px)');
// 메신저가 주소의 =와 쉼표를 %3D, %2C로 바꿔 보내도 같은 화면을 연다. 읽지 못하는 글자는 그대로 둔다
const hash0 = () => { const t = location.hash.slice(1); try { return decodeURIComponent(t); } catch (e) { return t; } };
const still = () => matchMedia('(prefers-reduced-motion:reduce)').matches;
// 예전 주소로 들어와도 같은 내용이 있는 곳을 연다
const MOVED = {__proto__: null, 'today-px': 'earn-target', 'calc-op': 'calc-ladder', 'calc-own': 'calc-ladder', debate: 'today', 'today-gap': 'today', 'today-num': 'today', 'today-more': 'today', 'today-sig': 'cycle-sig', 'today-two': 'today-view', 'today-duo': 'earn', ...Object.fromEntries(['earn-model', 'payout-try', 'stock-future', 'stock-px', 'stock-late', 'stock-after', 'stock-scn', 'calc-L', 'calc-ref', 'calc-money', 'calc-more'].map((k) => [k, 'calc'])), ...Object.fromEntries(['pay', 'price', 'rate', 'cash', 'd1', 'd2', 'd3', 'd4', 'n1', 'n2', 'n4', 'v27', 'v28', 'fx'].map((k) => [`calc-${k}`, 'calc-set'])), 'calc-parts': 'calc-how', 'calc-check': 'calc-how', 'calc-buy': 'payout-buy', 'stock-imp': 'earn-brokers', 'stock-pbr': 'stock-tab',
  // 2027년 1월 2일에 없앤 창은 같은 내용이 가장 가까운 상자로 보낸다
  'earn-lta': 'cycle-diff', 'earn-track': 'earn-cons', 'stock-agency': 'today-in', 'earn-peers': 'earn', 'earn-mu': 'earn', 'q-rev': 'earn-rev', 'debate-rev': 'earn-rev', payout: 'payout-size', 'payout-now': 'stock-div', 'payout-buyback': 'payout-buy', ...Object.fromEntries(['grid', 'mix', 'eq', 'price', 'rate', 'cash', 'rule', 'peer'].map((k) => [`payout-${k}`, 'payout-size'])), 'q-roe': 'payout-size', 'q-payout': 'payout-size', 'debate-roe': 'payout-size', 'debate-payout': 'payout-size', 'stock-flow': 'stock-mkt', 'stock-rel': 'stock', 'stock-price': 'stock', 'debate-priced': 'q-priced',
  ...Object.fromEntries(['low', 'past', 'six', 'map', 'phase', 'ways'].map((k) => [`cycle-${k}`, 'cycle-seq'])), 'cycle-implied': 'cycle', 'cycle-lead': 'cycle',
  ...Object.fromEntries(['peak', '64', 'ladder', 'nanya', 'read', 'now', 'mom', 'flow'].map((k) => [`price-${k}`, 'price'])), ...Object.fromEntries(['gap', 'server', 'nand', 'cap'].map((k) => [`price-${k}`, 'price-spot'])), 'price-fc': 'price-next', 'q-spot': 'price-spot', 'debate-spot': 'price-spot', 'price-dir': 'export-pv', 'price-dirs': 'export-pv',
  ...Object.fromEntries(['tab', 'site', 'cty', 'items'].map((k) => [`export-${k}`, 'export'])), 'q-mix': 'export-pv', 'debate-mix': 'export-pv', 'export-unit': 'export-pv', 'export-dir': 'export-pv',
  demand: 'supply', 'supply-sim': 'supply', 'supply-bal': 'supply', 'supply-invlist': 'supply-inv', 'demand-capex': 'supply-capex', 'demand-ocf': 'supply-ocf', 'demand-dc': 'supply-capex', 'demand-fund': 'q-fund', 'demand-set': 'supply', 'q-bom': 'supply', 'debate-bom': 'supply', 'debate-fund': 'q-fund',
  'hbm-co': 'hbm-next', 'hbm-fc': 'hbm-next', 'hbm-sell': 'hbm-buy', 'hbm-num': 'hbm', 'hbm-econ': 'hbm', 'hbm-cap': 'hbm', 'hbm-tw': 'hbm', 'debate-hbm': 'q-hbm', 'share-share': 'share', 'share-tab': 'share', 'share-process': 'share', 'share-move': 'share-px', 'share-watch': 'share', 'fab-tab': 'fab-line', 'fab-now': 'fab', 'fab-invest': 'fab-line', 'fab-equip': 'fab', 'debate-china': 'q-china', 'method-limit': 'method-how'};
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
  if (!same || keep) paint(p);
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
  dash.load({...window.HIST, ...d.d, brokers: (d.d.brokers || []).filter((r) => Date.parse(d.at) - Date.parse(r.asof) < 864e7)}); tickWhen(d.at); $('.app').classList.remove('wait'); ['when', 'foot', 'note1', 'at1'].forEach(say); let nm = '시장 전체와 비교'; try { nm = mktName(); } catch (x) { console.error('이름', x); } $('#stock-mkt').dataset.h = nm; 
  pxs = memo = zero = null;
  const nq = last(D('rev_series').filter((r) => r.target.includes('Q')).map((r) => r.target).sort()) || '2026Q4'; seg($('[data-co=rev]'), [[nq, `${nq[5]}분기`], ['2027', '2027년'], ['2028', '2028년 합산']], 'rev', () => { draw('rev'); say('revh'); });
  if (!pick.fab) pick.fab = 'sec';
  if (!ready) { if (readCode(kept2())) again1 = !untouched(); ['mm.calc', 'mm.calc2'].forEach((k) => box1(k, '')); ready = true; w = document.documentElement.clientWidth; open(hash0(), true); } else { paint(panel()); if (cur) paint(cur); }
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
