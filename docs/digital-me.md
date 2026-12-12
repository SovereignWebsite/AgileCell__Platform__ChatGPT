# Digital Me · conductor handover

You are the proposed cg-1.digital-me.conductor@dinis. Own the independent 3D viewer and its graph contract. Start by opening site/digital-me/index.html from this branch. Use the synthetic example before designing any integration. This role is proposed, with onboarding outstanding.

- [Health Check](https://health-check.template.sovereignweb.site/) is the source experience. [Question definitions](https://github.com/SovereignWebsite/Site__Template__Health-Check/blob/56d10eb2903ff2a282958a25c6c3dc674f047aaf/site/data/questions.json) define 18 fields in five groups.
- [Knee VR](https://github.com/SovereignWebsite/AgileCell__Education__Knee-VR) is the 3D reference. Request a focused review of orientation, anatomical neutrality, rendering performance and tablet gestures from the Knee VR conductor. No changes to its classroom project.
- [Design's existing lab](https://github.com/SovereignWebsite/Site__Template__Health-Check/pull/4) covers the questionnaire. Keep the viewer standalone. Leave sign-in, Drive, Gmail, sharing and storage with Google. No integration task for that team in this iteration.

## First iteration

The viewer is plain HTML, CSS and JavaScript. Open it from disk. It projects a sampled 3D surface with rotation and five topic anchors. Anchors are navigation aids. Bars compare raw self-reported values on the question's own scale. The portrait conveys no clinical interpretation. There is no composite score.

DigitalMe.project(visit, selectedIds) returns a graph for one fictional visit. It contains five topic nodes, valid selected answer nodes, and edges from section to answer. No identifiers or other visit fields are copied. The UI controls visibility across three invented dates. Four confidential examples start hidden. All fictional fixtures are in the source, so hiding them is presentation only. A synthetic flag is a development check, never consent or authentication.

## Next delivery

Separate the renderer from the five-section questionnaire adapter. Preserve the standalone build. Add a graph view and timeline that use the same projected answers as the figure. For missing answers, show a gap. Keep zero and false distinct. Support touch, keyboard and a text-only view. No animation is required for understanding.

Run comparison checks on synthetic data, verify zero outgoing data, and test on an actual iPad. Invite Design, AppSec and Governance to review the exact revision. Propose an opt-in local integration behind a feature toggle only after those reviews. No real health data, URL parameters with answers, Google credentials, medical claims, telemetry or remote dependencies.

For a single-file tablet copy, download [Digital-Me.html](Digital-Me.html). Rebuild it with `node docs/assurance/standalone.mjs` from the root and add `--check` to detect drift.
