# Storm Window Tinting: project rules

Pitch mockup for Storm Window Tinting (vehicle window tinting, Greenham Business Park, Thatcham, Berkshire, UK). No website exists, only Facebook. Copy in English, UK spelling.

Read before any work: `SPEC.md` (facts), `DESIGN.md` (look), `MOTION.md` (animation). Follow the `olejar-auto-luxury` skill for everything else. Authority: SPEC > DESIGN > MOTION > skill. If two files conflict, stop and ask.

- Name: **Storm Window Tinting**. No Ltd (none found at Companies House, 2026-12-10).
- Owner is **not** named in our copy. "Rob" appears only inside customer quotes.
- Rating copy: "4.9 from 34 Google reviews" and "100% recommend from 77 on Facebook". Re-check both before sending.
- Do not claim the lifetime guarantee, "since 2007", "cars, vans, lease, business", opening hours, prices or film brands until the client confirms (OPEN-ITEMS.md).
- One visible placeholder for prices, written to the client.
- No people, faces, memes, promo graphics or the review screenshot.
- `assets/raw/` and `research/` are never edited, served or committed. Processed images go to `assets/img/` via `node tools/process.mjs`. Plates are blurred there.
- No notes block on the page. Open items live in `OPEN-ITEMS.md`.
- Outreach: sole trader, so under PECR no cold email or social DM; phone (TPS check first) or letter.
- Tooling: sharp lives in `C:\Users\oleja\olejar-tools`. Local server: `node tools/serve.mjs 5177`.
- Commits: `git -c user.name=Nikolas -c user.email=olejar.nikolas011@gmail.com commit ...`. The user pushes.
