---
name: SAKIB Personal Archive
colors:
  background: "#f4f3ef"
  surface: "#d9dde0"
  on-background: "#202326"
  muted: "#7d858c"
  home-background: "#202326"
  contact-surface: "#d3d8dc"
---

# Design System: SAKIB Personal Archive

## 1. Visual theme & atmosphere

A restrained, monochrome personal archive with an editorial rather than dashboard-like character. The pale pages use warm ivory and cool silver; the Home route is a dedicated dark field for Sakib’s supplied photographic poster. Hairline borders, generous spacing, and restrained page transitions keep attention on the writing and supplied artwork.

Home is intentionally image-led. It renders the complete portrait poster at its intrinsic ratio, preserving its baked-in P mark, headline, navigation lettering, scroll cue, and six-item index. Navigation is provided by transparent, labeled links positioned over the printed controls; visible poster pixels are not recreated or covered.

## 2. Color palette & roles

### Primary foundation

- **Frozen ivory — `#f4f3ef`:** document background and About surfaces.
- **Glacial silver — `#d9dde0`:** Sections archive and image gutters.
- **Midnight charcoal — `#202326`:** primary text and Home fallback background.
- **Frozen graphite — `#7d858c`:** muted metadata and supporting text.
- **Contact silver — `#d3d8dc`:** Contact page surface.

### Accent & interactive

The source defines no chromatic accent. Active navigation uses a restrained underline, cards use supplied photographic images, and focus indicators use a high-contrast outline.

### Typography & text hierarchy

- **Playfair Display:** editorial headings and the wordmark.
- **DM Sans:** body copy, navigation, metadata, and controls.

### Functional states

Focus uses a two-pixel visible outline and offset. Reduced-motion preferences shorten transitions and animations to near-zero duration. No additional success/error palette is defined.

## 3. Typography rules

### Hierarchy & weights

Root text uses DM Sans at 14px with 1.55 line-height. Display headings use Playfair Display; navigation uses DM Sans at 11px, medium weight, with 0.11em tracking. Eyebrows and section labels use small uppercase DM Sans with increased letter spacing. Responsive page headings use `clamp()` values in the CSS.

### Spacing principles

The design uses fluid page-edge padding through `clamp()`, broad negative space around editorial content, and close grouping for small metadata. The source does not define a named numeric spacing scale.

## 4. Component stylings

### Buttons and interactive controls

The Home poster’s visible controls are part of the raster image; transparent native anchors provide their actions and accessible names. Keyboard focus is indicated with a contrasting white outline and charcoal outer ring. Mobile navigation uses a restrained outlined menu button.

### Cards and archive containers

Six supplied monochrome territory panels are shown as full image cards. The mobile archive stays two columns. Cards retain square-like proportions, use restrained spacing, and open the corresponding independent route.

### Navigation

Desktop secondary pages use a fixed top header with SK monogram, SAKIB / Personal Archive name, and Home, About, Sections, Contact route links. The Home header is hidden because its equivalent navigation is baked into the supplied poster. The poster has accessible, transparent route hotspots. The mobile header uses a menu button; Escape closes the open menu.

### Domain-specific pages

Each territory is its own route. Desktop territory pages use a two-column composition: the supplied territory artwork at left, title and description with an honest empty state at right. Mobile rules stack the artwork and content. Sections contains the six territory cards.

## 5. Layout principles

### Grid & structure

The application uses a fixed viewport stage with independently scrollable active page panels. The poster is displayed at `width: 100%; height: auto`, so its 1122 × 1402 ratio is preserved. Territory views use a split desktop layout; Sections uses a three-column desktop grid and a two-column mobile grid.

### Whitespace strategy

Page frames use responsive horizontal padding and larger top offsets beneath the fixed header. Metadata is compact; main headings and copy receive substantial vertical separation.

### Alignment & visual balance

Secondary-page copy is left aligned. Full-bleed photographic territory art balances the typography column. Home visual alignment and balance belong to the poster itself.

### Responsive behavior & touch

The main mobile breakpoint is 680px; a 950px breakpoint changes the archive grid to two columns. Mobile navigation switches to a menu. Poster image hotspots have 24px CSS minimum dimensions in source. Browser visual checks covered 390 × 844 and 1280 × 720; test actual hotspot activation on a physical handset before launch.

## 6. Design system notes for Stitch generation

### Language to use

Quiet monochrome editorial archive; warm ivory with cool silver and charcoal; high-contrast photographic image; large serif titles; clean sans-serif navigation; hairline rules; restrained interface detail.

### Color references

Use Frozen ivory `#f4f3ef`, Glacial silver `#d9dde0`, Midnight charcoal `#202326`, Frozen graphite `#7d858c`, and Contact silver `#d3d8dc`. Do not introduce unrelated hues.

### Component prompts

- Recreate a spare editorial archive page with ivory background, large Playfair Display heading, compact uppercase metadata, fine charcoal rules, and DM Sans body text.
- Build a two-column portfolio territory page with full-bleed monochrome image on the left and a quiet text/empty-state panel on the right.
- Preserve a supplied poster image as one unmodified asset. Place only transparent accessible route links over its existing printed controls.

### Incremental iteration

Treat the poster image and six supplied territory images as protected identity assets. Preserve independent route behavior, scrolling isolation, mobile two-column archive cards, empty states, and reduced-motion support. Never duplicate the poster’s baked-in content with overlaid visible text.
