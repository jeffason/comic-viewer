# Image Viewer Component

Drop-in vanilla JS image/comic viewer that mirrors the layout in the provided screenshot: two rows of controls, bordered frame, title, and link metadata. Works as a static demo here and can be embedded in a Squarespace Code block without extra dependencies.

## Quick start (demo)
- Open `index.html` in your browser (no build or server needed).
- Buttons: first/prev/next/last, random (avoids the current image), disables on ends.
- Demo images live in `demo-images/` and are referenced via the config in the script at the bottom of `index.html`.

## Files
- `index.html` – runnable demo page.
- `viewer.js` – reusable component logic; exposes `ComicViewer.init`.
- `viewer.css` – styling that matches the screenshot.
- `demo-images/` – three local SVG demo images.
- `AGENTS.md` – notes for maintainers.

## Squarespace integration
1) Upload assets  
   - In Squarespace > Settings > Files (or any file uploader), upload `viewer.js`, `viewer.css`, and your images. Copy the public URLs.  
   - If you upload images to a folder-like path, set `baseDir` to that URL ending with `/` (e.g., `https://static1.squarespace.com/static/.../comics/`).

2) Add HTML & CSS in a Code block  
   Paste this structure into a Code block (HTML mode). You can keep the buttons/links exactly as-is.
   ```html
   <div id="comic-viewer" class="comic-viewer">
     <h2 class="cv-title">Title</h2>
     <div class="cv-controls top">
       <button data-action="first">|&lt;</button>
       <button data-action="prev">&lt; Prev</button>
       <button data-action="random">Random</button>
       <button data-action="next">Next &gt;</button>
       <button data-action="last">&gt;|</button>
     </div>
     <div class="cv-frame"><img alt="" /></div>
     <div class="cv-controls bottom">
       <button data-action="first">|&lt;</button>
       <button data-action="prev">&lt; Prev</button>
       <button data-action="random">Random</button>
       <button data-action="next">Next &gt;</button>
       <button data-action="last">&gt;|</button>
     </div>
     <div class="cv-links">
       <div class="cv-link cv-permalink"></div>
       <div class="cv-link cv-direct"></div>
     </div>
   </div>
   ```

3) Load styles and script  
   Still inside the Code block, load the uploaded files (replace the URLs with your Squarespace file links):
   ```html
   <link rel="stylesheet" href="https://your-sqsp-cdn.com/path/viewer.css">
   <script src="https://your-sqsp-cdn.com/path/viewer.js"></script>
   ```

4) Configure the viewer  
   Add a script tag after the markup to initialize it. Supply only filenames in `files`; the viewer prepends `baseDir`.
   ```html
   <script>
     ComicViewer.init('#comic-viewer', {
       baseDir: 'https://your-sqsp-cdn.com/path/comics/', // must end with /
       files: ['abstraction.png', 'cat-box.jpg', 'third.png'],
       titles: {
         'abstraction.png': 'Abstraction',
         'cat-box.jpg': 'Cat Box',
       },
       permalinks: {
         'abstraction.png': 'https://xkcd.com/676/',
       },
       startIndex: 0
     });
   </script>
   ```

## Options
- `baseDir` (string): URL/prefix for image files; trailing slash recommended.
- `files` (string[]): ordered list of filenames (required).
- `titles` (record): optional map of filename -> display title; defaults to filename minus extension.
- `permalinks` (record): optional map of filename -> external link shown under “Permanent link...”.
- `startIndex` (number): zero-based start position (default 0).

## Notes
- Pure HTML/CSS/JS: no build tooling or dependencies.
- Random button avoids showing the current image if more than one item exists.
- Buttons disable on first/last image; layout adapts to narrow screens by flexing buttons.
