# Sunstream Boat Lifts estimator

Independent proposal demo. Open index.html with style.css, catalog.js and script.js in the same directory. Use fictional details. The Jobber request preview runs locally. Automatic submission requires an authorized server integration.

## Local regression checks

Use Node.js 24 LTS with npm and an installed copy of Google Chrome. Run `npm ci` once from the repository root, then `npm run check` for formatting, lint, types, JavaScript syntax and browser tests. Run `npm test` for browser tests alone or `npm test -- --project=phone` for the phone viewport.

Playwright opens the local HTML in an isolated browser profile with HTTP requests blocked. The suite exercises the fictional sample, all 16 price combinations, form validation, search, request details and PDF output. Phone and tablet profiles emulate screen size and touch in Chrome. Test Safari and physical devices separately before release.

## Design review

Run `npm run build` to prepare the three independent static sites under `dist`. Open `dist/index.html` for the local comparison. Each of `dist/original`, `dist/lakeside` and `dist/planner` can be served from a separate static site root. The published comparison at `compare/index.html` uses the public GitHub Pages addresses. The source for all designs lives here. Rebuild before copying the generated files to their corresponding demo repositories.

The demo uses the same six-step form and calculator across all three designs. Lakeside uses an AI-generated lake photograph for the concept. Lift Planner adds an itemized running total and navigation to earlier steps. The preview displays fictional request details locally. A future Jobber integration requires a separately authorized server that validates and submits requests.

## Try it on a phone

Tap **Fill in a Sea-Doo Spark example** or choose a location and watercraft. Search the lists or choose **Other** to enter a missing value. Changing the make clears the model. Select extras to see the running total and preview the sales record on the last step.

## Example prices

The fictional installation adjustments apply only when delivery and installation is selected. Water-only access adds $650. April and September reduce the total by $200. July and August add $250. May and June have no seasonal adjustment. These examples are for design review.

Every craft starts at $9,400 CAD before tax. Guide-ons add $450, a bow stop $350, a canopy $2,800 and delivery with installation $1,200. All four total $14,200 including the base. These illustrative amounts in script.js are unverified. Site and weight information are recorded for the preview only. No compatibility calculation or binding quote is provided.

## Sources and limitations

Ontario place names contain information licensed under the [Open Government Licence – Canada](https://open.canada.ca/en/open-government-licence-canada) from Natural Resources Canada’s [Canadian Geographical Names Database, Ontario](https://ftp.maps.canada.ca/pub/nrcan_rncan/vector/geobase_cgn_toponyme/prov_csv_eng/cgn_on_csv_eng.zip). Names were filtered, deduplicated and supplemented with common local spellings. The lake search includes bays, reservoirs and rivers. Same-name lakes share an entry, so also select the nearest community. The lists cannot represent every unnamed waterbody or local alias.

The boat catalog is a curated set of 72 makes and 445 model choices. It includes examples across different years and trims. It is not a complete manufacturer registry.
