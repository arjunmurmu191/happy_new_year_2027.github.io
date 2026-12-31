// ---------- Your settings ----------
const YOUTUBE_LINK = "https://youtu.be/NP85uZljDEg?si=lgPKiWjyK31X96GF"; // paste your YouTube video link between the quotes
// Songs: "youtube" is the video ID. To use your own audio file, set "file", e.g. "song1.mp3"
const SONGS = [
  { title: "See You Again", artist: "Wiz Khalifa ft. Charlie Puth", youtube: "m4iPSPoe1Y8", file: "See You Again ft. Charlie Puth.mp3" },
  { title: "Night Changes", artist: "One Direction", youtube: "syFZfO_wfMQ", file: "One Direction-Night Changes.mp3" },
  { title: "Auld Lang Syne", artist: "New Year tune (instrumental)", youtube: "", file: "" }
];

// ---------- A message for each relation ----------
const messages = {
  friend: "My dear friend, may 2027 bring you success, good health and many fun memories. Thank you for always being there. Keep shining! ✨",
  family: "My dear family, may 2027 fill our home with peace, health and happiness. Thank you for all your love and support. ✨",
  sister: "My dear sister, may 2027 bring you happiness, success and lots of smiles. Thank you for being the best part of our home. Keep shining! ✨",
  brother: "My dear brother, may 2027 bring you strength, success and big achievements. Thank you for always standing by me. ✨",
  parents: "Dear Mom and Dad, may 2027 bring you good health, peace and joy. Thank you for everything you have done for me. 🙏",
  love: "My love, may 2027 bring us more smiles, trust and beautiful moments together. Thank you for being in my life. ❤️",
  teacher: "Respected teacher, wishing you a healthy, happy and successful 2027. Thank you for your guidance. 🙏",
  other: "Hey anonymous person! We may not know each other, but thank you for visiting here. May 2027 bring you happiness, health and success. ✨"
};
let relation = "friend";

const $ = id => document.getElementById(id);
const rand = max => Math.random() * max;
let soundOn = true, audio, master, typer, songTimer, mp3, playing = false, opening = false;
let timers = [], notes = [];
const later = (fn, ms) => timers.push(setTimeout(fn, ms));

function show(id) {
  document.querySelectorAll(".screen").forEach(s => s.classList.toggle("active", s.id === id));
  document.querySelectorAll(".balloon").forEach(b => b.remove());
  window.scrollTo(0, 0);
}

// ---------- Sound (made in the browser) ----------
function getAudio() {
  if (!audio) {
    audio = new (window.AudioContext || window.webkitAudioContext)();
    master = audio.createGain();
    master.gain.value = soundOn ? 1 : 0;
    master.connect(audio.destination);
  }
  audio.resume();
  return audio;
}
function beep(freq, delay = 0, length = 0.25) {
  const a = getAudio(), o = a.createOscillator(), g = a.createGain();
  const t = a.currentTime + delay;
  o.type = "triangle";
  o.frequency.value = freq;
  g.gain.setValueAtTime(0.2, t);
  g.gain.exponentialRampToValueAtTime(0.001, t + length);
  o.connect(g).connect(master);
  o.start(t);
  o.stop(t + length);
  return o;
}
const tune = () => [523, 659, 784, 1047, 784, 1047].forEach((f, i) => beep(f, i * 0.16, 0.35));

$("sound").onclick = () => {
  soundOn = !soundOn;
  $("sound").textContent = soundOn ? "🔊" : "🔇";
  if (master) master.gain.value = soundOn ? 1 : 0;
  if (mp3) mp3.muted = !soundOn;
  if (!soundOn && $("player").querySelector("iframe")) stopSong();
};

