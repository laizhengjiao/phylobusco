# PhyloBusco documentation website

This folder contains the static GitHub Pages website for PhyloBusco, plus the Bash script supplied as the basis for this documentation.

## Publish with GitHub Pages

1. Upload the contents of this folder to the root of the `laizhengjiao/phylobusco` repository (or the repository configured for GitHub Pages).
2. In GitHub, open **Settings → Pages**.
3. Select **Deploy from a branch**, choose the intended branch (usually `main`) and folder `/ (root)`, then save.
4. Wait for the Pages deployment to finish and open the published URL.

## Local preview

The site is plain HTML, CSS and JavaScript. No build step is required. Open `index.html` in a browser or serve this directory with a local static HTTP server.

## Files

- `index.html`: home page
- `install.html`: installation and dependency guide
- `tutorial.html`: end-to-end and alternative workflow examples
- `commands.html`: help text for all seven commands, extracted from the supplied Bash script
- `faq.html`, `news.html`, `about.html`: supporting documentation
- `phylobusco.sh`: exact uploaded script, renamed for a consistent download filename
- `styles.css`, `scripts.js`, `logo.png`, `images/`: website assets

## Documentation accuracy

Command syntax and defaults are based on the supplied `code (1).sh`. The website deliberately does not claim a package-manager distribution or fixed software versions. Check the built-in help of the installed script and the upstream tools before production analyses.
