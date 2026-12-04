# Project Detail Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rebuild the project detail page in the Work page's dark Inter Tight style: a large title, then the film, then a pinned text column beside scrolling frames, ending on a next-project link.

**Architecture:** The Work page's project list (its order, categories and covers) moves into a shared module, `src/data/workProjects.js`, which both pages import. `ProjectDetail.jsx` keeps its data source (`projects.json`) and lightbox, and gets new markup. `ProjectDetail.css` is rewritten.

**Tech Stack:** React 18 (CRA, react-scripts 5), react-router, plain CSS, Jest through `react-scripts test`.

**Spec:** `docs/superpowers/specs/2026-12-03-project-detail-redesign-design.md`

## Global Constraints

- **Palette and type:** reuse the Work page tokens: background `#111`, ink `#F7F5F0`, font "Inter Tight" weights 300/400/500, easing `cubic-bezier(0.16, 1, 0.3, 1)`.
- **Style rules:** no orange, no all-caps labels, no boxed sections.
- **Header:** the page root carries `data-navbar-theme="light"`, so the navbar shows white over the dark page.
- **Footer:** use `<Footer dark />`.
- **Label rule:** unchanged: `project.metaLabel || (project.spec ? "Spec for" : "Client")`.
- **Phones (≤ 900px):** a single column with no sticky column.

## Review Focus

- **A project with no frames** (`national-bank-open`, `rwb-kansha`): no empty right column. About and Approach sit side by side under the film.
- **A project with no film** (`chamber-of-commerce`, `the-doors-ltd`, `brilliant-minded-women`, `lululemon-madness`): there is no empty film box, and the page goes from the title straight to the columns.
- **A project with two or more films** (`luka-dental-care`, `stairs-4u`, `national-bank-open`): the films stack at full width, and each keeps `videoAspectRatio` when one is set.
- **The last project in the Work order:** the next-project link loops to the first project.
- **A project in `projects.json` but not on the Work page** (`stairs-4u`): the next-project link still works and points to the first Work project.

---

### Task 1: Shared Work project list with next-project lookup

**Files:**
- Create: `src/data/workProjects.js`
- Modify: `src/pages/Work.jsx` (remove the cover imports, `CATEGORY_LABEL` and `allProjects`, and import them instead)
- Test: `src/data/workProjects.test.js`

**Interfaces:**
- Produces:
  - `export const allProjects`: the same array, in the same order, that was in `Work.jsx`. Each entry is `{ id, title, img, category, route }`.
  - `export const CATEGORY_LABEL`: moved unchanged.
  - `export function getNextProject(route: string) => project`: the entry after `route` in `allProjects`. The last entry wraps to the first. An unknown route returns `allProjects[0]`.

- [ ] **Step 1: Write the failing tests.** `getNextProject` returns `allProjects[1]` for `allProjects[0].route`, `allProjects[0]` for the last route, and `allProjects[0]` for `"/projects/stairs-4u"`. Also assert that `allProjects.every(p => p.route.startsWith("/projects/"))`.
- [ ] **Step 2: Run the tests and confirm they fail.** Run `npx react-scripts test --watchAll=false src/data/workProjects.test.js`. Expected: fail, with the module not found.
- [ ] **Step 3: Move the data.** Move the cover imports, `CATEGORY_LABEL` and `allProjects` from `Work.jsx` into `workProjects.js`. The `../img/` import paths stay the same, because both files sit one folder under `src`. Add `getNextProject`, then import the moved names in `Work.jsx`. The hero extras, the Best Work items and the hover videos stay in `Work.jsx`.
- [ ] **Step 4: Run the tests and confirm they pass.** Run the same command. Expected: 4 passed. Then confirm that `/work` still renders all 29 cards in the same order.
- [ ] **Step 5: Commit.** Message: "Move the Work project list into a shared module".

### Task 2: New detail page layout

**Files:**
- Modify: `src/pages/ProjectDetail.jsx`
- Rewrite: `src/css/ProjectDetail.css` (the lightbox rules keep their class names and behaviour; only colours and fonts change)

**Interfaces:**
- Consumes: `getNextProject` and `CATEGORY_LABEL` from Task 1. The category for the details row comes from `allProjects.find(p => p.route === "/projects/" + projectId)?.category`. When no entry matches, the row shows only the label.

**Structure, in order:**

1. **Opening (`.pd-head`):** a kicker line with the label, an `h1` title at `clamp(56px, 9vw, 140px)`, weight 300 and letter-spacing -0.045em, then a details row with the label and the category.
2. **Films (`.pd-films`):** each film gets a full-width rounded iframe. Skip the section when there are no films.
3. **Body (`.pd-body`):**
   - With frames, use the class `.pd-body--split` and a grid of `minmax(280px, 380px) 1fr`.
   - The left `aside` uses `position: sticky; top: 110px`. It holds a smaller title (`clamp(32px, 3.4vw, 52px)`, weight 300), About, Approach and an `<a href="/work">All work</a>` link.
   - The right column holds the frames: a 2-column grid where every 5th frame (`:nth-child(5n)`) spans both columns.
   - Without frames, About and Approach sit in two equal columns and there is no aside.
4. **Ending (`.pd-next`):** an `<a href={next.route}>` with the "Next project" kicker, `next.title` and " →" at `clamp(40px, 6vw, 88px)`, and `next.img` as the thumbnail.
5. **Footer:** `<Footer dark />`. The old orange back button is removed.

- [ ] **Step 1: Implement the markup and CSS** as listed above. Labels use sentence case at 12–13px and 45% ink.
- [ ] **Step 2: Check the build.** Fetch `src_pages_ProjectDetail_jsx.chunk.js` from the dev server. Expected: it contains no "Module build failed".
- [ ] **Step 3: Check the screenshots.** Run `node tools/capture.mjs` from the library folder on `/projects/pas-normal-studios`, `/projects/national-bank-open`, `/projects/chamber-of-commerce` and `/projects/luka-dental-care`. Expected:
  - each one matches the Review Focus cases
  - the logo is visible
  - the mobile capture is a single column
- [ ] **Step 4: Check the sticky column.** In a desktop capture of Pas Normal Studios scrolled to the middle of the frames, the aside is still in view.
- [ ] **Step 5: Commit.** Message: "Redesign the project detail page".
