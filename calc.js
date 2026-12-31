// Earnings model shared by the forecasts below and the sliders on the page.
// Revenue = last reported quarter x price change x shipment change x exchange rate. Cost grows by 0.6 times shipment growth plus 2% a quarter.
window.MMmodel = (base, shipments, set, fx) => {
  const at = (q) => q.slice(0, 4) * 4 + Number(q[5]) - 1, name = (i) => `${Math.floor(i / 4)}Q${(i % 4) + 1}`, pct = (v) => 1 + v / 100;
  const known = new Map(shipments.filter((r) => r.co === base.id).map((r) => [at(r.quarter), r])), first = Math.min(...known.keys()), start = at(base.quarter);
  const index = (key, want) => { // shipment index: reported and guided quarters first, then one steady rate that meets each year's growth
    const v = new Map([[first, 1]]), mean = (y) => [0, 1, 2, 3].reduce((t, j) => t + v.get(y * 4 + j), 0) / 4;
    for (let y = Math.floor(first / 4); y <= 2028; y++) {
      const qs = [0, 1, 2, 3].map((j) => y * 4 + j).filter((i) => i > first), fill = (g) => qs.forEach((i) => v.set(i, v.get(i - 1) * (known.has(i) ? pct(known.get(i)[key]) : 1 + g)));
      if (qs.every((i) => known.has(i)) || !want[y]) { fill(0); continue; }
      const goal = mean(y - 1) * pct(want[y]); let lo = -0.6, hi = 0.9;
      for (let t = 0; t < 40; t++) { const g = (lo + hi) / 2; fill(g); if (mean(y) > goal) hi = g; else lo = g; }
    }
    return v;
  };
  const vd = index('dram', {2027: set.v27, 2028: set.v28}), vn = index('nand', {2027: set.w27, 2028: set.w28}), out = [];
  let dram = base.dram, nand = base.nand, cost = dram + nand + base.other - base.op * pct(base.bonus), level = 1;
  for (let i = start + 1; i < 2029 * 4; i++) {
    const quarter = name(i), y = quarter.slice(0, 4), half = Number(quarter[5]) < 3, gd = vd.get(i) / vd.get(i - 1), gn = vn.get(i) / vn.get(i - 1), won = i === start + 1 ? fx / base.fx : 1;
    let pd = y === '2026' ? set.d4 : y === '2027' ? (half ? set.d1 : set.d2) : set.d3; const pn = y === '2026' ? set.n4 : y === '2027' ? set.n1 : set.n2;
    if (set.flat !== undefined && y === '2027') pd = quarter[5] === '1' ? set.flat : 0;
    dram *= pct(pd) * gd * won; nand *= pct(pn) * gn * won; level *= pct(pd); cost *= (1 + 0.6 * (0.7 * (gd - 1) + 0.3 * (gn - 1))) * 1.02;
    const memory = dram + nand + base.other;
    out.push({quarter, rev: memory + base.rest_rev, op: (memory - cost) / pct(base.bonus) + base.rest_op, dram, nand, level});
  }
  return out;
};
dash.calc('monthly', {
  title: '월별 통합 자료', description: '2009~2025년 장기 자료 파일에 2026년 이후 월별 통계와 월말 주가를 이어 붙인 표입니다.',
  inputs: ['hist', 'official', 'stocks'],
  fn: (hist, official, stocks) => {
    const by = new Map();
    for (const rows of [hist, official, stocks]) for (const r of rows) {
      const o = by.get(r.month) || {month: r.month};
      for (const [k, v] of Object.entries(r)) if (!['id', 'month', 'final'].includes(k) && v !== null && v !== '') o[k] = Number(v);
      by.set(r.month, o);
    }
    return [...by.values()].sort((a, b) => (a.month < b.month ? -1 : 1));
  },
});
dash.calc('cycle', {
  title: 'D램 가격 국면', description: 'D램 수출물가의 최근 3개월 변화율과 그 전 3개월 변화율을 비교해 네 국면으로 나눈 결과입니다.',
  inputs: ['monthly'],
  fn: (monthly) => {
    const px = new Map(monthly.filter((r) => r.dram_px).map((r) => [r.month, r.dram_px]));
    const back = (m, n) => { const t = m.slice(0, 4) * 12 + Number(m.slice(5)) - 1 - n; return `${Math.floor(t / 12)}-${String((t % 12) + 1).padStart(2, '0')}`; };
    const out = [];
    for (const [month, v] of px) {
      const a = px.get(back(month, 3)), b = px.get(back(month, 6));
      if (!a || !b) continue;
      const chg3 = (v / a - 1) * 100, prev3 = (a / b - 1) * 100;
      const phase = chg3 > 0 ? (chg3 > prev3 ? '상승 가속' : '상승 둔화') : chg3 > prev3 ? '하락 둔화' : '하락 가속';
      const p = out[out.length - 1];
      out.push({month, chg3, prev3, phase, run: p && p.phase === phase ? p.run + 1 : 1});
    }
    return out;
  },
});
dash.calc('phase_now', {
  title: '현재 국면', description: '가장 최근 달의 D램 가격 국면과 지속 개월 수입니다.', inputs: ['cycle'],
  fn: (cycle) => cycle.slice(-1),
});
dash.calc('phase_stats', {
  title: '국면별 6개월 뒤 주가', description: '2010년 이후 매월 말, 전월 자료로 알 수 있던 국면별로 6개월 뒤 주가 변화율의 중앙값과 상승 확률을 구한 결과입니다.',
  inputs: ['monthly', 'cycle'],
  fn: (monthly, cycle) => {
    const ph = new Map(cycle.map((r) => [r.month, r.phase])), px = monthly.filter((r) => r.sec && r.hyn);
    const median = (a) => { const s = [...a].sort((x, y) => x - y), n = s.length; return n ? (s[(n - 1) >> 1] + s[n >> 1]) / 2 : null; };
    return ['상승 가속', '상승 둔화', '하락 가속', '하락 둔화'].map((phase, k) => {
      const sec = [], hyn = []; let episodes = 0, inside = false;
      px.forEach((r, i) => {
        const known = i > 0 && ph.get(px[i - 1].month) === phase;
        if (known && !inside) episodes += 1;
        inside = known;
        if (!known || !px[i + 6]) return;
        sec.push((px[i + 6].sec / r.sec - 1) * 100); hyn.push((px[i + 6].hyn / r.hyn - 1) * 100);
      });
      const win = (a) => (a.length ? (a.filter((v) => v > 0).length / a.length) * 100 : null);
      return {key: `p${k + 1}`, phase, months: sec.length, episodes, sec_med: median(sec), sec_win: win(sec), hyn_med: median(hyn), hyn_win: win(hyn)};
    });
  },
});
dash.calc('cycles', {
  title: '과거 사이클 비교', description: '사이클마다 D램 수출물가 상승률의 정점, 가격 고점, 두 회사 월말 주가의 고점과 이후 저점을 찾은 결과입니다.',
  inputs: ['monthly', 'cycle'],
  fn: (monthly, cycle) => {
    const windows = [['2016~2018년', '2016-01', '2019-06', '2019-06'], ['2020~2021년', '2020-01', '2022-12', '2023-06'], ['2023~2024년', '2023-01', '2025-06', '2025-06'], ['2025년~현재', '2025-06', '9999-12', '9999-12']];
    const best = (rows, get, sign) => rows.reduce((a, r) => (a === null || sign * get(r) > sign * get(a) ? r : a), null);
    const gap = (a, b) => (b.slice(0, 4) - a.slice(0, 4)) * 12 + Number(b.slice(5)) - a.slice(5);
    const lastPx = monthly.filter((r) => r.dram_px).slice(-1)[0].month;
    return windows.map(([name, from, to, end], k) => {
      const mom = best(cycle.filter((r) => r.month >= from && r.month <= to), (r) => r.chg3, 1);
      const top = best(monthly.filter((r) => r.dram_px && r.month >= from && r.month <= to), (r) => r.dram_px, 1);
      const stock = (k) => {
        const rows = monthly.filter((r) => r[k] && r.month >= from && r.month <= end), peak = best(rows.filter((r) => gap(top.month, r.month) <= 3), (r) => r[k], 1);
        const low = best(rows.filter((r) => r.month > peak.month), (r) => r[k], -1);
        return {peak: peak.month, lead: gap(peak.month, top.month), low: low.month, drop: (low[k] / peak[k] - 1) * 100, fall: gap(peak.month, low.month)};
      };
      const s = stock('sec'), h = stock('hyn'), open = to === '9999-12';
      return {key: `c${k + 1}`, name, open, mom_month: mom.month, mom: mom.chg3, px_month: top.month, px_open: open && top.month === lastPx, mom_lead: gap(mom.month, top.month),
        sec_peak: s.peak, sec_lead: s.lead, sec_low: s.low, sec_drop: s.drop, sec_fall: s.fall, hyn_peak: h.peak, hyn_low: h.low, hyn_drop: h.drop, hyn_fall: h.fall};
    });
  },
});
dash.calc('drawdown', {
  title: '삼성전자 고점 대비 하락률', description: '현재 월말 고점 대비 하락률과 과거 세 차례 사이클의 최대 하락률입니다.', inputs: ['cycles'],
  fn: (cycles) => [{now: cycles.find((r) => r.open).sec_drop, past: Math.min(...cycles.filter((r) => !r.open).map((r) => r.sec_drop))}],
});
dash.calc('sig_count', {
  title: '켜진 신호 수', description: '고점 신호와 저점 신호의 전체 개수와 켜진 개수입니다.', inputs: ['signals'],
  fn: (signals) => ['고점', '저점'].map((grp) => ({grp, total: signals.filter((r) => r.grp === grp).length, on: signals.filter((r) => r.grp === grp && r.on).length})),
});
dash.calc('spot_now', {
  title: '현물가 현황', description: '품목별 최근 현물가, 4주 전(28~49일 전 가운데 가장 가까운 날) 대비 변화율, 최근 1년 최고가 대비 변화율입니다.',
  inputs: ['spot'],
  fn: (spot) => [['ddr5', 'DDR5 16Gb'], ['ddr4', 'DDR4 8Gb'], ['tlc', '낸드 512Gb 웨이퍼']].map(([key, item]) => {
    const rows = spot.filter((r) => r[key]).sort((a, b) => (a.date < b.date ? -1 : 1)), last = rows[rows.length - 1], age = (r) => (Date.parse(last.date) - Date.parse(r.date)) / 864e5;
    const ref = rows.filter((r) => age(r) >= 28 && age(r) <= 49).pop(), top = rows.filter((r) => age(r) <= 365).reduce((a, r) => (r[key] > a[key] ? r : a));
    return {key, item, date: last.date, price: last[key], chg4w: ref ? (last[key] / ref[key] - 1) * 100 : null, ref_date: ref ? ref.date : null, peak: top[key], peak_date: top.date, from_peak: (last[key] / top[key] - 1) * 100};
  }),
});
dash.calc('gap', {
  title: '현물가와 계약가의 차이', description: 'DDR5 16Gb의 최근 현물가가 최근 고정거래가보다 몇 % 높거나 낮은지 계산한 값입니다.',
  inputs: ['spot_now', 'contract'],
  fn: (spot_now, contract) => {
    const s = spot_now.find((r) => r.key === 'ddr5'), c = contract.filter((r) => r.ddr5).sort((a, b) => (a.month < b.month ? -1 : 1)), last = c[c.length - 1], prev = c[c.length - 2];
    return [{spot: s.price, date: s.date, contract: last.ddr5, month: last.month, pct: (s.price / last.ddr5 - 1) * 100, mom: (last.ddr5 / prev.ddr5 - 1) * 100}];
  },
});
dash.calc('contract_chg', {
  title: '월별 계약가 상승률', description: '고정거래가의 전월 대비 변화율입니다.', inputs: ['contract'],
  fn: (contract) => {
    const c = [...contract].sort((a, b) => (a.month < b.month ? -1 : 1));
    return c.slice(1).map((r, i) => ({month: r.month, ddr4: (r.ddr4 / c[i].ddr4 - 1) * 100, nand: (r.nand / c[i].nand - 1) * 100}));
  },
});
dash.calc('stock_now', {
  title: '주가 현황', description: '최근 종가와 월말 종가 기준 최근 24개월 고점 대비 하락률입니다.', inputs: ['quotes', 'monthly'],
  fn: (quotes, monthly) => [['005930', 'sec'], ['000660', 'hyn']].map(([ticker, key]) => {
    const q = quotes.find((r) => r.ticker === ticker), rows = monthly.filter((r) => r[key]).slice(-25), top = rows.reduce((a, r) => (r[key] > a[key] ? r : a));
    return {ticker, name: q.name, price: q.price, chg: q.chg, asof: q.asof, peak_month: top.month, from_peak: (q.price / top[key] - 1) * 100};
  }),
});
dash.calc('export_now', {
  title: '최근 반도체 수출', description: '가장 최근에 발표된 반도체 수출 집계입니다. 월간 확정치가 없으면 1~20일, 1~10일 집계를 씁니다.', inputs: ['exports'],
  fn: (exports) => {
    const rows = [...exports].sort((a, b) => (a.month < b.month ? -1 : 1)), last = rows[rows.length - 1], full = rows.filter((r) => r.usd && r.yoy).pop();
    const [span, usd, yoy] = last.usd ? ['전체', last.usd, last.yoy] : last.d20_usd ? ['1~20일', last.d20_usd, last.d20_yoy] : ['1~10일', last.d10_usd, last.d10_yoy];
    return [{month: last.month, span, usd, yoy, full_month: full.month, full_yoy: full.yoy}];
  },
});
dash.calc('export_est', {
  title: '월별 수출과 이번 달 추정', description: '확정치가 없는 달은 1년 전 같은 달 수출액에 1~20일(없으면 1~10일) 증가율을 곱해 추정했습니다.', inputs: ['exports'],
  fn: (exports) => {
    const by = new Map(exports.map((r) => [r.month, r]));
    return [...exports].sort((a, b) => (a.month < b.month ? -1 : 1)).map((r) => {
      if (r.usd) return {month: r.month, usd: r.usd, yoy: r.yoy, est: false, basis: '확정'};
      const base = by.get(`${r.month.slice(0, 4) - 1}${r.month.slice(4)}`), yoy = r.d20_yoy ?? r.d10_yoy;
      return base && yoy !== null && yoy !== undefined ? {month: r.month, usd: base.usd * (1 + yoy / 100), yoy, est: true, basis: r.d20_yoy ? '1~20일 증가율로 추정' : '1~10일 증가율로 추정'} : null;
    }).filter(Boolean);
  },
});
dash.calc('nowcast', {
  title: 'SK하이닉스 다음 분기 매출 추정', description: '이천·청주의 메모리 수출로 계산한 다음 발표 분기의 매출(조 원)입니다. 계산 방법은 수출로 계산한 메모리 매출 자료와 같습니다.', inputs: ['cust_est'],
  fn: (cust_est) => cust_est.filter((r) => r.co === 'hyn').map((r) => ({quarter: r.quarter, base: r.base, exp_chg: r.exp_chg, est: r.est, lo: r.lo, hi: r.hi, cons: r.cons, diff: r.diff, partial: r.est_n, n: r.n, err: r.err})),
});
dash.calc('guide_view', {
  title: '가이던스와 컨센서스의 증가율', description: '마이크론은 직전 분기 매출, 국내 두 회사는 전년 영업이익(실적과 컨센서스 합계)과 비교한 증가율입니다.', inputs: ['guide', 'earnings', 'consensus'],
  fn: (guide, earnings, consensus) => {
    const total = (y, k) => { const v = earnings.filter((r) => r.quarter.startsWith(String(y)) && r[k]); return v.length === 4 ? v.reduce((t, r) => t + r[k], 0) : null; };
    const mu = [...guide].sort((a, b) => (a.asof < b.asof ? 1 : -1)).slice(0, 1).map((r) => ({id: r.id, name: r.name, next: r.next, unit: '억 달러', asof: r.asof, growth: (r.next / r.prev - 1) * 100, basis: '직전 분기 실적 대비'}));
    const kr = [['sec', '삼성전자', 'sec_op'], ['hyn', 'SK하이닉스', 'hyn_op']].map(([k, nm, op]) => { const c = consensus.filter((r) => r[k]).sort((a, b) => (a.date < b.date ? 1 : -1))[0], b = total(c.year - 1, op); return {id: k, name: `${nm} ${c.year}년 영업이익 컨센서스`, next: c[k], unit: '조 원', asof: c.date, growth: b ? (c[k] / b - 1) * 100 : null, basis: `${c.year - 1}년 예상치 대비`}; });
    return [...mu, ...kr];
  },
});
dash.calc('consensus_now', {
  title: '영업이익 컨센서스의 최근 변화', description: '가장 최근의 연간 영업이익 컨센서스를 한 달가량 전(25~75일 전 가운데 가장 가까운 날) 값과 비교한 변화율입니다.', inputs: ['consensus'],
  fn: (consensus) => [['sec', '삼성전자'], ['hyn', 'SK하이닉스']].map(([key, name]) => {
    const c = consensus.filter((r) => r[key]).sort((a, b) => (a.date < b.date ? -1 : 1)), last = c[c.length - 1], age = (r) => (Date.parse(last.date) - Date.parse(r.date)) / 864e5, ref = c.filter((r) => r.year === last.year && age(r) >= 25 && age(r) <= 75).pop();
    return {key, name, year: last.year, date: last.date, value: last[key], ref_date: ref ? ref.date : null, ref: ref ? ref[key] : null, chg: ref ? (last[key] / ref[key] - 1) * 100 : null};
  }),
});
dash.calc('capex_sum', {
  title: '빅테크 분기 투자 합계', description: '아마존, 알파벳, 마이크로소프트, 메타, 오라클, 스페이스X의 설비투자 합계(억 달러)와 1년 전 같은 분기 대비 증가율입니다. 회사 전체 금액입니다.', inputs: ['capex'],
  fn: (capex) => {
    const rows = [...capex].sort((a, b) => (a.quarter < b.quarter ? -1 : 1)).map((r) => ({quarter: r.quarter, five: (r.msft + r.googl + r.amzn + r.meta + r.orcl) * 10, spcx: r.spcx ? r.spcx * 10 : null})).map((r) => ({...r, count: r.spcx === null ? 5 : 6, total: r.five + (r.spcx || 0)}));
    return rows.map((r) => { const p = rows.find((b) => b.quarter === `${r.quarter.slice(0, 4) - 1}${r.quarter.slice(4)}`); if (!p) return {...r, yoy: null}; const all = r.spcx !== null && p.spcx !== null; return {...r, yoy: ((all ? r.total : r.five) / (all ? p.total : p.five) - 1) * 100}; });
  },
});
dash.calc('plan_now', {
  title: '빅테크 연간 투자 전망과 변화', description: '5개사 컨센서스에 스페이스X를 더한 연도별 합계(억 달러)와 증가율, 직전에 확인한 5개사의 2027년 전망 대비 변화율입니다.', inputs: ['capexplan', 'bigcapex'],
  fn: (capexplan, bigcapex) => {
    const c = [...capexplan].sort((a, b) => (a.asof < b.asof ? -1 : 1)), z = c.filter((r) => r.y2025 && r.y2026).pop(), prev = c.filter((r) => r.asof < z.asof && r.y2027).pop(), x = bigcapex.find((r) => r.id === 'spcx') || {}, add = (y) => x[`y${y}`] || 0;
    return [['2025', z.y2025, null], ['2026', z.y2026, z.y2025], ['2027', z.y2027, z.y2026]].map(([year, v, b]) => ({year, five: v * 10, spcx: add(year) * 10, usd: (v + add(year)) * 10, growth: b ? ((v + add(year)) / (b + add(year - 1)) - 1) * 100 : null, asof: z.asof, revision: year === '2027' && prev ? (v / prev.y2027 - 1) * 100 : null, prev_asof: prev ? prev.asof : null}));
  },
});
dash.calc('dc_now', {
  title: '데이터센터 건설과 착공 현황', description: '최근 건설지출(연율, 억 달러)의 전년 대비 증가율과 최근 분기 신규 착공 용량의 직전 분기 대비 변화율입니다.', inputs: ['dcspend', 'dcstart'],
  fn: (dcspend, dcstart) => {
    const s = [...dcspend].sort((a, b) => (a.month < b.month ? -1 : 1)), l = s[s.length - 1], p = s.find((r) => r.month === `${l.month.slice(0, 4) - 1}${l.month.slice(4)}`), g = [...dcstart].sort((a, b) => (a.quarter < b.quarter ? -1 : 1)), a = g[g.length - 1], b = g[g.length - 2];
    return [{month: l.month, spend: l.saar * 10, yoy: p ? (l.saar / p.saar - 1) * 100 : null, quarter: a.quarter, gw: a.gw, prev_gw: b.gw, chg: (a.gw / b.gw - 1) * 100}];
  },
});
dash.calc('taiwan_now', {
  title: '난야·TSMC 최근 월매출', description: '난야의 전월 대비와 전년 대비 변화율, TSMC의 전년 대비 증가율입니다.', inputs: ['taiwan'],
  fn: (taiwan) => {
    const t = [...taiwan].sort((a, b) => (a.month < b.month ? -1 : 1)), n = t.filter((r) => r.nanya), l = n[n.length - 1], y = n.find((r) => r.month === `${l.month.slice(0, 4) - 1}${l.month.slice(4)}`), m = t.filter((r) => r.tsmc_yoy).pop();
    return [{month: l.month, nanya: l.nanya, mom: (l.nanya / n[n.length - 2].nanya - 1) * 100, yoy: y ? (l.nanya / y.nanya - 1) * 100 : null, tsmc_month: m.month, tsmc_yoy: m.tsmc_yoy}];
  },
});
dash.calc('inventory', {
  title: '재고와 출하 증가율', description: '전자부품·컴퓨터·영상·통신장비 업종의 재고지수와 출하지수를 1년 전과 비교한 증가율의 3개월 평균입니다.', inputs: ['monthly'],
  fn: (monthly) => {
    const by = new Map(monthly.map((r) => [r.month, r])), yoy = (r, k) => { const p = by.get(`${r.month.slice(0, 4) - 1}${r.month.slice(4)}`); return p && p[k] && r[k] ? (r[k] / p[k] - 1) * 100 : null; };
    const g = monthly.map((r) => ({month: r.month, inv: yoy(r, 'inv'), ship: yoy(r, 'ship')})).filter((r) => r.inv !== null && r.ship !== null);
    return g.slice(2).map((r, i) => { const w = [g[i], g[i + 1], r], m = (k) => (w[0][k] + w[1][k] + w[2][k]) / 3; return {month: r.month, inv: m('inv'), ship: m('ship'), gap: m('inv') - m('ship')}; });
  },
});
dash.calc('inventory_now', {title: '최근 재고와 출하 증가율', description: '재고·출하 증가율의 가장 최근 달 값입니다.', inputs: ['inventory'], fn: (inventory) => inventory.slice(-1)});
dash.calc('equipment', {
  title: '반도체 장비 수입 증가율', description: '반도체 제조용 장비 수입금액지수의 최근 12개월 합계를 그 전 12개월 합계와 비교한 증가율입니다.', inputs: ['monthly'],
  fn: (monthly) => {
    const e = monthly.filter((r) => r.equip), out = [];
    for (let i = 23; i < e.length; i++) { const s = (a) => e.slice(a, a + 12).reduce((t, r) => t + r.equip, 0); out.push({month: e[i].month, growth: (s(i - 11) / s(i - 23) - 1) * 100}); }
    return out;
  },
});
dash.calc('equipment_now', {title: '최근 장비 수입 증가율', description: '장비 수입 증가율의 가장 최근 달 값입니다.', inputs: ['equipment'], fn: (equipment) => equipment.slice(-1)});
dash.calc('wafer', {
  title: '범용 D램에 남는 웨이퍼', description: '삼성전자와 SK하이닉스의 생산능력 합계 증가율에, 메모리 3사의 HBM 웨이퍼 비중 전망을 그대로 적용해 HBM을 뺀 웨이퍼 증가율을 계산했습니다.', inputs: ['capacity', 'hbmshare'],
  fn: (capacity, hbmshare) => {
    const k = capacity.filter((r) => ['SEC', 'HYN'].includes(r.id)), a = k.reduce((t, r) => t + r.end2026, 0), b = k.reduce((t, r) => t + r.end2027, 0), h = [...hbmshare].sort((x, y) => (x.asof < y.asof ? -1 : 1)).pop();
    return [{total: (b / a - 1) * 100, share26: h.wafer2026, share27: h.wafer2027, rest: ((b * (100 - h.wafer2027)) / (a * (100 - h.wafer2026)) - 1) * 100}];
  },
});
dash.calc('capacity_chg', {
  title: '업체별 생산능력 증가율', description: '2026년 말 대비 2027년 말 월간 웨이퍼 생산능력의 증가율입니다.', inputs: ['capacity'],
  fn: (capacity) => [...capacity].sort((a, b) => a.order - b.order).map((r) => ({id: r.id, maker: r.maker, end2026: r.end2026, end2027: r.end2027, growth: (r.end2027 / r.end2026 - 1) * 100})),
});
dash.calc('house_mid', {
  title: '기관 전망의 중앙값', description: '숫자로 공개된 2027~2028년 D램 공급·수요 증가율 전망의 중앙값과 기관 수입니다.', inputs: ['houses'],
  fn: (houses) => [['s27', '2027년 공급'], ['d27', '2027년 수요'], ['s28', '2028년 공급'], ['d28', '2028년 수요']].map(([key, item]) => {
    const v = houses.map((r) => r[key]).filter((x) => x !== null && x !== undefined).sort((a, b) => a - b), n = v.length;
    return {key, item, median: n ? (v[(n - 1) >> 1] + v[n >> 1]) / 2 : null, count: n};
  }),
});

