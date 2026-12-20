/* Small canvas helpers shared by the Daisyworld pages. */
(function (root) {
  "use strict";
  var C = {
    navy: "#001A4D", ink: "#2A2C33", muted: "#545A68", line: "#D6CCBA", card: "#F8F5EE",
    teal: "#05766F", rust: "#B24B21", blue: "#275994", gold: "#8A5C0B", sun: "#F2B33D", sunFill: "#F6DFA0",
    pale: "#DDF0E9", steel: "#627887", dark: "#1E2230", light: "#FFFFFF", gray: "#9AA1AC"
  };
  var MONO = "'IBM Plex Mono', Menlo, monospace";

  /* Size a canvas for the device pixel ratio; returns a context scaled to CSS pixels. */
  function setup(canvas, cssHeight) {
    var dpr = Math.min(root.devicePixelRatio || 1, 2.5);
    var w = Math.max(240, Math.floor(canvas.clientWidth || canvas.parentNode.clientWidth || 600));
    if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(cssHeight * dpr)) {
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(cssHeight * dpr);
      canvas.style.height = cssHeight + "px";
    }
    var ctx = canvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, cssHeight);
    return { ctx: ctx, w: w, h: cssHeight, dpr: dpr };
  }

  function text(ctx, s, x, y, o) {
    o = o || {};
    ctx.font = (o.weight || 400) + " " + (o.size || 12) + "px " + MONO;
    ctx.fillStyle = o.color || C.muted;
    ctx.textAlign = o.align || "left";
    ctx.textBaseline = o.base || "alphabetic";
    ctx.fillText(s, x, y);
  }

  function path(ctx, n, fx, fy, o) {
    o = o || {};
    ctx.beginPath();
    for (var i = 0; i < n; i++) { if (i) ctx.lineTo(fx(i), fy(i)); else ctx.moveTo(fx(i), fy(i)); }
    ctx.lineWidth = o.width || 2;
    ctx.strokeStyle = o.color || C.navy;
    ctx.setLineDash(o.dash || []);
    ctx.lineJoin = "round";
    ctx.stroke();
    ctx.setLineDash([]);
  }

  function hline(ctx, x0, x1, y, o) {
    o = o || {};
    ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(x1, y);
    ctx.lineWidth = o.width || 1; ctx.strokeStyle = o.color || C.steel; ctx.setLineDash(o.dash || []); ctx.stroke(); ctx.setLineDash([]);
  }
  function vline(ctx, x, y0, y1, o) {
    o = o || {};
    ctx.beginPath(); ctx.moveTo(x, y0); ctx.lineTo(x, y1);
    ctx.lineWidth = o.width || 1; ctx.strokeStyle = o.color || C.steel; ctx.setLineDash(o.dash || []); ctx.stroke(); ctx.setLineDash([]);
  }

  /* The density color scale of the paper's Figure 1C: percent of daisies per
     albedo bin, square-root scale, saturating at 12 percent. */
  var STOPS = [[251, 248, 242], [189, 223, 218], [101, 182, 169], [24, 125, 125], [12, 63, 83], [16, 28, 53]];
  function density(pct) {
    var v = Math.sqrt(Math.max(0, Math.min(1, pct / 12))) * (STOPS.length - 1);
    var i = Math.min(STOPS.length - 2, Math.floor(v)), f = v - i, a = STOPS[i], b = STOPS[i + 1];
    return [a[0] + f * (b[0] - a[0]), a[1] + f * (b[1] - a[1]), a[2] + f * (b[2] - a[2])];
  }

  /* The shade of a daisy with the given albedo: 0 is dark, 1 is white. */
  function shade(albedo) {
    var t = Math.max(0, Math.min(1, albedo));
    return [30 + t * 225, 34 + t * 221, 48 + t * 207];
  }
  function shadeCss(albedo) { var c = shade(albedo); return "rgb(" + Math.round(c[0]) + "," + Math.round(c[1]) + "," + Math.round(c[2]) + ")"; }

  function reducedMotion() {
    return root.matchMedia && root.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  root.Plot = { C: C, setup: setup, text: text, path: path, hline: hline, vline: vline, density: density, shade: shade, shadeCss: shadeCss, reducedMotion: reducedMotion };
})(window);
