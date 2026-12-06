// 선반에 올라가는 게임 목록. 새 게임은 여기 한 줄만 더하면 모든 시안에 올라간다.
window.CODESAUR = {
  links: {
    blog: "https://chanbin.dev",
    instagram: "https://www.instagram.com/codesaurgames/",
  },
  games: [
    {
      no: 1,
      slug: "woodcurl",
      title: "Woodcurl",
      line: "Hold to push the wood plane. Keep one shaving curling.",
      year: 2026,
      platforms: "Phone & computer",
      url: "https://insane-p.github.io/woodcurl-play/",
      color: "#e08a4b",
      clip: "pine",
      clips: ["pine", "ebony", "hinoki"],
      wood: "pine",
      // 하는 법: 그림은 실제 게임 화면(영어)을 찍은 것. site/shared/howto/<slug>/<번호>.webp
      howto: {
        lead: "Try to make one long, unbroken wood shaving.",
        steps: [
          { title: "Press and hold", body: "Press and hold anywhere on the screen, or hold Space, to move the plane. Let go to stop.", alt: "A wood plane resting on a pine board.", press: true },
          { title: "Keep the dot in the band", body: "The ring shows how thick the cut is. The uneven board makes the dot drift, so keep it inside the center band.", alt: "The thickness ring with its dot inside the center band." },
          { title: "Move up or down", body: "While holding, move your finger or mouse up for a thinner cut, or down for a deeper cut. Use the Up and Down arrows on a keyboard.", alt: "A growing curl of wood shaving beside a hint to move up or down." },
          { title: "Keep the shaving intact", body: "Cut too deep and the shaving snaps. Cut too thin and it tears. Knots narrow the safe range, so go thinner before a knot. Get past a resin streak with the shaving intact and it turns amber.", alt: "A hint saying the cut is too deep." },
          { title: "Unlock more woods", body: "Your score is the length of one unbroken shaving, in meters. Start with Pine. Unlock Hinoki at 5 m, Walnut at 12 m, and Ebony at 25 m in a single cut.", alt: "The wood picker showing Pine, Hinoki, Walnut, and Ebony." },
        ],
        controls: [["Touch", "Hold and slide up or down."], ["Keyboard", "Hold Space and use ↑ or ↓."]],
      },
    },
  ],
  // 다음 자리: 아직 비어 있는 칸
  next: { no: 2, title: "NO.02", line: "This slot is empty." },
};

// ?stack=8 처럼 붙이면 게임이 여러 개 쌓였을 때를 미리 본다(배치 시험용, 실제 게임 아님)
(function () {
  const n = parseInt(new URLSearchParams(location.search).get("stack") || "", 10);
  if (!Number.isFinite(n) || n < 2) return;
  const c = window.CODESAUR;
  const colors = ["#e08a4b", "#9aa3a6", "#c9a45c", "#8c6a5a", "#7f8f78", "#b4785e", "#5f6b73", "#d0b48c"];
  const clips = ["pine", "ebony", "hinoki"];
  const woods = ["pine", "walnut", "oak", "cherry", "maple", "ash", "ebony", "hinoki"];
  const base = c.games[0];
  c.games = Array.from({ length: n }, (_, i) =>
    i === 0 ? base : {
      ...base,
      no: i + 1,
      title: "Layout test " + String(i + 1).padStart(2, "0"),
      line: "Placeholder card to check how the shelf grows.",
      color: colors[i % colors.length],
      clip: clips[i % clips.length],
      wood: woods[i % woods.length],
      test: true,
    });
  c.next = { ...c.next, no: n + 1, title: "NO." + String(n + 1).padStart(2, "0") };
  document.documentElement.dataset.stack = n;
})();

// 토막을 깎은 나무 색(밝은 결, 어두운 결)
window.WOODS = {
  pine: ["#e3c08c", "#b07b48"], walnut: ["#7a5236", "#3e271a"], oak: ["#cfa877", "#8f6a42"],
  cherry: ["#b9724c", "#7a3f26"], maple: ["#ecd6b0", "#c8a578"], ash: ["#dcc7a2", "#9c8463"],
  ebony: ["#3a2e29", "#151010"], hinoki: ["#f0dcb6", "#cfae80"],
};

window.pad2 = (n) => String(n).padStart(2, "0");
