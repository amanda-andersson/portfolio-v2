# Amanda — Frontend Developer

## Source and scope

Amanda Andersson’s portfolio has two routes, `/` and `/work`. The optional Canva export `canva-original.html` stays local and is ignored by Git. The React components and project data define the current content. The website runs independently of the Canva bootstrap, telemetry, editing, data and resizing SDKs.

Use the existing Vite, React, TypeScript and SCSS setup. Preserve the export's section order, copy, typography, spacing, responsive rules, SVG geometry and motion. Keep visible copy in English.

Both routes use a yellow A on Cobalt Club blue from `public/favicon.svg`. The homepage title is “Amanda — Frontend Developer” and the Work title is “All work — Amanda”. React supplies a distinct description for each route, introducing Amanda on the homepage and naming the three projects on Work.

## Typography and layout

Load Outfit 500/600/700, DM Mono 400/500 and Caveat 600/700 from Google Fonts. Use Outfit for display type, DM Mono for body copy, navigation and controls, and Caveat for “Pick your vibe”. Keep the original fallback fonts and fluid sizes.

Use the shared horizontal padding of `clamp(20px, 3.4vw, 52px)`. At 820px and below, switch to the mobile menu, stack the hero words and project tiles, hide the desktop introduction, reposition the character and prompt, and stack the slot machine reels and Contact columns. Keep the menu scrollable and reduce link spacing on short landscape screens. Cap the dial diameter to keep the outer selection rings visible. Allow room between the prompt and work link on narrow desktops and between the illustration and heading on small phones.

## Navigation and hero

- Share the desktop and mobile navigation between both pages. The Amanda. logo and Home lead to `/#top`, Work to `/work`, About to `/#about` and Contact to `/#contact`. Keep “See selected work ↓” linked to the homepage grid at `#work`. The mobile menu opens with a circular reveal. Focus starts on Close and wraps within the menu in both directions. Close it via Close, a navigation link or Escape. Close and Escape return focus to Menu.
- Keep the 16 twinkling stars, split Frontend Developer heading, introduction, “See selected work ↓”, current theme label and handwritten dial prompt.
- Move the two words in opposite directions and tilt the figure in response to mouse position.
- The desktop introduction reads “Hi, I'm Amanda. I like clean code, creative design and websites that are a little less ordinary.”
- Display the original character illustration from `public/images/projects/amanda1.png`. Keep all photographs, illustrations and screenshots under `public/images/`.

## Rotary dial and themes

Use the original 1100 × 1100 SVG viewBox with five masked holes, rings, labels, hit areas and a selection outline. On desktop space the holes 20 degrees apart from −40 to 40 degrees. At 820px and below use 17 degrees from −34 to 34 degrees. Keep the dial cropped by the hero.

Select a number with a pointer, Enter or Space. Hide the prompt after the first activation. The base angle is 90° minus the selected hole angle. Rotate clockwise over 650ms by at least five hole spacings so the selected ring sits over solid material at the turn. Apply the theme and trigger the character hop at 720ms, then return to zero over 0.35 seconds plus the base angle in degrees divided by 200. Ignore activations until the return is complete.

Use the seven registered CSS colour properties and the original 800ms transitions. Store the zero-based selection in localStorage under `dial`. Default to Cobalt Club if the selection is absent, invalid or unavailable.

| Number | Theme | Ground | Ink | Disc | Plate | Contact | Contact ink | Contact accent |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 01 | Cobalt Club | #1F3BFF | #FFF3DC | #FFD21F | #1328C4 | #FFD21F | #1F3BFF | #FF4A1C |
| 02 | Tomato Soup | #FF4A1C | #FFF3DC | #14110F | #D63A10 | #14110F | #FFF3DC | #FF4A1C |
| 03 | Fine Print | #FAFAF8 | #151515 | #151515 | #EFEFEC | #151515 | #FAFAF8 | #884EB5 |
| 04 | Mint Condition | #19D3A2 | #0B1020 | #2433FF | #10B78A | #2433FF | #FFF3DC | #19D3A2 |
| 05 | Night Shift | #0C0C0D | #F2EEE3 | #FF4A1C | #1D1D20 | #FF4A1C | #0C0C0D | #F2EEE3 |

Fine Print uses off-white dial numbers over violet wells, violet selection rings, interactive accents and toolkit separators, and a pale lavender About highlight.

## Selected Work and All Work

