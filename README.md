# Sugar Nails & Spa website

Public site for [Sugar Nails & Spa](https://sotithsim4-art.github.io/sugar-nails-spa/) in Medford, NJ.

This GitHub Pages URL is a free temporary host. The salon’s current domain, sugarnailsspa.com, still points to the existing WordPress site until the owner decides to change DNS.

## Enable GitHub Pages (one-time)

The deploy workflow is in this repo, but GitHub Actions cannot turn Pages on by itself (`Resource not accessible by integration`). Once, while logged in as sotithsim4-art:

1. Open [Settings → Pages](https://github.com/sotithsim4-art/sugar-nails-spa/settings/pages).
2. Under **Build and deployment** → **Source**, choose **GitHub Actions**.
3. Re-run the [Deploy GitHub Pages](https://github.com/sotithsim4-art/sugar-nails-spa/actions/workflows/pages.yml) workflow (Actions → Deploy GitHub Pages → Run workflow), or push a new commit to `main`.

The site will then be at https://sotithsim4-art.github.io/sugar-nails-spa/. Do not change sugarnailsspa.com DNS until that is separately approved.
