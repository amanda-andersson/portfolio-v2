Portfolio V2 – Product Requirements Document

1. Project overview

A personal portfolio showcasing Amanda's work, skills and personality as a frontend developer.

The portfolio should feel minimalistic, editorial, modern and playful without becoming visually cluttered.

2. Technical stack

React

TypeScript

Vite

SCSS

CSS custom properties for colour themes

LocalStorage for theme persistence

Avoid unnecessary dependencies.

3. Design direction

Minimalist editorial design with Swiss-inspired typography.

Burgundy is the default theme for new visitors, with a burgundy background and cream text.

Generous whitespace.

Thin dividing lines.

Large, regular-weight typography.

Strong visual hierarchy.

Playful details within an otherwise minimal design.

All website content must be in English.

4. Navigation

Home

Work

About

Contact

Each navigation item should feature a thin horizontal line above it and a small square next to its label.

5. Hero section

The name "Amanda" positioned vertically along the left side.

"Frontend Developer" as the main heading.

A short introduction.

An interactive theme selector.

On initial page load, lift Amanda gently into view. Show the navigation, greeting, heading, supporting text, Explore link, theme selector, portrait and all portrait decorations except the stick figure immediately. Skip entrance motion for reduced motion and do not replay it on theme changes or scroll.

Place a slightly tilted portrait beneath the counter without increasing desktop hero height. Preserve the original JPEG and facial features. Use a transparent WebP cutout with CSS grayscale, retaining the cap, upper torso and T-shirt. Add an irregular accent shape, two hand-drawn accent stars and the Caveat caption “Oh, hi! That's me.” Adapt the collage to all five themes and stack it below the selector on mobile.

Below the stars, a small hand-drawn SVG figure leans out from behind the left edge of the photograph. Use foreground strokes on the page and background strokes over the accent cutout. Starting 700ms after page load, the figure peeks out once and waves three times. Hovering over it repeats only the wave. Keep the figure still for reduced motion and preserve the existing hero dimensions.

No unnecessary decorative elements or generic marketing slogans.

6. Theme selector

The theme selector is a square mechanical flip counter with a thin border, slightly rounded corners and large Space Grotesk numerals at weight 400. A horizontal split crosses the centre of the numerals with small hinges at each end.

Keep the handwritten “Pick your vibe” label and curved arrow above the counter and “CLICK TO FLIP” below it. Place the selector at the upper right of the hero on desktop and below the content on mobile.

Clicking the button or pressing Enter or Space advances one theme. After 05, return to 01. Synchronise the 400ms split-flap animation with the colour transition. Ignore additional activations during the flip. With reduced motion enabled, switch immediately without animation or delay.

Restore the saved theme from localStorage without flipping on page load. Keep keyboard focus visible and expose the current and next themes to screen readers.

| Number | Theme | Background | Foreground | Accent |
| --- | --- | --- | --- | --- |
| 01 | Burgundy | #701C30 | #F6DCC9 | #F6DCC9 |
| 02 | Original | #F7F5F0 | #151515 | #C52539 |
| 03 | Sage & Pink | #52685B | #F5EFDB | #D99AB5 |
| 04 | Electric | #DFE94C | #202020 | #202020 |
| 05 | Midnight | #252525 | #F5EFDF | #F5EFDF |

Use `--accent` for the dot in the upper-right corner of the counter and the navigation squares. Use `--text-accent` for project numbers, functional arrows and link feedback, falling back to `--accent`. Use `--background` for the counter face and `--foreground` for the numerals, border, hinges, split, labels and handwritten arrow.

Restore preferences by theme name so reordering the counter preserves each visitor’s choice. Map saved Cherry, Cobalt and Lavender preferences to Sage & Pink before first paint and persist Sage & Pink on mount. Map Blush to Electric and Butter to Burgundy. Default to Burgundy when the saved value is missing, unrecognised or unavailable.

Section palettes

