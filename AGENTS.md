# Maintainer Notes
- Component entry point is `viewer.js` and expects pre-rendered markup (see `index.html`). Keep the public API surface to `ComicViewer.init(selectorOrElement, config)` for Squarespace compatibility (no module bundlers available there).
- Styling is in `viewer.css` and intentionally mimics the provided screenshot. If you change the look, keep button dimensions and dual control rows unless requirements change.
- Demo assets live in `demo-images/` (SVG for easy edits). Update the config in `index.html` if you add/remove files.
- No build step; test by opening `index.html` directly in a browser. Squarespace embedding uses the same HTML/CSS/JS with uploaded asset URLs.
- Avoid introducing dependencies; Squarespace Code blocks should remain single-file include friendly. If you add features, guard them behind config flags so existing embeds do not break.
