Prompt 1
Build a mobile-first redesign of "ABTalks" — a platform running a 60-day 
coding challenge for Indian college students. Students pick a track, build 
something daily, and maintain a public streak by submitting a GitHub 
commit + a LinkedIn post each day.

TECH STACK
Next.js 14 (App Router), TypeScript, Tailwind CSS. No auth, no real 
database — use a mocked JSON data file. Initialize git and commit at each 
major milestone.

DESIGN DIRECTION
Mobile-first, designed at 390px width as the primary viewport, with 
desktop as a secondary consideration. Visual identity: clean, high-
contrast, motivating — energy somewhere between Duolingo (streaks, 
momentum, positive reinforcement) and GitHub (developer-credible, not 
gimmicky). Pick a cohesive accent color, consistent spacing/type scale, 
and rounded-but-not-childish UI. Set this up as shared design tokens 
(Tailwind theme config) so all screens stay visually consistent.

DATA MODEL
Create /data/mockData.json with:
- student: { name, streak, longestStreak, completionPercent, track, 
  joinedDay, graceTokensRemaining }
- days: array of 60 entries — { day, title, description, status: 
  "completed" | "missed" | "pending" | "today" }
- submissions: array — { day, githubUrl, linkedinUrl, submittedAt, 
  commitPreview, linkedinPreview }
- mockCommitPreviews: array of 4-5 realistic fake objects — { repoName, 
  commitMessage, filesChanged, linesAdded, linesRemoved, codeSnippet }
- mockLinkedinPreviews: array of 4-5 realistic fake objects — { postText, 
  authorName, timestamp }

Also create two edge-case variants:
- mockData.newStudent.json — day 1, zero streak, no history, no submissions
- mockData.emptyProfile.json — minimal/missing fields to test empty states

Populate the main dataset with a realistic student on day 12, including 
one missed day (day 7) in their history.

THOUGHTFUL IDEA #1 — STREAK RECOVERY (GRACE TOKENS)
Each student gets a limited number of "grace tokens" (e.g. 2) per 
challenge. If they miss a day, instead of their streak breaking to zero, 
they can spend a grace token to keep the streak alive — framed 
positively, not punitively. Show this mechanic clearly on the dashboard 
(token count + streak status) and on the missed-day view (a clear 
"use a grace token to save your streak" CTA). This should feel like a 
real product feature, not a bolted-on gimmick.

THOUGHTFUL IDEA #2 — PROOF PREVIEW
When a student pastes a GitHub URL into the submission form, don't just 
accept the raw link — simulate fetching it and render a rich preview card 
below the input: repo name, commit message, a diff-stat bar (files 
changed / lines added / lines removed), and a short syntax-highlighted 
code snippet. Do the same for the LinkedIn URL — render a preview card 
with the post text, author name, and timestamp, styled like a social 
media unfurl card. Since there's no real API integration (out of scope), 
simulate this: on paste, show a brief loading shimmer (~800ms), then 
render one of the pre-written mock preview objects from mockData.json 
(cycle through mockCommitPreviews / mockLinkedinPreviews). Once both 
previews render successfully, activate the Submit button. After 
submission, both preview cards remain visible permanently on that day's 
confirmed state — so proof of work is visually verifiable at a glance, 
not just a link someone has to click. Note in the README that this 
preview is simulated for the hackathon, not a live API integration.

BUILD THESE THREE ROUTES

1. Landing Page (/)
First experience for someone who's never heard of ABTalks. Include: a 
hero section stating what ABTalks is and why the 60-day format works 
(daily building → public proof via GitHub + LinkedIn → recruiter 
visibility), a brief trust/social-proof section, a simple "how it works" 
3-step breakdown, and one clear primary CTA. Copy should be specific and 
real, not generic placeholder text.

2. Student Dashboard (/dashboard)
Home screen after login. Include: current streak (with grace token 
indicator), today's task card linking to that day's challenge, a progress 
bar through the 60 days, overall completion percentage, and a standing/
achievements section. Build and visibly handle three states: (a) a 
first-day student with no streak yet, (b) a student with a missed day who 
can use a grace token, (c) an empty/fresh profile with no achievements — 
handle missing data gracefully, no undefined/NaN in the UI, and use 
encouraging copy for empty states rather than looking broken.

3. Challenge Day (/day/12)
Full experience of a single day. Show the day's task and description, 
what needs to be built, and a submission section with GitHub URL + 
LinkedIn URL inputs (each triggering the Proof Preview flow described 
above) and a submit button. After submission, show a confirmation state 
with both preview cards, timestamp, and a "streak extended" 
acknowledgment. Also handle viewing a missed day — show the task but 
replace the submission form with either a "day closed" state or the 
grace-token recovery CTA.

QUALITY BAR
- All three pages must share the same design tokens and feel like one 
  cohesive product, not three separate screens.
- Audit every page specifically at 390px width — no overflow, no cramped 
  touch targets (minimum ~44px tap targets), no text truncation.
- No lorem ipsum or generic placeholder copy anywhere — everything should 
  read like a real Indian college coding challenge platform.
