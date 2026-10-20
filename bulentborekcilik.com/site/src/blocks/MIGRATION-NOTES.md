# Page blocks: Filament → Payload migration notes

Source: `_kaynak/app/Filament/PageBlocks/**` (35 blocks), views in
`_kaynak/resources/views/components/page-blocks/**`, data checked against `pages.blocks` in
`_yedek-2026-10-20/db.sql.gz` (21 pages, both `tr` and `en`).

## 1. Envelope

Filament stores, per locale, `pages.blocks = {"tr": [ {type, data}, ... ], "en": [...]}`.
Payload's `pages.layout` is a localized `blocks` field, so per locale:

```
{ type: 'home.best-sellers', data: {...} }   →   { blockType: filamentBlockMap['home.best-sellers'], ...data }
```

- `blockType` comes from `filamentBlockMap` (src/blocks/index.ts). Payload adds `id` to every block
  and array row; do not copy one in.
- `general.post-list` is stored as `data: []` (an empty PHP array). Treat it as `{}`.
- Field names equal the stored keys everywhere, nested shapes included. **No key renames are
  needed.** Filament `Fieldset->statePath('x')` became a `group` named `x` (same nesting); Filament
  `Section`s (no state path) became `collapsible`s, which store nothing, so their fields stay flat
  as they were.

## 2. Value conversions (same key, different value)

| Stored in Filament | Payload | Where |
|---|---|---|
| `"media-library-item:<id>"` | media doc id (upload → `media`) | every media field, see list below |
| list of `"media-library-item:<id>"` | list of media ids (`hasMany` upload) | `home.franchising.column_1/2/3`, `pastry-break.gallery.images`, `pastry-break.social.post.media`, `pastry-break.social.background_images` |
| `null` media | `null` | allowed everywhere except the `required` ones below |
| form id (int) | `forms` doc id | `form_id` (career.positions, contact.main, franchising.application-form), `corporate_form_id` (pastry-order.products). Map by the form's key: career / contact / franchising / corporate_order (Laravel `FormSeeder::id(...)`; both locales currently store `4` for career). |
| product ids | `products` doc ids | `home.best-sellers.product_ids` (empty `[]` in all current data) |
| category ids | `categories` doc ids (type = certificate) | `general.certificate-list.category_ids` (empty `[]` in all current data). Filament multi-selects can store ids as strings; cast. |
| HTML string (TinyEditor) | Lexical JSON | `about-us.story.content`, `franchising.intro.content`, `home.visit.content`, `general.rich-text.content`. Use `convertHTMLToLexical` from `@payloadcms/richtext-lexical` with the default editor config. The HTML uses `h2/h4/h6`, `strong`, `ul/li`; the default lexical features cover them. |
| HTML or plain string (Filament RichEditor, bold/italic) | Lexical JSON (`boldItalicEditor`) | `nutritional-values.nutrition-table.products[].rows[].label` / `.value`. **Mixed shapes:** `tr` has `<p>…<strong>…</strong></p>`, `en` has plain text. Wrap plain text in `<p>` before converting. `"<p></p>"` and `null` → `null`. |
| `videos.video-list.items[].type` missing/`null` | `'youtube'` | the old view treated a missing type as YouTube (`isYoutube(null) === true`) |

Media fields (single upload): `about-us.features.cards[].icon`, `about-us.history.items[].image|video`,
`about-us.story.video`, `about-us.video.video`, `about-us.vision.image|quote.image`,
`career.positions.image`, `franchising.concept-slider.slides[].image` (required),
`franchising.intro.image|pinned_image`, `franchising.process.steps[].image`, `general.image.image`,
`home.hero-slider.slides[].media` (required) `|mobile_media`, `home.story.slides[].image`,
`home.visit.video`, `pastry-break.hero.image|catalogs[].cover|catalogs[].file` (file required, PDF),
`pastry-break.story.image`, `pastry-break.video.video`, `pastry-order.steps.steps[].image|icon`,
`production-facilities.facilities.items[].image|thumbnail|popup_image`,
`videos.video-list.items[].video|cover`, `videos.youtube-channel.logo`.

The upload fields filter by MIME (`image/`, `video/`, `application/pdf`) as `acceptedFileTypes`
did; the importer must keep each file's real `mimeType` on the media doc.

## 3. Things that stay as-is but the frontend must interpret

- **Button** (`src/fields/button.ts`): stored `{ text, action, target, enabled }` — `action` is the
  href (may be `null`, `''`, `'#'` or `'javascript:void(0);'`). Views show the button only when
  `enabled !== false && text` is filled. Blocks with a button: general.news, home.best-sellers,
  home.franchising, home.story, home.visit, videos.youtube-channel.
- **`**double-star**` markup** inside plain strings is a highlight, not markdown bold. Each view
  styles it differently: contact.main `form_title` (faded), franchising.concept-slider
  `slides[].title` (orange), general.faq `title` (orange), pastry-break.hero `heading` (faded),
  pastry-break.story `eyebrow` (bold) and `content` (orange handwriting). ConceptSlider's admin row
  label strips the stars.
- `franchising.process` step numbers (01, 02, …) are the row index, not stored.
- `home.franchising` title is assembled from `title_highlight` (orange) + `title` + `title_underline`.
- `general.news` title is `title` + `title_highlight` (bold).

## 4. Render-time data (renderData() and view logic to reproduce)

