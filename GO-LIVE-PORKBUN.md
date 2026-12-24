# cane.capital go-live plan (NOT executed; needs Alan's preview + go-live approval)

Preview: https://canecapital-ops.github.io/cane-capital/ (repo canecapital-ops/cane-capital, branch gh-pages, no CNAME file, Pages cname = null)

## DNS observed Dec 24, 2026 ~9:55 AM CT (Google DNS-over-HTTPS)
- NS: curitiba/fortaleza/maceio/salvador.ns.porkbun.com
- cane.capital A: 207.207.210.107, 207.207.210.229 (Porkbun parking "pixie"; this is the flattened ALIAS). No AAAA.
- www.cane.capital CNAME pixie.porkbun.com (via wildcard *.cane.capital CNAME pixie.porkbun.com)
- MX: 1 smtp.google.com  (Google Workspace) KEEP
- TXT: google-site-verification=... KEEP
- google._domainkey.cane.capital and _dmarc.cane.capital resolve via the wildcard CNAME to pixie.porkbun.com (no DKIM/DMARC records exist)
- No CAA record (so Let's Encrypt issuance by GitHub is not restricted)
- http://cane.capital -> 200 "cane.capital — Coming Soon" (Porkbun parked page); https://cane.capital -> TLS handshake failure

## Porkbun DNS changes at go-live
1. Apex: delete the ALIAS record for cane.capital -> pixie.porkbun.com. Add 4 A records, host blank:
   185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153
   Optional AAAA: 2606:50c0:8000::153, 2606:50c0:8001::153, 2606:50c0:8002::153, 2606:50c0:8003::153
2. www: add an explicit CNAME, host "www", answer canecapital-ops.github.io (explicit record overrides the wildcard).
3. Do NOT touch MX (smtp.google.com) or the google-site-verification TXT.
4. Wildcard *.cane.capital CNAME pixie.porkbun.com: can stay. If it is ever removed, first add explicit records for anything that relies on it; google._domainkey and _dmarc currently answer only through it. Removing it would not break mail today (no DKIM/DMARC exist), but add real SPF/DKIM/DMARC TXT records before or when removing it:
   - SPF (TXT @): v=spf1 include:_spf.google.com ~all
   - DKIM (TXT google._domainkey): value generated in Google Admin > Apps > Gmail > Authenticate email
   - DMARC (TXT _dmarc): v=DMARC1; p=none; rua=mailto:<reporting address>

## GitHub Pages + HTTPS
1. Rebuild for the apex: BASE_PATH=/ SITE_URL=https://cane.capital npm run build (preview build used BASE_PATH=/cane-capital/), add a CNAME file containing "cane.capital", redeploy gh-pages.
2. Repo Settings > Pages > Custom domain: cane.capital > Save. Optionally verify the domain for the canecapital-ops account (TXT _github-pages-challenge-canecapital-ops) to prevent takeover.
3. Wait for DNS check; GitHub provisions a Let's Encrypt certificate automatically (can take up to ~24 h). Then tick "Enforce HTTPS".
4. Verify https://cane.capital and https://www.cane.capital (www redirects to apex), and confirm Workspace mail still flows (MX/TXT unchanged).
