# DESIGN: "Shade scale"

Idea: the page is a tint chart. It starts at 70% (light) and every section is one step darker, ending at 5% (near black). The section number is its shade. Their brand neon green appears once as the legal line at 70%, and as focus rings on dark sections.

## Tokens
- s70 #ECEAE5 (paper), s50 #D6D3CC, s35 #B3B0A9 (Work background, ink text 8.5:1), s20 #2E2D2B, s05 #0F0F0E, s05b #1A1A19
- ink #151514, ink-dim #4A4845 (on s70/s50), light #F3F2EE, light-dim #ABA8A2 (on s20/s05)
- legal #A6F04A (brand neon), used for: legal line, focus on dark, 4px underline on the light CTA. Never large fills.
- Display: Big Shoulders Display 800/900, uppercase, condensed. Body: Hanken Grotesk 400/500/600. Numbers tabular.
- Grid 12 columns, gutter 24, max 1320, padding 20 mobile / 40 desktop.
- Radius: 2px (glass edge). Buttons are rectangles, not pills.

## Sections (shade per section)
1. Hero (s70): sticky photo of the white BMW (rear glass dark) on the right 7 columns; headline left, columns 1 to 6. The shade scale (70 50 35 20 05) in the top bar is the section nav (desktop).
2. Sheet rises over the hero (s50 top edge): rating plate, then Shade guide: five panes over one photo, each pane darkened to its level, labels under. Law note with the green 70% line. Price placeholder.
3. Work (s35): asymmetric mosaic of 8 cars with captions.
4. Vans and campervans (s20): van windows photo + three review quotes.
5. Why people come back (s05 lighter variant #1A1A19): four quotes.
6. Visit (s05): address, map link, call, payments. Footer.
Mobile: bottom bar Call + Directions.

## Anti-slop guard
No centred hero, no three icon cards, no pills, no glass blobs, no serif italic.
