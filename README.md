# ABTalks — 60-Day Coding Challenge Platform

ABTalks is a mobile-first redesign of a platform running an intensive **60-day coding challenge** specifically tailored for Indian college students. Students select a track (e.g. Full-Stack Web Development, Frontend, Backend), build a new project daily, and maintain a public streak by submitting both a GitHub commit URL and a LinkedIn post URL each day.

---

## ⚡ Tech Stack

- **Framework**: Next.js 14 / Next.js 16 (App Router)
- **Language**: TypeScript (Strict mode)
- **Styling**: Tailwind CSS v4 (`@theme inline` design system)
- **State Management**: React `useState` & Client Components
- **Data Layer**: Mocked JSON datasets (`mockData.json`, `mockData.newStudent.json`, `mockData.emptyProfile.json`)
- **Fonts**: Inter & JetBrains Mono (via `next/font/google`)

---

## 💡 Thoughtful Features & Product Rationale

### Thoughtful Feature #1: Streak Recovery (Grace Tokens)

**Concept & Problem Solved**:
Consistency challenges usually fail because of "all-or-nothing" streak mechanics. In traditional streak systems, missing a single day due to college exams, illness, or power outages resets a 40-day streak to zero. This demotivates students and leads to massive dropouts.

**How Grace Tokens Work in ABTalks**:
- Every student starts with a limited quota of **Grace Tokens** (e.g., 2 tokens per 60-day challenge).
- If a student misses a day, their streak is frozen rather than broken.
- On the missed day view (`/day/7`), a clear, positive CTA invites the student to spend a grace token: `"Use a Grace Token to save your streak 🛡️"`.
- The dashboard visually tracks token availability with fill-state indicators alongside the main streak badge.

**Why this improves student experience**:
It shifts the tone from punitive to encouraging. Life happens—grace tokens build resilience, sustain long-term habit formation, and prevent students from abandoning the challenge mid-way.

---

### Thoughtful Feature #2: Proof Preview Cards (Simulated Unfurl)

**Concept & Problem Solved**:
Raw URLs (e.g. `github.com/.../commit/abc` or `linkedin.com/posts/...`) feel transactional and untrustworthy. Neither the student nor visitors can visually confirm what was shipped without clicking away.

**How Proof Previews Work in ABTalks**:
- When a student pastes a GitHub commit URL, the input triggers a ~800ms loading shimmer and renders a rich **Commit Preview Card** featuring:
  - Repository name & commit message
  - Proportional diff-stat bar (files changed / lines added / lines removed)
  - Syntax-highlighted code snippet formatted in JetBrains Mono
- When pasting a LinkedIn URL, it unfurls a **LinkedIn Preview Card** featuring:
  - Post snippet, author name, timestamp
  - Faux social engagement indicators (likes, comments, reposts)
- The **Submit** button remains disabled until both previews render successfully.
- Once submitted, both preview cards persist permanently on that day's state as visually verifiable proof of work.

> ℹ️ **Hackathon Note**: *Proof previews in this prototype are simulated using pre-configured mock data objects with artificial loading shimmers, rather than live GitHub API / OpenGraph scraper endpoints.*

---

## 🗺️ Route Map

The application comprises three core mobile-first routes:

- **`/` — Landing Page**:
  The introductory experience for new visitors. Features a bold hero statement, live community stats, 3-step "How It Works" breakdown, "Why 60 Days" rationale, real student testimonials with streak badges, and clear primary CTAs.

- **`/dashboard` — Student Dashboard**:
  The central hub after logging in. Displays current streak with fire animations and grace token indicators, today's active challenge card, 60-day progress bar, completion stats, 60-day interactive mini-map calendar, and recent activity. Supports 3 interactive demo states (Day 12 Student, New Student, Empty Profile).

- **`/day/12` — Challenge Day**:
  The detailed single-day view for Day 12 ("Build a Kanban Task Board"). Demonstrates the full submission workflow: URL inputs → paste event → shimmer loading → proof preview cards → submit action → streak extension celebration. Also handles viewing missed days (Day 7 with Grace Token recovery CTA), completed past days (read-only proof cards), and future locked days.

---

## 📱 Mobile-First Design Audit

- **Primary Viewport**: Optimized specifically for **390px** mobile viewports (iPhone 12/13/14/15 standard width).
- **Touch Targets**: All interactive elements (buttons, inputs, navigation links) maintain a minimum tap target height of **44px–48px**.
- **Layout & Typography**: Zero horizontal overflow, fluid text sizing with `clamp` / Tailwind responsive classes, clean dark-mode contrast (`#0A0A0F` base, `#14141F` surface, `#6C3FF5` electric violet accent).

---

## 🛠️ Local Development & Build Verification

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Run production build & type check
npm run build
```
