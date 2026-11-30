# Dynasty Web — Design Rules (anti-AI-look)

Source: zerowing.in/premium checklist, adapted for dynastyweb.co.
Lives at `design/DESIGN-RULES.md`. **AGENTS.md wins on any conflict.**

**How to use:** run the checklist as an audit first, then fix. Don't redesign layouts that are already locked.

---

## Intentional brand choices (not tells, keep them)

These look like AI tells on the source list but are part of the Dynasty Web brand (see AGENTS.md):

- Cream background (`--cream`)
- One italic gold `<em>` per headline
- Eyebrow label opening each section
- Faint gold radial glows
- Subtle `.reveal` scroll animations (respect `prefers-reduced-motion`)
- Fraunces display + Inter body

## Do not change (locked decisions)

- Short dark banner hero on the homepage
- Browser-framed project cards (Cyril, Vydale)
- On It spotlight section and the On It page, as they are now
- Closing band: "Ready to build something great?" with **Start a project** + **Contact Us** side by side
- No phone number anywhere on the site
- No founder photo on /about
- `/products` stays a direct link only, not in the nav

---

## Checklist: remove these tells

Audit every page. Tick each one off.

- [ ] No arrows in buttons or links (`→ ↗ ›`). Plain labels.
- [ ] No `·` separators. Write a normal sentence.
- [ ] No ✨ or sparkle icons.
- [ ] Don't wrap everything in bordered cards. Card only what's clickable or a real grouped item (project cards, On It card).
- [ ] No filler words: "quiet", "calm", "effortless", "seamless", "real" (for emphasis).
- [ ] No 01 / 02 / 03 numbering unless it's a real sequence (e.g. the actual build process).
- [ ] No pulsing green "Live" dots or badges.
- [ ] No Instrument Serif or any font besides Fraunces and Inter.
- [ ] No coloured left-border bars on quotes or callouts.
- [ ] No row of three icon cards. Show real work (screenshots) instead.
- [ ] No "New" / "v2" pill badges above headlines.
- [ ] No invented stats. No user counts, uptime %, or "X+ projects" unless true and sourceable. On It has no public usage numbers, so don't show any.
- [ ] No strings of two-word sentences ("Fast builds. Real results.").
- [ ] No dithered / halftone photo effects.
- [ ] No loud motion: no parallax, bouncing, or every-element animations.

---

## Make it feel premium

Dynasty Web sells custom software and results. "The product" = the client's finished site or app.

1. **Big headlines.** Let size carry the weight, in Fraunces 400 per AGENTS.md.
2. **Show the work, big.** Project screenshots are the star of any section they're in. Large, crisp, full-colour. Let one crop past the frame where it fits.
3. **One light direction.** Shadows on cards and screenshots are subtle and consistent.
4. **Leave space.** Say less per section. Don't fill empty room with decoration.
5. **One primary button per section.** No scattered CTAs.

---

## Section patterns

- **Split, don't stack.** Avoid centred heading → text → image on repeat. Use asymmetric splits: screenshot on one side, short text on the other.
- **One fact per case study.** Each case study gets one specific, true detail (build time, pages shipped, what the client can now do). No made-up percentages.
- **Pricing/solutions list.** Hairline rows (1px `--line` rules), label left, value right. No stat cards, no icon per row.
- **Hang the quote.** If a testimonial is used: large, left-aligned, one muted attribution line. No box, no bar, no stars. Only real quotes from real clients.
- **End on the ask.** Closing band, then a simple footer. No newsletter box, no four link columns.

---

## Copy rules

- Follow AGENTS.md voice: "your company", short sentences, no buzzwords, no tech stack.
- Specific beats clever. "Built and launched in 2 weeks" beats "Lightning-fast delivery."
- Never imply a one-person shop. Use "we".

---

## Before you ship

Re-check every page against the checklist and the locked decisions. Fix anything that slipped in.
