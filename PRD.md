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

White background and black text as the default theme.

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

No unnecessary decorative elements or generic marketing slogans.

6. Theme selector

The theme selector is a square mechanical flip counter with a thin border, slightly rounded corners and large Space Grotesk numerals at weight 400. A horizontal split crosses the centre of the numerals with small hinges at each end.

Keep the handwritten “Pick your vibe” label and curved arrow above the counter and “CLICK TO FLIP” below it. Place the selector at the upper right of the hero on desktop and below the content on mobile.

Clicking the button or pressing Enter or Space advances one theme. After 05, return to 01. Synchronise the 400ms split-flap animation with the colour transition. Ignore additional activations during the flip. With reduced motion enabled, switch immediately without animation or delay.

Restore the saved theme from localStorage without flipping on page load. Keep keyboard focus visible and expose the current and next themes to screen readers.

| Number | Theme | Background | Foreground | Accent |
| --- | --- | --- | --- | --- |
| 01 | Original | #FFFFFF | #151515 | #C52539 |
| 02 | Cherry | #F8BBD0 | #861C30 | #861C30 |
| 03 | Electric | #DFE94C | #202020 | #202020 |
| 04 | Burgundy | #701C30 | #F6DCC9 | #F6DCC9 |
| 05 | Midnight | #252525 | #F5EFDF | #F5EFDF |

Use `--accent` for the dot in the upper-right corner of the counter, the navigation squares and the arrow beside “Explore my work”. Use `--background` for the counter face and `--foreground` for the numerals, border, hinges, split, labels and handwritten arrow.

Preserve saved themes by mapping Blush to Electric and Butter to Burgundy. Default to Original for missing or unrecognised values.

7. Selected work

Showcase a curated selection of approximately three to four projects.

Initial projects:

Korka Upp

Show Tracker

Each project should include a preview image, project name, description, technologies and relevant links.

The final project layout is to be decided.

8. About

A personal introduction covering Amanda's background, skills and interests as a frontend developer.

9. Contact

Provide clear ways to get in touch and access relevant professional profiles.

10. Accessibility and responsiveness

Responsive across desktop, tablet and mobile.

Semantic HTML.

Keyboard-accessible interactions.

Visible focus states.

Accessible colour contrast.

Respect prefers-reduced-motion.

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