// --- earnings forecasts ------------------------------------------------------
dash.calc('usdkrw', {
  title: '계산에 쓰는 환율', description: '원/달러 환율의 최근 종가를 10원 단위로 반올림한 값입니다. 종가가 없으면 최근 월평균을 씁니다.', inputs: ['quotes', 'monthly'],
  fn: (quotes, monthly) => { const q = quotes.find((r) => r.ticker === 'USDKRW'), m = monthly.filter((r) => r.usdkrw).pop(), v = q && q.price ? q.price : m.usdkrw; return [{fx: Math.round(v / 10) * 10, close: v, asof: q && q.price ? q.asof : m.month}]; },
});
dash.calc('forecast', {
  title: '분기별 실적 계산', description: '최근 분기의 D램·낸드 매출에 가격 등락률, 출하 증가율, 환율 변화를 곱해 매출을 구하고, 비용은 출하 증가의 0.6배에 분기 2%를 더해 늘어난다고 보고 뺐습니다. 성과급(SK하이닉스 영업이익의 10%, 삼성전자 반도체 영업이익의 10.5%)도 뺐습니다.',
  inputs: ['modelbase', 'shipments', 'modelcase', 'usdkrw'],
  fn: (modelbase, shipments, modelcase, usdkrw) => modelcase.flatMap((c) => modelbase.flatMap((b) => window.MMmodel(b, shipments, c, usdkrw[0].fx).map((r) => ({key: `${c.id}-${b.id}-${r.quarter}`, case: c.id, co: b.id, ...r})))),
});
dash.calc('forecast_year', {
  title: '연간 실적 계산', description: '발표된 분기는 실적을, 나머지 분기는 계산값을 더한 연간 매출과 영업이익(조 원)입니다.', inputs: ['forecast', 'earnings'],
  fn: (forecast, earnings) => {
    const keys = [...new Set(forecast.map((r) => `${r.case}-${r.co}`))];
    return keys.flatMap((k) => {
      const [c, co] = k.split('-'), rows = forecast.filter((r) => r.case === c && r.co === co), next = rows[0], done = earnings.filter((r) => r.kind === '실적' || r[`${co}_done`]);
      const years = ['2026', '2027', '2028'].map((y) => {
        const a = done.filter((r) => r.quarter.startsWith(y) && r.quarter < next.quarter), b = rows.filter((r) => r.quarter.startsWith(y));
        return {key: `${k}-${y}`, case: c, co, period: y, rev: a.reduce((t, r) => t + r[`${co}_rev`], 0) + b.reduce((t, r) => t + r.rev, 0), op: a.reduce((t, r) => t + r[`${co}_op`], 0) + b.reduce((t, r) => t + r.op, 0), n: a.length + b.length};
      }).filter((r) => r.n === 4);
      return [{key: `${k}-${next.quarter}`, case: c, co, period: next.quarter, rev: next.rev, op: next.op, n: 1}, ...years];
    });
  },
});
dash.calc('broker_stat', {
  title: '증권사 전망의 분포', description: '목록에 있는 증권사의 영업이익 전망에서 구한 최저, 중앙값, 최고와 기관 수입니다.', inputs: ['brokers', 'cons'],
  fn: (brokers, cons) => {
    const next = cons.map((r) => r.period).filter((p) => p.includes('Q')).sort().pop(), use = (r, f) => r[f] && (f !== 'q' || r.qp === next), mid = (v) => (v.length ? (v[(v.length - 1) >> 1] + v[v.length >> 1]) / 2 : null);
    return ['sec', 'hyn'].flatMap((co) => [['q', next], ['y2026', '2026'], ['y2027', '2027'], ['y2028', '2028'], ['target', 'target']].map(([f, period]) => {
      const v = brokers.filter((r) => r.co === co && use(r, f)).map((r) => r[f]).sort((a, b) => a - b);
      return {key: `${co}-${period}`, co, period, n: v.length, lo: v.length ? v[0] : null, mid: mid(v), hi: v.length ? v[v.length - 1] : null};
    }));
  },
});
dash.calc('cons_view', {
  title: '컨센서스와 계산값 비교', description: '기간별 컨센서스에 1년 전 대비 증가율, 증권사 전망의 범위, 이 사이트의 기준 계산값을 붙인 표입니다. 1년 전 값은 발표된 실적이 있으면 실적을, 없으면 컨센서스를 씁니다.',
  inputs: ['cons', 'earnings', 'broker_stat', 'forecast_year'],
  fn: (cons, earnings, broker_stat, forecast_year) => {
    const actual = (co, p) => { const r = earnings.filter((e) => (e.kind === '실적' || e[`${co}_done`]) && (p.includes('Q') ? e.quarter === p : e.quarter.startsWith(p))); return r.length === (p.includes('Q') ? 1 : 4) ? r.reduce((t, e) => t + e[`${co}_op`], 0) : null; };
    const now = cons.filter((r) => r.period.includes('Q') && !earnings.some((e) => e.quarter === r.period && e.kind === '실적')).map((r) => r.period).sort()[0];
    return cons.filter((r) => (r.period.includes('Q') ? r.period === now : actual(r.co, r.period) === null)).map((r) => {
      const prev = `${r.period.slice(0, 4) - 1}${r.period.slice(4)}`, base = actual(r.co, prev) ?? (cons.find((c) => c.co === r.co && c.period === prev) || {}).op ?? null;
      const b = broker_stat.find((x) => x.key === `${r.co}-${r.period}`), f = forecast_year.find((x) => x.case === 'base' && x.co === r.co && x.period === r.period);
      return {key: `${r.co}-${r.period}`, co: r.co, period: r.period, quarter: r.period.includes('Q'), rev: r.rev, op: r.op, yoy: base ? (r.op / base - 1) * 100 : null, lo: b && b.n > 1 ? b.lo : null, hi: b && b.n > 1 ? b.hi : null, n: b ? b.n : 0, est: f ? f.op : null, est_rev: f ? f.rev : null, diff: f ? (f.op / r.op - 1) * 100 : null, real: actual(r.co, r.period), beat: actual(r.co, r.period) ? (actual(r.co, r.period) / r.op - 1) * 100 : null, asof: r.asof, note: r.note, url: r.url};
    }).sort((a, b) => (a.quarter === b.quarter ? (a.period < b.period ? -1 : 1) : a.quarter ? -1 : 1));
  },
});
dash.calc('rev_series', {
  title: '컨센서스의 변화', description: '다음 분기, 2027년, 2028년 영업이익 컨센서스를 확인한 날짜별로 이은 자료입니다(조 원).', inputs: ['consensus', 'revisions'],
  fn: (consensus, revisions) => [...consensus.map((r) => ({key: `${r.year}-${r.date}`, target: String(r.year), date: r.date, sec: r.sec, hyn: r.hyn, sum: r.sec && r.hyn ? r.sec + r.hyn : null})), ...revisions.map((r) => ({key: `${r.target}-${r.date}`, target: r.target, date: r.date, sec: r.sec, hyn: r.hyn, sum: r.sum}))].sort((a, b) => (a.date < b.date ? -1 : 1)),
});
dash.calc('rev_now', {
  title: '컨센서스의 고점 대비 변화', description: '목표 기간별로 가장 최근 컨센서스를 지금까지 확인한 최고치와 비교한 변화율입니다. 2028년은 두 회사 합산입니다.', inputs: ['rev_series'],
  fn: (rev_series) => [...new Set(rev_series.map((r) => r.target))].flatMap((target) => ['sec', 'hyn', 'sum'].map((co) => {
    const v = rev_series.filter((r) => r.target === target && r[co]); if (!v.length) return null;
    const top = v.reduce((a, r) => (r[co] >= a[co] ? r : a)), last = v[v.length - 1];
    return {key: `${co}-${target}`, target, co, value: last[co], date: last.date, top: top[co], top_date: top.date, chg: (last[co] / top[co] - 1) * 100, n: v.length};
  }).filter(Boolean)),
});