Use native browser navigation. Render the homepage at `/` and the full project collection at `/work`. Rewrite `/work` to `/index.html` on Vercel for direct visits and refreshes. Apply the saved dial palette on both pages, keeping the rotary dial on the homepage.

The homepage features Korka Upp and Scare Me. Keep the outlined SELECTED WORK title and link “View all work →” to `/work`. Use the same project data and cards for ALL WORK, adding Previously On... as the third project on the left of the second row.

Use `src/data/projects.ts` for the project order, featured flags, categories, descriptions, technologies, screenshot paths, alt text and URLs. Keep technology lists in the data. Use the filled Live demo and outlined GitHub pills side by side. Both open new tabs with `noopener noreferrer`.

Keep the plate background, 1600:921 screenshot frames, rounded corners, hover scaling, project title, category, description, live website and GitHub links. Use two columns above 820px and one column at smaller widths. Place the shared footer after the grid with a compact gap. Back to top targets the current page’s `#top`.

## About and slot machine

The introduction reads “I'm Amanda, currently studying frontend development at Medieinstitutet. I enjoy combining code, design and playful interactions.” Keep “code, design” highlighted together where space allows.

Under “What's in my toolkit”, show React, TypeScript, JavaScript, Next.js, HTML, CSS, SCSS, Git and Figma in the interactive slash-separated list.

| Reel | Entries in order |
| --- | --- |
| Fuelled by | Fika, Making playlists, Girl power, A little chaos, One more episode, Late-night ideas, Strong coffee, Hot sauce |
| Allergic to | Weak coffee, Boring websites, Meetings about meetings, Bad Wi-Fi, Loud chewing, Mansplaining, Straight rom-coms, Spoilers |
| Slightly obsessed with | Real Housewives, The Sims, Podcasts, Pop culture, Eurovision, True crime docs, Horror movies, Pickled everything |

Spin automatically once, 500ms after the machine enters the first 85% of the viewport. Allow manual spins with the raised Spin button. Each reel randomly selects a different entry from its previous result. Use four visual copies of each strip and stagger the stops at 1300, 1750 and 2200ms. Keep Spin focusable with `aria-disabled` and ignore repeated activation while spinning. Hide the visual copies from assistive technology and expose one status containing the three settled results with their labels. Realign rows on resize using 88px desktop and 76px mobile windows.

## Contact and footer

Preserve the pulsing availability indicator, “Let's make something cool together” heading and individually moving letters of “cool”. Follow the mouse within 260px and reset on pointer leave. Keep the original link hover and focus effects, diagonal arrows, copyright and Back to top anchor.

- [hello.amandaandersson@gmail.com](mailto:hello.amandaandersson@gmail.com)
- [GitHub](https://github.com/amanda-andersson)
- [LinkedIn](https://www.linkedin.com/in/amanda-andersson-b0780b404/)

Show the email address below Email in smaller DM Mono within the same mail link. Open external profiles in new tabs with `noopener noreferrer`.

## Accessibility and known contrast limitations

Each page has one main landmark and a separate footer with “© Amanda 2026” and “Back to top ↑”. The homepage H1 is Frontend Developer. Selected Work, About and the Contact statement are H2 headings. Project titles and the toolkit are H3 headings. On Work, ALL WORK is the H1 and project titles are H2 headings.

With reduced motion enabled, disable smooth scrolling, keyframe animations and pointer-follow effects. Apply dial choices immediately without rotation or hopping. Skip automatic spins and update manual results immediately.

The original colours are intentionally retained. The portfolio does not claim full WCAG AA compliance. Examples using the solid theme colours include

| Pair | Contrast | Limitation |
| --- | --- | --- |
| Tomato Soup cream on orange-red | 3.06:1 | Below 4.5:1 for normal text |
| Tomato Soup cream on the project plate | 4.27:1 | Below 4.5:1 for normal text |
| Cobalt Club blue on the orange-red “cool” highlight | 2.00:1 | Below 3:1 for large text |
| Mint Condition cream on the mint “cool” highlight | 1.76:1 | Below 3:1 for large text |

These examples do not cover every interaction state or intermediate transition colour.

## Verification

Run the production build and lint checks. Compare the rendered page against the export at desktop, tablet and mobile widths, including both sides of 820px. Check all dial positions, keyboard controls, persistence, mouse effects, menu, automatic and manual spins, contact destinations and footer navigation. Confirm that the production page requests no missing illustration or Canva scripts.
