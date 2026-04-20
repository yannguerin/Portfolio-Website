#!/usr/bin/env python
# -*- coding: utf-8 -*- #

AUTHOR = 'Yann Guérin'
SITENAME = 'Yann Guérin - Portfolio'
SITEURL = ''

# ── Navigation & social links ──────────────────────────────────────────────
LINKS = (
    ('Home', '/'),
    ('About', '/pages/about.html'),
    ('CV', '/pages/cv.html'),
)

SOCIAL = (
    ('GitHub',   'https://github.com/yannguerin'),
    ('LinkedIn', 'https://www.linkedin.com/in/yann-gu%C3%A9rin'),
    ('Email',    'mailto:yannguerin3013@gmail.com'),
)

# ── Content structure ──────────────────────────────────────────────────────
PATH = 'content'

# Articles live in these subdirectories
ARTICLE_PATHS = ['projects', 'personal']
ARTICLE_ORDER_BY = 'section_order'

# Static pages
PAGE_PATHS = ['pages']

# Slugs & URLs
ARTICLE_URL     = '{category}/{slug}.html'
ARTICLE_SAVE_AS = '{category}/{slug}.html'
PAGE_URL        = 'pages/{slug}.html'
PAGE_SAVE_AS    = 'pages/{slug}.html'

# Category pages (used for project grouping)
CATEGORY_URL     = 'category/{slug}.html'
CATEGORY_SAVE_AS = 'category/{slug}.html'

# ── Theme ──────────────────────────────────────────────────────────────────
THEME = 'themes/librarian'

# ── Markdown extensions ────────────────────────────────────────────────────
MARKDOWN = {
    'extension_configs': {
        'markdown.extensions.codehilite': {'css_class': 'highlight'},
        'markdown.extensions.extra': {},
        'markdown.extensions.meta': {},
        'markdown.extensions.toc': {'permalink': True},
        'markdown.extensions.attr_list': {},
    },
    'output_format': 'html5',
}

# ── Feeds (disable for local dev) ─────────────────────────────────────────
FEED_ALL_ATOM        = None
CATEGORY_FEED_ATOM   = None
TRANSLATION_FEED_ATOM = None
AUTHOR_FEED_ATOM     = None
AUTHOR_FEED_RSS      = None

# ── Misc ───────────────────────────────────────────────────────────────────
DEFAULT_PAGINATION = False
TIMEZONE           = 'America/Halifax'
DEFAULT_LANG       = 'en'
RELATIVE_URLS      = True

# ── Custom template variables ──────────────────────────────────────────────
# Edit these to customise the hero text on the homepage
TAGLINE    = 'Research Assistant · Data Scientist'
BIO_SHORT  = (
    'Three years of applied research experience working on '
    'data intensive research projects across multiple organisations. '
    'Currently seeking data science related roles.'
)