Keep the initial page background in the document head. Define the remaining theme colours centrally in SCSS. Allow About, Contact and Footer to override their background, foreground and accent independently. Preserve the existing inversion, page colours and footer palette when there is no override.

| Sage & Pink section | Background | Text and dividers | Decorative accent |
| --- | --- | --- | --- |
| Navigation, Hero and Selected Work | #52685B | #F5EFDB | #D99AB5 |
| About | #D99AB5 | #293D32 | #293D32 |
| Contact | #293D32 | #F5EFDB | #D99AB5 |
| Footer | #203128 | #F5EFDB | #D99AB5 |

On sage, reserve pink for decorative details such as the portrait cutout, stars, counter dot and navigation squares. Use cream for project numbers, functional arrows, controls, navigation hover lines and keyboard focus. Use dark green for the character strokes over the pink cutout and the About detective. Use the light cursor with a dark outline. Pink provides sufficient contrast for interactive feedback and the Contact arrow on the two deeper greens.

7. Selected work

Place “Selected work.” directly below the hero. Both “Work” and “Explore my work” link to `#work`.

Alternate rectangular screenshots and vertically centred project information. Give previews roughly 60% of the row, allowing more room for images on smaller desktops. Cap screenshot height at 380px. Preserve the existing page margins, straight 1px rules and square image borders. Use 32–52px of padding above and below each row’s contents.

Use regular-weight Space Grotesk with accent-coloured numbers, prominent project titles up to 49px, descriptions up to 18px and smaller category and technology text. Follow each underlined Live website and GitHub label with a small decorative ↗. Preserve accessible link names, hover and focus feedback, and scroll reveals.

| Number | Project | Desktop preview |
| --- | --- | --- |
| 01 | Korka Upp | Right |
| 02 | Scare Me | Left |
| 03 | Previously On... | Right |

On mobile, place every preview above its project information. Use 2:1 placeholders until screenshots are supplied. Keep corners square and omit shadows.

Store project screenshots in `public/images/projects/` as WebP files. Preserve the full frame and original aspect ratio. Resize to a maximum width of 1600px without upscaling. Start at 85% quality and aim for less than 300 KB per image. Verify dimensions and visual quality before removing the source files.

Store project data separately. Display descriptions, plain-text technology lists, live website links and GitHub links only when supplied. Use the existing theme colours throughout.

8. About

Place “About me.” directly below Selected Work and link the About navigation item to `#about`. Match the Selected Work heading and page margins. Keep the heading padding at 24–32px. Give the introduction an additional 24px above and below on desktop, tapering to 12px on mobile. Use 40px vertical padding in each information column on desktop, scaling down to 28px on smaller screens. Use regular-weight Space Grotesk throughout.

Between thin horizontal rules, place the small uppercase label “THE PERSON BEHIND THE CODE /” above the statement “A developer with an eye for the little details.” Scale the statement up by approximately 25% on desktop, up to 60px. Prefer a line break after “eye” on desktop and allow natural wrapping on smaller screens.

Keep the shallow, asymmetric waves at both edges and all internal rules straight. Place a hand-drawn detective matching the hero figure on the divider to the right of the statement. Use the About text colour and a large magnifying glass with a curved reflection and distinct handle. Scale from 80–100px on desktop to 52–64px below the statement on mobile.

When the introduction enters view, walk along the line, lean forward to inspect it through the lens, straighten, turn with the glass and walk back to rest. Synchronise planted feet with travel. Walk approximately 35–40% of the content width from the right edge, rounding to whole strides at 840ms per stride. Adapt the stride count to the available width and character size. Run once, allowing hover replay only at rest. Show a static pose for reduced motion.

Use three equal columns separated by 1px vertical rules. At 44rem and below, stack the columns with horizontal rules instead. Finish with a bottom rule. By default, invert the section using `--foreground` for the background and `--background` for the text and dividers. Both waves inherit the About background. The upper wave meets Selected Work and the lower wave meets the full-width Contact background.