// ---------- 1. Name ----------
$("nameForm").onsubmit = e => {
  e.preventDefault();
  relation = document.querySelector('input[name="relation"]:checked').value;
  let name = $("nameInput").value.trim();
  if (!name && relation === "other") name = "Anonymous Person"; // name is optional for Other
  if (!name) {
    const box = document.querySelector("#s-name .box");
    box.classList.remove("shake");
    void box.offsetWidth; // restart animation
    box.classList.add("shake");
    return;
  }
  beep(660);
  drawGreeting();
  document.querySelectorAll(".user").forEach(el => el.textContent = name);
  $("boxTitle").textContent = relation === "other"
    ? "Hey anonymous person, thank you for visiting! This gift is for you 🎁"
    : `${name}, this gift is only for you 🎁`;
  show("s-box");
};

// ---------- 2. Gift ----------
function openGift() {
  if (opening) return;
  opening = true;
  $("gift").classList.add("open");
  [200, 300, 400, 500].forEach((f, i) => beep(f, i * 0.2));
  later(celebrate, 1700);
}
$("openBtn").onclick = $("gift").onclick = openGift;

// ---------- 3. Celebration ----------
function celebrate() {
  show("s-wish");
  tune();

  drawTitle();
  typeText(messages[relation]);
  for (let i = 0; i < 6; i++) later(() => firework(rand(innerWidth), rand(innerHeight * 0.6)), i * 400);
  for (let i = 0; i < 14; i++) later(balloon, i * 250);
}

function typeText(text) {
  clearInterval(typer);
  const chars = [...text];
  let i = 0;
  $("typed").textContent = "";
  typer = setInterval(() => {
    $("typed").textContent += chars[i++];
    if (i >= chars.length) clearInterval(typer);
  }, 40);
}

// ---------- Advance wish before midnight, New Year wish after ----------
const NEW_YEAR = new Date(2027, 0, 1); // midnight on the visitor's own clock
const isNewYear = () => new Date() >= NEW_YEAR;
const greeting = () => isNewYear() ? "Happy New Year" : "Advance Happy New Year";
let wasNewYear = isNewYear();

function drawTitle() {
  $("title").innerHTML = "";
  greeting().split(" ").forEach((word, w) => {
    const holder = document.createElement("div");
    holder.style.display = "inline-block";
    holder.style.margin = "0 10px";
    [...word].forEach((ch, i) => {
      const s = document.createElement("span");
      s.textContent = ch;
      s.style.animationDelay = (w * 4 + i) * 0.1 + "s";
      holder.appendChild(s);
    });
    $("title").appendChild(holder);
  });
}

function drawGreeting() {
  document.querySelectorAll(".greet").forEach(el => el.textContent = `🎉 ${greeting()} 2027! 🎉`);
}

function countdown() {
  const left = NEW_YEAR - new Date();
  if (left > 0) {
    const s = Math.floor(left / 1000);
    $("countdown").textContent = `⏳ ${Math.floor(s / 86400)}d ${Math.floor(s / 3600) % 24}h ${Math.floor(s / 60) % 60}m ${s % 60}s to go`;
    return;
  }
  $("countdown").textContent = "🎊 2027 has started! 🎊";
  if (wasNewYear) return;
  wasNewYear = true; // the clock has just struck 12
  drawTitle();
  drawGreeting();
  tune();
  for (let i = 0; i < 12; i++) later(() => firework(rand(innerWidth), rand(innerHeight * 0.7)), i * 250);
}
drawGreeting();
countdown();
setInterval(countdown, 1000);

function balloon() {
  if (!$("s-wish").classList.contains("active")) return;
  const b = document.createElement("div");
  b.className = "balloon";
  b.textContent = ["🎈", "🎈", "🎉", "💖", "⭐"][Math.floor(rand(5))];
  b.style.left = rand(90) + "vw";
  b.style.animationDuration = 4 + rand(4) + "s";
  b.onclick = e => { beep(900, 0, 0.1); firework(e.clientX, e.clientY); b.remove(); };
  b.onanimationend = () => b.remove();
  document.body.appendChild(b);
}

