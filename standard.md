# ACG front-end standard

## Stack
Plain static HTML, CSS and JS with no build step. All libraries and fonts are local.

- Bootstrap 5.3.9, Swiper 14.4.0, AOS 2.3.4
- Space Grotesk (headings), Manrope (mobile body), Nunito Sans (stands in for the licensed Avenir)

## Folder structure
```
acg/
├── .claude/launch.json          preview server config
├── .mcp.json                    FigCraft MCP server
├── project-starter/             html and wordpress standards for new projects
├── resoureces/                  design files and PNGs (reference only, do not edit)
└── acg-html/                    the site
    ├── index.html
    ├── standard.md
    ├── skill.md
    └── assets/
        ├── css/
        │   ├── bootstrap.min.css
        │   ├── swiper-bundle.min.css
        │   ├── aos.css
        │   └── style.css        all project styles and @font-face rules
        ├── js/
        │   ├── bootstrap.bundle.min.js
        │   ├── swiper-bundle.min.js
        │   ├── aos.js
        │   ├── main.js          all project scripts
        │   └── *-LICENSE.txt    Swiper and AOS licences
        ├── fonts/               woff2, latin and latin-ext
        │   ├── manrope-*.woff2
        │   ├── nunito-sans-*.woff2
        │   └── space-grotesk-*.woff2
        └── images/
            ├── logo.svg
            ├── background/      truck.webp, contact-bg.webp
            ├── home/            video-poster, post1-4, g1-4 (gallery), e1-3 (endorser faces)
            └── icons/           social (ig, x, in, yt, tt) and partner logos
```
- New page images go in `images/<page-name>/`; CSS backgrounds in `images/background/`.
- File names are lowercase, with hyphens between words. Use relative paths.

Load CSS as bootstrap, swiper, aos, style. Load JS as bootstrap, swiper, aos, main, all with `defer`.

## HTML
- `<html lang="en" class="aos-off no-transitions">`; `main.js` removes both classes.
- 2-space indent. One `h1`. Each section is `<section class="x-section" aria-labelledby="x-title">`.
- Keep the skip link first in `body`, then `header.site-header`, `main#main`, `footer.site-footer`.
- Every image has `alt`, `width`, `height`; below the fold also `loading="lazy"`. Decorative images use `alt=""`.
- No classes on `<p>`: wrap paragraphs in `<div class="desc-group">`.
- Buttons use `type="button"` or `type="submit"`. JS hooks are `data-*` attributes.
- External links use `target="_blank" rel="noopener noreferrer"`. Drop tracking parameters from URLs.

## CSS
- Order: Fonts, Tokens, Base, AOS, Layout, Link hover line, Buttons, sections in page order, Footer.
- BEM naming (`block__element`, `block--modifier`). Avoid Bootstrap class names such as `.card` or `.lead`.
- Tokens are prefixed `--acg-`.
- Mobile-first `min-width` queries at 576, 768, 992, 1200 and 1400, next to the base rule. The only `max-width` query is the small-phone one in Tokens.
- No ID styling, and no `!important` except `.no-transitions`.
- Comments are short section labels, plus a note only where the reason is not obvious.

## Design reference
- Frames: desktop 1728px, mobile 390px (PNGs in `../resoureces/`).
- From 1200px, `--u` is one pixel of the desktop frame, so section heights scale with the viewport.
- Colours: background `#131111`, accent `#669fad`, panel `#242424`.
- Container: max 1728px; side padding 24px (down to 18px on small phones), up to 95px on desktop.

## Hover and focus
Every hover state also applies on `:focus-visible`. Reduced motion removes the transitions.

### Text links
Same line hover as the Good Fellow Farms footer.

```html
<a href="..."><span class="line-link">Link text</span></a>
```
- A 1px line draws in from the left over 0.35s. It is a background, so it follows wrapped text.
- The text turns accent teal over 0.3s (`a:not(.btn)`).
- The span goes inside the link. With an icon, wrap only the text.
- Links underlined in the design (`.site-footer__email`, `.contact__note a`) keep the underline at rest; on hover it clears and the line redraws. A new underlined link has to be added to those two selectors.
- Legal links sit at 0.65 opacity and go to full opacity on hover.

### Buttons
```html
<a class="btn btn-pill btn-on-dark" href="...">Label</a>
<button type="submit" class="btn btn-pill btn-on-accent">Label</button>
```
| Class | At rest | Hover |
|---|---|---|
| `btn-on-dark` | white pill, black text | teal fill, white text |
| `btn-on-accent` | teal pill, white text | white fill, black text |

