# Mirjone Domnic – Portfolio

Static site in plain HTML, CSS and JavaScript. No build step and no dependencies.

## Files
- `index.html` – page content
- `style.css` – layout and colors (edit the variables at the top)
- `main.js` – mobile menu, section highlight, fade-in
- `mirjone-domnic.jpg` – portrait, taken from the resume
- `resume.pdf` – file served by the resume buttons

## Run locally
    python3 -m http.server 8000
Open http://localhost:8000. You can also double-click `index.html`
(some browsers then open the PDF instead of downloading it).

## Deploy on Vercel
Import the folder as a project with Framework Preset "Other", no build command,
and the project root as the served directory. No `vercel.json` is needed.
After deploying, open `https://<your-site>/resume.pdf` to check that the PDF loads.

## Updating
Replace `resume.pdf` (keep the name) and edit the matching text in `index.html`.
