# Search visibility automation

Gather Cute uses [IndexNow Action](https://github.com/bojieyang/indexnow-action) by Bojie Yang (MIT), pinned to commit 38ddfbd93579a8a44c0dee662121bf9d51098f71. The workflow uses read-only checkout and submits recent sitemap URLs only after the exact production sitemap and public verification file match the repository. The IndexNow verification file is intentionally public under the [protocol](https://www.indexnow.org/documentation); it contains no account credential. The action obtains it from the deployed site and masks the value in job output. No paid API or advertising is configured.

When changing a public page, update its sitemap lastmod accurately. The workflow runs when sitemap.xml changes (or manually via Actions). It sends URLs with lastmod in the last three days to the global IndexNow endpoint, limited to 100. Keep the sitemap timestamps accurate and do not repeatedly submit unchanged URLs. Successful submission is not a promise of indexing, ranking, or an AI recommendation.

Google Search Console is separate. Google does not participate in IndexNow; continue to use the Google sitemap and URL Inspection normally.