// ---------- 4. Puzzle (0 = empty) ----------
let tiles = [], moves = 0, locked = false;

function neighbours(i) {
  const row = Math.floor(i / 3), col = i % 3, list = [];
  if (row > 0) list.push(i - 3);
  if (row < 2) list.push(i + 3);
  if (col > 0) list.push(i - 1);
  if (col < 2) list.push(i + 1);
  return list;
}
const isSolved = () => tiles.every((v, i) => v === (i + 1) % 9);

function newPuzzle() {
  do { // shuffle with real moves, so it can always be solved
    tiles = [1, 2, 3, 4, 5, 6, 7, 8, 0];
    let empty = 8, previous = -1;
    for (let n = 0; n < 20; n++) {
      const options = neighbours(empty).filter(i => i !== previous);
      const pick = options[Math.floor(rand(options.length))];
      [tiles[empty], tiles[pick]] = [tiles[pick], tiles[empty]];
      previous = empty;
      empty = pick;
    }
  } while (isSolved());
  moves = 0;
  locked = false;
  $("moves").textContent = 0;
  $("solved").textContent = "";
  $("puzzleNext").textContent = "Skip ➜";
  drawPuzzle();
}

function drawPuzzle() {
  $("puzzle").replaceChildren(...tiles.map((value, i) => {
    const b = document.createElement("button");
    b.className = "tile" + (value === 0 ? " empty" : value === i + 1 ? " correct" : "");
    b.textContent = value || "";
    b.onclick = () => moveTile(i);
    return b;
  }));
}

function moveTile(i) {
  const empty = tiles.indexOf(0);
  if (locked || !neighbours(i).includes(empty)) return;
  [tiles[empty], tiles[i]] = [tiles[i], tiles[empty]];
  $("moves").textContent = ++moves;
  beep(500, 0, 0.1);
  drawPuzzle();
  if (isSolved()) {
    locked = true;
    $("solved").textContent = "🏆 Brilliant! You solved it.";
    $("puzzleNext").textContent = "Next ➜";
    tune();
    firework(innerWidth / 2, innerHeight / 3);
  }
}

// ---------- 5 and 6. Cards ----------
const sweetData = [
  ["🌟", "", "May all your dreams come true"],
  ["😄", "", "Lots of laughter every day"],
  ["💪", "", "Good health and success"],
  ["🍫", "", "Unlimited chocolates (maybe!)"]
];
const lessonData = [
  ["🌱", "Personal Lesson", "Small steps every day add up to a big change by December."],
  ["💼", "Career Guidance", "Try things, build something you are proud of and ask people for advice."],
  ["🔥", "Motivation", "Start before you feel ready. Confidence comes after action."],
  ["📚", "Learning", "Learn by doing. Practise what you read on the same day."],
  ["🏃", "Health", "Sleep well, drink water and move every day."],
  ["💰", "Money", "Save a little first, then spend."],
  ["🤝", "Relationships", "Call your family, thank a teacher and message an old friend."],
  ["🎯", "2027 Goal", "Write one clear goal with a date and check it every month."]
];

function makeCards(boxId, data, onAll, onCount) {
  let opened = 0;
  $(boxId).replaceChildren(...data.map(([icon, title, text]) => {
    const card = document.createElement("button");
    card.className = "flip";
    card.innerHTML = `<span class="inner"><span class="front"><span class="icon">${icon}</span>${title}</span><span class="back">${title ? `<b>${title}</b>` : ""}${text}</span></span>`;
    let seen = false;
    card.onclick = () => {
      card.classList.toggle("on");
      beep(800, 0, 0.15);
      if (seen) return;
      seen = true;
      onCount(++opened);
      if (opened === data.length) {
        onAll();
        for (let i = 0; i < 8; i++) later(() => firework(rand(innerWidth), rand(innerHeight * 0.7)), i * 250);
      }
    };
    return card;
  }));
}