- 01 / BACKGROUND — I'm Amanda, based in Sweden and currently studying to become a frontend developer at Medieinstitutet.
- 02 / INTERESTS — I enjoy combining code and design to create playful, thoughtful and intuitive web experiences.
- 03 / TOOLKIT — React, TypeScript, JavaScript, Next.js, HTML, CSS, SCSS, Git and Figma.

9. Contact and footer

Place “Contact.” 24px below About and link the navigation item to `#contact`. Match the existing section headings, margins and compact spacing. Use regular-weight Space Grotesk and thin horizontal rules around the introduction.

- Show “HAVE SOMETHING IN MIND? /” and a minimalist upper-right arrow in the theme accent colour.
- Align “Let's talk” (72–96px on desktop) and the arrow at opposite ends of one responsive row.
- Place a hand-drawn inline SVG smiley immediately after “Let's talk” inside the email link. Use the accent colour, a 12° counterclockwise tilt and a 50–60px desktop width that scales down on mobile. Mark it `aria-hidden="true"`. On link hover, wiggle once for 360ms unless reduced motion is enabled.
- Below, show “Open to internship opportunities, creative collaborations and new connections.”

Use three equal columns for [Email](mailto:hello.amandaandersson@gmail.com), [GitHub](https://github.com/amanda-andersson) and [LinkedIn](https://www.linkedin.com/in/amanda-andersson-b0780b404/), separated by 1px vertical rules. At 44rem and below, stack them with horizontal rules.

“Let's talk” and its arrow form one accessible link to `mailto:hello.amandaandersson@gmail.com`, the same destination as Email. On hover, move the arrow 4px up and 4px right over 200ms. Disable movement for reduced motion. Open GitHub and LinkedIn in new tabs with `rel="noopener noreferrer"`. Show visible keyboard focus on every link.

Extend the footer background to both viewport edges and the bottom of the page. Keep the existing content margins and use 24–28px vertical padding. Use the theme foreground for text unless overridden and transition the footer background with the page.

| Theme | Footer background |
| --- | --- |
| Burgundy | #45111F |
| Original | #EAE6DC |
| Sage & Pink | #203128 |
| Electric | #C4CE38 |
| Midnight | #141414 |

Separate the footer with a single horizontal rule. Place “© 2026 Amanda Andersson” on the left and a native “Back to top ↑” link to `#top` on the right. Allow wrapping on narrow screens. Support all five themes, subtle hover styles and visible keyboard focus.

10. Accessibility and responsiveness

Responsive across desktop, tablet and mobile.

Semantic HTML.

Keyboard-accessible interactions.

Visible focus states.

Accessible colour contrast.

Respect prefers-reduced-motion.

Reveal Selected Work, About and Contact once per visit. Wait until half of each target is visible, using a lower threshold for tall content. Mask headings upwards over 750ms. Observe project text and images separately. Lift text 40px and reveal images from bottom to top over 850ms, staggering by 150ms with images first on mobile. Stagger About columns and individual Contact links by 160ms over 700ms. Keep dividers, the inverted About background and the footer stationary.

Keep content visible by default. Skip reveals for reduced motion or unavailable IntersectionObserver, expose focused links immediately and never replay on scrolling back or changing themes.

On hover-capable devices, use 200ms ease-out transitions for link and counter feedback. Use accent-coloured text and underlines, strengthening existing underlines for themes where accent and foreground match. Enlarge navigation squares by 20%, move the Explore arrow down 4px and tint the counter face with 6% accent. Keep project images and the portrait static on hover.

Provide equivalent link and counter feedback on visible keyboard focus with a clear outline. With reduced motion, keep colour, underline and tint feedback immediate and omit movement.

11. Implementation phases

Project foundation.

Navigation and hero section.

Theme system and mechanical flip counter.

Selected work.

About and contact.

Responsive refinements.

Accessibility and testing.

Deployment.

12. Development principles

Build incrementally.

Prioritise simplicity and maintainability.

Avoid unnecessary abstractions and dependencies.

Do not introduce design elements that have not been approved.

Review each implementation phase before continuing.
