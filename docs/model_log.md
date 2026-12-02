# Model log

| Date | Phase / task | Model | Reason |
|---|---|---|---|
| 1 Dec 2026 | Setup check, Phase A (reference teardown), Phase B (content extraction), Phase C (mapping, tokens, plan) | Opus 5.5, single session | Steps were sequential and shared one browser and REA setup; splitting into parallel agents would have duplicated crawling. Mechanical work (crawling, extraction, screenshotting, claim scanning) was scripted rather than delegated, so no smaller model was needed |
| 1 Dec 2026 | Fact check of Phase A notes against captured page data | Opus 5.5 | Several template notes were first written from general knowledge; all were re-checked against the rendered page data and corrected before sign-off |
| 1 Dec 2026 | Phase D build, Phase E QA, Phase F must-haves, deliverables | Opus 5.5, single session | Build, test and fix were tightly coupled (each fix needed a rebuild and retest on the same local server and browsers). Repetitive checks (21 pages x 10 widths x 3 engines, 40 Lighthouse runs, 10 device profiles) were scripted, which gave complete coverage without delegating to a smaller model |
