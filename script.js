// ===== แก้ข้อมูลทั้งหมดได้ที่นี่ =====
const CONFIG = {
  pin: "0505", // ตัวเลข 4 หรือ 6 หลัก
  hint: "ใบ้ให้: วันครบรอบ จำไม่ได้อ่ะดิ",
  title: "ช่อดอกไม้",
  subtitle: "แตะทีละดอกนะ",
  memories: [ // ต้องมี 6 รายการ
    { image: "assets/images/1.jpg", date: "Countdown ปีที่แล้ว", title: "พาวาสนาดูพลุกรุงเทพ", text: "วุ่นวายสุดๆเลยวันนั้น แต่ก็มีความสุขมากๆเลย" },
    { image: "assets/images/2.jpg", date: "Valentian ปีแรกด้วยกัน", title: "ดอกไม้สวยๆกับคนสวย", text: "ตอนแรกไม่รู้คุณจะชอบหรือป่าว เพราะมันไม่เหมือนที่คิดไว้ในหัว" },
    { image: "assets/images/3.jpg", date: "Photoboot ครั้งแรกด้วยกัน", title: "มีความสุขมากๆเลย", text: "อยากถ่ายด้วยกันอีกเยอะๆเลย" },
    { image: "assets/images/4.jpg", date: "เล่นเกมด้วยกัน", title: "แมวโดดๆ", text: "พี่องุ่นชอบมากๆเลยนะที่ได้เล่นเกมกับวาสนา" },
    { image: "assets/images/5.jpg", date: "วาสนาทำข้าวให้กิน", title: "ขอบคุณค่ะ", text: "ขอบคุณที่ค่อยทำอะไรให้กิน พี่องุ่นจะอ้วนๆ" },
    { image: "assets/images/6.jpg", date: "ดอกไม้", title: "ดอกแรกที่เคยได้", text: "มะเคยได้ดอกไม้เลยในชีวิตนี้ ขอบคุณนะคะ" },
  ],
  finale: {
    title: "Happy new year ค่ะ",
    text: "เย้ๆ ได้อยู่ปีใหม่กับวาสนาอีกปีแล้ว\nพี่องุ่นดีใจสุดๆเลยนะวาสนาดีใจมั้ย\nขอให้ปีหน้าวาสนาและพี่องุ่นมีความสุขเยอะๆเลยนะ \nได้อยู่ด้วยกันเยอะๆ รักกันๆไม่ตีกัน",
    from: "จาก พี่องุ่น",
  },
};
// =====================================

const $ = id => document.getElementById(id);
const rand = (a, b) => a + Math.random() * (b - a);
const pick = a => a[Math.floor(Math.random() * a.length)];
const music = $("music"), seen = new Set();
let entry = "", unlocked = false;

$("hint").textContent = CONFIG.hint;
$("title").textContent = CONFIG.title;
$("subtitle").textContent = CONFIG.subtitle;
$("fTitle").textContent = CONFIG.finale.title;
$("fText").textContent = CONFIG.finale.text;
$("fFrom").textContent = CONFIG.finale.from;

for (let i = 0; i < 30; i++) {
  const s = document.createElement("span");
  s.style.cssText = `left:${rand(0,100)}%;top:${rand(5,100)}%;animation-delay:-${rand(0,7)}s;scale:${rand(.4,1)}`;
  $("sparks").append(s);
}

// ---------- ประตูรหัสผ่าน ----------
function drawDots() {
  $("dots").innerHTML = [...CONFIG.pin].map((_, i) => `<i class="${i < entry.length ? "on" : ""}"></i>`).join("");
}
function press(k) {
  if (unlocked || entry.length >= CONFIG.pin.length && k !== "⌫") return;
  entry = k === "⌫" ? entry.slice(0, -1) : entry + k;
  drawDots();
  if (entry.length < CONFIG.pin.length) return;
  if (entry === CONFIG.pin) {
    unlocked = true;
    music.play().catch(updateMute); // ต้องเรียกตอนผู้ใช้กด เบราว์เซอร์จึงยอมให้เล่น
    $("main").hidden = false;
    $("gate").classList.add("open");
  } else {
    $("dots").classList.add("bad");
    setTimeout(() => { entry = ""; drawDots(); $("dots").classList.remove("bad"); }, 500);
  }
}
["1","2","3","4","5","6","7","8","9","","0","⌫"].forEach(k => {
  const b = document.createElement("button");
  b.textContent = k;
  if (!k) b.style.visibility = "hidden";
  b.onclick = () => press(k);
  $("pad").append(b);
});
drawDots();
addEventListener("keydown", e => {
  if (/^\d$/.test(e.key)) press(e.key);
  if (e.key === "Backspace") press("⌫");
  if (e.key === "Escape") closeAll();
});

// ---------- เสียงเพลง ----------
function updateMute() {
  $("mute").textContent = music.muted || unlocked && music.paused ? "🔇" : "🔊";
}
$("mute").onclick = () => {
  if (unlocked && music.paused) { music.muted = false; music.play().then(updateMute, updateMute); }
  else music.muted = !music.muted;
  updateMute();
};
music.onplay = updateMute;

