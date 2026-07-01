<!-- SEED: re-run /impeccable document once there's code to capture the actual tokens and components. -->
---
name: Beauty House
description: One warm house, three worlds, barber (black), salon (white), beauty (cream), unified by muted brass.
---

# Design System: Beauty House

## 1. Overview

**Creative North Star: "The House With Three Rooms"**

One address, three rooms, each with its own light. You step into a warm foyer and choose a door: the barber's room where the walls are near-black and grounded, the salon's room bright and airy in warm white, or the beauty room soft and restorative in cream. The building is the same throughout, the same craftsmanship in the joinery, the same brass fittings on every door, but the light in each room is tuned to who it is for. The design job is hospitality, not decoration: make a visitor feel welcomed, understood, and one gentle step away from a booked appointment.

The system is **warm, considered, and trustworthy**. It leans on material honesty (real texture, real photography of the space and the work) over ornament, and on generous breathing room over density. Each world is color-**drenched** in its own temperature rather than sprinkled with accents: in the barber room the near-black surface *is* the identity, in the salon the warm white *is* the identity, in the beauty room the cream *is* the identity. A single muted brass runs through all three as the shared thread, the fittings that tell you it's the same house.

Aesthetic lane, named so we don't drift: warm apothecary-hospitality, in the spirit of **Aesop** (material restraint, honest surfaces), **Le Labo** (craft-forward, hand-made warmth), and a **grounded boutique-hotel identity** (welcome over transaction). It explicitly rejects: the cheap-and-cluttered promo aesthetic (blast banners, glossy gradient buttons, crowded grids), the cliché feminine pink-and-gold beauty-salon look (sparkle, hot pink, ornament for its own sake), and cold corporate / SaaS sterility (soulless, distant, dashboard-like).

**Key Characteristics:**
- One coherent house; three color temperatures (black / white / cream) as the only major variable.
- Drenched per world, not accent-sprinkled: the surface carries the mood.
- Muted brass as the single unifying thread across all three worlds.
- Warmth and craft over gloss; imagery of real space and real work does the talking.
- Every path bends gently toward a booked appointment.

## 2. Colors

A warm tri-temperature system: three drenched worlds sharing one brass thread and warm-tinted neutrals. No pure `#000` or `#fff`; every neutral is tinted toward the warm brass hue. Exact tokens are resolved at implementation; the OKLCH anchors below are the direction, not final values.

### Primary
- **Muted Brass** (`oklch(~68% 0.09 78)`, hex `[to be resolved during implementation]`): the single unifying accent across all three worlds. Fittings, CTAs, key emphasis, active states, hairline detail. Restrained and matte, never metallic-shiny or gold-blingy. This is the thread that tells you it's the same house.

### Neutral (per-world temperatures)
- **Barber Char** (`oklch(~22% 0.012 70)`, warm near-black): the barber world's drenched surface. Grounded, masculine, confident. Light type on this needs deliberate WCAG AA contrast and slightly looser line-height.
- **Salon Chalk** (`oklch(~97% 0.008 85)`, warm off-white): the salon world's drenched surface. Clean, airy, bright, never clinical or blue-cold.
- **Restorative Cream** (`oklch(~93% 0.02 80)`, warm cream): the beauty world's drenched surface. Soft, calm, restorative.
- **Warm Ink** (`oklch(~25% 0.01 75)`): primary text on the light (salon / beauty) worlds.
- **Warm Chalk** (`oklch(~95% 0.006 82)`): primary text on the dark (barber) world.
- Foyer / landing neutral: a balanced warm neutral that belongs to none of the three, so the choice of door feels open.

### Named Rules
**The One House Rule.** Type, spacing, brass, and voice stay constant across all three worlds. The *only* thing that changes between worlds is the color temperature. If two worlds differ in anything but light, the house has fractured.

**The Matte Brass Rule.** Brass is matte and muted, never a shiny gold gradient. If it glints or sparkles, it has crossed into the pink-and-gold cliché the brand forbids. Solid color only.

