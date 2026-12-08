# arnaurodondev.github.io

Personal website. Plain HTML and CSS, built by a small Node script with no dependencies.

- Edit text in `content.mjs`. Images and files live in `static/`.
- `node build.mjs` builds a draft into `docs/` (shows TODO markers and photo placeholders).
- `node build.mjs --release` builds the version to publish. It leaves out missing photos and fails if any TODO remains.
- `python3 -m http.server 8000 --directory docs` previews it at http://localhost:8000.
- `sh scripts/import-photos.sh` copies new photos from `~/Admin/profile-refresh-2026/photos/`, resizes them and strips EXIF/GPS data.

GitHub Pages serves `docs/` from the `main` branch.
