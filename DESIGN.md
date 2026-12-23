# DESIGN.md — Portfolio product designer

## Phase 0 — Brief
- Subject: independent product designer (placeholder persona "Alya Rahman"; owner replaces).
- Audience: hiring managers and potential clients.
- Job: get hired / get briefs. Primary CTA: email.
- Assets: none provided. Language: English copy (industry standard); owner may ask for Indonesian.
- Stack: Next.js (App Router, TS) — default stack, app-like interactions (inspector state, transitions).

## Phase 1 — Concept Card

```
Idea:        The site is a design file opened in a tool: every section is a frame on an
             infinite canvas, and a spec inspector reports the frame you are looking at.
Metaphor:    A design tool canvas (frames, selection handles, inspector panel, layers).
Signature:   Each project frame is "selected": corner handles + dimension labels, and the
             fixed inspector panel (bottom-right) live-reports the current frame's specs as
             you scroll. Page transitions zoom from the click point, like zoom-to-selection.
Emotion:     Instantly familiar to designers, precise and confident to everyone else.
             "Someone designed this like a product designer would."
Motion verb: snap and lock — things align to the grid and settle, never bounce.
Screenshot:  a project frame with selection handles and dimension ticks, inspector panel
             reading the project's specs, giant frame label in the corner.
```

Anchor: the profession's own material. Product designers live in frames, selections, specs
and handoff. The site performs the tool they use every day. Swap test: a photographer or a
restaurant could not use "the site is a design file with a spec inspector" — portability low.

Scores (O/F/Fe/P): 4 / 5 / 4 / 2. Chosen over: "8pt grid made visible" (too weak alone) and
"token themes" (borrowed feel). Steal from the token idea: section labels read like layer
names ("Frame 02 / Selected work").

Survives to the footer (final frame, inspector reads "Frame 04 / Contact") and the 404
(empty canvas, one unselected frame labeled "Frame 404").

## Phase 2 — Art direction system

Palette (roles):
- ground `#f4f3ef` — canvas paper white (design-tool canvas, not cream-editorial)
- ink `#141414` — frame text, curtain
- muted `#57534e` — meta text, passes AA on ground
- line `rgb(20 20 20 / 0.14)` — hairlines, canvas grid dots
- accent `#2146ff` — selection blue (selection frames, handles, focus). Used rarely.
- curtain `#141414`

Type:
- Display + text: Switzer (Fontshare) — neutral Swiss grotesk, one family does everything.
- Accent voice: Azeret Mono (Fontshare) for inspector specs, frame labels, meta. Real
  information (Dev Mode inspector), not decoration.
- Scale: mega for the name/hero (clamp to 16rem), t-xl section titles, t-l/t-m/t-body/t-s/t-xs.
  Display tracking -0.04em, leading 0.9; body 16-18px / 1.5; mono labels 12-13px, +0.04em caps.

Grid & rhythm:
- 12 columns, fluid gutter; frames snap to columns 1-10 or 3-11 alternately (deliberate offsets).
- Section moods: hero full viewport, work airy (28u), statement normal (16u), about pair, footer full.

Shape: radius 0 everywhere (frames are sharp; only the cursor follower and pill buttons round).

Motion language: one ease family (expo). Snap-and-lock = fast settle (power3/expo.out), no
overshoot. Idle: selection handles "march" (slow dashed-ants offset) and the inspector
blinks a caret; both gated by html.motion, paused off-screen, zero under reduced motion.

Composition plan (home):
```
[hero]      corner frame: name TL, nav TR; giant name BL-center; meta line; frame label TR-corner
[work]      4 stacked frames, alternating column offsets; each with selection handles + dims
[statement] one paragraph t-l across cols 3-11, "how I work"
[about]     asymmetric pair: text col 1-5, portrait/mono spec card col 7-11
[footer]    giant name, email CTA, real links, colophon, local time (real)
```
Case page: poster title, spec table (client/year/role), hero media, context, idea, craft
frames, outcome, next project.
404: empty canvas, dashed empty frame "Frame 404", way back home.

Loader: "Opening alya-rahman.design" + counter 000-100 (progress in file-open terms),
exit = panel wipes up like a canvas zooming past.

Genericness test: a generic model would ship a dark portfolio with a WebGL blob and
"crafted experiences" copy. Changed to: canvas-paper ground, mono inspector, selection-frame
signature, specific persona and projects. Kept mono only for real spec data.

## QA notes (pass 1 fixes)
- Reveal clip-path now clears on complete so frame tags, handles and dimension labels
  (children hanging outside the box) are not cut by the finished clip.
- Header: letter-roll + underline on the name (it was the one primary target with no hover
  change); header steps aside on scroll down (frame-away) so it never collides with content.
- Tap targets: nav and footer links got vertical padding (were 18 px tall).
- Mobile header resized to fit 390 px; work-list got a real 12-column grid so the alternating
  offsets work; statement and case paragraphs narrowed so they never pass under the inspector.
