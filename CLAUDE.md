# CLAUDE.md - InstaPork Codebase Guide

## Project Overview

**InstaPork** is an interactive, educational web application dedicated to teaching users about different cuts of pork. The site features an interactive pig diagram where users can click on different parts of the pig to learn about primal cuts, subprimal cuts, culinary uses, and discover recipe ideas.

### Key Features
- Interactive image map of a pig diagram with clickable regions
- Detailed information about each primal cut (Ham, Loin, Butt, Shoulder, Belly, Ribs, Jowl/Offal)
- Recipe integration via Yummly API
- Responsive design that works on mobile and desktop
- Smooth scroll animations between sections
- Social media links (Twitter, Instagram, Tumblr)

## Technology Stack

- **HTML5** with semantic markup and image maps
- **CSS3** with flexbox and media queries for responsive design
- **JavaScript/jQuery** for DOM manipulation and AJAX
- **Yummly API** for recipe data
- **rwdImageMaps jQuery plugin** for responsive image map coordinates

## Project Structure

```
instapork/
├── index.html              # Main HTML file (single-page application)
├── README.md               # Project description
├── CLAUDE.md              # This file - AI assistant guide
├── css/
│   ├── normalize.css      # CSS reset/normalization
│   ├── reset.css          # Additional CSS reset
│   └── main.css           # Primary styles and responsive design
├── js/
│   ├── main.js            # Core application logic and API calls
│   └── rwdImageMaps.js    # jQuery plugin for responsive image maps
└── img/                   # Images for pig parts and UI elements
    ├── charcoal_pig.jpg   # Main interactive pig image
    ├── pig_outline.png
    ├── [various cut images]
    ├── twitter.svg
    └── instagram.svg
```

## Code Architecture

### HTML Structure (index.html)

The application is a single-page design with the following key sections:

1. **Header**: Title and decorative border
2. **Pig Container**: Interactive pig image with HTML image map
   - Uses `<map>` and `<area>` elements for clickable regions
   - Each area has an ID matching the pig part (ham, loin, butt, etc.)
3. **Detail Sections** (`#aboutPig`): Hidden by default, contains:
   - `#aboutHam`, `#aboutLoin`, `#aboutButt`, `#aboutJowl`, `#aboutShoulder`, `#aboutBelly`, `#aboutRibs`
   - Each section includes images, tables of culinary information, recipe lists, and back button
4. **Footer**: Decorative border
5. **Navigation**: Social media links

### JavaScript Architecture (js/main.js)

**Key Variables:**
- `animateDelay`: Controls scroll animation speed (1000ms)
- `pigQuery`: Maps section IDs to Yummly API search terms

**Core Functions:**

1. **Event Handlers**
   - Click handlers for each pig part (`#ham`, `#loin`, etc.)
   - Back button handler (`.button`)

2. **`aboutParts(pigPart)`**
   - Shows selected pig part detail section
   - Hides other sections
   - Triggers recipe API call
   - Animates scroll to footer

3. **`backToPig()`**
   - Scrolls back to pig diagram
   - Hides all detail sections after animation completes

4. **`getSearchMatches(pigPart)`**
   - Makes AJAX call to Yummly API
   - Uses JSONP for cross-origin requests
   - Searches for recipes based on `pigQuery` mapping

5. **`displayRecipes(data)`**
   - Parses Yummly API response
   - Generates recipe links
   - Updates `.recipes` list in active section

### CSS Organization (css/main.css)

**Layout Patterns:**
- Uses `box-sizing: border-box` for consistent sizing
- Flexbox for navigation alignment
- Responsive design with `@media` query at 768px breakpoint

**Key Classes:**
- `.header-title`: Main heading styles
- `.button`: Back button styling
- `.parts`: Clickable image map areas (absolute positioning)
- `.info_img`: Fixed size for cut images (150x150px)
- `#aboutHam`, etc.: Detail section containers (hidden by default)

**Responsive Approach:**
- Base styles for mobile
- 768px breakpoint increases font sizes
- rwdImageMaps.js handles image map coordinate scaling

## Development Workflows

### Git Branching Strategy

**Branch Naming Convention:**
- Feature branches follow pattern: `claude/[description]-[session-id]`
- Example: `claude/claude-md-mimcjtqj5v7s9n42-019ZGf6KJDUKBvSpWjJszkLa`
- Always push with `-u` flag: `git push -u origin <branch-name>`

**Recent Work Pattern:**
- Main development merged via pull requests
- Recent PR: #1 for responsive page improvements
- Commits follow conventional pattern with clear descriptions

### Making Changes

**To Add a New Pig Part:**

1. **Update HTML (index.html):**
   - Add `<area>` element in `<map name="pig-parts">`
   - Create new detail section (e.g., `#aboutNewPart`)
   - Include images, table, recipe list, and back button

