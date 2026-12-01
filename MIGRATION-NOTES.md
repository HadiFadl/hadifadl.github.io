# Website migration

The portfolio retains the original Jekyll posts, assets and permalink structure. Research, academic service, articles, credentials and awards are organized by content metadata. See [CONTENT-GUIDE.md](CONTENT-GUIDE.md) for publishing instructions.

Publication dates and conference edition years are stored separately from post dates. Undated academic service entries have no displayed date. Credential links point to individual certificates where available. Historical entries may be excluded from the news feed.

Validate changes using the Jekyll build workflow before merging into the publishing branch.

## Repository cleanup (December 2026)

The repository no longer needs the old Beautiful Jekyll layouts, navigation, search assets, theme packaging files, or disabled analytics and comment providers. The portfolio keeps Disqus, Google Analytics, the original MIT license, all Markdown posts, current public page URLs and personal assets (including unused avatars and credential originals).

The six legacy pagination redirect sources are grouped under `redirects/`; their explicit permalinks remain unchanged. The separate online-courses and workshops pages are retained for compatibility. Asset directories retain their existing names to avoid breaking externally referenced URLs.
