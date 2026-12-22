# ExpectMatch

[Open the interactive preview](https://nurul836.github.io/ExpectMatch/)

This client prototype uses Next.js, TypeScript and Tailwind CSS. All nine products, AI findings, scores, prices, retailer terms and generated product visuals are illustrative. The app has no accounts, payments, database or live AI calls.

## Walkthrough

1. Search for noise cancelling headphones. Sort by lowest price, compare two products and open a report.
2. In Ad Analyzer, select the 90% discount example to demonstrate the risk warning.
3. In Should I Buy, choose the noisy office or standing example.
4. Open Expectation vs Reality, select a product and print a sample report.
5. Save a product and check the dashboard. Recent searches can be repeated or deleted.

Text and links use local keyword matching. Links are never fetched. Images stay on the device and use filename hints or a sample match. Use fictional inputs on shared devices. The browser stores favorites and the last 30 searches locally. Session storage supports back navigation through results. Share tool or report links for cross-device demos.

## Development

Use Node 24 and npm ci. Run npm run dev at the site root. Run npm run build:pages for the /ExpectMatch static export, then npm test with Chrome installed. The tests start a temporary loopback server. To check the deployed version run npm test -- https://nurul836.github.io/ExpectMatch/.

Publish the contents of out including .nojekyll to the root of the gh-pages branch. The main branch holds source only.
