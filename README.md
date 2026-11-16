# Vishal Kumar: Portfolio Website

A single-page portfolio built with HTML5, CSS3 and vanilla JavaScript. No frameworks, no build step. Works on GitHub Pages.

## Folder structure

```
portfolio/
├── index.html
├── css/style.css
├── js/script.js
├── assets/
│   ├── images/ (profile.jpg, favicon.svg)
│   └── documents/resume.pdf
└── README.md
```

## Test locally

Option 1: double-click `index.html` to open it in your browser.

Option 2 (closer to GitHub Pages): open a terminal in this folder and run:

```
python -m http.server 8000
```

Then visit http://localhost:8000 in your browser. Press Ctrl+C to stop.

Check: dark/light toggle, mobile menu (resize the window), Download resume button, all links.

## Deploy on GitHub Pages

1. Sign in at github.com and click **New repository**.
2. Name it `vishalCITS.github.io` (your username plus `.github.io`) to get the address `https://vishalcits.github.io`. Set it to **Public** and create it.
3. Click **uploading an existing file**, then drag in the CONTENTS of this folder (`index.html`, `css`, `js`, `assets`, `README.md`), not the folder itself. Commit the changes.
4. Open **Settings > Pages**. Under **Build and deployment**, set Source to **Deploy from a branch**, branch **main**, folder **/ (root)**, then Save.
5. Wait 1 to 2 minutes and open `https://vishalcits.github.io`.

## After deploying

- **Project link:** upload your Banking Management System to a GitHub repo, then paste its URL into `projectRepo` at the top of `js/script.js`. The "View code on GitHub" button appears automatically.
- **Canonical URL:** in `index.html`, replace the commented canonical line with your real address.
- **Social preview:** for link previews on LinkedIn and WhatsApp, change the `og:image` value in `index.html` to your full image URL, e.g. `https://vishalcits.github.io/assets/images/profile.jpg`.
- **Updating your resume:** replace `assets/documents/resume.pdf`, keeping the same file name.
- **Privacy:** your phone number is public on the page. To remove it, delete the Phone line in the Contact section of `index.html`.
