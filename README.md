# Personal Links Page (`solo_Dev`)

> Ce project est une page qui consiste des liens personelles.

A personal links / profile card page evolved across two versions:
- **Version 1 (v1):** [`index.html`](index.html) + [`style.css`](style.css)
- **Version 2 (v2):** [`index3.html`](index3.html) + [`style3.css`](style3.css) + [`script.js`](script.js) + assets in `images/`, `videos/`, and `media/`

---

## Summary of Changes (v1 → v2)

| Area | Version 1 (`index.html` / `style.css`) | Version 2 (`index3.html` / `style3.css` / `script.js`) |
| --- | --- | --- |
| **Layout** | Full-width header + horizontal row of 3 rectangular link boxes (`gap: 100px`) | Centered single profile card (`max-width: 370px`, `border-radius: 10px`, box shadow) on a `100vh` flexbox canvas |
| **Color Palette** | Bright yellow background (`rgb(255, 255, 197)`), cyan `h1` (`#88e7ff`), red/gray/purple boxes with hard black shadows | Minimalist neutral palette: `#f4f4f4` background, `#fff` card, `#d3d3d3` rings/buttons |
| **Typography** | `"Courier New", Courier, monospace` on link container; no CSS reset | Google Fonts **Andika** (`400`/`700`, normal & italic) + global reset (`margin: 0; padding: 0; box-sizing: border-box`) |
| **Identity Header** | `<h1 align=" center">ADAM</h1>` | Full name (`Adam Barkani`) + role subtitle (`Student & Developper`) |
| **Visual Media** | None | Circular avatar container (`150px × 150px`) with `images/pfp.jpg` and hover-reveal `videos/gif4.gif` cross-fade (`opacity` transition `0.3s ease`) |
| **Social Links** | 3 text boxes: YouTube, GitHub, Instagram | 4 circular icon buttons (Font Awesome): Instagram, GitHub, **LinkedIn (new)**, YouTube |
| **Action Buttons** | None | 2 pill-shaped buttons (`90px` wide, `border-radius: 15px`): **Subscribe** (`#sub`) and **CV** (`#cv`) |
| **JavaScript** | None (static HTML/CSS) | Added `script.js` (`defer`) with click listeners opening YouTube subscription prompt and `media/CV_Adam_Barkani.pdf` in a new tab |
| **Frameworks / CDNs** | Bootstrap `6.0.0-alpha.2` CSS (added locally, uncommitted) | Bootstrap `5.3.9` CSS, Font Awesome `7.3.1` CSS, Boxicons `2.1.4` CSS, Google Fonts (`Andika`) |

---

## Detailed Breakdown of What Was Added & Changed

### 1. New Files & Assets
- **`index3.html`** — New HTML structure for the profile card layout, external font/icon/framework imports, media elements, icon links, and action buttons.
- **`style3.css`** — Complete redesign stylesheet using flexbox centering, card styling, circular avatar stacking, hover opacity transitions, circular icon links, and pill buttons.
- **`script.js`** — Added vanilla JavaScript interactivity (loaded with `defer`):
  - `#sub` click handler → opens `https://www.youtube.com/@adambrkk?sub_confirmation=1` in a new tab.
  - `#cv` click handler → opens `media/CV_Adam_Barkani.pdf` in a new tab.
- **`images/pfp.jpg`** (~2.7 MB) — Profile picture displayed inside the circular avatar frame.
- **`videos/gif4.gif`** (~32 MB) — Animated GIF layered over `pfp.jpg` and revealed on hover *(still in development — GIF currently appears zoomed in)*.
- **`media/CV_Adam_Barkani.pdf`** (~44 KB) — Local PDF resume opened by the **CV** button.

