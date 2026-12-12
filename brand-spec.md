# SAKIB portfolio asset specification

## Identity assets

- **Home hero poster:** `public/manus-storage/public/file_00000000b7608208a6b69e0ce83830fc_1eb7c21e.png` (uploaded source: `/home/ubuntu/upload/file_00000000b7608208a6b69e0ce83830fc.png`). PNG, 1122 × 1402, RGB. Use the complete original image as-is. It contains the P mark, SAKIB/Personal Portfolio labeling, nav lettering, portrait, headline, scroll cue, and six-topic index. Do not crop, repaint, recreate, or add duplicate visible copy.
- **Project metadata logo:** `app.config.ts` points to an existing HTTPS SVG at `https://files.manuscdn.com/user_upload_by_module/session_file/310519664102024881/RzELwzpgHpQZVCFQ.svg`. Preserve the current configured source unless replaced by Sakib.
- **Browser favicon:** `public/favicon.svg`, a locally authored dark square monogram graphic. It is a browser icon, not an alternative Home poster.

## Archive image assets

The six supplied section panels are referenced in `content.js` and used in order:

1. `public/manus-storage/public/philosophy_93c09c71.webp` — Philosophy.
2. `public/manus-storage/public/poems_45f63b55.webp` — Poems.
3. `public/manus-storage/public/documentaries_d1fd4407.webp` — Documentaries.
4. `public/manus-storage/public/synthesis_03bae273.webp` — Synthesis.
5. `public/manus-storage/public/technology_f8f2ff31.webp` — Technology.
6. `public/manus-storage/public/practice_ee9b6de1.webp` — Practice.

Retain each supplied image for its matching territory. Preview checks returned HTTP 200 for all six.

## Opening video

- **Current project source URL:** `/manus-storage/public/opening_2b8e6090.mp4`; the project HTML uses it as the muted, inline opening video.
- **Current derivative metadata:** H.264, 1920 × 1080, 10 seconds; 4,004,750 bytes in the existing project asset per the prior asset check.
- **Supplied original:** `/home/ubuntu/upload/19642727-uhd_3840_2160_30fps.mp4`; H.264, 3840 × 2160, 30.2 seconds; 92,226,471 bytes.
- The derivative is a different file and has different dimensions and duration. Sampled images depict the same snowy-grass scene, but the derivative’s intended edit/correspondence has not been verified. Keep the current asset unchanged until Sakib confirms the desired cut.

## Typography and palette

The page imports Playfair Display and DM Sans from Google Fonts. The verified CSS theme tokens are Frozen ivory `#f4f3ef`, Glacial silver `#d9dde0`, Frozen graphite `#7d858c`, and Midnight charcoal `#202326`. The exact poster retains its own embedded lettering and treatment.

## Content not yet supplied

The six `entries` arrays in `content.js` are empty. The email and social-link fields are empty. Task-history search did not reveal poem URLs or text. Do not fabricate or infer projects, poem links, contact details, or additional identity assets.
