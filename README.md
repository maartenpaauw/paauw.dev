# The Paauw.dev website

Plain HTML, one stylesheet and one small script. There is no build step and nothing loads from other companies. GitHub Pages serves the `main` branch as it is.

| File | What it is |
| --- | --- |
| `index.html`, `nl/index.html` | The home page with all products, in English and Dutch |
| `model-states-for-filament.html`, `pennant-for-filament.html` | The pages of the two Filament plugins, which have no site of their own |
| `404.html` | The page for unknown addresses |
| `assets/style.css` | The look |
| `assets/site.js` | The drawings you can play with |
| `favicon.ico`, `assets/icon.svg`, `assets/*-icon.png`, `assets/favicon-192.png`, `assets/icon-512.png` | The icon, for browsers, phones and Google |
| `assets/og-*.png` | The pictures for shared links |
| `sitemap.xml`, `robots.txt`, `llms.txt` | For search engines and AI assistants |

## Preview

```sh
python3 -m http.server
```

## Change something

- Change the English and the Dutch home page together.
- A price is in four places: the text and the structured data (`application/ld+json`) of both home pages. The index at the top of the page and `llms.txt` repeat it. For a plugin, also change its own page.
- Wallscore and Distancebook say "Coming to the App Store". When they are live, remove that line and add `offers` to their structured data.
- The color of the browser bars is in two places: `theme-color` in the head of the page, and the background of the page in `assets/style.css` (`--page`). Safari 26 and later only look at the background. Keep both the same as the top of the page.
- A new page also goes in `sitemap.xml` and `llms.txt`. Update `lastmod` when a page changes.