// --- valuation -----------------------------------------------------------------
// Payouts: the policy returns a share (r.ratio, %) of free cash flow. Free cash flow is taken as a fixed share of net income: the published forecast for
// r.fcf_year over the net income in the operating profit consensus of the day it came out (r.fcf_op). When the consensus moves, free cash flow moves with
// it. Without a forecast the plan's share of net income (b.payout, %) is used instead. Amounts are in trillion won.
window.MMpay = {
  mid: (r) => (r ? (r.left_lo + r.left_hi) / 2 : 0),
  op: (r, cons) => (cons.find((x) => x.co === r.id && x.period === String(r.fcf_year)) || {}).op,
  conv: (b, r, cons) => { const op = r && r.fcf && (r.fcf_op || window.MMpay.op(r, cons)); return op ? r.fcf / ((op * b.ni_ratio) / 100) : null; },
  // free cash flow of r.fcf_year at today's consensus
  fcf: (r, cons) => { const op = window.MMpay.op(r, cons); return r.fcf_op && op ? (r.fcf * op) / r.fcf_op : r.fcf; },
  share: (b, r, conv, pay) => (conv === null ? b.payout / 100 : ((pay ?? r.ratio) / 100) * conv),
  // money leaving equity in year y, when ni is the profit still to come that year. Once only the fourth quarter is left, just the payments already
  // decided (b.paid, won per share) leave that year and the rest of the year's plan (left) leaves in the next one
  out: (b, r, conv, y, ni, pay) => {
    const late = r && r.year === b.year && b.quarter[5] === '3';
    return y === b.year && late ? (b.paid * b.shares) / 1e4 : (r && y === r.year + 1 && (late || r.year < b.year) ? window.MMpay.mid(r) : 0) + ni * window.MMpay.share(b, r, conv, pay);
  },
};
dash.calc('valuation', {
  title: '밸류에이션', description: '최근 종가를 주당순이익과 주당순자산으로 나눈 값입니다. 올해 이익은 발표된 순이익에 남은 분기 컨센서스를 더했고, 이후 연도는 영업이익 컨센서스에 순이익 비율(약 80~82%, 에프앤가이드 순이익 컨센서스 기준)을 곱했습니다. 주당순자산은 지금 정책대로 잉여현금흐름의 50%를 주주에게 돌려주고 나머지가 쌓인다고 가정했습니다. 2026년 몫 가운데 아직 돌려주지 않은 금액은 2027년에 뺐습니다.',
  inputs: ['quotes', 'valbase', 'cons', 'earnings', 'bps', 'returns'],
  fn: (quotes, valbase, cons, earnings, bps, returns) => valbase.flatMap((b) => {
    const price = quotes.find((q) => q.ticker === (b.id === 'sec' ? '005930' : '000660')).price, div = returns.find((r) => r.id === b.id) || {}, conv = window.MMpay.conv(b, div, cons);
    const row = (period, eps, book, before, dps) => ({key: `${b.id}-${period}`, co: b.id, period, price, eps, bps: book, per: price / eps, pbr: price / book, roe: (eps / ((book + before) / 2)) * 100, dps, dy: dps ? (dps / price) * 100 : null});
    const end = (y) => (bps.find((r) => r.month === `${y}-12`) || {})[b.id], back = (m, n) => { const t = m.slice(0, 4) * 12 + Number(m.slice(5)) - 1 - n; return t; };
    const prev = end(b.year - 1), prev2 = end(b.year - 2), q = Number(b.quarter[5]), ago = prev2 + ((prev - prev2) * q) / 4; // book value four quarters earlier, on a straight line between year-ends
    const out = [row('ttm', b.eps_ttm, b.bps, ago, div.dps_ttm)];
    const done = earnings.filter((e) => (e.kind === '실적' || e[`${b.id}_done`]) && e.quarter.startsWith(String(b.year)) && e.quarter <= b.quarter).reduce((t, e) => t + e[`${b.id}_op`], 0), ratio = b.ni_ratio / 100;
    let book = prev, last = b.bps;
    for (const c of cons.filter((r) => r.co === b.id && !r.period.includes('Q') && Number(r.period) >= b.year).sort((x, y) => (x.period < y.period ? -1 : 1))) {
      const first = Number(c.period) === b.year, eps = first ? (b.ni_ytd + (c.op - done) * ratio) / b.shares * 1e4 : (c.op * ratio) / b.shares * 1e4, rest = (first ? c.op - done : c.op) * ratio;
      const next = last + ((rest - window.MMpay.out(b, div, conv, Number(c.period), rest)) / b.shares) * 1e4;
      out.push(row(c.period, eps, next, book, Number(c.period) === div.year ? div.dps : null)); book = next; last = next;
    }
    return out;
  }),
});
dash.calc('implied', {
  title: '현재 주가에 반영된 이익', description: '현재 주가를 과거 평균 PER로 나눈 주당순이익을 영업이익으로 바꾼 값입니다. 평균 PER은 2010년 이후 12개월 선행 기준으로 삼성전자 약 8배, SK하이닉스 약 6배입니다(하나증권).',
  inputs: ['quotes', 'valbase', 'cons'],
  fn: (quotes, valbase, cons) => valbase.map((b) => {
    const price = quotes.find((q) => q.ticker === (b.id === 'sec' ? '005930' : '000660')).price, op = ((price / b.per_avg) * b.shares) / 1e4 / (b.ni_ratio / 100), c = cons.find((r) => r.co === b.id && r.period === '2027');
    return {co: b.id, name: b.name, price, per_avg: b.per_avg, op, cons: c.op, gap: (op / c.op - 1) * 100};
  }),
});
// --- payouts and the profit after the consensus years ---------------------------
// Today's price is read as the payouts still to come in the consensus years plus a constant profit afterwards that is paid out in full, both discounted at
// the required return. A residual income model without growth gives the same answer. Options: pay = share of free cash flow returned from the year after the
// plan year (%), cut = scale of the forecasts that are not mostly reported yet, all = the cash left at the end of the last forecast year is handed out too,
// plan = net income by year that replaces the consensus. Net cash also falls by an acquisition already agreed on (r.deal, paid in r.deal_year); equity does not.
window.MMval = {
  all: (co) => ({b: D('valbase').find((r) => r.id === co), r: D('returns').find((r) => r.id === co), q: D('quotes').find((r) => r.ticker === (co === 'sec' ? '005930' : '000660')), rows: D('valuation').filter((r) => r.co === co && r.period !== 'ttm'), cons: D('cons'), rates: D('rates')}),
  // The required return used when none is chosen: the rounded mean of three methods, set on 2026-12-31 and to be reviewed once a year after the final
  // results at the end of January. valbase.coe is the long-run average a broker published. It is only shown for comparison
  usual: (b) => (b.id === 'sec' ? 10 : 13),
  // what a holder still gets from this year's plan, won per share. The year-end dividend belongs to whoever held the share on the record date
  due: ({b, r, q}) => (r ? (window.MMpay.mid(r) / b.shares) * 1e4 - (r.exdate && q.asof >= r.exdate ? r.dps_last || 0 : 0) : 0),
  // cash left in the company earns the 10-year treasury yield after corporate tax
  keep: (rates) => { const k = (rates || []).find((r) => r.id === 'kr10'); return (k ? k.value : 3.7) * (1 - 0.275); },
  years: (y, q) => Math.max(0, (Date.UTC(y, 11, 31) - Date.parse(q.asof)) / 31536e6),
  path: ({b, r, q, rows, cons}, {pay, cut = 1, all = false, plan} = {}) => {
    const done = +b.quarter.slice(0, 4), u = b.shares / 1e4, conv = window.MMpay.conv(b, r, cons), own = window.MMpay.share(b, r, conv, pay), part = b.quarter[5] !== '4', v = []; let eq = b.bps * u, cash = (r && r.cash) || 0;
    for (const x of rows) {
      const y = +x.period, open = y > done || (y === done && +b.quarter[5] < 3), k = open ? cut : 1, ni = plan && plan[y] !== undefined ? plan[y] : x.eps * k * u, rest = y === b.year && part ? ni - b.ni_ytd : ni, deal = r && r.deal && r.deal_year === y ? r.deal : 0, last = x === rows[rows.length - 1];
      const fcf = rest * (conv ?? 1), was = eq, out = window.MMpay.out(b, r, conv, y, rest, pay), more = all && last ? Math.max(0, cash + fcf - out - deal) : 0; eq += rest - out - more; cash += fcf - out - deal - more;
      v.push({year: y, open, ni, fcf: ni * (conv ?? 1), own: r && y <= r.year ? 0 : rest * own, more, eq, cash, roe: (ni / ((eq + was) / 2)) * 100, t: window.MMval.years(y, q)});
    }
    return v;
  },
  // present value of the payouts up to the last forecast year, won per share
  soon: (x, v, rate) => window.MMval.due(x) + v.reduce((s, y) => s + (((y.own * Math.min(1, y.t) + y.more) / x.b.shares) * 1e4) / (1 + rate / 100) ** y.t, 0),
  after: (x, {rate, ...o} = {}) => {
    const {b, q} = x, v = window.MMval.path(x, o), z = v[v.length - 1], k = (rate ?? window.MMval.usual(b)) / 100, grow = (1 + k) ** z.t, eps = k * (q.price - window.MMval.soon(x, v, k * 100)) * grow, ni = (eps * b.shares) / 1e4, side = (z.cash * window.MMval.keep(x.rates)) / 100;
    return {from: z.year + 1, path: v, rate: k * 100, ni, side, biz: ni - side, book: z.eq, cash: z.cash, roe: (ni / z.eq) * 100};
  },
  // value per share when the profit after the forecasts is given
  value: (x, {rate, ni, ...o}) => { const v = window.MMval.path(x, o), z = v[v.length - 1], k = rate / 100; return window.MMval.soon(x, v, rate) + (((ni / x.b.shares) * 1e4) / k) / (1 + k) ** z.t; },
  // yearly return at today's price: biz is the yearly profit of the business after the forecasts, to which the interest on the cash left is added
  irr: (x, {biz, ...o}) => {
    const z = window.MMval.path(x, o).pop(), ni = biz + (z.cash * window.MMval.keep(x.rates)) / 100; let lo = 0.1, hi = 200;
    for (let i = 0; i < 60; i++) { const m = (lo + hi) / 2; if (window.MMval.value(x, {rate: m, ni, ...o}) > x.q.price) lo = m; else hi = m; }
    return (lo + hi) / 2;
  },
  // What a share is worth to a holder who never sells. A buyback at the calculated value changes nothing for that holder, so the price paid decides the effect.
  // The price is taken to go from today's to the calculated value by the end of the last forecast year at one constant yearly return, the way a discount bond
  // goes to par. With stay the yield in today's price lasts for ever instead. buy = share of the payouts after the plan year spent on buybacks (%),
  // plain = the value when all of it is paid as dividends, cut = shares retired (%), paid = the price in each year, won.
  hold: (x, {rate, biz, buy = 0, stay = false, ...o}) => {
    const V = window.MMval, v = V.path(x, o), z = v[v.length - 1], T = z.t, u = 1e4 / x.b.shares, due = V.due(x), k = Math.log(1 + rate / 100), part = buy / 100, ni = biz + (z.cash * V.keep(x.rates)) / 100, end = ni / (rate / 100);
    const late = v.filter((y) => y.t > 0 && (y.own || y.more)).map((y) => ({year: y.year, t: y.t, own: y.own * Math.min(1, y.t), more: y.more}));
    // all that is still to be paid from time t on, valued at time t, trillion won. g is a continuous yearly return
    const at = (g, tail, t) => late.reduce((s, y) => s + (y.t < t ? 0 : (y.own + y.more) * Math.exp(-g * (y.t - t))), 0) + tail * Math.exp(-g * (T - t));
    let g = k, tail = end;
    if (stay) { const r = V.irr(x, {biz, ...o}) / 100; g = Math.log(1 + r); tail = ni / r; }
    else if (T > 0) { let lo = -50 / T, hi = 50 / T; for (let i = 0; i < 90; i++) { const m = (lo + hi) / 2; if (due + at(m, end, 0) * u > x.q.price) lo = m; else hi = m; } g = (lo + hi) / 2; }
    let left = 1, value = due; const paid = [];
    for (const y of late) { // the buyback comes first, then the dividend on the shares that are left
      const all = at(g, tail, y.t); if (y.own) paid.push({year: y.year, price: (all * u) / left}); left *= 1 - Math.min(0.999999, (y.own * part) / all);
      value += (((y.own * (1 - part) + y.more) * u) / left) * Math.exp(-k * y.t);
    }
    return {value: value + ((end * u) / left) * Math.exp(-k * T), plain: due + at(k, end, 0) * u, cut: (1 - left) * 100, paid};
  },
  // how much the value moves when the required return changes by one point, with the profit after the forecasts fixed
  swing: (x, o = {}) => { const a = window.MMval.after(x, o), f = (d) => window.MMval.value(x, {...o, rate: a.rate + d, ni: a.ni}); return ((f(-0.5) - f(0.5)) / x.q.price) * 100; },
  now: (co, req = 'avg', o = {}) => window.MMval.after(window.MMval.all(co), {rate: req === 'avg' ? undefined : +req, ...o}),
};
// The columns of the payout tables: today's policy, half way to everything, all of free cash flow, and the cash already piled up as well
window.MMpay.steps = (r) => { const p = (r && r.ratio) || 50, m = p < 70 ? 75 : Math.round((p + 100) / 2); return [['now', {pay: p}], ['mid', {pay: m}], ['full', {pay: 100}], ['all', {pay: 100, all: true}]]; };
const payset = (b, valuation, quotes, returns, cons, rates) => ({b, r: returns.find((r) => r.id === b.id), q: quotes.find((r) => r.ticker === (b.id === 'sec' ? '005930' : '000660')), rows: valuation.filter((r) => r.co === b.id && r.period !== 'ttm'), cons, rates});
dash.calc('after', {
  title: '주가에 담긴 컨센서스 이후의 이익', description: '컨센서스가 나온 해까지 전망대로 벌고 환원한다고 할 때, 지금 주가가 되려면 그 뒤로 해마다 얼마를 벌어야 하는지 요구수익률과 환원 비율별로 거꾸로 구한 순이익(조 원)과 ROE(%)입니다. 요구수익률의 처음 값은 삼성전자 10%, SK하이닉스 13%입니다.', inputs: ['valbase', 'valuation', 'quotes', 'returns', 'cons', 'rates'],
  fn: (valbase, valuation, quotes, returns, cons, rates) => valbase.flatMap((b) => { const x = payset(b, valuation, quotes, returns, cons, rates); return ['avg', 10, 12, 15].flatMap((k) => window.MMpay.steps(x.r).map(([pay, o]) => { const v = window.MMval.after(x, {rate: k === 'avg' ? undefined : k, ...o}); return {key: `${b.id}-${k}-${pay}`, co: b.id, req: `${k}`, pay, pct: o.pay, rate: v.rate, from: v.from, ni: v.ni, biz: v.biz, side: v.side, roe: v.roe, book: v.book, cash: v.cash}; })); }),
});
dash.calc('payplan', {
  title: '환원 비율에 따른 변화', description: '2027년부터 잉여현금흐름에서 돌려주는 비율을 바꿀 때의 환원 금액, 자기자본, 순현금, 주가에 담긴 이익(조 원)과 ROE(%, 마지막 전망 연도와 그 뒤), 요구수익률이 1%포인트 바뀔 때의 가치 변화(%)입니다. ROE는 사업에서 버는 이익이 같다고 보고 남은 현금의 이자를 더해 계산했습니다.', inputs: ['valbase', 'valuation', 'quotes', 'returns', 'cons', 'rates'],
  fn: (valbase, valuation, quotes, returns, cons, rates) => valbase.flatMap((b) => {
    const x = payset(b, valuation, quotes, returns, cons, rates), cap = (x.q.price * b.shares) / 1e4, base = window.MMval.after(x, {pay: x.r.ratio}), free = Math.max(0, (x.r.year === base.path[0].year ? base.path[0].cash : x.r.cash) - window.MMpay.mid(x.r)), w = Math.min(0.9, free / cap), kr = (rates.find((r) => r.id === 'kr10') || {value: 3.7}).value;
    return window.MMpay.steps(x.r).map(([pay, o]) => {
      const a = window.MMval.after(x, o), late = a.path.filter((y) => y.own || y.more), own = late.map((y) => y.own);
      return {key: `${b.id}-${pay}`, co: b.id, pay, pct: o.pay, cap, year: a.from - 1, years: late.map((y) => y.year), own, part: late.map((y) => (y.own / cap) * 100), ofni: late.map((y) => (y.own / y.ni) * 100), total: (((window.MMval.due(x) * b.shares) / 1e4 + own.reduce((t, y) => t + y, 0)) / cap) * 100, more: a.path[a.path.length - 1].more, eq: a.book, cash: a.cash, roe: ((base.biz + a.side) / a.book) * 100, roe28: a.path[a.path.length - 1].roe, biz: base.biz, need: a.ni, low: window.MMval.after(x, {...o, all: true}).ni, swing: window.MMval.swing(x, o), free, w: w * 100, kbiz: (base.rate - w * kr) / (1 - w), rate: base.rate, kr};
    });
  }),
});
dash.calc('payirr', {
  title: '지금 주가에서 얻는 연 수익률', description: '전망이 끝난 뒤 사업에서 버는 순이익을 가정하고, 그때까지의 환원과 그 뒤의 이익을 지금 주가와 같게 만드는 연 수익률(%)입니다. 채권의 만기수익률과 같은 방식입니다.', inputs: ['valbase', 'valuation', 'quotes', 'returns', 'cons', 'rates', 'annual'],
  fn: (valbase, valuation, quotes, returns, cons, rates, annual) => valbase.flatMap((b) => {
    const x = payset(b, valuation, quotes, returns, cons, rates), v = window.MMval.path(x), z = v[v.length - 1], was = annual.filter((r) => r.co === b.id && r.year < +b.quarter.slice(0, 4)).sort((p, q) => p.year - q.year).pop();
    return [['was', was.ni, was.year], ['q', z.ni / 4, z.year], ['h', z.ni / 2, z.year]].flatMap(([k, biz, year]) => window.MMpay.steps(x.r).map(([pay, o]) => ({key: `${b.id}-${k}-${pay}`, co: b.id, k, biz, year, pay, pct: o.pay, irr: window.MMval.irr(x, {biz, ...o})})));
  }),
});
dash.calc('agency_view', {
  title: '신용평가사 시나리오와 비교', description: '한국기업평가가 계산한 SK하이닉스의 영업이익 시나리오(조 원)를 컨센서스, 주가에 담긴 이익과 비교하고, 마지막 해의 이익이 그 뒤로도 이어진다고 볼 때 지금 주가에서 얻는 연 수익률(%)을 구한 표입니다.', inputs: ['agency', 'valbase', 'valuation', 'quotes', 'returns', 'cons', 'rates', 'implied'],
  fn: (agency, valbase, valuation, quotes, returns, cons, rates, implied) => [...agency].sort((a, z) => a.order - z.order).map((a) => {
    const b = valbase.find((r) => r.id === a.co), x = payset(b, valuation, quotes, returns, cons, rates), ys = Object.keys(a.op).sort(), end = ys[ys.length - 1], k = b.ni_ratio / 100, plan = Object.fromEntries(ys.map((y) => [y, a.op[y] * k]));
    return {key: a.id, name: a.name, co: a.co, end, now: ys[0], op: a.op, op_now: a.op[ys[0]], op_end: a.op[end], imp: implied.find((r) => r.co === a.co).op, ...Object.fromEntries(window.MMpay.steps(x.r).map(([pay, o]) => [`irr_${pay}`, window.MMval.irr(x, {biz: plan[end], plan, ...o})]))};
  }),
});
dash.calc('paycash', {
  title: '번 현금을 쓰는 곳', description: '다음 해 영업으로 버는 현금을 설비투자, 주주환원, 남는 현금으로 나눈 금액(조 원)입니다. 영업으로 버는 현금은 잉여현금흐름 전망에 설비투자 전망을 더한 값입니다.', inputs: ['returns', 'valbase', 'cons'],
  fn: (returns, valbase, cons) => valbase.map((b) => { const r = returns.find((x) => x.id === b.id), fcf = window.MMpay.fcf(r, cons), back = (fcf * r.ratio) / 100; return {co: b.id, year: r.fcf_year, ocf: fcf + r.capex, capex: r.capex, back, rest: fcf - back}; }),
});
dash.calc('roe_avg', {
  title: '과거 평균 ROE', description: '2016~2025년 연간 ROE의 평균(%)입니다. 지배주주 순이익을 연초와 연말 자기자본의 평균으로 나누었습니다.', inputs: ['roe', 'annual', 'bps'],
  fn: (roe, annual, bps) => ['sec', 'hyn'].map((co) => {
    const at = (y) => bps.find((r) => r.month === `${y}-12`)[co], late = annual.filter((r) => r.co === co && r.year > roe[roe.length - 1].year && r.year <= 2025), v = [...roe.map((r) => r[co]), ...late.map((r) => (r.eps / ((at(r.year) + at(r.year - 1)) / 2)) * 100)], z = late.find((r) => r.year === 2025);
    return {co, mean: v.reduce((a, x) => a + x, 0) / v.length, n: v.length, from: roe[0].year, to: 2025, ni: z.ni, eq: z.eq};
  }),
});
dash.calc('pbr_hist', {
  title: '월별 PBR', description: '월말 주가를 주당순자산으로 나눈 값입니다. 연말 사이의 달은 주당순자산이 일정하게 늘었다고 보고 계산했습니다.', inputs: ['monthly', 'bps'],
  fn: (monthly, bps) => {
    const i = (m) => m.slice(0, 4) * 12 + Number(m.slice(5)), book = (co, m) => {
      const r = bps.filter((x) => x[co]).sort((a, b) => (a.month < b.month ? -1 : 1)), a = r.filter((x) => x.month <= m).pop(), b = r.find((x) => x.month > m);
      return !a ? null : !b ? a[co] : a[co] + ((b[co] - a[co]) * (i(m) - i(a.month))) / (i(b.month) - i(a.month));
    };
    return monthly.filter((r) => r.sec && r.hyn && r.month >= '2012-12').map((r) => ({month: r.month, sec: r.sec / book('sec', r.month), hyn: r.hyn / book('hyn', r.month)}));
  },
});
dash.calc('pbr_stat', {
  title: 'PBR의 과거 범위', description: '2013~2025년 월말 PBR의 평균, 하위 10%와 상위 10% 값, 최저와 최고입니다.', inputs: ['pbr_hist'],
  fn: (pbr_hist) => ['sec', 'hyn'].map((co) => {
    const v = pbr_hist.filter((r) => r.month >= '2013-01' && r.month <= '2025-12').map((r) => r[co]).sort((a, b) => a - b), n = v.length, at = (p) => v[Math.floor((n - 1) * p)];
    return {co, mean: v.reduce((a, b) => a + b, 0) / n, low: at(0.1), high: at(0.9), q1: at(0.25), q3: at(0.75), min: v[0], max: v[n - 1], n, now: pbr_hist[pbr_hist.length - 1][co]};
  }),
});
dash.calc('pbr_return', {
  title: 'PBR 수준별 1년 뒤 주가', description: '2013~2025년의 매월 말을 PBR 수준에 따라 나누고, 12개월 뒤 주가 변화율의 중앙값과 상승한 비율을 구했습니다.', inputs: ['pbr_hist', 'pbr_stat', 'monthly'],
  fn: (pbr_hist, pbr_stat, monthly) => {
    const px = new Map(monthly.map((r) => [r.month, r])), later = (m) => `${Number(m.slice(0, 4)) + 1}${m.slice(4)}`, median = (a) => { const s = [...a].sort((x, y) => x - y), n = s.length; return n ? (s[(n - 1) >> 1] + s[n >> 1]) / 2 : null; };
    return [['low', '하위 25%'], ['mid', '중간 50%'], ['high', '상위 25%']].map(([key, name]) => {
      const o = {key, name};
      for (const s of pbr_stat) {
        const hit = pbr_hist.filter((r) => r.month >= '2013-01' && r.month <= '2025-12' && (key === 'low' ? r[s.co] <= s.q1 : key === 'high' ? r[s.co] >= s.q3 : r[s.co] > s.q1 && r[s.co] < s.q3)), ret = hit.filter((r) => px.get(later(r.month))?.[s.co]).map((r) => (px.get(later(r.month))[s.co] / px.get(r.month)[s.co] - 1) * 100);
        o[`${s.co}_edge`] = key === 'low' ? s.q1 : key === 'high' ? s.q3 : null; o[`${s.co}_med`] = median(ret); o[`${s.co}_win`] = ret.length ? (ret.filter((v) => v > 0).length / ret.length) * 100 : null; o[`${s.co}_n`] = ret.length;
      }
      return o;
    });
  },
});
dash.calc('scenario', {
  title: '시나리오별 주가 계산', description: '세 가지 실적 계산을 2027년 말 시점의 주가로 바꾼 값입니다. PBR은 2027년 말 주당순자산에, PER은 2028년 주당순이익에 곱했습니다. 순이익 비율과 자본 증가 가정은 밸류에이션 표와 같습니다.',
  inputs: ['forecast_year', 'modelcase', 'valbase', 'earnings', 'pbr_stat', 'quotes', 'bps', 'returns', 'cons'],
  fn: (forecast_year, modelcase, valbase, earnings, pbr_stat, quotes, bps, returns, cons) => [...modelcase].sort((a, b) => a.order - b.order).flatMap((c) => valbase.map((b) => {
    const op = (y) => forecast_year.find((r) => r.case === c.id && r.co === b.id && r.period === y).op, price = quotes.find((q) => q.ticker === (b.id === 'sec' ? '005930' : '000660')).price, s = pbr_stat.find((r) => r.co === b.id), ratio = b.ni_ratio / 100;
    const div = returns.find((r) => r.id === b.id) || {}, conv = window.MMpay.conv(b, div, cons), rest = (y) => (op(y) - earnings.filter((e) => (e.kind === '실적' || e[`${b.id}_done`]) && e.quarter.startsWith(y) && e.quarter <= b.quarter).reduce((t, e) => t + e[`${b.id}_op`], 0)) * ratio; // net income still to come that year, trillion won
    const keep = (y) => ((rest(y) - window.MMpay.out(b, div, conv, Number(y), rest(y))) / b.shares) * 1e4;
    const y26 = b.year === 2026 ? b.bps + keep('2026') : (bps.find((r) => r.month === '2026-12') || {})[b.id] || b.bps, eps = (op('2027') * ratio) / b.shares * 1e4, book = (b.year === 2026 ? y26 : b.bps) + keep('2027'), v = (x) => ({v: x, g: (x / price - 1) * 100}), lo = v(book * s.low), mid = v(book * s.mean), per = v(((op('2028') * ratio) / b.shares) * 1e4 * b.per_avg);
    return {key: `${c.id}-${b.id}`, case: c.id, name: c.name, co: b.id, op27: op('2027'), op28: op('2028'), eps, bps: book, per: price / eps, pbr: price / book, roe: (eps / ((book + y26) / 2)) * 100, low: lo.v, low_gap: lo.g, mean: mid.v, mean_gap: mid.g, by_per: per.v, by_per_gap: per.g};
  })),
});
dash.calc('return_view', {
  title: '주주환원과 수익률', description: '환원 금액을 주당 금액으로 나누어 현재 주가와 비교했습니다. 다음 해 환원은 잉여현금흐름 전망에 환원 비율 50%를 곱한 가정입니다.', inputs: ['returns', 'valbase', 'quotes', 'cons'],
  fn: (returns, valbase, quotes, cons) => returns.map((r) => {
    const next = (window.MMpay.fcf(r, cons) * r.ratio) / 100, b = valbase.find((v) => v.id === r.id), price = quotes.find((q) => q.ticker === (r.id === 'sec' ? '005930' : '000660')).price, cap = (price * b.shares) / 1e4, y = (v) => (v / cap) * 100;
    return {...r, co: r.id, cap, done_pct: (r.done / ((r.lo + r.hi) / 2)) * 100, total_lo: y(r.lo), total_hi: y(r.hi), left_lo_pct: y(r.left_lo), left_hi_pct: y(r.left_hi), dy: (r.dps / price) * 100, last_dy: (r.dps_last / price) * 100, next_amt: next, next_pct: y(next)};
  }),
});
dash.calc('target_view', {
  title: '목표주가가 전제하는 PBR', description: '증권사 평균 목표주가를 2027년 말 예상 주당순자산으로 나눈 값입니다.', inputs: ['valbase', 'valuation', 'pbr_stat'],
  fn: (valbase, valuation, pbr_stat) => valbase.map((b) => { const v = valuation.find((r) => r.key === `${b.id}-2027`), s = pbr_stat.find((r) => r.co === b.id); return {co: b.id, target: b.target, asof: b.target_asof, gap: (b.target / v.price - 1) * 100, pbr: b.target / v.bps, max: s.max, now: v.pbr}; }),
});
dash.calc('summary', {
  title: '두 회사 요약', description: '실적 전망, 밸류에이션, 주주환원, 수급의 핵심 숫자를 회사별로 모은 표입니다.', inputs: ['cons_view', 'rev_now', 'valuation', 'implied', 'return_view', 'flows', 'calendar'],
  fn: (cons_view, rev_now, valuation, implied, return_view, flows) => ['sec', 'hyn'].map((co) => {
    const c = cons_view.filter((r) => r.co === co), q = c.find((r) => r.quarter), y = (p) => c.find((r) => r.period === p) || {}, v = (p) => valuation.find((r) => r.key === `${co}-${p}`) || {}, i = implied.find((r) => r.co === co), r = return_view.find((x) => x.co === co), f = flows.find((x) => x.id === co), rv = rev_now.find((x) => x.key === `${co}-2027`), rs = rev_now.find((x) => x.key === 'sum-2028');
    return {co, quarter: q.period, q_op: q.op, q_est: q.est, q_diff: q.diff, op27: y('2027').op, yoy27: y('2027').yoy, rev27: rv ? rv.chg : null, top27: rv ? rv.top_date : null, op28: y('2028').op, yoy28: y('2028').yoy, rev28: rs ? rs.chg : null, per27: v('2027').per, pbr27: v('2027').pbr, pbr: v('ttm').pbr, roe27: v('2027').roe, imp: i.op, imp_gap: i.gap, ret_year: r.year, next_year: r.fcf_year, left_lo: r.left_lo, left_hi: r.left_hi, next_pct: r.next_pct, own: f.own, own_chg: f.own - f.own_base, sell: f.sell};
  }),
});

