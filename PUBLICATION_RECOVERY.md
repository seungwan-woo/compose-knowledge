# Publication recovery / 누락 발행 복구

Audit: 2026-12-26. The canonical dated KO and EN documents for December 19–25 were absent when checked. Briefing topic clues were recovered, but exact original articles and visual/interaction payloads were not available. Do not claim that these have been published or restored. This is an operational work queue, not a daily tip.

| Date | Recovered topic clues (not complete originals) | Recovery |
|---|---|---|
| 2026-12-19 | WindowInsets / AlignmentLine | Original needed |
| 2026-12-20 | Animation testing | Original needed |
| 2026-12-21 | Modifier.Node | Original needed |
| 2026-12-22 | State restoration / semantics | Original needed |
| 2026-12-23 | AAR metadata / focus regression | Original needed |
| 2026-12-24 | Typography / border | Original needed |
| 2026-12-25 | SnapshotMutationPolicy | Original needed |
| 2026-12-26 | Lazy list stable key, rememberSaveable, contentType | Recovered, built, deployed and browser-checked |

December 26: [PR #19](https://github.com/seungwan-woo/compose-knowledge/pull/19), main `899cbd8ab88105288cfb3ff37f3121a565415d0c`, [deployment](https://github.com/seungwan-woo/compose-knowledge/actions/runs/51864103984), [KO](https://seungwan-woo.github.io/compose-knowledge/tips/2026-12-26/), [EN](https://seungwan-woo.github.io/compose-knowledge/tips/en/2026-12-26/). Node 24 model tests and Pages build succeeded; actual prepend operation checked for positional and ID identity. Android build/device/performance checks not performed. An independently authored, labeled conceptual web reconstruction represents the interaction; it is not the original chat runtime.

## Recovery acceptance criteria

- [ ] Retrieve each complete briefing and recover its code, diagrams, charts, images, and interaction specifications, deduplicating against existing tips.
- [ ] Restore both canonical dated Markdown files together, following AGENTS.md and existing metadata. If only an independently verified topic supplement can be written, label it explicitly as such and preserve the original-missing status.
- [ ] Implement portable accessible static visual fallbacks and tested progressive-enhancement interactions; list any unsupported or unavailable original visual explicitly.
- [ ] Run the repository's Node 24 checks and new model tests; merge via PR, verify public KO and EN page URLs, AI index, and interaction controls.
- [ ] Record each date's evidence, PR, exact deployed main commit, public URLs, visual verification/status, and outstanding gaps.
- [ ] Close the work queue only after all outstanding items have a confirmed disposition.

GitHub Issues was disabled (HTTP 410) on 2026-12-26; this draft PR serves as durable tracking without changing repository settings. 
