# Burak Suat Erman

Computer engineering student at Gazi University, looking for an internship or junior software developer role.

**Portfolio:** https://suatster.github.io/suatster/ (English and Turkish)

[LinkedIn](https://www.linkedin.com/in/burak-suat-erman-276525331) · [GitHub](https://github.com/suatster)

## About this repository

The source of the portfolio site. Plain HTML, CSS and JavaScript, with no framework and no build step.

```
index.html            page content, both languages
css/style.css         styles
js/main.js            language switch (remembers the choice in localStorage)
assets/img/           favicon and project screenshots
```

Each translatable element has an English `.en` and a Turkish `.tr` version in the same markup. The `lang-en` or `lang-tr` class on `<html>` decides which one is shown.

## Run locally

Open `index.html` in a browser, or serve the folder:

```
python -m http.server 8000
```

Then visit http://localhost:8000.

## Deploy

The site is static and is served by GitHub Pages from the `main` branch.

1. Push the changes to `main`.
2. In the repository, open Settings, then Pages.
3. Under Build and deployment, set Source to "Deploy from a branch", choose branch `main` and folder `/ (root)`, and save.
4. Wait a minute or two. The site appears at https://suatster.github.io/suatster/.

Every later push to `main` redeploys the site automatically.