2. **Update JavaScript (js/main.js):**
   - Add entry to `pigQuery` object
   - Add click handler for new part
   - No changes needed to other functions (they're generic)

3. **Update CSS (css/main.css):**
   - Add positioning for new part ID
   - Add new detail section to display:none list

**To Modify Culinary Information:**
- Edit the `<table>` elements within each `#about[Part]` section
- Update SubPrimal names and Common Culinary Uses in table cells

**To Change Recipes:**
- Modify `pigQuery` object in main.js to change search terms
- API automatically updates recipe lists

**To Adjust Styling:**
- Mobile-first: Edit base styles in main.css
- Desktop/tablet: Edit styles within `@media screen and (min-width: 768px)`
- Colors use `#303030` for dark gray consistently

## API Integration

### Yummly API

**Configuration:**
- Endpoint: `http://api.yummly.com/v1/api/recipes`
- App ID: `87296141`
- App Key: `6ce4d092bd66b4777eec2f0c4a30fcc1`
- Data format: JSONP (for cross-origin requests)

**Important Note:** API credentials are currently exposed in client-side code. Consider environment variables or backend proxy for production.

**Response Handling:**
- Success: `displayRecipes(data)` function processes matches
- Error: Logs to console via `error()` function
- Each recipe links to Yummly.com in new window

## Code Conventions

### JavaScript
- jQuery-based DOM manipulation
- Event handlers attached directly to elements
- AJAX uses jQuery `$.ajax()` method
- Functions use `function name()` declaration style
- Consistent use of semicolons

### HTML
- HTML5 doctype
- Image maps use `usemap` attribute
- External resources loaded from CDN (jQuery)
- Target="_blank" for external links

### CSS
- Mobile-first responsive design
- BEM-like naming for navigation (`.nav-link__wrapper`)
- ID selectors for unique elements
- Class selectors for reusable components
- Consistent spacing (multiples of 5px)

## Dependencies

### External Libraries
- **jQuery** (latest version from code.jquery.com CDN)
- **rwdImageMaps** v1.6 (included locally)
- **Google Fonts**: Alegreya Sans SC

### Browser Compatibility
- Requires JavaScript enabled
- Image map support (all modern browsers)
- jQuery compatible browsers
- Flexbox support for navigation

## Known Considerations

### Security & Performance
1. **HTTP Resources**: Some resources load over HTTP instead of HTTPS
   - jQuery CDN: `http://code.jquery.com/jquery-latest.min.js`
   - Google Fonts: `http://fonts.googleapis.com/...`
   - Yummly API: `http://api.yummly.com/...`
   - **Recommendation**: Update to HTTPS for production

2. **API Keys**: Yummly credentials exposed in client-side code
   - **Recommendation**: Consider backend proxy or serverless function

3. **jQuery Version**: Uses "latest" which can cause breaking changes
   - **Recommendation**: Pin to specific version

### Responsive Design
- Image map coordinates recalculated on window resize via rwdImageMaps plugin
- Mobile viewports handled with viewport meta tag
- Scroll behavior adjusted for mobile (initial scroll to top)

### UX Patterns
- Click interactions on desktop
- Click still works on mobile (hover states not relied upon)
- Smooth scroll animations (1000ms) between sections
- Recipe links open in new tabs

## Testing Guidelines

### Manual Testing Checklist
- [ ] Click each pig part (ham, loin, butt, shoulder, belly, ribs, jowl)
- [ ] Verify detail section shows with correct information
- [ ] Confirm recipes load from Yummly API
- [ ] Test "Back to the whole pig!" button
- [ ] Verify smooth scroll animations
- [ ] Test on mobile viewport (resize browser)
- [ ] Check image map coordinates adjust on resize
- [ ] Verify all recipe links open in new windows
- [ ] Test social media links
- [ ] Check on different browsers (Chrome, Firefox, Safari)

### Common Issues
- **Recipes not loading**: Check browser console for CORS/API errors
- **Image map not clickable**: Verify rwdImageMaps.js loaded and initialized
- **Sections not showing**: Check jQuery loaded before main.js
- **Scroll not working**: Verify footer element exists

## File Modification Guidelines

### When to Edit Each File

**index.html** - Edit when:
- Adding new pig parts or detail sections
- Changing content, descriptions, or culinary information
- Updating social media links
- Modifying page structure

**css/main.css** - Edit when:
- Changing colors, fonts, or spacing
- Adjusting responsive breakpoints
- Modifying layout or positioning
- Adding new visual components

**js/main.js** - Edit when:
- Adding new pig part interactions
- Changing API integration
- Modifying scroll/animation behavior
- Adding new features or functionality

**js/rwdImageMaps.js** - Generally **DO NOT EDIT**:
- This is a third-party plugin
- If updates needed, get new version from source
- Repository: https://github.com/stowball/jQuery-rwdImageMaps

## Future Enhancement Ideas

Based on README.md, planned features include:
- Interactive drag-and-drop pig part assembly game
- Additional API integrations for restaurant suggestions
- More detailed preparation/cooking instructions
- Video content for butchering techniques
- Shopping/pricing information

## Quick Reference

### Common jQuery Selectors Used
- `$('#pig')` - Main pig image
- `$('.parts')` - All clickable pig areas
- `$('#aboutHam')` etc. - Detail sections
- `$('.button')` - Back buttons
- `$('.recipes')` - Recipe list containers

### Common CSS Classes
- `.header-title` - Main heading
- `.nav` - Navigation container
- `.info_img` - Cut detail images
- `.subPrimal` - Table column for subprimal cuts
- `.button` - Back to pig button

### Git Commands for This Project
```bash
# Create new feature branch
git checkout -b claude/[description]-[session-id]

# Push to remote
git push -u origin claude/[description]-[session-id]

# Check status
git status

# View recent commits
git log --oneline -10
```

---

*This guide is maintained for AI assistants working on the InstaPork codebase. Last updated: 2025-11-30*
