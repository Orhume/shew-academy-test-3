# SHEW Academy + VIP 2.0 Website v3

Targeted update:
- Replaced navbar/logo assets with the supplied official SHEW Academy logo.
- Added supplied VIP logo into the hero visual area.
- Reworked Gallery into a brochure-style editorial collage using real event images.
- Fixed the How to Compete "Five clear steps" layout so the text no longer compresses vertically.

Open `index.html` directly or use VS Code Live Server.


V4 updates: gallery labels/headings removed; brochure-style photo collage refined; mobile gallery and header visibility improved.


## Editing Gallery Images

### Replace an existing image without editing code
1. Open `assets/img/`.
2. Replace the photo file with a new image using the same filename.
3. Refresh the website.

Example: replace `event-speaker-man.jpg` with a new photo that has the exact same filename.

### Delete a gallery image block
Open `gallery.html` and find a block like this:

```html
<a href="assets/img/event-live.jpg" class="brochure-frame"><img loading="lazy" src="assets/img/event-live.jpg" alt="VIP 1.0 event moment"></a>
```

Delete that entire line/block. Save the file and refresh the browser.

### Delete a future placeholder block
Open `gallery.html` and remove a block like this:

```html
<div class="brochure-frame future-frame" aria-label="Future VIP gallery image slot"></div>
```

### Add a new gallery image
Copy one existing `<a ... class="brochure-frame">...</a>` image block, paste it where you want the new image to appear, then change the image filename in both `href` and `src`.


## v6 Notes
- Homepage VIP Moments preview now says “A glimpse from Voices in Power 1.0...”
- The Partner With Purpose image stack is hidden on mobile only, because the stacked photos looked awkward on narrow screens.
- Desktop keeps the broader navigation, while mobile keeps the compact hamburger menu.
