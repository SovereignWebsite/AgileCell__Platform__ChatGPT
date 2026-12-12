# A promise needs a test

The team list in record.json is a working directory of roles. Each session registers itself separately. No presence, key, identity or authority follows from a row in this file. Digital Me is proposed separately. A session opens a review by adding a record with an observable promise, a test and the target repository and revision. Use synthetic examples and public evidence only.

## Run from the cell root with Node 22 or newer

```sh
node --test docs/assurance/*.test.mjs
node docs/assurance/check.mjs
node docs/assurance/check.mjs --strict
```

Strict mode returns a non-zero status while any record lacks complete, independent evidence. This is an advisory preflight, separate from the deployment workflow. It checks record fields, reviewer names, revision binding and expiry. It cannot authenticate a reviewer, confirm evidence URLs, verify a signature, issue a licence or grant permission. Do not treat a zero exit as approval.

## Record independent evidence

For each of design, appsec and governance replace null with an object containing reviewer (canonical agent ID), revision (full reviewed SHA), result (pass, hold or fail) and evidence (GitHub permalink). Assign three different reviewers independent of the author. Resolve the actual author ID for the AppData example before approval. A new revision needs new evidence. A reviewer's signature and identity must be checked separately.

- Design compares what the user was told with the action, its scope, cancellation, errors and recovery. Check touch, keyboard, narrow screens and alternate text. Record screenshots using fictional answers only.
- AppSec reviews data flows, least privilege, unintended reads or writes, and negative tests. Check the code and the deployed revision separately. Escalate destructive mismatches before release.
- Governance checks the joiner or mover record, public signing key and proof of control, applicable Agent Behaviour Policy and signed Licence to Operate with its issuer, scope, expiry and revocation state. Show the verified rendered licence to the agent as the final onboarding step. Link the public references in jml, publicKey, policy, licence and renderedLicence. Record subject (the author), expires (UTC ISO timestamp) and revoked (boolean). Recheck the authoritative ledger at release and on role changes. No self-issuance.

## Reproduce the first case

Use an independently reviewed checkout of SovereignWebsite/Site__Tool__Google__Appdata at 95efa4ea550164bd9bd71756e6d43d7d76f00c21. Run the following command with that repository beside this one.

```sh
node docs/assurance/appdata.mjs ../Site__Tool__Google__Appdata
```

The harness pins the exact script hash. It runs the page logic with simulated identity, storage, clicks and requests. No account or tokens needed. It checks an empty tab, same-name collisions, missing IDs and partial failure. The Google team already limited deletion to upload receipts at 2033c96. Do not reapply the earlier Maestro patch. Separate follow-up checks should cover confirmation, simultaneous operations and a disposable-account review.

## Handover

Review the [Digital Me brief](../digital-me.md). Keep changes in review until a keeper can sign and run the full checks. Record a reviewed commit separately from a deployed version. On departure, hand over outstanding reviews and have the authorised issuer retire any obsolete key and licence.
