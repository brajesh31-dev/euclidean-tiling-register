# Integer square decomposition model

State w,h each integer1..16. Validate before computing; null and missing fields invalid. Starting origin x=y=0, retain actual unfilled w,h. For every division choose a=max(w,h), b=min(w,h), q=floor(a/b), r=a%b. If w>=h, append q squares at (x+i*b,y), advance x by q*b and set w=r. Otherwise append at (x,y+i*b), advance y and set h=r. Record prior and resulting rectangles plus quotient/remainder. Each tile records side, origin, and division index.

The new remaining area b*r plus added q*b*b equals a*b. All regions are nonoverlapping by the sequential disjoint strip construction, and all fit original bounds. When r=0, no remaining area, gcd is final divisor b. The independent oracle enumerates each shared positive divisor and each occupied unit grid cell. For all 256 rectangles it checks no overlap, bounds, complete area, every division identity and every stage total.

The stage index n is integer0 through number of divisions; visible shows tiles whose step<n. Coverage sums exact side². Each diagram uses fixed viewBox 200×200 and affine coordinate mapping xpx=12+11x and ypx=12+11y to actual equal-sided SVG rectangles. Width and height are 11 times side; the outline depicts full w×h.

Draft and applied are independent immutable snapshots; history cap32. Invalid draft never applies. Applying, Undo and Reset show full applied tiling; the display-only stage is not part of history.
