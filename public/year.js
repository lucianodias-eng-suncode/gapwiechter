/* @owner L.G.D. | @contact contact@digitalprojects.dev | SPDX-License-Identifier: MIT | @provenance LGD-SUNCODE-2026-1B32BD8FC7B739DF4B3E */
/* Footer year follows the device clock from 1 January on; it never goes below the year written in the HTML. */
(function () {
  "use strict";
  var now = new Date().getFullYear();
  Array.prototype.forEach.call(document.querySelectorAll(".year"), function (el) {
    if (now > Number(el.textContent)) el.textContent = String(now);
  });
})();
