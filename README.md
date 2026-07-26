# Open Within — Adult SEL Open Resource Library

A dependency-free, responsive MVP for an open adult SEL and everyday well-being library. Open `index.html` in a browser, or serve the folder with any static web server.

## Structure

- `src/data.js` — all resource content, metadata, related-resource links, needs, and references.
- `src/app.js` — hash routing, search/filter state, reusable render components, and interactive behaviour.
- `styles.css` — responsive, accessible, and print styles.
- `index.html` — semantic page shell, navigation, and footer.

## Add a resource

1. Add a `r(...)` entry to the `resources` array in `src/data.js`.
2. Give it a unique `slug`, metadata, `when` situations, activity objects, reflection prompts, and related slugs.
3. Use one of the existing activity `type` values (`steps`, `inputs`, `checklist`, `menu`, `flowchart`, etc.) or add a renderer for a new type in `renderActivity()` inside `src/app.js`.
4. Add the slug to appropriate need tags. It will then appear in search, filters, related links, and its own `#resource/<slug>` page automatically.

## Content note

The resource text is educational and self-help oriented. It is not intended to diagnose, treat, or replace professional medical or mental-health care.

## Publish with GitHub Pages

This folder is ready to publish as a standalone GitHub repository.

1. Create a new empty GitHub repository (for example, `adult-sel-library`).
2. Upload the **contents** of this folder—including `.github`, `.nojekyll`, `index.html`, `styles.css`, and `src`—to the repository’s `main` branch.
3. In the GitHub repository, open **Settings → Pages** and set **Source** to **GitHub Actions**.
4. Open the **Actions** tab. The “Deploy static site to GitHub Pages” workflow will run after the push; when it finishes, GitHub displays the public website URL.

For a repository named `adult-sel-library` owned by `your-account`, the address will normally be `https://your-account.github.io/adult-sel-library/`.
