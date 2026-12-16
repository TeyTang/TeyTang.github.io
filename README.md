# Tey Tang | Software Developer Portfolio

[View the live portfolio](https://teytang.github.io/)

This single-page site presents my software projects, professional experience, technical skills and Computer Science degree from the University of North Carolina at Greensboro. The first two projects are this portfolio and [Pine Ridge Hardware](https://teytang.github.io/pine-ridge-hardware/), a responsive storefront demo.

## Features

- Filter projects by category and expand each card to see my contributions. The two public projects include screenshots, live demos and GitHub links. Private projects use illustrations and descriptions.
- Navigate on desktop or mobile with a keyboard-accessible menu, a skip link and visible focus indicators.
- Browse 78 completed credentials by category. Software and mobile development appear first. The viewer loads a PDF when a credential is selected.
- See the Microsoft Full-Stack Developer Professional Certificate listed separately as **In Progress**.
- Download the public résumé from the introduction or contact section and visit my GitHub and LinkedIn profiles.

## Technology and structure

The site uses semantic HTML, responsive CSS with Grid and Flexbox, and vanilla JavaScript. The browser uses the Fetch API to read the credential catalog. GitHub Pages serves the static files directly.

| Path | Purpose |
| --- | --- |
| `index.html` | Page sections, navigation and accessible controls |
| `style.css` | Typography, layout, responsive breakpoints and focus styles |
| `portfolio-data.js` | Profile, projects, work history, skills, education and public links |
| `script.js` | Content rendering, navigation, project filters and PDF preview |
| `certs.json`, `certs/` | Credential metadata and corresponding PDF files |
| `images/` | Portrait, site icon, project screenshots and illustrations |
| `Tey-Tang-Resume-Public.pdf` | Public résumé served by both download links |

## Local development

From the repository root, start a local HTTP server with Python 3. No dependency installation or build step is required.

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open [the local preview](http://127.0.0.1:8000/). Using HTTP lets the browser fetch `certs.json`. Refresh after edits and press Ctrl+C in the terminal to stop the server.

Before publishing, check the navigation at desktop and mobile widths, try each project filter, open a credential and test both résumé downloads. Keep private contact information, editable résumés and private project files outside the site directory.

## GitHub Pages deployment

1. In the repository’s **Settings → Pages**, check **Build and deployment**. For branch publishing, select **Deploy from a branch**, choose `main` and `/ (root)`, and save if needed. See [GitHub’s publishing source guide](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).
2. Review the files with `git status --short` and `git diff --cached`. After approval, commit the reviewed changes and push to `main` to trigger publication.
3. Check the Pages deployment in **Actions**. Once it succeeds, open [the live site](https://teytang.github.io/) and verify the project links, credential viewer and public résumé download.
