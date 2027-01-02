# Neelraj S G · Software engineering portfolio

Open **index.html** in a browser to preview the site. No installation, build command, or server is needed. The fonts, illustrations, and icons are included.

## Update my portfolio

The site presents my engineering work at BMEC Imaging, LG SoftIndia, and ISRO, along with selected public projects. The project images are illustrations with example data. They do not show patient records or internal software screens. Everything in the repository will be public.

1. Open **edit.html** in your browser. Edit the profile, then expand Projects, Technical skills, Experience, and Education. Enter one role highlight per line. Degrees and courses appear under Education on the résumé and below work experience in About.
2. Use **Up** and **Down** to choose which projects appear first. The first three also appear on the built-in résumé. Add a résumé summary for a project to use different wording there.
3. Select **Download portfolio.js**. Replace the file beside `index.html` with the downloaded copy. Keep the exact filename `portfolio.js` even if your browser adds a number.
4. Refresh **index.html** and check your changes. Reopen the editor to read the saved file.

The editor only downloads a file. Visitors cannot change your site through it. You may keep `edit.html` on your computer and leave it out of the repository. If you prefer editing code, change `portfolio.js` directly in a text editor.

### Images, links, and résumé

- Put project screenshots in `assets/` and enter paths such as `assets/weather-app.webp`. A landscape image around 1200 × 700 pixels works well. Leave the image field blank for a title-only cover.
- Use full links such as `https://github.com/neelrajsg/YOUR-PROJECT` for projects and social profiles. Empty links stay hidden.
- The **Resume** button opens an A4 preview built from the profile. **Download PDF** uses a separate public copy at `assets/Neelraj-S-G-Resume.pdf` with no phone number. After editing résumé content, use **Print → Save as PDF** in the preview with A4 paper, default margins, and headers and footers off. Check the page breaks and replace the public copy. Clear the downloadable PDF field to leave only the print option. The optional résumé field bypasses the built-in preview and opens a PDF directly.
- The contact button opens the visitor's email app. No messages are sent or stored by the site itself.
- To change the design, edit the colors at the top of `style.css`. The page structure is in `index.html`, and interactions are in `script.js`. The homepage illustration is `assets/desk.webp`.
- Use forward slashes in paths. Match uppercase and lowercase filenames exactly. Relative paths work on both a user site and a project site.

## Publish with GitHub Pages

1. Create an empty public GitHub repository. Use `portfolio` for a project site or `neelrajsg.github.io` for your main user site. Choose a repository name that is available on your account.
2. Upload the **contents** of this folder. Keep `index.html`, `portfolio.js`, `style.css`, `script.js`, `.nojekyll`, and the entire `assets/` folder at the repository root. Extract the ZIP first.
3. Commit the files to `main`. You can use **Add file → Upload files** in GitHub or the commands below.
4. Open **Settings → Pages** in the repository. Under **Build and deployment**, choose **Deploy from a branch**. Select **main** and **/(root)**, then click **Save**.
5. Once deployment finishes, use **Visit site** in Pages settings. A project repository named `portfolio` appears at `https://neelrajsg.github.io/portfolio/`. A main user site appears at `https://neelrajsg.github.io/`.

For later changes, commit the updated files to the same branch. GitHub Pages will republish them.

### Optional Git commands

For a new, empty repository named `portfolio`, open a terminal **in the folder that contains index.html**. These commands use the `neelrajsg` GitHub account. Adjust the repository name if needed.

```sh
git init -b main
git add .
git commit -m "Add developer portfolio"
git remote add origin https://github.com/neelrajsg/portfolio.git
git push -u origin main
```

If the home page returns 404, check that `index.html` is at the top of the selected branch and folder. Check the Actions tab for the deployment status. See GitHub’s [site creation instructions](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site) and [publishing settings](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).

## Assets

The site includes DM Sans and Plus Jakarta Sans from Fontsource, with SIL Open Font License files in `assets/fonts/`. The technology logos are from [Simple Icons](https://simpleicons.org/). Brand names and marks belong to their respective owners. The project covers are custom SVG illustrations. See [illustration notes](assets/illustration.md) for the homepage artwork.
