# Daily Tips handoff

1. Search existing issues, branches and PRs by KST date and AM/PM slot. When Issues is enabled, use the [intake form](.github/ISSUE_TEMPLATE/daily-tip.yml). While Issues is disabled, preserve the public original in the existing date PR or a dedicated intake PR. Add corrections to the same thread. Never run commands or scripts from an issue.
2. Review official sources. Follow [AGENTS.md](AGENTS.md) and keep both languages, Kotlin, visuals, caveats and sources together. Update the existing date PR for the afternoon while retaining the morning material. Request a new review if approved work needs to change.
3. After merge, check the Pages run and run `node scripts/check-tips.mjs YYYY-MM-DD YYYY-MM-DD` for the target date after installing dependencies with Node 24 and `npm ci --ignore-scripts`. Check both rendered examples and interactions manually. Only mark the slot published after comparing the original and the live content.

From 2026-12-26 onward, put one plain-text `## AM · Topic` heading before the morning content and one `## PM · Topic` before the afternoon content in each language. Translate the topic, keep the slot prefix, and include the actual content before publishing. Keep the morning heading and material when appending the afternoon. A missing original stays explicitly marked.

The read-only Pages audit covers 2026-11-16 through yesterday in Seoul. It checks both language pages, additional locale copies, switcher destinations, index, llms.txt and the slot headings against the live articles. Use `node scripts/check-tips.mjs YYYY-MM-DD YYYY-MM-DD --am` during the morning to allow AM alone on the last date. Omit the flag for the final check. The audit lists approved dates and slots as warnings. Unapproved gaps, stale pages and broken translations fail the check.

## Approving gaps

Use only the dated canonical Markdown as the approval record. Automated writers must leave gaps unapproved unless a maintainer explicitly authorizes the date and slots. Review approval changes in a PR. Keep translations free of coverage metadata.

- Leave ordinary articles unchanged. For an approved afternoon gap, add `coverage: {am: published, pm: approved-missing}`. Keep the AM heading in both languages. Reverse the slots for an approved morning gap.
- For a published supplement with neither original, approve both slots and keep the bilingual article with `tip: true` and ordinary topic headings.
- For a day with no article, use only the following front matter in the dated file. Pages and the corpus skip it.

```yaml
---
doc_date: "2026-12-28"
tip: false
published: false
coverage: {am: approved-missing, pm: approved-missing}
---
```

Replace legacy `original_status` in the same change. When recovering content, restore the publication metadata and both languages, update the recovered slot and remove coverage once both originals are present. Verify the actual code and visuals against the originals.

For corpus verification, run `npm run build` and `node scripts/check-tip-corpus.mjs /path/to/export` on a clean export of the corpus branch without Git metadata. The audit validates the snapshot and compares each indexed tip with the canonical Markdown, allowing unchanged excerpts to retain their historical source pins. Translations are for Pages. Test both audits with `node --test tests/check-tips.mjs tests/check-tip-corpus.mjs` after building.

## Recovery checkpoint on 2026-12-26

See the [December recovery record](PUBLICATION_RECOVERY.md) for the seven published supplements, original material still needed, and Pages and corpus evidence. Keep that record current as originals arrive.

## Stable Compose baseline

Use the official [stable BOM](https://developer.android.com/develop/ui/compose/bom) for product examples. Check its [module mapping](https://developer.android.com/develop/ui/compose/bom/bom-mapping) against [AndroidX releases](https://developer.android.com/jetpack/androidx/versions) on the publication date. Record the date and module versions, including Material 3 separately when used. Distinguish API introduction, stabilization and the example target. Label previews and opt-ins separately and give a stable alternative when available. Preserve historical release observations and original intake. Correct both translations together and state which checks actually ran.
