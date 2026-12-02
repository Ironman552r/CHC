# Chennuri Charitable Trust — redesigned website

Static HTML, CSS and JavaScript. No build step; host it anywhere.

| File | Page |
| --- | --- |
| `index.html` | Home: hero, mission, family legacy, activities preview, family tree |
| `about.html` | About the Trust, founders, trustees |
| `objectives.html` | Mission and the seven objectives |
| `temple.html` | Sri Kodanda Rama Temple, timeline, Bhajan Mandir project |
| `activities.html` | Recent activities with category filter |
| `contact.html` | Contact form (opens the visitor's email app) and donation details |

Shared files:

- `assets/styles.css` holds the colours (top of the file) and shared styles.
- `assets/site.js` builds the header, footer and mobile menu. Edit `NAV` and `CONTACT` at the top to change links or contact details everywhere.

## Images

Photos currently load from `https://www.chennuricharitabletrust.com/img/...`. If this site replaces the old one on the same domain, keep the existing `img/` and `pdf/` folders on the server, or copy them next to these files and change the URLs to `img/...`.

## Run locally

```bash
python -m http.server 5180
```

Then open http://localhost:5180.