- Confirm the app builds clean with `npm run build` before finishing.

DELIVERABLES
- Working code committed to git with clear milestone commits.
- A README.md with: project description, explanation of both thoughtful 
  ideas (grace tokens + proof preview) and why each improves student 
  experience, a note that proof preview is simulated for the hackathon 
  rather than live API integration, tech stack used, and a Route Map 
  listing exactly:
  /
  /dashboard
  /day/12

Prompt 2
Update the existing ABTalks app with the following fixes. This is a hackathon 
project with NO real backend — everything should be mocked using client-side 
state (React context or Zustand), not real authentication. Do not add a 
database, API routes, or external auth provider.

============================================================
1. REMOVE — LANDING PAGE SHORTCUTS
============================================================
- Remove any button/link on the landing page ("/") that goes directly to 
  /dashboard, bypassing sign in/sign up. The auth flow must be the only way 
  into the app.
- Remove the "Explore Day 12 Demo" button entirely.
- Remove any "submit all 60 projects" / final bulk-submission feature — 
  submission only happens per-day on /day/[id], there is no end-of-challenge 
  bulk submit.

============================================================
2. REMOVE — SIDEBAR ITEMS
============================================================
- Remove "Leaderboard", "Streak Community", and "Resources" from the sidebar 
  in the authenticated app shell.
- Keep only what's needed for the current scope (Dashboard, Today/Challenges, 
  Streaks — consolidate if simpler).

============================================================
3. FIX — SIGN IN IS BROKEN
============================================================
- The current Sign In flow has a bug (form does not correctly authenticate / 
  does not redirect / errors out — inspect the current implementation and fix 
  whatever is failing, since this is a mocked auth flow it should never fail: 
  any submitted email/password should succeed and log the user in).
- After debugging, confirm: submitting the Sign In form with any email/password 
  always creates or loads a mock user session and redirects to /dashboard with 
  no console errors.
- Also re-verify Sign Up still works end-to-end (Name, Email, Password, 
  College, Domain single-select of "Python" / "AI/ML" / "Web Development") and 
  redirects to /dashboard on success.

============================================================
4. CORRECTION — DOMAIN-SPECIFIC TASKS MUST BE STANDARDIZED
============================================================
- Selecting a domain at signup should feel like a real, standardized 60-day 
  curriculum for that track, not a single filled-in demo day.
- All three domains must use ONE consistent content schema/template — same 
  fields (title, brief, requirements checklist, expected output, time 
  estimate) — so the UI never needs domain-specific rendering logic, only the 
  data changes:
  - Web Development → Day 12: "Build a Kanban Task Board" (keep existing 
    content, use as the template format)
  - AI/ML → Day 12: "Build a Sentiment Analysis Classifier" (~45 min, small 
    labeled dataset, train/predict flow)
  - Python → Day 12: "Build a CLI Expense Tracker" (~45 min, add/list/delete 
    via command line, file-based storage)
- Store all three domains' task data in the mock JSON, keyed by domain. Other 
  days (excluding 12) can stay placeholder titles but must follow the same 
  schema.
- Dashboard and /day/[id] must pull the task for the signed-in user's domain 
  dynamically — never hardcoded to one domain.

============================================================
5. CORRECTION — STREAK MESSAGING
============================================================
- On successful day completion (GitHub + LinkedIn both submitted), the 
  confirmation message should read: "🔥 Streak extended — Day [N] complete." 
  — framed around the user's own streak growing, not just a generic "done" 
  badge.

============================================================
6. CORRECTION — CHALLENGES MENU AS FLOWCHART
============================================================
- Redesign the Challenges page so all 60 days display as a connected 
  flowchart/roadmap — a path or node-and-line sequence from Day 1 to Day 60 
  — instead of a plain grid.
- Each day is a node showing day number and status (Done / Missed-but-protected 
  / Today / Upcoming), using the same status colors as elsewhere in the app, 
  connected visually as a journey rather than a static calendar grid.
- Leave the Dashboard's existing 60-Day Map as a grid — the flowchart treatment 
  is specifically for the Challenges page, not a replacement everywhere.

============================================================
7. PROBLEM — TWO TEST SCENARIOS MUST WORK CORRECTLY
============================================================
Build/verify two mock user states to confirm the streak + freeze-token logic 
has no errors:

a) "Returning user" — Day 12 of 60. One earlier missed day (e.g. Day 7), 
   protected by a freeze token, so the streak is NOT broken or reset by that 
   miss. Dashboard should clearly but gently show this (e.g. "Day 7 missed — 
   protected by a freeze token"), using neutral/amber tone, never red/punishing 
   language or styling.

b) "Fresh user" — Day 1 of 60, no completed days, no missed days, zero freeze 
   tokens used. Confirm this state renders with NO errors, no undefined 
   values, and no broken UI — progress bar at 0%, streak message reads "Your 
   streak starts today," not "0-day streak," "undefined," or any blank/error 
   state.

These two states should occur naturally based on real user data (a truly fresh 
signup vs. a user who has been active since day 1 with one miss) — they are 
NOT manually switchable in the UI. Test both by walking through the actual 
sign-up flow twice with different progress data if needed to confirm no 
crashes occur in either case.

