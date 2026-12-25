# Sunstream development instructions

## Start each task

- Read PROJECT_CONTEXT.md, applicable nested instructions and the relevant source. Check Git status and the current revision. Preserve unrelated work. Use targeted searches and avoid printing the full catalog.
- Confirm scope and distinguish source evidence, runtime observations and assumptions. For complex work, outline acceptance criteria, risks, tests and rollback before editing. Ask only for decisions that block safe progress.
- Obtain explicit approval for dependency installation, paid resources, external account or permission changes, production access, public pushes, deployments and destructive actions. Treat a push to Pages main as a release. Use fictional fixtures and isolated test accounts.

## Implementation

- Preserve the six-step experience, wordmark, BHSS heading, artwork, mobile layout, sample flow, price disclosures and Excel contract. Check PROJECT_CONTEXT.md for current rules. Keep the existing static entry point until a migration is approved.
- Prefer small, focused changes and reuse existing utilities. Keep calculations, validation, export and transport independent of DOM rendering. Prefer strict TypeScript for new server code. Document new dependencies and commit the lockfile when a package manager is introduced.
- Use stable option identifiers and a single source of pricing rules. Validate the complete payload on the server. Calculate authoritative money in integer cents and store the price version. Reject unknown or repeated options and stale prices. Require explicit approval for changes to tax, eligibility or fit rules.
- Treat input, external data and spreadsheet cells as untrusted. Use text-safe DOM APIs, bounded validation and literal spreadsheet writes. Preserve the 25-cell export and test formula-like inputs. Keep credentials, tokens and private records out of Git, URLs, client bundles, logs and test output.
- Enforce staff authorization on every record access. Use durable idempotency, server-side rate limits and redacted errors. Confirm saves only after a matching receipt. Handle ambiguous external writes through reconciliation before retrying.
- Verify current official API documentation, supported versions and scopes before implementation. Use Context7 for relevant library documentation when available. Never guess an operation or claim integration success from source inspection.

## Quality and delivery

- For bugs, reproduce the failure with a focused regression test, make the smallest fix, rerun the test and refactor with tests passing. For new behavior, derive tests from acceptance criteria first.
- Run the repository's documented checks. Until tooling exists, use git diff --check and available syntax checks. Once configured, run formatting checks, lint, type checks, unit and integration tests, browser tests and the production build. Report unavailable checks explicitly.
- Cover all 16 price combinations, unknown measurements, custom entries, model reset, save receipts, retries, duplicate writes, export alignment and print. Verify keyboard, focus, screen reader announcements, reduced motion, contrast, zoom and touch targets against WCAG 2.2 AA. Check mobile Safari, tablet and desktop. Keep visual changes intentional.
- Use a focused branch and small commits. Review the diff for secrets and unrelated edits. Update project context only when facts change. Report the result, evidence, unresolved risks and approval needed for the next step.
