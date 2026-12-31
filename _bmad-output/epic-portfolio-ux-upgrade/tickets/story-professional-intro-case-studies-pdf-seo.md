---
type: story
epic: epic-portfolio-ux-upgrade
id: 5
title: "Location-free professional intro, case studies, PDF resume, and SEO metadata"
status: done
state: done
after:
  - 4
covers:
  - REQ-09
  - REQ-10
okrs:
  - OKR-1
  - OKR-2
invariants:
  - INV-1
  - INV-2
---

# Story 5: Location-free professional intro, case studies, PDF resume, and SEO metadata

## Goal

Make the portfolio a focused, location-free professional introduction for `Khai Ning (Mr KN)` (`kn.code.dev@gmail.com`) with an About Me section, certification links and personal icon in `ProfileCardComponent`, structured Problem/Approach/Outcome case studies on `/projects`, a downloadable ATS-friendly PDF resume, and Open Graph / Twitter / sitemap SEO metadata.

## Acceptance Criteria

- No personal location strings (`Putra Heights`, `Selangor`, `Malaysia`) appear across routes or copy.
- `ProfileCardComponent` renders the `user` icon and 5 Credly certification links.
- Home renders `ABOUT ME` (`ABOUT_HIGHLIGHTS`) and a `Contact Me` hero CTA.
- `/projects` renders `PROBLEM`, `APPROACH`, and `OUTCOME` case-study blocks inside expanded project cards.
- `/resume` includes a `Download PDF` link to `khai-ning-resume.pdf` alongside `Print / Save PDF`.
- `src/index.html`, `public/og-card.png`, `public/sitemap.xml`, and `public/robots.txt` provide SEO/sharing metadata without violating CSP or `INV-1`.
