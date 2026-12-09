# David Solis' website

A single-page portfolio in plain HTML, CSS and JavaScript, with no build step. The home page has an introduction, an About Me section, How I Work, experience, skills, education, a light/dark theme toggle, and an email link.

## Run it locally

1. Install a recent Node.js version (see `engines` in `package.json`), npm, and Python 3.
2. Clone this repository and enter it:

   ```bash
   git clone https://github.com/Soliskit-Studio/profile.git
   cd profile
   ```

3. Install the locked development dependencies (they are used only for linting, formatting and tests) and start the local server:

   ```bash
   npm ci
   npm start
   ```

4. Open [http://localhost:4000](http://localhost:4000). The site is the files in `public/`, so a reload shows an edit.

No build step and no environment variables are needed.

Optional: install [lefthook](https://lefthook.dev) (a separate tool, not an npm dependency here) and run `lefthook install` once in this clone to turn on the hooks in `lefthook.yml`. They check line endings, lint and format, and a `commit-msg` hook runs `.credit-guard/hook_entry.py commit-msg` (needs python3). To fill the commit editor with the Why, How and Tags template, run `git config --local commit.template .github/commit-template.txt`.

## Edit the site

- `public/index.html` holds the page: its title, description and share-preview tags in `<head>`, and every visible section and the navigation.
- `public/styles.css` holds all styles, including the light and dark colors.
- `public/script.js` applies a saved theme, runs the theme button, and sets the footer year.
- `public/images/share-preview.png` is the 1200 x 630 image shown when the link is shared, such as in iMessage. iMessage shows it about 260 points wide, so it holds only the photo, name, and a short tagline in large type. To update it, render a new 1200 x 630 image in the site's dark purple style, check that the text is readable at about 260 px wide, save it under a new filename so apps that cached the old image fetch the new one, and point the `og:image` tag in `public/index.html` to it.
- Other images, fonts and icons live under `public/`. The Inter font in `public/fonts/` is covered by the SIL Open Font License 1.1, whose text and copyright notice are in `public/fonts/Inter-LICENSE.txt`.

## Deploy

The site is published to GitHub Pages as static files. The workflow in `.github/workflows/pages.yml` uploads the `public/` folder from `main` and deploys it on every push to `main`. In the repository's Pages settings, the source is GitHub Actions and the custom domain is set. Its DNS records are set at the domain's DNS host: four A records for the apex pointing to GitHub's Pages addresses, and a `www` CNAME to `soliskit.github.io`. GitHub redirects `www` to the apex.

To review a change, push a branch and open a pull request. After merging into `main`, check the Pages workflow run and verify the live site in a browser. A pull request does not publish the live site.