## 3. Typography

**Display / Body Font:** A single strong grotesk `[family to be chosen at implementation]`, warm and humanist in tone with a wide weight range. Avoid training-default grotesks (Inter, DM Sans, Space Grotesk, Plus Jakarta, Outfit, IBM Plex, Instrument Sans); browse for a warmer, more characterful humanist grotesk.

**Character:** One family, carrying the whole house through weight and scale contrast rather than a second typeface. Confident and hospitable, not techy. The single-family discipline reinforces "one house".

### Hierarchy
- **Display** (light-to-regular weight, `clamp(2.5rem, 7vw, 4.5rem)`, line-height ~1): hero moments, world names, the foyer choice.
- **Headline** (medium, ~1.75–2.25rem): section openers within a world.
- **Title** (medium/semibold, ~1.25rem): service names, card headings.
- **Body** (regular, ~1rem, line-height ~1.6, max 65–75ch): descriptions, service copy. Add ~0.05–0.1 to line-height for light text on the barber world's dark surface.
- **Label** (medium, ~0.8rem, letter-spacing ~0.05em): kickers, metadata, brass-colored small emphasis. Use sparingly, not as scaffolding above every section.

### Named Rules
**The Single Voice Rule.** One family only. Hierarchy comes from weight and size contrast (≥1.25 ratio between steps), never from adding a decorative second face. A flat scale reads as uncommitted.

## 4. Elevation

Largely **flat with warm tonal layering**. Depth comes from the choreographed transitions and from light/temperature shifts between worlds, not from heavy drop shadows. Surfaces sit calm at rest; motion and layering, not elevation, carry the sense of space. Any shadow used is soft, warm-tinted, and ambient, a diffuse presence, never a hard 2014-app drop shadow. Test: if it looks like a floating Material card, the shadow is wrong; soften and warm it or remove it.

### Named Rules
**The Flat-Foyer Rule.** The landing foyer and the three worlds are flat by default. Shadow appears only as a soft response to state (hover, focus, the moment of entering a world), never as decoration at rest.

## 5. Components

No component library exists yet. On the next `/impeccable document` scan run (once there is code), canonical primitives, buttons (brass primary, ghost), service cards, booking form fields, world-switcher navigation, and the signature foyer door-chooser, will be extracted with real tokens and rendered into the live panel. Until then, synthesize from the color and type rules above: matte-brass primary buttons, flat warm-tinted surfaces, hairline brass detail, generous internal padding.

## 6. Do's and Don'ts

### Do:
- **Do** keep one house: identical type, spacing, brass, and voice across all three worlds; change *only* the color temperature (Barber Char / Salon Chalk / Restorative Cream).
- **Do** drench each world in its own temperature so the surface itself carries the mood.
- **Do** keep brass matte, muted, and solid, the single unifying thread.
- **Do** lead with real imagery of the space, the people, and the work; let craft signal quality.
- **Do** make the booking the destination: every world bends gently toward a reserved appointment.
- **Do** hold WCAG AA contrast in every world, with extra care for light type on the barber world's near-black surface.
- **Do** design for Turkish, English, and Russian from the start, including longer strings.

### Don't:
- **Don't** go cheap or cluttered: no promo-blast banners, no glossy gradient buttons, no crowded grids. If it reads as discount-driven, it's wrong.
- **Don't** touch the cliché feminine pink-and-gold beauty-salon look: no sparkle, no hot pink, no shiny gold gradient, no ornament for its own sake.
- **Don't** drift cold or corporate: no soulless, sterile, SaaS-dashboard feel. This is a warm place with human presence.
- **Don't** add a decorative second typeface; one grotesk carries the house.
- **Don't** let the three worlds diverge in anything but light; a fractured house breaks the whole concept.
- **Don't** use hard drop shadows or floating Material cards; keep surfaces flat and warm.
- **Don't** repeat tiny uppercase tracked labels above every section as scaffolding; a single kicker is voice, a grammar of them is AI filler.
