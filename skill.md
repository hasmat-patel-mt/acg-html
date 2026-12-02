# Working on the ACG site

Read `standard.md` first.

## Run
```
npx --yes http-server . -p 5173 -c-1
```

## Add a section
1. Add `<section class="name-section" aria-labelledby="name-title">` inside `main`, with an `acg-container`.
2. Add its styles to `style.css` in page order, mobile first.
3. Add `data-aos="fade-up"` to the heading, intro and content with delays of 0, 100, 200.

## Add a text link
1. Put the text in `<span class="line-link">` inside the `<a>`. The line and teal colour need no extra CSS.
2. For an external URL add `target="_blank" rel="noopener noreferrer"`.
3. If the design underlines it, add its selector to both underline rules under "Underlined links" in `style.css`.

## Add a button
1. Use `btn btn-pill` with `btn-on-dark` or `btn-on-accent`. The hover fill needs no extra CSS.
2. Adjust size with `--bs-btn-*` variables on a section class such as `.name__cta`.
3. For a new colour, add a `btn-on-*` modifier that sets `--btn-fill` and the `--bs-btn-*` colour, background, hover and active variables.

## Add an icon link
Wrap the image in `<a class="site-footer__link">` in the footer. The image `alt` names the link.

## Add a slider
Give the `.swiper` element a `data-name-slider` attribute and initialise it in `main.js` behind `if (el && window.Swiper)`.

## Before finishing
- Check the test widths for horizontal scrolling.
- Check the 1728px and 390px layouts against the design PNGs.
- Check the console and look for missing images.
- Hover every new link and button, then Tab to it and confirm the same effect and a visible focus.
- Update `standard.md` when a pattern or a link changes.
