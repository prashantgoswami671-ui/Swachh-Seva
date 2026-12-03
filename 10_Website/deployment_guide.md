# Swachh Seva website and prototype deployment

## Published URLs

- Public evidence repository: <https://github.com/prashantgoswami671-ui/Swachh-Seva>
- Project website: <https://prashantgoswami671-ui.github.io/Swachh-Seva/>
- Interactive prototype: <https://prashantgoswami671-ui.github.io/Swachh-Seva/prototype/>

GitHub Pages deployment completed successfully. These URLs were checked on 3 December 2026. A later source update automatically starts a new Pages deployment.

## Contents

- `index.html`, `styles.css`, `script.js` — responsive public project website.
- `assets/screenshots/` — four real captures from the supplied local prototype (fictional demo records).
- `prototype/` — source, stylesheet, README and test guide for the interactive demo embedded in the site.
- Repository-root `.github/workflows/pages.yml` — GitHub Actions workflow to publish this folder to GitHub Pages.

The website's application iframe loads `prototype/index.html` from the same published folder. Relative paths are used throughout; it requires no local absolute paths, API keys or secrets.

## Deployment configuration

1. In **Settings → Pages**, choose **GitHub Actions** as the build and deployment source.
2. Ensure Actions are enabled for the repository. The root `.github/workflows/pages.yml` uploads `10_Website` as the Pages artifact and deploys on a push to `main`.
3. Check the latest `Deploy Swachh Seva website` workflow run before publishing changes.
4. Verify the home page, navigation, four screenshots, role selector, iframe preview, prototype link and documents on desktop and a phone-sized viewport. The currently deployed links are listed above.

If the repository's default branch is not `main`, update the workflow's branch filter to match. Do not advertise a changed deployment until GitHub Pages reports a successful deployment and the site has been opened and checked.

## Demo and privacy boundaries

The current application is a browser demonstration that uses sample data and local browser storage. It is not connected to live collection operations, production authentication, online payment systems or government databases. Never enter real resident details into the public demo. The GitHub repository is public; review all files and remove any private or identifying evidence before pushing.
