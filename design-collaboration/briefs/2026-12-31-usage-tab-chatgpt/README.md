# Usage tab — ChatGPT design proposal (31 Dec 2026)

**My view:** the four totals, weekly history, type breakdown and topic/marks comparison answer John's question. Keep them. Make **activities finished** the first number and the default chart; active time is valuable but is a separate view, not a second chart or a combined score. Show days used as a cumulative count, not a daily chart. Keep estimated paper time explicitly separate. Cut progress-only metrics from this tab (they stay on Progress), pie charts, trend judgements, targets and streaks.

## Pictures
- [Laptop](usage-laptop.png) — full viewport, 1470 × 840 logical pixels, exported at 2×. The layout was also rendered and visually checked at 1280 × 700; no page scrolling.
- [Phone](usage-phone.png) — 390 logical pixels wide, full scrollable page, exported at 2×; no horizontal scrolling. Abbreviated column headings mirror the four directly labelled types above.

The split layout lets laptop teachers read the weekly pattern and compare topic usage with marks at once. The chart has a zero-height gap for 1 Feb and an explicitly hatched partial week for 15 Mar; exact counts do not depend on colour. Topic rows use the existing topic order, with core skills distinct. Mark-pill colours visually approximate the supplied reference; use the existing production mark-band rules when implemented, not newly inferred thresholds. The mobile header's class shortcut/menu is a proposed compact adaptation.

**Other data states (proposed behaviour, not extra mock-ups):** one started week gets one normally sized bar; no activities shows zeros and “No activity yet” instead of an empty plot, last worked and marks display dashes. For long histories, keep all-time totals and navigate contiguous windows of ten weeks within the chart, starting on the most recent window, with dated labels and no page scroll. Active time switches the weekly plot to minutes. A week before logging was introduced shows a dash and “Time not recorded” (not a zero). Totals should distinguish unavailable historical time from recorded totals. No new interpretation or ranking.

**Data check:** 87 activities = 27 exam questions + 34 quizzes + 10 simulations + 16 revision activities. Weekly totals sum to 87; active minutes sum to 891 (= 14 h 51 min), and days used sum to 29. Paper estimate is ~2 h 5 min. Topic rows sum to 89, including two extra exam-topic attributions; test papers can cover more than one topic. Marks, dates and all rows follow Claude's supplied brief. The pictures are static design review artefacts only; no production changes.
