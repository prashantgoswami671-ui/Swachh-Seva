# Swachh Seva website and prototype deployment

## Contents

- `index.html`, `styles.css`, `script.js` — responsive public project website.
- `assets/screenshots/` — four real captures from the supplied local prototype (fictional demo records).
- `prototype/` — source, stylesheet, README and test guide for the interactive demo embedded in the site.
- Repository-root `.github/workflows/pages.yml` — GitHub Actions workflow to publish this folder to GitHub Pages.

The website's application iframe loads `prototype/index.html` from the same published folder. Relative paths are used throughout; it requires no local absolute paths, API keys or secrets.

## Publish through GitHub Pages

1. Create a public GitHub repository for Swachh Seva and push the complete evidence tree, including this `10_Website` folder.
2. In **Settings → Pages**, choose **GitHub Actions** as the build and deployment source.
3. Ensure Actions are enabled for the repository. The included workflow uploads `10_Website` as the Pages artifact and deploys on a push to `main`.
4. Open the Pages URL shown in repository settings. For `https://OWNER.github.io/REPOSITORY/`, the prototype is at `https://OWNER.github.io/REPOSITORY/prototype/`.
5. Test the home page, navigation, four screenshots, role selector, iframe preview, prototype link and documents on desktop and a phone-sized viewport.

If the repository's default branch is not `main`, update the workflow's branch filter to match. Do not advertise a URL until GitHub Pages reports a successful deployment and the site has been opened and checked.

## Demo and privacy boundaries

The current application is a browser demonstration that uses sample data and local browser storage. It is not connected to live collection operations, production authentication, online payment systems or government databases. Never enter real resident details into the public demo. The GitHub repository is public; review all files and remove any private or identifying evidence before pushing.