// --- customs exports ----------------------------------------------------------
// Values are million dollars and tonnes, so value / weight is thousand dollars per kilogram.
window.MMcust = {
  items: [['dram', 'D램 칩'], ['module', 'D램 모듈'], ['mcp', 'HBM·복합칩'], ['nand', '낸드 칩'], ['ssd', 'SSD']],
  sum: (r) => window.MMcust.items.reduce((t, [k]) => t + r[k], 0),
  shift: (m, n) => { const t = m.slice(0, 4) * 12 + Number(m.slice(5)) - 1 + n; return `${Math.floor(t / 12)}-${String((t % 12) + 1).padStart(2, '0')}`; },
  months: (q) => [1, 2, 3].map((i) => `${q.slice(0, 4)}-${String((q[5] - 1) * 3 + i).padStart(2, '0')}`),
  quarter: (m) => `${m.slice(0, 4)}Q${Math.ceil(Number(m.slice(5)) / 3)}`,
  step: (q, n) => { const t = q.slice(0, 4) * 4 + Number(q[5]) - 1 + n; return `${Math.floor(t / 4)}Q${(t % 4) + 1}`; },
  avg: (a) => a.reduce((x, y) => x + y, 0) / a.length,
  med: (a) => { const s = [...a].sort((x, y) => x - y), n = s.length; return n ? (s[(n - 1) >> 1] + s[n >> 1]) / 2 : null; },
  corr: (x, y) => { const a = window.MMcust.avg, mx = a(x), my = a(y); let p = 0, u = 0, v = 0; x.forEach((k, i) => { p += (k - mx) * (y[i] - my); u += (k - mx) ** 2; v += (y[i] - my) ** 2; }); return p / Math.sqrt(u * v); },
};
dash.calc('cust', {
  title: '월별 메모리 수출', description: '관세청 수출입무역통계의 다섯 품목 수출액(백만 달러)과 중량(톤)을 더하고, SK하이닉스 사업장이 있는 이천·청주의 수출과 나머지로 나눈 표입니다. 단가는 1kg당 천 달러입니다.', inputs: ['custhist', 'customs'],
  fn: (custhist, customs) => {
    const M = window.MMcust, by = new Map([...custhist, ...customs].map((r) => [r.month, r]));
    return [...by.values()].sort((a, b) => (a.month < b.month ? -1 : 1)).map((r) => {
      const total = M.sum(r), p = by.get(M.shift(r.month, -12)), has = r.ic_chip !== null && r.ic_chip !== undefined, sk = has ? r.ic_module + r.ic_ssd + r.ic_chip + r.cj_chip : null;
      return {...r, total, yoy: p ? (total / M.sum(p) - 1) * 100 : null, usd: total / 100, sk, rest: has ? total - sk : null, share: has ? (sk / total) * 100 : null, sk_usd: has ? sk / 100 : null, rest_usd: has ? (total - sk) / 100 : null, tw_price: r.tw ? r.tw / r.tw_w : null, hbm_price: r.hbm ? r.hbm / r.hbm_w : null};
    });
  },
});
dash.calc('cust_now', {
  title: '최근 월 메모리 수출', description: '가장 최근 확정된 달의 수출액(억 달러)과 전년 대비 증가율, 이천·청주 수출의 비중, HBM 추정치입니다.', inputs: ['cust'],
  fn: (cust) => {
    const M = window.MMcust, r = cust[cust.length - 1], by = new Map(cust.map((x) => [x.month, x])), p = by.get(M.shift(r.month, -12)), b = by.get(M.shift(r.month, -3)), grow = (k) => (p && p[k] ? (r[k] / p[k] - 1) * 100 : null);
    return [{month: r.month, usd: r.usd, yoy: r.yoy, sk_usd: r.sk_usd, sk_yoy: grow('sk'), rest_usd: r.rest_usd, rest_yoy: grow('rest'), share: r.share, hbm_usd: r.hbm ? r.hbm / 100 : null, hbm_yoy: grow('hbm'), tw_usd: r.tw ? r.tw / 100 : null, tw_yoy: grow('tw'), tw_price: r.tw_price, tw_price3: b ? b.tw_price : null, tw_chg3: b && b.tw_price ? (r.tw_price / b.tw_price - 1) * 100 : null, tw_w3: b && b.tw_w ? (r.tw_w / b.tw_w - 1) * 100 : null, prev3: M.shift(r.month, -3)}];
  },
});
dash.calc('cust_items', {
  title: '품목별 수출의 가격과 물량', description: '최근 월 수출액(억 달러)과 전년 대비 증가율, 이번 분기 월평균을 직전 분기 월평균과 비교한 단가(1kg당)와 물량(중량) 변화율입니다.', inputs: ['cust'],
  fn: (cust) => {
    const M = window.MMcust, r = cust[cust.length - 1], p = cust.find((x) => x.month === M.shift(r.month, -12)), q = M.quarter(r.month), A = cust.filter((x) => M.quarter(x.month) === q), B = cust.filter((x) => M.quarter(x.month) === M.step(q, -1)), mean = (rows, k) => M.avg(rows.map((x) => x[k]));
    const cmp = (ks) => { const f = (rows, s) => ks.reduce((t, k) => t + mean(rows, k + s), 0), v1 = f(A, ''), v0 = f(B, ''), w1 = f(A, '_w'), w0 = f(B, '_w'); return {vq: (v1 / v0 - 1) * 100, wq: (w1 / w0 - 1) * 100, pq: ((v1 / w1) / (v0 / w0) - 1) * 100}; };
    return [...M.items.map(([k, name]) => ({key: k, name, group: 0, usd: r[k] / 100, share: (r[k] / r.total) * 100, yoy: p ? (r[k] / p[k] - 1) * 100 : null, price: r[k] / r[`${k}_w`], ...cmp([k]), quarter: q, prev: M.step(q, -1), months: A.length})), ...[['dram_all', 'D램(칩·모듈)', ['dram', 'module']], ['nand_all', '낸드(칩·SSD)', ['nand', 'ssd']]].map(([key, name, ks]) => ({key, name, group: 1, ...cmp(ks), quarter: q, prev: M.step(q, -1), months: A.length}))];
  },
});
dash.calc('cust_check', {
  title: '수출 단가·물량과 실적 계산의 가정', description: 'D램과 낸드의 수출 단가·물량 변화율(전 분기 대비)을 실적 계산의 기준 가정과 회사가 제시한 출하 전망에 견준 표입니다.', inputs: ['cust_items', 'modelcase', 'shipments', 'modelbase'],
  fn: (cust_items, modelcase, shipments, modelbase) => {
    const b = modelcase.find((r) => r.id === 'base'), q = cust_items[0].quarter, next = modelbase.every((r) => window.MMcust.step(r.quarter, 1) === q), s = (co, k) => { const r = shipments.find((x) => x.co === co && x.quarter === q); return r ? r[k] : null; };
    return [['dram_all', 'dram', 'd4'], ['nand_all', 'nand', 'n4']].map(([key, k, f]) => { const r = cust_items.find((x) => x.key === key); return {key: k, name: r.name, quarter: q, price: r.pq, price_set: b && next ? b[f] : null, vol: r.wq, sec: s('sec', k), hyn: s('hyn', k)}; });
  },
});
dash.calc('exp_pv', {
  title: '반도체 수출 증가의 가격·물량 기여', description: '한국은행 반도체 수출금액지수를 수출물량지수로 나누어 단가를 구한 뒤, 분기 평균 금액의 전 분기 대비 증가율을 가격 기여와 물량 기여(%포인트)로 나눈 결과입니다. 끝나지 않은 분기는 발표된 달의 평균입니다.', inputs: ['monthly'],
  fn: (monthly) => {
    const M = window.MMcust, by = new Map();
    for (const r of monthly) if (r.semi_val && r.semi_vol) { const q = M.quarter(r.month), o = by.get(q) || {v: 0, w: 0, n: 0}; o.v += r.semi_val; o.w += r.semi_vol; o.n++; by.set(q, o); }
    const qs = [...by.keys()].sort();
    return qs.slice(1).map((q, i) => { const a = by.get(qs[i]), b = by.get(q), v0 = a.v / a.n, v1 = b.v / b.n, w0 = a.w / a.n, w1 = b.w / b.n, p0 = v0 / w0, p1 = v1 / w1; return {quarter: q, price: (((p1 - p0) * (w0 + w1)) / 2 / v0) * 100, volume: (((w1 - w0) * (p0 + p1)) / 2 / v0) * 100, total: (v1 / v0 - 1) * 100, months: b.n, part: b.n < 3}; });
  },
});
dash.calc('exp_pv_now', {title: '최근 분기의 가격·물량 기여', description: '가장 최근 분기의 전 분기 대비 반도체 수출 증가율과 가격·물량 기여(%포인트), 직전 분기의 값입니다.', inputs: ['exp_pv'], fn: (exp_pv) => { const r = exp_pv[exp_pv.length - 1], p = exp_pv[exp_pv.length - 2]; return [{...r, vol_share: (r.volume / r.total) * 100, prev: p.quarter, prev_price: p.price, prev_volume: p.volume, prev_total: p.total}]; }});
dash.calc('cty', {title: '나라별 메모리 수출 통합 자료', description: '장기 자료 파일에 새로 확인한 달을 더한 나라별 수출액(백만 달러)입니다.', inputs: ['ctyhist', 'custcty'], fn: (ctyhist, custcty) => [...new Map([...ctyhist, ...custcty].map((r) => [`${r.month}-${r.country}`, {...r, key: `${r.month}-${r.country}`}])).values()]});
dash.calc('cust_cty', {
  title: '나라별 메모리 수출', description: '주요 11개국의 다섯 품목 수출액(억 달러)을 1년 전, 3개월 전과 비교한 표입니다.', inputs: ['cty', 'cust'],
  fn: (cty, cust) => {
    const M = window.MMcust, months = [...new Set(cty.map((r) => r.month))].sort(), last = months[months.length - 1], get = (m, c) => cty.find((r) => r.month === m && r.country === c), all = cust.find((r) => r.month === last);
    return cty.filter((r) => r.month === last).map((r) => {
      const t = M.sum(r), y = get(M.shift(last, -12), r.country), b = get(M.shift(last, -3), r.country), top = [...M.items].sort((x, z) => r[z[0]] - r[x[0]]).slice(0, 2);
      return {key: r.country, month: last, country: r.country, usd: t / 100, share: all ? (t / all.total) * 100 : null, yoy: y ? (t / M.sum(y) - 1) * 100 : null, chg3: b ? (t / M.sum(b) - 1) * 100 : null, top: top.filter(([k]) => r[k] / t > .08).map(([k, n]) => `${n} ${Math.round((r[k] / t) * 100)}%`).join(', '), dram: r.dram, module: r.module, mcp: r.mcp, nand: r.nand, ssd: r.ssd};
    }).sort((a, b) => b.usd - a.usd);
  },
});
dash.calc('cust_china', {title: '중국으로 가는 칩 수출', description: 'D램 칩과 낸드 칩 수출에서 중국이 차지하는 비중과 1년 전 비중(%)입니다.', inputs: ['cty', 'cust'], fn: (cty, cust) => { const M = window.MMcust, last = [...new Set(cty.map((r) => r.month))].sort().pop(), f = (m, k) => { const a = cty.find((r) => r.month === m && r.country === '중국'), b = cust.find((r) => r.month === m); return a && b ? (a[k] / b[k]) * 100 : null; }, y = M.shift(last, -12), a = cty.find((r) => r.month === last && r.country === '중국'), p = cty.find((r) => r.month === y && r.country === '중국'); return [{month: last, dram: f(last, 'dram'), dram_y: f(y, 'dram'), nand: f(last, 'nand'), nand_y: f(y, 'nand'), dram_x: p ? a.dram / p.dram : null}]; }});

