# CLAUDE.md - InstaPork

## Project Overview

InstaPork is a static, front-end-only educational website about pig anatomy and pork cuts. Users click on regions of an interactive pig diagram to learn about each cut (description, alternative names, preparation methods) and get recipe suggestions via the Yummly API.

## Tech Stack

- **HTML5** with image maps (`<map>` / `<area>`) for clickable pig regions
- **jQuery** (loaded via CDN: `code.jquery.com/jquery-latest.min.js`)
- **rwdImageMaps.js** (v1.6) - third-party jQuery plugin for responsive image maps
- **Yummly API** - recipe search via JSONP (`http://api.yummly.com/v1/api/recipes`)
- **Google Fonts** - Alegreya Sans SC typeface
- **No build tools, bundler, package manager, or framework**

## Project Structure

```
instapork/
├── index.html          # Single-page entry point (all HTML content)
├── README.md           # Original project description
├── CLAUDE.md           # This file
├── css/
│   ├── main.css        # Custom application styles
│   ├── normalize.css   # Cross-browser normalization (v2.1.3)
│   └── reset.css       # CSS reset (Meyer Web v2.0)
├── js/
│   ├── main.js         # Core application logic (event handlers, API calls)
│   └── rwdImageMaps.js # Third-party responsive image map plugin (do not edit)
└── img/                # All image assets (~35 files, ~7 MB)
    ├── charcoal_pig.jpg    # Main interactive pig diagram
    ├── *.png               # Individual cut diagrams (ham, loin, belly, etc.)
    ├── *.jpg               # Reference photos for cuts
    └── *.svg               # Social media icons
```

## Architecture

This is a single HTML page with no routing or build step.

**Page sections:**
1. Header with "InstaPork" title
2. Interactive pig image with HTML5 `<map>` areas (7 clickable regions)
3. Hidden content sections (`#aboutHam`, `#aboutLoin`, `#aboutButt`, `#aboutJowl`, `#aboutShoulder`, `#aboutBelly`, `#aboutRibs`) revealed on click
4. Footer with social media links

**Interaction flow:**
1. User clicks a pig region (`<area>` element)
2. jQuery click handler calls `aboutParts(sectionId)`
3. The matching section is shown, siblings hidden
4. `getSearchMatches()` calls Yummly API via JSONP
5. `displayRecipes()` renders recipe links into `.recipes` list
6. "Back" button calls `backToPig()` to scroll up and hide sections

## Key Files

### `js/main.js`
Core application logic. Contains:
- `pigQuery` object - maps section IDs to API search terms
- `aboutParts(pigPart)` - show a cut's section, trigger recipe fetch
- `backToPig()` / `hideParts()` - return to main diagram
- `getSearchMatches(pigPart)` - AJAX call to Yummly API
- `displayRecipes(data)` - render recipe results as `<li>` links
- `error(data, data2)` - error handler (logs to console)

### `js/rwdImageMaps.js`
Third-party plugin (MIT license, by Matt Stow). Recalculates `<area>` coordinates on window resize to keep image maps responsive. **Do not modify this file.**

### `css/main.css`
Custom styles. Key patterns:
- Mobile-first with breakpoint at `768px`
- Flexbox layout for navigation
- `display: none` / `.active` class for section visibility
- Color scheme: `#303030` (dark gray text), `#C0C0C0` (silver buttons), `#BBB` (borders)

### `index.html`
All content is hardcoded here: cut descriptions, sub-primal info tables, images, and the image map coordinates. This is the single source of truth for page content.

## Code Conventions

### JavaScript
- Global scope for all variables and functions (no modules)
- camelCase for variables and functions (`animateDelay`, `aboutParts`, `getSearchMatches`)
- jQuery selectors throughout (`$('#ham')`, `$('.button')`, etc.)
- Event binding via `$(...).click(fn)` pattern
- JSONP for cross-origin API requests

### CSS
- Mix of BEM-inspired classes (`.nav-link__wrapper`) and ID selectors (`#ham`, `#aboutHam`)
- Vendor prefixes included manually (`-webkit-transition`, `-moz-box-sizing`)
- `box-sizing: border-box` applied globally

### HTML
- HTML5 doctype
- `<area>` elements include `alt` attributes for accessibility
- Scripts loaded at end of `<body>`

## Development

### Running locally
Open `index.html` directly in a browser. No server or build step required. For the Yummly API calls to work, a local HTTP server may be needed:

```sh
python3 -m http.server 8000
# Then visit http://localhost:8000
```

### No build/test/lint commands
There is no `package.json`, no test framework, no linter, and no CI/CD pipeline. Changes are validated manually in the browser.

## Known Issues & Notes

- **Hardcoded API credentials**: Yummly API key is exposed in `js/main.js:43`. The API may no longer be active (Yummly was acquired and API deprecated).
- **HTTP resources**: Some external resources loaded over HTTP instead of HTTPS.
- **No error recovery**: API failures only log to console with no user-facing feedback.
- **Global variables**: `matches` and `match` in `displayRecipes()` are implicitly global (missing `var`).
- **rwdImageMaps.js** is a vendored third-party file and should not be modified.
