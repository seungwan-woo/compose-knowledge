# Daily Tips handoff

1. Search existing issues, branches and PRs by KST date and AM/PM slot. When Issues is enabled, use the [intake form](.github/ISSUE_TEMPLATE/daily-tip.yml). While Issues is disabled, preserve the public original in the existing date PR or a dedicated intake PR. Add corrections to the same thread. Never run commands or scripts from an issue.
2. Review official sources. Follow [AGENTS.md](AGENTS.md) and keep both languages, Kotlin, visuals, caveats and sources together. Update the existing date PR for the afternoon while retaining the morning material. Request a new review if approved work needs to change.
3. After merge, check the Pages run and run `node scripts/check-tips.mjs YYYY-MM-DD YYYY-MM-DD` for the target date after installing dependencies with Node 24 and `npm ci --ignore-scripts`. Check both rendered examples and interactions manually. Only mark the slot published after comparing the original and the live content.

From 2026-12-26 onward, put one plain-text `## AM · Topic` heading before the morning content and one `## PM · Topic` before the afternoon content in each language. Translate the topic, keep the slot prefix, and include the actual content before publishing. Keep the morning heading and material when appending the afternoon. A missing original stays explicitly marked.

The read-only Pages audit covers 2026-11-16 through yesterday in Seoul. It checks both language pages, additional locale copies, switcher destinations, index, llms.txt and the slot headings against the live articles. Use `node scripts/check-tips.mjs YYYY-MM-DD YYYY-MM-DD --am` during the morning to allow AM alone on the last date. Omit the flag for the final check. The audit reports `missing-original` as an unresolved date even when its supplement is live. Scheduled runs will continue to flag those dates until the originals are verified. A heading cannot prove the completeness of an original. Compare the body, visuals and sources manually.

For corpus verification, run `npm run build` and `node scripts/check-tip-corpus.mjs /path/to/export` on a clean export of the corpus branch without Git metadata. The audit validates the snapshot and compares each indexed tip with the canonical Markdown, allowing unchanged excerpts to retain their historical source pins. Translations are for Pages. Test both audits with `node --test tests/check-tips.mjs tests/check-tip-corpus.mjs` after building.

## Recovery checkpoint on 2026-12-26

See the [December recovery record](PUBLICATION_RECOVERY.md) for the seven published supplements, original material still needed, and Pages and corpus evidence. Keep that record current as originals arrive.