// Revenue estimate from exports: the average of (1) last reported revenue x export growth and (2) exports x the mean revenue/export ratio of the last eight quarters.
dash.calc('cust_quarter', {
  title: '분기별 수출과 이번 분기 추정', description: '이천·청주 수출과 나머지 수출을 원화(조 원)로 바꾼 분기 합계입니다. 확정되지 않은 달은 월간 또는 1~20일 반도체 수출로 추정하고, 회사별 비중은 최근 3개월 평균을 씁니다. 아직 자료가 없는 달은 같은 분기의 나머지 달 평균으로 봅니다.', inputs: ['cust', 'exports', 'monthly'],
  fn: (cust, exports, monthly) => {
    const M = window.MMcust, by = new Map(cust.map((r) => [r.month, r])), ex = new Map(exports.map((r) => [r.month, r])), fx = new Map(monthly.filter((r) => r.usdkrw).map((r) => [r.month, r.usdkrw])), fxLast = [...fx.values()].pop();
    const last3 = cust.slice(-3), ratio = M.avg(last3.map((r) => (ex.get(r.month) && ex.get(r.month).usd ? r.usd / ex.get(r.month).usd : null)).filter(Boolean)), share = M.avg(last3.map((r) => r.share / 100));
    const full = (k) => { const a = exports.filter((r) => r.usd && r[k]).map((r) => r.usd / r[k]); return a.length >= 3 ? M.avg(a) : null; }, k20 = full('d20_usd'), k10 = full('d10_usd');
    const guess = (m) => { const r = ex.get(m), y = ex.get(M.shift(m, -12)); let usd = null, how = null; if (r && r.usd) { usd = r.usd; how = '월간 반도체 수출'; } else if (r && r.d20_usd && k20) { usd = r.d20_usd * k20; how = '1~20일 반도체 수출'; } else if (r && r.d10_yoy && y && y.usd) { usd = y.usd * (1 + r.d10_yoy / 100); how = '1~10일 반도체 수출'; } return usd ? {total: usd * ratio * 100, how} : null; };
    const out = new Map(), q1 = M.quarter(last3[2].month), ends = [q1, M.step(q1, 1)];
    for (const q of [...new Set([...cust.map((r) => M.quarter(r.month)), ...ends])].sort()) {
      const ms = M.months(q); let sk = 0, rest = 0, n = 0, est = [], how = null, est_sk = 0, known_sk = 0;
      for (const m of ms) {
        const r = by.get(m), f = (fx.get(m) || fxLast) / 1e6;
        if (r && r.sk !== null) { sk += r.sk * f; rest += r.rest * f; known_sk += r.sk * f; n++; continue; }
        const g = guess(m); if (!g) continue; n++; est.push(m); how = g.how; sk += g.total * share * f; rest += g.total * (1 - share) * f; est_sk += (g.total * share) / 100;
      }
      if (n) out.set(q, {quarter: q, sk: (sk * 3) / n, rest: (rest * 3) / n, est: est.length + 3 - n, est_month: est[0] || null, how: n < 3 ? '발표된 달의 평균' : how, est_sk, known_sk, fx: fxLast, share: share * 100}); // months without any figure count as the average of the others
    }
    return [...out.values()];
  },
});
dash.calc('cust_est', {
  title: '수출로 계산한 메모리 매출', description: '원화로 바꾼 수출로 다음에 발표될 분기의 매출을 계산한 값(조 원)입니다. 직전 매출에 수출 증가율을 곱한 값과, 수출에 최근 8개 분기의 매출 대 수출 비율을 곱한 값의 평균입니다. 범위는 2024년 이후 같은 방법의 평균 오차입니다.', inputs: ['cust_quarter', 'histq', 'earnings'],
  fn: (cust_quarter, histq, earnings) => {
    const M = window.MMcust, avg = M.avg, X = new Map(cust_quarter.map((r) => [r.quarter, r]));
    return [['hyn', 'SK하이닉스', 'sk', 'hyn_rev'], ['sec', '삼성전자 메모리', 'rest', 'sec_mem']].map(([co, name, k, f]) => {
      const rev = new Map(histq.filter((r) => r[f]).map((r) => [r.quarter, r[f]]));
      for (const r of earnings) if ((r.kind === '실적' || r[`${co}_done`]) && r[f]) rev.set(r.quarter, r[f]);
      const calc = (q) => { const p = M.step(q, -1), x = X.get(q), a = X.get(p); if (!x || !a || !rev.get(p)) return null; const past = []; for (let i = 1; i <= 8; i++) { const s = M.step(q, -i); if (X.get(s) && rev.get(s)) past.push(rev.get(s) / X.get(s)[k]); } if (past.length < 8) return null; const g = rev.get(p) / a[k], m = avg(past); return {x: x[k], prev: a[k], g, m, est: x[k] * (g + m) / 2}; };
      const back = [...rev.keys()].filter((q) => q >= '2024Q1').map((q) => { const c = calc(q), h = histq.find((r) => r.quarter === q); return c ? {quarter: q, est: c.est, real: rev.get(q), cons: co === 'hyn' && h ? h.hyn_cons : null} : null; }).filter(Boolean);
      const err = avg(back.map((r) => Math.abs(r.est / r.real - 1))) * 100, base = [...rev.keys()].sort().pop(), quarter = M.step(base, 1), c = calc(quarter); if (!c) return null;
      const q = X.get(quarter), e = earnings.find((r) => r.quarter === quarter), cons = co === 'hyn' && e ? e.hyn_rev : null, need = cons && q.est === 1 ? (((2 * cons) / (c.g + c.m) - q.known_sk) / q.fx) * 1e4 : null;
      const withC = back.filter((r) => r.cons), far = withC.filter((r) => Math.abs(r.est / r.cons - 1) >= .1);
      return {co, name, quarter, base, x: c.x, x_prev: c.prev, exp_chg: (c.x / c.prev - 1) * 100, est: c.est, chg: (c.est / rev.get(base) - 1) * 100, last: rev.get(base), lo: c.est * (1 - err / 100), hi: c.est * (1 + err / 100), err, n: back.length, cons, diff: cons ? (c.est / cons - 1) * 100 : null, est_n: q.est, est_month: q.est_month, how: q.how, est_sk: q.est_sk, need, need_gap: need ? (need / q.est_sk - 1) * 100 : null, cons_err: withC.length ? avg(withC.map((r) => Math.abs(r.cons / r.real - 1))) * 100 : null, hit: withC.filter((r) => (r.est - r.cons) * (r.real - r.cons) > 0).length, hit_n: withC.length, far_n: far.length, far_hit: far.filter((r) => (r.est - r.cons) * (r.real - r.cons) > 0).length, back: back.map((r) => `${r.quarter}:${r.est.toFixed(1)}`).join(' ')};
    }).filter(Boolean);
  },
});
dash.calc('cust_back', {
  title: '수출 추정치와 실제 매출', description: 'SK하이닉스의 분기마다 수출로 계산한 매출과 실제 매출이 발표 직전 컨센서스와 얼마나 달랐는지(%) 비교한 표입니다.', inputs: ['cust_est', 'histq', 'earnings'],
  fn: (cust_est, histq, earnings) => {
    const r = cust_est.find((x) => x.co === 'hyn'); if (!r) return [];
    const est = new Map(r.back.split(' ').map((s) => s.split(':')).map(([q, v]) => [q, Number(v)])), out = [];
    for (const [q, v] of est) { const h = histq.find((x) => x.quarter === q), e = earnings.find((x) => x.quarter === q), cons = (h && h.hyn_cons) || (e && e.hyn_rev_cons), real = (h && h.hyn_rev) || (e && e.hyn_rev); if (cons && real) out.push({quarter: q, est: v, cons, real, est_gap: (v / cons - 1) * 100, real_gap: (real / cons - 1) * 100}); }
    if (r.cons) out.push({quarter: r.quarter, est: r.est, cons: r.cons, real: null, est_gap: r.diff, real_gap: null});
    return out;
  },
});

