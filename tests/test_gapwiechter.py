import json

from tests.common import AppTest
from tests.common_browser import PlatformTests


class GapwiechterTests(PlatformTests, AppTest):
    def test_nothing_is_preselected(self):
        page = self.open()
        self.assertEqual(page.inner_text("#score"), "0%")
        self.assertEqual(page.locator('[aria-pressed="true"]').count(), 0)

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
        page.wait_for_function("document.querySelector('#verified').textContent.includes('changed')")
        self.assertEqual(self.problems, [])

    def test_answers_are_stored_only_on_request(self):
        page = self.open()
        page.locator('[data-value="yes"]').first.click()
        self.assertIsNone(page.evaluate("localStorage.getItem('gapwiechter.v1')"))
        page.get_by_role("checkbox").last.check()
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
        page.get_by_role("checkbox").last.check()
        page.locator('[data-value="yes"]').first.click()
        page.locator("aside button").last.click()
        self.assertIsNone(page.evaluate("localStorage.getItem('gapwiechter.v1')"))

