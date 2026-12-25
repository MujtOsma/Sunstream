# Sunstream / BHSS boat-lift estimator

## Purpose

Independent proposal for Jacob to demonstrate to Jack. A customer completes a short questionnaire and gets a preliminary estimate. Staff should eventually retrieve it by reference and plan follow-up by location and preferred month. Use fictional data. Dealership approval, production pricing and integration permissions are pending.

## Baseline

[Sunstream](https://github.com/MujtOsma/Sunstream) at `ee34e6b` on main. The handoff identifies [GitHub Pages](https://mujtosma.github.io/Sunstream/) as the public demo. Check the current local revision before work. The static site runs from the repository root with no build.

- `index.html` holds the six-step form, illustration and sales preview. `style.css` handles responsive, print and motion rules. `sunstream.svg` is the supplied wordmark.
- `script.js` handles step validation, search, prices, references, request preview and printing. `catalog.js` contains curated boats and Ontario names. See README for attribution.
- Contact and location → watercraft → water conditions → installation → accessories → estimate. Preserve searchable pickers, Other entries, optional measurements, April–September and the fictional 2024 Sea-Doo Spark sample.
- Every boat receives an illustrative CAD total before tax. Base $9,400, guide-ons $450, bow stop $350, canopy $2,800, delivery and installation $1,200. All extras total $14,200 including the lift. Spark displays SunLift SL2 and other boats display Boat lift. The result gives no fit determination, binding quote or booking.
- Keep the Jobber request preview and print/PDF. Preserve the demo reference for identical entries until reset.

With delivery and installation selected, demo pricing adds $650 for water-only access, adds $250 for July or August and subtracts $200 for April or September. The June sample has no adjustment. These fictional rules require dealer approval before commercial use.

## Integration status

The app runs locally. Browser-only records disappear on reload. The previous spreadsheet is outside this workflow. A prior signed-out check showed readable access. Its owner still needs to verify restrictions.

The intended destination is an automatic Jobber request after the customer completes the estimate. Select the design and verify the authorized test account schema before enabling writes. Confirm staff workflow, matching rules, field mapping and permitted actions before selecting operations. Keep integration credentials and customer records out of Git and the browser.

## Decisions pending

Jack, Jacob and Bob need to confirm pricing, taxes, compatibility, service area and installation rules. Establish the data owner, privacy notice, retention, access and deletion policy. Confirm branding rights, hosting budget and who can approve releases. See AGENTS.md for development procedures.
