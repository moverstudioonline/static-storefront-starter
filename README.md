# static-storefront-starter

**A fast website. Ranking well. Edited by its owner.**

This repository is a starter demo of an architecture principle for small-business websites and boutique online shops: a fast static HTML storefront in front, and — when an engine is needed — WordPress/WooCommerce isolated behind it.

It is a demo of the principle, not a finished product. The editing panel used in production (Mover Admin) is **not included** in this repository and is **not licensed** under this repository's licence. See [Licence](#licence).

## The principle

Most small-business websites carry far more weight than their job requires: a heavy theme, a page builder and a stack of plugins, all loaded on every public page, on a site whose only job is to be found, be understood and make the phone ring.

This architecture separates the parts:

- **In front — the storefront.** Static HTML pages: home, services, categories, about, contacts. Light, fast, clear for visitors and for search engines.
- **Behind — the engine.** WordPress for publishing, or WordPress/WooCommerce for a shop: products, prices, stock, orders, payments, accounts. The visitor enters it with a click, when they are ready to act.
- **One source of truth.** On a shop storefront there are categories only — no prices, no stock levels. Prices and stock live only in the shop behind, so there is no second copy to go stale and nothing to synchronise.

The shoe example: people search for "women's shoes", not the exact model in the exact size. Categories belong in the fast HTML; the model, size, price and cart belong in the shop behind.

## What this demo contains

- A static HTML storefront with example pages (home, category index, one example category, about, contacts). All example content is clearly marked as example.
- Category cards that link out to a hidden shop URL (configurable placeholder in `config.example.js`).
- Clean, hand-written HTML/CSS/JS with no build step and no framework.
- Semantic HTML — `header`, `nav`, `main`, `section`, `footer`, one H1 per page, meta descriptions — the same structure that, in production, the editing panel keeps locked.
- A decorative layer that stays inert: `aria-hidden`, `pointer-events: none`, never in the tab order, never required content. Motion respects `prefers-reduced-motion`.
- Example category data in `data/categories.example.json`.

```text
static-storefront-starter/
├── README.md
├── LICENSE
├── index.html                  # home / storefront
├── categories/
│   ├── index.html              # category index (no prices, no stock)
│   └── womens-shoes.html       # example category, links to the hidden shop
├── about.html
├── contacts.html
├── assets/
│   ├── css/
│   │   └── style.css
│   ├── js/
│   │   └── main.js             # minimal JS, no framework
│   └── img/
├── data/
│   └── categories.example.json # example category data
└── config.example.js           # hidden shop URL (placeholder — replace it)
```

## What this demo does not contain

- **The editing panel.** In production, the owner edits texts, photos, prices and opening hours in preset fields, while SEO titles, hero/H1 headings, meta descriptions, URLs and structure stay locked. New sections can be added below through the panel; new pages cannot — a new page or a new content type is developer work. That panel is not part of this demo, is not included here and is not licensed with it. In production, the editing panel is included in the price; the client decides whether to use it or have the studio make the changes.
- **A shop.** No cart, payments or accounts live here. The demo links to a shop that runs separately, behind the storefront.
- **Integrations.** Integrations do not live on the storefront. Courier services, ERP connections and bookings belong to the engine behind; the HTML storefront does not carry them, which is why it is fast. Setting them up behind is paid separately in production. Multilingual can live on the storefront: a separate static page per language. None of this is included in the demo.

## When the method is in its place

- A local business with 1–10 pages that needs to be found, understood and called: a static HTML site with an editing panel.
- A boutique shop with stable categories and assortment, where the storefront does not need frequent rearranging and complex multi-level filtering is not required: the hybrid, static storefront in front and hidden WooCommerce behind.
- Frequent publishing where the storefront must stay fast: WordPress isolated behind a static HTML storefront, as in the MatiyHelp blog — no synchronisation and no drama, articles live behind, the storefront stays fast.

## When not to choose this method

- **Content is the business** and you publish daily like a media outlet: WordPress is the face, not the storefront — on its own, or isolated behind a fast storefront.
- Constant design experiments and new landing pages: a builder will suit you better.
- A large, frequently changing catalogue with complex filters: use a standard WooCommerce, Shopify or CloudCart shop; the hybrid becomes needless complexity there.
- Few products and rare orders: a fast product catalogue with orders by phone or Viber can be enough, and cheaper.

Honest trade-offs: product pages inside a hidden shop are not the face shown to Google the way they are in a standard shop, where every product page is public and indexable — the category storefront is what search sees first. New pages and new content types are structural work, not drag-and-drop; new sections can be added below through the panel in production. The engine behind needs updates, strong passwords, SSL and backups. In production builds, the necessary free plugins (shipping, payments, security) are installed and configured during the build of the hidden WooCommerce shop, as part of the build price; maintenance of the hidden part (€30/month or €300/year, €40–50/month for a complex shop) covers their updates and monitoring. Paid plugins are in the client's name, with no markup, and are paid by the client directly to the provider. Product uploads, design changes and emergency intervention are excluded from that maintenance.

## Real-world status

The separation already runs in a real client project: for the MatiyHelp blog, an isolated WordPress works behind a static HTML storefront. The shop variant applies the same principle with WooCommerce as the engine and is intended for boutique catalogues, not for thousands of products or a catalogue rearranged every week.

A concrete speed measurement: on 23 December 2026, moverstudio.online scored 100/99/99 on mobile PageSpeed (LCP 1.3–2.0 s, CLS 0, TBT 0 ms), with its live cat consultant, Freddie, on the site. A measurement of that site on that day — not a guarantee for every project, and speed alone never guarantees search rankings.

## Running the demo

Open `index.html` in a browser, or serve the folder with any static file server. Set your shop URL in `config.example.js` (replace the `https://example.com/shop/` placeholder) so category links point to your hidden shop.

## Read more

The method, with all advantages and all disadvantages, stated plainly:

- [HTML site with an editing panel](https://moverstudio.online/html-sait-s-panel-za-redakcia.html)
- [Hybrid online shop: HTML storefront, WooCommerce behind](https://moverstudio.online/hibriden-onlain-magazin-html-woocommerce.html)

## Licence

MIT — see [LICENSE](LICENSE). The licence covers the demo code in this repository only. The Mover Admin editing panel is not included in this repository, is not licensed under the MIT licence and is not distributed with this demo.

## About

Example implementation and production builds: MOVER Studio — fast static websites with an owner editing panel, WordPress websites and shops, and hybrid storefront-plus-engine builds.

Contact: https://moverstudio.online