// --- idea indicators ----------------------------------------------------------
dash.calc('lead_base', {
  title: '주가와 비교할 월별 지표', description: '2010년 이후 월별로 D램 수출물가, 반도체 수출, 재고, 장비 수입의 증가율과 두 회사 평균 주가의 6개월 로그 변화율을 계산한 표입니다.', inputs: ['monthly'],
  fn: (monthly) => {
    const M = window.MMcust, by = new Map(monthly.map((r) => [r.month, r])), get = (m, k) => { const r = by.get(m); return r && r[k] ? r[k] : null; };
    const mean = (m, k, n) => { let t = 0; for (let i = 0; i < n; i++) { const v = get(M.shift(m, -i), k); if (v === null) return null; t += v; } return t / n; };
    const chg = (m, k, n, w = 1) => { const a = mean(m, k, w), b = mean(M.shift(m, -n), k, w); return a && b ? (a / b - 1) * 100 : null; };
    return monthly.map((r) => {
      const m = r.month, s = chg(m, 'ship', 12, 3), i = chg(m, 'inv', 12, 3), a = get(m, 'sec'), b = get(M.shift(m, -6), 'sec'), c = get(m, 'hyn'), d = get(M.shift(m, -6), 'hyn');
      return {month: m, px_yoy: chg(m, 'dram_px', 12), px3: chg(m, 'dram_px', 3), val_yoy: chg(m, 'semi_val', 12, 3), vol_yoy: chg(m, 'semi_vol', 12, 3), gap: s !== null && i !== null ? s - i : null, equip: chg(m, 'equip', 12, 12), stock: a && b && c && d ? (Math.log(a / b) + Math.log(c / d)) / 2 : null, sec: a, hyn: c, val3: mean(m, 'semi_val', 3)};
    });
  },
});
dash.calc('exp_implied', {
  title: '수출 증가율과 주가가 시사하는 증가율', description: '두 회사 주가의 6개월 변화율과 5개월 뒤 반도체 수출 증가율(3개월 평균, 전년 대비)의 2010년 이후 선형 관계로, 주가가 시사하는 수출 증가율을 계산했습니다.', inputs: ['lead_base'],
  fn: (lead_base) => {
    const M = window.MMcust, L = 5, by = new Map(lead_base.map((r) => [r.month, r])), P = lead_base.filter((r) => r.stock !== null && by.get(M.shift(r.month, L)) && by.get(M.shift(r.month, L)).val_yoy !== null).map((r) => [r.stock, Math.log(1 + by.get(M.shift(r.month, L)).val_yoy / 100)]);
    const x = P.map((p) => p[0]), y = P.map((p) => p[1]), mx = M.avg(x), my = M.avg(y), b = x.reduce((t, v, i) => t + (v - mx) * (y[i] - my), 0) / x.reduce((t, v) => t + (v - mx) ** 2, 0), a = my - b * mx, r = M.corr(x, y);
    const out = new Map();
    for (const q of lead_base) { if (q.stock !== null) { const t = M.shift(q.month, L); out.set(t, {month: t, implied: (Math.exp(a + b * q.stock) - 1) * 100}); } }
    for (const q of lead_base) if (q.val_yoy !== null) out.set(q.month, {...(out.get(q.month) || {month: q.month, implied: null}), actual: q.val_yoy});
    return [...out.values()].map((q) => ({actual: null, ...q, r2: r * r * 100, n: P.length})).sort((p, q) => (p.month < q.month ? -1 : 1));
  },
});
dash.calc('exp_gap', {
  title: '주가가 시사하는 수출과 지금 수준의 차이', description: '주가가 시사하는 마지막 달의 수출 증가율, 최근 3개월 평균 수출이 그대로 이어질 때의 증가율, 그 차이를 메우는 데 필요한 수출 변화율입니다.', inputs: ['exp_implied', 'lead_base'],
  fn: (exp_implied, lead_base) => {
    const M = window.MMcust, e = exp_implied.filter((r) => r.implied !== null).pop(), now = lead_base.filter((r) => r.val3).pop(), base = lead_base.find((r) => r.month === M.shift(e.month, -12)); if (!base || !base.val3) return [];
    const stock = lead_base.filter((r) => r.stock !== null), s = stock[stock.length - 1], flat = (now.val3 / base.val3 - 1) * 100, act = exp_implied.filter((r) => r.actual !== null).pop();
    return [{month: e.month, implied: e.implied, flat, need: ((base.val3 * (1 + e.implied / 100)) / now.val3 - 1) * 100, r2: e.r2, n: e.n, now: act.actual, now_month: act.month, stock: (Math.exp(s.stock) - 1) * 100, lowest: s.stock <= Math.min(...stock.map((r) => r.stock)) ? 1 : 0}];
  },
});
dash.calc('lead', {
  title: '지표별 선행성 검증', description: '2010년 이후 월별 자료로 지표와 주가 변화율의 상관계수가 가장 큰 시차를 찾고, 지표가 지금과 같은 3분위에 있었던 달의 다음 달 말부터 6개월 동안 주가가 얼마나 움직였는지 중앙값을 구한 표입니다.', inputs: ['lead_base'],
  fn: (lead_base) => {
    const M = window.MMcust, by = new Map(lead_base.map((r) => [r.month, r])), rows = lead_base.filter((r) => r.month >= '2010-01');
    const fwd = (m, k) => { const a = by.get(M.shift(m, 1)), b = by.get(M.shift(m, 7)); return a && b && a[k] && b[k] ? (b[k] / a[k] - 1) * 100 : null; };
    const all = (k) => M.med(rows.map((r) => fwd(r.month, k)).filter((v) => v !== null));
    const out = [['val_yoy', '반도체 수출액 증가율', '전년 대비, 3개월 평균'], ['px_yoy', 'D램 수출가격 상승률', '전년 대비'], ['px3', 'D램 수출가격 변화율', '3개월 전 대비'], ['vol_yoy', '반도체 수출물량 증가율', '전년 대비, 3개월 평균'], ['gap', '출하 증가율에서 재고 증가율을 뺀 값', '전년 대비, 3개월 평균'], ['equip', '반도체 장비 수입 증가율', '12개월 합계']].map(([k, name, sub]) => {
      const S = rows.filter((r) => r[k] !== null), last = S[S.length - 1]; let best = {c: -2, lag: 0};
      for (let lag = -12; lag <= 12; lag++) { const P = rows.filter((r) => r.stock !== null && by.get(M.shift(r.month, lag)) && by.get(M.shift(r.month, lag))[k] !== null); if (P.length < 100) continue; const c = M.corr(P.map((r) => r.stock), P.map((r) => by.get(M.shift(r.month, lag))[k])); if (c > best.c) best = {c, lag}; }
      const v = S.map((r) => r[k]).sort((a, b) => a - b), lo = v[Math.floor(v.length / 3)], hi = v[Math.floor((v.length * 2) / 3)], zone = (x) => (x < lo ? 0 : x >= hi ? 2 : 1), z = zone(last[k]), same = S.filter((r) => zone(r[k]) === z), f = (c) => same.map((r) => fwd(r.month, c)).filter((x) => x !== null), a = f('sec'), b = f('hyn');
      return {key: k, name, sub, lag: best.lag, corr: best.c, value: last[k], month: last.month, pct: (S.filter((r) => r[k] <= last[k]).length / S.length) * 100, zone: ['하위 3분의 1', '중간', '상위 3분의 1'][z], sec: M.med(a), hyn: M.med(b), n: a.length};
    });
    return [...out, {key: 'all', name: '전체 기간', sub: '2010년 이후 모든 달', lag: null, corr: null, value: null, month: null, pct: null, zone: '', sec: all('sec'), hyn: all('hyn'), n: rows.filter((r) => fwd(r.month, 'sec') !== null).length}];
  },
});
dash.calc('peak_path', {
  title: '주가 고점 이후의 경로', description: '사이클마다 월말 주가의 고점을 100으로 놓고 이후 24개월까지의 주가를 이은 자료입니다.', inputs: ['monthly'],
  fn: (monthly) => {
    const M = window.MMcust, out = [];
    for (const co of ['sec', 'hyn']) for (const [cycle, from, to] of [['2015년', '2014-01', '2015-12'], ['2018년', '2017-01', '2018-12'], ['2021년', '2020-06', '2021-12'], ['2024년', '2024-01', '2024-12'], ['현재', '2025-06', '9999-12']]) {
      const w = monthly.filter((r) => r[co] && r.month >= from && r.month <= to); if (!w.length) continue; const peak = w.reduce((a, r) => (r[co] > a[co] ? r : a)), i = monthly.findIndex((r) => r.month === peak.month);
      for (let t = 0; t <= 24 && i + t < monthly.length; t++) { const r = monthly[i + t]; if (r[co]) out.push({key: `${co}-${cycle}-${t}`, co, cycle, t, month: r.month, peak: peak.month, v: (r[co] / peak[co]) * 100}); }
    }
    return out;
  },
});
dash.calc('peak_op', {
  title: '주가 고점 이후의 영업이익', description: '사이클마다 주가가 고점이었던 분기의 영업이익(조 원)과 이후 이익의 고점, 고점 대비 최대 감소율, 주가의 최대 하락률을 정리한 표입니다.', inputs: ['peak_path', 'histq', 'earnings'],
  fn: (peak_path, histq, earnings) => {
    const M = window.MMcust, op = {sec: new Map(), hyn: new Map()};
    for (const r of histq) { op.sec.set(r.quarter, r.sec_op); op.hyn.set(r.quarter, r.hyn_op); }
    for (const r of earnings) for (const co of ['sec', 'hyn']) if ((r.kind === '실적' || r[`${co}_done`]) && r[`${co}_op`] !== null && !op[co].has(r.quarter)) op[co].set(r.quarter, r[`${co}_op`]);
    return [...new Set(peak_path.map((r) => `${r.co}|${r.cycle}`))].map((k) => {
      const [co, cycle] = k.split('|'), P = peak_path.filter((r) => r.co === co && r.cycle === cycle), q0 = M.quarter(P[0].peak), low = P.reduce((a, r) => (r.v < a.v ? r : a)), base = op[co].get(q0);
      let run = -1e9, runQ = null, worst = 0, topQ = q0, botQ = null;
      for (let i = -1; i <= 10; i++) { const q = M.step(q0, i), v = op[co].get(q); if (v === undefined) continue; if (v > run) { run = v; runQ = q; } const d = v / run - 1; if (d < worst) { worst = d; topQ = runQ; botQ = q; } }
      if (!botQ) topQ = runQ; const top = op[co].get(topQ);
      return {key: k, co, cycle, open: cycle === '현재', peak: P[0].peak, op0: base, top_q: topQ, top, top_chg: (top / base - 1) * 100, worst: worst * 100, bot_q: botQ, drop: low.v - 100, low_t: low.t, months: P[P.length - 1].t};
    });
  },
});
dash.calc('peak_now', {
  title: '고점 이후 하락률 비교', description: '현재 고점 이후 하락률과 과거 네 차례의 최대 하락률입니다.', inputs: ['peak_op'],
  fn: (peak_op) => ['sec', 'hyn'].map((co) => { const r = peak_op.filter((x) => x.co === co), c = r.find((x) => x.open), p = r.filter((x) => !x.open); return {co, now: c.drop, months: c.months, past: Math.min(...p.map((x) => x.drop)), op0: c.op0, top: c.top, top_q: c.top_q, top_chg: c.top_chg}; }),
});
dash.calc('hbm_wafer', {
  title: 'HBM과 범용 D램의 웨이퍼당 매출', description: '같은 용량을 만들 때 HBM이 웨이퍼를 몇 배 더 쓰는지(웨이퍼 비중과 공급량 비중으로 계산)를 반영해, HBM의 1Gb당 가격을 범용 D램과 같은 웨이퍼 기준으로 바꾼 값(달러)입니다.', inputs: ['hbmecon'],
  fn: (hbmecon) => [...hbmecon].sort((a, b) => (a.year < b.year ? -1 : 1)).map((r) => { const k = (r.wafer / (100 - r.wafer)) / (r.bit / (100 - r.bit)), eq = r.hbm / k; return {key: String(r.year), year: r.year, hbm: r.hbm, conv: r.conv, factor: k, eq, ratio: (eq / r.conv) * 100, fall: (eq / r.conv - 1) * 100, parity: r.conv * k, wafer: r.wafer, bit: r.bit}; }),
});
dash.calc('hbm_chg', {title: 'HBM 가격의 변화', description: 'HBM과 범용 D램의 1Gb당 가격이 다음 해에 얼마나 오르는지(%) 계산한 값입니다.', inputs: ['hbm_wafer'], fn: (hbm_wafer) => { const a = hbm_wafer[hbm_wafer.length - 2], b = hbm_wafer[hbm_wafer.length - 1]; return [{year: b.year, hbm: (b.hbm / a.hbm - 1) * 100, conv: (b.conv / a.conv - 1) * 100, ratio0: a.ratio, ratio1: b.ratio, factor: b.factor, fall: b.fall, eq: b.eq, price: b.hbm, conv_price: b.conv}]; }});
dash.calc('cds_now', {
  title: 'AI 기업 신용위험', description: 'AI 투자 기업의 5년물 CDS 프리미엄(bp)의 최근 값과 확인된 최고치입니다.', inputs: ['credit'],
  fn: (credit) => [...new Set(credit.map((r) => r.name))].map((name) => { const v = credit.filter((r) => r.name === name).sort((a, b) => (a.date < b.date ? -1 : 1)), last = v[v.length - 1], top = v.reduce((a, r) => (r.bp > a.bp ? r : a)), first = v[0]; return {name, bp: last.bp, date: last.date, top: top.bp, top_date: top.date, chg: last.bp - top.bp, first: first.bp, first_date: first.date, times: last.bp / first.bp}; }),
});
dash.calc('fund_now', {title: '빅테크의 투자 여력', description: '빅테크 6개사 합계의 영업현금흐름 대비 설비투자 비율(%)과 1년 전 비율, 100%를 넘은 회사 수입니다.', inputs: ['capexocf'], fn: (capexocf) => { const t = capexocf.find((r) => r.id === 'total'), c = capexocf.filter((r) => r.id !== 'total'); return [{ratio: t.ratio, prev: t.prev, capex: t.capex, ocf: t.ocf, debt: t.debt, debt_prev: t.debt_prev, debt_chg: (t.debt / t.debt_prev - 1) * 100, over: c.filter((r) => r.ratio > 100).length, n: c.length, period: t.period}]; }});
dash.calc('rel_ratio', {
  title: '두 회사의 상대 주가', description: '삼성전자 주가를 SK하이닉스 주가로 나눈 비율과 2010년 이후 백분위, 비율이 12개월 평균보다 낮았던 달의 6개월 뒤 상대 수익률 중앙값(%)입니다.', inputs: ['monthly', 'quotes'],
  fn: (monthly, quotes) => {
    const M = window.MMcust, P = monthly.filter((r) => r.sec && r.hyn && r.month >= '2010-01'), v = P.map((r) => r.sec / r.hyn), a = quotes.find((q) => q.ticker === '005930').price, b = quotes.find((q) => q.ticker === '000660').price, now = a / b, dev = [], f = [];
    for (let i = 12; i < v.length - 6; i++) { dev.push(v[i] / M.avg(v.slice(i - 12, i)) - 1); f.push((v[i + 6] / v[i] - 1) * 100); }
    const lo = f.filter((x, i) => dev[i] < 0), hi = f.filter((x, i) => dev[i] >= 0);
    return [{ratio: now * 100, pct: (v.filter((x) => x <= now).length / v.length) * 100, avg: M.avg(v.slice(-12)) * 100, low6: M.med(lo), high6: M.med(hi), n: dev.length, corr: M.corr(dev, f)}];
  },
});

