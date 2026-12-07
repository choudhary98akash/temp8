# Neer — a lake is a neighbour, not a backdrop

> A citizen-led lake restoration collective in Hyderabad — science, volunteers and weekly field work to bring one 22-acre urban lake back to life, in public.

**Status:** project spine / README-first. The site is not built yet; this document is the brief.
**Repo:** `temp8` · **Demo org:** Neer Collective (fictional) · **Pages:** 7

---

## 1. Concept

Environmental sites usually show a before/after and ask for money. Neer shows the **middle**: dissolved oxygen readings, failed plantings, volunteer sign-up sheets, budget lines, and the awkward question of who owns the lake.

It is a **public field journal with a dashboard inside**. Editorial and photographic where it should move you; cold, labelled and honest where it should be trusted. The tension between those two registers is the design idea.

**One-line pitch:** A lake is a neighbour, not a backdrop.

## 2. Name & meaning

**Neer** (नीर) — water. Short, calm, a little poetic; works as a wordmark and a verb in copy ("neer the lake" is not used — keep it a noun).

- Wordmark: `NEER` in a tight serif with a waterline rule cutting through the baseline.
- Secondary line: *Ralla Cheruvu, west Hyderabad · since 2021*

## 3. Place & community

- **Place:** Ralla Cheruvu, a 22-acre urban lake in west Hyderabad (fictional name, representative setting).
- **Scale:** 1,400 volunteers, 68 workdays logged, 6 partner organisations, 3 restoration phases.
- **Community:** residents of four adjoining colonies, schools, anglers, birders, walkers, local shopkeepers, a university ecology lab.
- **Founded:** 2021, after a fish kill and a sewage inflow that nobody would take responsibility for.
- **Funding:** small grants, CSR, member contributions; published annually.

## 4. Who it serves

People who live around the lake and want it usable again — plus students, researchers and donors who need to see evidence, not slogans.

## 5. Positioning & principles

1. **Publish the bad weeks.** Failed plantings and flat readings stay on the site.
2. **Numbers with caveats.** Every chart says how it was measured and what it can't tell you.
3. **Show up, then talk.** The volunteer calendar is the most prominent CTA on the site.
4. **One lake, done properly.** Depth over scale; no "100 lakes" claims.

## 6. The seven pages

| # | Page | File | Job |
|---|---|---|---|
| 1 | Home | `index.html` | The lake's current state and how to help this week |
| 2 | The Lake | `lake.html` | History, ecology, species, threats, timeline |
| 3 | Restoration Plan | `plan.html` | Four phases, what's done, what's next, what it costs |
| 4 | Live Data | `data.html` | Water quality, birds, charts, method and caveats |
| 5 | Volunteer | `volunteer.html` | Workdays, roles, safety, signup |
| 6 | Field Notes | `notes.html` | Updates, including what didn't work |
| 7 | Contact | `contact.html` | Location, partners, press, CSR |

### 6.1 Home — `index.html`

**Purpose:** the state of the lake in ten seconds, and one thing to do about it.

- **Hero:** headline, subline, wide photo of the lake at sunrise, two CTAs (*Join a workday* / *See the data*).
- **Lake health meter:** a large animated gauge — "Fair · 62/100" — with three sub-readings (oxygen, clarity, birds).
- **Current phase band:** "Phase 3: inflow treatment — 40% complete" with a thin progress rule.
- **Next workday:** date, time, meeting point, what to bring, spots left.
- **Three programs:** Wetland planting · Citizen science · Cleanup & outreach — one line each.
- **Numbers:** 22 acres · 1,400 volunteers · 68 workdays · DO up 2.1 mg/L.
- **Honest note strip:** "We publish bad weeks too. See the last field note."
- **Closing CTA:** Join the next workday.

**Primary CTA:** Join a workday. **Secondary:** Read the data.

### 6.2 The Lake — `lake.html`

**Purpose:** make someone care about a specific 22 acres.

- **Intro:** what Ralla Cheruvu is, who uses it, why it matters.
- **Timeline:** 2021 fish kill → 2022 first cleanup → 2023 wetland pilot → 2024 sewage diversion → 2025 data program → 2026 phase 3.
- **Ecology:** species cards — 4 birds, 2 fish, 3 plants — with simple illustrations/photos.
- **Threats:** encroachment, sewage inflow, solid waste, invasive species — 4 short blocks.
- **Map diagram:** stylised lake map with inlets, bund, wetland, bird points.
- **CTA:** See the plan.

### 6.3 Restoration Plan — `plan.html`

**Purpose:** show a credible, sequenced plan with money attached.

- **Four phases:** 01 Desilt & bund · 02 Wetland buffer · 03 Inflow treatment · 04 Stewardship.
- **Each phase:** status chip (done / in progress / next), 2-line description, cost range, what success looks like.
- **What didn't work:** a short, honest block (e.g. a floating wetland that drifted away in monsoon).
- **Budget:** simple bar breakdown — equipment, plants, lab tests, outreach, contingency.
- **CTA:** Fund a phase / volunteer.

### 6.4 Live Data — `data.html`

**Purpose:** the trust engine.

