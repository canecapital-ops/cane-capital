# cane.capital company site (Cane Capital LLC) — preview

Astro 5 static site, same stack/design system (global.css + design-v2.css, self-hosted Inter + Plus Jakarta Sans) as the five index sites.

- Build preview (github.io project page): `BASE_PATH=/cane-capital/ SITE_URL=https://canecapital-ops.github.io npm run build`
- Build for go-live on cane.capital: `BASE_PATH=/ SITE_URL=https://cane.capital npm run build` (then add CNAME file "cane.capital")
- Deploy preview: push dist/ to gh-pages of canecapital-ops/cane-capital, no CNAME file.
- Preview URL: https://canecapital-ops.github.io/cane-capital/
- Go-live plan: GO-LIVE-PORKBUN.md
- node_modules is a symlink to ../ai-cloud-cost/node_modules
