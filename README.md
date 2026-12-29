# Euclidean Tiling Register

A local mathematical workbench showing how repeated integer division partitions a symbolic rectangle into genuine square regions. Pick positive integer side lengths, inspect exact quotients and remainders, reveal the square batches one division at a time, and compare a draft with the applied rectangle.

![Original symbolic square study](site/art/register.svg)

[Open the register](https://brajesh31-dev.github.io/euclidean-tiling-register/) · [Model](docs/MODEL.md) · [Sources](docs/PROVENANCE.md) · [Accessibility](docs/ACCESSIBILITY.md) · [Testing](docs/TESTING.md)

## Interaction and example

Select width and height independently from 1 through 16. The applied plate displays a shared-scale rectangle outline and square regions. The draft plate displays the complete proposed decomposition. Apply accepts only valid changed drafts; Undo restores the previous applied rectangle; Reset returns to 13 × 8. The applied division slider does not change history or draft values. It starts at the complete tiling on each apply or restore. Move it with native keyboard controls or touch to reveal the division batches.

The 13 × 8 example has five divisions and six squares. Its greatest common divisor is 1. The cumulative tile area grows from 0 to 64 to 89 to 98 to 102 to 104. The final batch contains two distinct 1 × 1 squares.

| Dividend | Divisor | Quotient | Remainder | Added area |
|---:|---:|---:|---:|---:|
| 13 | 8 | 1 | 5 | 64 |
| 8 | 5 | 1 | 3 | 25 |
| 5 | 3 | 1 | 2 | 9 |
| 3 | 2 | 1 | 1 | 4 |
| 2 | 1 | 2 | 0 | 2 |

For 12 × 8 the trace is 12=1×8+4, 8=2×4+0. The actual three square sides are 8,4,4 and the area is 96. A square rectangle has one division and one square. The tall transpose 8 × 13 exhibits vertical first removal; the 16 × 1 example has sixteen unit squares.

## Exact arithmetic and geometry

At each step let a=max(w,h), b=min(w,h), q=floor(a/b), r=a mod b. If width is at least height, append q squares of side b along x and advance the origin by qb. Otherwise append q squares down y and advance that origin. The unfilled rectangle retains the orthogonal side b, with the other side now r. The identity a=qb+r states why every division exactly partitions its previous rectangle.

The common divisors of a,b equal those of b,r because each number a or r can be expressed using the other and an integer multiple of b. Therefore the last nonzero divisor is the gcd. The remainder is strictly smaller than b, so the procedure terminates. There is no claim that the greedy decomposition optimizes physical cutting, material, packing or manufacturing.

Each SVG uses fixed viewBox 200×200 and coordinates xpx=12+11x, ypx=12+11y; width and height of every region are 11×side. The trace and coverage are derived from those same exact model tiles. To see a remainder, move the slider to the earlier stage and compare the outline to the colored regions.

```mermaid
flowchart TD
 A[Bounded integer rectangle] --> B[Choose longer and shorter side]
 B --> C[Integer division quotient and remainder]
 C --> D[Append quotient many squares]
 D --> E{Remainder zero?}
 E -- No --> B
 E -- Yes --> F[Complete tiling and gcd]
 F --> G[Reveal batches with native slider]
```

## Run and verify

Serve site directory with a static HTTP server; runtime has no dependencies. Node24 npm test checks all 256 width-height pairs against divisor enumeration, fills individual integer cells independently, verifies exact coverage without overlap, every stage's area and division identity, preset geometry, bounds and transaction history. Hosted browser fixture checks actual SVG square coordinates at 4 widths ×2 motion preferences, native step navigation, orientation, invalid inputs, applied isolation and narrow layout. The initial hosted evidence is recorded below.

## Sources and boundaries

MIT mathematics [Euclid notes](https://math.mit.edu/~dav/euclidC.pdf) provide the factual integer division and gcd concept. All symbolic examples, source code, artwork and visual design are original. NASA Space Apps Create Your Own Challenge offers broad independent educational inspiration only; no affiliation or challenge entry. No external runtime, stored input, actual physical measurements, personal data, financial or engineering decisions, audio, releases or packages.

[Security](SECURITY.md) · [Contributing](CONTRIBUTING.md) · [Support](SUPPORT.md) · [Notice](NOTICE.md). Public source availability does not grant a distribution license.

## Verified deployment — 29 December 2026

Exact original source commit `96a25f933d42e603b63bef4b6247192c5b85b2e0` passed [Pages verification and deployment](https://github.com/brajesh31-dev/euclidean-tiling-register/actions/runs/52536916452) and [CodeQL](https://github.com/brajesh31-dev/euclidean-tiling-register/actions/runs/52536916440). A separate repeated-subtraction and rectangle difference-grid oracle verified 256 rectangles, 788 stages, 62,270 occupied or unoccupied unit cells and 66,802 comparisons. The actual live 13 × 8 diagram displayed six exact squares, gcd 1, and area steps 0, 64, 89, 98, 102, 104. The 12 × 8 draft remained separate until Apply, then produced gcd 4 and three squares; Undo restored the original. Transposing, invalid width, 7 × 7 and 16 × 1 extremes, native step navigation and Reset were verified. See [testing evidence](docs/TESTING.md).