============================================================
GENERAL
============================================================
- Keep the existing visual language: dark background, purple/gradient accent, 
  current typography and spacing. No new colors or fonts.
- Test everything at 390px mobile width, since that's the judged viewport.

Prompt 3
Update the ABTalks app so each domain has its own complete, standalone 60-day 
task curriculum. This is a hackathon project with NO real backend — all task 
data lives in a local mock JSON file, no database or API calls.

============================================================
1. EXPAND DOMAIN LIST
============================================================
- Domains available at signup should be: "Python", "AI/ML", "Web Development", 
  plus add two more relevant tracks for Indian CS/engineering students: 
  "DSA & Problem Solving" and "Backend Development" (Node.js/FastAPI/Django 
  style). Total: 5 domains.
- Update the Domain single-select in Sign Up to show all 5 options.

============================================================
2. EACH DOMAIN NEEDS A FULL, SEPARATE 60-DAY TASK LIST
============================================================
- Every domain must have its own independent array of 60 tasks (Day 1 through 
  Day 60) — not shared or reused across domains, and not just Day 12 filled in 
  with the rest as placeholders.
- Structure all tasks under ONE shared schema so the UI never needs 
  domain-specific rendering logic — only the data changes:
  {
    day: number,
    domain: string,
    title: string,
    timeEstimate: string,       // e.g. "~45 min"
    brief: string,               // 2-3 sentence task description
    requirements: string[],      // checklist items
    expectedOutput: string       // what "done" looks like
  }
- Store this as mock JSON, organized per domain, e.g.:
  {
    "python": [ { day: 1, ... }, { day: 2, ... }, ... day 60 ],
    "aiml": [ { day: 1, ... }, ... ],
    "web-development": [ { day: 1, ... }, ... ],
    "dsa": [ { day: 1, ... }, ... ],
    "backend-development": [ { day: 1, ... }, ... ]
  }

============================================================
3. TASK PROGRESSION PER DOMAIN
============================================================
Each domain's 60 days should feel like a real, escalating curriculum — early 
days simpler, later days more advanced. Rough shape per domain (write full, 
realistic tasks for all 60 days, not just examples):

- Python: starts with basics (variables, loops, functions, file I/O) → CLI 
  tools and small automation scripts → intermediate projects (Day 12: 
  "Build a CLI Expense Tracker") → OOP and testing → API consumption/small 
  web scraper or Flask mini-app by day 60.

- AI/ML: starts with NumPy/Pandas fundamentals and data cleaning → basic 
  visualization and stats → classical ML (regression, classification, Day 12: 
  "Build a Sentiment Analysis Classifier") → model evaluation and tuning → a 
  small end-to-end ML project (train + predict + simple UI or notebook demo) 
  by day 60.

- Web Development: starts with HTML/CSS/JS fundamentals and small static 
  pages → React basics and components → interactive UI (Day 12: "Build a 
  Kanban Task Board") → state management and API integration → a full small 
  app (auth-free, mock data) with routing by day 60.

- DSA & Problem Solving: starts with arrays/strings and basic complexity 
  analysis → sorting/searching and recursion → intermediate structures 
  (stacks, queues, linked lists, trees) around day 12 → graphs and dynamic 
  programming → a capstone set of harder mixed problems by day 60.

- Backend Development: starts with basic HTTP/REST concepts and a hello-world 
  server → routing and request handling → CRUD APIs (Day 12: could reuse the 
  Kanban-style API version or a similar CRUD task) → auth concepts (mocked, no 
  real implementation needed) and middleware → a small complete backend 
  service with multiple endpoints by day 60.

- If generating full realistic content for all 300 tasks (5 domains × 60 days) 
  is too large for one pass, prioritize: fully write out Days 1–15 for every 
  domain with real, specific tasks (title, brief, requirements, expected 
  output), and Days 16–60 can use structurally complete but shorter/lighter 
  task entries (still following the schema, still domain-relevant, just less 
  detailed) so nothing in the app breaks or shows placeholder/lorem text.

============================================================
4. WIRE UP DASHBOARD + DAY DETAIL TO USE THIS PER-DOMAIN DATA
============================================================
- On /dashboard, "Tonight's Mission" and the 60-Day Map/flowchart must pull 
  from the signed-in user's own domain's task array, using their current day 
  to find today's task.
- On /day/[id], the task shown must come from the signed-in user's domain 
  array at that day index — never hardcoded, never mixed with another 
  domain's tasks.
- If a user's domain has no data for a given day (shouldn't happen once all 
  60 are populated, but as a safeguard), show a graceful fallback state 
  instead of breaking — e.g. "Task details coming soon" rather than a blank 
  page or crash.

============================================================
GENERAL
============================================================
- Keep the existing visual language: dark background, purple/gradient accent, 
  current typography and spacing.
- Test at 390px mobile width.
- Do not change anything about the auth flow, sidebar, or landing page in this 
  task — this is scoped only to expanding and correctly wiring domain task 
  content.