- A blurred circle (`::before`) rises from below the button and scales to 14 over 0.4s (`--btn-fill-duration`). `--btn-fill` sets its colour.
- The same fill shows while the button is pressed.
- Keyboard focus adds a 2px white outline, because Bootstrap removes it from `.btn`.
- Change size and colour through `--bs-btn-*` variables, not by overriding properties.
- No `line-link` and no `data-aos` on buttons.

### Social icons
`a.site-footer__link`: lifts 3px and fades to 0.7 opacity over 0.3s.

### No hover effect
Gallery arrows, partner logos and the media post cards (they have no links yet).

## Round icon buttons
`.icon-btn` on the video play button: an accent circle rises behind the icon (0.4s) and the icon stays still on the play button. Social icons keep the lift.

## Motion
- AOS: once, 700ms, `ease-out-cubic`, offset 80.
- Order within a section: heading 0, intro 100, content 200. Groups of items step by 100ms.
- Media posts come in one by one (200, 300, 400, 500), anchored to the slider; the swipe cue follows at 600.
- Nothing above the fold is animated.
- Process section, all anchored to `.process-section` with offset 300: image 0, glass panel 600, heading 1200, steps 1300, 1400, 1500.
- Count-up (client comment on the design): the three numeric stats and the four package prices, from 0 over 1.8s, once, when 60% visible, after the item's AOS delay. Markup is `<span data-count="5000">5,000</span>` with symbols and words outside the span.
- Reduced motion turns AOS and count-up off and makes the gallery change instantly.
- `no-transitions` blocks transitions until after the first paint, so Safari does not fade links in from blue.

## Hero
- One screen tall (`svh`, with `vh` fallback): below 768px it is the screen minus the header; from 768px at least 36rem. Spacing and heading shrink on short screens. The gap to the next heading follows the design (protection top padding 130 design px from 1200px).
- Background video from Vimeo (`data-hero-video`), muted loop with a Pause button, not loaded with reduced motion. Vimeo IDs: desktop 1218852486 (16:9), below 768px 1218891962 (508 x 960), supplied 2026-12-02. **Open:** the footage appears to be another brand's reel (SM92 title); confirm before launch.

## Video
- The play button hover is the background fill only; the triangle does not move.
- Videos are Vimeo. The protection video plays in place (client request, 2026-12-02): the iframe replaces the poster and button on click; `data-video` holds the link. No popup.
- **Open:** the protection video link is not supplied yet. The hero video (`vimeo.com/1218852486`) stands in; replace it before launch.

## Sliders and form
- Media posts (`data-media-slider`): automatic slide width, 16px gap; four across with a 24px gap from 1200px.
- Gallery (`data-gallery-slider`): rewinds, 700ms, previous and next arrows.
- "Enquire Now" (`data-package`) fills the package field.
- Quote form (`data-quote-form`): not connected; submitting shows a message with the email and phone number.

## Contact background and Cadillac logo
- Contact overlay from Figma (the layer is flipped there): side shade `91deg` to 25.55%, then solid background at the top fading to clear at the bottom, so the photo meets the footer.
- `cadillac-crest.png` is cropped from the Cadillac image in the design file and made white.

## Links
- Partner logos open in a new tab with the social icon lift: dustwun.co, tesla.com, mbusa.com, cadillac.com. **Open:** client to confirm these destinations.
| Link | URL |
|---|---|
| Instagram | https://www.instagram.com/armoredcyberglass/ |
| X | https://x.com/ArmoredCG |
| LinkedIn | https://www.linkedin.com/company/armored-cyber-glass/ |
| YouTube | https://www.youtube.com/@armoredcyberglass |
| TikTok | https://www.tiktok.com/@armoredcyberglass |
| Terms & Conditions | https://www.armoredcyberglass.com/terms-and-conditions |
| Purchase Agreement | https://www.armoredcyberglass.com/agreement |
| Privacy Policy | https://www.armoredcyberglass.com/privacy-policy |

## Images
PNG below 800KB, WebP above.

## Test widths
360, 375, 575, 767, 991, 1199, 1279, 1365, 1439, 1599, 1920, 2560.

## Waiting on the client
Hero photo or video, product video, Avenir web fonts, form endpoint, post links, more gallery photos, real post account names.

## Process background
- At 1200px and up the truck is 125vw wide and the bottom fade runs from 477 to 987 design px, 141px past the section; the gallery sits above it.

## Gallery arrows
- Hover and focus change the chevron to the accent colour only; no circle fill or nudge (client request, 2026-12-02).

## Avenir stand-in
- Nunito Sans stands in for Avenir until licensed files arrive: body weight 350 from 768px (Book), footer 400 (Roman).