### 2. Visual & Structural Redesign (`style3.css` + `index3.html`)
- **Card container (`.profilecard`):** Replaces the full-width horizontal flex row with a vertical `370px` max-width white card, rounded corners, padding, and a soft shadow (`0 5px 10px rgba(0, 0, 0, 0.1)`).
- **Hover avatar effect (`.image`):** Positions `.profile-img` and `.profile-gif` absolutely inside a `150px × 150px` circular frame with a `3px` `#d3d3d3` ring and `object-fit: cover`. On `.image:hover`, `.profile-img` fades to `opacity: 0` while `.profile-gif` fades to `opacity: 1` over `0.3s ease`.
- **Profile text (`.text-data`):** Replaces the single `ADAM` heading with styled `.name` (`22px`, weight `500`) and `.job` (`15px`, weight `400`) spans.

### 3. Social Links & Icon Migration
- **Added LinkedIn:** `https://www.linkedin.com/in/adam-barkani/` (`fa-brands fa-linkedin`).
- **Text → Icons:** Replaced uppercase text boxes (`YOUTUBE`, `GITHUB`, `INSTAGRAM`) with `34px × 34px` circular Font Awesome icon links inside `.media-buttons`.
- **Link order changed:** `YouTube, GitHub, Instagram` → `Instagram, GitHub, LinkedIn, YouTube`.
- **Minor URL updates:** Instagram gained `www.` (`https://www.instagram.com/adambrkk`); GitHub dropped the trailing slash (`https://github.com/adambarkani`).
- **Legacy markup:** Previous text-button stubs (`#yt`, `#github`, `#instagram`) remain commented out at the bottom of `index3.html`.

### 4. Bootstrap Integration & Interactive Buttons
- Uses Bootstrap utility classes (`container`, `d-flex`, `justify-content-center`, `align-items-center`, `gap-2`, `btn`) to align the **Subscribe** and **CV** buttons inside `.buttons`, combined with custom CSS styling in `style3.css`.

### 5. Minor Uncommitted Edits in v1 (`index.html` & `style.css`)
Compared to the latest git commit (`ce57ac0 — unify boxes in one`), the v1 files also have small local edits:
- **`index.html`:** Removed empty `<link rel="icon">`, added Bootstrap `6.0.0-alpha.2` CSS CDN link, added `class="idk"` to `<header>`, and removed `class="boxes"` from the link wrapper `<div>`.
- **`style.css`:** Changed `.boxes` selector to `div`, changed `h1` background from `rgb(163, 183, 197)` to `#88e7ff`, added `h1:hover { transform: scale(1.02); }`, and added a `@media screen and (max-width: 600pxs)` rule.

---

## Known Issues / Notes from Code Analysis

- **In v2 (`index3.html` / `style3.css` / `videos/`):**
  - `<title>` reverted to `Document` (was `De adam` in v1).
  - Typo in job subtitle: `Student & Developper` (`Developer`).
  - Both `<img>` tags have empty `alt=""` attributes.
  - `#sub` and `#cv` are clickable `<div>` elements instead of semantic `<button>` or `<a>` tags (hurts keyboard navigation and accessibility).
  - Incomplete script tag at the bottom of `index3.html`: `<script src="https://jsdelivr.net"></script>`.
  - Boxicons `2.1.4` stylesheet is imported but not used anywhere in the markup.
  - CDN versions `bootstrap@5.3.9` and `font-awesome/7.3.1` should be verified to make sure they resolve as expected.
  - Redundant sizing rules on `.image .profile-img` (immediately overridden by `.image .profile-img, .image .profile-gif`).
  - Large media assets: `videos/gif4.gif` is ~32 MB and `images/pfp.jpg` is ~2.7 MB, which will slow down page loads; the GIF is also still zoomed in / in development.
- **In v1 (`index.html` / `style.css`):**
  - Invalid CSS units: `height: 10x;` (missing `p`) and `max-width: 600pxs` (extra `s`), so those rules are ignored by browsers.
  - Deprecated HTML attribute `align=" center"` on `<h1>` (with a leading space).
