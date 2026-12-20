/* The full-coverage Daisyworld of BCOM WP0288, as a plain script.
 *
 * A port of the paper's Python model (the update rule, the seasonal light with
 * weather, the two-peak rule and the two-level light test). The deterministic
 * parts agree with the Python to rounding; the random draws use a different
 * generator, so single runs differ and only statistics are comparable.
 * Works in a browser (global Daisy) and in Node (module.exports).
 */
(function (root) {
  "use strict";

  var N = 8000, D = 800, PERIOD = 30;
  var S = 917, SIG = 5.67e-8, K = 0.003265, Q = 20, TOPT = 295.5;
  var L0 = 1.26, AMP = 0.63, MUT = 0.008;
  var OPT = 1 - Math.pow(TOPT, 4) * SIG / (S * L0);   // gray: the albedo that gives TOPT at L0
  var WINDOW = 1 / Math.sqrt(K);                      // growth stops this far from TOPT
  var BAND = 0.5 / Math.sqrt(K);                      // the temperature band of the light test
  var LOW = 1.08, HIGH = 1.44, BLOCK = 10;            // two-level light test
  var WEATHER_KEEP = 14 / 15, WEATHER_SCALE = 0.03 * Math.sqrt(2 / 15);

  /* Seeded generator: xoshiro128** (Blackman and Vigna), its four 32-bit words
     filled from the seed by a splitmix step. Every operation stays within 32-bit
     integers, so the state is exact however long a run lasts. Normals come from
     the polar Box-Muller method, with the second value kept for the next call. */
  function Random(seed) {
    var x = seed >>> 0;
    function word() {
      x = (x + 0x9E3779B9) | 0;
      var z = x;
      z ^= z >>> 16; z = Math.imul(z, 0x21F0AAAD);
      z ^= z >>> 15; z = Math.imul(z, 0x735A2D97);
      z ^= z >>> 15;
      return z | 0;
    }
    this.a = word(); this.b = word(); this.c = word(); this.d = word();
    if ((this.a | this.b | this.c | this.d) === 0) this.a = 1;
    this.spare = null;
  }
  /* The next 32-bit output, as an unsigned integer. */
  Random.prototype.next = function () {
    var m = Math.imul(this.b, 5);
    var r = Math.imul((m << 7) | (m >>> 25), 9);
    var t = this.b << 9;
    this.c ^= this.a; this.d ^= this.b; this.b ^= this.c; this.a ^= this.d;
    this.c ^= t;
    this.d = (this.d << 11) | (this.d >>> 21);
    return r >>> 0;
  };
  Random.prototype.uniform = function () {
    return this.next() / 4294967296;
  };
  Random.prototype.normal = function () {
    if (this.spare !== null) { var v = this.spare; this.spare = null; return v; }
    var u = 0, w = 0, r = 0;
    do {
      u = 2 * this.uniform() - 1;
      w = 2 * this.uniform() - 1;
      r = u * u + w * w;
    } while (r >= 1 || r === 0);
    var f = Math.sqrt(-2 * Math.log(r) / r);
    this.spare = w * f;
    return u * f;
  };

  function temperature(albedo, light) {
    return Math.pow(S * light * (1 - albedo) / SIG, 0.25);
  }

  function growth(localT) {
    var w = 1 - K * (localT - TOPT) * (localT - TOPT);
    return w > 0 ? w : 0;
  }

  /* Seasonal amplitude at update t: "gradual" rises over 28 seasons, "late"
     stays at zero for 14 seasons and rises over the next 14. */
  function strength(t, history) {
    var delay = (history === "late" ? 14 : 0) * PERIOD;
    var x = (t - delay) / (28 * PERIOD - delay);
    return AMP * Math.min(1, Math.max(0, x));
  }

  /* Weather: a slowly varying fractional fluctuation of the light. */
  function Weather(rng, start) {
    this.rng = rng;
    this.eta = start === undefined ? null : start;
  }
  Weather.prototype.next = function () {
    var xi = this.rng.normal();
    if (this.eta === null) { this.eta = 0; return 0; }   // the first value is zero
    this.eta = this.eta * WEATHER_KEEP + WEATHER_SCALE * xi;
    return this.eta;
  };

  function seasonLight(t, amplitude, eta) {
    return (L0 + amplitude * Math.sin(2 * Math.PI * t / PERIOD)) * (1 + eta);
  }

  /* A population of N daisies, one albedo per site. */
  function Planet(seed, options) {
    options = options || {};
    this.rng = new Random(seed);
    this.a = new Float64Array(N);
    this.w = new Float64Array(N);
    this.cum = new Float64Array(N);
    this.perm = new Int32Array(N);
    this.born = new Float64Array(D);
    var spread = options.spread || 0;                  // 0: identical gray founders
    for (var i = 0; i < N; i++) {
      this.perm[i] = i;
      var v = OPT + (spread ? spread * this.rng.normal() : 0);
      this.a[i] = v < 0 ? 0 : v > 1 ? 1 : v;
    }
    this.alive = true;
    this.albedo = OPT;       // planetary albedo before the last update
    this.T = TOPT;           // temperature before the last update
    this.meanWeight = 1;
  }

  Planet.prototype.mean = function () {
    var s = 0, a = this.a;
    for (var i = 0; i < N; i++) s += a[i];
    return s / N;
  };

  /* One update under the given light. Returns the temperature read before
     replacement, or null when no daisy can reproduce (the run has ended).
     options.mutate (default true); options.offset replaces Q (0 removes the
     local temperature advantage); options.clamp holds the planetary albedo at
     gray in the radiation balance while keeping the local offsets. */
  Planet.prototype.update = function (light, options) {
    if (!this.alive) return null;
    options = options || {};
    var mutate = options.mutate !== false;
    var offset = options.offset === undefined ? Q : options.offset;
    var a = this.a, w = this.w, cum = this.cum, perm = this.perm, born = this.born, rng = this.rng;
    var A = this.mean();
    var T = temperature(options.clamp ? OPT : A, light);
    var total = 0, i;
    for (i = 0; i < N; i++) {
      var x = T + offset * (A - a[i]) - TOPT;
      var g = 1 - K * x * x;
      if (g < 0) g = 0;
      w[i] = g;
      total += g;
      cum[i] = total;
    }
    this.albedo = A; this.T = T; this.meanWeight = total / N;
    if (total < 1e-9) { this.alive = false; return null; }
    // Parents are drawn from the population before replacement, in proportion to weight.
    for (i = 0; i < D; i++) {
      var u = rng.uniform() * total, lo = 0, hi = N - 1;
      while (lo < hi) { var mid = (lo + hi) >> 1; if (cum[mid] > u) hi = mid; else lo = mid + 1; }
      var child = a[lo];
      if (mutate) {
        child += MUT * rng.normal();
        if (child < 0) child = 0; else if (child > 1) child = 1;
      }
      born[i] = child;
    }
    // D distinct sites fall vacant, chosen uniformly.
    for (i = 0; i < D; i++) {
      var j = i + Math.floor(rng.uniform() * (N - i));
      var tmp = perm[i]; perm[i] = perm[j]; perm[j] = tmp;
      a[perm[i]] = born[i];
    }
    return T;
  };

  /* Histogram of albedo in equal bins on [0, 1]. */
  function histogram(a, bins) {
    var h = new Float64Array(bins);
    for (var i = 0; i < a.length; i++) {
      var b = Math.floor(a[i] * bins);
      if (b >= bins) b = bins - 1;
      h[b]++;
    }
    return h;
  }

  /* The paper's two-peak score: smooth a 30-bin histogram, take the two
     highest qualifying peaks, and report how far the trough between them lies
     below the lower peak. A population has two peaks when depth > 0.35. */
  function distribution(a, bins) {
    bins = bins || 30;
    var c = histogram(a, bins), s = new Float64Array(bins), i, max = 0;
    for (i = 0; i < bins; i++) {
      var left = c[i > 0 ? i - 1 : 0], right = c[i < bins - 1 ? i + 1 : bins - 1];
      s[i] = 0.25 * left + 0.5 * c[i] + 0.25 * right;
      if (s[i] > max) max = s[i];
    }
    var peaks = [];
    for (i = 0; i < bins; i++) {
      var l = i > 0 ? s[i - 1] : -Infinity, r = i < bins - 1 ? s[i + 1] : -Infinity;
      if (s[i] > l && s[i] >= r && s[i] > 0.05 * max) peaks.push(i);
    }
    var depth = 0, mode = 0;
    for (i = 1; i < bins; i++) if (s[i] > s[mode]) mode = i;
    if (peaks.length >= 2) {
      peaks.sort(function (p, q) { return s[p] - s[q]; });
      var p1 = peaks[peaks.length - 1], p2 = peaks[peaks.length - 2];
      var lo = Math.min(p1, p2), hi = Math.max(p1, p2), trough = Infinity;
      for (i = lo; i <= hi; i++) if (s[i] < trough) trough = s[i];
      depth = 1 - trough / Math.min(s[lo], s[hi]);
    }
    return { depth: depth, mode: (mode + 0.5) / bins, smooth: s };
  }

  /* Summary of a population, with the paper's criteria. */
  function snapshot(a) {
    var n = a.length, mean = 0, i, dark = 0, light = 0, central = 0;
    for (i = 0; i < n; i++) {
      mean += a[i];
      if (a[i] < 0.35) dark++;
      if (a[i] >= 0.65) light++;
      if (Math.abs(a[i] - OPT) <= 0.1) central++;
    }
    mean /= n;
    var v = 0;
    for (i = 0; i < n; i++) v += (a[i] - mean) * (a[i] - mean);
    var d = distribution(a, 30);
    var split = d.depth > 0.35;
    return {
      mean: mean, sd: Math.sqrt(v / n), depth: d.depth, split: split,
      dark: dark / n, light: light / n, central: central / n,
      returned: !split && Math.abs(mean - OPT) <= 0.02 && central / n >= 0.70
    };
  }

  /* Temperature class of the light test: 0 cold, 1 in band, 2 hot. */
  function tempClass(T) {
    return T < TOPT - BAND ? 0 : T > TOPT + BAND ? 2 : 1;
  }

  /* The light of the founding histories, update by update. */
  function History(seed, name) {
    this.name = name;
    this.t = 0;
    this.weather = new Weather(new Random(seed ^ 0x9E3779B9));
    this.length = 46 * PERIOD;
  }
  History.prototype.next = function () {
    var eta = this.weather.next();
    var amp = strength(this.t, this.name);
    var L = seasonLight(this.t, amp, eta);
    this.t++;
    return { light: L, amplitude: amp, eta: eta };
  };

  var api = {
    N: N, D: D, PERIOD: PERIOD, S: S, SIG: SIG, K: K, Q: Q, TOPT: TOPT, L0: L0, AMP: AMP, MUT: MUT,
    OPT: OPT, WINDOW: WINDOW, BAND: BAND, LOW: LOW, HIGH: HIGH, BLOCK: BLOCK,
    Random: Random, Weather: Weather, Planet: Planet, History: History,
    temperature: temperature, growth: growth, strength: strength, seasonLight: seasonLight,
    histogram: histogram, distribution: distribution, snapshot: snapshot, tempClass: tempClass
  };
  root.Daisy = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})(typeof window !== "undefined" ? window : globalThis);
