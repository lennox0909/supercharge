# Supercharge

Supercharge your mind.

Static website built with [Jekyll](https://jekyllrb.com/) and deployed to GitHub Pages using GitHub Actions.

## Local Development

```bash
bundle install
bundle exec jekyll serve
```

Then open `http://localhost:4000/`.

## Deployment

Pushing to the `main` branch automatically triggers `.github/workflows/jekyll.yml` to build and deploy the site to GitHub Pages (`https://supercharge.leno-1.com/`).

Make sure **Settings → Pages → Build and deployment → Source** is set to **GitHub Actions**, and your DNS has a `CNAME` record pointing `supercharge.leno-1.com` to `lennox0909.github.io`.
