# Publishing Atoms

Verify npm whoami and ownership of the shafiul23 user or organisation. Change the scope consistently before publishing if needed. Use Node 24 with current npm 11, a clean main checkout and account 2FA.

First release from a signed-in maintainer's machine

```sh
npm ci
CHROME_PATH="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" npm run check
npm pack
node scripts/check-package.mjs
npm publish ./shafiul23-atoms-0.2.0.tgz --access public
npm view @shafiul23/atoms@0.2.0 version repository.url dist.integrity
```

In npm package settings add a GitHub Actions trusted publisher with owner Shafiul23, repository design-system and workflow publish.yml. Leave environment blank and permit direct publishing. No npm token belongs in GitHub.

For later releases run npm version patch --no-git-tag-version (or select the appropriate bump), review both manifests and merge to main. Run Publish Atoms manually on main or push a matching vX.Y.Z tag from the reviewed commit, once per version. Ordinary pushes to main only verify. Check npm provenance and install the published version in consumers. Review minor releases during 0.x as potentially breaking. Revert a broken consumer upgrade by restoring its previous lockfile and manifest, then publish a new fixed version.
