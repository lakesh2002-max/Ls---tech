# Changelog

All notable changes to the **LS Tech Website** project will be documented in this file.

## [3.0.0] Stable Release - 2026-07-20

### Added
- Created legal compliance pages (`privacy.html`, `terms.html`, and `disclaimer.html`) for AdSense readiness.
- Embedded advanced JSON-LD schemas (Organization, WebSite, and BreadcrumbList) for SEO.
- Implemented client-side Math Captcha protection inside the contact submission layout.
- Added visual loaders spinner anims when sending email messages.
- Created local catalog counters for prompt copy tracking and file downloads logs.
- Added reading times metrics, related posts list, automated headers table of contents, and share drawer to the blog dialog modals.
- Structured project metadata popup overlay screens with screenshot carousels and challenges logs.
- Created `pages/` redirection files for modular directory navigation.

### Changed
- Re-organized the entire codebase into a clean Production-Ready directory structure (`assets/`, `css/`, `js/`, `data/`, `languages/`, `pages/`).
- Split massive style sheets into modular CSS assets (`variables.css`, `light.css`, `dark.css`, `animations.css`, `responsive.css`).
- Modularized global scripts into specific behavioral scopes (`theme.js`, `language.js`, `navigation.js`, `dashboard.js`, `videos.js`, `projects.js`, `downloads.js`, `prompts.js`, `blog.js`, `utils.js`).

## [2.0.0] - 2026-07-19

### Added
- Integrated offline PWA caching with Service Worker handles.
- Built database-free local storage blog engine with local password-locked admin CRUD dashboard.
- Integrated high-performance translation helper `i18n` (switching Hindi/English dynamically).
- Added visual dark/light mode filters and custom font sizing scaling settings.

## [1.0.0] - 2026-07-18
- Initial static deployment with landing details sections.
