#!/usr/bin/env python3
"""Converts the MS Sans Serif bitmap fonts of Wine (sserife*.fon, LGPL) into TrueType fonts made of pixel squares.

The original game drew all texts with the GDI bitmap font "MS Sans Serif" (no anti-aliasing). Browsers cannot use
.fon files, so every set pixel becomes a square in a TrueType outline (64 units per pixel, em = cell height). At
the cell-height font size (13 / 16 / 20 px) the texts render with the same pixels as the original. Bold variants
reproduce GDI simulated bold: the glyph is drawn twice, shifted by one pixel, and is one pixel wider.

Usage: python3 packages/assets/tools/build-bitmap-fonts.py [wine-fonts-dir] [output-dir]
Requires fontTools (pip install fonttools).
"""
import struct
import sys
from pathlib import Path

from fontTools.fontBuilder import FontBuilder
from fontTools.pens.ttGlyphPen import TTGlyphPen

UNITS_PER_PIXEL = 64
# (source file, point size, codepage, output family, bold variants used by the game)
FONTS = [
    ("sserifee.fon", 8, "cp1250", "PacSans8", (False, True)),
    ("sserifee.fon", 10, "cp1250", "PacSans10", (True,)),
    ("sserife.fon", 12, "cp1252", "PacSans12", (False,)),
]


def read_fnt_resources(path):
    """Returns the RT_FONT resources of a 16-bit NE .fon file."""
    data = path.read_bytes()
    ne = struct.unpack_from("<I", data, 0x3C)[0]
    if data[ne:ne + 2] != b"NE":
        raise ValueError(f"{path} is not an NE font file")
    table = ne + struct.unpack_from("<H", data, ne + 0x24)[0]
    shift = struct.unpack_from("<H", data, table)[0]
    pos = table + 2
    fonts = []
    while True:
        type_id = struct.unpack_from("<H", data, pos)[0]
        if type_id == 0:
            return fonts
        count = struct.unpack_from("<H", data, pos + 2)[0]
        pos += 8
        for _ in range(count):
            offset, length = struct.unpack_from("<HH", data, pos)
            pos += 12
            if type_id == 0x8008:
                fonts.append(data[offset << shift:(offset + length) << shift])


def parse_fnt(fnt):
    """Parses a FNT version 3 resource into metrics and per-character pixel rows."""
    points = struct.unpack_from("<H", fnt, 0x44)[0]
    ascent = struct.unpack_from("<H", fnt, 0x4A)[0]
    height = struct.unpack_from("<H", fnt, 0x58)[0]
    first, last = fnt[0x5F], fnt[0x60]
    glyphs = {}
    for i, code in enumerate(range(first, last + 1)):
        width, offset = struct.unpack_from("<HI", fnt, 0x94 + 6 * i)
        rows = []
        for y in range(height):
            row = []
            for x in range(width):
                byte = fnt[offset + (x // 8) * height + y]
                row.append(bool(byte & (0x80 >> (x % 8))))
            rows.append(row)
        glyphs[code] = (width, rows)
    return points, ascent, height, glyphs


def embolden(width, rows):
    rows = [[px or (x > 0 and row[x - 1]) for x, px in enumerate(row + [False])] for row in rows]
    return width + 1, rows


def draw_glyph(rows, ascent):
    pen = TTGlyphPen(None)
    for y, row in enumerate(rows):
        top = (ascent - y) * UNITS_PER_PIXEL
        bottom = top - UNITS_PER_PIXEL
        x = 0
        while x < len(row):
            if not row[x]:
                x += 1
                continue
            start = x
            while x < len(row) and row[x]:
                x += 1
            left, right = start * UNITS_PER_PIXEL, x * UNITS_PER_PIXEL
            pen.moveTo((left, bottom))
            pen.lineTo((left, top))
            pen.lineTo((right, top))
            pen.lineTo((right, bottom))
            pen.closePath()
    return pen.glyph()


def build_font(family, bold, ascent, height, glyphs, codepage, out_dir):
    style = "Bold" if bold else "Regular"
    names = [".notdef"]
    char_map, outlines, metrics = {}, {}, {}
    empty = TTGlyphPen(None).glyph()
    outlines[".notdef"], metrics[".notdef"] = empty, (0, 0)
    for code, (width, rows) in sorted(glyphs.items()):
        try:
            char = bytes([code]).decode(codepage)
        except UnicodeDecodeError:
            continue
        if bold:
            width, rows = embolden(width, rows)
        name = f"uni{ord(char):04X}"
        names.append(name)
        char_map[ord(char)] = name
        outlines[name] = draw_glyph(rows, ascent)
        # The left side bearing must equal the outline's xMin, otherwise renderers shift the glyph.
        lit = [x for row in rows for x, px in enumerate(row) if px]
        metrics[name] = (width * UNITS_PER_PIXEL, min(lit, default=0) * UNITS_PER_PIXEL)
    descent = (height - ascent) * UNITS_PER_PIXEL
    builder = FontBuilder(height * UNITS_PER_PIXEL, isTTF=True)
    builder.setupGlyphOrder(names)
    builder.setupCharacterMap(char_map)
    builder.setupGlyf(outlines)
    builder.setupHorizontalMetrics(metrics)
    builder.setupHorizontalHeader(ascent=ascent * UNITS_PER_PIXEL, descent=-descent)
    builder.setupOS2(
        sTypoAscender=ascent * UNITS_PER_PIXEL,
        sTypoDescender=-descent,
        sTypoLineGap=0,
        usWinAscent=ascent * UNITS_PER_PIXEL,
        usWinDescent=descent,
        usWeightClass=700 if bold else 400,
        fsSelection=0x20 if bold else 0x40,
    )
    builder.updateHead(macStyle=1 if bold else 0)
    builder.setupNameTable({"familyName": family, "styleName": style})
    builder.setupPost()
    out = out_dir / f"{family}-{style}.ttf"
    builder.save(str(out))
    print(f"{out}: {len(names) - 1} glyphs, cell {height} px, ascent {ascent} px")


def main():
    wine_dir = Path(sys.argv[1] if len(sys.argv) > 1 else "/usr/share/wine/fonts")
    out_dir = Path(sys.argv[2] if len(sys.argv) > 2 else Path(__file__).resolve().parent.parent / "files/fonts")
    out_dir.mkdir(parents=True, exist_ok=True)
    for file_name, points, codepage, family, variants in FONTS:
        fonts = [parse_fnt(f) for f in read_fnt_resources(wine_dir / file_name)]
        _, ascent, height, glyphs = next(f for f in fonts if f[0] == points)
        for bold in variants:
            build_font(family, bold, ascent, height, glyphs, codepage, out_dir)


if __name__ == "__main__":
    main()
