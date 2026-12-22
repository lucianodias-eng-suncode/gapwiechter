import datetime
import json

from tests.common import AppTest, wait_js
from tests.common_browser import PlatformTests


class GapwiechterTests(PlatformTests, AppTest):
    def test_footer_year_follows_the_clock_and_never_goes_back(self):
        page = self.open()
        for now, shown in ((datetime.datetime(2027, 1, 1, 12), "2027"), (datetime.datetime(2025, 6, 1, 12), "2026")):
            page.clock.set_fixed_time(now)
            page.reload()
            wait_js(page, "window.Alpine !== undefined")
            self.assertEqual(page.inner_text("footer .year"), shown)
        self.assertEqual(self.problems, [])

    def test_nothing_is_preselected(self):
        page = self.open()
        self.assertEqual(page.inner_text("#score"), "0%")
        self.assertEqual(page.locator('[data-value][aria-pressed="true"]').count(), 0)

    def test_scope_filters_the_controls(self):
        page = self.open()
        ids = page.evaluate("""(() => {
          const p = o => Object.assign({role:'deployer',use:'minimal',eu:false,uk:false,financial:false,nis2:false,personal:false}, o);
          const f = o => GW.applicable(GW_CONTROLS, p(o)).map(c => c.id);
          return {uk: f({uk:true,personal:true,financial:true,nis2:true}), fin: f({eu:true,financial:true,nis2:true})};
        })()""")
        self.assertTrue(all(i.startswith("gdpr-") for i in ids["uk"]), "EU acts must not apply to a UK-only scope")
        self.assertIn("dora-framework", ids["fin"])
        self.assertNotIn("nis-incident", ids["fin"], "DORA reporting replaces NIS2 reporting for financial entities")

    def test_scoring_rules(self):
        page = self.open()
        result = page.evaluate("""GW.score([{id:'a',weight:3},{id:'b',weight:1},{id:'c',weight:2}], {a:'yes', b:'partial', c:'na'})""")
        self.assertEqual((result["percent"], result["tier"]), (88, "high"))
        partial = page.evaluate("GW.score([{id:'a',weight:1},{id:'b',weight:1}], {a:'yes'})")
        self.assertEqual((partial["percent"], partial["tier"]), (50, "open"))

    def test_answering_builds_the_plan_and_the_report_verifies(self):
        page = self.open(locale="en-GB")
        first = page.locator("[data-control]").first
        first.locator('[data-value="no"]').click()
        self.assertEqual(page.locator("#plan li").count(), 1)
        with page.expect_download() as info:
            page.click("#export")
        path = info.value.path()
        with open(path, encoding="utf-8") as handle:
            report = json.load(handle)
        self.assertEqual(len(report["sha256"]), 64)
        page.set_input_files("#verify", files=[{"name": "r.json", "mimeType": "application/json", "buffer": json.dumps(report).encode()}])
        page.wait_for_selector("#verified:visible")
        self.assertIn("confirmed", page.inner_text("#verified"))
        report["result"]["percent"] = 100
        page.set_input_files("#verify", files=[{"name": "r.json", "mimeType": "application/json", "buffer": json.dumps(report).encode()}])
        wait_js(page, "document.querySelector('#verified').textContent.includes('changed')")
        self.assertEqual(self.problems, [])

    def test_answers_are_stored_only_on_request(self):
        page = self.open()
        page.locator('[data-value="yes"]').first.click()
        self.assertIsNone(page.evaluate("localStorage.getItem('gapwiechter.v1')"))
        page.check("#remember")
        self.assertIn("yes", page.evaluate("localStorage.getItem('gapwiechter.v1')"))

    def test_all_not_applicable_is_not_scored_as_low(self):
        page = self.open()
        result = page.evaluate("GW.score([{id:'a',weight:3}], {a:'na'})")
        self.assertEqual(result["tier"], "none")

    def test_tampered_storage_is_ignored(self):
        page = self.open()
        for stored in ('{"profile":{"role":"<b>","eu":"yes"},"answers":{"ai-literacy":"constructor","x":"yes"}}', "not json", "null", "5", '"text"'):
            page.evaluate("v => localStorage.setItem('gapwiechter.v1', v)", stored)
            page.reload()
            page.wait_for_selector("[data-control]")
            self.assertEqual(page.inner_text("#score"), "0%", stored)
        self.assertEqual(self.problems, [])

    def test_reset_erases_the_stored_answers(self):
        page = self.open()
        page.check("#remember")
        page.locator('[data-value="yes"]').first.click()
        page.once("dialog", lambda d: d.dismiss())
        page.click("#reset")
        self.assertIsNotNone(page.evaluate("localStorage.getItem('gapwiechter.v1')"), "a dismissed confirmation must keep the answers")
        page.once("dialog", lambda d: d.accept())
        page.click("#reset")
        self.assertIsNone(page.evaluate("localStorage.getItem('gapwiechter.v1')"))


    def export_report(self, page):
        with page.expect_download() as info:
            page.click("#export")
        with open(info.value.path(), encoding="utf-8") as handle:
            return json.load(handle)

    def load_report(self, page, report):
        page.set_input_files("#verify", files=[{"name": "r.json", "mimeType": "application/json", "buffer": json.dumps(report).encode()}])

    def test_export_titles_follow_the_chosen_language(self):
        page = self.open(locale="pt-BR")
        page.locator('[data-value="no"]').first.click()
        control = self.export_report(page)["controls"][0]
        self.assertEqual(control["title"], page.evaluate("GW_CONTROLS[0].t[4]"))
        self.assertEqual(control["titleEn"], page.evaluate("GW_CONTROLS[0].t[1]"))

    def test_a_verified_report_can_be_resumed(self):
        page = self.open(locale="en-GB")
        page.locator('[data-value="partial"]').first.click()
        report = self.export_report(page)
        page.reload()
        page.wait_for_selector("[data-control]")
        self.load_report(page, report)
        page.click("#resume")
        page.wait_for_selector("#resumed:visible")
        self.assertEqual(page.locator('[data-value="partial"][aria-pressed="true"]').count(), 1)
        report["result"]["percent"] = 100
        self.load_report(page, report)
        wait_js(page, "document.querySelector('#verified').textContent.includes('changed')")
        self.assertFalse(page.is_visible("#resume"), "a tampered report must not be resumable")
        self.assertEqual(self.problems, [])

    def test_framework_filter_and_progress(self):
        page = self.open(locale="en-GB")
        page.wait_for_selector("[data-control]")
        total = page.evaluate("Number(document.querySelector('#progress').max)")
        page.click('#filters [data-fw="GDPR"]')
        wait_js(page, "[...document.querySelectorAll('[data-control]')].every(e => e.dataset.control.startsWith('gdpr-'))")
        page.locator('[data-value="yes"]').first.click()
        self.assertEqual(page.evaluate("Number(document.querySelector('#progress').value)"), 1)
        self.assertEqual(page.evaluate("Number(document.querySelector('#progress').max)"), total, "filtering must not change the score base")
        page.click('#filters [data-fw=""]')
        wait_js(page, f"document.querySelectorAll('[data-control]').length === {total}")

    def test_filter_is_dropped_when_the_scope_removes_it(self):
        page = self.open(locale="en-GB")
        page.click('#filters [data-fw="GDPR"]')
        page.get_by_role("checkbox", name="Processes personal data").uncheck()
        wait_js(page, "document.querySelector('#filters [data-fw=\"\"]').getAttribute('aria-pressed') === 'true'")
        self.assertGreater(page.locator("[data-control]").count(), 0)

    def test_unsaved_answers_are_flagged_until_saved_or_exported(self):
        page = self.open()
        self.assertFalse(page.is_visible("#unsaved"))
        page.locator('[data-value="yes"]').first.click()
        page.wait_for_selector("#unsaved:visible")
        blocked = "(() => { const e = new Event('beforeunload', {cancelable: true}); window.dispatchEvent(e); return e.defaultPrevented; })()"
        self.assertTrue(page.evaluate(blocked))
        page.check("#remember")
        page.wait_for_selector("#unsaved", state="hidden")
        self.assertFalse(page.evaluate(blocked))

    def test_framework_names_and_law_reference_follow_the_language(self):
        page = self.open(locale="de-DE")
        page.wait_for_selector("[data-control]")
        self.assertEqual(page.inner_text('#filters [data-fw="GDPR"]'), "DSGVO")
        page.get_by_role("checkbox", name="Wesentliche oder wichtige Einrichtung (NIS2)").check()
        wait_js(page, "document.body.textContent.includes('Gesetz vom 5.5.2026')")

    def test_printing_keeps_the_selected_answer_readable(self):
        page = self.open(locale="en-GB")
        first = page.locator("[data-control]").first
        first.locator('[data-value="partial"]').click()
        page.emulate_media(media="print")
        self.assertTrue(first.locator('[data-value="partial"]').is_visible())
        self.assertFalse(first.locator('[data-value="yes"]').is_visible())
        self.assertEqual(first.locator('[data-value="partial"]').evaluate("e => getComputedStyle(e).color"), "rgb(0, 0, 0)")
        self.assertFalse(page.locator("#export").is_visible())
