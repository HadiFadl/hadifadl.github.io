# Creative redesign preview

The creative redesign is deployed from master; use a separate branch for further experiments.

- Homepage: animated network hero with pause/resume, existing portrait and social links, balanced two-by-two portfolio navigation, scroll-triggered count-up metrics, unnumbered section headings, existing news and publication feeds.
- Site-wide: floating desktop navigation, theme-aware headers, card effects, scroll reveal, expandable abstract transitions and footer styling.
- Interactive: research topic network with related posts selected from real Jekyll metadata, animated timeline milestones (existing carousel retained), project-image preview links using the existing dialog.

No dependencies added. The existing data, posts, navigation, image thumbnail pipeline and profile links remain intact. The graph topic relationships are editorial associations, not a bibliometric or citation graph. All graph panels remain readable without JS. Motion defaults to System, respecting the browser's reduced-motion preference. Explicit On and Off choices are saved. The knowledge graph draws its edges, reveals nodes and animates particles only when visible and motion is enabled. Footer profile icons use theme-aware monochrome SVGs. The setting is stored locally. Desktop card thumbnails scale down at smaller widths.

## Preview locally

From a clean clone:

    git switch creative-redesign
    bundle install
    bundle exec jekyll serve

Open http://localhost:4000/. Do not change the production Pages source.

## Verification for future design changes
Run the existing CI browser suite and check desktop/mobile layouts, both themes, graph navigation and deep links, motion controls, keyboard focus, reduced motion, page size and performance. Review creative design with owner before merging. The existing CI may run automatically; that is not a substitute for visual review.