$("toPuzzle").onclick = () => { clearInterval(typer); newPuzzle(); show("s-puzzle"); };
$("shuffle").onclick = newPuzzle;
$("puzzleNext").onclick = () => {
  $("sweetDone").textContent = "";
  makeCards("sweet", sweetData, () => {
    $("sweetDone").textContent = "Woooow! You opened them all 🥳";
    tune();
  }, () => {});
  show("s-sweet");
};
$("toLessons").onclick = () => {
  $("opened").textContent = 0;
  $("allDone").textContent = "";
  $("toSong").classList.add("hidden");
  makeCards("cards", lessonData, () => {
    $("allDone").textContent = "🌟 All 8 cards done! Pick one idea and start today.";
    $("toSong").classList.remove("hidden");
    [523, 659, 784, 1047].forEach((f, i) => beep(f, i * 0.13, 0.5));
  }, n => $("opened").textContent = n);
  show("s-cards");
};

// ---------- 7. Song: "Auld Lang Syne" (traditional) ----------
const C4 = 262, D4 = 294, E4 = 330, F4 = 349, G4 = 392, A4 = 440, C5 = 523, D5 = 587;
const melody = [
  [C4,1],[F4,1.5],[E4,.5],[F4,1],[A4,1],[G4,1.5],[F4,.5],[G4,1],[A4,1],
  [F4,1.5],[F4,.5],[A4,1],[C5,1],[D5,3],[D5,1],[C5,1.5],[A4,.5],[A4,1],[F4,1],
  [G4,1.5],[F4,.5],[G4,1],[A4,1],[F4,1.5],[D4,.5],[D4,1],[C4,1],[F4,3]
];
function setPlaying(on) {
  playing = on;
  $("disc").classList.toggle("spin", on);
}
function stopSong() {
  notes.forEach(n => { n.onended = null; n.stop(); });
  notes = [];
  if (mp3) mp3.pause();
  mp3 = null;
  $("player").innerHTML = ""; // removes the YouTube player
  if (audio) audio.resume(); // in case the tune was paused
  setPlaying(false);
}
let currentSong = null;
// sends play, pause or stop to the YouTube player
function youtube(command) {
  const frame = $("player").querySelector("iframe");
  if (frame) frame.contentWindow.postMessage(JSON.stringify({ event: "command", func: command, args: [] }), "*");
  return Boolean(frame);
}
function startSong() {
  if (!currentSong) { $("songName").textContent = "Choose a song first 🎵"; return; }
  if (youtube("playVideo")) setPlaying(true);
  else if (mp3) mp3.play().catch(() => setPlaying(false));
  else if (notes.length) { audio.resume(); setPlaying(true); } // continue the tune
  else playSong(currentSong);
}
function pauseSong() {
  if (mp3) mp3.pause();
  else if (notes.length) audio.suspend();
  else youtube("pauseVideo");
  setPlaying(false);
}
// Stop: go back to the beginning
function resetSong() {
  if (youtube("stopVideo")) setPlaying(false);
  else if (mp3) { mp3.pause(); mp3.currentTime = 0; }
  else stopSong();
}
function playTune() {
  let delay = 0.1;
  for (const [freq, beats] of melody) {
    notes.push(beep(freq, delay, beats * 0.5));
    delay += beats * 0.5;
  }
  notes[notes.length - 1].onended = () => { notes = []; setPlaying(false); };
}
function playSong(song) {
  stopSong();
  currentSong = song;
  $("songName").textContent = `${song.title} · ${song.artist}`;
  if (!soundOn) { // picking a song turns the sound back on
    $("sound").click();
  }
  setPlaying(true);
  if (song.file) {
    mp3 = new Audio(song.file);
    mp3.controls = true;
    mp3.onplay = () => setPlaying(true);
    mp3.onpause = mp3.onended = () => setPlaying(false);
    mp3.onerror = () => { $("songName").textContent = `File not found: ${song.file}`; setPlaying(false); };
    $("player").appendChild(mp3);
    mp3.play().catch(() => setPlaying(false));
  } else if (song.youtube) {
    $("player").innerHTML = `<iframe src="https://www.youtube.com/embed/${song.youtube}?autoplay=1&enablejsapi=1&cc_load_policy=1&playsinline=1" title="${song.title}" allow="autoplay; encrypted-media; fullscreen" allowfullscreen></iframe>
      <a href="https://youtu.be/${song.youtube}" target="_blank" rel="noopener">Open on YouTube</a>`;
  } else {
    playTune();
  }
}
$("songList").replaceChildren(...SONGS.map(song => {
  const b = document.createElement("button");
  b.className = "song";
  b.innerHTML = `<b>🎵 ${song.title}</b><small>${song.artist}</small>`;
  b.onclick = () => {
    document.querySelectorAll(".song").forEach(x => x.classList.toggle("on", x === b));
    playSong(song);
  };
  return b;
}));
$("toSong").onclick = () => show("s-song");
$("startSong").onclick = startSong;
$("pauseSong").onclick = pauseSong;
$("stopSong").onclick = resetSong;

