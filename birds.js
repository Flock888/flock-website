// ===== The birds =====
// Grouped by series. Each bird: [name, file name, note, videos]
// videos: "m" = making-of, "t" = timelapse, "mt" = both, "" = none
// Photo lives at img/bird-<file>.jpg, videos at video/<file>-making.mp4 and video/<file>-timelapse.mp4
const SERIES = [
  { name: "Series 1", birds: [
    ["Red-billed Blue Magpie", "red-billed-blue-magpie", "", "t"],
    ["Amur Paradise Flycatcher", "amur-flycatcher", "", "t"],
    ["Grey Wagtail", "grey-wagtail", "", "t"],
    ["Daurian Redstart", "red-start", "", ""],
    ["Yellow-browed Warbler", "yellow-browed-warbler", "", ""],
    ["Swinhoe's White-eye", "swinhoe-white-eye", "", "t"],
    ["White-throated Kingfisher", "white-throated-kingfisher", "", "t"],
    ["Long-tailed Shrike", "shrike", "Rooftop at Sunset Peak, 869m", "m"]
  ]},
  { name: "Series 2", birds: [
    ["Hoopoe", "hoopoe", "", "m"],
    ["Fairy Pitta", "fairy-pita", "", "mt"],
    ["Black-capped Kingfisher", "black-capped-kingfisher", "", "mt"],
    ["Silver-eared Mesia", "silver-eared-mesia", "", "mt"],
    ["Fork-tailed Sunbird", "sunbird", "Painted over, 2026", "mt"],
    ["Tailorbird", "tailor-bird", "", "m"],
    ["Waterhen", "waterhen", "", "mt"],
    ["Common Myna", "myna-bird", "", "mt"]
  ]},
  { name: "Series 3", birds: [
    ["Red-whiskered Bulbul", "bulbul", "Our biggest mural yet, made possible by UTMB with support from Silvermine", "mt"],
    ["Yellow-rumped Flycatcher (male)", "yellow-rumped-flycatcher-male", "", "mt"],
    ["Yellow-rumped Flycatcher (female)", "yellow-rumped-flycatcher-female", "", "mt"],
    ["Oriental Magpie Robin", "oriental-magpie-robin", "", "mt"],
    ["Streak-breasted Scimitar Babbler", "babbler", "", "mt"]
  ]}
];

// ===== Chinese version (pages in /zh/ have lang="zh-HK") =====
const ZH = document.documentElement.lang.startsWith("zh");
const P = ZH ? "../" : "";   // zh pages sit one folder down
const NAME_ZH = {
  "red-billed-blue-magpie": "紅嘴藍鵲", "amur-flycatcher": "壽帶", "grey-wagtail": "灰鶺鴒",
  "red-start": "北紅尾鴝", "yellow-browed-warbler": "黃眉柳鶯", "swinhoe-white-eye": "暗綠繡眼鳥",
  "white-throated-kingfisher": "白胸翡翠", "shrike": "棕背伯勞",
  "hoopoe": "戴勝", "fairy-pita": "仙八色鶇", "black-capped-kingfisher": "藍翡翠",
  "silver-eared-mesia": "銀耳相思鳥", "sunbird": "叉尾太陽鳥", "tailor-bird": "長尾縫葉鶯",
  "waterhen": "白胸苦惡鳥", "myna-bird": "家八哥",
  "bulbul": "紅耳鵯", "yellow-rumped-flycatcher-male": "白眉姬鶲（雄）",
  "yellow-rumped-flycatcher-female": "白眉姬鶲（雌）", "oriental-magpie-robin": "鵲鴝",
  "babbler": "棕頸鉤嘴鶥"
};
const NOTE_ZH = {
  "shrike": "大東山山頂屋頂，海拔 869 米",
  "sunbird": "已被油漆覆蓋，2026",
  "bulbul": "迄今最大的一幅壁畫，由 UTMB 促成，並獲 Silvermine 支持"
};
const SERIES_ZH = ["第一系列", "第二系列", "第三系列"];
const UI = ZH
  ? { m: "製作過程", t: "延時攝影", map: "在地圖上尋找", view: "放大觀看", mural: "壁畫", count: n => `${n} 隻雀鳥` }
  : { m: "Making of", t: "Timelapse", map: "Find it on the map", view: "View", mural: "mural", count: n => `${n} birds` };

const ICON = {
  m: '<svg viewBox="0 0 24 24"><polygon points="8,5 19,12 8,19"/></svg>',
  t: '<svg viewBox="0 0 24 24"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2.5M9 2h6"/></svg>',
  pin: '<svg viewBox="0 0 24 24"><path d="M12 22s7-6.5 7-12a7 7 0 0 0-14 0c0 5.5 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/></svg>'
};
const LABEL = { m: UI.m, t: UI.t };
const KIND = { m: "making", t: "timelapse" };
// Birds that have been painted over: no map pin
const GONE = ["sunbird"];

const wrap = document.getElementById("grid");
wrap.classList.remove("grid");
SERIES.forEach((sr, si) => {
  const h = document.createElement("h2"); h.className = "serieshead";
  h.innerHTML = `${ZH ? SERIES_ZH[si] : sr.name} <span>${UI.count(sr.birds.length)}</span>`;
  wrap.appendChild(h);
  const grid = document.createElement("div"); grid.className = "grid";
  wrap.appendChild(grid);
  sr.birds.forEach(([enName, file, enNote, vids]) => {
  const name = ZH ? NAME_ZH[file] : enName;
  const note = ZH ? (NOTE_ZH[file] || "") : enNote;
  const el = document.createElement("article");
  el.className = "bird";
  const btns = [...(vids || "")].map(k =>
    `<button class="ico" data-k="${k}" title="${LABEL[k]}" aria-label="${LABEL[k]}: ${name}">${ICON[k]}</button>`).join("");
  const pin = GONE.includes(file) ? "" :
    `<a href="${LINKS.map}" target="_blank" rel="noopener" class="ico" title="${UI.map}">${ICON.pin}</a>`;
  el.innerHTML = `
    <button class="pic" aria-label="${UI.view} ${name}"><img loading="lazy" src="${P}img/bird-${file}.jpg" alt="${ZH ? name + UI.mural : name + ' ' + UI.mural}"></button>
    <div class="meta">
      <h3>${name}</h3>
      <div class="acts">${btns}${pin}</div>
    </div>`;
  const cap = name + (note ? " · " + note : "");
  el.querySelector(".pic").onclick = () => openLb({ img: `${P}img/bird-${file}.jpg` }, cap);
  el.querySelectorAll("[data-k]").forEach(b => b.onclick = () =>
    openLb({ video: `${P}video/${file}-${KIND[b.dataset.k]}.mp4` }, `${name} · ${LABEL[b.dataset.k]}`));
  grid.appendChild(el);
  });
});

const lb = document.getElementById("lb");
const lbImg = document.getElementById("lbimg");
const lbVid = document.getElementById("lbvid");
function openLb(m, cap) {
  lbImg.hidden = !m.img; lbVid.hidden = !m.video;
  if (m.img) lbImg.src = m.img;
  if (m.video) { lbVid.src = m.video; lbVid.play().catch(() => {}); }
  document.getElementById("lbcap").textContent = cap;
  lb.hidden = false;
}
function closeLb() { lb.hidden = true; lbVid.pause(); lbVid.removeAttribute("src"); lbVid.load(); }
lb.onclick = e => { if (e.target === lb || e.target.classList.contains("close")) closeLb(); };
document.addEventListener("keydown", e => { if (e.key === "Escape") closeLb(); });
