/* @owner L.G.D. | @contact contact@digitalprojects.dev | SPDX-License-Identifier: MIT | @provenance LGD-SUNCODE-2026-1B32BD8FC7B739DF4B3E */
document.addEventListener("alpine:init", function () {
  "use strict";
  var KEY = "gapwiechter.v1";
  var DEFAULT = { role: "deployer", use: "minimal", eu: true, uk: false, financial: false, nis2: false, personal: true };
  var CHOICES = { role: ["deployer", "provider"], use: ["minimal", "transparency", "high"] };
  /* Stored data is untrusted: keep only known keys with allowed values. */
  function cleanProfile(raw) {
    var out = Object.assign({}, DEFAULT);
    Object.keys(DEFAULT).forEach(function (k) {
      var v = raw ? raw[k] : undefined;
      if (CHOICES[k] ? CHOICES[k].indexOf(v) !== -1 : typeof v === "boolean") out[k] = v;
    });
    return out;
  }
  function cleanAnswers(raw) {
    var out = {};
    GW_CONTROLS.forEach(function (c) {
      var v = raw ? raw[c.id] : undefined;
      if (["yes", "partial", "no", "na"].indexOf(v) !== -1) out[c.id] = v;
    });
    return out;
  }
  window.Alpine.data("app", function () {
    return {
      lang: "fr", profile: Object.assign({}, DEFAULT), answers: {}, remember: false,
      showHelp: false, verified: "", languages: Core.LANGS.map(function (c, i) { return { code: c, name: Core.NAMES[i] }; }),
      ready: false,
      shown: 0,
      init: function () {
        this.lang = Core.detect(Core.store("gapwiechter.lang"), navigator.languages || [navigator.language]);
        document.documentElement.lang = this.lang;
        try {
          var saved = JSON.parse(Core.store(KEY));
          if (saved) { this.profile = cleanProfile(saved.profile); this.answers = cleanAnswers(saved.answers); this.remember = true; }
        } catch (e) { Core.store(KEY, null); }
        var self = this;
        /* Render the control list in a second task to keep the first interaction responsive. */
        this.$nextTick(function () {
          document.documentElement.classList.remove("i18n-pending");
          (function paint() {
            self.shown += 2;
            self.ready = true;
            if (self.shown < GW_CONTROLS.length) setTimeout(paint, 0);
          })();
        });
        this.$watch("profile", function () { self.persist(); });
      },
      t: function (k) { return Core.pick(UI[k], this.lang); },
      tx: function (entry) { return Core.pick(entry, this.lang); },
      setLang: function () { Core.store("gapwiechter.lang", this.lang); document.documentElement.lang = this.lang; },
      persist: function () {
        Core.store(KEY, this.remember ? JSON.stringify({ profile: this.profile, answers: this.answers }) : null);
      },
      get list() { return this.ready ? GW.applicable(GW_CONTROLS, this.profile) : []; },
      get visible() { return this.list.slice(0, this.shown); },
      get result() { return GW.score(this.list, this.answers); },
      get plan() { return GW.gaps(this.list, this.answers); },
      get offset() { return 327 - 327 * this.result.percent / 100; },
      get tierColor() { return { open: "text-slate-400", none: "text-slate-400", high: "text-emerald-400", mid: "text-amber-400", low: "text-rose-400" }[this.result.tier]; },
      get banned() { var a = this.answers["ai-prohibited"]; return this.profile.eu && (a === "no" || a === "partial"); },
      answer: function (id, value) { this.answers[id] = value; this.persist(); },
      is: function (id, value) { return this.answers[id] === value; },
      choiceClass: function (id, value) {
        return this.is(id, value) ? "border-slate-900 bg-slate-900 text-white" : "border-slate-300 bg-white text-slate-700 hover:bg-slate-100";
      },
      date: function (c) {
        var d = new Date(c.since + "T12:00:00Z");
        var label = c.since <= new Date().toISOString().slice(0, 10) ? this.t("since") : this.t("from");
        var locale = { lb: "de-LU", en: "en-GB" }[this.lang] || this.lang;
        return label + " " + d.toLocaleDateString(locale, { day: "2-digit", month: "2-digit", year: "numeric", timeZone: "UTC" });
      },
      exportJson: function () {
        var self = this;
        var report = {
          product: "Gapwiechter", version: "1.0.0", generatedAt: new Date().toISOString(), language: this.lang,
          disclaimer: Core.pick(UI.notAdvice, "en"), profile: Object.assign({}, this.profile), result: this.result,
          controls: this.list.map(function (c) {
            return { id: c.id, framework: c.fw, reference: c.ref, title: c.t[1], weight: c.weight, answer: self.answers[c.id] || null };
          })
        };
        GW.seal(JSON.parse(JSON.stringify(report))).then(function (sealed) {
          Core.download("gapwiechter-report-" + report.generatedAt.slice(0, 10) + ".json", JSON.stringify(sealed, null, 2), "application/json");
        });
      },
      verifyFile: function (event) {
        var self = this, input = event.target, file = input.files && input.files[0];
        if (!file) return;
        var done = function (ok) { self.verified = ok ? "ok" : "bad"; input.value = ""; };
        if (file.size > 1000000) { done(false); return; }
        file.text().then(function (text) { return GW.verify(JSON.parse(text)); }).then(done, function () { done(false); });
      },
      printReport: function () { window.print(); },
      reset: function () { this.answers = {}; this.profile = Object.assign({}, DEFAULT); this.verified = ""; this.remember = false; Core.store(KEY, null); },
      installApp: function () { if (!Core.install()) this.showHelp = !this.showHelp; }
    };
  });
});
