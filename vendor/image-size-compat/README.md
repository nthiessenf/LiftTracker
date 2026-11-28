# image-size compatibility shim

Vendors [image-size 2.0.3](https://www.npmjs.com/package/image-size/v/2.0.3) (patches GHSA-5p2g-fcmc-qvqq and GHSA-w3rx-r6r6-pgpr) and restores the 1.x calling convention that Metro 0.83 still uses:

- `imageSize(buffer)` (unchanged in 2.x)
- `imageSize('/path/to/file')` (removed in 2.x; this wrapper reads the file and delegates)

A direct `overrides` bump to `image-size@2.0.3` breaks `metro/src/Assets.js`, which passes a file path for non-zip assets. Metro still declares `image-size@^1.0.2`, and there is no patched 1.x release.

Keep the vendored `upstream` tree in sync when bumping past 2.0.3. Prefer 2.0.x over 2.2+ until the app’s Node engine is at least 22 (`image-size@2.2.0` requires `node>=22`; 2.0.3 requires `node>=18`).
