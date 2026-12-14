# Supercharge

Supercharge your mind.

Static website built with [Jekyll](https://jekyllrb.com/) and deployed to GitHub Pages using GitHub Actions.

## Local Development

```bash
bundle install
bundle exec jekyll serve
```

Then open `http://localhost:4000/supercharge/`.

## Deployment

Pushing to the `main` branch automatically triggers `.github/workflows/jekyll.yml` to build and deploy the site to GitHub Pages.

Make sure **Settings → Pages → Build and deployment → Source** is set to **GitHub Actions**.
