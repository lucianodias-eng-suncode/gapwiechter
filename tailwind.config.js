/* @owner L.G.D. | @contact contact@digitalprojects.dev | SPDX-License-Identifier: MIT | @provenance LGD-SUNCODE-2026-1B32BD8FC7B739DF4B3E */
/** Read by the standalone Tailwind CLI. */
module.exports = {
  content: ["./public/*.html", "./public/*.js"],
  theme: {
    extend: {
      colors: {
        canvas: "#0B1320",
        surface: "#111C2E",
        field: "#0B1526",
        line: "#1E2C42",
        edge: "#56688A",
        cobalt: { DEFAULT: "#1D5FD6", hover: "#1A52BA", glow: "#60A5FA" },
        ink: "#F4F6F9",
        muted: "#9FB0C6",
      },
    },
  },
  plugins: [],
};
