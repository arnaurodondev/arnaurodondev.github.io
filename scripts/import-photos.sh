#!/bin/sh
# Copy photos from ~/Admin/profile-refresh-2026/photos/ into static/img/ for the website.
# Never moves or edits the originals. Converts HEIC/PNG/JPEG to web size, converts to sRGB,
# and strips EXIF/GPS/XMP metadata. macOS only (uses sips). Then run: node build.mjs
#
# Expected names in the photos folder (any of .jpg .jpeg .png .heic):
#   headshot                               (square-ish portrait, you alone)
#   budapest-finnlp-poster-2026-10-28      (you at the FinNLP poster)
#   budapest-realm-poster-2026-10-29       (you at the REALM poster)
#   emnlp-2026-name-badge                  (badge only; hide QR code or registration ID)
#   brno-wfbs-talk-2025-12                 (you presenting in Brno)
#   weathervane-architecture               (diagram; kept as PNG)
set -eu
SRC="${1:-$HOME/Admin/profile-refresh-2026/photos}"
HERE="$(cd "$(dirname "$0")" && pwd)"
DEST="$HERE/../static/img"
TMP="$(mktemp -d)"
trap 'rm -rf "$TMP"' EXIT
SRGB="/System/Library/ColorSync/Profiles/sRGB Profile.icc"

find_src() {
  for ext in jpg jpeg JPG JPEG png PNG heic HEIC; do
    if [ -f "$SRC/$1.$ext" ]; then echo "$SRC/$1.$ext"; return 0; fi
  done
  return 1
}

photo() { # stem, max size
  f="$(find_src "$1")" || { echo "skip  $1 (not found)"; return 0; }
  sips -m "$SRGB" -Z "$2" -s format jpeg -s formatOptions 80 "$f" --out "$TMP/$1.jpg" >/dev/null
  python3 -I "$HERE/strip_jpeg_meta.py" "$TMP/$1.jpg" "$DEST/$1.jpg"
  echo "ok    $1.jpg"
}

diagram() { # stem, max size
  f="$(find_src "$1")" || { echo "skip  $1 (not found)"; return 0; }
  sips -Z "$2" -s format png "$f" --out "$TMP/$1.png" >/dev/null
  python3 -I "$HERE/strip_jpeg_meta.py" "$TMP/$1.png" "$DEST/$1.png"
  echo "ok    $1.png"
}

photo headshot 800
photo budapest-finnlp-poster-2026-10-28 1600
photo budapest-realm-poster-2026-10-29 1600
photo emnlp-2026-name-badge 1200
photo brno-wfbs-talk-2025-12 1600
diagram weathervane-architecture 1400
