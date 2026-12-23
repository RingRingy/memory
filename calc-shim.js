// Small data layer: raw tables come from data.json and hist.json, calculations from calc.js. D('id') returns the rows of either.
window.dash = {raw: {}, defs: {}, memo: {}, calc(id, def) { this.defs[id] = def; }, load(raw) { this.raw = raw; this.memo = {}; }};
window.D = (id) => dash.raw[id] || (dash.memo[id] ??= dash.defs[id] ? dash.defs[id].fn(...dash.defs[id].inputs.map(D)) : []);
