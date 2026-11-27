# City Silo Table + Pantry: brand reference

Pulled from the live site, thecitysilo.com, on 2026-11-25. The site runs on Squarespace (7.0 template). Values come from its custom CSS and theme CSS unless marked otherwise. Use this as the source of truth for the internal merch catalogue.

## Logo

| File | Use |
|---|---|
| `logo/city-silo-logo-green.png` | Default, on white or linen (713 × 597, transparent) |
| `logo/city-silo-logo-white.png` | Reversed, on green or photography |

- Stacked lockup: script **City** flanked by two dashes, a geometric sans **SILO**, and a spaced **TABLE + PANTRY** underneath.
- Single color: logo green `#3D6639`.
- The site shows it at max 149 px wide in the header.
| `logo/city-silo-roundel.png` | Circle badge: white lockup in a green disc with a white ring, ™ (1112 × 1112). Favicon, footer, stickers |

- ⚠️ Only a 713 px PNG is on the website. Ask the brand owner (Rebekah Tashie) for vector SVG/AI/EPS files before printing anything.

## Color

| Token | Hex | Where it's used on the site |
|---|---|---|
| Silo Green (primary) | `#406639` | H2, H4, 10 px frame around every page |
| Silo Green CTA | `#406539` | Filled buttons: *Catering*, *Order Online* |
| Logo Green | `#3D6639` | Logo artwork |
| Rust | `#8C3B19` | H3 labels, menu section titles, promo headlines |
| Squash | `#BB6125` | Menu item names |
| Ink | `#000000` | H1, prices, menu descriptions |
| Charcoal | `#272727` / `#222222` | Secondary (dark) buttons |
| Body Gray | `rgba(82,82,82,.81)` ≈ `#6A6A6A` | Running body copy |
| White | `#FFFFFF` | Header, page background |
| Linen | `#EAE7E6` (approx.) | Linen-textured promo band (sampled, not in CSS) |

The palette is green-led and earthy: green does the branding, rust and squash bring warmth, and black/charcoal handle type and secondary actions. Treat the three greens as one color and use `#406639` in new work.

## Typography

| Role | Font | Style on site | Source |
|---|---|---|---|
| Body / paragraphs | **Trade Gothic LT Std** | 16 px, line height 1.67, tracking .02em | Self-hosted OTF → `fonts/` |
| Display (H4) | **Farmer's Co-op** | 35 px, uppercase, green | Self-hosted OTF → `fonts/` |
| H1 / menu item titles | **Superclarendon** | 41 px, uppercase, tracking .03em, black | Adobe Fonts |
| H2 / product titles | **DIN Condensed** | 28 px, uppercase, tracking .075em, green | Adobe Fonts |
| H3 / nav / buttons | **Proxima Nova Semibold (600)** | 9–15 px, uppercase, tracking **.2em**, rust | Adobe Fonts |

**Licensing note:** The two OTFs were downloaded from City Silo's own Squarespace file storage. Before committing them to GitHub, confirm the license allows web embedding on a second site. Keep the repo **private** either way. The Adobe Fonts kit only works on thecitysilo.com, so the catalogue needs its own Adobe Fonts web project (included with Creative Cloud) or these fallbacks: Clarendon → Rockwell/Georgia, DIN Condensed → Oswald, Proxima Nova → Montserrat.

## Layout & UI patterns

- **Green frame:** a 10 px solid `#406639` border around the entire viewport.
- **Header:** white, logo on the left, all-caps letter-spaced nav on the right. The key actions are solid green blocks with white text.
- **Buttons:** square corners (no radius), uppercase, wide tracking (.2em), generous padding. Outline buttons fill on hover.
- **Section bands:** full-bleed photo, then a linen-textured band with a centered rust uppercase serif headline, then a small outline button.
- **Overall feel:** airy, centered, all-caps headings, lots of white space, farmhouse/pantry warmth.

## Merch art system (from Fresh Commerce proofs, Oct 2026)

These are secondary marks used on the 2026 tees and hats. They appear on merch only, not on the website.

- **Sunrise mark:** a half sun with rays sitting on a horizon line, placed above "CITY SILO".
- **Merch lockup:** "CITY SILO" in a wide geometric sans, with "Table + Pantry" in a casual script below, then a small spaced location line ("MEMPHIS, TENN" / "LITTLE ROCK, ARKANSAS" / "MEMPHIS | LITTLE ROCK").
- **Monogram:** interlocking **CS**, with "CITY SILO" arched above and "EST. 2017 · TABLE + PANTRY" below. City Silo was founded in **2017**.
- **"Made With Goodness":** an arched slogan over a script "Goodness".
- **"Good Roots":** a retro stacked, striped-shadow wordmark (multicolor).
- **Merch colors:** Mustard tee `#ECA845` (approx.) with ink **PMS 470C** (rust brown, ≈ `#A45A2A`); Sage hat `#9BA88A` (approx.) with cream ink; forest-green canvas cap; Heather Royal and Columbia Blue for the Good Roots line.

## Photography

- Top-down or 3/4 overhead shots of bowls, toast and smoothie bowls. Bright natural light.
- Props: warm wood boards, linen napkins (navy, sage), white ceramic bowls, City Silo branded tray paper.
- Colorful, fresh-ingredient close-ups. Samples are in `reference-photos/`.
- **For merch shots, match this:** natural light, a light linen or wood surface, overhead or 3/4 angle, and products centered with room to breathe. Square crops (1:1) will keep the catalogue grid tidy.

## Voice & tone

- Warm, casual, community-first, a little playful. Menu names include *Hippie Scramble*, *Super Dank Breakfast Bowl* and *Get in the Chopper*.
- Recurring phrases: **"conscious comfort food"**, **"fueled, not full"**, **"eat good and feel good"**, "re-imagined comfort food… wholesome, clean ingredients", "something for everyone", inclusivity across diets.
- Headlines are short and uppercase. Body copy is conversational and sentence case.

## Business facts

- **Owners:** Scott Tashie; Rebekah Tashie (Owner / Chief Branding Officer); Schuyler O'Brien (Owner / Director of Food & Beverage)
- **Locations:**
  - Memphis: 580 S Mendenhall, Memphis, TN 38117 · 901-729-7687
  - Germantown: 7605 West Farmington Blvd, Suite 2, Germantown, TN 38138 · 901-236-7223
  - Little Rock: 17701 Chenal Pkwy, Suite C, Little Rock, AR 72223 · 501-298-8098
- **Hours (all):** Mon–Sat 7am–8pm, Sun 9am–3pm
- **Social:** instagram.com/citysilo · facebook.com/citysilo · TikTok (linked on the site)
- **Existing retail/merch on the site:** none found. Gift cards and the rewards program are the only non-food items.

## Ready for the catalogue

`tokens.css` sets everything above as CSS variables, including `@font-face` for the two brand fonts. `preview.html` shows the brand sheet and a mock merch product card.

When you send product photos and prices, include for each item: **name, cost price, sizes/colors, short description, and (optional) SKU and category**, e.g. Apparel, Drinkware, Pantry, Accessories.
