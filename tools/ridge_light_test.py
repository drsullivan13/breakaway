"""Check relief continuity in the overlapping IGN strips after baking."""

import numpy as np
from ridge_light import NORTH, elevation, shading

previous = None
for i, north in enumerate(NORTH):
    h = elevation(i)
    gain = shading(h)
    assert np.isfinite(gain).all() and abs(gain.mean() - 1) < 0.025
    assert 0.06 < gain.std() < 0.26
    # Flag abrupt bands spanning the width of a strip.
    row = np.mean(abs(np.diff(gain, axis=0)), axis=1)
    peak = row.max() / np.median(row)
    assert peak < 8
    print(i, "peak to median row change", round(peak, 2))
    if previous is not None:
        offset = (north - NORTH[i - 1]) // 5
        start = max(0, -offset) + 80
        stop = min(len(h), len(h) - offset) - 80
        # Exclude edges where horizon samples need adjacent terrain.
        a = previous[start + offset : stop + offset, 880:-80]
        b = gain[start:stop, 80:720]
        corr = np.corrcoef(a.ravel(), b.ravel())[0, 1]
        print("overlap correlation", round(corr, 4))
        assert corr > 0.93
    previous = gain