// --- added after the review -----------------------------------------------------
// Market comparison: both stocks, the KOSPI, and the KOSPI's market value without them, from the month of their joint peak.
dash.calc('mkt', {
  inputs: ['market', 'monthly', 'valbase', 'closes'],
  fn: (market, monthly, valbase, closes) => {
    const M = window.MMcust, mk = [...market].sort((a, b) => (a.month < b.month ? -1 : 1)), px = new Map(monthly.filter((r) => r.sec && r.hyn).map((r) => [r.month, r]));
    const sh = Object.fromEntries(valbase.map((r) => [r.id, r.shares])), two = (p) => (sh.sec * p.sec + sh.hyn * p.hyn) / 1e4, now = mk.filter((r) => r.cap && r.kospi).pop();
    const base = mk.filter((r) => r.cap && px.has(r.month) && r.month >= M.shift(now.month, -23)).reduce((a, r) => (two(px.get(r.month)) > two(px.get(a.month)) ? r : a));
    const p0 = px.get(base.month), p1 = (now.asof && closes.find((c) => c.date === now.asof)) || px.get(now.month), g = (a, b) => (b / a - 1) * 100;
    const flow = mk.filter((r) => r.month > base.month && r.frgn !== undefined && r.frgn !== null), us = mk.filter((r) => r.us10), u = us[us.length - 1], u12 = us.find((r) => r.month === M.shift(u.month, -12)), ut = us.reduce((a, r) => (r.us10 > a.us10 ? r : a));
    return [{base: base.month, asof: now.asof || now.month, sec: g(p0.sec, p1.sec), hyn: g(p0.hyn, p1.hyn), kospi: g(base.kospi, now.kospi), ex: g(base.cap - two(p0), now.cap - two(p1)), w0: (two(p0) / base.cap) * 100, w1: (two(p1) / now.cap) * 100, flow: flow.reduce((t, r) => t + r.frgn, 0), us10: u.us10, us_month: u.month, us12: u12 ? u12.us10 : null, us_top: ut.us10, us_top_month: ut.month}];
  },
});
// Export growth implied by the shares after the market's own fall is taken out.
dash.calc('exp_excess', {
  inputs: ['lead_base', 'hist', 'market'],
  fn: (lead_base, hist, market) => {
    const M = window.MMcust, k = new Map([...hist, ...market].filter((r) => r.kospi).map((r) => [r.month, r.kospi])), by = new Map(lead_base.map((r) => [r.month, r]));
    const x = (r) => { const a = k.get(r.month), b = k.get(M.shift(r.month, -6)); return r.stock !== null && a && b ? r.stock - Math.log(a / b) : null; };
    const P = lead_base.map((r) => { const f = by.get(M.shift(r.month, 5)), v = x(r); return v !== null && f && f.val_yoy !== null ? [v, Math.log(1 + f.val_yoy / 100)] : null; }).filter(Boolean);
    const mx = M.avg(P.map((p) => p[0])), my = M.avg(P.map((p) => p[1])), b = P.reduce((t, p) => t + (p[0] - mx) * (p[1] - my), 0) / P.reduce((t, p) => t + (p[0] - mx) ** 2, 0), last = lead_base.filter((r) => x(r) !== null).pop();
    return [{month: M.shift(last.month, 5), implied: (Math.exp(my + b * (x(last) - mx)) - 1) * 100, r2: M.corr(P.map((p) => p[0]), P.map((p) => p[1])) ** 2 * 100, n: P.length}];
  },
});
// How a price change travels: spot first, then contracts, export unit prices, next quarter's contracts.
dash.calc('ladder', {
  inputs: ['spot', 'spot_now', 'contract', 'cust_items', 'cforecast', 'earnings'],
  fn: (spot, spot_now, contract, cust_items, cforecast, earnings) => {
    const M = window.MMcust, rd = spot.filter((r) => r.rdimm).sort((a, b) => (a.date < b.date ? -1 : 1)), top = rd.reduce((a, r) => (r.rdimm > a.rdimm ? r : a), rd[0]), l = rd[rd.length - 1], ref4 = l && rd.filter((r) => { const x = (Date.parse(l.date) - Date.parse(r.date)) / 864e5; return x >= 28 && x <= 49; }).pop(), now = (k) => spot_now.find((r) => r.key === k), out = [];
    const c = [...contract].sort((a, b) => (a.month < b.month ? -1 : 1)), last = (k) => { const v = c.filter((r) => r[k]); return {v: v[v.length - 1][k], p: v[v.length - 2][k], m: v[v.length - 1].month}; };
    if (l) out.push({group: '현물', name: '서버용 RDIMM 32GB', sub: '', value: l.rdimm, d: 0, chg: ref4 ? (l.rdimm / ref4.rdimm - 1) * 100 : (l.rdimm / top.rdimm - 1) * 100, basis: ref4 ? '4주 전보다' : '최고가보다', asof: l.date});
    for (const [k, name, sub] of [['ddr5', 'PC용 DDR5 16Gb', ''], ['ddr4', 'DDR4 8Gb', '구형 D램'], ['tlc', '낸드 512Gb 웨이퍼', '']]) { const r = now(k); if (r) out.push({group: '현물', name, sub, value: r.price, d: 2, chg: r.chg4w, basis: '4주 전보다', asof: r.date}); }
    for (const [k, name, sub] of [['ddr5', 'PC용 DDR5 16Gb', ''], ['ddr4', 'DDR4 8Gb', ''], ['nand', '낸드 128Gb', '구형 MLC']]) { const r = last(k); out.push({group: '계약', name, sub, value: r.v, d: 2, chg: (r.v / r.p - 1) * 100, basis: '전월보다', asof: r.m}); }
    for (const [k, name] of [['dram_all', 'D램 수출 단가'], ['nand_all', '낸드 수출 단가']]) { const r = cust_items.find((x) => x.key === k); if (r) out.push({group: '수출', name, sub: '칩과 완제품', value: null, chg: r.pq, basis: '전 분기보다', asof: r.quarter}); }
    const done = earnings.filter((r) => r.kind === '실적').map((r) => r.quarter).sort().pop(), f = cforecast.find((r) => r.quarter === M.step(done, 2)); // the quarter after the one now being reported
    if (f) for (const [k, name] of [['dram', 'D램 계약가 전망'], ['nand', '낸드 계약가 전망']]) if (f[`${k}_lo`] !== null && f[`${k}_lo`] !== undefined) out.push({group: '전망', name, sub: '트렌드포스', value: null, lo: f[`${k}_lo`], hi: f[`${k}_hi`], chg: (f[`${k}_lo`] + f[`${k}_hi`]) / 2, basis: '전 분기보다', asof: f.quarter});
    return out.map((r, i) => ({key: i, ...r}));
  },
});
// Two end states for the share price, used to read off the odds that earnings last.
dash.calc('future', {
  inputs: ['scenario', 'valbase', 'stock_now'],
  fn: (scenario, valbase, stock_now) => ['sec', 'hyn'].map((co) => { const s = scenario.find((r) => r.co === co && r.case === 'base'), v = valbase.find((r) => r.id === co), q = stock_now.find((r) => r.ticker === (co === 'sec' ? '005930' : '000660')); return {co, name: q.name, price: q.price, low: s.low, eps: s.by_per / v.per_avg, per_avg: v.per_avg}; }),
});
dash.calc('track_view', {
  inputs: ['track', 'cust_est', 'forecast', 'cons_view'],
  fn: (track, cust_est, forecast, cons_view) => [...track].sort((a, b) => (a.order - b.order)).map((r) => {
    let est = r.last_est ?? r.est, cons = r.last_cons ?? r.cons;
    if (r.actual === null || r.actual === undefined) {
      if (r.method === 'export') { const e = cust_est.find((x) => x.co === r.co && x.quarter === r.period); if (e) { est = e.est; cons = e.cons; } }
      if (r.method === 'model') { const e = forecast.find((x) => x.case === 'base' && x.co === r.co && x.quarter === r.period), c = cons_view.find((x) => x.co === r.co && x.period === r.period); if (e) est = e.op; if (c) cons = c.op; }
    }
    return {...r, now_est: est, now_cons: cons, err: r.actual ? (est / r.actual - 1) * 100 : null, cons_err: r.actual && cons ? (cons / r.actual - 1) * 100 : null};
  }),
});
dash.calc('head', {
  inputs: ['stock_now', 'rev_now', 'cons_view', 'gap', 'signals'],
  fn: (stock_now, rev_now, cons_view, gap, signals) => { const g = (t) => stock_now.find((r) => r.ticker === t), y = String(Math.max(...cons_view.filter((r) => !r.quarter).map((r) => +r.period)) - 1), v = (co) => { const r = rev_now.find((x) => x.target === y && x.co === co); return r ? r.chg : 0; }, a = g('005930'), b = g('000660'); return [{year: y, sec: a.from_peak, hyn: b.from_peak, dd: (a.from_peak + b.from_peak) / 2, peak: a.peak_month, rv_sec: v('sec'), rv_hyn: v('hyn'), gap: gap[0].pct, on: signals.filter((r) => r.grp === '고점' && r.on).length, total: signals.filter((r) => r.grp === '고점').length}]; },
});
// --- market shares -------------------------------------------------------------
// Latest share per product and maker, with the change from a year and a quarter earlier (percentage points).
dash.calc('share_now', {
  inputs: ['share'],
  fn: (share) => [...new Set(share.map((r) => r.product))].flatMap((p) => {
    const M = window.MMcust, v = share.filter((r) => r.product === p).sort((a, b) => (a.quarter < b.quarter ? -1 : 1)), l = v[v.length - 1], y = v.find((r) => r.quarter === M.step(l.quarter, -4)), b = v.find((r) => r.quarter === M.step(l.quarter, -1)), ok = (x) => x !== null && x !== undefined;
    return ['sec', 'hyn', 'mu', 'kiox', 'cxmt', 'ymtc'].filter((k) => ok(l[k])).map((k) => ({key: `${p}-${k}`, product: p, basis: l.basis, maker: k, quarter: l.quarter, value: l[k], prev: y && ok(y[k]) ? y[k] : null, chg: y && ok(y[k]) ? l[k] - y[k] : null, qchg: b && ok(b[k]) ? l[k] - b[k] : null}));
  }),
});
// Who adds the wafer capacity each year (newest estimate per product and year).
dash.calc('capadd_view', {
  inputs: ['capadd'],
  fn: (capadd) => [...capadd].filter((r) => !capadd.some((x) => x !== r && x.product === r.product && x.year === r.year && (x.asof > r.asof || (x.asof === r.asof && x.order > r.order)))).sort((a, b) => (a.product !== b.product ? (a.product === 'D램' ? -1 : 1) : a.year < b.year ? -1 : 1)).map((r) => { const L = [['cn', r.cn_name], ['hyn', 'SK하이닉스'], ['mu', '마이크론'], ['sec', '삼성전자']].filter(([k]) => r[k] !== null && r[k] !== undefined).map(([k, name]) => ({k, name, v: r[k]})), total = L.reduce((t, x) => t + x.v, 0); return {key: r.id, product: r.product, year: r.year, source: r.source, asof: r.asof, url: r.url, total, cn: r.cn, cn_name: r.cn_name, part: (r.cn / total) * 100, items: L.sort((a, b) => b.v - a.v)}; }),
});
// --- fabs --------------------------------------------------------------------------
// When only the clean-room date is known, production is put 8 months later. Yields are taken to settle 9 months after production starts.
dash.calc('fab_view', {
  inputs: ['fabs'],
  fn: (fabs) => { const M = window.MMcust; return [...fabs].sort((a, b) => a.order - b.order).map((r) => { const from = r.start || (r.room ? M.shift(r.room, 8) : null), done = from ? M.shift(from, 9) : null; return {key: r.id, co: r.co, kind: r.kind, name: r.name, product: r.product, begin: r.begin, room: r.room, from, guess: !r.start && !!from, done, quarter: done ? M.quarter(done) : null}; }); },
});
// Investment per 10,000 wafers a month, only where building and equipment are both in the reported amount (trillion won).
dash.calc('fab_cost', {
  inputs: ['fabs'],
  fn: (fabs) => fabs.filter((r) => r.inv_all && r.cap).map((r) => ({key: r.id, co: r.co, name: r.name, product: r.product, total: r.inv_all, cap: r.cap, cost: r.inv_all / r.cap})).sort((a, b) => b.cost - a.cost),
});

