# Verification

Run npm test under Node24. The test checks all256 integer rectangle pairs; an independent divisor enumeration returns gcd, and a Set of unit cells checks every actual square's containment, absence of overlap and full coverage. It checks every step equation/remainder, intermediate area, zero/full coverage, exact asymmetric geometry, equal and unit-sided rectangles, invalid model and transaction history cap.

Hosted browser tests the actual static HTTP project prefix with Playwright Chromium. Four widths × two motion states verify actual SVG geometry, initial gcd and area, table row, Home/ArrowRight/End, draft isolation, applying/undo/reset, tall orientation, invalid input, square and unit-strip extremes, strict viewport overflow and local table scroll at320, custom404 and no page errors. No mocked app runtime. The workflow gates Pages deployment on these checks. CodeQL scans JS/TS and Actions with full extractor opt-in. Hosted evidence is not yet independently verified.
