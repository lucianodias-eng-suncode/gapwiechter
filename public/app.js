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
      filter: "", draft: null, resumed: false, dirty: false, installed: Core.standalone(),
      frameworkChoices: ["", "EU AI Act", "DORA", "NIS2", "GDPR"],
      init: function () {
        this.lang = Core.detect(Core.store("gapwiechter.lang"), navigator.languages || [navigator.language]);
        document.documentElement.lang = this.lang;
        try {
          var saved = JSON.parse(Core.store(KEY));
          if (saved) { this.profile = cleanProfile(saved.profile); this.answers = cleanAnswers(saved.answers); this.remember = true; }
        } catch (e) { Core.store(KEY, null); }
        var self = this;
        this.setTitle();
        window.addEventListener("appinstalled", function () { self.installed = true; });
        window.addEventListener("beforeprint", function () { self.filter = ""; });
        /* Render the control list in a second task to keep the first interaction responsive. */
        this.$nextTick(function () {
          document.documentElement.classList.remove("i18n-pending");
          (function paint() {
            self.shown += 2;
            self.ready = true;
            if (self.shown < GW_CONTROLS.length) setTimeout(paint, 0);
          })();
        });
        this.$watch("profile", function () {
          if (self.filter && !self.list.some(function (c) { return c.fw.indexOf(self.filter) === 0; })) self.filter = "";
          self.persist();
        });
        /* Warn before leaving only when answers would be lost: not stored and not exported since the last change. */
        window.addEventListener("beforeunload", function (e) {
          if (self.atRisk) { e.preventDefault(); e.returnValue = ""; }
        });
      },
      t: function (k) { return Core.pick(UI[k], this.lang); },
      tx: function (entry) { return Core.pick(entry, this.lang); },
      setLang: function () { Core.store("gapwiechter.lang", this.lang); document.documentElement.lang = this.lang; this.setTitle(); },
      setTitle: function () { document.title = "Gapwiechter | " + this.t("tagline"); },
      /* Display name of a framework; the internal code and the exported value stay "GDPR". */
      fwName: function (fw) { return fw.replace("GDPR", Core.pick(["RGPD", "GDPR", "RGPD", "DSGVO", "RGPD", "GDPR", "RGPD"], this.lang)); },
      refOf: function (c) { return Array.isArray(c.ref) ? this.tx(c.ref) : c.ref; },
      get printHead() {
        var locale = { lb: "de-LU", en: "en-GB", pt: "pt-PT" }[this.lang] || this.lang;
        return "Gapwiechter · " + this.t("printed") + " " + new Date().toLocaleDateString(locale, { day: "2-digit", month: "2-digit", year: "numeric" });
      },
      persist: function () {
        Core.store(KEY, this.remember ? JSON.stringify({ profile: this.profile, answers: this.answers }) : null);
      },
      get list() { return this.ready ? GW.applicable(GW_CONTROLS, this.profile) : []; },
      get visible() {
        var f = this.filter;
        return this.list.slice(0, this.shown).filter(function (c) { return !f || c.fw.indexOf(f) === 0; });
      },
      get pills() {
        var list = this.list, self = this;
        return this.frameworkChoices.filter(function (f) {
          return !f || list.some(function (c) { return c.fw.indexOf(f) === 0; });
        }).map(function (f) { return { code: f, name: f ? self.fwName(f) : self.t("all") }; });
      },
      pillClass: function (code) { return this.filter === code ? "border-cobalt-glow/60 bg-cobalt text-white" : "border-line bg-field/60 text-muted hover:text-ink"; },
      setFilter: function (event) { this.filter = event.currentTarget.dataset.fw; },
      get atRisk() { return this.dirty && !this.remember && Object.keys(this.answers).length > 0; },
      get result() { return GW.score(this.list, this.answers); },
      get plan() { return GW.gaps(this.list, this.answers); },
      get offset() { return 327 - 327 * this.result.percent / 100; },
      get tierColor() { return (this.result.percent ? "" : "opacity-0 ") + { open: "text-cobalt-glow", none: "text-cobalt-glow", high: "text-emerald-300", mid: "text-amber-300", low: "text-rose-300" }[this.result.tier]; },
      get banned() { var a = this.answers["ai-prohibited"]; return this.profile.eu && (a === "no" || a === "partial"); },
      answer: function (id, value) { this.answers[id] = value; this.dirty = true; this.resumed = false; this.persist(); },
      is: function (id, value) { return this.answers[id] === value; },
      choiceClass: function (id, value) {
        var tone = {
          yes: ["border-emerald-300 bg-emerald-300 text-slate-950", "border-emerald-400/30 bg-emerald-400/5 text-emerald-300 hover:bg-emerald-400/15"],
          partial: ["border-amber-300 bg-amber-300 text-slate-950", "border-amber-400/30 bg-amber-400/5 text-amber-300 hover:bg-amber-400/15"],
          no: ["border-rose-300 bg-rose-300 text-slate-950", "border-rose-400/30 bg-rose-400/5 text-rose-300 hover:bg-rose-400/15"],
          na: ["border-ink bg-ink text-slate-950", "border-line bg-field/60 text-muted hover:text-ink"]
        }[value];
        return this.is(id, value) ? tone[0] : tone[1];
      },
      date: function (c) {
        var d = new Date(c.since + "T12:00:00Z");
        var label = c.since <= new Date().toISOString().slice(0, 10) ? this.t("since") : this.t("from");
        var locale = { lb: "de-LU", en: "en-GB", pt: "pt-PT" }[this.lang] || this.lang;
        return label + " " + d.toLocaleDateString(locale, { day: "2-digit", month: "2-digit", year: "numeric", timeZone: "UTC" });
      },
      exportJson: function () {
        var self = this;
        var report = {
          product: "Gapwiechter", version: "1.2.0", generatedAt: new Date().toISOString(), language: this.lang,
          disclaimer: Core.pick(UI.notAdvice, this.lang), disclaimerEn: Core.pick(UI.notAdvice, "en"), profile: Object.assign({}, this.profile), result: this.result,
          controls: this.list.map(function (c) {
            return { id: c.id, framework: c.fw, reference: Array.isArray(c.ref) ? Core.pick(c.ref, self.lang) : c.ref, title: Core.pick(c.t, self.lang), titleEn: c.t[1], weight: c.weight, answer: self.answers[c.id] || null };
          })
        };
        GW.seal(JSON.parse(JSON.stringify(report))).then(function (sealed) {
          Core.download("gapwiechter-report-" + report.generatedAt.slice(0, 10) + ".json", JSON.stringify(sealed, null, 2), "application/json");
          self.dirty = false;
        });
      },
      verifyFile: function (event) {
        var self = this, input = event.target, file = input.files && input.files[0];
        if (!file) return;
        var report = null;
        self.draft = null; self.resumed = false; self.verified = "";
        var done = function (ok) {
          self.verified = ok ? "ok" : "bad"; input.value = "";
          if (ok && report && report.product === "Gapwiechter" && Array.isArray(report.controls)) self.draft = report;
        };
        if (file.size > 1000000) { done(false); return; }
        file.text().then(function (text) { report = JSON.parse(text); return GW.verify(report); }).then(done, function () { done(false); });
      },
      /* A verified report is still untrusted input: the same allow-lists as for stored data apply. */
      resume: function () {
        if (!this.draft) return;
        if (Object.keys(this.answers).length && !window.confirm(this.t("replace"))) return;
        var raw = {};
        this.draft.controls.forEach(function (c) { if (c && typeof c.id === "string") raw[c.id] = c.answer; });
        this.profile = cleanProfile(this.draft.profile);
        this.answers = cleanAnswers(raw);
        this.filter = ""; this.draft = null; this.resumed = true; this.dirty = false;
        this.persist();
      },
      printReport: function () { this.filter = ""; this.$nextTick(function () { window.print(); }); },
      reset: function () {
        if ((Object.keys(this.answers).length || this.remember) && !window.confirm(this.t("confirmReset"))) return;
        this.filter = ""; this.draft = null; this.resumed = false; this.dirty = false; this.answers = {}; this.profile = Object.assign({}, DEFAULT); this.verified = ""; this.remember = false; Core.store(KEY, null);
      },
      installApp: function () { if (!Core.install()) this.showHelp = !this.showHelp; }
    };
  });
});
