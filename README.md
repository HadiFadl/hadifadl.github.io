# Hadi Fadlallah — Personal website

A custom Jekyll portfolio published on [GitHub Pages](https://hadifadl.github.io/). The website uses Liquid templates, plain CSS and JavaScript, with no custom backend or frontend build pipeline.

## Repository structure

| Directory or file | Purpose |
| --- | --- |
| `_posts/` | Dated articles, research, academic service, credentials and news (Markdown with YAML metadata). |
| `_data/` | Structured content: certifications, profile links, research links, teaching projects, online courses and published series. |
| `_layouts/` | Shared portfolio shell, post, page and default layouts. |
| `_includes/` | Reusable cards, filters, course and assessment components, analytics and comments. |
| `assets/css/` | Portfolio stylesheet. |
| `assets/js/` | Portfolio interactions and tag index. |
| `assets/img/` | Images, including all reusable avatars; subdirectories hold article images, portraits, provider logos, teaching and recognition images. |
| `assets/certificate/` | Certificate and award evidence, including original files. |
| `assets/badges/` | Historical credential badges. |
| `assets/presentations/` | Presentation PDFs. |
| `redirects/` | Compatibility pages for the historical /page2/ through /page7/ URLs. |
| `.github/workflows/` | Build and browser-test workflow. |
| `.github/tests/` | Automated browser checks. |
| `_config.yml` | Site identity, navigation, active services and Jekyll configuration. |

Public page sources are kept at the root. Existing public asset paths are retained intentionally so external links and previously published URLs remain valid. Keep unused custom avatars for future posts.

## Updating content

Follow [CONTENT-GUIDE.md](CONTENT-GUIDE.md) for metadata and examples. Update structured lists in `_data/` rather than duplicating their rendered HTML. See [MIGRATION-NOTES.md](MIGRATION-NOTES.md) and [CHANGELOG.md](CHANGELOG.md) for changes to the website.

## Local build and validation

With Ruby, Bundler and the GitHub Pages dependencies installed:

```sh
bundle install
bundle exec jekyll build --strict_front_matter
bundle exec jekyll serve
```

The GitHub Actions workflow also builds the site and runs Playwright browser checks. Validate changes on a development branch before merging into `master`. Do not switch the production GitHub Pages publishing branch just to test a change.

## Attribution

The original site was based on Beautiful Jekyll by Dean Attali. The portfolio now uses custom layouts, styles and scripts. The original MIT license and attribution are retained in [LICENSE](LICENSE).

## Image optimization

Keep original image paths in post and data metadata. Listing cards, navigation, series, credentials and teaching previews automatically use the generated WebP manifest; detail pages and certificate links keep originals. Missing variants fall back to the original. Generate previews locally before building or committing image changes:

```sh
python -m pip install -r scripts/requirements-thumbnails.txt
python scripts/generate_thumbnails.py
bundle exec jekyll build --strict_front_matter
python scripts/check_thumbnails.py
```

The generator preserves aspect ratio and transparency, avoids upscaling, skips animated images, and only keeps previews smaller than the original. Development-branch push CI generates, validates and commits previews automatically. Merge those generated files together with source changes into master; GitHub Pages' branch-based publishing does not execute Python. For direct master edits, run the generator before committing, or use a development branch. SVGs, external images and original evidence remain unchanged.
