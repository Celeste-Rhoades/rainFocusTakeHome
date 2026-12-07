# RainFocus UI Challenge – Celeste Rhoades

My build of the RainFocus UI challenge: the Event Setup Guide page in React and SCSS, matched to the Figma design.

## View the build

Open `build/index.html` directly in a browser. No install needed.

## Run locally

npm install
npm run dev

To rebuild: `npm run build` (outputs to `build/`).

## Live demo

https://codesandbox.io/p/devbox/strange-sammet-3xhd9x?workspaceId=ws_5dATvhkoibeDppuSAQrL7z

## Tech

- React + Vite (JavaScript)
- SCSS only — no UI or CSS libraries
- Inter, self-hosted through @fontsource so it works offline
- vite-plugin-singlefile: [why — browsers block module scripts on file://, so this inlines everything into one HTML file that opens directly]

## Decisions

- [Variables named by role, values pulled from Figma's panels]
- [Desktop-first breakpoints with a mixin: tablet 1023, mobile 767]
- [Data-driven components: nav, settings, workflow cards]
- [Accessibility: semantic HTML, heading outline, aria-current, aria-expanded, alt="" on decorative images]
- [Responsive: nav becomes a drawer on tablet, rail becomes a top bar on mobile]
- [FL badge and nav circles built in CSS instead of images]

## Hidden design elements

- [4th settings column, "Show all", the add card's title, and two Attendee Calendar cards are in the DOM with the hidden attribute]
- [Spacer cards in Step 2 replaced by CSS grid]

## Notes for the designer

- [A few stray Open Sans layers — built in Inter for consistency]
- ["they've register" typo — kept as designed]
- [Hidden add-card title layer is named "Add new" but its text is "Attendee Portal"]
- [Hidden calendar card descriptions use #222222 instead of #393551]
- [No mobile design — headings step down one level in the type scale]
