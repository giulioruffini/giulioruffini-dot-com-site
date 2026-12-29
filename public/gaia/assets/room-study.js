/* Uses the same createRoom engine as the interactive run. A saved row is the
   pre-update observation. The two test rooms also share the same weather clock. */
const RoomStudy = (() => {
  "use strict";
  const target = 20;
  const settings = () => JSON.parse(JSON.stringify(DEFAULTS));

  function scores() {
    return { n: 0, squared: 0, bare: 0, effort: 0, peak: 0, inBand: 0 };
  }
  function count(stats, r, tolerance) {
    const error = Math.abs(r.T - target);
    stats.n++;
    stats.squared += error * error;
    stats.bare += (r.W - target) ** 2;
    stats.effort += r.a + r.b;
    stats.peak = Math.max(stats.peak, error);
    if (error <= tolerance) stats.inBand++;
  }
  function summarize(s) {
    if (!s.n) return null;
    return {
      rms: Math.sqrt(s.squared / s.n), weather: Math.sqrt(s.bare / s.n),
      peak: s.peak, mean: s.effort / s.n, inBand: s.inBand, n: s.n
    };
  }
  function compare({ cycles = 10, swing = 6, testSwing = 6, period = 80 } = {}) {
    function trial(experienced) {
      const cfg = settings();
      cfg.leave = false;
      cfg.light.swing = experienced ? swing : 0;
      const engine = createRoom(cfg), history = [], result = scores();
      const exposure = cycles * cfg.light.period, start = exposure + 100;
      for (let i = 0; i < start + period; i++) {
        if (i === exposure) cfg.light.swing = 0;
        if (i === start) {
          cfg.light.swing = testSwing;
          cfg.light.period = period;
        }
        const r = engine.step();
        history.push(r);
        if (i >= start) count(result, r, cfg.tol);
      }
      return { history, probe: history.slice(start), start, exposure, score: summarize(result) };
    }
    return { experienced: trial(true), fresh: trial(false) };
  }

  const scenarios = {
    pair: {}, warm: {light:{mean:22,swing:0}}, alice: { bob: {on:false} }, bob: { alice: {on:false} },
    empty: { alice: {on:false}, bob: {on:false} },
    growing: { light: { swing:0, growth:0.2 } },
    growingSolo: { light: { swing:0, growth:0.2 }, bob: {on:false} },
    fast: { light: { period:40, rise:75 } },
    noisy: { light: { swing:3, noise:1.5, memory:20 } },
    practice: { light: { swing:0, growth:0.2 }, alice:{g:0.05}, bob:{g:0.05}, learn:{on:true} }
  };
  function preset(name) {
    const cfg = settings();
    for (const [k,v] of Object.entries(scenarios[name])) Object.assign(cfg[k], v);
    return cfg;
  }

  const fields = ["W","T","a","b","gA","gB","A","effort","tol"];
  const max = 1000000;
  function run(cfg) {
    const engine = createRoom(cfg), totals = scores();
    const h = { n:0, cap:1024, log:[], stopped:"", skills:false, settings:cfg };
    for (const k of fields) h[k] = new Float64Array(h.cap);
    function allocate() {
      if (h.n < h.cap) return;
      h.cap = Math.min(max,h.cap*2);
      for (const k of fields) {
        const a = new Float64Array(h.cap);
        a.set(h[k]);
        h[k] = a;
      }
    }
    function step(n) {
      let event = null;
      for (let k=0; k<n && !h.stopped; k++) {
        allocate();
        const r = engine.step(), i = h.n;
        h.last = r;
        r.effort = r.a+r.b;
        r.tol = cfg.tol;
        for (const f of fields) h[f][i] = r[f];
        if (cfg.learn.on) h.skills = true;
        h.n++;
        count(totals,r,cfg.tol);
        if (h.n === max) h.stopped = "One million turns recorded. Reset to begin again.";
        // A display guard for intentionally unstable experiments with exits disabled.
        if (r.effort > 1e6 || Math.max(r.gA,r.gB) > 1e6)
          h.stopped = "The response exceeded the display limit of one million. Reset and try lower skills.";
        if (r.left.length) {
          event = {turn:i+1, players:r.left, temp:r.T, tol:r.tol};
          h.log.push(event);
          break;
        }
      }
      return event;
    }
    return { h, engine, step, summary:() => summarize(totals) };
  }
  return { target, preset, run, compare };
})();
