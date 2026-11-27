# Boyue Du — Personal Website

**Live site:** [myboyue.com](https://myboyue.com)

A static personal portfolio and academic website hosted on **GitHub Pages** (`boyuedu.github.io`).

## Purpose

This site showcases my education, research interests, professional experience, academic projects, and creative work (photography, art, cooking, and music).

## Main Sections

| Section | Description |
|---------|-------------|
| [About](portfolio.html#about) | Background and story |
| [Education](portfolio.html#education) | Degrees, research fields, awards, coursework |
| [Experience](portfolio.html#experience) | Business, academic, and conference experience |
| [Projects](portfolio.html#projects) | Academic and engineering projects |
| [Gallery](portfolio.html#gallery) | Photography, art, cooking, and music |
| [Contact links](portfolio.html#contact) | Social links and WeChat QR code above About Me |

## Tech Stack

- HTML5, CSS3, JavaScript (vanilla)
- [GitHub Pages](https://pages.github.com/) (static hosting, custom domain via `CNAME`)
- Third-party services: Google Fonts, Leaflet (travel map), Google Drive embeds (gallery videos)

## Project Structure

```
/
├── index.html                 # Circuit-board home page
├── portfolio.html             # Portfolio sections and contact links
├── about.html, education.html, experience.html,
│   projects.html, gallery.html, contact.html   # Legacy URL redirects
├── pages/
│   ├── education/             # Course listings
│   ├── gallery/               # Galleries and interactive map
│   └── travel/                # State photo galleries
├── assets/
│   ├── css/
│   │   ├── home.css
│   │   ├── portfolio/         # Sections, contact dialog, theme, motion
│   │   └── coursework.css, gallery-exhibits.css, gallery.css, map.css
│   ├── js/
│   │   ├── home.js            # PCB hit areas and highlighting
│   │   ├── portfolio/         # Navigation, section reveals, growth rings, WeChat
│   │   └── gallery/           # Media viewer and Leaflet map
│   ├── img/                   # Photos, backgrounds, icons and project graphics
│   ├── data/                  # U.S. Census Bureau state boundaries
│   └── docs/                  # Public downloads
├── _pending_review/           # Source files awaiting review
└── CNAME                      # GitHub Pages custom domain
```

## Local Development

Open `index.html` or `portfolio.html` in a browser for a quick preview. To preview the site over HTTP, serve the repository from its root with `python -m http.server 8000` and visit `http://localhost:8000/`. On Windows, use `py -m http.server 8000` if Python is installed through the launcher. No build step or package installation is required.

| To change | Edit |
|-----------|------|
| Homepage content or PCB destinations | `index.html`. Update the image-map area and its mobile text link together when a destination changes. |
| Homepage presentation | `assets/css/home.css` |
| Portfolio copy, projects, or links | `portfolio.html` |
| Portfolio card and page layout | `assets/css/portfolio/sections.css` for base section styles, `theme.css` for the current visual design |
| Portfolio animations | `assets/css/portfolio/motion.css` for CSS effects, `assets/js/portfolio/growth-transition.js` for the canvas effect |
| Shared redwood background | `assets/img/backgrounds/redwood-afternoon.jpg`. The URLs in `assets/css/home.css` and `assets/css/portfolio/theme.css` are relative to their respective stylesheets. |
| Gallery photos, music, or state galleries | The corresponding HTML file under `pages/`, with assets under `assets/img/` |
| Gallery entrances on the portfolio | `portfolio.html#gallery` and `assets/css/portfolio/gallery.css` |
| Gallery exhibit design and media viewer | `assets/css/gallery-exhibits.css` and `assets/js/gallery/viewer.js`. State photo pages use `assets/css/gallery.css`. |

Keep the public HTML filenames and portfolio section IDs stable so bookmarks, PCB shortcuts, and legacy redirects continue to work. Each page loads its own styles and deferred scripts. The map loads Leaflet and the locally bundled Census boundaries before its map script.

## License

Personal portfolio content © Boyue Du. All rights reserved unless otherwise noted.
