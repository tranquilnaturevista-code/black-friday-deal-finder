// The "is it really a deal" signal. The verdict is computed from the
// discount alone, so it can never flatter a weak cut, and each deal carries
// its own evidence sentence in deals.js naming what backs the call.

export function discountPct(d) {
  return Math.round((1 - d.price / d.was) * 100);
}

export function savedUsd(d) {
  return Math.round((d.was - d.price) * 100) / 100;
}

// Verdict bands, by discount. A "new low" needs the deepest band; anything
// under 15% is called out as routine, not hidden.
export function verdict(d) {
  const pct = discountPct(d);
  if (pct >= 55) return { label: "New low", level: "low", note: `${pct}% off list — the deepest cut tier` };
  if (pct >= 40) return { label: "Strong price", level: "strong", note: `${pct}% off list — well below the usual price` };
  if (pct >= 25) return { label: "Good deal", level: "good", note: `${pct}% off list — a solid Black Friday cut` };
  if (pct >= 15) return { label: "Routine sale", level: "routine", note: `Only ${pct}% off — the kind of cut that recurs` };
  return { label: "Weak deal", level: "weak", note: `Only ${pct}% off — check the price history first` };
}
