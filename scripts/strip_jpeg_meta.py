#!/usr/bin/env python3
"""Remove metadata (EXIF, GPS, XMP, IPTC, comments, text chunks) from a JPEG or PNG.

JPEG: keeps image data, tables and the ICC colour profile (APP2).
PNG: keeps image chunks plus colour chunks (iCCP, sRGB, gAMA, cHRM, pHYs).
Usage: python3 strip_jpeg_meta.py in.(jpg|png) out.(jpg|png)
"""
import sys

KEEP_APP = {0xE0, 0xE2}  # JFIF header, ICC profile


def strip(data: bytes) -> bytes:
    if data[:2] != b"\xff\xd8":
        raise SystemExit("not a JPEG")
    out = bytearray(b"\xff\xd8")
    i = 2
    while i < len(data):
        if data[i] != 0xFF:
            raise SystemExit(f"bad marker at {i}")
        marker = data[i + 1]
        if marker == 0xDA:  # start of scan: copy the rest unchanged
            out += data[i:]
            break
        length = int.from_bytes(data[i + 2:i + 4], "big")
        seg = data[i:i + 2 + length]
        is_app = 0xE0 <= marker <= 0xEF
        if (is_app and marker not in KEEP_APP) or marker == 0xFE:
            pass  # drop EXIF/XMP/IPTC/comment
        else:
            out += seg
        i += 2 + length
    return bytes(out)


PNG_KEEP = {b"IHDR", b"PLTE", b"IDAT", b"IEND", b"tRNS", b"iCCP", b"sRGB", b"gAMA", b"cHRM", b"pHYs"}


def strip_png(data: bytes) -> bytes:
    out = bytearray(data[:8])
    i = 8
    while i < len(data):
        length = int.from_bytes(data[i:i + 4], "big")
        ctype = data[i + 4:i + 8]
        chunk = data[i:i + 12 + length]
        if ctype in PNG_KEEP:
            out += chunk
        i += 12 + length
    return bytes(out)


if __name__ == "__main__":
    src, dst = sys.argv[1], sys.argv[2]
    with open(src, "rb") as f:
        data = f.read()
    if data[:8] == b"\x89PNG\r\n\x1a\n":
        with open(dst, "wb") as f:
            f.write(strip_png(data))
        raise SystemExit(0)
    cleaned = strip(data)
    for needle in (b"Exif", b"GPS", b"iPhone", b"http://ns.adobe.com/xap"):
        if needle in cleaned[:65536]:
            raise SystemExit(f"metadata marker {needle!r} still present")
    with open(dst, "wb") as f:
        f.write(cleaned)
