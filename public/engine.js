/* @owner L.G.D. | @contact contact@digitalprojects.dev | SPDX-License-Identifier: MIT | @provenance LGD-SUNCODE-2026-1B32BD8FC7B739DF4B3E */
/* Gapwiechter scoring engine: pure functions, no DOM, fully testable. */
(function (w) {
  "use strict";
  var VALUE = { yes: 1, partial: 0.5, no: 0 };
  function applicable(controls, profile) { return controls.filter(function (c) { return c.applies(profile); }); }
  /* score = 100 * sum(weight * value) / sum(weight); "na" leaves the denominator, unanswered counts 0. */
  function score(list, answers) {
    var got = 0, max = 0, done = 0;
    list.forEach(function (c) {
      var a = answers[c.id] || "";
      if (a) done++;
      if (a === "na") return;
      max += c.weight;
      got += c.weight * (Object.prototype.hasOwnProperty.call(VALUE, a) ? VALUE[a] : 0);
    });
    var percent = max ? Math.round(100 * got / max) : 0;
    var complete = list.length > 0 && done === list.length;
    var tier = !complete ? "open" : !max ? "none" : percent >= 80 ? "high" : percent >= 55 ? "mid" : "low";
    return { percent: percent, answered: done, total: list.length, tier: tier };
  }
  function gaps(list, answers) {
    return list.filter(function (c) { return answers[c.id] === "no" || answers[c.id] === "partial"; })
      .sort(function (a, b) {
        var x = a.weight * (1 - VALUE[answers[a.id]]), y = b.weight * (1 - VALUE[answers[b.id]]);
        return y - x || (a.since < b.since ? -1 : a.since > b.since ? 1 : 0);
      });
  }
  /* Deterministic JSON (sorted keys) so the checksum does not depend on key order. */
  function canonical(v) {
    if (Array.isArray(v)) return "[" + v.map(canonical).join(",") + "]";
    if (v && typeof v === "object") {
      return "{" + Object.keys(v).sort().map(function (k) { return JSON.stringify(k) + ":" + canonical(v[k]); }).join(",") + "}";
    }
    return JSON.stringify(v);
  }
  function sha256(text) {
    return w.crypto.subtle.digest("SHA-256", new TextEncoder().encode(text)).then(function (buf) {
      return Array.prototype.map.call(new Uint8Array(buf), function (b) { return ("0" + b.toString(16)).slice(-2); }).join("");
    });
  }
  function seal(report) {
    return sha256(canonical(report)).then(function (hash) { return Object.assign({}, report, { sha256: hash }); });
  }
  function verify(sealed) {
    if (!sealed || typeof sealed !== "object") return Promise.resolve(false);
    var copy = Object.assign({}, sealed); delete copy.sha256;
    return sha256(canonical(copy)).then(function (hash) { return hash === sealed.sha256; });
  }
  w.GW = { applicable: applicable, score: score, gaps: gaps, canonical: canonical, seal: seal, verify: verify };
})(window);
