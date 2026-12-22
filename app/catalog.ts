export const products = [
  [
    "Apple AirPods Max",
    449,
    94,
    "Audio",
    "20 hours on a charge",
    "18 hours with noise cancellation in the sample test.",
    "Rich sound and a snug seal for focused listening. The metal cups feel heavy on long calls.",
  ],
  [
    "Nike Pegasus 41",
    109,
    91,
    "Running",
    "One shoe for every run",
    "Responsive on pavement, with limited traction on wet trails.",
    "A versatile daily trainer for road runs and walks. Try a wide fit if your toes feel crowded.",
  ],
  [
    "Apple Watch Series 10",
    329,
    89,
    "Watches",
    "All-day battery",
    "16 hours with GPS and the always-on display enabled.",
    "Useful for iPhone users tracking daily activity. Plan on charging most nights.",
  ],
  [
    "Sony WH-1000XM5",
    279,
    96,
    "Audio",
    "30 hours with noise cancellation",
    "29 hours at moderate volume in a simulated commute.",
    "Lightweight earcups and strong noise reduction make this a good fit for travel or a noisy office.",
  ],
  [
    "Bose QuietComfort",
    249,
    92,
    "Audio",
    "Silence in any environment",
    "Steady engine noise fades, but nearby speech remains audible.",
    "Soft cushions and a folding frame work well for long flights.",
  ],
  [
    "Apple AirPods Pro 2",
    179,
    90,
    "Audio",
    "Up to 6 hours of listening",
    "5.5 hours before returning the buds to their case.",
    "Compact noise cancellation for commuting and workouts, especially with an iPhone.",
  ],
  [
    "ASICS GEL-Nimbus 26",
    139,
    95,
    "Running",
    "Cloud-like comfort",
    "Excellent cushioning on long walks, with extra weight during speed sessions.",
    "Choose these for soft landings and long days on your feet.",
  ],
  [
    "Apple Watch SE",
    199,
    88,
    "Watches",
    "Track every workout",
    "Tracks common activities well but needs an iPhone for setup.",
    "An affordable option for step counts, heart rate and basic fitness goals.",
  ],
  [
    "Sony Alpha 7 IV",
    2199,
    93,
    "Cameras",
    "Uncropped 4K video",
    "4K at 60 fps uses a tighter crop than 30 fps.",
    "Strong low-light detail for photography and video. Budget separately for lenses.",
  ],
].map(([name, price, score, category, claim, reality, verdict], id) => ({
  id,
  name: String(name),
  price: Number(price),
  score: Number(score),
  category: String(category),
  claim: String(claim),
  reality: String(reality),
  verdict: String(verdict),
}));
export const examples = [
  "Noise cancelling headphones",
  "Running shoes under $150",
  "Apple Watch",
];
export function matches(query: string) {
  const q = query.toLowerCase();
  let ids = /asics|nimbus|feet|foot|standing|cushion/.test(q)
    ? [6, 1]
    : /watch se/.test(q)
      ? [7, 2]
      : /watch|step|sleep|fitness|heart|activity/.test(q)
        ? [2, 7]
        : /shoe|sneaker|nike|pegasus|run|walk|jog/.test(q)
          ? [1, 6]
          : /camera|alpha|photo|video|vlog/.test(q)
            ? [8]
            : /bose|quietcomfort|flight/.test(q)
              ? [4, 3, 0, 5]
              : /earbud|airpods pro|buds|gym/.test(q)
                ? [5, 3, 4, 0]
                : /airpods|max headphones/.test(q)
                  ? [0, 3, 4, 5]
                  : /audio|noise|noisy|headphone|music|commute|sony|focus|listen|sound|office|study|travel|xm5/.test(
                        q,
                      )
                    ? [3, 4, 0, 5]
                    : [];
  const budget = q.match(
    /(?:under|below|budget|less than|up to)\s*\$?([0-9]+)/,
  );
  return {
    ids: ids.filter((i) => !budget || products[i].price <= Number(budget[1])),
    known: ids.length > 0,
  };
}
