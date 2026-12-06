// 손으로 그린 듯한 작은 표시들(직접 그린 SVG). 화살표, 땅 울림 별, 테두리.
window.MARKS = {
  // 망치가 땅을 친 자리의 별: 여덟 갈래, 갈래 길이를 조금씩 다르게
  star(size = 22, color = "currentColor") {
    const r = [1, 0.62, 0.9, 0.55, 1, 0.66, 0.86, 0.58];
    let d = "";
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 - Math.PI / 2;
      const x = 12 + Math.cos(a) * 11 * r[i], y = 12 + Math.sin(a) * 11 * r[i];
      const x0 = 12 + Math.cos(a) * 3.4, y0 = 12 + Math.sin(a) * 3.4;
      d += `M${x0.toFixed(2)} ${y0.toFixed(2)}L${x.toFixed(2)} ${y.toFixed(2)}`;
    }
    return `<svg class="mark-star" width="${size}" height="${size}" viewBox="0 0 24 24" aria-hidden="true"><path d="${d}" stroke="${color}" stroke-width="2.4" stroke-linecap="round" fill="none"/></svg>`;
  },
  // 살짝 흔들린 오른쪽 화살표
  arrow(w = 34, color = "currentColor") {
    return `<svg class="mark-arrow" width="${w}" height="14" viewBox="0 0 34 14" aria-hidden="true"><path d="M1.5 7.6c6-.5 13.4-.2 19.2-.6 3.4-.2 6.3-.1 10.6-.3M24.6 1.8c2.3 1.9 4.6 3.6 6.9 5.1-2.4 1.5-4.7 3.2-6.6 5.2" stroke="${color}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>`;
  },
  // 아래 화살표
  down(color = "currentColor") {
    return `<svg width="14" height="30" viewBox="0 0 14 30" aria-hidden="true"><path d="M7.4 1.5c-.3 6.8.2 14.4-.2 25.6M1.6 21.2c2 2.1 3.6 4.3 5.4 6.8 1.6-2.4 3.4-4.6 5.4-6.6" stroke="${color}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>`;
  },
  // 재생 삼각형(살짝 둥근 손그림)
  play(size = 12, color = "currentColor") {
    return `<svg width="${size}" height="${size}" viewBox="0 0 12 12" aria-hidden="true"><path d="M2.6 1.6c2.6 1.3 5 2.7 7.6 4.3-2.5 1.6-5 3.1-7.5 4.5-.3-3-.3-5.9-.1-8.8z" fill="${color}"/></svg>`;
  },
  // 손으로 그린 사각 테두리(빈 자리용), 너비 높이에 맞춰 조금씩 흔들림
  roughRect(w, h, seed = 3, color = "currentColor") {
    let s = seed;
    const rnd = () => ((s = (s * 9301 + 49297) % 233280) / 233280 - 0.5) * 3.2;
    const p = (x, y) => `${(x + rnd()).toFixed(1)} ${(y + rnd()).toFixed(1)}`;
    const i = 4;
    const d = `M${p(i, i)}L${p(w / 2, i)}L${p(w - i, i)}L${p(w - i, h / 2)}L${p(w - i, h - i)}L${p(w / 2, h - i)}L${p(i, h - i)}L${p(i, h / 2)}Z`;
    return `<svg class="rough" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" aria-hidden="true"><path d="${d}" stroke="${color}" stroke-width="2" stroke-dasharray="7 6" stroke-linejoin="round" fill="none" vector-effect="non-scaling-stroke"/></svg>`;
  },
};
