# CHINGU 친구 · Korean Fried Chicken: Brand Identity

A brand case study for CHINGU, a Korean fried chicken concept built on one word: *chingu* (친구), "friend".

The site covers four parts of the identity:

1. **Logo Design**: the wordmark, colourways, palette, type and badges
2. **Mascot**: the Big Chicken (큰 닭) and the Little Chicken (작은 닭), plus the brand elements
3. **Packaging**: bag, iced cups, chicken bowl, burger wrap and tray liner
4. **Menu**: the poster-style menu

A print version is included as `chingu-brand-book.pdf` (16 pages, 1600 × 900).

## Files

| Path | What it is |
| --- | --- |
| `index.html` | The website |
| `print.html` | The source page for the PDF brand book |
| `chingu-brand-book.pdf` | The brand book, also linked from the site footer |
| `brand.css`, `site.css`, `print.css` | Shared colours, fonts and stickers; website styles; PDF styles |
| `site.js` | Scroll reveals, the active section in the side nav, and videos that play only while on screen |
| `img/`, `logo/`, `mascot/`, `journey/`, `packaging/`, `menu/`, `video/` | Images and the two animation videos |
| `build-pdf.sh` | Rebuilds the PDF from `print.html` with headless Google Chrome (macOS) |

It is a plain static site: no build step and no dependencies. Fonts load from Google Fonts.

## View it locally

Open `index.html` in a browser.

## Publish with GitHub Pages

1. Create a new repository on GitHub and upload everything in this folder, keeping the folder structure.
2. In the repository, go to **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, pick `main` and `/ (root)`, then save.
4. After a minute or two the site is live at `https://<your-username>.github.io/<repository-name>/`.

## Rebuild the PDF

After editing `print.html` or `css/print.css`, run:

```bash
zsh build-pdf.sh
```

## Brand palette

| Colour | Hex |
| --- | --- |
| Yellow | `#FADC29` |
| Cyan | `#01E7FF` |
| Pink | `#FC0274` |
| Red | `#FF0002` |
| Blue | `#0F64B7` |
| Black | `#000000` |
