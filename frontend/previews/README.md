# Previews

One image per service, named after its `id` in `config.json`: `music.webp`, `notes.webp`…

- Format: WebP (or PNG/JPEG, with `"preview": "previews/<file>"` on the service in `config.json`).
- Size: 1600 × 1000 px (16:10). The top of the image is kept when it is taller.
- Without an image, the card shows the initial and the address of the service.

From a PNG screenshot: `cwebp -q 82 -resize 1600 0 screenshot.png -o music.webp`