// ----- 서버용과 소비자용 가격 -----
dash.calc('rdimm_now', {
  title: '서버용 D램 모듈 현물가', description: 'RDIMM 32GB 현물가의 최근 값과 4주 전(28~49일 전 가운데 가장 가까운 날) 대비, 최근 1년 최고가 대비 변화율입니다.', inputs: ['spot'],
  fn: (spot) => {
    const v = spot.filter((r) => r.rdimm).sort((a, b) => (a.date < b.date ? -1 : 1)), l = v[v.length - 1]; if (!l) return [];
    const age = (r) => (Date.parse(l.date) - Date.parse(r.date)) / 864e5, ref = v.filter((r) => age(r) >= 28 && age(r) <= 49).pop(), top = v.filter((r) => age(r) <= 365).reduce((a, r) => (r.rdimm > a.rdimm ? r : a));
    return [{date: l.date, price: l.rdimm, chg4w: ref ? (l.rdimm / ref.rdimm - 1) * 100 : null, ref_date: ref ? ref.date : null, peak: top.rdimm, peak_date: top.date, from_peak: (l.rdimm / top.rdimm - 1) * 100}];
  },
});
dash.calc('px_dir', {
  title: '계약가의 방향을 보여 주는 지표', description: '관세청 수출 단가(분기 금액을 분기 중량으로 나눈 값)와 한국은행 수출물가지수(분기 평균)의 전 분기 대비 변화율입니다. 끝나지 않은 분기는 발표된 달만 넣습니다.', inputs: ['cust', 'monthly'],
  fn: (cust, monthly) => {
    const M = window.MMcust, out = [], add = (key, rows, val) => {
      const g = new Map(); for (const r of rows) { const q = M.quarter(r.month); if (!g.has(q)) g.set(q, []); g.get(q).push(r); }
      const qs = [...g.keys()].sort(); qs.forEach((q, i) => { if (!i || M.step(qs[i - 1], 1) !== q) return; const a = g.get(q); out.push({key, quarter: q, chg: (val(a) / val(g.get(qs[i - 1])) - 1) * 100, months: a.length, from: a[0].month, to: a[a.length - 1].month}); });
    };
    for (const k of ['module', 'ssd']) add(k, cust.filter((r) => r[k] && r[`${k}_w`]), (v) => M.avg(v.map((r) => r[k])) / M.avg(v.map((r) => r[`${k}_w`])));
    for (const k of ['dram_px', 'nand_px', 'ssd_px']) add(k, monthly.filter((r) => r[k]), (v) => M.avg(v.map((r) => r[k])));
    return out;
  },
});
dash.calc('module_site', {
  title: 'D램 모듈 수출에서 이천의 비중', description: '최근 3개월 D램 모듈 수출액 가운데 이천에서 신고된 금액의 비율(%)입니다.', inputs: ['cust'],
  fn: (cust) => { const v = cust.filter((r) => r.module && r.ic_module).slice(-3), f = (k) => v.reduce((t, r) => t + r[k], 0); return v.length ? [{from: v[0].month, to: v[v.length - 1].month, share: (f('ic_module') / f('module')) * 100}] : []; },
});
dash.calc('px_peak', {
  title: '수출물가지수의 고점', description: '한국은행의 낸드, 컴퓨터기억장치(SSD 포함), D램 수출물가지수가 상승기마다 가장 높았던 첫 달입니다. 마지막 달이 가장 높으면 고점이 아직 확인되지 않은 것으로 봅니다.', inputs: ['monthly'],
  fn: (monthly) => [['2017~18년', '2017-01', '2018-12'], ['2021년', '2021-01', '2021-12'], ['2024년', '2024-01', '2024-12'], ['이번 상승기', '2025-01', '9999-12']].flatMap(([name, a, z], win) => ['nand_px', 'ssd_px', 'dram_px'].map((key) => { const v = monthly.filter((r) => r[key] && r.month >= a && r.month <= z), t = v.reduce((p, r) => (r[key] > p[key] ? r : p)); return {win, name, key, month: t.month, value: t[key], open: z === '9999-12' && t.month === v[v.length - 1].month}; })),
});
