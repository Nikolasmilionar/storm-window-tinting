# MOTION

Stack: GSAP 3.12.5 + ScrollTrigger + Lenis 1.1.13, wired through gsap.ticker. Only transform, opacity, clip-path.

1. Load: hero lines rise (y 24 to 0, opacity), stagger 0.08. The LCP photo is never hidden.
2. Sticky hero: photo scales 1.06 to 1 while the sheet covers it (scrub). No pin; CSS sticky.
3. Shade guide: each pane's dark layer goes from opacity 0 to its target as the strip enters (scrub, one timeline). Without motion the panes show their final shade.
4. Shade scale nav: current section marker follows scroll (ScrollTrigger toggles aria-current). No pin anywhere (0 of 2 used).
5. Section entrances: [data-rise] blocks fade up once.
Reduced motion: no Lenis, no scrub, everything in its final state.
