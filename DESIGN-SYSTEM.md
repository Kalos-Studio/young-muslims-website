# Young Muslims design system

This file is the implementation contract between the Young Muslims brand kit,
the [Young Muslims Website Figma
file](https://www.figma.com/design/RJBqBhkp33opITNp7yXU81/Young-Muslims-Website?node-id=26-188),
and the website. Figma is the visual source of truth. The tokens in
`src/app/globals.css` are the production translation used by Tailwind CSS 4.

The Figma file publishes the four foundation colors as paint styles. It does
not currently publish variables, text styles, or effect styles. Typography and
layout values therefore move into code through this reviewed mapping rather
than automatic syncing.

## Typography

- **Boldonse Regular** is the display face. Use `font-display` for primary,
  expressive headlines only.
- **Figtree** is the default face. `font-sans` applies it to body copy,
  navigation, controls, labels, and supporting headings.
  `font-heading` is an alias for the same face, for headings that want to say
  so; it is not a separate typeface.
- No other font families are exposed by Tailwind. Technical labels and
  prototype tooling use Figtree too.

The desktop website roles come directly from Figma node `26:188`:

| Role              | Tailwind utility     | Typeface and weight | Size | Tracking |
| ----------------- | -------------------- | ------------------- | ---: | -------: |
| Display           | `text-display`       | Boldonse Regular    | 56px |      -2% |
| Section heading   | `text-section`       | Figtree ExtraBold   | 54px |      -2% |
| Hero introduction | `text-lead`          | Figtree Semibold    | 24px |      -2% |
| Large body        | `text-lead`          | Figtree Medium      | 24px |      -2% |
| Card title        | `text-card-title`    | Figtree Semibold    | 28px |       0% |
| Article title     | `text-article-title` | Figtree Semibold    | 18px |      -2% |
| Article meta      | `text-article-meta`  | Figtree Medium      | 12px |      -2% |
| Body              | `text-body`          | Figtree Regular     | 16px |       0% |
| Navigation        | `text-nav`           | Figtree Bold        | 14px |      -2% |
| Statistic         | `text-stat`          | Boldonse Regular    | 54px |      -2% |

Every role uses Figma's Auto line height, represented by `normal` in CSS.

The landing page and shared components add these roles (from the landing
frames and each component's Figma node). Boldonse roles are `font-display`,
the rest Figtree; line height is `normal` unless noted.

| Role                    | Tailwind utility             | Size | Line height | Tracking | Used by                                                 |
| ----------------------- | ---------------------------- | ---: | ----------: | -------: | ------------------------------------------------------- |
| Mobile display          | `text-mobile-display`        | 32px |      normal |      -2% | Boldonse heroes and figures on mobile                   |
| Tablet display          | `text-tablet-display`        | 40px |      normal |      -2% | The Store split's BROTHERS / SISTERS on tablet          |
| Mobile section heading  | `text-mobile-section`        | 30px |         1.2 |      -2% | Figtree ExtraBold section headings on mobile            |
| Landing display         | `text-landing-display`       | 48px |      normal |      -2% | The landing and Stories heroes' Boldonse display lines  |
| Landing section heading | `text-landing-section`       | 40px |         1.2 |      -2% | Landing section headings from tablet                    |
| Tablet section heading  | `text-tablet-section`        | 36px |         1.2 |      -2% | Section headings on tablet (`md` to `xl`), see below    |
| Item display            | `text-item-display`          | 36px |      normal |      -2% | Boldonse uppercase item titles from tablet (Support)    |
| Item display, mobile    | `text-item-display-mobile`   | 30px |      normal |      -2% | The same titles below `md`                              |
| Landing hero subtitle   | `text-landing-hero-subtitle` | 20px |         1.2 |      -2% | The landing and Stories heroes' introductions           |
| Landing copy            | `text-landing-copy`          | 20px |         1.2 |      -2% | Landing sublines and body copy from tablet              |
| Landing statistic       | `text-landing-stat`          | 48px |      normal |      -2% | Boldonse figures (the NeighborNets page)                |
| Landing statistic label | `text-landing-stat-label`    | 24px |         1.2 |      -2% | Labels under landing figures (reserved: no current use) |
| Marquee                 | `text-marquee`               | 60px |      normal |      -2% | Boldonse lettering rows (the highlight reel)            |
| CTA button              | `text-cta`                   | 18px |      normal |      -2% | The closing CTA's box buttons (Figtree Bold)            |
| Footer legal            | `text-footer-legal`          | 10px |      normal |      -2% | The footer's copyright, credit and privacy links (Bold) |
| Footer tagline          | `text-footer-tagline`        | 40px |      normal |      -2% | The footer's Boldonse tagline on desktop                |
| Footer tagline, tablet  | `text-footer-tagline-tablet` | 38px |      normal |      -2% | The footer tagline from `md`                            |
| Footer tagline, mobile  | `text-footer-tagline-mobile` | 29px |      normal |      -2% | The footer tagline below `md`                           |

`text-tablet-section` is the tablet frames' 36px Figtree section heading
(e.g. Support 447:2464, 447:2546, 447:2578; About partners 596:2430). Use
it as `md:text-tablet-section xl:text-landing-section` (with
`text-mobile-section` below `md`), so tablet gets 36px and desktop keeps
40px. It is applied to About partners, Support "Why it matters", Support
legacy and Support "Where your support goes". Other sections noted below as substituting the
desktop role on tablet have not been moved to it yet.

`text-item-display` / `text-item-display-mobile` are Boldonse (with
`font-display`, never a bold utility) for uppercase item titles: the
Support "Where your support goes" items (Figma 446:2146, 447:3080),
approved for that design.

Boldonse's glyphs stand about 1.21x the font size, which is why the footer
tagline's sizes are smaller than its Figma glyph heights (48.6 / 46.2 / 35.3px).

Every type role is also listed in `TYPE_SIZE_TOKENS` in `src/lib/utils.ts`,
which registers the roles with `cn` as font sizes. Without that, `cn` reads a
custom size such as `text-nav` as a text colour and silently drops it when a
colour such as `text-brand-obsidian` is in the same call. When you add a
`--text-*` role to `globals.css`, add it there too; `bun run lint:tokens`
fails until the two lists match.

Boldonse has one approved weight. Do not combine `font-display` with a bold
utility: that asks the browser to synthesize a weight that does not exist.

Fonts are loaded and self-hosted by Next.js from `src/app/layout.tsx`.
Tailwind's default font namespace is reset in `src/app/globals.css`, so
`font-serif` and `font-mono` are deliberately unavailable.

These are the approved desktop values. The Support mobile frame (`447:2754`)
now supplies the corresponding mobile layout. Use the existing
`text-mobile-display` (32px) for its Boldonse hero and `text-mobile-section`
(30px) for its Figtree headings, with `text-nav` for the hero introduction and
`text-body` for body copy. Keep the desktop roles at the desktop breakpoint.
The Store mobile frame (`456:3697`) also uses these mobile display and section-heading tokens. Do not invent responsive sizes for other pages without an approved mobile frame.

## Brand color primitives

These values are exact and must not be altered.

| Tailwind token               | Brand name                 | Value     | Intended use                                                          |
| ---------------------------- | -------------------------- | --------- | --------------------------------------------------------------------- |
| `brand-obsidian`             | Deep Obsidian              | `#171725` | General dark foundation and text                                      |
| `brand-warm-snow`            | Warm Snow                  | `#FCFAF8` | General light foundation                                              |
| `brand-royal`                | Royal Blue                 | `#234080` | General or Brothers accent and text                                   |
| `brand-jade`                 | Jade Foliage               | `#397451` | General or Sisters accent and text                                    |
| `brand-pure-white`           | Pure White                 | `#FFFFFF` | Reversed content and clean surfaces                                   |
| `brothers-midnight`          | Midnight Blue              | `#16294F` | Brothers dark foundation and text                                     |
| `brothers-slate`             | Cool Slate                 | `#99ADC8` | Brothers large fills and accents                                      |
| `brothers-sky`               | Sky Blue                   | `#4A90D9` | Brothers large fills and accents                                      |
| `sisters-forest`             | Deep Forest Green          | `#043222` | Sisters dark foundation and text                                      |
| `sisters-brass`              | Warm Brass                 | `#D8AA45` | Sisters large fills and accents                                       |
| `sisters-buttercup`          | Buttercup Yellow           | `#EBD255` | Sisters large fills and accents                                       |
| `landing-cyan`               | Landing Cyan               | `#23B8C0` | Highlighted words on the homepage                                     |
| `landing-blush`              | Landing Blush              | `#E3D6D6` | Homepage story-card surfaces                                          |
| `landing-twilight`           | Landing Twilight           | `#34344C` | Homepage highlight-reel outer curves                                  |
| `landing-card-ink`           | Card Ink                   | `#000000` | Homepage story-card text                                              |
| `landing-pale`               | Landing Pale               | `#F7F3F0` | Pale band of the hero's bottom wave                                   |
| `about-mission-shape`        | About Mission Shape        | `#24BEC7` | About mission and vision: the bigger background shape on Landing Cyan |
| `about-mission-shape-bright` | About Mission Shape Bright | `#1DC7D0` | About mission and vision: the smaller shape over it                   |

Slate, Sky, Brass, and Buttercup do not have enough contrast for normal-sized
text on white or Warm Snow. Use them for fills, decoration, and large graphical
elements, matching the brand guidance.

## Semantic website tokens

Components should use semantic utilities by default:

| Semantic token          | Brand mapping            |
| ----------------------- | ------------------------ |
| `background`, `card`    | Warm Snow                |
| `foreground`, `primary` | Deep Obsidian            |
| `secondary`             | Royal Blue               |
| `accent`                | Jade Foliage             |
| `ring`                  | Royal Blue               |
| `caption`               | Caption gray (`#484848`) |

`caption` (`text-caption`, `--color-caption`) is the gray for caption and
description copy on Warm Snow (9.3:1), first used by the landing article
cards' descriptions (Figma 270:289).

Use a brand primitive directly only when a surface explicitly represents the
Brothers identity, Sisters identity, or a prescribed brand treatment.

## Functional UI tokens

Forms and interactive components need states that the brand book does not
define. These are deliberately kept separate from the brand palette:

- `muted`, `muted-foreground`, `border`, and `input` are deterministic mixtures
  of Deep Obsidian and Warm Snow.
- `destructive` uses the system danger color `#B42318` with white foreground.
- Focus rings use Royal Blue.
- `system-danger` (`--color-system-danger`, `#B42318`) is the functional
  danger colour behind `destructive`; it is not a brand colour.

The component-library primitives (shadcn/ui, `src/components/ui/`) read a
standard semantic set, all mapped onto the brand in `globals.css` `:root`:

| Token (utility suffix)                                                                                                                                            | Maps to                                                                                                              | Use                                                                  |
| ----------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------- |
| `primary-foreground`, `secondary-foreground`, `accent-foreground`                                                                                                 | Warm Snow                                                                                                            | Text and icons on `primary` / `secondary` / `accent` fills           |
| `destructive-foreground`                                                                                                                                          | Pure White                                                                                                           | Text on `destructive` fills                                          |
| `card`, `card-foreground`                                                                                                                                         | Warm Snow / Deep Obsidian                                                                                            | Card surfaces and their text                                         |
| `popover`, `popover-foreground`                                                                                                                                   | Pure White / Deep Obsidian                                                                                           | Popovers and dropdowns (the blog's filters, the NeighborNet details) |
| `sidebar`, `sidebar-foreground`, `sidebar-primary`, `sidebar-primary-foreground`, `sidebar-accent`, `sidebar-accent-foreground`, `sidebar-border`, `sidebar-ring` | Warm Snow ground; Obsidian text and primary (Warm Snow on it); `muted` accent (Obsidian on it); `border`; Royal ring | The library's sidebar component (not used by the site yet)           |
| `chart-1` … `chart-5`                                                                                                                                             | Royal, Jade, Brothers Sky, Sisters Brass, Deep Obsidian                                                              | Chart series, in that order (not used by the site yet)               |

Functional tokens may be changed for accessibility or interaction clarity
without changing the official brand primitives.

## Shape and spacing

The landing design defines three reusable radii:

| Role   | Tailwind utility |  Value |
| ------ | ---------------- | -----: |
| Media  | `rounded-media`  |    6px |
| Card   | `rounded-card`   |   16px |
| Button | `rounded-pill`   | 9999px |

The component-library primitives use the standard radius scale, derived from
`--radius` (0.625rem, 10px): `rounded-sm` (x0.6, 6px), `rounded-md` (x0.8,
8px), `rounded-lg` (x1, 10px), `rounded-xl` (x1.4, 14px), `rounded-2xl` (x1.8,
18px), `rounded-3xl` (x2.2, 22px) and `rounded-4xl` (x2.6, 26px). Use them only
inside those primitives (the map's popups, the debug panel, `Button`); site
surfaces use the three roles above.

Repeated spacing uses Tailwind's existing exact values: 16px (`4`), 24px (`6`),
32px (`8`), and 80px (`20`). The landing CTA is exactly `px-6 py-4`, and the
desktop navigation uses `px-20 py-4`.

## Site menu

The full-screen menu (`.ym-menu-*` in `src/app/globals.css`) follows the
Figma menu frames: desktop `298:1507`, tablet `301:1594` and mobile
`301:1667`. Its top bar deliberately uses the header's height (97px, 80px on
mobile) instead of the frames' 123px. That keeps the logo and menu trigger in
place when the menu opens. These approved tokens exist only for the menu:

| Token                                                         | Value                                                                                        | Use                                                                                                                     |
| ------------------------------------------------------------- | -------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| `--ease-menu-reveal`                                          | `cubic-bezier(0.22, 1, 0.36, 1)`                                                             | Reveal and conceal easing                                                                                               |
| `--duration-menu-reveal` / `--duration-menu-conceal`          | 800ms / 550ms                                                                                | Open and close durations                                                                                                |
| `--menu-viewport-width` / `--menu-viewport-height`            | 100vw / 100dvh                                                                               | Size the reveal circle to the farthest viewport corner                                                                  |
| `--menu-primary-line-height` / `--menu-primary-tracking`      | 1.21 / -2%                                                                                   | Boldonse primary links (Obsidian fill, Warm Snow outline)                                                               |
| `--menu-primary-stroke`                                       | 1.2px                                                                                        | The primary links' Warm Snow outline (all sizes)                                                                        |
| `--menu-primary-roll-room` / `--menu-primary-roll-gap`        | 0.125rem / 0.3125rem                                                                         | The primary links' label roll: room in its clip for the outline, and the gap before the rolling copy                    |
| `--menu-fit`                                                  | At most 1px                                                                                  | Scale for every vertical size below; 1px at the frame heights                                                           |
| `--menu-primary-size`                                         | 48 × fit from `md`, 41.36 × fit below                                                        | Primary link size                                                                                                       |
| `--menu-primary-gap` / `--menu-pad-top` / `--menu-pad-bottom` | Frame values × fit                                                                           | Primary spacing and outer padding                                                                                       |
| `--menu-section-gap` / `--menu-footer-gap`                    | Frame values × fit                                                                           | Space between blocks                                                                                                    |
| `--menu-secondary-padding` / `--menu-secondary-gap`           | Frame values × fit                                                                           | Secondary link rows                                                                                                     |
| `--menu-mark-size`                                            | min(91.83vw, 55.36dvh) mobile, min(66.667vw, 50dvh) tablet, min(42.98vw, 60.45dvh) from `xl` | Decorative monogram size: the frame's width share, capped by height so the two marks never overlap                      |
| `--menu-mark-top`                                             | size x 0.0484 mobile, 0vw tablet, size x -0.126 from `xl`                                    | The filled (Brothers) mark's top: it hangs from the top edge                                                            |
| `--menu-mark-outline-bottom`                                  | size x -0.2419 mobile, 0vw tablet, size x -0.2197 from `xl`                                  | The outline (Sisters) mark's bottom: it rises from the bottom edge, so both stay equally in view at any viewport height |
| `--menu-mark-filled-left` / `--menu-mark-outline-left`        | -41.94% / 38.75% mobile, 37.22% / 63.57% tablet, 47.43% / 64.42% from `xl`                   | Monogram left offsets                                                                                                   |

The primary links rest as Obsidian letters with a 1.2px Warm Snow outline: the
fill knocks out the monograms behind them, so the marks never show through the
letterforms. Hover, keyboard focus and the current page fill them Warm Snow;
hover and focus also roll the label (the site's `.ym-cta-roll`, no arrow),
both copies carrying the fill and outline. The roll's clip keeps
`--menu-primary-roll-room` above and below the label so the outline is never
shaved, and the rolling copy waits `--menu-primary-roll-gap` below it. Under
reduced motion there is no roll; the fill still applies.

The primary-link sizes are measured from the Figma outlines: with the standard
-2% tracking, rendered glyph bounds match the frames (WHO WE ARE is 344×58 on
desktop and 296×50 on mobile). Do not tighten their tracking to fit; that makes
Boldonse glyphs collide.

**Viewport fit.** The menu never scrolls. `--menu-fit` is the viewport height
minus the fixed parts (top bar, secondary text lines and socials), divided by
the sum of the scalable sizes plus 8px of slack, capped at 1px. At or above the
frame heights everything matches Figma and the spare height opens between the
two blocks. Below them, every scalable size shrinks in proportion, so the stack
always sums to the viewport. Below 30rem tall on mobile, or 35rem from `md`,
the primary links and the secondary block sit side by side, and `--menu-fit`
sizes the primary links to the remaining height. Fitting the viewport takes
priority over the frames' exact proportions.

**Reveal.** The reveal is a clip, not an overlay: the popup's `clip-path` is a
circle centred on the menu trigger whose final radius reaches the farthest
viewport corner, so the whole duration is visible motion and the static menu is
only visible inside the circle. A single radius interpolates reliably; do not
animate between two sets of corner radii. Closing shrinks the circle back into
the trigger. Under reduced motion both are instant.

The decorative monograms are full-opacity Royal Blue and Jade assets in
`design-assets/figma/menu/`. They sit outside the menu's content so they stay
anchored to the viewport and bleed off its edges, at every size (mobile
301:1667 now shows them too). The filled Brothers mark hangs from the top edge
and the outlined Sisters mark rises from the bottom edge, so both are equally
in view whatever the viewport's height; each mark's size is capped by the
height, so the two never overlap (at most their boxes just touch, as in the
frames).

## Sticky hero

Every hero page uses `StickyHero` (`src/components/site/sticky-hero.tsx`).
The hero is a panel 85% of the viewport tall (`--sticky-hero-height`,
`round(85dvh, 1px)`) on every device, pinned with `position: sticky; top: 0`
while the rest of the page, passed as children, scrolls up over it. The
shorter height leaves a sliver of the next section (its wave and the top of
its content) in view at load (135px at 1440 x 900, 127px at 390 x 844), so
the hero reads as the start of a page rather than a whole screen. It is
rounded to whole pixels because the content after the hero, and every
section edge in it, starts at this height less the wave's peek; a
fractional edge lets a hairline of the hero show through. `fullHeight`
keeps the full viewport (`h-dvh`): the landing's video hero and the Store's
split use it. The About, Stories, NeighborNets, Support and Contact heroes (and any
new hero, such as the coming blog hero) take the default.

A short hero (the default) is finished for being in view whole:

- **The wave is its foot.** The content after it rises by its wave's
  `--*-hero-rise` instead of the peek: the band's share above the photo
  blob's lowest edge, measured from each blob (About 0.4617, Stories 0.30,
  NeighborNets 0.3538, Support 0.5794, landing 0.3996), plus 0.04 of the
  band, rounded to whole pixels. So every clear part of the wave lies over
  the photo, the photo ends on the wave's curve (never a straight cut), and
  the band's opaque rest runs on below the hero as part of the next
  section's sliver. The Support overlay clears the rise (not the peek), so
  its form never meets the wave; the hero grows a little where it must
  (683 at 1280 x 720, 925 on tablet).
- **A drifting wave** (`HeroWaveBand`, in `hero-wave.tsx`; every hero's
  wave, the landing's full-height one too): the
  same colours as Figma's (the Landing Pale band, Warm Snow below), in two
  layers: the Landing Pale cut to the photo's edge (static, moving with the
  page) and the Warm Snow below the pale edge (`HeroWaveDrift`), which
  rises `--hero-wave-drift-share` of the band's height (0.24) above its
  Figma place as the wave enters the viewport and settles back to it by
  the end of the hand-off (translate3d, paint-contained), so the band
  breathes as the page rises. It never sinks below its place: the pale
  edge dips to 98% of the band, and any drift down would push the pale
  shape past the band's foot, where the band's clip cuts it flat against
  the section's own background (a seam: the shape seems to slide under the
  section). The front overhangs the band's foot by more than it rises
  (0.30, clipped by the band), so its foot never lifts off the band's; and
  it rises less than the band's thinnest point (0.38 of its height or more
  on every hero), so Warm Snow never reaches the photo.
- **The hero dims as it is covered** (`StickyHeroTint`): an Obsidian layer
  over the whole hero whose opacity follows how much of it the page has
  covered, from none at load to `--sticky-hero-tint-max` (0.35) at 85%
  covered: it recedes, never goes black. Only its opacity changes; it
  takes no pointer events (the Support form stays usable).
- Reduced motion: the wave rests at Figma's place and the hero is not
  dimmed. Pass the media (a video or image with
  `stickyHeroMediaClassName`, so it covers) and the centred overlay content.

- The content after the hero begins with `HeroWave`, the bottom wave built
  from the Figma hero blobs (27:251 and 27:253): transparent above the photo
  edge so the hero shows through, the `landing-pale` band, then Warm Snow. It
  moves with the content, so it cannot misalign with the hero, and it rises
  over the pinned hero like a mask line. On the landing's full-height video
  hero it drifts as the short heroes' waves do (the same two layers, rise
  only, the same overhang); the hero itself keeps the peek, no rise and no
  dimming.
- `wave="neighbornets"` swaps in `NeighborNetsHeroWave`, the same build from
  the NeighborNets hero's own blob (Figma 301:2108 / 301:2118, one path:
  the pale band and the photo at 0.9486 of it, turned 9.31deg), with its own
  band height and the same peek share (`--neighbornets-hero-wave-height`,
  `--neighbornets-hero-peek`).
- `wave="stories"` swaps in `StoriesHeroWave`, the same build from the
  Stories hero's blob (Figma 402:3972 / 402:4389, one path: the pale band
  and the photo both full size, the photo 109 units higher, flipped
  upright), with its own band height and the same peek share
  (`--stories-hero-wave-height`: a 160-unit band, 4rem minimum;
  `--stories-hero-peek`).
- `wave="about"` swaps in `AboutHeroWave`, the same build from the About
  hero's blob (Figma 509:510 / 507:7, one path, vendored as
  `design-assets/figma/about/hero/shape.svg`: the pale band at full size and
  the photo at 0.957 of it, both turned 11.43deg), with its own band height
  and the same peek share (`--about-hero-wave-height`: a 150-unit band,
  3.75rem minimum; `--about-hero-peek`). Figma fills its pale band
  `#F3F0EE`, which has no token; it uses `landing-pale`, as every hero wave
  does. It is not in use: the About hero takes `wave="stories"` (a centred
  arch), because its own blob's left-to-right rise read as a repeat of the
  NeighborNets hero's.
- The About hero (`src/app/about/about-hero.tsx`; Figma 507:3 / 595:1782 /
  596:2493) is the Stories hero's build: the group with the YM flags,
  art-directed per breakpoint from the Figma image fill
  (`scripts/about-hero-assets.mjs`; each frame's crop matched against its
  render, with Figma's brightening of the fill applied, and rendered at the
  resolution its screens need: 2880 / 1536 / 1200 wide, Lanczos-enlarged
  1.40x / 1.26x / 1.83x from the 2051 / 1219 / 656 source pixels each frame
  shows, lightly sharpened, so the browser never stretches it), under a 25%
  Obsidian tint, with no film grain (by design: a clean photo), with "ROOTED LOCALLY. GROWING TOGETHER."
  (two lines from tablet; wrapping on phones, as in Figma) and its subline
  centred in the landing hero's type.
