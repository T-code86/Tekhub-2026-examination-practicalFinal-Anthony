# FREQUENCY | Developer asset kit
Reference: `reference/full-page.png` (941 x 1672 px, five sections).

## What is included
- `images/hero/hero.png`: hero headphones on rocks (wide, for the hero background).
- `images/categories/`: headphones, earbuds, wireless speakers and accessories card photos.
- `images/spotlight/studio-pro.png`: the flagship Studio Pro photo.
- `images/lifestyle/listener.png`: the listener photo for the Technology and Lifestyle section.
- `images/testimonials/`: three review photos. Use `millicent-doe.png` for the first review card, with the name **Millicent Doe** in place of Daniel Carter. Use the other two as shown.
- `icons/`: editable SVG icons (use these). `icons/raster-reference/` holds the original icon crops for comparison only.
- `branding/`: `wordmark.svg` (use this) and the original logo crops for comparison.
- `colors.css`: colour tokens sampled from the reference.
- `typography.css`: suggested Inter typography (loaded from Google Fonts; no font files included).
- `reference/`: the untouched screenshot and a coordinate manifest.

## Implementation notes
Use a 1440px desktop canvas, about 56 to 64px horizontal gutters, 12 to 16px card radius, 1px borders and 16 to 24px card gaps. Scale source coordinates proportionally, not as fixed CSS pixels. Use a 4-column category grid, a 2-column spotlight, a 2-column lifestyle section with a 2 x 2 feature grid, and 3-column reviews. Stack on mobile. Build text, gradients, borders and controls in HTML/CSS; do not use the screenshot as the webpage. Use the SVG icons with CSS colour or inline SVG.
