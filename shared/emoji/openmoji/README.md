# OpenMoji subset

This directory contains the OpenMoji 17.0.0 SVG graphics used by the
COSYdictionary dictionary. The files are unmodified copies of `color/svg/*.svg` from
the [OpenMoji npm package](https://www.npmjs.com/package/openmoji/v/17.0.0).

- Source: https://github.com/hfg-gmuend/openmoji/tree/17.0.0
- License: CC BY-SA 4.0 (see `LICENSE.txt`)
- Attribution: All emojis designed by OpenMoji – the open-source emoji and icon
  project. License: CC BY-SA 4.0.
- Regenerate: `npm run build:emoji`
- Verify: `npm run check:emoji`

`map.json` maps each Unicode grapheme used in `vocabulary/` to its OpenMoji
hexcode. It is derived from the OpenMoji metadata and is likewise CC BY-SA 4.0.
`MANIFEST.json` records the source tarball, its SHA-256, and the SHA-256 of
every SVG and of `map.json`.
