# Atoms consumers

The portfolio at shafiul.dev and the market dashboard at dashboard.shafiul.dev use React 19 and Tailwind. Their first migration covers theme colours. Keep project-specific controls and animation behaviour intact. Local tools can use the CSS alone without running React or contacting a CDN.

Both React apps import @shafiul23/atoms/tokens.css from npm. To upgrade, verify the release, run npm install --save-exact @shafiul23/atoms@VERSION and commit both manifests. Dependabot also checks daily for updates. Use @shafiul23/atoms/styles.css instead when adopting components because it includes tokens. Check the production build, keyboard navigation and light and dark themes at mobile and desktop widths. Run the dashboard test suite. For offline tools refresh the local stylesheet from the same reviewed package.

Keep private application names, URLs and data out of this file.