| Block | What is computed at render time |
|---|---|
| about-us.vision | `products`: all *orderable* products (active, with ≥1 active variant), in panel order; each `{ name, image, srcset }` from `Product::cardImage()` = first active variant's image, else the product image, else the default image; srcset widths 400/600/800. |
| contact.main | Runs `general.page-hero`'s renderData (title fallback + breadcrumb), then the breadcrumb's last item uses the **page title** (e.g. "İletişim") instead of the heading ("İletişime Geç"). View also reads site settings: `general.non_translated` → phone, email, address, maps_url, map_location.lat/lng; `general.translated` → footer.contact labels (phone_label, email_label, address_label); `social.accounts` (platform + url) → icons (`twitter`/`twitter-x` → X, `-2` glyph set except Facebook). Copyright line `© <year> <app name>`. Renders the form with variant `contact`. |
| career.positions | View only: positions without a title are dropped; with none, the whole positions section is hidden (the form still shows). The form gets `context.positions = titles` so its "Başvurulan Pozisyon" select lists exactly these; clicking a card fills that select (`form-builder:fill`, key `position`). Form variant `outline`. |
| franchising.application-form | Renders the form (variant `light`) with initial value `country = 'tr'`. |
| general.certificate-list | Livewire `corporate.certificate-list` with `categoryIds` (ints): certificates + category pills + search; empty list = all certificate categories. |
| general.news | `categories`: all post categories `{id, title}`; `posts`: latest 4 published posts (`published_at <= now`), each `{ title, url, date (d.m.Y), cover, category (first category title), category_ids }`; `newsUrl` = URL of the page with placeholder `news`. Button href = `button.action` or `newsUrl`. Cards alternate wide/narrow by index % 4 ∈ {0,3}. |
| general.page-hero | `title` = block title or the page title; `trail` = [{ "Anasayfa", localized "/" }, { title, page url }] (second item only if a title exists). |
| general.post-list | Livewire `cms.post-list`: listing with category filter and sort. No stored settings. |
| home.best-sellers | `product_ids` chosen → those products, else products with `is_best_seller`; always orderable, panel order. Each: `{ name, price: formatPrice(min active variant price), details: ["<min> – <max> KG" over non-piece variants' weights (trailing zeros trimmed, Turkish decimal comma), then the variant kinds sold: Tepsi / Kilo / Adet Olarak in enum order], image/srcset (cardImage), url: page with placeholder `pastry-order` }`. The list is doubled until it has ≥ 8 items (looping slider). `product_ids` is removed from the view data. |
| home.dealers | `cities`: active dealers in panel order, grouped by `province`, provinces sorted with a Turkish collator (`tr_TR`); each dealer `{ name, place: "district / province", phone (display formatting via renderPhone), phone_link (raw +90…), email, address, image/srcset (cardImage), lat, lng }`. |
| home.franchising | View: button href = `button.action` or the page with placeholder `franchising`. |
| home.hero-slider | `heading` = block heading or page title (the invisible H1 when slides have no text). View: social accounts from `social.accounts`; dark overlay only when any eyebrow/slide text exists; mobile media for < 768px falling back to `media`. Also carries the desktop intro/preloader. |
| pastry-break.hero | Same title/breadcrumb logic as general.page-hero; `catalogs` without a `file` are dropped. |
| pastry-break.social | View: buttons from `social.accounts` (youtube, instagram, twitter-x; `twitter` is normalised to `twitter-x`); four background columns are rotations of `background_images` by offsets 0, 6, 7, 4; `post.media` items render as video when the media is a video. |
| pastry-order.products | Never cached (cart + forms). `tabs`: one per variant type (tray, kilogram, piece — enum order) with its tab label and the orderable products that have an active variant of that type; empty tabs dropped. Plus the corporate order form tab (variant `light`). |
| videos.video-list | Each item gets `href` (`url` for YouTube, the media URL for a file) and `thumbnail` (YouTube: stored cover at `youtube/<id>.jpg`, downloaded once from `i.ytimg.com/vi/<id>/maxresdefault.jpg`, falling back to `hqdefault`; file videos: `null`, then `cover` or first frame). `youtubeId()` is exported from `videos/VideoList.ts`. |

`pageUrlByPlaceholder(x)` = URL of the page whose `placeholder` is `x` (Payload `pages.placeholder`).

## 5. Schema notes

- The nutrition `rows` array has `dbName: 'pages_nutrition_rows'`: its default versions table name
  (`_pages_v_blocks_nutritional_values_nutrition_table_products_rows`) is 64 characters, one over
  Postgres's limit. Every other generated table/enum name is ≤ 59 characters.
- `src/fields/relations.ts` casts `products` / `forms` / `categories` to `CollectionSlug` because
  `payload-types.ts` still lists only users and media. After `pnpm generate:types` the cast is a no-op.
- Filament `ToggleButtons` (video type) became a horizontal `radio` with the same values. Its
  conditional `required`s (url for YouTube, video file otherwise) are custom `validate`s.
- Filament `->distinct()` on career position titles is an array-level `validate`.
- Filament `->url()` on `directions_url` is a `validate` accepting http(s) URLs.
- Not ported: `aiSchema`, previews, `defaultData()` seed content (the WordPress copy; it lives in
  the Laravel source if new pages need seeding), `itemLabel`s, `cloneable`.