// ---------- ช่อดอกไม้ ----------
const spots = [[180,70],[99,125],[261,120],[180,177],[82,228],[278,228]];
const tones = [["#b79cff","#cdb4ff","#dccbff"], ["#9ecbff","#bde0fe","#d4eaff"], ["#e4d9ff","#fff","#d9ecff"]];

function flower(x, y, r, color, petals = 4) {
  let p = "";
  for (let i = 0; i < petals; i++)
    p += `<ellipse cy="${-r*.55}" rx="${r*.48}" ry="${r*.6}" transform="rotate(${i*360/petals})"/>`;
  return `<g transform="translate(${x} ${y}) rotate(${rand(0,90)})" fill="${color}" stroke="#8066c4" stroke-width=".5">${p}<circle r="${r*.2}" fill="#fff3b0"/></g>`;
}
function hydrangea([x, y], i) {
  let f = `<circle r="44" fill="${tones[i%3][0]}" opacity=".7"/>`;
  for (let n = 0; n < 34; n++) { // กระจายดอกย่อยเป็นวงก้นหอย
    const d = 40 * Math.sqrt(n / 34), a = n * 2.4;
    f += flower(d * Math.cos(a), d * Math.sin(a), rand(10, 13), pick(tones[i%3]));
  }
  return `<g transform="translate(${x} ${y})"><g class="float" style="animation-delay:-${i*.6}s">
    <g class="bloom" data-i="${i}" tabindex="0" role="button" aria-label="ความทรงจำที่ ${i+1}">
    <circle r="50" fill="transparent"/>${f}
    <circle r="14" fill="#fff"/><text y="5" text-anchor="middle" font-size="15" fill="#8066c4">${i+1}</text></g></g></g>`;
}
const stems = spots.map(([x,y]) => `<path d="M${x} ${y} Q180 270 ${180+(180-x)*.25} 440" fill="none" stroke="#8fbf9f" stroke-width="5"/>`).join("");
const leaves = [[55,170,-55],[305,170,55],[125,65,-30],[240,62,35],[45,275,-70],[315,275,70]]
  .map(([x,y,a]) => `<ellipse cx="${x}" cy="${y}" rx="17" ry="38" fill="#a9d3b5" transform="rotate(${a} ${x} ${y})"/>`).join("");
const fillers = [[130,70],[232,66],[45,160],[318,165],[140,125],[222,130],[125,222],[237,225],[40,245],[322,248],[180,250],[132,270],[230,270],[180,12]]
  .map(([x,y], i) => flower(x, y, rand(9,14), pick(["#fff","#ffd9ec","#bde0fe","#cdb4ff"]), i % 2 ? 6 : 5)).join("");

$("bouquet").innerHTML = `<g class="sway">${leaves}${stems}
  <path d="M42 235 L180 285 L318 235 L215 420 H145 Z" fill="#d9c8ff"/>
  ${fillers}
  <path d="M55 268 Q180 340 305 268 L210 445 Q180 458 150 445 Z" fill="#eef6ff" stroke="#cdb4ff" stroke-width="3"/>
  <g fill="#b79cff"><path d="M180 385 C120 350 125 420 180 392 C235 420 240 350 180 385"/>
  <path d="M176 390 L148 455 L168 447 L182 392 L196 447 L214 453 L186 390Z"/><circle cx="180" cy="389" r="10"/></g>
  ${spots.map(hydrangea).join("")}</g>`;

function updateCounter() {
  $("counter").textContent = `เก็บความทรงจำแล้ว ${seen.size}/${spots.length}`;
}
updateCounter();

// ---------- การ์ดความทรงจำ ----------
const placeholder = "data:image/svg+xml," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="400" height="500"><rect width="100%" height="100%" fill="#e4d9ff"/><text x="200" y="270" font-size="80" text-anchor="middle">📷</text></svg>');

function openMemory(g) {
  const i = +g.dataset.i, m = CONFIG.memories[i];
  $("mImg").onerror = e => { e.target.onerror = null; e.target.src = placeholder; };
  $("mImg").src = m.image;
  $("mImg").alt = m.title;
  $("mDate").textContent = m.date;
  $("mTitle").textContent = m.title;
  $("mText").textContent = m.text;
  $("modal").hidden = false;
  seen.add(i);
  g.classList.add("seen");
  g.querySelector("text").textContent = "♥";
  updateCounter();
}
document.querySelectorAll(".bloom").forEach(g => {
  g.onclick = () => openMemory(g);
  g.onkeydown = e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openMemory(g); } };
});

function closeAll() {
  $("modal").hidden = $("finale").hidden = true;
  $("confetti").innerHTML = "";
  if (seen.size === spots.length && $("unlock").hidden) {
    $("unlock").hidden = false;
    $("unlock").scrollIntoView({ behavior: "smooth", block: "center" });
  }
}
document.querySelectorAll(".close").forEach(b => b.onclick = closeAll);

// ---------- การ์ดปีใหม่ ----------
$("unlock").onclick = () => {
  $("finale").hidden = false;
  $("confetti").innerHTML = "";
  for (let i = 0; i < 120; i++) {
    const s = document.createElement("span");
    s.style.cssText = `left:${rand(-10,100)}%;background:${pick(["#b79cff","#9ecbff","#fff","#ffc6e0","#ffe08a"])};animation-duration:${rand(3,7)}s;animation-delay:${rand(0,4)}s`;
    $("confetti").append(s);
  }
};