- **Dashboard header:** last updated date, "measured by volunteers, verified by [lab]".
- **Metric cards:** Dissolved oxygen 5.8 mg/L · pH 7.4 · Turbidity 18 NTU · Bird count 46 — with trend arrows.
- **Charts:** DO over 12 months (line), bird count by month (bars), turbidity (line) — hand-built with SVG/CSS.
- **Method:** how samples are taken, how often, equipment used, who verifies.
- **Caveats:** 3 bullets — single-point sampling, monsoon gaps, no continuous sensor.
- **Download:** "Raw readings (demo CSV)".
- **CTA:** Become a citizen scientist.

### 6.5 Volunteer — `volunteer.html`

**Purpose:** remove every reason not to show up.

- **Workday calendar:** next 3 dates, each with task, meeting point, duration, spots.
- **Roles:** Citizen scientist · Wetland planting · Cleanup crew · Outreach & photos · Data entry.
- **What to bring:** shoes, water, cap, gloves provided, no experience needed.
- **Safety:** heat rules, first aid, children with guardians, lake-edge protocol.
- **Signup form (demo):** name, phone, date, role, group size.
- **CTA:** Reserve a spot.

### 6.6 Field Notes — `notes.html`

**Purpose:** the human, dated, imperfect record.

- **Latest 6 notes:** date, author, tag (Planting · Data · Setback · Wildlife · Cleanup), 2-line summary.
- **Featured note:** the setback, written plainly, with a photo.
- **Filters:** All / Progress / Setbacks / Wildlife / Data.
- **Archive teaser:** "68 workdays, 41 notes."
- **CTA:** Get the monthly note by email (demo).

### 6.7 Contact — `contact.html`

**Purpose:** route people to the right door.

- **Where we meet:** lake entrance, landmark, map placeholder, parking/transit note.
- **Partners:** 6 logos/names (school, lab, RWAs, cleanup group, funder, media).
- **Press:** short boilerplate + contact.
- **CSR & grants:** what funding buys, reporting cadence, demo form.
- **Form (demo):** name, email, topic, message.

## 7. Content spine (copy deck)

**Hero**
- H1: *A lake is a neighbour, not a backdrop.*
- Sub: *We are 1,400 Hyderabad residents measuring, planting, cleaning and arguing for one 22-acre lake — in public.*
- CTAs: *Join a workday* · *See the data*

**Stats:** 22 acres · 1,400 volunteers · 68 workdays · DO up 2.1 mg/L (2024→2026)

**Pillars:** Measure it · Clean it · Plant it · Stay with it

**Testimonials / voices**
- "I came for a cleanup. I stayed because the data was honest." — a volunteer
- "My students now test water instead of memorising tests." — a school teacher
- "The lake was where we dumped things. Now my son asks about the birds." — a resident

**FAQ themes:** can I just show up? is the water safe? who funds this? biggest failure? do you work with GHMC?

## 8. Design direction

**Feeling:** field notebook meets public lab. Calm, cool, factual, with one warm human image per screen.

| Token | Hex | Use |
|---|---|---|
| Deep teal | `#0E3B43` | Header, dark sections |
| Lake blue | `#2E7D8A` | Links, charts, accents |
| Reed lime | `#B7C95A` | Positive data, highlights |
| Sand | `#EFE7D6` | Background |
| Ink | `#12211F` | Body text |
| Alert clay | `#C0603F` | Setbacks, warnings |

- **Type:** Newsreader (editorial headlines) + IBM Plex Sans (data, UI, labels). Tabular numerals for all metrics.
- **Layout:** editorial top, dashboard bands below; ruled grids, measurement ticks, captions in small caps.
- **Motifs:** waterline rules, contour lines, sample labels, date stamps, "measured on" annotations.
- **Imagery:** lake at dawn, volunteers in water, sampling bottles, birds, gloves and mesh, drying wetland plants. Documentary grade, not glossy tourism.

## 9. Motion signature

1. **Health meter fill** — gauge sweeps to 62/100 once on scroll, with number count-up.
2. **Contour draw** — SVG contour lines draw as the map section enters.
3. **Chart growth** — bars/lines animate from baseline (400ms), then rest.
4. **Field-note peel** — cards lift and reveal date stamp on hover.

Reduced-motion mode shows final states instantly. No looping animation except the subtle waterline shimmer (optional, off by default).

## 10. Image shot list

- Wide lake at sunrise, mist, city edge.
- Volunteers in the shallows, planting, muddy hands.
- Water sample bottle held against the light.
- Birds: heron, kingfisher, egret, cormorant.
- Cleanup: gloves, mesh bags, stacked waste.
- Wetland buffer close-up, reeds and insects.
- Aerial-ish lake outline / map illustration.

## 11. Build notes

- Static HTML/CSS/JS, shared `styles.css` + `main.js`; charts hand-built with inline SVG (no library).
- Accessibility: charts have text summaries and data tables; colour never sole carrier; 4.5:1 contrast; reduced motion.
- SEO: `Organization`, `Dataset`-style JSON-LD (demo), descriptive titles, OG image of the lake.
- Performance: SVG inlined, images lazy-loaded, font subsets, < 200KB CSS+JS.

## 12. Demo notice

This is a **design demo**. Neer Collective and Ralla Cheruvu are fictional; all readings, dates and outcomes are illustrative. Forms do not submit; no data is collected; no donations are processed.

## 13. Build order

1. Tokens, type, data components (metric, chart, gauge)
2. Home (hero, meter, phase, workday)
3. Live Data dashboard
4. The Lake + map/timeline
5. Restoration Plan
6. Volunteer + Field Notes
7. Contact, motion, responsive, a11y, meta
