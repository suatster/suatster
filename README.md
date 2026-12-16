# suatster

Personal portfolio of Burak Suat Erman, in English and Turkish.

Plain HTML, CSS and JavaScript. No framework and no build step.

## Structure

```
index.html            page content, both languages
css/style.css         styles
js/main.js            language switch (remembers the choice in localStorage)
assets/img/           favicon and project screenshots
```

## Run locally

Open `index.html` in a browser, or serve the folder:

```
python -m http.server 8000
```

## Language switch

Each translatable element has an English `.en` and a Turkish `.tr` version in the same markup.
The `lang-en` or `lang-tr` class on `<html>` decides which one is shown.

## Hosting

Static files, so it works on GitHub Pages or any static host.
