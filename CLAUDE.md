---
name: cloud-de-course
description: Cloud Data Engineering with AWS course - full context for resuming
metadata:
  type: project
---

# Cloud Data Engineering with AWS — Course Project

## What This Is
A comprehensive, mobile-optimized HTML course teaching cloud data engineering on AWS. Target audience: PySpark/Dremio/SQL/Python data engineers with **zero cloud background**, preparing to **thrive in senior data engineer roles** (not just pass interviews). AWS-only focus.

## Directory Structure
```
cloud-data-engineering-course/
├── index.html                      Landing page with chapter cards
├── css/style.css                    Anthropic-themed CSS (terracotta #C95D2C, gold #D4A853, cream)
├── js/navigation.js                 Sidebar toggle, code copy, progress bar, back-to-top
├── data/course-structure.json      Machine-readable course metadata
├── templates/chapter-template.html Template for adding new chapters
└── chapters/
    ├── ch01-cloud-fundamentals.html   (75KB, 34 terms, 8 Q&A)
    ├── ch02-cloud-storage.html          (85KB, 35 terms, 7 Q&A)
    ├── ch03-compute-services.html      (90KB, 44 terms, 7 Q&A)
    ├── ch04-pyspark-cloud.html         (95KB, 23 terms, 8 Q&A)
    ├── ch05-data-lakes-lakehouse.html  (114KB, 38 terms, 8 Q&A) ← deep data warehouse/lake/lakehouse coverage
    ├── ch06-networking-security.html   (94KB, 33 terms, 8 Q&A)
    ├── ch07-pipeline-orchestration.html(95KB, 22 terms, 8 Q&A)
    ├── ch08-serverless-managed.html    (83KB, 17 terms, 7 Q&A)
    ├── ch09-infrastructure-as-code.html(111KB, 27 terms, 8 Q&A)
    └── ch10-projects.html             (116KB, 16 terms, 7 Q&A) ← 2 projects + decision frameworks
```

## Key Design Decisions (must be preserved)
- **AWS-only** — no GCP, Azure, or multi-cloud references
- **No emojis** anywhere — not in titles, headings, sidebar, content
- **Zero cloud background** — every technical term gets a `term-def` box on first mention
- **Content fills the page** — difficulty levels shown by small badges, NOT boxed sections
- **Anthropic theme** — warm terracotta/gold/cream, NOT purple/blue
- **Fonts**: Fraunces (display), Outfit (body), JetBrains Mono (code) — loaded via `<link>` in HTML head, NOT CSS @import
- **Senior DE focus** — "Senior DE in Practice" callouts, decision frameworks ("do X when Y"), production readiness
- **~10,000 tokens prose + ~2,000 tokens Q&A** per chapter (not Q&A format for main content)
- **Ch10 "Projects at a Glance"** — must be the FIRST thing below the h1 header, before the intro paragraph

## CSS Architecture
- `difficulty-section` classes: flowing (no background/border), just a thin gradient separator line and badge
- `ch09/ch10` use `<section class="difficulty-beginner">` (different from `div.difficulty-section.beginner`) — both have CSS rules
- `ch09/ch10` resources use `<section class="resources">` with tables, other chapters use `div.resources-section` with `resource-card` grid
- Dark mode via `prefers-color-scheme: dark` — warm dark palette (not blue-black)

## Mobile Optimizations (already implemented)
- Top progress bar (`.mobile-progress`) — mobile-only
- Bottom nav bar (`.mobile-bottom-nav`) — Previous/Chapters/Next with 44px touch targets
- Back-to-top button (`.back-to-top`) — appears after 600px scroll, mobile-only
- Responsive breakpoints: 1024px (tablet), 768px (mobile), 375px (small phone)
- Base font: 17px desktop → 16px mobile → 15px small phone
- Code font: 13.5px desktop → 13px mobile
- Sidebar hidden on mobile, accessed via hamburger or "Chapters" bottom nav button
- Font preloading via `<link rel="preconnect">` in all HTML files

## Sidebar HTML (consistent across all pages)
- Logo icon: `DE` (not a cloud emoji)
- Overview link number: `i` (not a pointer hand entity)
- Active chapter gets `class="sidebar-link active"` and `border-left-color: #C95D2C`
- Progress bar at bottom of sidebar

## Git Status
- **Not yet a git repo** — user wants to push to GitHub
- GitHub username: **nitish**
- `gh` CLI not installed — user chose "Create a new repo for me"
- User interrupted the git setup — needs to be resumed

## Known Issues / TODO
- Ch08 has only 17 term-def boxes (lowest count) — could use more for completeness
- Ch10 term-def boxes were added retroactively (16) — quality should be verified
- Some chapters (ch05, ch06) use `resource-card` divs without a wrapping `resources-section` div — renders fine but inconsistent
- No GitHub Pages deployment yet — user explicitly wants this
- Parent directory `/Users/nitish/Documents/Github/InterviewPrepDataEngineer/` is not a git repo

## How to Resume
1. Initialize git in the course directory (or parent)
2. Create GitHub repo (user: nitish, repo name TBD — suggest "cloud-data-engineering-course")
3. Commit all files and push
4. Enable GitHub Pages (Settings → Pages → Source: main branch, root or /cloud-data-engineering-course)
5. Course will be live at `https://nitish.github.io/cloud-data-engineering-course/`