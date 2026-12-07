# Personal portfolio site

A one-page site with a headshot, bio, email, CV link, social sidebar and a gallery of your work. No build tools needed.

## Put it online (GitHub Pages)

1. On GitHub, create a new **public** repository named `yourusername.github.io` (use your actual username).
2. Click **Add file → Upload files**, drag in *everything in this folder* (including the `images` and `assets` folders and the `.nojekyll` file), then **Commit changes**.
3. Go to **Settings → Pages**, set *Source* to **Deploy from a branch**, branch **main**, folder **/ (root)**, and save.
4. After a minute or two your site is live at `https://yourusername.github.io`.

(Any other repository name works too — the site will then be at `https://yourusername.github.io/repo-name`.)

## Make it yours

Everything is in **`config.js`** — open it in any text editor (or edit it directly on GitHub with the pencil icon):

| What | Where in `config.js` |
|---|---|
| Name, tagline, bio, email | top section |
| Headshot | put your photo in `images/` and set `headshot: "images/your-photo.jpg"` |
| CV | replace `assets/cv.pdf` with your own PDF (same name), or change `cv:` |
| Colours | `theme` — three ready-made alternative palettes are included in the comments |
| Fonts | `fonts` — any family name from [Google Fonts](https://fonts.google.com) |
| Social links | `socials` — icon names from [Font Awesome brands](https://fontawesome.com/search?ic=brands) |
| Gallery | `gallery` — one line per piece: image, title, year, description, optional link |

Tips: square-ish headshots work best; gallery thumbnails are cropped to 4:3 but open full-size when clicked. Keep images under ~500 KB each so the page loads fast.

To preview on your own computer, just open `index.html` in a browser.