- The Support hero (`src/app/support/support-hero.tsx`; Figma 415:1573 /
  447:2198 / 447:2755): the sisters by the lake, art-directed per breakpoint
  from the Figma image fill (`scripts/support-hero-assets.mjs`: each frame's
  crop computed from Figma's own geometry, the fill's CROP transform in its
  blob vector, at the frame's aspect, rendered 2880 / 1536 / 1200 wide,
  Lanczos-enlarged 2.02x / 1.98x / 2.74x from the 1425 / 776 / 438 source
  pixels each frame shows), under Figma's 32% Obsidian tint, no film grain
  (Figma's noise is not baked, as on the About hero). `wave="support"`
  (`SupportHeroWave`: its own two blobs, Figma 442:1752, the photo, and
  442:1750, the pale band, each as Figma places it in the hero's BG frame,
  turned 0.265deg). The overlay holds the copy and the live Fundraise Up
  donation form: desktop, "YOUR SUPPORT / REACHES THE NEXT ONE"
  (`text-landing-display`) and its subline (`text-landing-hero-subtitle`,
  SemiBold, 16 below) in a 631 column at x 89, centred vertically on the
  box (both centred in the hero above the wave's rise),
  and the form's Warm Snow box (`p-4`, square, as Figma) at the right (112
  from the edge); tablet and phones stacked (72 / 36 apart) and centred, the
  copy (`text-mobile-display`, as the other heroes' tablets: Figma's 34px
  tablet heading has no token) above the box, the box centred under it. The box hugs
  the form and is the one visible frame: Fundraise Up's iframe is 100% of
  the width it is given, 286 to 376px (its cap, inline `!important`), 450
  tall, with its card 8px inside it, so the iframe sits in a window 12px
  smaller on every side (clipping any card border away) and the box is that
  window plus its padding, `max-w-96` (376 - 24 + 32): the iframe at its
  cap exactly fills it, and narrower screens narrow both. The form inside
  (fonts, colours, amounts, labels) is set in the Fundraise Up dashboard,
  not here. Its wave SVG takes no pointer events (the blobs' masked
  geometry would otherwise cover the form). It holds a form, so it uses
  `fit`.
- The Stories hero (`src/app/stories/stories-hero.tsx`; Figma 401:3520 /
  414:316 / 414:791) is the NeighborNets hero's build: the sisters with the
  YM letters, art-directed per breakpoint from the Figma image fill
  (`scripts/stories-hero-assets.mjs`; desktop from the blob's placement,
  tablet and mobile matched against the frames' renders), under the film
  grain and a 25% Obsidian tint, with "THIS IS YOUNG MUSLIMS" and "Real
  brothers and sisters, real stories." centred in the landing hero's type.
- **Film grain:** `GrainFilter` (`src/components/site/grain-filter.tsx`) is
  the entry screen's grain as a shared SVG filter: static fractal noise laid
  over the source as source + 0.24 x (noise - 0.5), so it speckles without
  shifting the average colour. The entry screen's wordmark and monograms and
  the NeighborNets and Stories hero photos (CSS `filter: url(#…)`) use it. It never
  animates, so reduced motion needs nothing. The About hero has no grain, by design.
- At load the wave's top hump peeks above the fold, as in the 1440 x 1024
  frame.
- Sticky rather than fixed: the footer Easter egg transforms the page
  wrapper, which would carry a fixed hero with it.
- `wave="none"`: no hero wave and no peek, for content after the hero that
  brings its own wavy top, clear above it (the Store page's closing CTA,
  `ClosingCta overHero`). Its cover sentinel goes after that content, not
  before it: the content is clear above its wavy edge, so the hero still
  shows there after the content's top has passed, and hiding it then would
  flash the page's Warm Snow through.
- `wave="contact"` swaps in `ContactHeroWave` (the Contact page): **drawn
  for the site, not from Figma** (the Contact frame reuses the Support
  hero's blobs). Two gentle swells across the width (crests near x 270 and
  1000, troughs near 640 and 1330; crest to trough about 58 of the band's
  160 units), an S-curve that reads apart from the other heroes' single
  arch or slope without being busy (a first, three-swell version was too
  wavy). Two edges, as the blobs give the others: the photo's curve and
  the pale edge, the same curve 30 units on and 70 lower, so the pale band
  is 63-70 thick (0.40 of the band or more, over the 0.24 drift) and dips
  to 92.5% of the band. Same build and mechanics as every other band
  (`HeroWaveBand`, rise-only drift, overhang), so no seam opens at the end
  of the hand-off. `--contact-hero-wave-height` (160/1440 of the width,
  4rem minimum, as the Stories band), `--contact-hero-peek`,
  `--contact-hero-rise` (0.4877 + 0.04 = 0.53). For Zain to review and
  tune: `CONTACT_PHOTO_EDGE` / `CONTACT_PALE_EDGE` in `hero-wave.tsx`.
- `wave="flat"`: no hero wave, no peek and no rise: the content after the
  hero is opaque from its top and meets it at a flat edge, flush (The
  Feed's listing). The hero still pins and dims (StickyHeroTint), and the
  cover sentinel goes first, as the content's top already covers it.
- `fit`: for an overlay too tall to pin on every screen (the Support
  hero's, which holds the donation form). The hero is at least
  `--sticky-hero-height` tall (its overlay too, so short overlays centre as
  every hero's do), grows to its overlay, and is pinned by its foot: `StickyHeroFit`
  measures it and writes its sticky `top`, `min(0, viewport − hero)` in px
  (again on every resize of the hero or the viewport, including iOS
  Safari's toolbar), and sizes the header's scrim marker to the hero. When
  it fits, it pins at the top like every other hero; taller, it scrolls
  until its foot (the form's) reaches the viewport's foot, pins there, and
  the page rises over it. Until measured (or without script) it is a plain
  section, so the form is never cut off.
- `holdThroughFooter`: for content after the hero shorter than the
  viewport (the Store page), the hero's root runs on under the footer (a
  block `--site-footer-height` tall, the footer's box, pulled back with a
  negative margin, so the layout is unchanged), so the hero stays pinned
  while the footer scrolls up too, instead of being released part-shown.
- Once the page has scrolled past the hero's wave the hero is fully covered,
  so `StickyHeroCover` hides it and pauses its videos until it comes back:
  pinned for the whole page, it would otherwise keep decoding and compositing
  a full-screen video behind everything. Its observer's root runs far below
  the viewport, so the state follows the real position after any jump too
  (a `scrollTo`, an anchor, back-to-top), not just a scroll across the edge.
- The header scrim is driven by an invisible marker the hero's height
  (`--sticky-hero-height`, or `100dvh` with `fullHeight`; `fit` sizes it to
  the hero) with `data-header-hero` that scrolls normally (the pinned hero is always in
  view, so it cannot be the sentinel).
- The scrim (`site-header.module.css`) is Deep Obsidian at 65% easing out to
  clear, reaching `--header-scrim-reach` (200%) of the header's height below
  its top: the alpha falls quickly, then tapers to zero before the layer's
  foot, so it fades into the page with no visible edge. (A straight 65% to 0
  ramp ending at the bar's foot read as a hard line there.)
- The media and wave are full-bleed; overlay content caps at the 1440 bound
  with the header's side padding.
- On short viewports the overlay title drops to `text-mobile-display` so it
  does not crowd under the header. `short:` is the project's one height-based
  variant, `@media (max-height: 30rem)` (480px). It catches landscape phones
  (about 360-430px tall) but not landscape tablets or laptops.

| Token                                                                                                        | Value                                                 | Use                                                                                                                                                                              |
| ------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `--sticky-hero-height`                                                                                       | `round(85dvh, 1px)`                                   | The hero's height (and its scrim marker's); `fullHeight` heroes use `100dvh`                                                                                                     |
| `--sticky-hero-tint-max`                                                                                     | 0.35                                                  | A short hero's deepest dimming as the page covers it (StickyHeroTint)                                                                                                            |
| `--hero-wave-drift-share`                                                                                    | 0.24                                                  | A short hero's wave front drift, as a share of its band's height                                                                                                                 |
| `--hero-rise`, `--neighbornets-hero-rise`, `--stories-hero-rise`, `--about-hero-rise`, `--support-hero-rise` | the band x 0.44 / 0.39 / 0.34 / 0.50 / 0.62, whole px | How far a short hero's following content rises over it                                                                                                                           |
| `--hero-wave-height`                                                                                         | `max(6rem, 16.944vw)`                                 | The wave band: 244 of 1440 units, with a 6rem minimum so it stays a proper wave on phones                                                                                        |
| `--hero-peek`                                                                                                | 15.57% of the band                                    | How much of the band shows above the fold at load (38 of 244 units)                                                                                                              |
| `--neighbornets-hero-wave-height` / `--neighbornets-hero-peek`                                               | `max(5rem, 13.889vw)` / 15.57% of the band            | The NeighborNets hero's wave band (200 of 1440 units; the landing's 6rem minimum in proportion) and its peek                                                                     |
| `--support-hero-wave-height` / `--support-hero-peek`                                                         | `max(5.75rem, 16.181vw)` / 18.88% of the band         | The Support hero's wave band (233 of 1440 units; the landing's 6rem minimum in proportion) and its peek (44 units, Figma's own: the photo's edge rises 40 above the hero's foot) |

Both are rounded to whole pixels. Every section edge below the hero sits over
the pinned hero, and an edge on a fractional pixel lets a hairline of it show
through.

## Standard button

`StandardButton` (`src/components/ui/standard-button.tsx`) is the site's
standard page button, a link: `<StandardButton href="/about" label="Who We
Are" />`. Use it for in-page calls to action everywhere except the header
CTAs and the end-of-page CTA sections, which keep their own styles. Pass
`className` for placement; other link props pass through.

- **Width:** full width on mobile (label and arrow centred), for a bigger
  tap target and a clean stacked layout; from `md` it sizes to its label.
- **Resting (Figma 545:938):** a `text-nav` Figtree Bold label in Obsidian, an
  ↗ arrow in a Royal square, and a 2px Royal underline. It is `px-6`, with
  `pt-4 pb-4.5` so the underline sits inside the 51px height, and `gap-2.5`.
- **Hover and keyboard focus (Figma 544:654):** one orchestrated animation.
  The underline rises into a full Royal fill as the text turns Warm Snow.
  Riding on it, the label rolls (`.ym-cta-roll`) and the arrow launches up
  and to the right (`.ym-cta-arrow--diagonal`, as on the Donate button). The
  arrow's square is the same Royal as the fill, so it merges into it. All
  four share one easing and duration; the roll and launch start just after
  the fill, so the fill leads.
- **Reduced motion:** hover and focus switch straight to the filled state,
  with no fill rise, roll or launch.
- **Dark tone (`tone="dark"`, Figma 246:124):** for dark backgrounds such as
  photos under a dark overlay. Resting: Warm Snow text and 2px underline, the
  ↗ arrow in Obsidian on a Warm Snow square. Hover and focus: a Warm Snow
  fill rises and the text turns Obsidian; the square merges into the fill.
  Same mechanics, timing and reduced-motion behaviour as the default `light`
  tone. Used by the principles section's "Learn more" buttons, and by the
  stories snippet's "View the full story" on dark colours.
- **Outline tone (`tone="outline"`, Figma 456:3923):** a Warm Snow box on
  a photo (the Feed hero's "Read article"). Resting: Warm Snow text and a
  1px Warm Snow border, `py-4`, and a → arrow (`arrow_forward`, 18px) on no
  square. Hover and focus: a Warm Snow fill rises from the foot (no
  underline to seed it) as the text turns Obsidian, the label rolls and the
  arrow slides on to the right (`.ym-cta-arrow--horizontal`). Same timing
  and reduced-motion behaviour.
- **Static (`StandardButtonStatic`):** for something not yet available
  (the Store page's "Coming soon"): the label and its resting underline in
  the tone's colours, as text (`<p>`), no arrow; never focusable, clickable,
  filled or rolled. `srLabel` gives screen readers the whole statement.
- **Outline ink (`tone="outline-ink"`, with `direction="back"`):** a Feed
  article's "The Feed" (Figma 706:226): the outline tone's box in Obsidian
  on Warm Snow, a chevron-left before the label; an Obsidian fill rises on
  hover and focus as the text and chevron turn Warm Snow.
- **Back link (`direction="back"`, with `tone="ink"`):** the story pages'
  "All Stories". A chevron-left (`chevron_left`) before the label, on no
  square; Obsidian text, chevron and 2px underline. Hover and focus: the
  underline rises into an Obsidian fill (`tone="ink"`) as the text and
  chevron turn Warm Snow, the label rolling and the chevron rolling out to
  the left as its copy enters from the right (`.ym-cta-arrow--back`). Same
  timing and reduced-motion behaviour; its own width (`className="w-auto"`)
  at every size.
- The hover is CSS only, so the component is a Server Component.
- **`StandardSubmitButton`**: the same button as a form's submit
  `<button>` (the Contact form's "Submit", Figma 710:1384), light tone,
  with a → arrow on its Royal square rolling through horizontally
  (`.ym-cta-arrow--horizontal`). While disabled (the form sending) it
  rests filled, with the wait cursor.

| Token                                   | Value                            | Use                                                                     |
| --------------------------------------- | -------------------------------- | ----------------------------------------------------------------------- |
| `--duration-standard-button`            | 360ms                            | The fill rising and the colour change; also the roll and launch         |
| `--duration-standard-button-swap-delay` | 40ms                             | How long after the fill starts the roll and launch begin                |
| `--ease-standard-button`                | `cubic-bezier(0.22, 1, 0.36, 1)` | The one easing for the whole hover: quick start, soft settle, no bounce |
| `--standard-button-underline`           | 0.125rem                         | The resting underline, which grows into the fill                        |

## Fields

Every text field on the site (the Contact form's name, email and message,
The Feed's search, the NeighborNets search) sits on one shared line,
`fieldLine` (`src/components/ui/field-line.ts`, `field-line.module.css`),
put on the box that holds the input. Both lines are the standard button's
underline weight (`--standard-button-underline`, 2px):

- **At rest (empty, unfocused):** a grey line, Obsidian at 64%
  (`before:bg-brand-obsidian/64`), and the placeholder (the field's label
  text) in the same grey (`fieldText`, on the input): about 5.3:1 on Warm
  Snow, so it reads comfortably while staying clearly lighter than the
  focused Obsidian.
- **On focus** (focus within the box): an Obsidian line grows over it from
  the centre out to both edges on the standard button's timing
  (`--duration-standard-button`, `--ease-standard-button`): a `scaleX`
  transform from the centre on its own pseudo-element, composited; it
  the placeholder turns Obsidian while focused.
- **Filled (has a value, unfocused):** the Obsidian line stays (a
  completed field), read from `:placeholder-shown`, so every field on the
  line needs a placeholder (each has one: its visible label). Emptied and
  unfocused, it shrinks back to the centre. Obsidian over the light grey is an obvious change (the
  earlier Royal sweep over Obsidian was too subtle).
- **Reduced motion:** the Obsidian line switches on and off at once.
- **Errors** (the Contact form): "* This field is required" under the
  field, `text-article-meta` SemiBold in `system-danger`.
- The FRU donation form is a third-party iframe and keeps its own fields.

## Text reveal

Every section below the hero wraps its text in `TextReveal`
(`src/components/site/text-reveal.tsx`). When the text scrolls into view, its
lines fade in and rise into place one after another, once. It is not
re-triggered.

- Wrap a heading, a paragraph, or a block holding both. The stagger then runs
  through the heading's lines into the body's. Lines are measured when the
  reveal starts, so they follow however the text wraps at that width.
- Spread `textRevealUnit` (from `text-reveal-unit.ts`, importable by Server
  Components) on a link or button inside the block to reveal it
  whole, as one more line.
- The reveal starts when the text's top is 15% up from the bottom of the
  viewport. Text that is already above the viewport (skipped by a jump) is
  revealed too.
- Under reduced motion, and before JavaScript runs, the text is shown in
  place.

| Token                            | Value                            | Use                                    |
| -------------------------------- | -------------------------------- | -------------------------------------- |
| `--duration-text-reveal`         | 700ms                            | Each line's fade and rise              |
| `--duration-text-reveal-stagger` | 90ms                             | Delay between one line and the next    |
| `--text-reveal-rise`             | 1.25rem                          | How far below its place a line starts  |
| `--ease-text-reveal`             | `cubic-bezier(0.22, 1, 0.36, 1)` | The menu's gentle deceleration, reused |

## Belonging section

The landing page's second section, "More than a program" (Figma 37:19, tablet
279:150, mobile 294:1078). It is built in
`src/app/landing/belonging-section.tsx`, and it rides up over the hero behind
the hero wave.

- The copy (`text-mobile-section` / `text-landing-section` in Jade,
  `text-body` / `text-landing-copy` in Obsidian, and the "Who We Are" link) is
  centred in a stage, inside an oval ring of 20 faces (Figma 37:37).
- The ring is one SVG drawn in Figma's desktop units and scaled by
  `--belonging-ring-width`, so every breakpoint shows the same full ring. On
  tablet and mobile it is wider than the screen and bleeds off both sides:
  you see its top and bottom arcs around the copy. This is intended.
- The faces are spaced evenly along an oval fitted to the Figma face
  centres: centre (742.6, 859.6), radii 951 x 414.6, tilted -19.7 degrees.
  They are drawn at 84% of their Figma size, so they don't touch.
- **Motion, in two phases.**
  - **Stream-in (time-based, once per page load).** When the section
    scrolls into view, the faces enter one after another from beyond the
    viewport's right edge and sweep along the oval into place, like beads
    threading onto it: top-arc faces along the top, bottom-arc faces along
    the bottom, farthest first so none pass each other. Each fades in as it
    comes. Where each enters depends on the screen: just past the right edge
    on its arc, or, when the whole oval fits on screen, from beyond its right
    end. Durations scale with on-screen path length (paced by the longest
    path at 1440px), so the stream moves at the same pace on every width. It plays to the end on its own timeline, whatever the scroll does,
    and scrolling back up never replays it. Scrolling does not rotate the
    ring until it has finished.
  - **Drift (scroll-linked).** From the moment the stream-in ends, the ring
    drifts gently around the oval: counter-clockwise as the page scrolls
    down, clockwise as it scrolls up. The drift is measured from the scroll
    position at that moment, so it starts at zero and the faces continue
    from exactly where the stream-in left them.
  - Under reduced motion the faces simply sit in place.
- The waves into the next (Obsidian) section, Figma 165:1221 and 165:1223,
  are drawn by that section as its wavy top edge (see "Show you section"),
  over the band at the foot of this one, so the dark blob's outline can drift
  as one shape. They keep Figma's size up to 1440px wide and scale with the
  width beyond, so they always reach both edges.

Mobile values first; tablet from `md`, desktop from `xl`:

| Token                                | Mobile / tablet / desktop                      | Use                                                                                                                                                                                                                                                                |
| ------------------------------------ | ---------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `--belonging-ring-width`             | 109.696 / 116.811 / 143.75rem                  | The ring SVG (2300 Figma units) at scale 0.7631 / 0.8126 / 1                                                                                                                                                                                                       |
| `--belonging-stage-height`           | 60.9375 / 62.8125 / 77.8125rem                 | The area the ring and copy are centred in (twice the hero wave's bottom to the copy's centre); on phones trimmed from 1121 to 975, the empty margin the faces never reach across the drift (they keep 16 / 24 clear); tablet and desktop have none to spare (1-16) |
| `--belonging-wave-band`              | 8.75 / 14.9375 / 17.25rem (24.4375 above 1920) | The band the next section's top edge is drawn over: 0.6 of Figma's 233 / 398 / 460, as the show-you blob is flattened (0.85 of 460 above 1920)                                                                                                                     |
| `--duration-belonging-swirl`         | 1400ms                                         | Each face's stream-in. The longest path at 1440px takes this, which sets the pace; a longer on-screen path (wider screens) takes proportionally longer at that pace, shorter ones take 1400ms                                                                      |
| `--duration-belonging-swirl-fade`    | 700ms                                          | Each face's fade-in, over the first half of its stream-in                                                                                                                                                                                                          |
| `--duration-belonging-swirl-stagger` | 60ms                                           | Delay between one face's stream-in and the next (about 2.5s in all at 1440: 1.4s + 19 x 60ms; a little longer on wide screens)                                                                                                                                     |
| `--ease-belonging-swirl`             | `cubic-bezier(0.3, 0.6, 0.25, 1)`              | Each face's stream-in: already moving as it enters (about twice its average speed), settling softly                                                                                                                                                                |
| `--belonging-ring-drift`             | 36deg                                          | The ring's drift across the section's whole scroll, starting from zero at the handoff                                                                                                                                                                              |

## Show you section

The landing page's dark "show you" section (Figma 53:73, tablet 279:208,
mobile 294:1136), built in `src/app/landing/show-you-section.tsx`: the
warm-to-dark handoff and the page's first deliberate parallax moment.

- **The dark blob.** One contained organic shape: the section's Obsidian
  body plus a top cap and a bottom cap whose contours are traced from Figma's
  waves around the section (top: 165:1221 Landing Twilight, 165:1223
  Obsidian; bottom: 165:1225, 165:1227), each Obsidian contour with its
  Twilight rim behind it. The contours are generated into
  `src/app/landing/show-you-blob.ts` by `scripts/blob-contours.mjs` (`bun run
generate:show-you-blob`; edit the script, not its output; reference renders `blob-top.svg` and
  `blob-bottom.svg` in `design-assets/figma/landing-2026/show-you/`): each
  shape's outer edge across the full width, so no notch, lobe or straight
  edge shows at any width. The contours follow Figma exactly, including the bottom shape curving back into the section at the far left (visible on 1440px+ screens), where the Twilight rim shows through. **Flattened:** the site draws Figma's outlines at 0.6 of their depth (`BLOB_FLATTEN`; every distance from the section's edge, the overlaps and the drift scaled together, so every overlap check holds and is re-run at that scale): the top crest 178 (Figma 297), the bottom hang 184 (306). Above 1920 wide, where the caps scale with the width, a second set at 0.85 (`BLOB_WIDE_FLATTEN`): at 0.6 the top wave's far-left crest read as a level 205-210px shelf at 2560 (gone from 0.8). Each Obsidian cap reaches 84 units back into the section (119 in the wide set), the top rim 38 and the bottom rim 84 (sized by the script for that curve-back and the drift; the bottom rim needs all 84), more than they ever move, so no straight inner edge shows. The generator refuses a contour with a vertical jump or a flattened shelf near either side, and `bun run test:show-you` (against a running server, like `test:footer`) checks the rendered blob at five widths through the whole scroll for straight vertical and horizontal edges, squared corners and page overflow. Its corner check reads each column's boundary along one curve only: a reading that jumps more than 40px (to another wave, which the flattened blob's shorter section brings into the same frame) or a flat run on the frame's own edge is not a corner; its thresholds are unchanged, and it still fails the 0.6 shelf at 2560, removed caps, caps lifted off the section and a synthetic shelf corner. The section sits above its neighbours (`z-20`) so
  the caps can overlap them, and clips sideways only. Each cap keeps Figma's
  size up to 1440px wide and scales with the width beyond.
- **"But it's easier to just show you."** Figtree ExtraBold in Warm Snow,
  `text-mobile-section` / `text-landing-section` (tablet uses the desktop
  role; its frame's 36px has no token), wrapped in `TextReveal`.
- **Background lettering.** Three rows of BROTHERHOOD. SISTERHOOD. COMMUNITY
  SERVICE. TARBIYYAH., from Figma's vector rows: solid Warm Snow, outlined
  (a 1.5px Warm Snow line outside the letters), solid. Each row repeats one
  four-phrase tile (`design-assets/figma/landing-2026/show-you/`) so it never
  shows an end, and bleeds off both sides. On desktop the rows start 143px
  below the card's top, behind its middle; on phones and tablet the top row
  tucks under the card's bottom edge, 17 / 29.5px up it, as in Figma. There
  they hang from the section's foot (the card's bottom is the foot padding,
  168 / 216px, up), the last row ending 42px above it, so they keep Figma's
  overlap however tall the full-width phone card grows.
- **The highlight-reel card** (`show-you-reel.tsx`): the Figma photo under a
  40% Obsidian overlay, the `play_arrow` Material Symbol (66px, 100px on
  desktop), "2 MIN WATCH" (the reel runs 1:55; `text-xs`, `text-body` on desktop) and "Young
  Muslims Highlight Reel" (`text-landing-copy` / `text-lead` /
  `text-mobile-display`, the 32px role). Landscape on tablet and desktop,
  portrait on mobile; on desktop it sits 200px right of centre, as in Figma; from `2xl` (1536px) it centres, with the stage spanning the viewport, per the approved wide-screen layout that `test:responsive` checks.
  With a fine pointer it grows slightly on hover and a PLAY label follows the
  pointer (standing in for it). A click plays the reel in place, with sound
  and the browser's own controls; from then on the hover effects stop.
  Playing, the card is a frosted-glass frame: the 16:9 reel is contained in
  it, and where it leaves bands (about 127px above and below on mobile's
  portrait card, 23px on tablet, 30px on desktop) the lettering behind shows
  through gently blurred but still legible (`backdrop-blur-show-reel`, 3px;
  20px and even 6px smeared the 39-60px lettering past reading) under a 40% Landing
  Twilight tint (`bg-show-reel-glass`), never cut off at the card's edge.
  Without `backdrop-filter` support the denser 90% tint
  (`bg-show-reel-glass-fallback`) covers it instead. The blur only exists
  while the reel plays (before that the photo covers the card), and only
  re-renders as the lettering drifts with scroll; profiled at the display's
  full frame rate (120fps here, no frame over 20ms) on mobile (4x CPU
  throttle), tablet (2x) and desktop.
- **Parallax**, from one scroll-linked value across the section's scroll,
  written straight to GPU-composited transforms (`translate3d` on HTML
  layers; no per-frame CSS transitions, since Lenis already smooths the
  scroll). The blob breathes outward from its Figma shape: its top edge rises
  over the first half of the scroll (while it is on screen) and its bottom
  edge falls over the second half, the Twilight rims half as much again, so
  the shape visibly grows as it passes and shrinks back on the way up. The
  edges only move outward, so the outline never dips into the section. The
  marquee rows drift in opposite directions (top and bottom left as the page
  scrolls down, middle right), reaching their Figma places when the section
  is centred, each offset snapped to whole device pixels. The outlined
  middle row is `marquee-row-outline-clip.svg` (built by
  `scripts/marquee-outline-clip.mjs`): Figma's outside-only Warm Snow
  stroke under a clip path instead of a `<mask>`, which WebKit rasterised
  soft at DPR 3 while the plain-path rows stayed sharp. It is set to
  `preserveAspectRatio="none"` like the solid rows: with the default, WebKit
  drew it narrower than its box on phones, tripling the "TARBIYYAH." to
  "BROTHERHOOD" gap where the row repeats.
- **Height.** Content-driven: heading top / gap to card / space under it are
  51 / 67 / 168 on mobile, 51 / 137 / 216 on tablet and 120 / 108 / 120 on
  desktop, giving a 755 / 848 / 925px section (Figma's frames were 808 / 894
  / 1087, with dead dark space above the heading and below the card).
- **Reduced motion:** no parallax (everything at its Figma place), no hover
  growth, no PLAY label.

Spacing uses Tailwind's spacing scale; mobile values first, tablet from `md`,
desktop from `xl`:

| Token                                                                                            | Value                                              | Use                                                                                                                                                                                                                                                                         |
| ------------------------------------------------------------------------------------------------ | -------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `--show-marquee-row-height`                                                                      | 2.4593 / 3.4996 / 3.7599rem                        | One lettering row (39.35 / 55.99 / 60.16 Figma units); spacing and offsets scale with it                                                                                                                                                                                    |
| `--show-marquee-drift`                                                                           | 6                                                  | Each row's drift in row heights across the section (half either side of rest): 361 / 336 / 236px                                                                                                                                                                            |
| `--spacing-show-marquee-top` / `-row-gap` / `-first-offset` / `-second-offset` / `-third-offset` | 23.829 / 1.372 / 27.698 / 42.131 / 1.617rem        | Unused: theme spacing from an earlier marquee layout, superseded by the module's row-height-based placement (`--show-marquee-row-height`). Candidates for removal                                                                                                           |
| `--show-edge-drift`                                                                              | 4.125rem (5.84375rem above 1920)                   | How far the blob's top edge rises and bottom edge falls (66px each: Figma's 110 at 0.6; 93.5 in the wide set); the rims move 1.5x (99px). Keep EDGE_DRIFT in scripts/blob-contours.mjs in step: it sizes the overlaps and refuses to generate if a straight edge could show |
| `--ease-show-you`                                                                                | `cubic-bezier(0.22, 1, 0.36, 1)`                   | The card's hover growth and the PLAY label's follow                                                                                                                                                                                                                         |
| `--show-reel-hover-scale`                                                                        | 1.025                                              | The card's growth on hover, before it is played                                                                                                                                                                                                                             |
| `--duration-show-reel-hover`                                                                     | 450ms                                              | The card's hover growth                                                                                                                                                                                                                                                     |
| `--duration-show-reel-follow`                                                                    | 160ms                                              | How far the PLAY label trails the pointer                                                                                                                                                                                                                                   |
| `--color-show-reel-glass` / `--color-show-reel-glass-fallback`                                   | Landing Twilight at 40% / 90%                      | The playing reel's frosted frame tint, and its denser stand-in where `backdrop-filter` is unsupported                                                                                                                                                                       |
| `--blur-show-reel`                                                                               | 0.1875rem                                          | The playing reel's frame blur (3px): softens the lettering behind its letterbox bands but keeps it legible                                                                                                                                                                  |
| `--aspect-show-reel` / `--aspect-show-reel-portrait`                                             | 833 / 529, 296 / 397                               | The card's shape: landscape (tablet, desktop) and portrait (mobile)                                                                                                                                                                                                         |
| `--show-blob-top-height` / `--show-blob-bottom-height`                                           | 22.5rem / 19.5rem (31.875 / 27.625 above 1920)     | The drawn caps (360 and 312 units, Figma's 600 and 520 at 0.6, including the overlap), 1:1 up to 1440px wide                                                                                                                                                                |
| `--show-blob-overlap` / `--show-blob-overlap-share`                                              | 5.25rem / 5.8333% (7.4375rem / 8.2639% above 1920) | How far each Obsidian cap reaches back into the section (84 units; its share of the width once the caps scale)                                                                                                                                                              |

The video files and how they are encoded are in
`design-assets/video-source/README.md`.

## About generation

The About page's "A generation to believe in" section, under the hero
(Figma 507:33, tablet 595:1963, mobile 596:2628), built in
`src/app/about/generation-section.tsx` (server) and
`generation-drift.tsx` (client: the motion only).

- **Surface:** Warm Snow, the first section after the About hero's wave.
- **Text:** "A generation to believe in." (Figtree ExtraBold,
  `text-mobile-section` / `text-landing-section`) and its subline (Figtree
  Medium, `text-body` / `text-article-title` / `text-landing-copy`, 544
  wide), centred, obsidian, in `TextReveal`. Content caps at 1440.
- **Blob photos:** two rows of four group photos, each in its own organic
  shape (Figma's vectors and image fills, rebuilt at 3x by
  `scripts/about-generation-assets.mjs` into
  `design-assets/figma/about/generation/`, since Figma's exports clip the
  shapes that bleed off the frame), under the film grain (`GrainFilter`,
  Figma's 24% noise). A row is one `--generation-row-height` tall, its
  photos half a row apart, repeated three times so it never shows an end,
  and bleeds off both sides; its Figma copy sits at the Figma places when
  the section is centred. `509:592`'s source is only 800 x 550: its blob is
  enlarged about 1.6x at 3x and would gain from a larger original.
- **Scroll-linked drift** (the show-you lettering's mechanic): one value
  across the section's scroll, written straight to `translate3d`, no CSS
  transitions (Lenis already smooths the scroll), so the rows move only
  while the page scrolls. The top row drifts left as the page scrolls down,
  the bottom row right, `--generation-drift` (1.5) row heights in all: 238 /
  363 / 444px, half either side of rest. Each photo also grows in once as
  it enters view (the shared shape motion, as the landing's blog cards).
- **Rhythm** (top / row to text / text to row / bottom): mobile 73 / 73 / 73
  / 95, tablet 129 / 129 / 129 / 110, desktop 90 / 90 / 90 / 116.
- **Reduced motion:** no drift (rows at their Figma places), no entrance.

| Token                                                                                    | Value                                                      | Use                                                                                                       |
| ---------------------------------------------------------------------------------------- | ---------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| `--generation-row-height`                                                                | 9.91205 / 15.11784 / 18.5rem                               | One row (158.59 / 241.89 / 296 Figma units); photo widths, gap and starts scale with it                   |
| `--generation-top-start` / `--generation-bottom-start`                                   | -9.4637 / -9.5509 / -8.9155 and -8.6542 / -9.132 / -8.4966 | Each row's start in row heights from the section's centre: its first Figma photo, one repeat further left |
| `--generation-drift`                                                                     | 1.5                                                        | Each row's scroll-linked travel in row heights (half either side of rest)                                 |
| `--duration-generation-blob` / `--generation-blob-from-scale` / `--ease-generation-blob` | the street card's 900ms / 0.92 / `--ease-street`           | The photos' entrance                                                                                      |

## About mission and vision

The About page's mission and vision (Figma 507:402, tablet 717:2363, mobile
717:2397; the tighter redesign), under "A generation to believe in", built
in `src/app/about/mission-vision-section.tsx` (server), with
`mission-vision-motion.tsx` (client: the photo's cursor drift only).

- **Colour:** Landing Cyan (`bg-landing-cyan`, Figma's `#23B8C0`), its text
  Obsidian (`text-brand-obsidian`), as in Figma: 7.33:1 on the cyan. (The
  first cut of the redesign had Warm Snow text, 2.32:1.)
- **Content:** YM's official mission and vision, verbatim. Each block: its
  label ("Our mission" / "Our vision", Figtree Bold, `text-lead` /
  `text-card-title` / `text-mobile-display`: Figma's 24 / 28 / 32), the
  statement (Figtree Medium, `text-body` / `text-article-title` /
  `text-landing-copy`) 32 below it, and its `StandardButton` ("Support us"
  → /support, "Our stories" → /stories) 32 below that, full width on
  phones.
- **Layout:** desktop, the photo on the left (687 wide at most, 9 in,
  standing on the section's foot; below 1440 it shrinks so the text keeps
  its column) and the two blocks stacked on the right in 568, 96 from the
  photo and 80 from the edge, 161 from the top and the foot, 63 apart.
  Tablet: the blocks stacked at the top (the label in 184 beside the
  statement, 32 apart; 68 between blocks, 64 from the top), the photo 523
  wide under them, 79 below, round the centre (12 left of it, as in Figma),
  its foot clipped 8 by the section. Phones: label over statement, the
  blocks 80 apart, the photo 412 wide (wider than the screen, centred) 122
  below, on the foot. Content caps at 1440; the section clips.
- **Photo:** the sisters' group hug, cut out
  (`design-assets/figma/about/mission/group.webp`, built by
  `scripts/about-mission-assets.mjs` from Figma's 3x export of 717:2341,
  whose image adjustments, 6% Landing Cyan tint and grain it keeps, with
  the source cut-out's alpha). One crop for every frame.
- **Shapes:** two copies of one organic blob behind the photo (and under
  the text): the bigger in `about-mission-shape` (`#24BEC7`), the smaller in
  `about-mission-shape-bright` (`#1DC7D0`), two section colours approved for
  this redesign. Placed from the photo's top left at the frames' offsets
  and sizes (desktop 1141 / 815 at -195, -130 and -32, 28; tablet 867 / 619
  at -147, -99 and -23, 22; phones 815 / 581 at -178, -171 and -61, -58).
- **Buttons:** the site's `StandardButton` (light: Obsidian, 7.33:1 on
  the cyan), not Figma's flat Royal block: it is the standard in-page CTA
  everywhere. It is 2px taller than Figma's button (51 vs 49).
- **Motion:** each block is a `TextReveal`, its button revealed whole. The
  two shapes drift clearly with the scroll (each its own `ScrollDrift`
  layer, promoted and paint-contained): half the drift up as they enter,
  half down as they leave, the brighter, front one further, so they part
  as they pass. With a fine pointer, while the section is on screen, the
  photo trails the cursor slightly (the shared `trackPointerDrift`, read
  once a frame, eased by a compositor transition): sideways only, as it
  stands on the section's foot. Nothing follows a touch; under reduced
  motion nothing moves.

| Token                                | Value                     | Use                                        |
| ------------------------------------ | ------------------------- | ------------------------------------------ |
| `--about-mission-shape-drift`        | 6rem / 8rem from desktop  | The bigger shape's scroll drift (total)    |
| `--about-mission-shape-bright-drift` | 9rem / 12rem from desktop | The brighter shape's scroll drift (total)  |
| `--about-mission-pointer-drift`      | 0.75rem                   | The photo's cursor drift, at screen's edge |
| `--duration-about-mission-pointer`   | the Everywhere pointer's  | Its easing transition                      |
| `--ease-about-mission-pointer`       | the Everywhere entrance's | Its easing                                 |

- **Changed from the earlier design:** it was Obsidian text on Warm Snow
  (transparent, stacked over the next section's pale shape), each row the
  label and the statement in two equal columns, with no photo; now 831
  tall on desktop, as the frame.

## About built by the youth

The About page's "Built by the youth. Run by the youth." section (Figma
529:233, tablet 595:1993, mobile 596:2662), under Mission & Vision, built in
`src/app/about/youth-section.tsx` (server) and `youth-motion.tsx` (client:
the motion only).

- **Background:** Warm Snow. The redesign dropped the pale organic shape
  (534:315) that rose behind Mission & Vision, and its scroll drift.
- **Copy:** the heading (Figtree ExtraBold, `text-mobile-section` /
  `text-landing-section`) and the three verbatim paragraphs (Figtree Medium,
  `text-body` / `text-article-title` / `text-landing-copy`, a line apart),
  centred in 784 / 640 / 296, in `TextReveal`.
- **Faces:** eight portraits in organic shapes on desktop (six on tablet and
  phones: the two beside the text drop, as in Figma), from Figma's own 3x
  exports cut out by each shape's path (`scripts/about-youth-assets.mjs`,
  into `design-assets/figma/about/youth/`). Placed at the frames' boxes
  from the nearer side (or the centre); the lower ones from the section's
  foot, so they keep their distance from the text however it wraps. On
  desktop the bearded brother beside the paragraph is placed from the
  centre (448 right of it, Figma's), not the edge, and the sister in the
  patterned hijab opposite sits 42 in (Figma's 51 less 9), so neither meets
  the text, across the cursor drift, at any width down to 1280 (swept
  every 10px from 360 to 1920: no face meets a line of the text, the
  closest 5px at 1280; none is cut off, but for the bearded brother's
  right 7px at 1280, none from 1294).
- **Motion** (all compositor transforms):
  - Each face grows in from `--youth-face-from-scale` as it fades in, one
    `--duration-youth-face-stagger` after the last (the shared shape
    entrance), and, with a fine pointer, its pointer layer trails the
    cursor by `--youth-pointer-drift` x its depth (0.7-1.2), eased by
    `--duration-youth-pointer` (the shared cursor drift, as the Everywhere
    section's shapes). Nothing follows a touch.
- **Rhythm:** text top / foot 357 / 324 (phones), 385 / 384 (tablet), 403 /
  390 (desktop), the redesigned frames' own (1149 / 1092 / 1121 tall); the
  faces sit in that space. (Before: 350 / 404, 422 / 476, 380 / 586, with
  the pale shape; the desktop faces all sat 23 higher, and on tablet and
  phones the faces sat further from the text.)
- **Reduced motion:** the faces simply present, the text instant.

| Token                                                                     | Value                                                           | Use                                    |
| ------------------------------------------------------------------------- | --------------------------------------------------------------- | -------------------------------------- |
| `--duration-youth-face` / `--youth-face-from-scale` / `--ease-youth-face` | the Everywhere shapes' 900ms / 0.92 / `--ease-everywhere-enter` | The faces' entrance                    |
| `--duration-youth-face-stagger`                                           | the Everywhere stats' 140ms                                     | Between faces entering together        |
| `--youth-pointer-drift` / `--duration-youth-pointer`                      | the Everywhere shapes' 0.875rem / 700ms                         | The faces' cursor drift and its easing |

## About leadership

The About page's leadership section (Figma 530:273, tablet 595:2007, mobile
596:2674), under "Built by the youth", built in
`src/app/about/leadership-section.tsx` (server) and `leadership-panel.tsx`
(client: the swaps only).

- **Content:** three groups of YM's copy, verbatim, each a heading (Figtree
  Bold, `text-lead` / `text-card-title` / `text-mobile-display`: 24 / 28 / 32) and a paragraph 16 below (Figtree Medium, `text-body` /
  `text-article-title` / `text-landing-copy`), Obsidian, in `TextReveal`.
  Each has a photo: the brothers by the lake, the sisters in YMC vests, the
  brothers with the award.
- **Tablet and desktop:** two halves. The left is a full-height (`h-dvh`)
  panel, `position: sticky` (not fixed: the footer's Easter egg transforms
  the page), pinned while the section scrolls by. The right holds the three
  groups, a viewport tall each, the text centred in it (inset 80 from the
  middle on desktop, 458 wide; 58 and 262 on tablet). The last group's
  block is `--leadership-hold` (75dvh) taller, its text in a viewport-tall
  box pinned at the top, so once the last photo arrives it and its text
  hold together for that much scroll before the section releases: 3.75
  viewports of scroll in all (3375px on a 900px screen).
- **The swap:** the panel stacks the photos, each in a `BlobReveal` layer
  run in reverse (uncovered to covering, `origin="top"`, so it rises from
  the bottom as the page scrolls up). The moment a group's text first
  enters the viewport from the bottom (its top edge crossing the bottom
  edge, moved by `--leadership-trigger-offset`, 0), its photo sweeps in
  over the last behind an organic edge; scrolling back, once that text has
  left below the bottom edge again, it sweeps out, uncovering the one
  before. The triggers come a viewport apart (each group's text is centred
  in its viewport-tall block), photo 1 while the section is still coming
  in (the panel is pinned from the section's top). Both ways run at this
  section's slower, gentler pace (`--duration-leadership-reveal`, 1400ms,
  and `--ease-leadership-reveal`, set on the panel's layers only; the
  global BlobReveal timing is unchanged), and every sweep takes a random
  curated shape, never the same as the sweep before it. Watched by one
  IntersectionObserver over the viewport (a group counts once its text is
  in view or above it, and photos follow the groups in order), so nothing
  runs per scroll frame; only the masks animate. With the earliest
  trigger, the last photo stays pinned with its text for 1231px on a 900px
  desktop (its arrival to the section's release, including the
  `--leadership-hold`).
- **Phones:** Figma's stacked banners: each photo full width (360 x 483 in
  the frame), its text 40 below, the next photo 64 below that; nothing pins
  or swaps.
- **Photos:** art-directed per frame from the Figma fills
  (`scripts/about-leadership-assets.mjs`, into
  `design-assets/figma/about/leadership/`), rendered at the size the
  screens need (desktop 1440 x 2048, tablet 768 x 2048, mobile 1080 x 1449)
  with Lanczos and light sharpening, with Figma's grain baked in, not a live
  filter (the panel's sweeps repaint the photo every frame, and Safari runs a
  live SVG filter on the CPU, so a live grain slowed every swap on iPhone).
  Each IMG frame carries a Figma NOISE effect (MONOTONE, black at 24%,
  density 1, size 0.5), measured against Figma's own export: each 0.5 px
  grain darkens its pixels by one random amount, uniform from 0 to 24%, the
  same on every channel, so the photo reads 12% darker on average. The bake
  matches it (1 crop px grains at 2x, 1.5 at 3x; mean brightness within
  0.1% of Figma's export).
  The lake photo's original is 1080 x 1620 and the frames show a small part
  of it: enlarged 2.85x (desktop), 1.91x (tablet), 2.11x (mobile); a larger
  original would make it crisp. The award photo is enlarged 1.33x / 1.26x;
  the YMC photo is never enlarged.
- **Reduced motion:** `BlobReveal` completes instantly, so the photos swap
  at the same points without the sweep; text appears instantly; phones are
  static as always.

| Token                                            | Value                            | Use                                                                                                                                    |
| ------------------------------------------------ | -------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| `--duration-leadership-reveal`                   | 1400ms                           | The panel's photo sweeps, in and out (BlobReveal's default: 850 / 750ms)                                                               |
| `--ease-leadership-reveal`                       | `cubic-bezier(0.45, 0, 0.25, 1)` | Their easing: a softer start and finish than `--ease-blob-reveal`                                                                      |
| `--leadership-trigger-offset`                    | 0px                              | Where a swap fires: the group's text's top edge at the viewport's bottom edge; positive fires earlier (below the edge), negative later |
| `--leadership-hold` / `--leadership-last-height` | 75dvh / 100dvh + the hold        | The hold after the last photo, and the last group's block height (tablet and desktop)                                                  |

## About stats

The About page's stats (Figma 534:2641, tablet 595:2037, mobile 596:2700),
under the leadership section, built in `src/app/about/stats-section.tsx`
(server) and `stats-entrance.tsx` (client: the metrics' entrance), with the
shared `ScrollDrift` for the photo.

- **Photo:** full bleed at every size: the brothers lifting one of their
  own, art-directed per frame from the Figma fill
  (`scripts/about-stats-assets.mjs`, into
  `design-assets/figma/about/stats/`), with Figma's treatment baked in
  (black and white, contrast -0.2: grey x 0.842 + 2.4, fitted against its
  render), under the film grain and the 48% Obsidian scrim
  (`bg-about-stats-scrim`). The original is 1080 x 720, so the crops are
  enlarged 3.1-4.4x; the treatment and scrim hide most of it, but a larger
  original would make it crisp.
- **Parallax:** the photo layer is `--about-stats-drift` (96px) taller
  than the section, half above and half below, and drifts from half of it
  up (the section's top entering the viewport) to half down (its foot
  leaving), scroll-linked on the compositor (`ScrollDrift`, as the closing
  CTA's photo); the crops are cut at that taller shape, so nothing zooms
  and no edge ever shows. Static under reduced motion.
- **Copy:** "Three decades. One movement." (Figtree ExtraBold,
  `text-mobile-section` / `text-landing-section`, Warm Snow, in
  `TextReveal`; 250 / 300 / 328 wide: tablet's 36px has no token, so its
  40px gets a wider measure to keep Figma's two lines) over four metrics,
  verbatim: 200+ NeighborNets, 26 States, 10,000+ Youth served, 30+ Years.
  Each number is Boldonse (`text-landing-stat` / `text-stat`: 48 / 54), its
  "+" the Material Symbols `add` at 60px, the label Figtree SemiBold
  (`text-article-title` / `text-landing-copy` / `text-landing-stat-label`).
  One left-aligned column from 32 / 410 / 936 of the frame; the stepped
  look is the numbers' widths, as in Figma.
- **Metrics' entrance:** as the first comes into view, each grows from
  `--about-stat-from-scale` (0.92) and slides in `--about-stat-shift`
  (24px) from the right as it fades in, over `--duration-about-stat`
  (700ms, `--ease-about-stat`), one `--duration-about-stat-stagger`
  (180ms) after the last, top to bottom (the Everywhere stats' staggered
  pattern). Once; opacity and transform only.
- **Rhythm** (top / heading to metrics / between / foot), Figma's own:
  117 / 58 / 53 / 96 (phones), 117 / 84 / 51 / 120 (tablet), 117 / 74 /
  40 / 85 (desktop).
- **Reduced motion:** the photo still, the metrics and heading simply
  present.

| Token                                            | Value                                                   | Use                                                        |
| ------------------------------------------------ | ------------------------------------------------------- | ---------------------------------------------------------- |
| `--color-about-stats-scrim`                      | Obsidian at 48%                                         | The scrim over the photo                                   |
| `--about-stats-drift`                            | 6rem                                                    | The photo's scroll-linked drift (and its layer's overhang) |
| `--duration-about-stat` / `--ease-about-stat`    | the Everywhere stats' 700ms / `--ease-everywhere-enter` | Each metric's entrance                                     |
| `--duration-about-stat-stagger`                  | 180ms                                                   | Between metrics                                            |
| `--about-stat-from-scale` / `--about-stat-shift` | 0.92 (the shared shape entrance's) / 1.5rem             | Where each metric grows and slides in from                 |

## About history

The About page's "How it started." timeline (Figma 535:2724, tablet 596:2074,
mobile 596:2730), under the stats, built in
`src/app/about/history-section.tsx` (server) and `history-line.tsx` (client:
the line and the choreography), with the shared `ScrollDrift` for the
background years.

- **Content:** "How it started." (Figtree ExtraBold, `text-mobile-section` /
  `text-landing-section`), the grey 1995 (Figma's vector, vendored with its
  `#81818B` fill as `design-assets/figma/about/history/1995.svg`) over its big
  background year (Obsidian at 4%, `1995-watermark.svg`), the founding
  paragraph; a line (2 x 72, `bg-about-history-track` with an Obsidian fill);
  2026 as four photo digits (Figma's 2x exports, the numeral cut out of each
  photo, `digit-*.webp`) over its big background year (Royal at 4%,
  `2026-watermark.svg`), and its paragraph with two `StandardButton`s, side by side
  (stacked on phones), 24 apart (16 stacked): "Read the Brothers 2025 annual report" (the
  PDF) and "Read the Sisters 2025 annual report" (the Google Drive file),
  each in a new tab. Paragraphs
  Figtree Medium, `text-body` / `text-article-title` / `text-landing-copy`.
- **Layout:** desktop, the heading at the left of the 1995 (inset 80), the
  1995 and its paragraph from 550 (810 wide), the line under that column's
  middle, the digits and their paragraph from 378 (982 wide); tablet and
  phones stack, the 1995, line and digits centred at every width (no
  left/right mismatch as the window narrows). Tablet keeps Figma's sizes
  (1995 526 wide, digits 306 tall). Phones: the 2026 digits span the
  viewport edge to edge (each digit growing by its Figma width, 197 / 338 /
  197 / 212, its height following), and the 1995 is 33/40 of that (Figma's
  810 : 982), centred, so the two keep their relation at every phone width
  (264 / 297 / 322px wide on 320 / 360 / 390 screens).
  Each background year is 7/4 of its year's width, placed by fractions of
  that year's box (Figma's offsets: 1995's -2/5 top, -3/8 left, -1/3 on
  desktop; 2026's -7/16, -3/8, -3/7 on desktop), so it scales with it; the
  section clips sideways. Figma's vertical rhythm at each frame.
- **Choreography** (`data-history`, all opacity or transform):
  1. the 1995 fades in (`--duration-about-history-fade`, 700ms) as it comes
     into view;
  2. once that has finished, its background year fades in (700ms);
  3. the line's fill follows the scroll (scaleY): empty as the track's top
     reaches `--about-history-line-start` (90%) down the viewport, full as its
     foot reaches `--about-history-line-end` (50%), about 425px of scroll; it
     empties again on the way up;
  4. the first time it is full, the 2026 digits fade in one by one, 2, 0, 2,
     6 (`--duration-about-history-digit`, 600ms, each
     `--duration-about-history-digit-stagger`, 300ms, after the last);
  5. once the last digit has finished, the 2026 background year fades in
     (700ms).

  Each fade runs once; the line alone follows the scroll both ways. Both
  background years drift with the scroll (`--about-history-drift`: 48 / 64
  / 80px).

- **Reduced motion:** nothing is created: the years, the line (full) and the
  digits show as rendered; no drift. The DOM is the same.

| Token                                         | Value                     | Use                                                        |
| --------------------------------------------- | ------------------------- | ---------------------------------------------------------- |
| `--color-about-history-track`                 | `#b6b6ba`                 | The line's track (Figma 542:48)                            |
| `--duration-about-history-fade`               | 700ms                     | The 1995 and each background year's fade                   |
| `--duration-about-history-digit` / `-stagger` | 600ms / 300ms             | Each 2026 digit's fade, and between them                   |
| `--ease-about-history`                        | `--ease-everywhere-enter` | The fades                                                  |
| `--about-history-line-start` / `-end`         | 90% / 50%                 | Where the line's fill starts and completes in the viewport |
| `--about-history-drift`                       | 3 / 4 / 5rem              | The background years' scroll-linked drift                  |

## About two sides

The About page's "Two sides. One mission." section (Figma 536:2755, tablet
596:2101, mobile 596:2757; hover 542:75 / 542:180), under "How it started.",
built in `src/app/about/two-sides-section.tsx` (server; the hover is CSS,
`two-sides-section.module.css`) and `two-sides-scrub.tsx` (client: the
scrub). Being built in stages: the default state, the hover reveal, the pin
and the desktop and tablet scroll sequence are in; the phones' vertical
sequence and the Shura handoff follow.

- **Assets** (`scripts/about-two-sides-assets.mjs`, into
  `design-assets/figma/about/two-sides/`): each logo split into its letters
  and its monogram (the "O", its own vector in Figma), both on the logo's
  485 x 261 canvas so they stack exactly; the BROTHERS / SISTERS wordmarks;
  the standalone monograms (Sisters vector, Brothers a 2400px raster, for
  the scroll sequence); the hover photos cover-cropped at 3x.
- **Default:** the Brothers (Royal) and Sisters (Jade) logos side by side
  from tablet (485 wide, 118 apart on desktop; 285, 70 apart on tablet),
  stacked on phones (285, 60 apart); "Two sides. One mission."
  (`text-mobile-section` / `text-landing-section`) and the paragraph
  (`text-body` / `text-article-title` / `text-landing-copy`), centred, 784
  wide, in `TextReveal`. Figma's rhythm (top / gap / foot): 51 / 60 / 75,
  143 / 88 / 132, 108 / 157 / 154.
- **Hover reveal** (fine pointer, motion allowed): hovering a logo dims it
  to `--two-sides-hover-dim` (Figma's 4%), its wordmark rises in from
  `--two-sides-wordmark-from-scale`, and its four photos come out of the
  wordmark: each starts at `--two-sides-photo-from-scale`, 60% of the way
  back to the wordmark's centre, and moves to its Figma corner,
  `--duration-two-sides-photo-stagger` after the last, all over
  `--duration-two-sides-hover` (`--ease-two-sides-hover`); leaving
  reverses it. The reveal is laid out in the logo's 485 x 261 Figma frame
  and scaled with the logo (`scale-59` below `xl`). Opacity, scale and
  translate only. The photos carry the film grain. Decorative
  (`aria-hidden`); each logo is labelled.
- **Pinned sequence** (motion allowed; taller than 30rem from tablet,
  46rem on phones, where the stacked logos and copy need the room): the
  section is a `--two-sides-stage-height` (100svh) stage, `position: sticky`
  (never fixed: the footer's Easter egg transforms the page), over
  `--two-sides-runway` (220svh) of scroll, its content centred below the
  header's `--two-sides-stage-clearance`. One progress value (0 as the
  section's top meets the viewport's top, 1 as its foot meets the
  viewport's foot) is cut into phases: until `--two-sides-hold-end` (0.1364)
  the default state holds; to `--two-sides-fade-end` (0.3409) the heading,
  paragraph and both logos' letters fade out, the monograms staying in
  place.
- **Monograms**: each
  monogram's rig (`data-two-sides="rig"`: its in-wordmark art,
  `{side}-mark.svg`, under its standalone logo) takes over from it in its
  exact place at `--two-sides-fade-end`, then is moved and scaled (one
  `translate3d` + `scale` from its top left) through Figma's scroll flow:
  to frame 3 (the standalone logos side by side, centred, 335 / 72 apart in
  a 485 logo) by `--two-sides-grow-end` (0.6591), on to frame 4 (840 / 181
  apart) at `--two-sides-zoom-frame-at` (0.8523), and out of frame, Brothers
  left and Sisters right at 960, by `--two-sides-zoom-end` (1), the end
  of the runway: the stage releases as they leave, with no empty hold (the
  runway was 250svh with a 30svh hold; every phase keeps its scroll
  distance), so the Shura section follows straight on. The rigs pass through those frames on
  one continuous curve (a monotone cubic through each circle's centre and
  its size on a log scale), not an ease per phase: they start from rest,
  never stop between frames (except where the motion turns round, at frame
  3, smoothly), never overshoot and never change speed abruptly at a phase
  boundary. The fades and the crossfade ease in and out (smoothstep), with
  no step in rate either. The scrub reads the window scroll that Lenis
  drives, so it stays in step with the smoothing. The frames' sizes are tokens in logo
  widths; positions come from the stage and logos, measured on load and
  resize. Each rig is laid out at its largest (`--two-sides-rig-size`, the
  exit size: 565 / 960px) and only scaled down, so it stays sharp at every
  step (checked against a re-rasterized copy at 2x and 3x).
- **Phones** (under 48rem; pinned only when taller than 46rem): the same
  phases, curve and crossfade, run down instead of across (Figma 597:3610,
  on the phone's 285 logo): the stacked monograms grow to frame 3, the
  standalone logos stacked and centred on the stage, 180 square and 94
  apart; on to frame 4, 573 and 299 apart; then Brothers leaves off the
  top and Sisters off the foot at 656 (the phone rig's laid-out size), the
  vertical twin of the desktop's left and right exit. The phone values are
  the same ratio tokens, redefined below 48rem. Short phones (46rem tall
  or less) keep the static fallback.
- **The crossfade:** over `--two-sides-crossfade-start` to `-end` (0.5625 to
  0.5966, about 70px of scroll on desktop), late in the grow, the standalone
  logo fades in on top of the in-wordmark art, which stays solid under it
  (no washed-out half-and-half) and drops away once covered. The two are
  aligned on their circles: every art fills its box edge to edge (the
  Brothers standalone, a 2400px raster with a transparent margin round its
  disc in Figma, is trimmed to the disc: 1727px), so each pair shares one
  box, centred and the same size, and the Brothers and Sisters circles show
  the same diameter at every phase. The Brothers arts differ in
  design (a solid disc with a white YM, against a disc split white and
  Royal), so their crossfade shows a brief overlap; the short window keeps
  it to a few frames.
- Opacity and transform only, written only when they change.
- **Hover cut-off:** the scrub sets the stage's `data-phase` ("default"
  through the hold, "collapsing" after), only when the phase changes; the
  reveal applies only in "default", so a reveal under the pointer when the
  collapse starts reverses on its own.
- **Static fallback** (reduced motion, short screens): no pin, runway or
  scrub; the section is Figma's default frame and scrolls normally, with no
  hover reveal (no `data-phase`). The layout switch is CSS (keep its query
  in step with `PINNED_QUERY` in the scrub); the script drives nothing.
- **Plays once** per page load, on the way down. The commit point is the
  Shura section's top crossing the middle of the viewport on the way
  down (a load restored further down, which the page takes back to the
  top, never crosses it):
  from there the scrub stops following the scroll, holding the empty end
  of the sequence on screen. As soon as the section is out of view, or the
  reader turns back up, it takes `data-played` and drops to the static
  layout for good: its default state (the two logos side by side and the
  copy, with the hover reveal: `data-phase` is "default" again), no pin,
  no runway, and the Shura section's overlap gone. The
  scroll position shifts by the height that removed (`shiftScroll`, which
  carries Lenis's momentum with it), so nothing on screen moves; if the
  section is in view then, its default state fades in over
  `--duration-two-sides-hover`. Up or down from then on it stays static; a
  reload (or coming back to the page) plays it again. Before the commit
  point it scrubs both ways, as above.
- **Touch:** no reveal; the logos stay as they are.

| Token                                                                                             | Value                                   | Use                                                                                   |
| ------------------------------------------------------------------------------------------------- | --------------------------------------- | ------------------------------------------------------------------------------------- |
| `--two-sides-hover-dim`                                                                           | 0.04                                    | The hovered logo's opacity                                                            |
| `--duration-two-sides-hover` / `--ease-two-sides-hover`                                           | 600ms / `--ease-everywhere-enter`       | The reveal                                                                            |
| `--duration-two-sides-photo-stagger`                                                              | 70ms                                    | Between photos                                                                        |
| `--two-sides-wordmark-from-scale` / `--two-sides-photo-from-scale`                                | 0.94 / 0.4                              | Where the wordmark and photos grow from                                               |
| `--two-sides-stage-height` / `--two-sides-runway` / `--two-sides-section-height`                  | 100svh / 220svh / their sum             | The pinned stage and its scroll runway                                                |
| `--two-sides-hold-end` / `--two-sides-fade-end`                                                   | 0.1364 / 0.3409                         | The phases: the default hold (hover window), then the copy and letters’ fade          |
| `--two-sides-stage-clearance`                                                                     | 5rem                                    | The header’s room above the stage’s centred content                                   |
| `--two-sides-grow-end` / `--two-sides-zoom-frame-at` / `--two-sides-zoom-end`                     | 0.6591 / 0.8523 / 1                     | The monograms reach frame 3, frame 4, and leave the frame                             |
| `--two-sides-crossfade-start` / `-end`                                                            | 0.5625 / 0.5966                         | The in-wordmark art to standalone crossfade                                           |
| `--two-sides-standalone-size` / `-gap`, `--two-sides-zoom-size` / `-gap`, `--two-sides-exit-size` | 0.6907 / 0.1488, 1.732 / 0.373, 1.9794  | The scroll flow’s frames, in logo widths (Figma’s 335 / 72, 840 / 181, 960 of 485)    |
| the same, under 48rem                                                                             | 0.631 / 0.3295, 2.0084 / 1.0489, 2.2998 | The phone flow’s frames (Figma’s 180 / 94, 573 / 299, 656 of 285)                     |
| `--two-sides-rig-size`                                                                            | 41rem / 35.25rem / 60rem                | Each rig’s laid-out size (its largest; only ever scaled down): phone, tablet, desktop |

## About Shura

The About page's "The Young Muslims team." section (Figma 542:174, tablet
596:2123, mobile 596:2778), the National Shura, built in
`src/app/about/shura-section.tsx` with its members in `shura.ts` and their
photos from `scripts/about-shura-assets.mjs`. It follows "Two sides. One
mission." on Warm Snow.

- **Header:** "The Young Muslims team." (`text-mobile-section` /
  `text-landing-section`, ExtraBold; the tablet frame's 36px has no token,
  so tablet uses the desktop role; phones break after "The", as Figma), the
  paragraph (`text-body` / `text-article-title` / `text-landing-copy`,
  Medium) and a "Contact us" `StandardButton` to `/contact` (full width on
  phones), centred, 784 wide at most, in one `TextReveal`.
- **Cards:** 23 members, real and verbatim from Figma, in its reading
  order. Each is a 285 x 282 photo (130 square on phones, beside the text,
  16 apart) and the shared `TeamCardText` (`src/components/site/`, also the
  Stories alumni cards'): tag, name and role, the tag here in 24% Obsidian
  (`bg-brand-obsidian/24`, white text). A tag that is only "-" (Duaa Ali's)
  is not rendered. Cards are not links.
- **Grid:** four columns on desktop, two on tablet, 285 wide and 46 apart,
  centred; rows 83 (desktop) and 89 (tablet) apart; every second column 49
  lower, by a translate, so the rows keep their pitch. Phones: one per row,
  34 apart.
- **Photos:** Figma's fills are 400 square, so the cards' photos are 400 x
  396 (cover-cropped, never upscaled; a little under 2x). Muneeb's is the
  Stories alumni card's. Photos and placeholder blocks carry Figma's 24%
  noise, the site's `GrainFilter` (`#shura-grain`).
- **Missing photos (PLACEHOLDER, swappable):** nine members have none yet;
  their cards show Figma's branded block, Royal for brothers and Jade for
  sisters (`photo: { placeholder }` in `shura.ts`). Replace it with the
  vendored photo when YM sends one.
- **Motion:** the header rises in word by word as it enters view
  (`TextReveal`), and the cards use the shared card entrance (the Stories
  alumni row's: each photo grows from `--street-card-from-scale` as it
  fades in, one at a time by `--duration-about-shura-stagger`). Arriving
  into the "Two sides" section's empty, releasing stage, this is the
  handoff from the exiting monograms: sequential, with no shared layers.
  Reduced motion: everything is simply there.
- **Column parallax** (tablet and desktop, motion allowed;
  `shura-columns-drift.tsx`): each column of cards drifts up at its own
  scroll-linked rate, clearly, for depth: over the section's whole pass
  through the viewport it travels `--about-shura-column-drift-1` to `-4`
  (192 / 384 / 256 / 480px on desktop; tablet's two columns 192 / 416px,
  its section being twice as tall). The cards sit in Figma's place as the
  section's top reaches the viewport's top (the first row first seen
  whole), a little low as they arrive from the handoff and rising past
  their place as the grid scrolls on. A `transform` (translate3d) per
  card, on top of the 49px `translate` offset; written only when a
  column's value changes. Phones (one column, nothing to drift against)
  and reduced motion: still.
- **The overlap with "Two sides"** (pinned layouts only): the section is
  pulled up `--about-shura-overlap` (35svh) over the end of the "Two
  sides" runway. The "Two sides" sticky stage is layered above it
  (`z-index: 1`; sticky already makes the stage its own stacking context,
  so the rigs' order is settled by the stage against this section), so the
  monograms finish leaving on top while the team's Warm Snow and header
  come up beneath them. The stage has no background and lets pointers
  through (its content takes them only in the default phase, for the hover
  reveal), so it never hides or blocks the Shura header under it. The
  header rises in as it enters (`TextReveal`'s `startAtEdge`), so the team
  arrives while the monograms leave, with no empty screen between. The
  static fallback has no pin and no overlap.
- **Rhythm** (top / button to cards / foot): 37 / 71 / 81 (phones), 40 /
  91 / 76 (tablet), 48 / 58 / 112 (desktop, the foot measured from the
  last row's untranslated cards; while the column parallax runs the foot
  is 0, since by the time the partners come up the parallax has lifted
  the last row about 125px, which with the 112 foot left a 320px gap: now
  about 200 on desktop and tablet, near the static 192). The top is tighter than Figma's frame
  (76 / 132), and its `TextReveal` starts as the header enters the viewport
  (`startAtEdge`) rather than 15% up, so the header rises in as the "Two
  sides" monograms leave.

| Token                                 | Value                                                | Use                                                             |
| ------------------------------------- | ---------------------------------------------------- | --------------------------------------------------------------- |
| `--duration-about-shura-stagger`      | `--duration-everywhere-stat-stagger`                 | Between cards in a row                                          |
| `--about-shura-column-drift-1` … `-4` | 12rem / 24rem / 16rem / 30rem (tablet 12rem / 26rem) | Each column's parallax travel                                   |
| `--about-shura-overlap`               | 35svh                                                | How far the section slides up over the pinned "Two sides" stage |

## About partners

The About page's partners section, after the Shura (Figma 544:653, tablet
596:2430, mobile 596:3377), built in `src/app/about/partners-section.tsx`
with its loop in `partners-section.module.css` and `partners-marquee.tsx`,
and its logos from `scripts/about-partners-assets.mjs`. Warm Snow.

- **Top row:** "Our Partners are what drive our movement forward."
  (`text-mobile-section` / `text-tablet-section` / `text-landing-section`,
  ExtraBold) on the left; the
  subline (`text-body` / `text-article-title` / `text-landing-copy`,
  Medium) and a "Contact us" `StandardButton` to `/contact`, 32 below it,
  on the right. Two equal columns 32 apart from tablet (capped at 1440,
  80 / 64 / 32 side insets); stacked on phones, 16 apart, the button full
  width. One `TextReveal`.
- **Logos:** the 13 partners in Figma's order (ICNA, AMP, ICNA Council for
  Social Justice, The Family & Youth Institute, Helping Hand, US Council of
  Muslim Organizations, Yaqeen, Qalam, Oaktree Institute, Muslim Alliance
  for Black Lives, MSA National, Khalil Center, ICNA Relief), each at its
  Figma height (widths from its proportions), centred on one row, 80 apart.
  Tablet and phones scale the row as their frames do (0.7326 / 0.5233:
  gaps 59 / 42). Rasters are Figma's image fills cropped to its boxes, up
  to 3x (lossless WebP; a few sources are only 2.2–2.8x); AMP's is Figma's
  vector, white on an Obsidian box. The first copy's logos carry the
  partners' names as alt text; the second copy is hidden from assistive
  tech.
- **Loop:** the row bleeds full width and drifts left forever, on its own
  (not scroll-linked): its track holds two identical copies (each ending
  in its gap) and moves by one copy, half its width, every
  `--duration-about-partners-loop` (90s: about 54px a second on desktop,
  40 on tablet, 28 on phones), so the seam never shows. A CSS animation of
  `transform` (the NeighborNets photo marquees' mechanic), paused while the
  row is off screen (an observer's `data-paused`). Reduced motion: the row
  rests at Figma's place, first logo at the left edge.
- **Rhythm** (top / text to logos / foot): 56 / 75 / 79 (phones), 59 /
  100 / 75 (tablet), 80 / 107 / 128 (desktop).

| Token                            | Value | Use                                 |
| -------------------------------- | ----- | ----------------------------------- |
| `--duration-about-partners-loop` | 90s   | One loop of the logo row (one copy) |

## About FAQ

The About page's last section, after the partners (Figma 608:3743; no
tablet or phone frames), built in `src/app/about/faq-section.tsx` on the
shared `Accordion`. `id="faq"` (the Contact page links to `/about#faq`),
with a scroll margin of the header's height (80 / 97px). Warm Snow,
capped at 1440, 80 / 64 / 32 side insets.

- **Left:** "Frequently asked questions." (`text-mobile-section` /
  `text-landing-section`, ExtraBold), the line "Have a question about a
  topic not listed here?" 16 below (`text-body` / `text-article-title` /
  `text-landing-copy`, Medium) and a "Contact us" `StandardButton` to
  `/contact` 32 below that (full width on phones), in one `TextReveal`.
  Behind it, Figma's pale organic shape (608:3874, the youth section's
  shape, mirrored, 1601 x 1249, 149 below the heading's top and reaching
  743 left of it; vendored as `design-assets/figma/about/faq/shape.svg`).
  Figma fills it #F9F3ED, which has no token, so it uses Landing Pale like
  the youth shape. The section clips it.
- **Shape parallax:** the shape belongs to the section, not the pinned
  copy: it starts at its Figma place and drifts with the section's scroll
  (`ScrollDrift`, `--about-faq-shape-drift`: 4 / 6 / 8rem, from half above
  its place as it enters to half below as it leaves, lagging the scroll
  slightly), so the copy pins over a background that keeps moving. Static
  under reduced motion.
- **Sticky:** from tablet the left column is `position: sticky` (never
  fixed: the footer's Easter egg transforms the page) at the viewport's
  vertical centre (`CenteredSticky`, as the Contact "Get in touch" copy:
  its top (viewport height − its height) / 2), so the heading, line and button, with the
  shape, stay beside the questions while the reader scrolls through open
  answers, and are released as the list ends (the grid's bottom). Phones
  stack the two, header first, 48 apart, nothing pinned.
- **Right:** seven accordions, all closed at first (questions and answers
  verbatim from Figma), 40 apart with 1px `bg-border` dividers between.
  Questions Bold and answers Medium, both `text-body` / `text-article-title`
  / `text-landing-copy` (Figma's 20px on desktop), each answer 24 below its
  question, paragraphs a blank line apart (20 / 22 / 24). The expansion
  address is a `mailto:` link, ExtraBold and underlined. The accordion's
  behaviour is the story pages' (button with `aria-expanded` /
  `aria-controls`, Enter and Space, eased height and chevron over
  `--duration-story-accordion`, closed bodies `inert`; instant under
  reduced motion).
- **Rhythm:** top 80 (56 on phones), foot 80. The closing CTA follows,
  its wavy Warm Snow top handing off from the FAQ.
- **Closing CTA:** the shared `ClosingCta` with this page's photo, the
  three sisters at a fall festival (507:449, tablet 595:1855, mobile
  596:2566). Figma's fill is 1080 x 719 (its largest), drawn about 1.45x
  with the sky cut so their faces sit in the frame's top third, above the
  mission line; `scripts/about-cta-assets.mjs` crops it the same way (the
  top 170 and right 80 off: 1000 x 549; `imageFocus` centre). The small
  source is art-directed (`artDirection`) for sharpness: desktop the whole
  framed photo, tablet and mobile its centred 668 / 400 wide strip (all
  their frames show), so the framing is the same at every width; each is
  enlarged with Lanczos and light sharpening, as the hero's crops are, to
  3200 / 2560 / 2304 wide (2x, 2x and 3x the width cover-fit draws it at).
  The source still caps the detail (a phone shows about 200 of its pixels
  across): a higher-resolution original from YM is the only full fix.

| Token                     | Value                              | Use                                                    |
| ------------------------- | ---------------------------------- | ------------------------------------------------------ |
| `--about-faq-shape-drift` | 4rem / 6rem from md / 8rem from xl | The pale shape's parallax travel as the section passes |

## Support why it matters

The Support page's second section, rising over the pinned hero (Figma
415:1602, tablet 447:2464, mobile 447:2957), built in
`src/app/support/why-it-matters.tsx` (with `why-it-matters.module.css`),
its supporters row in `supporter-feed.tsx`, and its photo from
`scripts/support-why-assets.mjs`. Warm Snow.

- **Copy:** "Why it matters." (`text-mobile-section` /
  `text-tablet-section` / `text-landing-section`, ExtraBold; `TextReveal`)
  and two
  paragraphs 16 below (`text-body` / `text-article-title` /
  `text-landing-copy`, Medium; Figma's blank line between them as 19 / 22 /
  24 of space). Left, in the 1440 column at 32 / 64 / 90 from its edge; 640
  wide from tablet, 1048 from desktop.
- **Photo band:** the photo (Figma's fill of 446:1855, the brother thrown
  in the air) between two Warm Snow waves, one blob (446:1851 above,
  446:1853 below, mirrored) placed as each frame places it. Both waves'
  edges lie in section y 540–1180 in every frame, so the band is that
  640px (`--support-why-band-height`), clipping the photo; each range's
  waves are an SVG over the band whose view box is centred on its frame and
  as wide as the range's widest screen (768 / 1280 / 1440, `slice`), so the
  waves keep their size and the in-between widths see more of them. From
  desktop past 1440 the band and waves grow with the screen.
- **Parallax:** the photo layer is `--support-why-drift` (96px) taller than
  the band, half above and half below, and drifts from half of it up to
  half down as it scrolls past (`ScrollDrift`, translate3d), so neither
  wave edge ever opens a gap. Each crop is that layer's region of the
  photo (the mobile photo enlarged 1.089x to cover it), with Figma's NOISE
  grain baked in (not a live filter). Reduced motion: it rests.
- **Supporters:** avatar (Brothers Slate circle, Material `person`, Warm
  Snow) and "Anonymous from **State**" (`text-article-meta`), over the
  amount (Boldonse, `text-tablet-display`) and an 88px `arrow_outward`,
  Jade and Royal in turn; 10 padding, 20 apart. The row bleeds full width
  and loops left on its own, not scroll-linked: the About partners'
  mechanic (`PartnersMarquee`, a CSS `transform` animation of two copies,
  paused off screen, resting under reduced motion), one copy (3,296px)
  every `--duration-support-supporters-loop`. **Placeholder:** the entries
  are Figma's sample supporters, not real gifts; `SupporterFeed` takes
  real ones as `supporters`.
- **Rhythm** (mobile / tablet / desktop), tightened from Figma's: the copy
  48 / 56 / 48 below the hero's wave band; the band 70 / 107 / 90 below the
  copy; the supporters 40 below the band; 48 / 67 / 48 under them.

| Token                                | Value                                | Use                                           |
| ------------------------------------ | ------------------------------------ | --------------------------------------------- |
| `--support-why-band-height`          | 40rem; desktop `max(40rem, 44.44vw)` | The photo's band between the waves            |
| `--support-why-drift`                | 6rem                                 | The photo's drift (and its layer's overhang)  |
| `--duration-support-supporters-loop` | 66s                                  | One loop of the supporters row (about 50px/s) |

## Support legacy

The Support page's third section, "Built over generations. Still growing."
(Figma 446:2011, tablet 447:2546, mobile 447:3037), built in
`src/app/support/legacy-section.tsx` (with `legacy-section.module.css`),
its lettering in `legacy-lettering.tsx`, its monograms in
`legacy-monograms.ts` and the button in `support-form-link.tsx`. Warm Snow.

- **Copy:** the heading (`text-mobile-section` / `text-tablet-section` /
  `text-landing-section`, ExtraBold, `TextReveal`; one line from tablet, as
  Figma) and, 32 below, a `StandardButton` "Support" (light
  tone; Figma draws a solid Royal box). Left in the 1440 column at 32 / 64
  / 90, top 48 / 96 / 64.
- **Support button:** back up to the hero's donation form: it scrolls
  (`smoothScrollTo`, Lenis's easing; a jump under reduced motion) to where
  the form's box is centred in the viewport, clamped to the hero's runway
  (StickyHero `fit`), so the whole form is in view; from the keyboard it
  then focuses the form. Without script it is a link to `#donate`.
- **Lettering:** the landing "show you" rows (its tiles recoloured
  Obsidian; the outlined middle row from
  `marquee-row-outline-obsidian-clip.svg`, built by
  `scripts/marquee-outline-clip.mjs`: Figma's outside-only stroke
  under a clip path instead of a `<mask>`, which WebKit rasterised soft at
  DPR 3 while the plain-path rows stayed sharp, and `preserveAspectRatio="none"`
  as on the landing; each row's offset snapped
  to whole device pixels, its row geometry and `--show-marquee-row-height` /
  `--show-marquee-drift`), behind the video, 318 / 96 / 155 below its top;
  the block sits 7.4928 / 3.0119 / 0 row heights right of the landing's,
  as the frames place it. Scroll-linked like the landing's: top and bottom
  rows left, the middle right, half the drift either side of their Figma
  places, reached with the video's block centred. Reduced motion: at rest.
- **Video:** a placeholder (`VideoPlaceholder`) until Young Muslims supply
  the film: the poster (Figma's fill, `design-assets/figma/support/legacy/
legacy-poster.jpg`) under Obsidian at 40% (Figma's black; there is no
  black token), Material `play_arrow` at 100, and "COMING SOON"
  (`text-article-meta` / `text-body`, ExtraBold) over the title
  (`text-landing-copy` / `text-lead` / `text-mobile-display`, SemiBold),
  18 / 30 / 40 in from the bottom left. 833 x 529 centred on desktop, 624 x
  396 at the column's left on tablet (as Figma), the column's width x 397
  on phones. Not a control. Swap in the real video in the same box.
- **Monograms:** the "YM" mark (Royal) top right and the round "ym" mark
  (Jade) bottom left, at 4%, 311 / 243 px, in the 1440 column, drifting
  with the scroll (`ScrollDrift`, `--support-legacy-mark-drift`, 64 either
  way). Each keeps its frame's place relative to what it sits by, so they
  moved up with the tightened rhythm: the Royal one beside the heading on
  phones and tablet (29 / -96 from its top) and 187 above the video's top
  right on desktop; the Jade one 145 / 91 under the video's foot (phones /
  tablet) and beside its bottom left on desktop (86 above its foot). The
  Jade one hangs past the section's foot into the next section's top. Neither
  section sets a z-index or a background (the page's Warm Snow is behind
  both) and this one clips only sideways, so the monogram is drawn whole and
  under the next section's pale shapes, photos and text through its whole
  drift: a watermark showing through from behind, never sliced at the
  boundary (the About-to-CTA bug was a later section's opaque background).
  The monograms' layer
  takes no pointer input. Their layers are paint-contained: without it
  Chrome repaints an inline SVG's layer on every move.
- **Rhythm** (mobile / tablet / desktop), tightened from Figma's: the video
  48 / 64 / 80 below the button; 144 / 144 / 120 under it. The lettering
  and monograms move with the video.

| Token                         | Value | Use                                           |
| ----------------------------- | ----- | --------------------------------------------- |
| `--support-legacy-mark-drift` | 8rem  | The monograms' drift (half above, half below) |

## Support where your support goes

The Support page's fourth section, "Where your support goes." (Figma
446:2062, tablet 447:2578, mobile 447:3069), built in
`src/app/support/where-section.tsx` (with `where-section.module.css`), its
motion in `where-motion.tsx`, its shapes in `where-shapes.ts` and its photos
from `scripts/support-where-assets.mjs`. Warm Snow.

- **Heading:** "Where your support goes." centred (`text-mobile-section` /
  `text-tablet-section` / `text-landing-section`, ExtraBold, `TextReveal`),
  43 / 81 / 81 below the section's top, above the items' pale shapes
  (`z-10`), the first item 48 / 88 / 96 under it (tightened from Figma's).
- **Items:** NeighborNets, Retreats & Conferences, Leadership & Mentorship,
  Advocacy & Service, each a photo in its organic shape (Figma's own
  shaped 2x exports, re-encoded as WebP; 450 wide on desktop, 533 on
  tablet, 280–294 on phones as the mobile frame sizes each) over a centred
  title (Boldonse, uppercase, `font-display` `text-item-display-mobile` /
  `text-item-display`) and line (Medium, `text-article-title` /
  `text-landing-copy`), 48 below the photo, 32 apart. Items are 543 wide
  from tablet (296 on phones) with 10 padding, the photo overhanging it on
  phones as in Figma. Phones and tablet: one centred column. Desktop: a
  zigzag in the 1440 column, items 1 and 3 at 90 / 100 from its left, 2
  and 4 at 90 / 100 from its right. Each frame keeps its item tops (296 /
  571 / 1262 / 1588 on desktop, 249 / 1129 / 1980 / 2908 on tablet, 184 /
  804 / 1443 / 2112 on phones), so each item's top margin is set to land
  there: 104 / 82 / 82 on phones, 134 / 65 / 65 on tablet, and on desktop
  the right-hand items pulled up 389 / 447 beside the left and the third 17.
- **Shapes:** a pale shape (`landing-pale`, Figma's `#F7F3F0`) behind each
  photo (about 668 wide on desktop), the nodes' paths stretched to each
  frame's box, placed
  from its item's top left as each frame places it. Each drifts with the
  scroll (`ScrollDrift`, `--support-where-shape-drift`, half above to half
  below its place; 6rem, but 1rem on tablet, where the stacked items sit
  close enough that a larger drift slides a shape over the next item's line),
  its layer paint-contained (the legacy monograms' fix).
- **Photo motion:** About youth's faces' mechanic (`armShapeEntrances`,
  `trackPointerDrift`): each photo grows from 0.92 as it fades in, once,
  as it enters view, one stagger after the last; with a fine pointer, and
  only while the section is on screen, each trails the cursor up to 14px
  times its depth (0.8–1.15), eased by a compositor transition. Nothing
  follows a touch.
- **Reduced motion:** the photos simply present, the shapes at rest.
- **Rhythm** (mobile / tablet / desktop): the first item 69 / 125 / 167
  below the heading; 73 / 200 / 81 under the last.

| Token                                    | Value                                 | Use                                        |
| ---------------------------------------- | ------------------------------------- | ------------------------------------------ |
| `--support-where-shape-drift`            | 6rem; tablet 1rem                     | The shapes' drift (half above, half below) |
| `--duration-support-where-photo`         | `--duration-everywhere-shape` (900ms) | Each photo's entrance                      |
| `--support-where-photo-from-scale`       | `--everywhere-shape-from-scale`       | The entrance's start scale (0.92)          |
| `--ease-support-where-photo`             | `--ease-everywhere-enter`             | The entrance's and cursor drift's easing   |
| `--duration-support-where-photo-stagger` | `--duration-everywhere-stat-stagger`  | Between photos entering together (140ms)   |
| `--support-where-pointer-drift`          | `--everywhere-pointer-drift` (14px)   | The cursor drift's reach (times depth)     |
| `--duration-support-where-pointer`       | `--duration-everywhere-pointer`       | The cursor drift's easing time (700ms)     |

## All about section

The landing page's "This is what we're all about" section (Figma 58:120,
tablet 279:262, mobile 295:1165), built in
`src/app/landing/all-about-section.tsx` with its scroll motion in
`all-about-motion.tsx`. It follows the "show you" section, whose blob's
bottom wave (drawn by that section, above this one) hangs over its top.

- **Copy:** "This is what we're all about." (`text-mobile-section` /
  `text-landing-section`, Figtree ExtraBold, Obsidian; the tablet frame's
  36px has no token, so tablet uses the desktop role), the body
  (`text-body` / `text-landing-copy`, Medium) and an "About us"
  `StandardButton` to `/about` (full width on mobile, the button's default), all
  in one `TextReveal`. Mobile uses the site's 32px (`px-8`) side gutter at
  every phone width, as the hero, belonging and show-you sections do.
- **Tiles:** four static 298 x 482 tiles (on mobile they fill the content
  width at that locked ratio, `aspect-all-about-tile`, up to 384px wide), not links and
  with no hover: photo, Figma's bottom overlay (clear at 9.5% to 48%
  Obsidian at 110%), a `text-card-title` SemiBold title and a `text-body`
  Medium body in Pure White, positioned per tile as in Figma: 25px in from
  the left (24 on mobile) on every tile, the body 37px above the foot (33 on
  tile 4), and "Run by the youth" on one line. Each photo is
  vendored pre-cropped to its Figma frame crop
  (`design-assets/figma/landing-2026/all-about/tile-*.jpg`, 3x where the
  source allows), so it simply covers the tile.
- **Layout:** desktop puts the copy on the left (538 wide) and two tile
  columns on the right: tiles 1 and 3, then tiles 2 and 4 starting 90
  lower, 53 apart, 72 between tiles. The 1440 frame's 90 / 71 side insets
  hold; between 1280 and 1440 the copy column narrows. Tablet keeps the two
  offset columns (44 apart) under the copy, in a centred 768 frame. Mobile
  stacks the tiles 46 apart in the order 1, 3, 2, 4, as in its frame.
- **Watermarks:** the YM monogram (Royal) and the "ym" roundel (Jade), both
  at 4% opacity in the vendored SVGs, at their frame positions (the
  monogram right-anchored on desktop).
- **Handoff spacing:** the show-you bottom rim (flattened, 0.6) reaches 184 units below that section at rest and 283px at full drift, at every width up to 1440 (its contour is traced from the desktop wave), and deeper beyond, where the caps scale with the width (and above 1920 the wide set, 0.85, takes over). The copy starts the rim's drift (99) plus the desktop frame's 64 gap below the rim's resting depth on every tier: 347px up to 1440 wide (535 at Figma's full depth), growing with the rim beyond (`all-about-section.module.css`), so the rim at full drift stays 64 above it. The tiles move down with it, and the two watermarks sit 188px higher than their frame positions, with the copy (the lower one 343px on tablet, where the foot is shorter too), so the lower "ym" ring stays inside the section's foot across its drift (left at the frames' places, it hung past the shorter section and was clipped in a straight line). The section is 188px shorter than at full depth (1647px on desktop up to 1440 wide); its desktop columns run the same distances over that much less scroll (about 7.5% quicker) and the copy pins as long as before. Under the last tile: 112 / 96 / 174px (phones / tablet / desktop; the frames' 209 / 199 trimmed for YM where nothing drifts past ±32px; desktop's 174 holds the right column's 160px settle).
- **Motion** (one scroll-linked value across the section's scroll, 0.5 when
  centred, where everything is at its Figma place; written straight to
  `translate3d` on layers promoted with `will-change`, no per-frame CSS
  transitions, since Lenis smooths the scroll):
  - **Desktop:** the copy is `position: sticky` (not fixed: the footer
    Easter egg transforms the page wrapper). Its `top` is measured as
    (viewport height - copy height) / 2, so it scrolls normally until its
    centre reaches the viewport's centre, pins there, and is released at
    the end of its column (as tall as the tiles). The left column rises and
    the right column descends, sliding past each other: the right one
    starts tucked under the blob's bottom wave and emerges from behind it
    as the section enters. The watermarks rise slowly.
  - **Tablet:** no pin and no opposing motion. Tiles and watermarks both
    lag the scroll, the watermarks twice as far, for depth.
  - **Mobile:** nothing moves or pins.
  - **Reduced motion**, at any width: nothing moves or pins; everything sits
    at its Figma place.

| Token                                                             | Value                                                        | Use                                                                                                                                                                              |
| ----------------------------------------------------------------- | ------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `--all-about-column-rise`                                         | 11.25rem                                                     | Desktop left column: rises 180px either side of its place (360px in all)                                                                                                         |
| `--all-about-column-tuck`                                         | 27.5rem                                                      | Desktop right column: starts 440px above its place, under the blob's bottom wave as the section enters, and descends to it at the centred point                                  |
| `--all-about-column-settle`                                       | 10rem                                                        | Desktop right column: carries on to 160px below its place, inside the 174px under the last tile, so it never crosses into the next section                                       |
| `--all-about-mark-drift`                                          | 6rem                                                         | Desktop watermarks: rise 96px in all, half either side                                                                                                                           |
| `--all-about-tablet-card-drift` / `--all-about-tablet-mark-drift` | 4rem / 8rem                                                  | Tablet depth parallax: tiles and watermarks lag the scroll by 64px / 128px in all, half either side                                                                              |
| `--all-about-wave-depth-base` / `--all-about-wave-depth`          | 11.5rem / max(base, 12.75%) (16.25rem / 18.0625% above 1920) | The show-you rim's resting depth over this section: 184 units (Figma's 306 at 0.6), 1:1 up to 1440 wide, then its share of the width. Width-relative, so padding and margin only |
| `--all-about-wave-clearance`                                      | 10.1875rem (12.765625rem above 1920)                         | How far below that depth the copy starts: the rim's 99px drift plus the desktop frame's 64px gap (347px in all up to 1440)                                                       |
| `--aspect-all-about-tile`                                         | 298 / 482                                                    | A tile's Figma shape; mobile tiles scale with the content width at this ratio (296 x 479 at 360, 366 x 592 at 430, at most 384 wide) so their photos keep their proportions      |

## Principles section

The landing page's "What we're built on." section (Figma 208:3, tablet
279:334, mobile 295:1194; the scroll mechanic adapts storyboard 572:434),
built in `src/app/landing/principles-section.tsx` with its motion in
`principles-motion.tsx` and its layouts in `principles-section.module.css`.

- **Content:** the heading, "What we're built on." (`text-mobile-section` /
  `text-landing-section`), alone, in `TextReveal` (pinned, it is centred in
  the band above the first principle's peek), then four
  full-viewport principles: Tarbiyyah, Diversity, Sustainability, Societal
  Impact. Each is a photo under Figma's overlay (clear at 9.5% to 48%
  Obsidian at 110%), the word in Boldonse (`font-display`, `text-stat` 54px,
  `text-mobile-section` 30px on mobile; no `TextReveal`, the scroll is its
  entrance), a `text-body` Medium description and a dark-tone
  `StandardButton` "Learn more" to `/about`. The tablet frame's 36px heading
  and Figma's 12px mobile description have no tokens, so tablet uses the
  desktop roles and mobile uses `text-body`. Without Figma's -2% tracking,
  Diversity's description needs a 480px measure (Figma 465) to keep its two
  lines. The ghost previews of upcoming words in the frames are dropped.
- **Photos:** pre-cropped by `scripts/principles-photos.mjs` from the masters
  in `design-assets/figma/landing-2026/new-sections/` to the desktop frame
  (1440 x 1024 at 2560 wide, used on tablet too) and the mobile frame
  (360 x 808), and served art-directed through a `<picture>` built with
  `getImageProps`. They are decoded before the section arrives.
- **Pinned and scrubbed** (no reduced-motion preference, viewport taller
  than 30rem): the section is the stage plus a scroll runway. The stage
  sticks to the viewport (`position: sticky`, not fixed: the footer Easter
  egg transforms the page wrapper) and the runway's scroll scrubs the reveal
  (Motion `useScroll` across the section; Lenis drives the real scroll, so
  no Lenis code is involved). The heading opens on Warm Snow, where Figma centres it (`--principles-heading-centre`), with Tarbiyyah peeking from halfway down below it; Tarbiyyah rises to full, and the heading turns light
  where the photo reaches it. Each later principle rises over the one before
  until only that one's strip shows at the top: its word, centred, over a
  slice of its photo. Once the collapse is complete, a 40% Obsidian scrim
  fades in over the strip, the last beat. The strips accumulate below
  the header, so with Societal Impact full all four words are on screen. A
  short hold follows each principle; then the section releases straight
  into the next section (Figma's closing wave, 208:4, is not used).
- **Compositing:** panels never change size. Panel i (from 1) always fills
  the stage from the header clearance plus i strips down to its foot; it
  rises with `translate3d`, and the next panel covering it is what leaves
  its strip. The collapsing panel's word slides into its strip (scaled only
  if the strip is shorter than the word), its description and button fade
  and its photo slides up (capped so it never uncovers the panel's
  background). Its scrim stays clear throughout and fades in only once the
  collapse has finished, over the start of the hold that follows. The heading is drawn twice, Obsidian on the stage and
  Warm Snow inside the first panel (held still against its rise), so its
  colour change is the panel uncovering one copy over the other. Only
  `translate3d`, `scale` and `opacity` change per frame, on layers promoted
  with `will-change`, and only for elements whose value changed. Keyboard
  focus on a hidden "Learn more" scrolls to where that principle is fully
  revealed.
- **Stacked** (reduced motion, or a viewport 30rem tall or less): the four
  panels as normal full-height sections (at least 808px, 1024px from `md`),
  the heading in Warm Snow over the first, scrolling normally. Both layouts
  come from one server-rendered DOM and are chosen by the CSS media query
  (kept in step with `PINNED_QUERY` in the motion component), so nothing
  differs between the server and the client.
- **Mobile** pins too: profiled under mobile emulation (390 x 844, DPR 3,
  touch flings) at 4x and 6x CPU throttling, no frame exceeded 20ms while
  pinned. To fall back to the stacked layout on mobile, add
  `and (width >= 48rem)` to both queries.

Mobile values first; tablet and desktop from `md`:

| Token                                                        | Value                                               | Use                                                                                                                                                                                                    |
| ------------------------------------------------------------ | --------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `--principles-stage-height`                                  | 100dvh                                              | The pinned stage, as the sticky hero                                                                                                                                                                   |
| `--principles-strip-max`                                     | 6.25rem / 10.4375rem                                | A strip's height: 100px on mobile, Figma's 167px from `md`                                                                                                                                             |
| `--principles-strip`                                         | min(max, room / 3)                                  | The strip: its max, or less on short screens, so the header clearance and three strips end the strip gap above the last word                                                                           |
| `--principles-header-clearance`                              | 5rem / 6.0625rem                                    | The strips stack below the fixed header (80 / 97px); the first strip's band includes it                                                                                                                |
| `--principles-strip-gap`                                     | 1.5rem                                              | The least space between the last strip and the last principle's word                                                                                                                                   |
| `--principles-content-bottom`                                | 5.375rem / clamp(3rem, stage - 52.5rem, 11.5625rem) | How far the button sits above a panel's foot: Figma's 86px on mobile; 185px from `md` at a 1024px stage, closing to 48px on shorter ones                                                               |
| `--principles-content-height` / `--principles-content-reach` | 13.6875rem / bottom + height                        | The tallest word-to-button block (219px), and how far its top sits above the foot                                                                                                                      |
| `--principles-peek`                                          | 0.5                                                 | Where the first principle peeks from as the section arrives: halfway down (Figma's 0.6436, y 659 of 1024, raised for YM so the first principle reads with the heading, without the empty band between) |
| `--principles-heading-centre`                                | 0.3218                                              | Where the pinned heading's centre sits: half Figma's peek, so it stays clear of the header whatever the peek                                                                                           |
| `--principles-rise`                                          | 0.65                                                | Stage heights of scroll for the first principle to rise to full                                                                                                                                        |
| `--principles-step`                                          | 0.75                                                | Stage heights of scroll for each later principle to rise and collapse the one before                                                                                                                   |
| `--principles-hold`                                          | 0.5                                                 | Stage heights of scroll held after each principle, fully revealed (a long beat before the next takes over)                                                                                             |
| `--principles-scrim-fade`                                    | 0.6                                                 | A fresh strip's scrim waits for its collapse to finish, then fades in over this share of the hold after it (0.09 stage heights, about 92px of scroll at 1024 tall)                                     |
| `--principles-runway`                                        | stage x (rise + 4 holds + 3 steps)                  | The pinned scroll: 4.9 stages, so the section is 5.9 stages tall (6042px at 1024 tall, 4980px at 844)                                                                                                  |
| `--principles-photo-shift`                                   | 0.5625                                              | How far a collapsing principle's photo slides up (Figma 576 of 1024), so its strip shows the heart of it                                                                                               |
| `--principles-photo-lower-sustainability` / `-impact`        | 0.2 / 0.16                                          | Sustainability and Societal Impact (`lowerPhoto`): drawn from their top and lowered this share of the stage on the pinned panels from tablet up, so their faces clear the earlier strips               |

## Everywhere section

The landing page's "everywhere" impact section (Figma 73:164; the tablet
279:437 and mobile 296:1237 frames' layouts hold the desktop content, which
is the content of record), built in `src/app/landing/everywhere-section.tsx`
with its motion in `everywhere-motion.tsx`.

- **Wave:** the section owns its top edge, a subtle organic wave over the
  principles section above. It is the hero blob's edge (27:253, shared with
  `HeroWave`; 97 units of travel across 1440) pressed into a band
  `--everywhere-wave-height` tall: 32px at 1440, scaling with the width,
  never under 20px. It does not move.
- **Copy:** the heading ("everywhere" in `landing-cyan`) and subline in
  `TextReveal`; the closing line and "See our impact", a `StandardButton`
  that opens the 2025 annual report PDF in a new tab (full width on mobile).
- **Stats:** 200+ NeighborNets, 26 States, 10,000s of young Muslims, in
  Boldonse Royal (`text-stat` on desktop, `text-mobile-display` below),
  the "+" Figma's `add` icon at every width (60px on desktop, 36px below: the
  same ratio to the number; as the About stats draw theirs; the tablet and
  mobile frames' Boldonse "+" read differently from desktop's) over `text-lead` /
  `text-body` SemiBold labels. A row from tablet (on desktop at Figma's 323
  and 223 gaps), a column on mobile.
- **Map:** a static image of the globe (`map.jpg`, the map clipped to the
  1440 globe with its rim, built by `scripts/everywhere-assets.mjs`), 85
  NeighborNet markers (Royal for brothers, Jade for sisters, the Figma pins)
  at their Figma places, and Figma's fade into Warm Snow over both. The frame
  is `--everywhere-map-width` wide (1440 / 1210 / 488, the globe at
  1 / 0.8406 / 0.3388 scale), centred and cropped by the section. The
  markers' positions are generated as percentages into
  `everywhere-markers.module.css`, numbered left to right.
- **Shape-photos:** four, each a tinted rim and a masked group photo
  composited into one image by the same script, drawn above the map's
  fade. On desktop at their Figma places on a centred frame 1440 wide (or
  the screen's width, when wider): from 1440 up they sit at the screen's
  corners; between 1280 and 1440 they keep their 1440 distance from the
  centred text and bleed off the sides instead of sliding over it.
  Below desktop, each tier's shapes are the largest that clear the text,
  towards the tablet and mobile frames' sizes (which, as drawn, overlap
  the stats and subline). Widths, then share in view (top-left / top-right
  / bottom-left / bottom-right): phones to `sm` 194 / 201 / 208 / 208px,
  50 / 50 / 78 / 78% (the bottom two a matched pair, the same size, bleed
  and share, their centres on one line); `sm` 266 / 215 / 208 / 208, 89 /
  100 / 100 / 100%;
  `md` 292 / 251 / 269 / 224, 53 / 63 / 100 / 100% (the top-left bleeds
  where the heading meets it at 768); `lg` the same sizes, 97 / 100 / 100
  / 100%. They were solved over every width from 360 to 1279, 10px
  apart, and checked to 1920: each box, grown by its full scroll and
  pointer drift, stays 7.5px or more clear of every text line, stat and
  the button at every width; the top two start above the map and the
  bottom two end below it, and no two shapes meet.
- **Motion,** all on the compositor (one-shot Web Animations of transform and
  opacity, created paused on their first frame and played as each part
  comes 15% into view; scroll parallax written straight to `translate3d`; no
  per-frame easing, Lenis smooths the scroll):
  - Shapes grow from 0.92 as they fade in; drift up through the section's
    scroll (`--everywhere-shape-drift` times their depth: 0.9, 0.6, 1 and
    0.75); and, with a fine pointer only, drift towards the cursor
    (`--everywhere-pointer-drift` times their depth), eased there by a CSS
    transform transition. Pointer moves are read at most once a frame and
    only while the section is on screen. No hover effect.
  - Stats rise and fade in one by one, in reading order (no count-up).
  - The map fades in growing from 0.96 as it enters view. The markers have
    their own trigger: once the map's top has risen `--everywhere-pin-trigger`
    (45%) up the viewport, so the map is properly on screen, they pin on left
    to right, each dropping in from nothing with a slight overshoot, 12ms
    after the last (about 1.4s for all 85). Once only.
  - Reduced motion: nothing is created; everything is in place. The DOM is
    the same either way, so the server and client always agree.

| Token                                                                                          | Value                               | Use                                                                                                                                                            |
| ---------------------------------------------------------------------------------------------- | ----------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `--aspect-everywhere-map`                                                                      | 1440 / 795                          | The map frame                                                                                                                                                  |
| `--everywhere-map-width`                                                                       | 30.4936rem / 75.6549rem / 90rem     | The map frame's width (mobile / tablet / desktop)                                                                                                              |
| `--everywhere-wave-height`                                                                     | max(1.25rem, 2.2222vw rounded)      | The subtle top edge's band                                                                                                                                     |
| `--ease-everywhere-enter`                                                                      | `cubic-bezier(0.22, 1, 0.36, 1)`    | Shape, stat and map entrances; the pointer drift                                                                                                               |
| `--ease-everywhere-pin`                                                                        | `cubic-bezier(0.34, 1.56, 0.64, 1)` | A marker pinning on: a slight overshoot, then settle                                                                                                           |
| `--duration-everywhere-shape` / `--everywhere-shape-from-scale`                                | 900ms / 0.92                        | A shape's grow-and-fade entrance                                                                                                                               |
| `--everywhere-shape-drift`                                                                     | 5rem                                | A shape's scroll drift across the section, times its depth                                                                                                     |
| `--everywhere-pointer-drift` / `--duration-everywhere-pointer`                                 | 0.875rem / 700ms                    | A shape's furthest drift towards the cursor (times its depth), and how long it trails it                                                                       |
| `--duration-everywhere-stat` / `--duration-everywhere-stat-stagger` / `--everywhere-stat-rise` | 700ms / 140ms / 1.5rem              | Each stat's rise-and-fade, the delay between stats, and how far each rises                                                                                     |
| `--duration-everywhere-map` / `--everywhere-map-from-scale`                                    | 900ms / 0.96                        | The map's fade-and-grow entrance                                                                                                                               |
| `--everywhere-pin-trigger`                                                                     | 45%                                 | How far up the viewport the map's top must rise before the markers start (a line, not a share of the map, which is wider than the screen on tablet and mobile) |
| `--duration-everywhere-pin` / `--duration-everywhere-pin-stagger` / `--everywhere-pin-drop`    | 420ms / 12ms / 0.75rem              | Each marker's drop-in, the delay between markers (left to right), and how far each drops                                                                       |

## Stories snippet

The landing page's stories snippet (Figma 84:219, tablet 279:507, mobile
296:1295; hover 249:59; story views 246:85 and 249:18, and their tablet and
mobile frames), built in `src/app/landing/people-stories-section.tsx`,
`people-stories-field.tsx` and `story-overlay.tsx`.

- **Content:** "But a number can't show you what it actually feels like. The
  people can." ("The people can" in `landing-cyan`) and "View Stories" (to
  `/stories`), in `TextReveal`, with six floating headshot shapes round them.
  The six stories are placeholders in one file, `story-snippets.ts` (four
  invented, flagged `placeholderStory`); the portraits and story photos are
  real. Swap the file for YM's real stories.
- **Layout:** the field follows the frames (360 x 734, 768 x 886,
  1440 x 1114), centred and capped at their widths; the headshots scale
  0.489 / 0.674 / 1. On mobile three sit above the copy and three below. On
  desktop the two right-hand headshots are placed from the right edge, so
  they stay on screen down to 1280.
  The NeighborNet switcher below rises under the field's empty foot by
  `--stories-switcher-overlap` (84 / 136 / 92px), inside its own Warm Snow
  headroom: this section paints above it (`z-1`, under the everywhere
  section's `z-10`), its own Warm Snow stopping that far above its foot, so
  the headshots, their pops and floats stay on top while the switcher's
  edges drift up behind them (at least 25px clear of the lowest headshot
  while it is on screen, at 1440 x 1300; more on shorter screens).
- **Motion:** the shared shape motion (`src/lib/shape-motion.ts`, also used
  by the everywhere section): each headshot grows and fades in on entering
  view and, with a fine pointer, drifts towards the cursor; a slow CSS float
  (`--stories-float-*`) keeps them alive, each on its own period. They do not
  orbit.
- **Hover pop** (fine pointer, or keyboard focus): the headshot's own
  silhouette (`mask-*.png`, its alpha, built by `scripts/stories-assets.mjs`)
  sits behind it at `--stories-pop-size`, in a colour picked at random from
  the brand palette less Warm Snow and white (`POP_COLORS` and
  `pickPopColor` in brand-palette.ts, shared with the Stories gallery) (never the colour that headshot
  showed last), and slides out from `--stories-pop-from-scale`. Transform and
  opacity only; no other hover effect.
- **Story overlay:** clicking opens that person's story over the page (not a
  route) in the hover's colour (on touch, a colour picked then). The overlay
  is the `BlobReveal` layer itself: it sweeps in from a random side to cover
  the page, the content fades in (`--duration-stories-fade`); closing fades
  the content and sweeps the blob back out the way it came. It is a Base UI
  dialog portalled into `<body>` (focus trap, Escape, inert page, scroll lock;
  Lenis stopped while open); Back closes it (one same-URL history entry), and
  the page keeps its scroll position. Text, and the "View the full story"
  button's tone, flip by the colour's luminance (`needsDarkText` in
  `brand-palette.ts`, the page transition's threshold). The button goes to
  `/stories/[slug]` through the page transition, whose cover sweeps over the
  overlay.
- **Story view layout:** the whole story fits one screen with no scrolling
  (the overlay's scroller is only a fallback for extreme screens): the text
  keeps its natural height (sizes trimmed from Figma's: pull-quote
  `text-landing-copy`, `text-mobile-display` from `xl`; narrative and
  attribution `text-body`, `text-landing-copy` from `xl`) and the photo band
  takes the rest, up to `--stories-photo-height` and down to
  `--stories-photo-min`. On landscape phones (the `short:` height) the photo
  is a column beside the text. Each photo is pre-cropped to its Figma framing
  (`scripts/stories-assets.mjs`; Mustafa's to the front row, as in 249:18).
  Desktop's band is wide and short, so Maryam, Layla, Bilal and Yusuf have a
  wider desktop crop each (art-directed from `xl`), 2.4:1 with the face 30%
  down and shown at `object-position: 50% 30%`, keeping the face above the
  wavy edge at any desktop band height.
- **Layered edges:** two wavy edges in one frame `--stories-pair-height`
  tall at the photo's foot: the photo shows above the first, the random
  colour between the two, and the lighter band (Warm Snow at 10% over the
  colour) below the second: the site's two-tone layered depth, with no new
  shade. Desktop draws the hero wave's own pair, as in `HeroWave` (one blob,
  and the same blob bigger and offset below it; masks `edge-pair-photo` and
  `edge-pair-band`). Tablet and mobile draw the Figma story views' own pair
  (279:519, 296:1307: the colour's blob and the band's, at Figma's places,
  cropped to the frame's width; masks `edge-pair-*-tablet` / `-mobile`, from
  `scripts/story-view-edges.mjs`), so the two edges follow each other as in
  Figma. (They had two unrelated single-edge masks, the band's a mirrored
  hero edge, so its wave never followed the photo's.) Every story uses the
  same pair, as on desktop (Figma draws Mustafa's views with an arc of its
  own). Then the quote mark (Figma's vector, white at 6%), the pull-quote,
  the narrative and the attribution. On mobile and tablet the quote mark sits
  with the quote as in Figma (98 / 146 wide, its top 38 / 70 above the
  quote's, at the text's left edge, behind the text), and the text starts
  Figma's 34 / 60 below the photo's foot; the story is centred in whatever
  room the screen leaves, the mark moving with it. Desktop sets the quote beside the narrative; tablet stacks
  them (the quote centred); mobile centres everything, with a full-width
  button. The close button is the site's shared `.ym-close` (Material
  `close` on a white square, turning 90deg on hover, as in the menu; no turn
  under reduced motion) and stays top right.
- **Reduced motion:** no entrance, drift or float; the pop appears without
  sliding; the overlay opens and closes at once. The DOM is the same either
  way, so the server and client agree.

| Token                                                                        | Value                                        | Use                                                                                                                                                       |
| ---------------------------------------------------------------------------- | -------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `--duration-stories-shape` / `--stories-shape-from-scale`                    | 900ms / 0.92                                 | A headshot's grow-and-fade entrance (the everywhere section's values)                                                                                     |
| `--stories-pointer-drift` / `--duration-stories-pointer`                     | 0.875rem / 700ms                             | A headshot's furthest drift towards the cursor (times its depth), and how long it trails                                                                  |
| `--stories-float-distance` / `--duration-stories-float`                      | 0.5rem / 6s                                  | The idle float's rise and period (each headshot 0.9 to 1.2 times it, out of step)                                                                         |
| `--stories-pop-size` / `--stories-pop-from-scale` / `--duration-stories-pop` | 135% / 0.74 / 420ms                          | The pop's size behind the headshot (1.35x, subtler than Figma's 1.54x), its resting scale (about 1 / 1.35, hidden behind the portrait), and its slide-out |
| `--ease-stories`                                                             | `cubic-bezier(0.22, 1, 0.36, 1)`             | The pop, the drift and the content fade                                                                                                                   |
| `--stories-photo-height` / `--stories-photo-min`                             | 21.875rem / 30.25rem / 37.5rem; 6.25rem      | The story view's photo band at most (mobile / tablet / desktop), and at least when the text needs the room                                                |
| `--stories-edge-seam`                                                        | 1px                                          | The wavy edges' masks' overlap with the plain part, so no hairline shows                                                                                  |
| `--stories-pair-height`                                                      | min(22.5vw / 18.49vw / 11vw, 14dvh), rounded | The layered edges' frame (mobile / tablet / desktop): 81px at 360, 142px at 768, 143px at 1440 x 1024, 101px at 1280 x 720                                |
| `--duration-stories-fade`                                                    | 400ms                                        | The story's content fading in once covered, and out before the blob leaves                                                                                |

## Stories gallery

The Stories page's centrepiece (Figma 401:3786, tablet 414:754, mobile
414:1225), built in `src/app/stories/stories-gallery.tsx` (the section),
`stories-gallery-field.tsx` (the field), `gallery-lens.ts` (the lens, pure
maths) and `gallery-people.ts` (the faces). "Pick someone. Get their story."
(`text-mobile-section`, `text-landing-section` from `md`) and its line
(`text-body`, `text-landing-copy` from `md`) in `TextReveal`, over a
full-bleed band of the community's faces on Warm Snow, after the Stories
hero's wave and before the closing CTA.

- **Spacing (tighter than Figma, outside the band only):** the heading
  112 / 88 / 80 below the section's top (desktop / tablet / phones; Figma
  196), the band 64 / 48 / 32 under the line, and the section's foot
  48 / 48 / 40 under the band. The band and its lens are Figma's.

- **The field:** an endless honeycomb of the 23 Figma faces (columns
  `--stories-gallery-column` apart, rows `--stories-gallery-row`, odd
  columns half a row lower; 238 and 232 units on desktop, a little tighter
  than Figma's 250 and 245) seen through a fisheye lens fixed at the band's
  centre. Across, a face `dx` from the centre is drawn at `R tanh(dx / R)`;
  sizes fall as `sech²(r / R)` (its derivative, so neighbours never
  overlap), less a little more round the centre
  (`--stories-gallery-focus-boost`). Rows keep their spacing, and faces
  shrink as they near the band's top and bottom
  (`--stories-gallery-content`). R is `--stories-gallery-lens`, grown in
  proportion where the band's half-width is more than
  `--stories-gallery-reach`, so wide screens are filled to the edge.
- **Per breakpoint:** desktop is Figma's field a little tighter: 11rem
  faces, Figma's lens, three rows; 27 faces at 1440, the columns 231, 426,
  570 and 664 from the centre at 1, 0.85, 0.65, 0.44 and 0.28 of a face.
  Tablet and mobile deviate from their frames (approved) so the field reads
  as one to drag: smaller faces (7.5rem, 6rem), a tighter lens (3.4 and 2.6
  faces) and five rows, the outer faces small at or across the sides. Every
  length is in faces, so each scales as a unit with its face size (the
  phone's band is 538px). At rest: 31 faces at 768 (39 from 834), 17 on
  phones from 360 to 430 (six of them across the sides up to 393), where
  Figma shows 7.
- **Focus (watchOS-style):** always the band's centre, on every device:
  whatever is panned to the middle is full size, and faces shrink towards
  the edges. The cursor never changes a face's size; dragging moves faces
  through the centre.
- **Endless loop:** cell (i, j) shows face `(i + 10 r) mod 23` of
  `LATTICE_ORDER` (r its axial row), which spreads the faces as far apart as
  the lattice allows: a face's nearest repeat is 4.6 columns away, so only
  the band's small edge faces ever repeat. The order keeps Figma's faces
  round its centre face (all six with a story among them); four edge cells
  show another face. A fixed pool of face nodes is recycled: a cell takes a
  free node as it comes into view and gives it back as it leaves, swapping
  only its image (every face is fetched and decoded once the band is near).
- **Pan:** a mouse drags the field any way; a horizontal wheel (a trackpad's
  sideways swipe) pans it, and vertical wheels always scroll the page. A
  press that moves less than `--stories-gallery-drag-threshold` stays a
  click; a drag's click is dropped. Lenis is held off with
  `data-lenis-prevent` only while a drag is under way. A release glides to a
  stop (`--duration-stories-gallery-glide`).
- **Touch: the band owns its gestures.** Any swipe that starts inside the
  band pans the field, in any direction (`touch-action: none`); the page
  scrolls from anywhere outside it (the hero, the heading, the margins and
  the sections below leave ample room). A touch that moves less than
  `--stories-gallery-drag-threshold` is a tap and opens the face.
- **Drag hint (fine pointers):** "Drag to explore", the NeighborNets map's
  hint chip (Obsidian, `text-nav` semibold in Warm Snow), below and right of
  the cursor (`--stories-gallery-hint-offset`), following it. It fades in as
  the cursor comes onto the band and out after
  `--duration-stories-gallery-hint`, as the cursor leaves, or as a drag (or
  a sideways wheel pan) starts; once the field has been panned it does not
  return. It fades over `--duration-stories-gallery-hint-fade` (the map
  hint's), and appears without fading under reduced motion.
- **Hover pop:** the landing stories snippet's (`pickPopColor` in
  brand-palette.ts, `--stories-pop-*`): each time the cursor reaches a face
  its own silhouette (`<face>-mask.png`) slides out behind it in a random
  brand colour, never that face's last. Inside the face's layer, so it
  scales with the lens.
- **Quote chip:** beside the hovered face (a mouse) or the face focused
  from the keyboard (panned to the centre), at a fixed size whatever the
  face's (`max-w-64`, `max-w-80` from `xl`, fitting its text): the story
  pages' quote mark (`quote-mark-solid.svg`, a full-opacity copy of their
  6% white mark built by `scripts/stories-chip-quote-mark.mjs`, as a mask
  in the chip's text colour), the quote (`text-nav` medium, two lines at
  most) and "Name, YM City" (`text-nav` bold), on the face's pop colour
  with Obsidian or white text by its luminance (`needsDarkText`, as the
  story overlay). The 17 faces with no story read "Story coming soon"
  (never their story page's placeholder quote). It sits
  `--stories-gallery-chip-gap` from the face on whichever side has room (the
  roomier if neither fits), centred on it and kept that far inside the band;
  above the faces, under the hint.
  - **Entrance, the leadership panel's blob sweep, from the left:** one
    of the curated BlobReveal shapes (`--blob-reveal-shape-*`, a fresh one
    each play, never the last; `data-shape`) masks the chip, a square
    `--stories-gallery-chip-sweep-size` of the chip's width centred on it,
    so at rest it covers the chip. It starts `--stories-gallery-chip-sweep-from`
    chip widths to the left (its right edge just off the chip) and sweeps
    right over `--duration-stories-gallery-chip` (320ms) on the site's
    blob-reveal ease, uncovering the colour and the quote behind its organic
    leading edge. Chrome repaints an animated `mask-position` (or
    `clip-path`) every frame, so the sweep is made of transforms: the masked
    layer slides right while its face (colour and content) slides back by as
    much, holding the quote still under the moving blob. The masked layer's
    box is widened 20rem each side (`-mx-80 px-80`, the mask placed on its
    content box) so the blob never meets its clip edge. Each new face
    re-sweeps from the left; a sweep in progress is replaced.
  - **Lift:** a soft shadow under its face (`shadow-stories-gallery-chip`,
    the NeighborNets search float: Obsidian 8% close, 14% wide), revealed
    with it by the sweep, so it reads above the face's pop shape.
  - **Exit:** a quick opacity fade (`--duration-stories-gallery-chip-exit`).
  - It hides while the field is dragged, gliding or wheel-panned and comes
    back as it settles, on the face then under the cursor; it adds to the
    pop. Touch has no chip: a tap opens the story. Reduced motion: it simply
    appears and disappears. Its text is written only when its face changes;
    it moves by one transform, only when its face moves. It is
    `aria-hidden`: each person's screen-reader link carries the quote (or
    "story coming soon") in its name. Four of the six quotes (Yusuf, Layla,
    Bilal, Maryam) are placeholder text until YM's real ones arrive.
- **Click:** each face links to `/stories/[slug]` through the page
  transition, whose cover takes the face's pop colour
  (`data-transition-color`; on touch the colour is picked as the face is
  pressed). Under reduced motion the link navigates directly.
- **Keyboard and assistive tech:** the pool's nodes are hidden from both;
  the 23 people are a list of links ("Rahmah K.'s story") in the band.
  Focusing one pans its nearest face to the middle
  (`--duration-stories-gallery-pan`) and pops it.
- **Performance:** each face is its own layer (`will-change: transform`),
  rastered at full size and only ever scaled down (scale at most 1), so it
  stays sharp with no repaint. One frame loop writes only transforms that
  changed, runs only while something moves and the band is on screen, and
  skips faces under `--stories-gallery-cull` or off the band.
- **Reduced motion:** no glide or easing: drags and the keyboard move the
  field directly, and the pop and hint appear without sliding or fading.
- **Watermark:** Figma's two YM discs, fixed behind the field's middle.
- **Faces:** `scripts/stories-gallery-assets.mjs` rebuilds each from its
  Figma image fill, crop and blob path (`faces.json`) at 3x the full face
  (528px), with its pop mask. Six faces have a story (`STORY_SNIPPETS`);
  the other 17 are placeholders (`community-<face>`, "Community member n"),
  flagged in `gallery-people.ts`, until YM provides their stories.

| Token                                                  | Value                                              | Use                                                                                               |
| ------------------------------------------------------ | -------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| `--stories-gallery-face`                               | 6rem / 7.5rem from md / 11rem from xl              | A face at full size (at the centre); the field's unit                                             |
| `--stories-gallery-column` / `--stories-gallery-row`   | 1.35 / 1.32 faces                                  | The lattice's spacing, unlensed (238 and 232 units on desktop; Figma's 250 and 245)               |
| `--stories-gallery-lens` / `--stories-gallery-reach`   | 2.6 / 3.4 from md / 4.54545 from xl; 4.09091 faces | The lens radius (desktop's Figma's 800 units), and the half-width past which it grows (720 units) |
| `--stories-gallery-lens-y`                             | 0.6                                                | How much vertical distance counts towards a face's size                                           |
| `--stories-gallery-focus-boost`                        | 0.1                                                | How much smaller than the lens alone the centre's neighbours are                                  |
| `--stories-gallery-band` / `--stories-gallery-content` | 5.6 / 5.4 from md / 4 from xl; 2.55 / 1.85 from xl | The band's height, and how far from its middle faces may be                                       |
| `--stories-gallery-cull`                               | 0.06                                               | Faces smaller than this are not drawn                                                             |
| `--duration-stories-gallery-glide`                     | 325ms                                              | A released drag's glide (its speed falls by e every this long)                                    |
| `--duration-stories-gallery-pan`                       | 160ms                                              | The keyboard panning a face to the middle (time constant)                                         |
| `--stories-gallery-drag-threshold`                     | 6px                                                | A press moving less than this stays a click                                                       |
| `--duration-stories-gallery-hint`                      | 2000ms                                             | How long "Drag to explore" shows as the cursor comes onto the band                                |
| `--stories-gallery-hint-offset`                        | 1.25rem                                            | The hint's distance below and right of the cursor                                                 |
| `--duration-stories-gallery-hint-fade`                 | the map hint's (240ms)                             | The hint's fade in and out (standard button ease)                                                 |
| `--stories-gallery-chip-gap`                           | 0.75rem                                            | The chip's distance from its face and from the band's edges                                       |
| `--duration-stories-gallery-chip` / `-exit`            | 320ms / 140ms                                      | The chip's blob sweep and its exit fade                                                           |
| `--ease-stories-gallery-chip`                          | the blob reveal's                                  | The sweep's ease                                                                                  |
| `--stories-gallery-chip-sweep-size`                    | 200%                                               | The blob mask's width, of the chip's (a square, centred on the chip)                              |
| `--stories-gallery-chip-sweep-from`                    | 1.5                                                | Where the sweep starts: this many chip widths to the left                                         |

## Story pages

The story pages, `/stories/[slug]` (Figma 413:69, tablet 414:1264, mobile
414:1418), one per face in the Stories gallery, all on one template
(`src/app/stories/story-page.tsx`), generated at build. The data is
`story-pages.ts`, joined to `gallery-people.ts` by slug. The same template
serves the team's pages from the Stories alumni row (see "Stories alumni")
as its **alumni variant** (`variant: "alumni"`): everything below except the
three accordions, the attribution naming their role and NeighborNet.

- **Content:** the six stories (Rahmah's from Figma, the other five as YM
  provided them) take their name, city, sister or brother and pull-quote
  from `STORY_SNIPPETS`, so they agree with the landing's story overlay. The
  other 17 are placeholders (`placeholder: true`), every word a stand-in to
  swap, their sister or brother from their gallery face; their pages are not
  indexed and the sitemap lists only the six.
- **Hero:** on Warm Snow, "All Stories" (the standard button's back link, to
  `/stories`) and the headline in Boldonse (`text-lead`, `text-mobile-display`
  from `md`, `text-landing-section` with Figma's 77px lines from `xl`), its
  last word in Landing Cyan, revealed with `TextReveal`. Desktop sets them in
  a row (the headline 650 wide on the right), tablet and mobile stack them.
  Below, the person's photo runs full-bleed, edge to edge, in a band
  between a top and a foot edge: organic shapes parting to show the person
  (`band-*.svg`, built by `scripts/story-page-assets.mjs`, as masks
  stretched to the width like the closing CTA's shape). Four shapes, from
  the site's own edges: 0 Figma's two Warm Snow blobs tilted 5.17deg
  (Rahmah's); 1 the landing hero's wave (above, mirrored and turned over;
  below, as it is), a double wave; 2 the closing CTA's photo window (its
  top edge and wavy foot, deepened 2.6x), an arch; 3 the Stories hero's
  wave above (mirrored, turned over) and the NeighborNets hero's below
  (deepened 4x), a dome over a curved foot. Rahmah keeps 0; everyone
  else takes 1, 2 and 3 in turn (gallery order). Each edge sits as high
  (the top, never above a floor) and as low (the foot) as it can while the
  top clears the back button and headline by 24 and the foot the
  attribution by 40, in every frame. The sides are straight and flush: each
  edge eases out to the band's full height toward the sides (weighted
  |2x/W - 1|^3, none in the middle), so no shape curls into a corner and the
  photo meets both edges of the viewport. Each edge is traced from its
  source to a fraction of a unit and written as a smooth vector curve
  (cubic Béziers through 48 points), every band SVG with
  `preserveAspectRatio="none"` and no fixed size, so it stretches to any
  width crisp, with no letterboxing. The photo is pre-cropped to each frame
  (art-directed) around its subject's head, measured in each source against
  their gallery face so the page shows the very person the gallery does
  (Mustafa the boy in the middle, Layla in the red patterned hijab, Maryam
  in the beige hijab and glasses, Bilal in the white thobe, Yusuf, Muneeb,
  each placeholder's gallery face). The head is sized to about 190 / 170 /
  130px (desktop / tablet / mobile) where the source allows, never zoomed
  past 1.1 / 1.2 / 1.4 source px per px (so it stays sharp), and set left
  of the quote on tablet and desktop, above it on mobile, its top clear of
  the band's top edge above it (whichever shape) and its chin above the
  foot (on mobile, above the pull-quote). A close-up too tall for that
  window is centred in it, its eyes in view. A photo with too little above
  the head (Yusuf's, Muneeb's) gets a strip of its own top rows, blurred,
  added above; it always falls under the Warm Snow. Every crop is lightly
  sharpened at its final size, more if a small source is enlarged (with
  Lanczos, to at least the frame's width) or the source is soft. It drifts with the
  scroll as the hero passes (`ScrollDrift`, `--story-hero-drift`: 6 / 7 /
  8rem; its layer is that much taller, half above and half below, so no
  edge ever shows; static under reduced motion). Over the band, the shade
  (`--story-hero-shade`, Figma's 42% black as Obsidian, from the right on
  tablet and desktop, from the foot on mobile), the white quote mark (6%),
  the pull-quote (`text-article-title` / `text-landing-copy` /
  `text-mobile-display`, bold) and the attribution ("— Name, YM City",
  extra bold, `text-nav` / `text-body` /
  `text-landing-copy`), placed as in each frame. The hero is 958 / 1024 / 981
  tall; it loads with the page (no entrance).
- **Story:** the three-paragraph narrative (medium; `text-body`,
  `text-article-title` from `md`, `text-landing-copy` from `xl`), on the right
  on desktop (610 wide), then three accordions: "How she / he started", "The
  turning point", "Where she / he is now", divided by 1px `border` rules
  (Figma's #c3c3c3, the nearest semantic rule colour). Behind, a faint
  watermark (4%): the sisters' Jade "ym" roundel or the brothers' Royal
  monogram, the all-about section's marks, drifting with the scroll as the
  section passes (`ScrollDrift`, `--story-watermark-drift`: 8 / 10 / 12rem;
  static under reduced motion).
- **Accordions** (the shared `Accordion`, `components/site/accordion.tsx`,
  the page's only client code; the About FAQ uses it too): open at first,
  as in Figma. The title is a button (`aria-expanded`,
  `aria-controls`; Enter and Space) that closes and reopens it: the body's
  row eases between nothing and its height and the chevron
  (`keyboard_arrow_down`, turned up when open) turns, over
  `--duration-story-accordion`; a closed body is `inert`. Under reduced
  motion they open and close at once.
- **Closing CTA:** the standard `ClosingCta` with this page's photo (the
  brothers lifting a brother, 413:129, pre-cropped to Figma's framing).

| Token                                               | Value                                                             | Use                                                                             |
| --------------------------------------------------- | ----------------------------------------------------------------- | ------------------------------------------------------------------------------- |
| `--story-hero-shade`                                | Obsidian at 42%                                                   | The hero's shade under the pull-quote                                           |
| `--story-hero-shade-from` / `--story-hero-shade-to` | 31.42% / 46.19%; 47.07% / 67.12% from md; 45.76% / 62.69% from xl | The shade full to the first stop, clear from the second (Figma's)               |
| `--duration-story-accordion`                        | 300ms                                                             | An accordion opening or closing, and its chevron turning                        |
| `--story-hero-drift`                                | 6rem / 7rem from md / 8rem from xl                                | The hero photo's parallax drift within its band (its layer is this much taller) |
| `--story-watermark-drift`                           | 8rem / 10rem from md / 12rem from xl                              | The watermark's parallax drift as the story section passes                      |

## Stories alumni

The Stories page's "Or hear from the Young Muslims team" section, under the
gallery (Figma 587:1538, tablet 593:1673, mobile 593:1733), built in
`src/app/stories/alumni-section.tsx` (server) with `alumni.ts` (data).

- **Content:** "Or hear from the Young Muslims team." (`text-mobile-section`,
  `text-landing-section` from `md`, extra bold; Figma's tablet 36px has no
  token and takes the 40px section size, as "Word on the street" does) and
  "Learn a bit about where the people that run Young Muslims came from."
  (medium; `text-body`, `text-article-title` from `md`, `text-landing-copy`
  from `xl`), in `TextReveal`. Then a card per team member: the photo
  (285 x 282; 133 x 131 on mobile), the NeighborNet on a Royal tag
  (`text-article-meta` semibold, white), the name (`text-article-title`
  bold) and role (`text-nav` medium, `text-caption`). Today the team is
  Muneeb Syed alone; more are coming from YM (an entry each in `alumni.ts`
  and its source in `scripts/alumni-assets.mjs`).
- **Layout:** from tablet the cards are 285 wide, left-aligned and 40
  apart, wrapping as they run out of room (a flex wrap, not a fixed grid):
  a single card sits at the left inset exactly as in Figma (90 / 64, capped
  at 1440) with no empty columns beside it, and more fill in beside it,
  four to a row on desktop, two on tablet. Mobile stacks them, each photo
  beside its text (24 apart).
- **Photos:** each card's is its source centred to cover the box
  (`scripts/alumni-assets.mjs`): Muneeb's is his Figma fill (vendored,
  `muneeb-syed-source.png`, only 400px square). Their pages' hero crops
  come from `scripts/story-page-assets.mjs`.
- **Hover** (fine pointer, or keyboard focus): the "Word on the street"
  cards' hover, their CSS module reused as is: the photo rests in one of
  their three blobs (in turn along the row) and grows into the square under
  the 32% Obsidian overlay as "View ↗" rises in. The Warm Snow frame is clipped 1px outside the photo, as the street cards' (see "Word on the street"), so no hairline of photo shows along the box's edge. No hover on touch.
- **Click:** each whole card links to `/stories/<slug>`, the story page's
  alumni variant, through the page transition (BlobReveal), its cover in
  Royal (`data-transition-color`).
- **Entrance:** each card's photo grows and fades in (the shared shape
  motion, the street cards' tokens), one at a time
  (`--duration-stories-alumni-stagger`). None under reduced motion.

| Token                               | Value                                             | Use                                       |
| ----------------------------------- | ------------------------------------------------- | ----------------------------------------- |
| `--duration-stories-alumni-stagger` | `var(--duration-everywhere-stat-stagger)` (140ms) | The delay between cards entering together |

## Store split

`src/app/store/store-split.tsx` and `store-split.module.css`: the Store page's
hero (Figma 456:3296 desktop, 456:3556 tablet, 456:3698 mobile; hover
456:3515, 456:3807, 456:3876), then the closing CTA (456:3355, tablet
456:3611, mobile 456:3753) and the shared footer.

- **A sticky hero:** the split is `StickyHero`'s pinned panel, exactly the
  viewport's height (`100dvh`, `fullHeight`) on every device, with no minimum, under the
  overlaid site header ("Store" as the current page; the scrim follows
  StickyHero's marker). The closing CTA scrolls up over it. It has no wave of
  its own (`wave="none"`): the CTA's wavy top is the hand-off, its section
  clear above the wave (`ClosingCta overHero`), so the split shows there and
  the wave rises over it. The CTA is shorter than the viewport, so the split
  stays pinned while the footer follows too (`holdThroughFooter`).
- **Layout:** side by side from `md`; stacked on phones, Brothers above,
  each half half the viewport.
- **Each half:** its photo covering it (centred), an Obsidian shade rising
  from the foot (40% up to 44% of the way, then clearing:
  `bg-linear-to-t from-brand-obsidian/40 from-44% to-transparent`), then,
  centred, the name in Boldonse Pure White (`text-mobile-display` 32 /
  `text-tablet-display` 40 from `md` / `text-display` 56 from `xl`) and its
  button 20px below (16 from `xl`).
- **Buttons:** the dark standard button. Brothers: `StandardButton
tone="dark"` "Enter", to https://www.ymsite.com/ in a new tab. Sisters:
  their store isn't open, so `StandardButtonStatic tone="dark"` "Coming
  soon": the same label and Warm Snow underline as text (not a link or a
  control: it can't be focused or clicked), no arrow, no fill on hover;
  screen readers hear "The sisters' store is coming soon".
- **Hover (a fine pointer):** at rest both photos are black and white (a CSS
  `grayscale` filter on the colour originals, so one photo serves both
  states). Hovering anywhere on a half, or focusing its button, fades its
  photo to colour and, together, grows it `--store-split-hover-scale` within
  the half, which clips it, over `--duration-store-split-hover`; leaving
  reverses both. Filter and transform only, on a promoted layer.
- **Touch:** no hover, so the photos show in colour (the hover frames'
  state), at their resting size.
- **Reduced motion:** the photo still fades to colour, but doesn't grow.
- **Photos:** `scripts/store-assets.mjs` vendors Figma's colour fills to
  `design-assets/figma/store/`: the brothers' at 3200 wide (from 4096; about
  2x as drawn), the sisters' at its full 1365 x 2048, the largest Figma has.
- **Closing CTA photo:** the sisters on the boardwalk by the lake, Figma's
  fill (1200 x 1600, the largest it has), art-directed
  (`scripts/store-cta-assets.mjs`): each frame's framing matched against the
  fill, cropped to what the CTA's photo layer shows there (tablet widened
  and mobile the whole fill, so wider screens keep the whole group), and
  rendered 2880 / 2560 / 2400 wide (2x a 1440 desktop and a 1279 tablet, 3x
  a phone) with Lanczos and light sharpening. The fill caps the detail (the
  group spans about 880 of its pixels; desktop enlarges it about 1.2x): a
  larger original from YM is the only full fix.

| Token                          | Value                          | Use                                                   |
| ------------------------------ | ------------------------------ | ----------------------------------------------------- |
| `--store-split-hover-scale`    | 1.084                          | A hovered half's photo's growth (Figma: 1878 vs 1732) |
| `--duration-store-split-hover` | 600ms                          | The photo's fade to colour and its growth, in and out |
| `--ease-store-split-hover`     | `cubic-bezier(0.4, 0, 0.2, 1)` | Their easing: an even fade                            |

## Site footer

The shared footer (Figma 273:618, tablet 280:843, mobile 298:1459), in
`src/components/site/site-footer.tsx`, with `footer-scroll-layers.tsx`
(client: the shapes and tagline motion), `footer-shapes.ts` (the shape
paths) and `site-footer.module.css`. Every page inherits it from the root
layout.

- **Easter egg (load-bearing, unchanged):** the bottom-edge montage, its
  listeners (scroll, resize, wheel, touch, keydown), `isAtPageBottom`,
  `canPlay` (footer on screen, no `<html>` overflow lock from the entry
  animation or menu, no open dialog), the page translation it shares with
  the header through `FooterPageStage`, and its timings are left exactly as
  they were. The visual layers below only write transforms on their own
  elements inside the clipped wrapper and change no layout. Verify with
  `bun run test:footer` (batch routes with `FOOTER_AUDIT_ROUTES`).
- **Dark surface:** one organic shape (`.surface`): the Obsidian ground with
  the wavy top as its own edge (`footer/wave.svg`, a vector band over the
  solid body), rising `--footer-wave-height` above the footer's box. It is
  absolutely positioned, so the box (794px on mobile, 525 from tablet, its
  bottom the document's bottom, which the Easter egg reads) is unchanged.
  It is the clip for the shapes and tagline, so the shapes rise into the
  wave and are cut by its curve, not a straight line.
- **Layout:** Desktop: the
  logo (to `/`), the nav and the contact block in a row at 80px insets;
  tablet: logo and contact left, nav right; mobile: stacked and centred at
  32px gutters. The bottom line: "© Young Muslims 2026" and "Made by Kalos
  Studio" (Slate, underlined, to kalos.so in a new tab), the four social
  links (32px, new tabs) and Privacy Policy / Donor Privacy (PLACEHOLDER
  links, `/privacy` and `/donor-privacy`), all `text-footer-legal` Bold.
- **Nav:** two columns (Find a Chapter, Who We Are, Stories, Donate; The
  Feed, Store), `text-nav` SemiBold Warm Snow; hover is the label roll only
  (`.ym-cta-roll`, no arrow).
- **Contact:** the copy and "Contact us", the dark `StandardButton` (Warm
  Snow on Obsidian), to `/contact`.
- **Shapes (all sizes; tablet and mobile added beyond the frames):** a
  royal pair from the left
  and a jade pair from the right (the green turned
  `--footer-shape-rotation`), each the brand colour with its smaller partner
  under a 10% Warm Snow layer (Figma's lighter shades, no extra colours).
  Placed in units of `--footer-shape-unit` (the desktop frame's height;
  10rem on mobile and 15rem on tablet, so they read subtly), so they keep
  their size at any width. On mobile and tablet each pair rests lower
  (`--footer-shape-offset-*`), so its crest stays below the seam with the
  section above. As the footer scrolls into view they slide in from
  `--footer-shape-drift` out, and recede on the way back up.
- **Tagline:** "FOR THE YOUTH. BY THE YOUTH." in Boldonse, Warm Snow at 12%
  (`text-footer-tagline`, `-tablet`, `-mobile`: 40 / 38 / 29px, as
  Boldonse's glyphs stand about 1.21x the font size), drifting `--footer-marquee-drift` with the scroll (the show-you
  marquee's mechanic).
- **Wavy top:** the surface's own edge is the hand-off on pages without
  `ClosingCta`; where `ClosingCta` is used, its wavy foot (with the
  parallax) meets it over the Obsidian band.
- **Social icons:** each `footer-*.svg` holds its own glyph (Facebook and X
  were swapped on disk and are fixed), which also fixes the menu's icons.
- **Reduced motion:** the shapes sit in place and the tagline is still; the
  label roll and button hover are instant; the Easter egg is suppressed as
  before. The DOM is the same either way.

| Token                                           | Value                                                         | Use                                                                                                             |
| ----------------------------------------------- | ------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| `--text-footer-legal`                           | 0.625rem, -2%                                                 | The bottom line                                                                                                 |
| `--text-footer-tagline` / `-tablet` / `-mobile` | 2.5rem / 2.375rem / 1.8125rem, -2%                            | The tagline (Figma's 48.6 / 46.2 / 35.3px-tall glyphs)                                                          |
| `--footer-frame-height`                         | 32.8125rem                                                    | The desktop frame's height: the unit the shapes are placed in                                                   |
| `--footer-shape-unit`                           | 10rem / 15rem / frame height                                  | The shapes' unit on mobile / tablet / desktop                                                                   |
| `--footer-shape-offset-blue` / `-green`         | 1rem / 12.5rem (mobile), 1.5rem / 18rem (tablet), 0 (desktop) | How much lower each pair rests on the smaller screens, so its crest stays below the seam with the section above |
| `--footer-wave-height` / `--footer-wave-seam`   | 6.875rem / 1px                                                | The wavy top band above the box, and its mask seam                                                              |
| `--footer-shape-rotation`                       | 30deg                                                         | The green pair's turn                                                                                           |
| `--footer-shape-drift`                          | 3rem / 4.5rem / 6rem                                          | How far out the shapes start (mobile / tablet / desktop)                                                        |
| `--footer-marquee-drift`                        | 30rem                                                         | The tagline's drift (half either side of its place)                                                             |

## NeighborNets hero

The NeighborNets ("Find a Chapter") page's hero (Figma 301:2068, tablet
374:247, mobile 401:1230): `NeighborNetsHero` in
`src/app/neighbornets/neighbornets-hero.tsx`, the landing hero's
`StickyHero` shell with a photo instead of a video, and
`wave="neighbornets"`.

- **Photo:** the group on the field, full-bleed and covering the viewport,
  art-directed per breakpoint (desktop from `xl`, tablet from `md`, mobile
  below) from the Figma fill's original, each crop framed as its frame
  frames it (`scripts/neighbornets-hero-assets.mjs`). The site's film grain
  (`GrainFilter`) lies over it, and the landing hero's 25% Obsidian tint
  keeps the white title legible.
- **Copy:** "FIND YOUR NEIGHBORNET" (Boldonse, `text-mobile-display` to
  `text-landing-display` from `xl`, as the frames' 32 / 34 / 48px) and its
  subline (Figtree SemiBold, `text-nav` / `text-body` from `md` /
  `text-landing-hero-subtitle` from `xl`: the frames' 14 / 16 / 20px),
  centred in white. Like the landing hero, no `TextReveal`.
- **Wave and scrim:** the page scrolls up over the pinned hero behind
  `NeighborNetsHeroWave`; the header scrim follows `StickyHero`'s
  `data-header-hero` marker, as on the landing page.

## NeighborNets map

The NeighborNets page's map (Figma 301:2121, tablet 374:621, mobile
401:1582): `NeighborNetsMap` in `src/app/neighbornets/neighbornets-map.tsx`.
Plain SVG, no map library and no runtime fetch.

- **Geometry:** generated at build time by `scripts/neighbornets-map.mjs`
  (`src/generated/neighbornets-map.ts`): the lower 48 states and DC from the
  US Census 1:10m boundaries (`us-atlas`), projected with the standard US
  Albers conic (`d3-geo`), 1000 map units across. Every NeighborNet's
  coordinates go through the same projection, so a marker can only land
  where its coordinates are, and its state is the state polygon that holds
  it (never the lists' inconsistent `region`). Each state is its own filled
  and outlined path (`data-state`), so it can be targeted (a shared border
  is drawn by both states, identically; a separate borders path would cost
  40 KB more).
- **Markers:** the Figma map's YM circles, Royal for Brothers and Jade for
  Sisters, under the landing map's marker shadow, baked into the image
  (`scripts/neighbornets-map-assets.mjs`). Each is placed by a generated
  position class (`neighbornets-map-points.module.css`), drawn top to bottom
  so a lower marker overlaps the one above. Brothers and Sisters nets that
  share a spot are fanned out side by side.
- **Hover (desktop):** `NeighborNetsMapMotion`
  (`neighbornets-map-motion.tsx`, the map's only client code), for a mouse
  with `(hover: hover) and (pointer: fine)` (Figma 334:2). The map zooms
  to `--neighbornets-map-lens-zoom` about the pointer and trails it (an
  exponential ease, time constant `--duration-neighbornets-map-lens-trail`).
  Every zoom (the hover lens, flights, gestures) is the SVGs' `viewBox`, set
  each frame, never a CSS transform: the outlines are redrawn every frame
  with `vector-effect: non-scaling-stroke`, so they stay
  `--neighbornets-map-outline-width` on screen throughout a move, with no
  scaled-up stroke to snap back at its end. (Redrawing every state's
  outline each frame held 60fps: hover sweep p95 9.2ms, pinch p95
  9.2ms, no frame over 16.7ms at 1440 wide.) The markers are never magnified: they sit over the lens,
  each placed for the whole map by its position class and moved by a
  `translate` (its own layer, on the compositor) to where the view on screen
  puts it, every frame of a move; so they keep their size at any zoom, are
  drawn at 1x and a dense cluster spreads apart. (Counter-scaling them inside
  the magnified lens made Chrome raster every marker at the lens's zoom:
  hundreds of huge tiles, which ran out of GPU memory and pixelated, then
  corrupted, the map.) A marker is its circle (`--neighbornets-map-marker-circle`,
  `rounded-full`: its hit area is the visible circle), its art and shadow a
  larger layer behind it (`--neighbornets-map-marker-art`) that takes no
  pointer input. The state under
  the pointer fills with `neighbornets-map-hover`: a separate one-path SVG
  under the outlines, on its own layer, whose `d` becomes that state's
  outline, so a hover redraws that layer alone. The hovered state is found by
  taking the pointer back through the view on screen into map
  units and testing each candidate state's filled area (`isPointInFill`,
  after a box check), never its outline, which reaches into its neighbours.
  The section clips the lens, and the heading's block (Figma's "Top") lies
  over it, Warm Snow fading out over its last 17%, so the zoomed map slides
  under the heading. The section's foot mirrors it: a layer over its bottom
  padding (`pb-16` / `md:pb-28` / `xl:pb-48`, as tall), clear at the top and
  Warm Snow fading in over its last 60% on phones and 30% from `md`, so a
  zoomed or flown map that runs past the frame fades out rather than ending
  on the clip. The padding is the lens's room, not slack: the deepest
  magnified southern state (Texas, hovered from Dallas) runs 135px past the
  frame at 1440, 107 at 1024 and 79 at 768, all inside the section, and every
  marker stays above the fade. Below `xl` the map is inset `px-2` so the
  west coast's paired markers (Berkeley's) stay on screen at 360. Touch gets neither (the map stays put). Under reduced
  motion there is no lens; the highlight, which does not move, stays.
- **A state or a NeighborNet (click, tap, or the URL):** the page never
  locks; when nothing was open it scrolls the map's top under the header,
  for the most room, and stays free to scroll. The map flies to fit a
  state's NeighborNets (Figma 370:14 frames Texas by its nets, at least
  `--neighbornets-map-area-span` across; a state without nets fits its
  outline) into what shows of the map above the panel, never past
  `--neighbornets-map-max-zoom`; a net is zoomed into deep, centred on it at
  `--neighbornets-map-net-zoom` (24, the max: about 190 km across the
  frame, where its city's label and its neighbours show). The flight
  sets the view (both SVGs' viewBox, and the markers' `translate`) each
  frame, eased, and its end is committed as it stands. A state shows only
  its markers; a net's marker gives way to the selected pin (the landing pin,
  white edged in a Sisters Brass ring; Jade generated from the Royal one).
  The selected state stays filled (`neighbornets-map-hover`, a second path
  in the highlight layer) while its panel is open; while it is, the hover
  fill is off (a second fill would read as a second selection) and only the
  pointer cursor marks a state as clickable. The map stays live: another
  state or marker switches the panel. Escape or the panel's close button
  closes the panel and clears the selection, and the map stays where it is
  (mid-flight too), to explore on from there. The
  selection is in the URL (`?state=TX`, `?nn=<id>`), replaced as it changes
  and opened on load once the entry animation is done. Markers are buttons
  out of the tab order (the panels' cards are the keyboard route, with search
  next); New Jersey's markers cover it at full size, so it is opened by a
  marker, the URL or (next) search rather than a click on the state.
- **Results panels** (`NeighborNetsMapPanel`; Figma 370:14 / 375:897 /
  401:2667, and the net's 583:966 / 583:1100 / 583:1258): Obsidian, fixed to
  the viewport's foot at every width, portalled into `<body>` (clear of the
  footer stage's transformed wrapper). "Results for this area" lists the
  state's cards in a row that scrolls sideways (native, snapping per card,
  `data-lenis-prevent`) across the viewport's full width, so the screen's
  edge cuts the cards, not a box's; it starts, and snaps, in line with the
  title (inside the centred column at any width); "{Name} - NeighborNet" shows the net's card alone,
  selected. A new panel rises (`--duration-neighbornets-map-panel`, after
  `--duration-neighbornets-map-panel-stagger`) as the one it replaces drops,
  so a switch reads as a new panel. The open panel takes focus on its title.
  Its close button is the site's `.ym-close` (it turns a quarter on hover;
  not under reduced motion).
  Under reduced motion nothing slides or flies: the zoom commits at once.
- **Card** (`NeighborNetCard`): the side's placeholder cover (SWAPPABLE for a
  photo: the YOUNG MUSLIMS lockup, Brothers in white on Royal, Sisters in
  Forest on Sisters Brass, `scripts/neighbornets-map-assets.mjs`), the side's
  watermark behind the body, the side tag (Royal / Jade), the name
  (`text-article-title`, bold), the city with its pin (`text-article-meta`),
  then Instagram and email chips in the side's colour, each only when the net
  has it (a net with neither says "No contact available", in caption grey,
  on a line a chip's height). In a row every card is as tall as the tallest
  (a long name can wrap), its contacts along the bottom. A chip
  hovers as the standard button does, without the arrow: its side colour
  (Royal / Jade) rises from its foot to fill it as its text and icon (a mask,
  in the text's colour) turn Warm Snow and the label rolls (`.ym-cta-roll`);
  under reduced motion it fills at once. A results card selects its net when
  clicked anywhere but its links (its name is the button, for keyboards) and
  lifts `--neighbornets-map-card-lift` on hover (the row's top padding is room
  for it); the selected card does not. One
  size at every width (288px wide below `md`, 328px from it): Figma's tablet
  and mobile cards are the desktop card scaled down, to 10px and 7.6px type,
  which has no token. Selected: a 6px Obsidian border in a 6px Brass ring.
- **Free pan and zoom:** on desktop the wheel zooms only with ctrl or ⌘
  held, or as a trackpad pinch (which arrives as ctrl + wheel); a plain
  scroll over the map always scrolls the page (never the map), and while
  the map is in use (a panel open or zoomed in) shows "Use ⌘ + scroll to
  zoom" (Ctrl off a Mac) at the pointer's height, gone
  `--duration-neighbornets-map-zoom-hint` after the last scroll. It fades
  in and out over `--duration-neighbornets-map-zoom-hint-fade`: UI chrome
  over the map, the one exception to the map's no-fades rule. The zoom is about
  the pointer, easing toward its target (`--neighbornets-map-wheel-rate`; a
  trackpad pinch arrives as ctrl + wheel, `--neighbornets-map-pinch-rate`,
  and the page never zooms); a drag pans once the map is zoomed in (pointer
  capture; a press moving
  less than `--neighbornets-map-drag-threshold` stays a click, so markers and
  states still select, and a drag's click is dropped); two fingers zoom about
  their midpoint and pan, one finger pans. During a gesture the view is set each
  frame, as in a flight; when it ends (release, last finger,
  `--duration-neighbornets-map-wheel-idle` after the last wheel event) the
  view is committed. A gesture that starts mid-flight takes over from where
  the view is.
  Zoom runs to `--neighbornets-map-max-zoom`; with a state or net open, below
  `--neighbornets-map-reset-ratio` of the state's fit zoom (for a net, its
  state's; never above the zoom the view opened at) the panel closes and the
  map returns to the whole US. With nothing open it zooms no further out
  than the whole map, and settles back on it. The view's centre stays within the US's
  1000 x 636 units: a drag past them keeps `--neighbornets-map-bounds-resistance`
  of the overshoot and settles back on release (a hard stop under reduced
  motion, where the wheel steps without easing). Flights and settles are eased frame by frame (the
  lens ease token), so the markers move with the map.
- **The page and the map share gestures** (no page lock): the page scrolls
  freely at all times. The map takes a gesture only while it is being
  manipulated (a drag, a pinch, a ctrl or ⌘ wheel zoom): from its start to
  its end the frame has `data-lenis-prevent` (Lenis leaves it alone) and the
  wheel calls `preventDefault`; otherwise Lenis scrolls the page over the map
  as anywhere, a plain wheel included. Touch, by `touch-action`: zoomed out (`pan-y`) a one-finger
  vertical swipe scrolls the page and a pinch zooms the map; zoomed in
  (`data-zoomed`, `none`) one finger pans the map and a pinch zooms it, and
  the page scrolls from outside the map.
- **Leaving the section:** an IntersectionObserver on the map's section;
  once less than `--neighbornets-map-leave-ratio` (10%) of it shows, with a
  panel open or the map zoomed in, the panel closes, the selection clears and
  the map returns to the whole US at once (it is out of view), so coming back
  finds the default map.
- **Marker hover (fine pointers):** the marker under the pointer comes
  forward (above its neighbours) and grows by
  `--neighbornets-map-marker-hover-scale` (its `scale`, about its point, on
  the standard button's timing), so in a
  cluster it shows which net a click will select. Under reduced motion it only
  comes forward.
- **Markers on phones:** below `md` the markers and the pin are
  `--neighbornets-map-marker-scale-mobile` larger at every zoom (their
  `scale`, about their points: about 16px on a 390px-wide map, from 11px),
  and while the map is zoomed in (`data-zoomed`: a state or net open, or
  pinched or wheeled in) larger again by
  `--neighbornets-map-marker-zoomed-scale-mobile` (about 20px), for sight
  and tapping. The size switches at once as the map leaves or returns to its
  whole view, and never changes through a move. Tablet and desktop keep one
  size at every zoom.
- **Sharp markers at any density:** the marker art (both maps) has no
  filter over it: its shadow is a filtered silhouette under plain vector art,
  and the selected pin's Brass ring is a stroke (`scripts/marker-art.mjs`;
  the landing map uses the `-crisp` copies). On this map each marker is its
  own compositor layer (so a move never repaints), laid out at
  `--neighbornets-map-marker-supersample` times its size and scaled down: a
  small layer is rastered below the screen's density, soft on phones. The
  landing map's pin-on and map entrances are dropped once played, so no
  marker is left on a held layer.
- **No fades:** nothing on the map fades. Markers outside the state on show,
  the selected net's (its pin stands in) and, zoomed in past
  `--neighbornets-map-cull-zoom`, those off the map's area are simply not
  shown (at the whole map and the hover lens every marker stays, so none
  blinks at the edges), and the map flies between views; panels slide.
- **Search** (`NeighborNetsMapSearch`, `map-search.ts`; Figma 371:394 /
  401:2181 / 401:3214): under the heading, 60px down from `md` (32px on
  phones). "Search for city or ZIP": the 18px search icon, the query in
  Bold, `text-body` (16px) on phones so iOS doesn't zoom into the field when
  it is tapped (the Contact fields' treatment) and `text-nav` from tablet, a clear button once there is text, all on the shared
  field line (`fieldLine`, see "Fields"). The submit button (Figma 370:120, at every width; full width
  on phones): a `<button>` ("Search", pointer cursor) with the standard
  button's 2px Royal underline, rising into a Royal fill on hover or focus
  (its CSS-module mechanic and timing), and the arrow on an 18px Royal tile
  that merges into the fill as the arrow rolls through: out to the right,
  its copy in from the left (`.ym-cta-arrow--horizontal`, the shared arrow
  roll on the horizontal axis). Under reduced motion it fills at once and the
  arrow stays. The suggestions open 4px under the field in the site's
  shared dropdown (`DropdownPanel` / `DropdownOption`, as The Feed's sort):
  a 1px `border` panel on `popover`, the field's width. A combobox: a
  listbox of up to `--neighbornets-map-search-suggestions` suggestions
  (states, places, NeighborNets, ZIPs), each with what it would find ("16
  NeighborNets nearby"); arrow keys move through them
  (`bg-muted`, as under the pointer), Enter or a click takes one, Escape closes
  the list. All local, no geocoding service:
  - **Index** (`scripts/neighbornets-context.mjs`, beside the labels): every
    Census place and New England, New Jersey and Pennsylvania town (2023
    Gazetteer, populations from SUB-EST2023) and every NeighborNet city, one
    chunk per first letter of its search text; every ZIP code area's point
    (2023 ZCTA Gazetteer), one chunk per first two digits. Loaded as a query
    needs them (typing "H" loads the H places); written minified.
  - **Matching** (`normalizeSearchText`, `src/lib/search-text.ts`, shared
    with the generator): accents, case and punctuation aside, "St"/"Saint",
    "Mt"/"Mount" and "Ft"/"Fort" alike. A name matches whole, at its start,
    at a word's start, inside it, or (four letters on) but for one letter;
    bigger places and NeighborNet cities rank first.
  - **Submitting:** a ZIP; a state's name or code (as a click on the state);
    a NeighborNet's name; a place ("Houston", "Houston, TX"); else the best
    suggestion. A place (or ZIP) finds the NeighborNets within
    `--neighbornets-map-search-radius` miles, nearest first, in "Results for
    ‘…’", the map zoomed to them and the place (at least
    `--neighbornets-map-area-span` across); with none in reach, "No
    NeighborNet in {place} yet" and the `--neighbornets-map-search-nearest`
    nearest, each card with its distance ("46 mi away"). Nothing found: "We
    couldn’t find ‘…’" under the field. The search is in the URL (`?q=`).
    Its panel is any panel's: X keeps the view, scrolling away resets.
- **Place labels** (`map-labels.ts`; no Figma design, the approved
  defaults): names of cities and towns for orientation, so a visitor can
  find the NeighborNet near them. Informational text only: not clickable,
  hidden from assistive tech (the panels list every net).
  - **Data** (`scripts/neighbornets-context.mjs`, a one-off build-data
    script; its output is committed, its sources are not): the 2023 Census
    Gazetteer places (coordinates) with the Vintage 2023 population
    estimates (SUB-EST2023), plus the county subdivisions of New Jersey,
    Pennsylvania and New England, where the township or town is the
    municipality people name. All projected through the map's own
    projection (`scripts/neighbornets-projection.mjs`, shared with the
    states and markers), so a label sits exactly on its place. Kept: places
    over 10,000 people, and every NeighborNet's city whatever its size (one
    that is no Census place, such as Cypress, TX, is labelled at its nets).
    One chunk per state, `src/generated/neighbornets-context/{ST}.json`, in
    priority order (cities over 250,000, NeighborNet cities, then places
    over 50,000 and over 10,000).
  - **Loading:** a state's chunk is a dynamic import, fetched the first
    time a view zoomed in past the first label zoom touches its bounds
    (from the client-side state index) and kept; a flight starts loading
    where it will land. Nothing loads on the whole map.
  - **What shows:** re-chosen at each commit, never animated: from
    `--neighbornets-map-label-zoom-city` cities over 250,000; from
    `--neighbornets-map-label-zoom-large` places over 50,000; from
    `--neighbornets-map-label-zoom-net` every NeighborNet's city; from
    `--neighbornets-map-label-zoom-place` places over 10,000. Only places
    on what shows of the map (under the header, above the panel).
  - **Declutter:** greedy, in priority order, at each commit: each label
    takes the first of its spots (on its point, then below, above, right
    and left of it, a marker's radius aside) that stays on what shows,
    keeps `--neighbornets-map-label-gap` from every label already placed and
    covers no marker on show (nor the pin); otherwise it is dropped, except a
    NeighborNet's city, which takes the spot covering the least of the
    markers. A whole commit, labels
    and all, measured at most about 10ms of main-thread work (no frame
    over 16.7ms).
  - **Moving:** labels are HTML over the states and under the markers, each
    on its own layer, moved by a `translate` with the markers every frame of
    a move (never magnified: they keep their size and stay sharp). Zooming
    out mid-move hides a label below its kind's zoom at once; new labels
    wait for the move's commit.
  - **Look:** `neighbornets-map-label` (Caption grey) with a
    `--neighbornets-map-label-halo-width` Warm Snow halo (a text stroke
    painted under the letters, `paint-order: stroke fill`). Cities over
    250,000 in Figtree Semibold at the article title size; every other
    label in Figtree Medium at the article meta size.
- **Touch:** see the shared gestures above. Tapping a state or marker opens
  it as usual. On desktop the whole map keeps the hover lens. A finger
  dragging or pinching fills the state under it, as a mouse does.
- **Selected and hovered states:** the selected state is filled with the
  `border` neutral (Obsidian 18%); any other state under the pointer with the
  lighter hover fill, so the selection and the next click read apart.
- **Off the map:** a net outside the US (Mississauga, Ontario) is not plotted;
  it is listed in `OFF_MAP_IDS` for the map's "Canada" entry.
- **Places:** each net's city (in New York City, its borough) and ZIP were
  reverse-geocoded from its coordinates once
  (`scripts/reverse-geocode-neighbornets.mjs`, committed to
  `data/neighbornet-places.csv`; a row marked `manual` is never overwritten).

| Token                                           | Value                                                          | Use                                                                                                                                                    |
| ----------------------------------------------- | -------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `--color-neighbornets-map-outline`              | Obsidian 55% into Warm Snow                                    | State borders (Figma #7d7d7d), as a functional neutral: `stroke-neighbornets-map-outline`                                                              |
| `--neighbornets-map-outline-width`              | `1.75px`                                                       | Border width at every size and zoom (non-scaling stroke; Figma's 1.75 in both the desktop and tablet frames)                                           |
| `--neighbornets-map-marker-circle`              | `2.8984%`                                                      | A marker's circle (its button and hit area), of the map's width: 36.91 of 1273.57 and 22.26 of 768                                                     |
| `--neighbornets-map-marker-art`                 | `143.344%`                                                     | The marker art's box (circle and shadow), of the circle (the circle fills 0.697621 of it)                                                              |
| `--neighbornets-map-marker-supersample`         | `4`                                                            | Each marker (and the pin) laid out at this many times its size on its own layer and scaled back down, so the layer is rastered at the screen's density |
| `--neighbornets-map-cull-zoom`                  | `2.5`                                                          | Zoom past which markers off the map's visible area are hidden (below it, at the whole map and the hover lens at 1.677, every marker stays)             |
| `--neighbornets-map-width-desktop`              | `88.4427%`                                                     | The map's width from `xl` (1273.57 of the 1440 frame); full width below                                                                                |
| `--neighbornets-map-slot-offset`                | `35%`                                                          | Fan-out for nets sharing a spot: 0.35 of a circle each way, so the pair overlaps by 30%                                                                |
| `--color-neighbornets-map-hover`                | Obsidian 10% into Warm Snow                                    | The hovered state's fill (Figma 334:2, #e6e5e4): `fill-neighbornets-map-hover`                                                                         |
| `--neighbornets-map-lens-zoom`                  | `1.677`                                                        | The hover lens's scale (Figma 334:2: the map 2135.66 wide, of 1273.57)                                                                                 |
| `--duration-neighbornets-map-lens`              | `700ms`                                                        | The lens easing to the pointer, and in and out (the landing's pointer drift duration)                                                                  |
| `--ease-neighbornets-map-lens`                  | `cubic-bezier(0.22, 1, 0.36, 1)`                               | Quick to respond, soft to settle (the landing's pointer drift curve)                                                                                   |
| `--neighbornets-map-pin-box`                    | `4.397%`                                                       | The selected pin's 56-unit box at the markers' scale (of the map's width)                                                                              |
| `--neighbornets-map-pin-point`                  | `85.7143%`                                                     | The pin's point in its box (48 of 56), where it sits on the net                                                                                        |
| `--neighbornets-map-max-zoom`                   | `24`                                                           | The furthest a state or net zoom goes                                                                                                                  |
| `--neighbornets-map-area-span`                  | `40`                                                           | The least a state's nets' zoom spans, in map units (about 180 km)                                                                                      |
| `--neighbornets-map-net-zoom`                   | `24`                                                           | The zoom a NeighborNet opens at, centred on it (deep: about 190 km across the frame)                                                                   |
| `--neighbornets-map-leave-ratio`                | `0.1`                                                          | Less than this share of the map's section showing closes the panel and returns the map to the whole US                                                 |
| `--neighbornets-map-fit-padding`                | `1.5rem`                                                       | The clear margin a zoom leaves around what it fits                                                                                                     |
| `--duration-neighbornets-map-panel`             | `500ms`                                                        | A results panel sliding up or down                                                                                                                     |
| `--duration-neighbornets-map-panel-stagger`     | `160ms`                                                        | How long after the old panel starts to drop the new one rises                                                                                          |
| `--neighbornets-map-marker-hover-scale`         | `1.15`                                                         | The hovered marker's growth (it also comes forward)                                                                                                    |
| `--neighbornets-map-marker-scale-mobile`        | `1.4`                                                          | Phones (below `md`): markers and the pin this much larger at every zoom (about 16px on a 390px-wide map); larger screens keep the map's proportion     |
| `--neighbornets-map-marker-zoomed-scale-mobile` | `1.25`                                                         | Phones: markers and the pin larger again, on top of the mobile marker scale, while the map is zoomed in (a state or net open, or pinched in)           |
| `--neighbornets-map-card-lift`                  | `0.25rem`                                                      | How far a results card lifts on hover                                                                                                                  |
| `--neighbornets-map-reset-ratio`                | `0.8`                                                          | With a state or net open, zooming out below this share of the state's fit zoom closes the panel and returns to the whole map                           |
| `--neighbornets-map-bounds-resistance`          | `0.35`                                                         | Share of a drag's overshoot past the US's bounds that is kept                                                                                          |
| `--duration-neighbornets-map-settle`            | `320ms`                                                        | The settle back inside the bounds after a drag                                                                                                         |
| `--neighbornets-map-drag-threshold`             | `6px`                                                          | Movement below which a press stays a click                                                                                                             |
| `--neighbornets-map-wheel-rate`                 | `0.0025`                                                       | Zoom per wheel pixel (e^-rate x delta): wheel and two-finger scroll                                                                                    |
| `--neighbornets-map-pinch-rate`                 | `0.01`                                                         | Zoom per wheel pixel for a trackpad pinch (ctrl + wheel)                                                                                               |
| `--neighbornets-map-wheel-ease`                 | `0.35`                                                         | Share of the way to the wheel's target the view moves each frame                                                                                       |
| `--duration-neighbornets-map-wheel-idle`        | `160ms`                                                        | Pause after the last wheel event that ends the gesture                                                                                                 |
| `--duration-neighbornets-map-lens-trail`        | `140ms`                                                        | Time constant of the hover lens trailing the pointer (an exponential ease, within 1% in about 650ms)                                                   |
| `--color-neighbornets-map-label`                | Caption (`#484848`)                                            | Place labels' text                                                                                                                                     |
| `--color-neighbornets-map-label-halo`           | Warm Snow                                                      | Place labels' halo, so they read over the outlines                                                                                                     |
| `--neighbornets-map-label-halo-width`           | `0.25rem`                                                      | The halo's text stroke (half of it outside the letters)                                                                                                |
| `--neighbornets-map-label-zoom-city`            | `3`                                                            | Zoom from which cities over 250,000 are labelled                                                                                                       |
| `--neighbornets-map-label-zoom-large`           | `6`                                                            | Zoom from which places over 50,000 are labelled                                                                                                        |
| `--neighbornets-map-label-zoom-net`             | `8`                                                            | Zoom from which every NeighborNet's city is labelled, whatever its size                                                                                |
| `--neighbornets-map-label-zoom-place`           | `10`                                                           | Zoom from which places over 10,000 are labelled                                                                                                        |
| `--neighbornets-map-label-city-size`            | `var(--text-article-title)` (18px)                             | Cities over 250,000 (Semibold), with its tracking (`--neighbornets-map-label-city-tracking`)                                                           |
| `--neighbornets-map-label-place-size`           | `var(--text-article-meta)` (12px)                              | Every other label (Medium), with its tracking (`--neighbornets-map-label-place-tracking`)                                                              |
| `--neighbornets-map-label-gap`                  | `0.25rem`                                                      | Clear space the declutter keeps around each label                                                                                                      |
| `--color-neighbornets-search-active`            | `--color-neighbornets-map-hover` (Obsidian 10% into Warm Snow) | Unused (kept): was the search suggestion under the arrow keys or pointer; the search now uses the shared dropdown                                      |
| `--neighbornets-map-search-radius`              | `25`                                                           | Miles around a searched place within which NeighborNets are its results                                                                                |
| `--neighbornets-map-search-nearest`             | `3`                                                            | How many nearest NeighborNets a place with none in reach offers                                                                                        |
| `--neighbornets-map-search-suggestions`         | `6`                                                            | The most suggestions the search lists                                                                                                                  |
| `--shadow-neighbornets-search`                  | Obsidian 8% at 2/4px, 14% at 12/24px                           | Was the search suggestions' float (they now use the shared dropdown); kept as the Stories quote chip's lift (`--shadow-stories-gallery-chip`)          |
| `--duration-neighbornets-map-zoom-hint`         | `1500ms`                                                       | How long "Use ⌘ + scroll to zoom" stays after the last plain scroll over the map                                                                       |
| `--duration-neighbornets-map-zoom-hint-fade`    | `240ms`                                                        | The zoom hint's fade in and out (standard button ease)                                                                                                 |

## What's a NeighborNet?

`src/app/neighbornets/neighbornet-explainer.tsx` (Figma 332:10, tablet
374:709, mobile 401:1856), below the map: the heading, two rows of photos
over the faint YOUNG MUSLIMS watermark, the copy, and a standard button
("Don’t have a NN near you? Start one here", to `/contact`; full width on
phones, where its label takes two lines). The heading and the copy with its
button use the site's text reveal.

- **Photos:** the six Figma photos (square corners, as in the frames), in
  two full-bleed rows: 540 / 524 / 540 wide over 99px gaps on top, 524 / 540
  / 524 over 151px below, all in photo heights
  (`--neighbornets-explainer-row-height`, 360px desktop, 244px tablet, 200px
  phones), the rows `--neighbornets-explainer-row-gap` apart.
- **Watermark:** the YM primary logo (Obsidian at 8%, as exported),
  full-bleed and centred on the gap between the rows, behind them; tablet
  and desktop only.
- **Motion** (`PhotoMarqueeMotion`, `photo-marquee-motion.tsx` and
  `photo-marquee.module.css`, shared with the NeighborNet branding rows),
  three layers that compose
  because each moves its own element, all on the compositor:
  - **Loop:** each row's track holds four copies of its three photos and
    moves by exactly one copy in a CSS animation, so it wraps without a
    seam: the top row drifts right over
    `--duration-neighbornets-explainer-marquee-top`, the bottom row left
    over `--duration-neighbornets-explainer-marquee-bottom` (about 27px/s
    on desktop, slower as the photos shrink). Paused while the section is
    off screen.
  - **Cursor drift** (fine pointers): the shared shape drift
    (`trackPointerDrift`, as the landing's everywhere and stories sections)
    moves each row's layer, which holds its track, toward the cursor, up to
    `--neighbornets-marquee-pointer-drift` (the bottom row 60% of that),
    eased by a transition; the loop runs inside it, so the drift is an
    offset added to the loop. Touch gets the loop alone.
  - **Watermark parallax:** one scroll-linked value (the show-you
    mechanic) moves it `--neighbornets-explainer-watermark-drift` in all,
    down as the page scrolls down, so it lags behind the photos.
  - Under reduced motion none of it runs: the rows rest at Figma's places,
    the watermark too.

| Token                                              | Value                                          | Use                                                                                                     |
| -------------------------------------------------- | ---------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| `--neighbornets-explainer-row-height`              | `12.5rem` / `15.25rem` (md) / `22.5rem` (xl)   | Each photo's height; widths, gaps and the loop follow from it                                           |
| `--neighbornets-explainer-row-gap`                 | `2.75rem` / `3.375rem` (md) / `5.5rem` (xl)    | Space between the two rows                                                                              |
| `--duration-neighbornets-explainer-marquee-top`    | `70s`                                          | One loop of the top row (drifting right)                                                                |
| `--duration-neighbornets-explainer-marquee-bottom` | `76s`                                          | One loop of the bottom row (drifting left)                                                              |
| `--neighbornets-marquee-pointer-drift`             | `var(--everywhere-pointer-drift)` (`0.875rem`) | How far a photo marquee's top row trails the cursor (fine pointers; this section and the branding rows) |
| `--duration-neighbornets-marquee-pointer`          | `var(--duration-everywhere-pointer)` (`700ms`) | The marquees' drift easing time                                                                         |
| `--ease-neighbornets-marquee-pointer`              | `var(--ease-everywhere-enter)`                 | The marquees' drift easing                                                                              |
| `--neighbornets-explainer-watermark-drift`         | `5rem`                                         | The watermark's whole parallax travel across the section's scroll                                       |

## NeighborNet branding

`src/app/neighbornets/neighbornet-branding.tsx` (Figma 372:66, tablet
374:734, mobile 401:1877), below "What's a NeighborNet?": three full-bleed
rows of NeighborNets' own Young Muslims lockups (Maryam, Chicago, Dallas,
Houston, Frisco, New York, Niles, Shelter Rock and more), nine to a row,
flush, edge to edge; no heading, copy or button. The tiles are decorative;
the section is labelled for what they show.

- **Tiles:** 226 x 360 at tablet and desktop, 133 x 212 on phones
  (`--neighbornets-branding-row-height`, a tile 0.62778 of it wide).
- **Motion:** the page's photo marquee (`PhotoMarqueeMotion`, as "What's a
  NeighborNet?"), three rows: each track holds four copies of its nine
  tiles and moves by exactly one copy in a CSS animation, so it wraps without
  a seam: top right, middle left, bottom right, at slightly different paces
  (`--duration-neighbornets-branding-marquee-*`) so the rows never move as
  one block, about 27px/s on desktop like the section above. Paused off
  screen. Fine pointers: each row's layer trails the cursor sideways only
  (the shared shape drift, `axes: "x"`; middle 60%, bottom 80% of the
  top's), the loop running inside it: the rows are flush, so a vertical
  drift would open Warm Snow seams between them and at the section's edges.
  Sideways, each track reaches about 2,900px either side of the centre at
  any point in its loop, far past the drift's 14px.
  Under reduced motion it all rests at Figma's places.

| Token                                             | Value                       | Use                                         |
| ------------------------------------------------- | --------------------------- | ------------------------------------------- |
| `--neighbornets-branding-row-height`              | `13.25rem` / `22.5rem` (md) | Each tile's (and row's) height              |
| `--duration-neighbornets-branding-marquee-top`    | `75s`                       | One loop of the top row (drifting right)    |
| `--duration-neighbornets-branding-marquee-middle` | `81s`                       | One loop of the middle row (drifting left)  |
| `--duration-neighbornets-branding-marquee-bottom` | `70s`                       | One loop of the bottom row (drifting right) |

## Other ways to get involved

`src/app/neighbornets/neighbornet-involvement.tsx` (Figma 372:91, tablet
374:766, mobile 401:1909), below the NeighborNet branding rows: the heading,
its line and a standard button ("Get in touch", to `/contact`; full width
on phones), all in the site's text reveal; then three cards: Events,
Retreats and Conferences, each a group photo clipped to an organic blob
(Figma's transparent export, 378 x 373 on desktop, 288 x 284 below) with its
word in Boldonse (`text-mobile-display`, 32px, Pure White) centred over it,
and a line about it below (`text-body`). Three in a row on desktop (68px
apart), two then one centred on tablets, stacked on phones.

- **Entrance:** each blob (with its word) grows from
  `--neighbornets-involved-from-scale` as it fades in, once, as it enters
  view: the shared shape motion (`armShapeEntrances`), as the landing's
  everywhere, stories and street sections
  (`NeighborNetInvolvementMotion`), one at a time left to right
  (`--duration-neighbornets-involved-stagger` apart: Events, Retreats, then
  Conferences; stacked on phones, each as it arrives). Nothing else moves.
  Under reduced motion the blobs are simply there.

| Token                                      | Value                                         | Use                                                      |
| ------------------------------------------ | --------------------------------------------- | -------------------------------------------------------- |
| `--duration-neighbornets-involved`         | `var(--duration-everywhere-shape)` (`900ms`)  | The blobs' expand-and-fade entrance                      |
| `--neighbornets-involved-from-scale`       | `var(--everywhere-shape-from-scale)` (`0.92`) | The scale each blob grows from                           |
| `--ease-neighbornets-involved`             | `var(--ease-everywhere-enter)`                | The entrance's easing                                    |
| `--duration-neighbornets-involved-stagger` | `300ms`                                       | Between one blob's entrance and the next (left to right) |

## Closing CTA

The closing call to action above the footer (Figma 270:301, tablet 280:788,
mobile 297:1442): `ClosingCta` in `src/components/site/closing-cta.tsx`
(server), with `closing-cta-photo.tsx` (client: the photo's parallax only)
and `closing-cta.module.css`. Shared by every page, each with its own photo.

- **API:** `<ClosingCta image={photo} alt="…" imageFocus="low" />`. `image`
  is a static import, `alt` its description, and `imageFocus` frames it
  (`"center"` by default; `"low"` for a tall photo whose subject sits low
  in it: on mobile and tablet the photo's box is made taller than its layer
  (`--closing-cta-low-height-mobile` / `-tablet`), anchored at its foot, so
  the photo is drawn larger and the subject rides higher; desktop anchors the
  subject with `--closing-cta-low-focus-desktop`, so it stays the same
  distance below the top at any width and is never cropped on ultra-wide
  screens). `artDirection={{ tablet, mobile }}` (optional) adds tablet and
  mobile crops, `image` then the desktop one, in a `<picture>`; each is
  asked for at the width cover-fit draws it (the layer's height, 883 / 1054,
  times its aspect, or the screen's width if wider), not just the screen's,
  so dense screens get the whole crop (the About and Store pages).
  `getInvolvedHref` and `supportHref` (optional) change the buttons'
  destinations (`/contact` and `/support` by default); `supportHref="top"`
  makes "Support us" take the reader back to the top of the page it is on
  (`ClosingCtaTopLink`: `smoothScrollTo(0)`, Lenis's easing, a jump under
  reduced motion; from the keyboard it then focuses the page's donation
  form). The Support page passes `getInvolvedHref="/neighbornets"` (find a
  chapter) and `supportHref="top"` (its top is the donation form), with the
  brothers under the magnolia (`design-assets/figma/support/cta/`, from
  `scripts/support-cta-assets.mjs`: Figma 415:1632 / 447:2253 / 447:2810,
  placed from the vectors' own transforms; Figma counter-turns the photo
  inside the 3.7deg vector, so it stands upright and the crops are plain).
  `overHero` leaves the section clear above the shape's wavy top, for a CTA
  that follows a pinned hero directly (the Store page). The mission line ("Seeking the pleasure of Allah (SWT) by
  empowering Muslim youth.") is the same everywhere and is not a prop. The
  landing page and the blog pass the YMATX railing photo
  (`landing-2026/cta/ymatx-railing.jpg`). The NeighborNets page passes the
  sisters at the lake (`neighbornets/2026-page/cta-sisters-lake.jpg`,
  Figma 301:2252; the default `center` framing keeps the group in every
  frame).
- **Shape:** each frame's organic silhouette is a vector mask (an SVG
  path, crisp at any width) over the whole section
  (`shape-{mobile,tablet,desktop}.svg`, traced by
  `scripts/closing-cta-assets.mjs` from Figma's exports), stretched to the
  width. Its wavy top hands off from the Warm Snow section above. Its wavy
  foot is an Obsidian cap over the photo (`foot-*.svg`, running 120 units
  past the section's foot), which drifts `--closing-cta-foot-drift` with the
  scroll (the footer's wave parallax lives here, where it shows), over an
  Obsidian band that runs into the footer. The photo is full-bleed
  inside it, under a 40% Obsidian overlay.
- **Parallax:** the photo drifts `--closing-cta-drift` in all within the
  shape as the section scrolls past (translate3d on its own layer, which is
  that much taller than the shape); the shape stays put. Under reduced
  motion the photo is still.
- **Layout:** desktop sets the mission line (`text-landing-section`
  ExtraBold, Warm Snow, 692 wide) left and the buttons (312 wide, stacked
  32 apart) right, both centred vertically (Figma's 129 / 226 insets);
  tablet stacks them left-aligned, centred in the section; mobile centres the
  line (`text-mobile-section`) and stacks full-width buttons between the
  32px gutters. Content caps at 1440.
- **Buttons** (box buttons, `text-cta` Bold, 61px tall): "Get involved"
  (Warm Snow fill, Obsidian text, to `/contact`) and "Support us" (1px Warm
  Snow outline, Warm Snow text, to `/support`), both with the label roll
  and the diagonal ↗ launch (`AnimatedCtaLabel arrowMotion="diagonal"`) on
  the standard button's timing. "Support us" also fills: a Warm Snow fill
  rises from the bottom (a compositor `scaleY`) as its text and arrow turn
  Obsidian. Under reduced motion there is no roll or launch and the fill is
  there at once.

| Token                                                                                             | Value                   | Use                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------- | ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `--text-cta`                                                                                      | 1.125rem, -2%           | The box buttons' labels                                                                                                                                |
| `--closing-cta-drift`                                                                             | 10rem                   | The photo's scroll drift within its shape (160px in all; its layer is that much taller, so no edge shows)                                              |
| `--closing-cta-foot-drift`                                                                        | 4rem                    | The wavy foot cap's scroll drift (64px in all)                                                                                                         |
| `--closing-cta-low-height-mobile` / `-tablet`                                                     | 130% / 150%             | `imageFocus="low"`: the photo box's height against its layer on mobile / tablet                                                                        |
| `--closing-cta-low-focus-desktop`                                                                 | calc(14.4375rem - 87vw) | `imageFocus="low"` on desktop: the photo's top against its box, keeping the subject fixed as the frame widens (1440 unchanged; heads in frame at 2560) |
| `--duration-standard-button` / `--ease-standard-button` / `--duration-standard-button-swap-delay` | (Standard button)       | The buttons' fill, roll and launch timing                                                                                                              |

## Contact page

`/contact` (Figma 479:2, tablet 711:1517, mobile 711:1924;
`src/app/contact/`):

- **Hero** (`ContactHero`; 479:135): the sticky shell (85dvh, pinned,
  dimming to `--sticky-hero-tint-max`) with the sisters' gathering,
  art-directed per breakpoint (`scripts/contact-assets.mjs`, from the
  Figma fill's image transforms), under Figma's 32% Obsidian tint;
  "IT STARTS WITH A SALAAM" in Boldonse (`text-mobile-display`,
  `text-landing-display` from `xl`; Figma's tablet 34px has no role, so
  tablet stays at 32) and the subline (`text-nav` / `text-body` /
  `text-landing-hero-subtitle` SemiBold). The page rises over it behind
  the Contact wave (`wave="contact"`, see "Sticky hero"). The header goes
  clear over it (`data-header-hero`).
- **Get in touch** (`GetInTouchSection`; 479:56): the heading
  (`text-mobile-section` / `text-tablet-section` / `text-landing-section`
  ExtraBold) and line (`text-body` / `text-article-title` /
  `text-landing-copy` Medium) in `TextReveal`, and Aqib's Resend form
  (`ContactForm`, `actions.ts`; logic and tests unchanged), restyled: the
  "Who would you like to contact?" toggle (Bold, `text-body` /
  `text-article-title`; two boxes, 1px `brand-obsidian/50` borders, Figma's
  #89898E; the chosen side fills with its signature colour, Brothers Royal
  and Sisters Jade, with Warm Snow text; the radios
  stay the form's `team` field), the fields on the shared field line
  ("Fields"; 56 tall, 16 in, the label as Bold Obsidian placeholder text
  with a visually hidden `<label>`; 16px on phones so iOS doesn't zoom,
  Figma's 14px from tablet; the message one line, growing as it's typed)
  and `StandardSubmitButton`. Aqib's form has one Name field where Figma
  has First and Last: Name and Email share the two-column row from
  tablet. **Inline errors:** on submit, each empty required field (the
  side, name, email, message; blank after trimming, as `actions.ts`
  checks) shows "* This field is required" under it (an email the browser
  rejects, "* Please enter a valid email address"), the first takes focus,
  and nothing is sent; the browser's bubbles are suppressed; an error
  clears once its field is filled; the server's reply still shows under
  the button. On desktop two columns (copy 624, form 546 at x 782); the
  copy pins at the viewport's vertical centre as the form scrolls past
  (`CenteredSticky`, `src/components/site/centered-sticky.tsx`: sticky
  `top` = (viewport − copy height) / 2, the landing all-about copy's
  treatment), released as the section ends. The frames stack tablet and
  phones, with nothing pinned.
- **Find your way in** (`FindYourWaySection`; 711:1440): the heading
  (Jade) and line side by side on desktop; two cards (white, and
  Obsidian with Warm Snow text; titles `text-lead` / `text-card-title` /
  `text-mobile-display` Bold, copy `text-body` / `text-article-title`;
  `p-8`, `p-12` from tablet; 56 apart) with `StandardButton`s ("Find a
  chapter" to `/neighbornets`; "expansion@ymsite.com", `tone="dark"`, a
  mailto); a `border` rule; "Still getting to know us?" with "Explore the
  FAQs" (`/about#faq`). Behind, the About FAQ's pale shape at 1.875x
  (Landing Pale for Figma's #F9F3ED) drifts with the scroll (ScrollDrift,
  `--about-faq-shape-drift`, paint-contained). As in Figma it bleeds past
  the section: up behind "Get in touch" and on under the closing CTA
  (which covers it). Neither section has a background or clip of its own;
  the page's wrapper is the Warm Snow behind them, `isolate` (the shape,
  `-z-10`, stacks under every section's content) and `overflow-clip` (it
  never widens the page or runs past the CTA). The CTA is `overHero`
  (clear above its wavy top), so the shape runs on behind the wave rather
  than stopping at the CTA's top edge; its photo and foot cover the rest. **Card morph:** under a
  fine pointer, a card's surface (its own layer behind the content) eases
  from `--contact-card-square` to its own blob, so the two read as
  different shapes: the chapter card `--contact-card-blob-chapter` (`20%
30% 24% 16% / 52% 44% 56% 48%`, swelling at the bottom right), the
  expansion card `--contact-card-blob-expansion` (`20% 36% 30% 14% / 44%
58% 42% 56%`, sweeping at the top right): each side's vertical radii make
  100%, so the left and right ends curve all the way round rather than
  ending in a flat cut; below tablet, where the cards are narrow and the
  button full width, `14% 18% 16% 12% / 50% 44% 56% 50%` and `12% 22% 18%
10% / 44% 58% 42% 56%`; gentle enough that every line of the card's text and
  its button stay on the blob at every width) as a `border-radius`
  transition over `--duration-contact-card-morph` (700ms) on
  `--ease-blob-reveal` (a soft start). Border radius, not clip-path: a
  clip-path transition on the button's front-loaded ease put half the
  morph in its first ~100ms, which often fell before the first painted
  frame, so it read as a jump. Shape only, no colour, size or lift; none
  under reduced motion.
- **Closing CTA**: `ClosingCta` with the brothers' circle in the masjid
  (art-directed crops from the same script), "Get involved" to
  `/neighbornets`, "Support us" to `/support`. Then the shared footer.

## The Feed

The `/blog` page, shown as "The Feed" (Figma 456:3918 hero and 461:4024
listing; tablet 465:643 / 465:847; mobile 467:1202 / 467:1357). Posts come
from Sanity (`getBlogContent`, unchanged) merged with the older posts in
`src/lib/blog.ts`. Built in `src/app/blog/`: `featured-blog-carousel.tsx`
(client: the hero's media), `blog-interactions.tsx` (client: the listing),
`category-tag.tsx` and `blog-cover-image.tsx` (covers).

- **Hero:** a `StickyHero` (`wave="flat"`), `--sticky-hero-height`
  (85dvh): pinned while the listing rises over it at a flat edge (no wave),
  dimming to `--sticky-hero-tint-max` as it is covered, hidden once covered
  (StickyHeroCover). The header is transparent over it. One full-bleed
  slide per featured post (Sanity's `featured`): the cover under a static
  legibility gradient (`bg-linear-to-t`, Obsidian/64 at the foot, /40 at
  25%, clear by 55%, so the hero's top stays clear and, as the listing
  covers the hero from the foot, the gradient goes before the dimming
  deepens), the category tag, the
  title (Boldonse uppercase: `text-item-display-mobile` /
  `text-item-display` / `text-tablet-display`), the summary (Figtree Medium:
  `text-body` / `text-article-title` / `text-landing-copy`, clamped to
  Figma's 7 / 4 / 5 lines, 569 wide from tablet) and "Read article"
  (`StandardButton` `outline`, new tab). The block sits 160 above the foot;
  gaps 16 / 20 / 16 between tag, title and summary and 32 / 36 / 40 to the
  button.
- **Covers** (`BlogCoverImage`): a Sanity cover is requested from Sanity at
  each srcset width, cropped to the frame's own shape (a Next `loader`), so
  the browser picks a crisp one for the size and DPR; a local image goes
  through Next's optimizer with `sizes` that allow for `object-cover`
  (a 3:2 photo fills a frame taller than its shape at 1.5 x its height).
  The local covers in `public/images/blog/` are built by
  `scripts/blog-card-assets.mjs` from the Figma fills' full-resolution
  originals (`design-assets/figma/blog/cards/sources/`, each named file's
  SHA-1 its Figma image hash): each card's the original cut to the desktop
  card's Figma view in height and widened evenly about its centre (to 3:2
  at most), up to 1134 tall (3x the frame), never enlarged; How to Give a
  Khutbah's hero (`featured.png`) the region the earlier export framed, at
  the original's resolution (1643 x 1168, about 1.14 source pixels per
  1440-screen pixel: the original caps it). Figma's NOISE (monotone black
  at 24%, 0.5px) is baked in, as the earlier exports had it; the Feed draws
  no live grain. The hijab and Ramadan heroes are their originals already.
- **Carousel:** gated on more than one featured post (with one, the hero is
  that slide alone; the carousel's state, timers and controls never
  mount). Then 16px square indicators
  (Warm Snow outline, the active one filled) 104 above the foot, and
  chevrons (Material `chevron_left`, mirrored for forward): 64px at the
  sides on desktop, 48px on tablet, 32px beside the indicators on phones.
  It advances every 7s (`AUTOPLAY_MS`), sliding (`translate`, 300ms);
  paused while the pointer is over it, focus is in it, the listing covers
  it (`data-covered`) or the tab is hidden; not at all under reduced motion, where the controls
  switch slides instantly. Slide changes are announced only when the
  reader makes them. With one featured post it is a still hero: no
  indicators, chevrons or autoplay.
- **Category tag** (`CategoryTag`, Figma 463:53): `text-article-meta`
  SemiBold white on Obsidian/24 with a 12px backdrop blur, `px-1.5 py-1`.
  Figma has one style; a 6px square before the label tells the categories
  apart: Article `landing-cyan`, Resource `sisters-buttercup`, Toolkit
  `brothers-sky`.
- **Listing:** Warm Snow, in normal flow under the hero. The heading
  (`text-mobile-section` / `text-tablet-section` / `text-landing-section`
  ExtraBold) and its line (`text-body` / `text-article-title` /
  `text-landing-copy` Medium) in `TextReveal`; top padding 53 / 75 / 105.
  The filter: tabs on desktop (`bg-muted` track, `p-1.5`, `gap-4`; the
  active tab Bold on a Warm Snow tile that slides to the tab picked, by
  transform alone, 300ms, at once under reduced motion), below desktop a menu in the shared dropdown, as the sort (full width on
  phones, 158 on tablet; Escape or a click outside closes it). The search ("Search the Feed…", on the
  shared field line, `fieldLine`, see "Fields"; 236 wide on desktop; on tablet an icon that opens the field)
  and the sort (Newest / Oldest / A–Z) in 1px Obsidian boxes, opening the
  shared dropdown (`DropdownPanel` / `DropdownOption`,
  `src/components/ui/dropdown-menu.tsx`: a `border` panel on `popover`,
  `p-1`, 4px under its trigger; options `text-nav`, `p-3`, SemiBold, Bold
  when chosen, `bg-muted` under the pointer, focus or the arrow keys). Figma's tab
  track is `#F1EDED`, which has no token: it uses `muted`, the theme's
  filter track.
- **Cards** (Figma 463:13): the cover 378 tall with the tag at 20 / 20 and a
  105% zoom on hover; the date and read time (`text-article-meta` Medium,
  Jade; a CMS post's read time is counted from its body at 200 words a
  minute); the title (`text-article-title` SemiBold); the summary
  (`text-nav` Medium, `text-caption`); the author (a 24px `brothers-slate`
  circle with Material `person`, `text-article-meta` SemiBold). Three
  columns 68 apart on desktop, two 40 apart on tablet, one on phones; rows
  64 apart (40 on phones). Links open in a new tab.
- **Article page** (`/blog/[slug]`, Figma 705:48, tablet 706:266, mobile
  706:585; `src/app/blog/[slug]/page.tsx`): the cover alone as a short
  `StickyHero` (`wave="flat"`, pinned and dimming, header transparent over
  it; Sanity covers requested per srcset width). Then on Warm Snow, in the
  page's column (296 / 640) and 972 centred on desktop: "The Feed"
  (`StandardButton tone="outline-ink" direction="back"`, to `/blog`), 56
  above the category tag, title (Boldonse uppercase:
  `text-item-display-mobile` / `text-item-display` / `text-tablet-display`)
  and details (the author on a `brothers-slate` avatar, 20 / 24, the date,
  the read time; Figtree Medium `text-footer-legal` on phones,
  `text-article-meta` from tablet, 32 apart), 24 apart, over a 1px
  `border` rule (Figma's #c3c3c3, as on the story pages); the body 72
  below (`article-body.tsx`): the story pages' body rules (Medium,
  `text-body` / `text-article-title` / `text-landing-copy`, blocks 20 / 22
  / 24 apart), headings as bold paragraph headers, quotes bold a step larger
  on a 4px Landing Cyan rule, lists, bold, italic, underlined links (Royal
  on hover; external ones in a new tab); blank paragraphs from the editor
  are dropped. "More from The Feed." (Figma 709:927; `text-mobile-section`
  / `text-tablet-section` / `text-landing-section` ExtraBold, 70 from the
  top): the newest other posts as Feed cards (`PostCard wholeCard`: the
  whole card one link, a new tab), three columns on desktop, the newest two
  on tablet (two columns) and phones, as in the frames. Then `ClosingCta`
  (Get involved to `/neighbornets`, Support us to `/support`) with the
  brothers on the beach (`design-assets/figma/blog/article/`, Figma
  706:243's source photo). The page title is "<post> | The Feed".
  Figma's desktop column is the full 1280; it is 972 here, as briefed, for
  a readable measure. The header's category tag is darkened from Figma's
  Obsidian/24 to Obsidian/64 (`CategoryTag onLight`) so its white text
  reads on Warm Snow (about 5.5:1); over photos it keeps 24%.
- **Article pages load without the entry animation** (`skipsEntry` in
  `entry-animation.tsx`, decided from the path on the server, so the overlay
  is never painted); every other page keeps it.
- **Naming:** every visible label says "The Feed" (the nav, drawer and footer
  link, page titles, the Studio's "Feed post"); the `/blog` URLs, the route
  folder and the Sanity type `blogPost` keep their names.

## Word on the street

The landing page's blog snippet (Figma 270:289, tablet 280:735, mobile
297:1394; hover 270:511), built in `src/app/landing/word-on-the-street-section.tsx`
(server), `street-articles.ts` (data), `street-cards-motion.tsx` (client: the
cards' entrance only) and `word-on-the-street-section.module.css`.

- **Content:** "Word on the street." and its subline (Obsidian, in
  `TextReveal`) with "View latest" (`StandardButton`, to `/blog`) beside them
  from tablet, under them (full width) on mobile; then three article cards,
  one swappable array in `street-articles.ts`. Each whole card is a link to
  its report's PDF (new tab, `rel="noopener noreferrer"`): the photo in its
  organic blob, the title (`text-article-title`, Obsidian), the date and
  author (`text-article-meta`, Jade; Figma's placeholder "October 1, 2026 •
  Muneeb Syed", flagged editable in the data) and the description
  (`text-nav` Medium, `text-caption`).
- **Layout:** desktop sets the cards in a row of three, 378 wide and 68
  apart (Figma's 90 / 80 insets, capped at 1440); tablet in two columns;
  mobile in one, spanning the full width between the 32px gutters.
- **Photos:** each is pre-cropped to its card's image box exactly as the
  Figma frame places it, and each blob's silhouette is a mask from the Figma
  vector's alpha (`scripts/street-assets.mjs`: `photo-*.jpg`,
  `mask-*.png`). The judgement card uses its desktop blob at every size
  (Figma's tablet and mobile frames use a slightly wider variant).
- **Hover** (fine pointer, or keyboard focus): the blob grows into the full
  square. The photo never moves: over it sits a Warm Snow frame (the
  section's colour) with the blob cut out of it (`mask-*.png`, excluded from
  a full rect), and the frame scales up from the blob's centre to
  `--street-reveal-scale`, past the 1.862 the widest blob needs to clear its
  box's corners; the box clips the frame, so the hole opens out to the
  square's edges. One compositor transform, no path morph and no mask
  animation. The frame is clipped 1px outside the photo (a wrapper at
  `-inset-px`), not at its edge: at a fractional position the photo's last
  row of pixels is then wholly under the frame, where two anti-aliased edges
  clipped on the same row would let a hairline of photo through (seen on
  tablet); the frame's own clipped edge falls on Warm Snow. It has no
  `will-change`, so it is drawn with the photo at rest and lifted onto its
  own layer only while its transform transitions. The 32% Obsidian overlay (under the frame, so only the revealed
  photo darkens) fades in faster (`--duration-street-label`), and "Read article" (`text-landing-copy`
  Bold, white, Material `arrow_outward`) rises `--street-label-rise` into
  the middle, over `--duration-street-hover`. Un-hovering shrinks the frame
  back to the blob. No hover on touch.
- **Entrance:** the heading's `TextReveal`; each card's photo grows from
  `--street-card-from-scale` as it fades in (the shared shape motion).
- **Reduced motion:** no entrance; on hover the square, overlay and label
  appear at once, with no growth. The DOM is the same either way, so the server and client
  agree.

| Token                                                 | Value                               | Use                                                                                              |
| ----------------------------------------------------- | ----------------------------------- | ------------------------------------------------------------------------------------------------ |
| `--color-caption` (`text-caption`)                    | `#484848`                           | The cards' descriptions                                                                          |
| `--text-article-title` / `--text-article-meta`        | 1.125rem / 0.75rem, -2%             | The cards' title and date + author                                                               |
| `--duration-street-card` / `--street-card-from-scale` | 900ms / 0.92                        | A card photo's grow-and-fade entrance                                                            |
| `--street-reveal-scale`                               | 2                                   | How far the Warm Snow frame scales on hover, so the blob clears the box (the widest needs 1.862) |
| `--duration-street-hover` / `--street-label-rise`     | 800ms / 0.5rem                      | The shape's growth into the square, and how far "Read article" rises                             |
| `--duration-street-label`                             | 320ms                               | The overlay and "Read article" fading (and rising) in: quicker than the shape                    |
| `--ease-street`                                       | `cubic-bezier(0.22, 1, 0.36, 1)`    | The card entrance                                                                                |
| `--ease-street-hover`                                 | `cubic-bezier(0.45, 0.05, 0.25, 1)` | The hover: a gentle ease-in-out, so the blob swells into the square fluidly                      |

## NeighborNet switcher

The landing page's "Let's find your story" section (Figma 251:509, tablet
279:645, mobile 296:1365), built in `src/app/landing/neighbornets-section.tsx`
(server: the section, the copy and "View all NeighborNets"),
`neighbornets-backdrop.tsx` (client: the section's background shape and its
parallax) and `neighbornet-switcher.tsx` (client: the names, the tile, its
shape and their motion), styled by `neighbornets-section.module.css`.

- **Content:** "Let's find your story." and its subline (Warm Snow, in
  `TextReveal`), the NeighborNet names in Boldonse caps (`text-stat` on
  desktop, `text-landing-section` below), "View all NeighborNets" (dark
  `StandardButton`, to `/neighbornets`), and the selected NeighborNet's photo
  tile: its city in Boldonse, its state (Figtree Bold caps) and "Visit" (dark
  `StandardButton` at its own width, to `/neighbornets`), over a gradient
  into Obsidian. The NeighborNets are one swappable array, `neighbornets.ts`
  (Houston, Stamford, Suwanee, Tampa, Brooklyn): city, state, highlight
  colour class (Brass, Slate, Jade, Sky, Buttercup), photo (pre-cropped to the tile by `scripts/neighbornets-assets.mjs`: Houston framed from its full-resolution original, the group across the tile with faces about 30% down and its exposure matched to the Figma fill; the others to their Figma framing) and shape
  (the Figma vector's path, Houston's 29.9deg turn baked in). The selected
  name shows in its highlight colour, the others in white; Houston is
  selected at first.
- **Background shape (two-tone pair + parallax):** the section's backdrop is
  a dark organic shape on the Warm Snow of its neighbours, as the show-you
  section's blob: an Obsidian body with an organic cap at each end, and
  behind each cap the same shape, bigger and offset, in Landing Twilight (the
  show-you rims' colour). The edges are the hero wave's own pair (`HeroWave`:
  the photo blob for the bigger copy, the pale blob for the Obsidian edge) in
  their 246-unit frame, pressed into `--neighbornets-edge-height`; the
  bottom cap is the top one turned round. As the section scrolls past, the
  top edge rises `--neighbornets-edge-drift` (110px, the show-you blob's
  drift) over the first half and the bottom edge falls by the same over the
  second, the bigger copies moving half as much again (165px), so the pair parts as it breathes (one translate3d per
  cap). The edges only move outward, into `--neighbornets-edge-headroom`:
  Warm Snow room the section keeps above and below the shape (the bigger
  copy's 165px and a little more), so no edge is ever cut off, and each cap
  draws far enough into the body that no gap opens. The caps stay inside
  the section (they would otherwise cover the stories
  snippet's headshots), and the content is masked to the Obsidian edge at
  rest (`edge-mask-*.svg`, built by the script), so the tile's shape never
  shows past it.
- **Layout:** desktop puts the copy, names and button in the left column and
  the 484 x 547.6 tile (`aspect-neighbornets-tile`) on the right (Figma's 90
  / 140 insets); tablet sets the copy across the top, then the names and the
  tile, against the right edge; mobile sets the tile with the names over it.
  The tile is the desktop tile at most and scales down proportionally
  (`--neighbornets-tile-width`: the full width on phones, half of it on
  tablets, never over 484px), with the same photo framing and overlay
  composition at every size.
- **Selection, tablet and desktop:** click or tap a name. The tile pins at
  the viewport's centre (`position: sticky`, never fixed: the footer Easter
  egg transforms the page; `--neighbornets-tile-top`) while the left column
  scrolls by. The tile sits in its own grid-area wrapper, which is its sticky
  containing block (a grid item's would be the whole grid).
- **Selection, mobile:** scroll-driven, no tapping. The tile pins near the
  top; the names run in a long column over it, each in a
  `--neighbornets-name-step` step, centred. The name in the tile's name slot
  (`--neighbornets-name-inset` down, where the tile's own, hidden, name would
  be) sticks there until the next pushes it out, and the script makes the
  name nearest the slot the selection. The last name holds the slot for a
  full step; the list ends `--neighbornets-names-end` below it, so the last
  name and the tile leave together.
- **Card-stack switch:** every NeighborNet's card is stacked in the tile, and
  every NeighborNet's shape behind it. On a switch the old card and its shape
  slide right `--neighbornets-slide` and fade away above the new ones,
  quickly (`--duration-neighbornets-slide`), while the new ones expand into
  place from `--neighbornets-reveal-from-scale` over the longer
  `--duration-neighbornets-reveal`, so the expand-in still reads after the
  old card has gone, as if stacked just behind: card and shape move as one stack (Web Animations of
  translate3d, opacity and scale; each card clips its own photo, so it can
  slide out past the tile). A switch mid-reveal cancels it cleanly.
- **The tile's shape:** a single organic shape per NeighborNet (Warm Snow at
  7% over Obsidian, Figma's `#262639`), placed as in Figma relative to the
  tile so it pins with it, drifting up to `--neighbornets-shape-drift` as the
  section scrolls past (one translate3d on its layer).
- **Reduced motion:** the cards and shapes swap at once, nothing drifts.
  Mobile has no scroll-driven progression: the names become a plain list of
  buttons under the tile, tapped to switch, and the tile shows its own name
  (CSS, under `prefers-reduced-motion: reduce`). The DOM is the same either
  way, so the server and client agree.

| Token                                                              | Value                                               | Use                                                                                                                                                                                                                                                              |
| ------------------------------------------------------------------ | --------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `--aspect-neighbornets-tile`                                       | 484 / 547.6                                         | The photo tile                                                                                                                                                                                                                                                   |
| `--neighbornets-tile-width`                                        | min(100vw, 30.25rem); min(50vw, 30.25rem); 30.25rem | The tile: the desktop tile at most, scaled down proportionally                                                                                                                                                                                                   |
| `--neighbornets-tile-top`                                          | 5rem; max(1rem, 50dvh - tile width x 0.5657)        | Where the tile pins: under the header on mobile, centred in the viewport from tablet                                                                                                                                                                             |
| `--neighbornets-edge-height`                                       | clamp(4rem, 7.5vw rounded, 7rem)                    | The background shape's caps (the hero pair's 246-unit frame)                                                                                                                                                                                                     |
| `--neighbornets-edge-drift` / `--neighbornets-edge-headroom`       | 6.875rem / 1.5 x drift + 0.5rem                     | How far the Obsidian edges drift outward (110px, as show-you; the bigger copies 1.5x, 165px), and the Warm Snow room kept for it (173px)                                                                                                                         |
| `--neighbornets-edge-seam`                                         | 1px                                                 | The content mask's overlap, so no hairline shows                                                                                                                                                                                                                 |
| `--stories-switcher-overlap`                                       | 5.25 / 8.5 / 5.75rem                                | How far the section rises under the stories snippet's empty foot (within its headroom), the stories section painting above it with its Warm Snow ending there: the lowest headshot sits 128 / 154 / 159px above the shape's crest at rest (from 212 / 290 / 251) |
| `--neighbornets-name-step` / `--neighbornets-name-inset`           | 26.5rem / tile width x 0.448                        | Mobile: the names' spacing, and the tile's name slot (217 / 484 of the tile down)                                                                                                                                                                                |
| `--neighbornets-name-top` / `--neighbornets-names-end`             | tile top + name inset / tile width x 0.6834 - 3rem  | Mobile: where a name sticks, and the list's end below the last step                                                                                                                                                                                              |
| `--neighbornets-slide` / `--neighbornets-reveal-from-scale`        | 5rem / 0.94                                         | The switch: how far the old card and shape slide right, and the scale the new ones expand from                                                                                                                                                                   |
| `--duration-neighbornets-slide` / `--duration-neighbornets-reveal` | 380ms / 600ms                                       | The switch: the old card and shape sliding out (snappy), and the new ones expanding in                                                                                                                                                                           |
| `--neighbornets-shape-drift`                                       | 3rem                                                | The tile's shape's scroll drift across the section                                                                                                                                                                                                               |
| `--ease-neighbornets`                                              | `cubic-bezier(0.33, 1, 0.68, 1)`                    | The switch (an ease-out cubic, so the expand-in reads across it)                                                                                                                                                                                                 |

## Blob reveal

`BlobReveal` (`src/components/site/blob-reveal.tsx`) is the reusable wipe for
covering layers: the entry screen now, page transitions later. It has two
modes, chosen with `origin`:

- **Directional** (`"top"`, `"bottom"`, `"left"`, `"right"` or a corner, or a
  random one from `pickBlobRevealOrigin()`): the layer is visible only inside
  a blob-shaped mask that starts large enough to cover the viewport, and
  revealing slides the mask off-screen away from the origin, so the page
  appears from that side behind the blob's trailing organic edge. Only
  `mask-position` animates.
- **Centre** (`"center"`, used by the entry animation): the layer is visible
  outside a blob (a solid mask layer with the blob excluded), and revealing
  grows the blob from nothing at the viewport centre, so the page appears from
  the middle outward. Only the blob's `mask-size` animates.

Neither the layer nor the page fades or moves, and both mask properties
interpolate reliably as plain lengths. Do not animate morphing `clip-path`
radii instead. The shapes are inline data URIs, so the mask is ready at first
paint without an image request.

Every play uses one of six curated blob shapes, picked at random on the client
(`pickBlobRevealShape()`, or pin one with the `shape` prop): 1 classic, 2
pebble (the roundest), 3 trefoil, 4 drift, 5 clover and 6 river. Each is a
smooth closed curve built from a few soft lobes, centred, with a narrowest
radius of at least 36.5% and a widest of at most 49.5% of its box, so it covers
any viewport at 200vmax and never clips flat. Shapes are chosen from this set,
never generated at runtime. In the centre mode the cut-out is the same blob
layer excluded from the solid layer, so its edge always matches the growing
blob. To add a shape, add a token, a pair of `data-blob-shape` rules in
globals.css, and raise `BLOB_REVEAL_SHAPE_COUNT`.

| Token                           | Value                            | Use                                                                                |
| ------------------------------- | -------------------------------- | ---------------------------------------------------------------------------------- |
| `--ease-blob-reveal`            | `cubic-bezier(0.33, 0, 0.15, 1)` | Wipe easing: a soft start and a long, gentle deceleration                          |
| `--duration-blob-reveal`        | 850ms                            | Wipe duration (the entry wipe and the page-transition reveal)                      |
| `--duration-blob-cover`         | 750ms                            | Sweeping back in to cover (the reverse, used by the page transition)               |
| `--blob-reveal-size`            | 200vmax                          | Full blob size; every shape's narrowest radius covers any viewport from the centre |
| `--blob-reveal-travel`          | 155vmax                          | How far a directional mask slides; takes the blob fully off-screen                 |
| `--blob-reveal-shape-1` to `-6` | Inline SVGs                      | The curated organic blobs, one picked per play                                     |
| `--blob-reveal-solid`           | Inline SVG                       | The solid layer the centre mode excludes the blob from                             |

Under reduced motion the wipe is instant.

`BlobReveal` also runs in reverse: mounted with `revealing` true it starts
off-screen, and setting `revealing` false sweeps it in to cover the viewport
(`onCovered`). Callbacks fire only for a change of state, never on mount.

## Page transition

Client-side navigation between pages plays a cover-then-reveal with
`BlobReveal` (`src/components/site/page-transition.tsx`, mounted once in the
root layout). A capture-phase click listener on the document takes over
internal link clicks and calls `preventDefault()`, so next/link skips its own
navigation while other click handlers (such as the menu closing) still run.

1. A blob in a random brand colour sweeps in from a random direction with a
   random shape, the stacked YM composition centred on it.
2. Once covered, the app navigates with `router.push` inside a React
   transition.
3. The cover holds on the composition while that transition is pending and the
   destination's fonts and visible images load, for at most the max hold.
   When the destination is already loaded there is no hold.
4. The same blob continues across and off-screen, revealing the new page,
   which has already scrolled to the top or to its `#anchor`.

The cover colours (and their contrast check) live in `src/lib/brand-palette.ts`, shared with the stories snippet. They are the full brand palette: Deep Obsidian, Warm Snow, Royal
Blue, Jade Foliage, Pure White, Midnight Blue, Cool Slate, Sky Blue, Deep
Forest Green, Warm Brass and Buttercup Yellow (`COVER_COLORS` in
page-transition.tsx). The cover shows the entry's stacked YM composition
(`YmComposition`, shared with the entry screen and scaled the same way) in
one solid colour with no grain: Deep Obsidian on colours whose relative
luminance is above the contrast threshold and Warm Snow below it, which
gives at least 5.3:1 on every colour.

| Token                                  | Value  | Use                                                                                                          |
| -------------------------------------- | ------ | ------------------------------------------------------------------------------------------------------------ |
| `--duration-blob-cover`                | 750ms  | The cover sweeping in                                                                                        |
| `--duration-blob-reveal`               | 850ms  | The reveal sweeping out                                                                                      |
| `--duration-page-transition-max-hold`  | 3000ms | Longest the cover waits for a slow destination; after it, the cover reveals whatever is there                |
| `--page-transition-contrast-threshold` | 0.195  | Relative luminance above which the composition is Obsidian; where Obsidian and Warm Snow have equal contrast |

Not intercepted: modified clicks, new-tab and download links, external
links, same-page links (a `#hash` or a query change), back and forward
navigation (the browser restores scroll natively), clicks while the entry
animation plays, and links inside `[data-page-transition="off"]`. Under
reduced motion links navigate directly.

A link can choose the cover's colour with `data-transition-color` (a
`BrandColor` name from brand-palette.ts): the Stories gallery's faces carry
their hover pop's colour, so the page turns the colour the face just showed.
Without it the colour is random.

During the transition smooth scrolling is stopped through
`stopSmoothScroll()` / `startSmoothScroll()` (smooth-scroll-provider.tsx),
which cancels Lenis momentum and re-syncs it afterwards. It deliberately does
not use the `<html>` overflow flag, which Base UI's menu scroll lock also
writes.

## Entry animation

The first-load entry screen (`EntryScreen` inside `EntryAnimation`) follows
Figma frame `273:620`: Brothers Slate monograms above "YOUNG MUSLIMS" in live
Boldonse, whose letterforms window group photos, with film grain. It is on
screen at first paint, flashes the photos through the wordmark, waits for the
landing page's fonts, images and hero video (the video capped at 5s, and the
whole asset wait, entry photos included, capped at 5s from mount so a stalled
or failed asset can never trap the visitor), then wipes away
with a centre-origin `BlobReveal`: a blob grows from the middle of the
composition and uncovers the page outward. Photo 7 is vendored pre-cropped to
its Figma frame crop, so its subjects sit as high as the design.

| Token                    | Value                           | Use                                                 |
| ------------------------ | ------------------------------- | --------------------------------------------------- |
| `--duration-entry-flash` | 1200ms                          | The whole photo flash, shared equally by the photos |
| `--duration-entry-hold`  | 140ms                           | Hold on the last photo before the wipe              |
| `--entry-unit`           | One Figma unit in screen pixels | Scales the 1073.78×926 composition to the viewport  |

`--entry-unit` is width-limited to the frame's 74.57vw, never narrower than
18.5rem or wider than the viewport less 2rem margins, and height-limited to
the viewport less 2rem margins. At 1440×1024 it reproduces the frame exactly.
On portrait phones the composition holds a 296px width (a 75px wordmark cap
height) until the screen is narrower than 360px.

The monograms are the menu's full-opacity marks used as CSS masks. Their pale
slate is Brothers Slate at 65% over Warm Snow, matching the frame. The
wordmark is an SVG clip path of the live text, sized so both lines are 271
units tall and pinned to the frame's widths with `textLength`. The grain is an
SVG noise filter (`#entry-grain`: fractal noise at base frequency 0.85, added
as ±12% around the source colour), confined to the shapes so the Warm Snow
background stays clean. The photos are a single list in
`src/components/site/entry-photos.ts`.

## Rules for implementation

1. Search existing semantic and brand tokens before adding a color or font.
2. Do not use raw hex values in page or component class names.
3. Do not create a `tailwind.config.ts`; Tailwind 4 configuration lives in
   `src/app/globals.css`.
4. Do not create another brand shade by lightening, darkening, or mixing a
   primitive. Functional mixtures belong only in the semantic UI layer.
5. Use the named website typography and radius roles. Do not reassemble their
   size, tracking, line height, or radius from arbitrary utilities.
6. Use `font-display` intentionally for page-defining or expressive headings;
   ordinary headings and UI copy use Figtree.
7. Keep wireframe-only `wf-*` tokens isolated. Delete them with the wireframe,
   following `WIREFRAME.md`.
8. The brand kit does not define a dark theme. Do not introduce one without an
   approved design.
