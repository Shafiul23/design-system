# Atoms consumers

The portfolio at shafiul.dev and the market dashboard at dashboard.shafiul.dev use React 19 and Tailwind. Their first migration covers theme colours. Keep project-specific controls and animation behaviour intact. Local tools can use the CSS alone without running React or contacting a CDN.

Until npm publication, use the reviewed src/tokens.css snapshot. After publication install the verified version with npm install --save-exact @shafiul23/atoms@VERSION in each React project. Replace the local token import with @shafiul23/atoms/tokens.css and remove the snapshot. Use @shafiul23/atoms/styles.css instead when adopting components because it includes tokens. Check the production build, keyboard navigation and light and dark themes at mobile and desktop widths. Run the dashboard test suite. For offline tools refresh the local stylesheet from the same reviewed package.

Keep private application names, URLs and data out of this file.
