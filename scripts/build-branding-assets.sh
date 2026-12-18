#!/usr/bin/env bash
#
# Derives the opening sequence's figure assets from the master landing artwork.
#
# Run from the repo root:  ./scripts/build-branding-assets.sh
# Requires ImageMagick 7 (`brew install imagemagick`).
#
# Why this exists as a script rather than three checked-in PNGs with no history:
# the crop boxes below are hand-measured against a specific 473x1024 master, and
# without them recorded there is no way to re-derive the assets when the artwork
# is revised. Re-run this after replacing source/landing-artwork.png.
#
# ---------------------------------------------------------------------------
# How the three layers fit together
# ---------------------------------------------------------------------------
# Cutting the figures out and compositing them onto our flat midnight
# background does not work: the crops' interiors are bright gold, so however
# hard their edges are feathered, the boundary against #06111F reads as a
# rectangle. Every attempt at a stronger feather just traded a hard box for a
# soft one.
#
# The fix is `backdrop`: the same artwork region, heavily blurred. It gives a
# glow field whose colour and gradient match the figure crops exactly, because
# it *is* those pixels. Composited over it, the figures' feathered edges have
# nothing to disagree with and the seams disappear. It also means the blur
# hides the upscaling, so the backdrop can be scaled well past its source
# resolution for free.
#
# All three layers are positioned in the app from these same source
# coordinates, so they stay in register with each other.
set -euo pipefail

SRC="src/assets/branding/source/landing-artwork.png"
OUT="src/assets/branding"

if [[ ! -f "$SRC" ]]; then
  echo "error: $SRC not found (run from the repo root)" >&2
  exit 1
fi

# Crop boxes, in master-artwork pixels. Keep in sync with SOURCE in
# src/features/opening/artwork.ts, which maps these onto the screen.
BACKDROP_CROP="473x460+0+60"   # the lit scene, minus the poster's text blocks
KRISHNA_CROP="214x208+116+84"  # crown and feather down to the flute
ARJUNA_CROP="260x220+112+282"  # topknot down to the seated base, incl. bow

# Generous enough for @3x on a large phone; the master cannot honestly support
# more, so the figures are mildly soft by design.
K_W=861
A_W=1047
B_W=1902

work="$(mktemp -d)"
trap 'rm -rf "$work"' EXIT

# --- backdrop -------------------------------------------------------------
# Blurred before scaling: blurring a small image then enlarging yields a
# smoother field than enlarging first.
#
# The blur radius is a balance. Too little and the figures survive it as a
# recognisable second copy of themselves, ghosting behind the sharp crops. Too
# much and it smears the bright core around Krishna's head into a flat wash,
# leaving the crops measurably brighter than their surroundings and putting the
# rectangle edges right back. The modulate compensates for the brightness a
# Gaussian blur bleeds out of that core.
magick "$SRC" -crop "$BACKDROP_CROP" +repage -blur 0x13 -modulate 107 "$work/bd.png"

# Fades the lower third out so the battlefield dissolves into the app
# background instead of ending on a horizontal line, and the top over a shorter
# run so the glow rises out of the midnight rather than starting at an edge.
# The top fade is kept to 60px because Krishna's crown sits at y≈100 and a
# longer ramp would dim the light behind his head.
magick -size 473x460 xc:white \
  \( -size 473x210 gradient:white-black \) -gravity south -compose multiply -composite \
  \( -size 473x60 gradient:black-white \) -gravity north -compose multiply -composite \
  \( -size 473x460 xc:black -fill white -draw "roundrectangle 16,12 456,447 44,44" -blur 0x18 \) \
  -compose multiply -composite "$work/bd_mask.png"

magick "$work/bd.png" "$work/bd_mask.png" -alpha off -compose CopyOpacity -composite \
  -filter Lanczos -resize "${B_W}x" "$work/bd_full.png"

# --- krishna --------------------------------------------------------------
magick "$SRC" -crop "$KRISHNA_CROP" +repage "$work/k.png"

# A near-elliptical mask with a long falloff. The corner radius is most of the
# crop's half-width on purpose: any straight run of edge, however soft, shows up
# as a vertical line against the backdrop, whereas a continuously curving edge
# does not. The feather has to be this wide because the crop boxes cannot be
# grown to make room for it — the master's Sanskrit verse sits immediately left
# of Krishna and Arjuna's head immediately below.
#
# The black ellipse removes that verse where it arcs into this crop's upper-left
# corner. It sits well above the flute, which reaches the same edge lower down.
magick -size 214x208 xc:black \
  -fill white -draw "roundrectangle 17,17 197,191 84,84" \
  -fill black -draw "ellipse 0,26 32,62 0,360" \
  -blur 0x28 "$work/k_mask.png"

magick "$work/k.png" "$work/k_mask.png" -alpha off -compose CopyOpacity -composite \
  -filter Lanczos -resize "${K_W}x" -unsharp 0x1+0.5+0 "$work/k_full.png"

# --- arjuna ---------------------------------------------------------------
magick "$SRC" -crop "$ARJUNA_CROP" +repage "$work/a.png"

# The black ellipse removes Krishna's flute-hand, which overhangs into this
# crop's upper-left corner and would otherwise float beside Arjuna's shoulder.
magick -size 260x220 xc:black \
  -fill white -draw "roundrectangle 19,19 241,201 92,92" \
  -fill black -draw "ellipse 4,0 60,64 0,360" \
  -blur 0x30 "$work/a_mask.png"

magick "$work/a.png" "$work/a_mask.png" -alpha off -compose CopyOpacity -composite \
  -filter Lanczos -resize "${A_W}x" -unsharp 0x1+0.5+0 "$work/a_full.png"

# --- emit @1x / @2x / @3x -------------------------------------------------
emit() {
  local full="$1" name="$2" w3="$3"
  magick "$full" -filter Lanczos -resize "${w3}x" "$OUT/$name@3x.png"
  magick "$full" -filter Lanczos -resize "$((w3 * 2 / 3))x" "$OUT/$name@2x.png"
  magick "$full" -filter Lanczos -resize "$((w3 / 3))x" "$OUT/$name.png"
}

emit "$work/bd_full.png" backdrop "$B_W"
emit "$work/k_full.png" krishna "$K_W"
emit "$work/a_full.png" arjuna "$A_W"

echo "wrote:"
ls -1 "$OUT"/*.png
