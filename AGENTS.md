# Maintaining Atoms

Use Node 24. Run npm ci, npm run check (set CHROME_PATH to Chrome), npm pack and node scripts/check-package.mjs. Check the export list and both themes when changing CSS. Keep CSS tokens usable without React. Update the package test when intentionally adding files.

Follow RELEASE.md. Publish only on explicit release instructions. Keep credentials and private consumer details out of this public repo. For coordinated updates consult CONSUMERS.md and the user's authorised private repositories. Read each project's instructions. Verify registry ownership and the released version before installing. Update lockfiles, run local checks and review changes to both themes before merging. Report the commit and verification result per project.
