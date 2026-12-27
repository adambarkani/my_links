# Personal Profile Card & Links Page (`my_links`)

A collection of personal link-in-bio / profile card iterations built with **HTML, CSS, and vanilla JavaScript**.

*Version française : Ce projet est une page web personnelle regroupant mes liens sociaux, mon CV et plusieurs versions de carte de profil.*

---

## Featured Version — `index3.html` (v3)

The latest iteration combines [index3.html](index3.html), [style3.css](style3.css), and [script3.js](script3.js):

- **Interactive 1:1 hover avatar** — Crossfades smoothly from `images/pfp.jpg` to the square looping animation `videos/pfp-boat.gif` (`420×420`, ~5.4 MB) on hover, keyboard focus, or tap on touch devices (no zoom jump).
- **Preloaded & accessible** — Preloads the hover GIF for instant playback, uses semantic HTML (`<main>`, `<h1>`, `<button>`), includes descriptive `alt` and `aria-label` attributes, adds `rel="noopener noreferrer"` to external links, and respects `prefers-reduced-motion`.
- **Social links with brand hover accents** — Quick access to Instagram, GitHub, LinkedIn, and YouTube with brand-colored hover/focus transitions.
- **Action buttons** — `Subscribe` opens the YouTube subscription prompt and `CV` opens `media/CV_Adam_Barkani.pdf` in a new tab.

---

## What Changed Across Versions

### v1 → v2 (Initial Page → Profile Card)
- Replaced the yellow full-width layout and 3 rectangular colored link boxes (`index.html` + `style.css`) with a centered monochrome card (`.profilecard`, `max-width: 370px`) using Google Fonts **Andika** and a CSS reset.
- Added circular avatar frame with `images/pfp.jpg` and hover-reveal GIF (`videos/gif4.gif`, `1280×720`, ~32 MB).
- Replaced plain-text links with circular Font Awesome icon buttons and added **LinkedIn**.
- Added `script.js` with click handlers for **Subscribe** and **CV** (`media/CV_Adam_Barkani.pdf`).

### v2 → v3 (Profile Card Polish & Performance)
| Area | Version 2 | Version 3 |
| --- | --- | --- |
| **Hover GIF** | `1280×720` (16:9), ~32 MB (zoomed in) | `videos/pfp-boat.gif` — `420×420` (1:1), ~5.4 MB (~83% smaller, fits the circular frame cleanly) |
| **Title & Copy** | `Document`, `Student & Developper` | `Adam Barkani — Profile Card`, `Student & Developer` |
| **Dependencies** | Bootstrap `5.3.9`, Boxicons `2.1.4` (unused), incomplete `jsdelivr.net` script, Font Awesome `7.3.1` | Removed Bootstrap, Boxicons, and broken script tag; kept only **Andika** + **Font Awesome `7.3.1`** |
| **Semantics & A11y** | `<div>` card, `<span>` name/job, empty `alt=""`, `<div>` buttons | `<main>`, `<h1>`/`<p>`, descriptive `alt`/`aria-label`, `tabindex="0"`, `rel="noopener noreferrer"`, `<button type="button">` |
| **Styling & Hovers** | Flat white card, plain gray icons/buttons | Card/button/icon lift and shadows, brand-colored social icon hover/focus states, dark primary **Subscribe** & light **CV** pill buttons |
| **Interactivity** | CSS `:hover` only (`script.js`) | `script3.js`: GIF preloading, restart on play, mouse hover, keyboard `focus`/`blur`, touch tap-to-toggle, and `prefers-reduced-motion` support |

---

## Project Versions

| Entry Point | Files | Description |
| :--- | :--- | :--- |
| **`index.html`** | `style.css` | First simple links page (YouTube, GitHub, Instagram). |
| **`index2.html`** | `style2.css`, `script.js` | Alternate editorial card layout with dark banner, outlined buttons, stacked links, and bio. |
| **`index3.html`** | `style3.css`, `script3.js` | **Main profile card (v3)** — clean layout, animated 1:1 boat GIF on hover/focus/tap, social icons, Subscribe & CV buttons. |

---

## Project Structure

```text
.
├── index3.html          # Main profile card (v3)
├── style3.css           # Styles, brand hovers & reduced-motion rules for v3
├── script3.js           # Button actions, GIF preload, focus & touch playback
├── index.html           # Initial links page (+ style.css)
├── index2.html          # Editorial card layout (+ style2.css, script.js)
├── images/
│   └── pfp.jpg          # Profile photo (~2.7 MB)
├── videos/
│   └── pfp-boat.gif     # 1:1 animated hover GIF (~5.4 MB)
├── media/
│   └── CV_Adam_Barkani.pdf  # Resume PDF (~44 KB)
└── README.md
```

---

## Getting Started

No build step or package manager required.

1. Clone the repository:
   ```bash
   git clone https://github.com/adambarkani/my_links.git
   cd my_links
   ```
2. Open `index3.html` directly in your browser — or serve the folder locally:
   ```bash
   python3 -m http.server 8000
   ```
   Then visit [http://localhost:8000/index3.html](http://localhost:8000/index3.html).

---

## Built With

- **HTML5** & **CSS3** (Flexbox, transitions, `prefers-reduced-motion`)
- **Vanilla JavaScript** (DOM events, GIF preloading, pointer/focus handling)
- **Google Fonts** (`Andika` on `index3`; `Cormorant Garamond` & `Montserrat` on `index2`)
- **Font Awesome** for social icons

---

## Author

**Adam Barkani** — Student & Developer

- GitHub: [@adambarkani](https://github.com/adambarkani)
- LinkedIn: [adam-barkani](https://www.linkedin.com/in/adam-barkani/)
- YouTube: [@adambrkk](https://www.youtube.com/@adambrkk)
- Instagram: [@adambrkk](https://www.instagram.com/adambrkk)
