# Project detail page redesign

## Why

The project detail page still uses the old Arial, cream and orange style. The new Work page is dark, minimal and set in Inter Tight, and Oliver likes that type. Clicking a project should feel like going deeper into the same world, not landing on an older site.

## Goals

- The detail page uses the Work page's dark palette, Inter Tight type and large light headings.
- The page opens on the project's title, then the film.
- Below the film, the text stays in view while the frames scroll past.
- Every visit ends by pointing to the next project.

## Non-goals

- No new content per project. The page is still built from `projects.json`.
- No change to the Vimeo embeds or the lightbox's behaviour.

## Anti-goals

- Anything that looks like a template: boxed sections, orange accents, all-caps labels.
- Scroll effects that make the film or the text harder to watch or read.

## Approaches

Three layouts were mocked up with Pas Normal Studios:

- **A: big title first.** A huge title, a details row, the film full width, About and Approach side by side, then frames.
- **B: film first.** The film edge to edge at the top, with the title under it.
- **C: sticky side column.** The text is pinned on the left while the frames scroll on the right.

Oliver chose a hybrid: **A until the end of the film, then C.**

## The design

1. **Opening (from A)**
   - A small label: "Client", "Spec for" or "Event", from the existing label logic.
   - The project title, very large and light.
   - A details row with the label and the project's category.
   - The film runs full width with rounded corners. Projects with two or more films stack them. Projects without a film skip this part.
2. **After the film (from C)**
   - Two columns.
   - The left column is pinned while you scroll: the title again (smaller), About, Approach and an "All work" link.
   - The right column scrolls the frames: big frames, mostly two per row, with a full-width frame every few rows to break the rhythm.
   - Clicking a frame still opens the lightbox.
3. **Projects without frames** (National Bank Open, RWB Kansha)
   - No pinned column.
   - About and Approach sit side by side under the film, as in A.
4. **Ending**
   - A large "Next project →" link with that project's cover.
   - The next project follows the Work page order, and the last project loops back to the first.
   - Then the dark footer.
5. **Phones**
   - One column, and nothing is pinned.
6. **Header**
   - The navbar switches to its white theme over the dark page, which fixes the logo being invisible today.

## Builder's calls

- **Shared project list.** The Work page's project list, with its order, categories and covers, moves into a shared module. Both pages read from it, so the next-project link always matches the grid.
- **Category in the details row.** The details row shows only the fields that exist: the label and the category. There is no year or deliverable.
- **Spacing, sizes and the frame rhythm** follow the Work page's tokens.
