# Sunstream Boat Lifts estimator

Independent proposal demo. Open index.html with style.css, catalog.js and script.js in the same directory. Use fictional details. With an empty endpoint the demo runs locally and supports copying the row for Excel. With a configured Google Apps Script web app the final step automatically sends a POST and checks the estimate ID in the receipt.

## Local regression checks

Use Node.js 24 LTS with npm and an installed copy of Google Chrome. Run `npm ci` once from the repository root, then `npm run check` for formatting, lint, types, JavaScript syntax and browser tests. Run `npm test` for browser tests alone or `npm test -- --project=phone` for the phone viewport.

Playwright opens the local HTML in an isolated browser profile with HTTP requests blocked. The suite exercises the fictional sample, all 16 price combinations, form validation, search, Excel rows and PDF output. Phone and tablet profiles emulate screen size and touch in Chrome. Test Safari and physical devices separately before release.

## Try it on a phone

Tap **Fill in a Sea-Doo Spark example** or choose a location and watercraft. Search the lists or choose **Other** to enter a missing value. Changing the make clears the model. Select extras to see the running total and preview the sales record on the last step.

## Example prices

Every craft starts at $9,400 CAD before tax. Guide-ons add $450, a bow stop $350, a canopy $2,800 and delivery with installation $1,200. All four total $14,200 including the base. These illustrative amounts in script.js are unverified. Site and weight information are recorded for the preview only. No compatibility calculation or binding quote is provided.

## Sources and limitations

Ontario place names contain information licensed under the [Open Government Licence – Canada](https://open.canada.ca/en/open-government-licence-canada) from Natural Resources Canada’s [Canadian Geographical Names Database, Ontario](https://ftp.maps.canada.ca/pub/nrcan_rncan/vector/geobase_cgn_toponyme/prov_csv_eng/cgn_on_csv_eng.zip). Names were filtered, deduplicated and supplemented with common local spellings. The lake search includes bays, reservoirs and rivers. Same-name lakes share an entry, so also select the nearest community. The lists cannot represent every unnamed waterbody or local alias.

The boat catalog is a curated set of 72 makes and 445 model choices. It includes examples across different years and trims. It is not a complete manufacturer registry.