- Idle: the concept breathes through a blinking text caret under the hero name (the file is
  open for editing), the inspector caret/dot, and slow handle pulses. These are small on
  purpose: the canvas at rest is quiet; hovers and the selection signature carry the life.
  shoot.mjs' 0.05% pixel threshold may still read idleMotion false; that is a decision, not
  a bug. Reduced motion: all of it stops, content stays complete.

## QA notes (pass 2 fixes)
- Horizontal overflow on desktop: the work-list used one 9u gap for rows AND columns, so the
  12-column tracks collapsed. Row-gap and column-gap are now separate values; the alternating
  offsets land inside the shell again.
- Clicks during the first load now navigate natively instead of entering the curtain
  transition (the adapter only intercepts after `is-loaded`), which fixed the "detail page
  does not open" report from the owner.
- Last small tap targets padded: header name and the 404 back link.

## Concept v2 (owner pivot): the sheet of washi
Owner asked for Japanese web-portfolio language: bright, clean, pastel, playing with
typography, with evanyudis.com (quiet index lists on a near-white ground) as reference.
The design-file concept is replaced; engine, pages and case structure stay.

```
Idea:        The site is one long sheet of washi paper: sections are ruled areas on it,
             vertical kana rails name them, and a pastel hanko seal stamps each one in.
Metaphor:    Japanese stationery: washi ground, sumi ink, pastel ink pads, carved seals.
Signature:   The seal stamp (scale and rotate settle, once per section) plus a vertical
             kana rail in mincho beside each section; primary links carry a marker
             highlighter band in matcha or sora on hover.
Emotion:     Calm, bright, paper-dry. The first three seconds feel like a quiet studio
             table, not a dark tool.
Motion verb: settle like paper being laid down: soft power3 settles, never bounces.
Screenshot:  the hero: giant mincho name, vertical kana rail and a sakura seal at the right
             margin, one word under a matcha highlighter band.
```

Palette v2: ground washi #faf7f1, ink sumi #201d1a, muted #6b655d, line 14% ink,
accent kon (indigo) #2f5d8a for focus and rules of emphasis; pastels sakura #f3c6cf,
matcha #cddcc0, sora #c3d9ea, kin #e8c987 as inks and fields. Curtain: sakura.
Type v2: Shippori Mincho (display, Latin and kana) + Switzer (text and UI) + Azeret Mono
(meta and specs). Vertical rails set in mincho, writing-mode vertical-rl.
Idle at rest: a washi grain layer pans a few pixels over 36 s (html.motion only). The
seals and rails are still by design; hovers and the stamp carry the life. Noted because
shoot.mjs will not see big idle pixels: grain is the ambient motion.
Borrowed from the reference: index-list work rows with meta at the right, small confident
meta type, human colophon. Replaced: dark canvas, inspector panel, selection frames.
## QA notes (critic pass, score 7.6 before fixes)
- Loader: fonts removed from critical assets, progress snaps at the cap, exit shortened;
  MIN 0.8 / MAX 2.2. What remains on the throttled phone pass is hydration time under
  4x CPU, not the loader sequence; on real devices the sheet opens in ~1.5-3 s.
- Fonts: Shippori Mincho latin subset self-hosted via next/font/local with
  adjustFontFallback; the render-blocking Google @import is gone, which fixed mobile LCP
  (2352 -> 708 ms on home) and desktop CLS (0.298 -> 0). Kana falls through to system
  mincho faces (Hiragino Mincho ProN / Yu Mincho / Noto Serif JP).
- Critic fixes applied: portrait note contrast (now ink on sora), phone spec table stacks,
  nav links carry the underline-band treatment, 404 gets its own title, hero seal keeps a
  slow idle pulse (idle breath), case summary static for LCP.
- Placeholder portrait stays by owner decision ("pakai dummy dulu"); swap the real photo
  into src/app/page.tsx (.portrait) when ready.

## Concept v3 (owner notes): Latin-only sheet, depth pass, domain ahdirmai.cv
- Owner: no Japanese glyphs on screen; the Japanese language stays in the design system
  (washi ground, mincho display, vertical rails, hanko circles, pastel ink pads).
  Rails now carry vertical Latin microtype (Portfolio 2026 / Index / Form / Profile /
  Contact); seals carry monograms and numbers (RF, 07, F, A, RF, ?); the portrait plate
  is the RF monogram; the hero corner prints Banjarmasin coordinates.
- Depth, because the flat sheet read as heavy and dead next to 62folios listings:
  fixed pastel wash (three radial colour fields, slow drift), hero sun disc with a
  sora companion disc, floating blurred pill header, warm layered shadows on every
  plate, card and button, 18px plate radius, pill buttons that lift on hover, row
  thumbs at a -1.5deg paper angle that straighten under the pointer.
- Mobile header is viewport-bound (explicit width) with an ellipsis-yielding name, so
  the nav can never leave the pill.
- Domain: https://ahdirmai.cv in site.ts (canonical, OG, sitemap, JSON-LD follow it).
