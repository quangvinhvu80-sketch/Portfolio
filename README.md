Portfolio static scaffold

This folder contains a minimal static portfolio site you can customize and publish to GitHub Pages.

Structure:
- index.html — Home page
- about.html — About page
- cv.html — CV / Resume
- products.html — My Product / Projects
- contact.html — Contact page with demo form
- css/style.css — Styles
- js/main.js — Small interactivity (menu + demo contact handler)

How to use:
1. Open this folder in VS Code and replace "Your Name" and copy/edit page content.
2. Add your social links in the sidebar anchor href attributes.
3. Commit to a Git repository and push to GitHub (example commands below).

Deploy to GitHub Pages (example):
- Create a repo on GitHub (for example, username/portfolio).
- Push this folder to the repo's main branch.
- In the repo settings -> Pages, set Source to "main branch / (root)" and save.
- After a minute, your site will be available at https://<username>.github.io/<repo>

PowerShell commands to initialize and push (run in `d:\Portfolio`):
```powershell
# initialize repo (if not already)
git init
git add .
git commit -m "Initial commit: portfolio scaffold"

# create remote and push (replace values)
git remote add origin https://github.com/<username>/<repo>.git
git branch -M main
git push -u origin main
```

If you prefer to use SSH for pushing, replace the remote URL:
```powershell
git remote add origin git@github.com:<username>/<repo>.git
git push -u origin main
```

Next steps / suggestions:
- Add images to an `assets/` folder and reference them from pages.
- Replace demo contact with a real service (Formspree, Netlify forms, or a simple backend).
- Add meta tags for SEO and Open Graph images.
- Create a commit history showing progress (use small commits with meaningful messages).

License: MIT (use and adapt freely).