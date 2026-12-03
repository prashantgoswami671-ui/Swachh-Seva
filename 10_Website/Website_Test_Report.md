# Website and prototype integration test report

**Test date:** 3 December 2026  
**Environment:** Local static HTTP server, Microsoft Edge headless, desktop viewport 1440 × 1000 and mobile viewport 390 × 844.

## Results

- Website root returned HTTP 200 and rendered the expected title.
- Four role tabs switched the heading, description and corresponding actual screenshot; each image loaded.
- Embedded prototype iframe loaded the supplied app and rendered its demo content.
- No uncaught browser page errors were observed during the smoke test.
- All local relative links checked by the test resolved.
- At 390 px viewport width, the document had no horizontal page overflow, the responsive navigation opened, and the hero heading remained visible.

## Scope limits

These are local smoke tests, not exhaustive cross-browser, accessibility, security, performance or production tests. Public GitHub Pages availability and link checks are recorded separately in `Link_Verification_Report.md`. Prototype testing evidence for functional workflows is preserved in `04_Digital_Prototype/source/TEST_GUIDE.md`; the test guide itself states that records are fictional and the checks do not certify a production service.
