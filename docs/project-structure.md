# LS Tech — Directory and Project Structure

This document outlines the organization and purpose of all folders and files in the LS Tech Website (Version 3.0).

```text
LS-Tech/
│
├── index.html          # Core single-page interface & template skeleton
├── privacy.html        # AdSense-compliant Privacy Policy page
├── terms.html          # AdSense-compliant Terms & Conditions page
├── disclaimer.html     # AdSense-compliant legal Disclaimer page
├── offline.html        # Fallback offline page shown by Service Worker when disconnected
├── 404.html            # Custom page not found error handler
├── manifest.json       # PWA installer configuration file
├── sw.js               # Service worker caching engine
├── robots.txt          # SEO crawlers instructions
├── sitemap.xml         # SEO search engines index mapping
├── LICENSE             # Open source MIT terms document
├── CHANGELOG.md        # Release changelog logs
│
├── assets/             # Raw media assets (images, icons, logos, backgrounds)
│   ├── images/
│   │   ├── hero/
│   │   ├── blog/
│   │   ├── projects/
│   │   ├── youtube/
│   │   ├── icons/
│   │   ├── logos/
│   │   └── backgrounds/
│   ├── videos/
│   ├── fonts/
│   └── icons/
│
├── css/                # Styling design sheets
│   ├── variables.css   # CSS design tokens (colors, font sizes, margins)
│   ├── light.css       # Light mode theme custom values overrides
│   ├── dark.css        # Dark mode theme placeholder configurations
│   ├── animations.css  # Transition scales & slide effects keyframes
│   ├── style.css       # Core layout structure (headers, sections, cards, modals)
│   └── responsive.css  # Media queries adapting layout to tablet & mobile viewports
│
├── js/                 # Functional script modules
│   ├── main.js         # Startup init coordinator & email submissions Captcha checks
│   ├── navigation.js   # Headers overlays, back-to-top buttons, scroll observers
│   ├── search.js       # Live search engine filters
│   ├── theme.js        # Light/Dark mode transitions helper
│   ├── language.js     # Dynamically translates content without refreshing page
│   ├── blog.js         # Dialog readers modals, share panels & admin CRUD dashboard
│   ├── projects.js     # Projects portfolio renders & screenshot modal carousels
│   ├── videos.js       # YouTube grid templates & overlay iframe players
│   ├── downloads.js    # Downloads logs trackers and download catalog cards
│   ├── prompts.js      # AI Prompts favoriting toggle & clipboard copy managers
│   ├── dashboard.js    # Analytics metrics logs & visual card details binders
│   └── utils.js        # Localized date formatters & HTML sanitizer encoders
│
├── data/               # Project JSON datasets
│   ├── config.js       # Main configuration settings (emails, channels, WhatsApp numbers)
│   ├── blogs.js        # Local backup list of articles
│   ├── projects.js     # Dynamic list of projects
│   ├── videos.js       # In-app player list of YouTube videos
│   ├── downloads.js    # PDF worksheets and download catalogs data
│   └── prompts.js      # AI Prompts text prompts list
│
├── languages/          # Dynamic Translation datasets
│   ├── hi.js           # Hindi keywords maps translation keys
│   └── en.js           # English keywords maps translation keys
│
├── pages/              # Folder containing subpage redirects
│   ├── about.html      # Redirects to index.html#about
│   ├── contact.html    # Redirects to index.html#contact
│   ├── blog.html       # Redirects to index.html#blog
│   ├── downloads.html  # Redirects to index.html#downloads
│   ├── prompts.html    # Redirects to index.html#prompts
│   └── products.html   # Redirects to index.html#projects
│
├── products/           # Folder reserved for future app releases
├── downloads/          # Folder reserved for local APK and PDF asset sheets
├── docs/               # Markdown installation and customizations guides
└── screenshots/        # Project screenshots
```