// ---------- 8 and 9. Video and thank you ----------
$("toVideo").onclick = () => {
  stopSong();
  const match = YOUTUBE_LINK.match(/(?:v=|youtu\.be\/|shorts\/|embed\/)([\w-]{11})/);
  $("videoBox").innerHTML = match
    ? `<iframe src="https://www.youtube.com/embed/${match[1]}?autoplay=1&mute=${soundOn ? 0 : 1}" title="New Year video" allow="autoplay; encrypted-media; fullscreen" allowfullscreen></iframe>`
    : "<p>Enjoy a New Year celebration video 🎆</p>";
  $("ytLink").href = match ? YOUTUBE_LINK : "https://www.youtube.com/results?search_query=happy+new+year+2027";
  show("s-video");
};
$("toThanks").onclick = () => {
  $("videoBox").innerHTML = ""; // stops the video
  show("s-thanks");
  tune();
  for (let i = 0; i < 8; i++) later(() => firework(rand(innerWidth), rand(innerHeight * 0.7)), i * 250);
};

$("replayBtn").onclick = () => {
  timers.forEach(clearTimeout);
  timers = [];
  clearInterval(typer);
  stopSong();
  opening = false;
  $("gift").classList.remove("open");
  $("nameInput").value = "";
  $("songName").textContent = "Tap a song to play";
  currentSong = null;
  document.querySelectorAll(".song").forEach(x => x.classList.remove("on"));
  show("s-name");
};

// ---------- Fireworks ----------
const canvas = $("sky"), ctx = canvas.getContext("2d");
let dots = [];
function resize() { canvas.width = innerWidth; canvas.height = innerHeight; }
addEventListener("resize", resize);
resize();

function firework(x, y) {
  const hue = rand(360);
  for (let i = 0; i < 70; i++) {
    const a = rand(Math.PI * 2), v = rand(6) + 1;
    dots.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: 1, hue });
  }
}
addEventListener("pointerdown", e => {
  if ($("s-wish").classList.contains("active") && !e.target.closest("button, .balloon")) {
    firework(e.clientX, e.clientY);
    beep(300 + rand(500), 0, 0.15);
  }
});
(function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  dots = dots.filter(d => d.life > 0);
  dots.forEach(d => {
    d.x += d.vx; d.y += d.vy; d.vy += 0.07; d.life -= 0.014;
    ctx.fillStyle = `hsla(${d.hue}, 100%, 65%, ${Math.max(d.life, 0)})`;
    ctx.beginPath();
    ctx.arc(d.x, d.y, 2.5, 0, Math.PI * 2);
    ctx.fill();
  });
  requestAnimationFrame(draw);
})();
