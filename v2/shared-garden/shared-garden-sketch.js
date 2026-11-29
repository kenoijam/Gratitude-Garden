/* Gratitude Garden p5.js full version*/
const BASE_W = 1440;
const BASE_H = 900;
const isTouchDevice = /Mobi|Android|iPhone|iPad|iPod/.test(
navigator.userAgent || ""
);
let step = "landing";
/* HOW A FLOWER IS ATTRIBUTED, chosen on the confirm step and nowhere else.
   "name" is what the garden has always done and stays the default, so
   somebody who touches none of this sees exactly what they saw before.

     gardener  your figure stands holding the flower, with your name on it
     name      the name alone
     anon      the label reads Someone, and NOTHING identifying is stored

   ANONYMOUS IS HONEST OR IT IS NOTHING. The room object is public: anyone can
   read it, so storing the name and merely hiding it would be a lie told in a
   place people can check. The word is left EMPTY instead.
   THE COST IS REAL AND IS ACCEPTED. `sharedPlantedToday` reads names out of
   the room, so it cannot see an anonymous flower, and only the browser marker
   then holds somebody to one a day. That is the same guarantee this garden
   has always given anyone willing to clear their storage, which is written
   down already: planting here takes no account on purpose. */
/* NOTHING IS CHOSEN UNTIL SOMEBODY CHOOSES. It defaulted to "name", which
   lit that button and opened the name field on arrival, so the card asked for
   your name without your ever having said you wanted it on the flower. Asked
   for, and the right call: a privacy question that answers itself is not a
   question. The cost is one extra tap on the main action, and `null` is what
   `paintIdRow` reads as "none lit" and `syncPlantBtn` as "not ready yet". */
let identity = null;
/* LOOKING ROUND BEFORE PLANTING. The garden was reachable only by planting
   in it, which asks somebody to write the one sentence they get for the day
   before they have seen what anybody else wrote or what the place even looks
   like. `browsing` is what that route sets, and it is a FLAG rather than a
   step, since the garden step itself is exactly the same garden. */
let browsing = false;
/* WHAT A BLOOM IS LABELLED WITH. One place, because it is read by the draw
   and again by `keepFlowersOnScreen`, which holds a flower in far enough for
   its own label: the two disagreeing would push blooms off the screen edge. */
function flowerLabel(f) {
  /* An anonymous flower shows its ALIAS, and falls back to "Someone" for any
     planted before aliases existed, whose `word` is genuinely empty. */
  if (f && f.anon) return f.word || "Someone";
  return (f && f.word) || "";
}

/* ═══════════════════════════════════════════════════════════════════════════
   A LABEL THAT DOES NOT FIT GOES ON TWO LINES, CENTRED ON THE BLOOM

   It used to be CUT: anything past eleven characters lost its tail to an
   ellipsis, so "Lovely Lavender" came out "Lovely Lav…" and an anonymous
   flower was labelled with half of a name this project had invented for it.
   A name is the one thing on a flower that has to be readable whole.

   TWO WORDS ALWAYS BREAK, whatever their length, and that is deliberate
   rather than a length rule in disguise. Every anonymous alias is an
   adjective and a species, so the break lands exactly where the name's own
   seam is and the two halves each mean something. "Lovely Lily" is eleven
   characters and would pass any length test, and it still reads better
   stacked, because the flower it sits on is round and a wide label on a
   round bloom overhangs it on both sides.

   ONE WORD TOO LONG BREAKS IN HALF, which is the only thing left to do with
   it: there is no seam to use, and cutting is what this replaced. The halves
   are still capped, so a pasted paragraph cannot grow a label down the whole
   garden.

   IT IS ONE FUNCTION BECAUSE TWO WOULD DRIFT. `keepFlowersOnScreen` holds a
   flower in far enough for its own label, so it has to measure exactly what
   the draw is about to paint; the file already carries that warning about
   `flowerLabel` itself, and wrapping doubles the chance of getting it wrong.
   The widest LINE is what matters to it now, which is narrower than the old
   single line, so blooms sit nearer the edges than they used to. */
function labelLines(f, maxChars) {
  const raw = String(flowerLabel(f) || "");
  const cut = (t) => t.length > maxChars ? t.slice(0, maxChars - 1) + "\u2026" : t;
  const sp = raw.indexOf(" ");
  if (sp > 0) {
    /* The space NEAREST THE MIDDLE, so a three word name breaks evenly
       rather than leaving one word alone on a line. */
    let at = -1, best = 1e9;
    for (let i = 0; i < raw.length; i++) {
      if (raw.charAt(i) !== " ") continue;
      const d = Math.abs(i - raw.length / 2);
      if (d < best) { best = d; at = i; }
    }
    return [cut(raw.slice(0, at)), cut(raw.slice(at + 1))];
  }
  if (raw.length <= maxChars) return [raw];
  const h = Math.ceil(raw.length / 2);
  return [cut(raw.slice(0, h)), cut(raw.slice(h))];
}
let gratitudeText = "";
let username = "";
let chosenSpecies = null;
let chosenHue = 280;
let chosenHex = "#C07AF0"
let flowers = [];
let windOn = false;
let swayOn = true;
let clouds = [];
let groundLevel;
let isSaving = false;
let flowerCounter = 0;
let gardenScale = 1;

let landingWrap, usernameWrap, selectWrap, gardenWrap;
let whereWrap, circlesWrap;
/* A HOISTED HANDLE ON `paintCircleList`, WHICH IS DECLARED INSIDE `buildUI`.
   `showStep` is at module scope and cannot see anything in there, so the
   first attempt guarded on `typeof paintCircleList === "function"`, which on
   an identifier that is not in scope at all returns "undefined", fails the
   guard, and does nothing SILENTLY: the list was built once when storage was
   empty and never repainted. Same family as `nameRowEl` and `plantBtnEl`,
   which exist for exactly this reason. */
var repaintCircles = null;
let gratitudeField, charCount, continueBtn;
let usernameField, usernameContinueBtn, usernameNote;
let colorPickerSelect, speciesButtons = {};
let saveBtn, tipsCard, dailyNote;

/* This page cannot draw anything until a websocket on somebody else's server
   has answered and a room has loaded, which is the one genuinely slow wait in
   the project. `hold` tells the loader not to leave on the window's load
   event, because that fires long before any of that is done. It is released
   in draw(), from the first frame that has a room behind it. */
if (window.GardenLoader) window.GardenLoader.hold();

const GARDEN_KEY = "community_garden_daily";

/* The meanings are the personal garden's, word for word, since the two gardens
   draw the same eight species and a flower cannot stand for one thing on one
   page and something else on the other. Here you pick the species yourself, so
   the meaning has to be visible while you are choosing rather than afterwards. */
const speciesList = [
{ id: "daisy", name: "Daisy", meaning: "Simplicity & contentment" },
{ id: "tulip", name: "Tulip", meaning: "Hope & new beginnings" },
{ id: "rose", name: "Rose", meaning: "Love & connection" },
{ id: "sunflower", name: "Sunflower", meaning: "Joy & warmth" },
{ id: "lily", name: "Lily", meaning: "Trust & faith" },
{ id: "hibiscus", name: "Hibiscus", meaning: "Presence & impermanence" },
{ id: "orchid", name: "Orchid", meaning: "Strength & resilience" },
/* The chrysanthemum is drawn by this sketch and deliberately absent from
   `speciesList`, and the sakura, the lotus, the peony and the poppy are with
   it: the orchid came out of that group when the hibiscus and the orchid took
   the peony's and the poppy's places, and the orchid needed no drawing at all
   because it had been drawn the whole time it was hidden. All five are still
   drawn, so a flower planted before any swap still comes up in the history
   and in a day that is replayed. See CLAUDE.md. */
{ id: "lavender", name: "Lavender", meaning: "Calm & safety" },
];

let shared;
let roomKey;
let hoveredFlower = null;
let lastTapFlower = null;
let prevTouchCount = 0;

// Growth stages (matching personal garden)
const GROWTH_STAGES = {
  BUD: 0,
  STEM: 1,
  BLOOM: 2
};

// Track which flower index belongs to this user (local only)
let myLocalFlowerIndex = -1;

// ---------------------------- GENERAL HELPER FUNCTIONS ----------------------------

/* ═══════════════════════════════════════════════════════════════════════════
   SMALL CIRCLES: A GARDEN WITH THE PEOPLE YOU CHOOSE

   Out of the expert interview with Viola Amelia, 30 October 2026, at 48:14:
   "the idea of having this kind of a smaller circle optional, keep it for
   yourself or share it communally, share it with your circle, with your
   community that you choose... let them have this garden together, bring
   friends", and the line the whole feature turns on, **"not for the social
   validation, but just simply for the social blessing"**. She grounds it at
   46:34 in Erikson's isolation versus intimacy, which is the developmental
   question of this project's own age group, and at 47:54 in low maintenance
   friendship. It was the one thing she argued FOR that the project had no
   answer to at all: a gratitude could be private or it could be public to
   every stranger on the internet that day, with nothing in between.

   ───────────────────────────────────── A CIRCLE IS A CODE, NOT AN ACCOUNT
   The room key is `garden-<date>-<code>` instead of `garden-<date>`, and
   that is the entire mechanism. Everybody holding the code is in the circle.

   THERE IS DELIBERATELY NO MEMBERSHIP TABLE, and the reasoning is the same
   one that keeps the public garden open: planting here takes no account on
   purpose, because being able to try the page in ten seconds is the point of
   it, and a circle you have to sign up for is a circle most people never
   make. A table would also mean a new Supabase step, a new set of row level
   security policies and a feature that is simply missing on any copy where
   the SQL has not been run. A code works today, on a static site, for
   somebody with no account, which is what this project is.

   WHAT THAT COSTS, PLAINLY: anybody who is given the code, or who guesses
   one, is in. It is a quiet room rather than a locked one. The codes are
   three words out of a 20 by 20 by 20 list plus the date, so guessing one by
   accident is not a realistic worry, but a code forwarded to somebody is a
   person added, and the page says so in words rather than implying privacy
   it cannot enforce. For anything that needs real membership the friends
   system in `garden-account.js` is already built and behind `FRIENDS_OFF`.

   ─────────────────────────────────── EVERYTHING ELSE FOLLOWS FOR FREE
   Because the whole design is the room key, and the room key is already
   threaded through everything: the once a day marker stores `roomKey` so a
   circle and the public garden are counted separately; `GardenSocial` is
   handed `roomKey` at the call site so likes and comments land in their own
   bucket; and the day snapshot is keyed the same way. None of those three
   needed a line.

   ───────────────────────────────────────── IT IS READ IN `preload`
   p5 calls `preload` before anything else and the room has to be named
   there, so the circle cannot be chosen from a card inside the sketch: it
   comes off the URL, which is also what makes a circle SHAREABLE. Picking
   one from the landing card navigates.
   ═══════════════════════════════════════════════════════════════════════ */
const CIRCLES_KEY = "gg_circles";

/* Lower case, letters, digits and single hyphens, capped. A room key is a
   string on somebody else's websocket server, so what goes into it is
   sanitised here rather than trusted. */
function cleanCode(v) {
  return String(v || "")
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 32);
}

function circleFromUrl() {
  try {
    return cleanCode(new URLSearchParams(location.search).get("circle") || "");
  } catch (e) { return ""; }
}

/* The circles this browser knows about, newest first. An account is not
   required and this is not synced: a circle is a code somebody gave you, and
   the list is a convenience so you do not have to keep the link. */
function myCircles() {
  try {
    const v = JSON.parse(localStorage.getItem(CIRCLES_KEY) || "[]");
    return Array.isArray(v) ? v.filter(c => c && c.code) : [];
  } catch (e) { return []; }
}
function rememberCircle(code, name) {
  const list = myCircles().filter(c => c.code !== code);
  list.unshift({ code: code, name: name || code });
  try { localStorage.setItem(CIRCLES_KEY, JSON.stringify(list.slice(0, 12))); } catch (e) {}
}
function forgetCircle(code) {
  try {
    localStorage.setItem(CIRCLES_KEY,
      JSON.stringify(myCircles().filter(c => c.code !== code)));
  } catch (e) {}
}

/* THREE WORDS, NOT A HASH. "quiet-fern-moth" is a thing somebody can read
   down a phone to a friend in a cafe, which is how a circle actually gets
   made; a base64 string is a thing you have to copy and paste. The three
   lists are deliberately gentle and have nothing to do with anybody's name.
   20 by 20 by 20 is 8000 codes per day, and a collision only ever means two
   circles sharing a garden, which the date clears at midnight. */
const CODE_A = ["quiet","sunny","gentle","bright","soft","kind","warm","still",
                "easy","open","slow","clear","calm","fresh","light","close",
                "little","wide","early","late"];
const CODE_B = ["fern","moss","reed","vine","leaf","seed","root","bud",
                "petal","stem","dew","rain","sun","moon","star","cloud",
                "hill","field","pond","path"];
const CODE_C = ["moth","wren","bee","finch","swift","hare","deer","owl",
                "robin","crane","otter","lark","dove","newt","toad","shrew",
                "stoat","vole","heron","snail"];
function makeCode() {
  const pick = a => a[Math.floor(Math.random() * a.length)];
  return pick(CODE_A) + "-" + pick(CODE_B) + "-" + pick(CODE_C);
}

/* ═══════════════════════ ASKING FOR A WORD, WITHOUT `window.prompt`
   THE WHOLE CIRCLE FEATURE USED TO RUN ON `window.prompt`, FOUR TIMES, AND
   IT DIED SILENTLY. A browser can stop a page opening dialogs: Chrome offers
   "Prevent this page from creating additional dialogs" the second time one
   appears, and some embedded contexts suppress them unasked. **A suppressed
   `prompt` returns `null`, which is exactly what a CANCEL returns**, and
   every call site read null as "they changed their mind" and returned. So
   the chip did nothing, said nothing and logged nothing, which is precisely
   how it was reported.

   THIS REVERSES THE NOTE THAT DEFENDED THE BROWSER DIALOG. It argued the
   prompt is "the right weight for a thing that takes two seconds" and that a
   card "would make making a circle feel like setting up an account". The
   weight argument still holds and this card is built to it: one line, one
   field, one button, no chrome. What the old note could not have accounted
   for is that **a browser dialog is the one piece of interface the user
   agent can take away**, and a feature that can be silently removed is worse
   than a slightly heavier one that cannot.

   IT IS A CALLBACK, NOT A RETURN VALUE, and that is the cost. `prompt` is
   synchronous, so the four call sites read straight down; they take a
   callback now, and the cancel path is simply never calling it. */
function askCard(opts, done) {
  if (document.getElementById("gg-ask")) return;

  if (!document.getElementById("gg-ask-css")) {
    const st = document.createElement("style");
    st.id = "gg-ask-css";
    st.textContent =
      "#gg-ask{position:fixed;inset:0;z-index:9600;display:flex;align-items:center;" +
      "justify-content:center;padding:24px 16px;background:rgba(20,73,75,0.34);" +
      "opacity:0;transition:opacity .28s ease;}" +
      "#gg-ask[data-show='1']{opacity:1;}" +
      ".gga-card{width:min(92vw,380px);background:#fffdf7;border-radius:var(--gg-r-card);" +
      "padding:24px 26px 20px;box-shadow:0 18px 48px rgba(29,100,102,0.22);" +
      "font-family:Arial,Helvetica,sans-serif;text-align:center;" +
      "transform:translateY(14px);transition:transform .32s cubic-bezier(.22,.9,.3,1);}" +
      "#gg-ask[data-show='1'] .gga-card{transform:none;}" +
      ".gga-title{font-family:'Fraunces',Georgia,serif;font-weight:600;" +
      "font-variation-settings:'SOFT' 50,'WONK' 0;font-size:21px;color:#0f5132;" +
      "margin:0 0 10px;}" +
      ".gga-note{font-size:14px;line-height:1.6;color:#5c8d84;margin:0 0 16px;}" +
      /* 16px IS A FLOOR, NOT A PREFERENCE: iOS zooms the page in on a focused
         field under 16 and does not zoom back out. */
      ".gga-field{width:100%;box-sizing:border-box;font-family:inherit;font-size:16px;" +
      "padding:12px 14px;border:2px solid #bde0d6;border-radius:var(--gg-r-ctl);background:#fdfbf2;" +
      "color:#1d6466;outline:none;transition:border-color .18s;}" +
      ".gga-field:focus{border-color:#26a69a;}" +
      ".gga-go{width:100%;margin-top:16px;padding:14px;border:none;border-radius:var(--gg-r-ctl);" +
      "background:#1d6466;color:#fff9e3;font-size:15px;font-weight:700;cursor:pointer;" +
      "font-family:inherit;transition:background .18s;}" +
      ".gga-go:hover{background:#257e78;}" +
      ".gga-x{margin-top:8px;width:100%;padding:10px;border:none;background:none;" +
      "color:#5c8d84;font-family:inherit;font-size:14px;cursor:pointer;}" +
      "@media (prefers-reduced-motion:reduce){#gg-ask,.gga-card{transition:none;}}";
    document.head.appendChild(st);
  }

  const el = document.createElement("div");
  el.id = "gg-ask";
  el.innerHTML =
    '<div class="gga-card" role="dialog" aria-modal="true">' +
      '<p class="gga-title"></p>' +
      '<p class="gga-note"></p>' +
      '<input class="gga-field" type="text" autocomplete="off">' +
      '<button type="button" class="gga-go"></button>' +
      '<button type="button" class="gga-x">Not now</button>' +
    '</div>';
  /* textContent, NEVER innerHTML, for anything that came off a URL: a circle
     code is pasted by the visitor and reaches this card unescaped. */
  el.querySelector(".gga-title").textContent = opts.title || "";
  el.querySelector(".gga-note").textContent = opts.note || "";
  el.querySelector(".gga-go").textContent = opts.ok || "Done";
  const field = el.querySelector(".gga-field");
  field.value = opts.value || "";
  if (opts.hint) field.setAttribute("placeholder", opts.hint);
  document.body.appendChild(el);

  function close() {
    el.removeAttribute("data-show");
    setTimeout(() => { if (el.parentNode) el.parentNode.removeChild(el); }, 300);
    document.removeEventListener("keydown", onKey);
  }
  function go() { const v = field.value; close(); done(v); }
  function onKey(e) {
    if (e.key === "Escape") close();
    /* ENTER CONFIRMS, which is what a one-field dialog is for and what the
       browser's own prompt did. */
    else if (e.key === "Enter" && document.activeElement === field) { e.preventDefault(); go(); }
  }
  el.querySelector(".gga-go").addEventListener("click", go);
  el.querySelector(".gga-x").addEventListener("click", close);
  el.addEventListener("click", (e) => { if (e.target === el) close(); });
  document.addEventListener("keydown", onKey);

  void el.offsetWidth;          /* or the transition is coalesced away */
  el.setAttribute("data-show", "1");
  field.focus();
  field.select();
}

function circleLink(code) {
  return location.origin + location.pathname + "?circle=" + encodeURIComponent(code);
}

/* The circle this page is in, "" for the public garden. Set in `preload`,
   read everywhere, never changed after: switching circles is a navigation. */
let circleCode = "";
function circleName() {
  const c = myCircles().find(x => x.code === circleCode);
  return (c && c.name) || circleCode;
}

function preload() {
circleCode = circleFromUrl();
/* THE DATE IS STILL IN IT, so a circle's garden empties at midnight exactly
   like the public one. A circle that accumulated for ever would be a feed,
   and the one thing this project has never been is a feed. */
/* ═══════════ THIS COPY HAS ITS OWN ROOM, AND IT IS FOR THE USER TEST
   It was `garden-<date>`, the same string the frozen root uses, on the same
   server under the same app name, so the two copies planted into ONE live
   meadow. For a before/after test that is wrong three ways: a participant's
   flower from one condition stands in the other, the second condition's
   meadow is populated by the first, and because this garden allows one
   flower per name per day, somebody who planted as "ani" in the before was
   REFUSED when they tried to plant as "ani" in the after. The prefix makes
   the two independent.
   THE ROOT IS NOT THE ONE THAT MOVED, deliberately: it is the frozen copy,
   and any link or screenshot anybody already has of it still points at the
   room it always did. */
roomKey = "garden-v2-" + todayStr() + (circleCode ? "-" + circleCode : "");
partyConnect("wss://demoserver.p5party.org", "gratitude_garden");
shared = partyLoadShared(roomKey);
}

function speciesPetalCount(id) {
return {
daisy: 16,
tulip: 6,
rose: 8,
sunflower: 24,
lily: 12,
sakura: 5,
hibiscus: 5,
peony: 22,
poppy: 4,
orchid: 5,
chrysanth: 18
}[id] || 16;
}

function defaultSat(sp) {
return { daisy: 45, tulip: 50, rose: 55, sunflower: 60, lily: 40, sakura: 40, lotus: 50, peony: 52, poppy: 58, orchid: 50, chrysanth: 48, hibiscus: 62 }[sp] || 45;
}

function defaultLight(sp) {
return { daisy: 65, tulip: 60, rose: 55, sunflower: 65, lily: 70, sakura: 75, lotus: 70, peony: 70, poppy: 58, orchid: 68, chrysanth: 72, hibiscus: 58 }[sp] || 65;
}

function addFlower(text, name, species, hue, look, anon) {
  const word = name.trim().slice(0, 20);

  const flowerCount = flowers.length;
  let size;
  if (flowerCount < 10) {
    size = random(28, 36);
  } else if (flowerCount < 30) {
    size = random(24, 32);
  } else if (flowerCount < 60) {
    size = random(20, 28);
  } else {
    size = random(16, 24);
  }

  const groundLevel = height * 0.76;
  const rows = ["front", "middle", "back"];

  let x = 0;
  let stemLen = 160;
  let baseY = groundLevel;
  let chosenRow = "front";

  const minFlowerDistanceFactor = width < 720 ? 0.7 : 0.9;

  for (const row of rows) {
    let targetBaseY = groundLevel;
    let minStem, maxStem;
    var stemScale = width < 720 ? 0.7 : 1;

    if (row === "front") {
      minStem = height * 0.16 * stemScale;
      maxStem = height * 0.24 * stemScale;
    } else if (row === "middle") {
      targetBaseY = groundLevel - height * 0.04;
      minStem = height * 0.26 * stemScale;
      maxStem = height * 0.36 * stemScale;
    } else {
      targetBaseY = groundLevel - height * 0.08;
      minStem = height * 0.32 * stemScale;
      maxStem = height * 0.42 * stemScale;
    }

    const maxAttempts = 80;
    let bestX = random(50, width - 50);
    let bestClearance = -1;
    let bestStemLen = null;

    for (let attempt = 0; attempt < maxAttempts; attempt++) {
      const candidateX = random(50, width - 50);
      const candidateStem = random(minStem, maxStem);
      const candidateBloomY = targetBaseY - candidateStem;

      let minDist = Infinity;
      for (const f of flowers) {
        const existingStemLen = (f.stemNorm != null ? f.stemNorm * height : f.stemLen);
        const existingX = (f.xNorm != null ? f.xNorm * width : f.x);
        const existingBloomY = groundLevel - existingStemLen;

        const dx = candidateX - existingX;
        const dy = candidateBloomY - existingBloomY;
        const d = sqrt(dx * dx + dy * dy);
        const needed = (size + f.size) * minFlowerDistanceFactor;
        if (d < needed) { minDist = 0; break; }
        if (d < minDist) minDist = d;
      }

      if (minDist > bestClearance) {
        bestClearance = minDist;
        bestX = candidateX;
        bestStemLen = candidateStem;
      }
      if (minDist > size * 2.5) break;
    }

    if (bestClearance > 0 && bestStemLen) {
      x = bestX;
      stemLen = bestStemLen;
      baseY = targetBaseY;
      chosenRow = row;
      break;
    }
  }

  if (!x) {
    x = random(50, width - 50);
    stemLen = random(120, 200);
    baseY = groundLevel;
    chosenRow = "front";
  }

  let layer;
  if (chosenRow === "front") layer = "front";
  else if (chosenRow === "middle") layer = "mid";
  else layer = "back";

  const petals = speciesPetalCount(species);

  const newFlower = {
    word,
    gratitude: text,
    /* THE LOOK TRAVELS WITH THE FLOWER, which is what turns this from a
       private decoration into a shared one. Before it, the garden drew only
       YOUR gardener beside YOUR flower, because the room held nothing about
       anybody else; with the row of numbers in the room, everybody sees
       everybody. It is about fifteen small fields, which is nothing beside
       the flower record already here. */
    look: look || null,
    anon: !!anon,
    species,
    x,
    baseY,
    layer,
    stemLen,
    size,

    xNorm: x / width,
    stemNorm: stemLen / BASE_H,
    sizeNorm: size / BASE_H,

    phase: random(360),
    petals,
    hue,
    sat: defaultSat(species),
    light: defaultLight(species),

    createdIndex: flowerCounter++
  };

  if (!shared.flowers) {
    shared.flowers = [];
  }

  shared.flowers.push(newFlower);

  const localFlower = { ...newFlower };
  localFlower.growthStage = GROWTH_STAGES.BUD;
  localFlower.growthStartTime = millis();
  localFlower.plantedTime = Date.now();
  localFlower.isMyFlower = true;
  flowers.push(localFlower);
  /* Written down at once, so the flower is still yours after a reload. */
  rememberMine(localFlower);

  myLocalFlowerIndex = flowers.length - 1;

  updateResponsiveFlowerLayout();
}

function speciesShapeCfg(species) {
return ({
daisy:     { w: 0.55, h: 1.10 },
sunflower: { w: 0.45, h: 1.25 },
rose:      { w: 0.60, h: 1.05 },
lily:     { w: 0.70, h: 1.00 },
tulip:     { w: 0.80, h: 1.10 },
sakura:    { w: 0.75, h: 1.00 },
hibiscus:  { w: 0.95, h: 0.97 },
peony:     { w: 0.62, h: 0.84 },
poppy:     { w: 0.80, h: 1.00 },
    orchid:    { w: 0.72, h: 1.00 },
    chrysanth: { w: 0.60, h: 1.10 }
}[species] || { w: 0.55, h: 1.10 });
}

function hexToHue(hex) {
const c = hex.replace("#", "");
const r = parseInt(c.slice(0, 2), 16) / 255;
const g = parseInt(c.slice(2, 4), 16) / 255;
const b = parseInt(c.slice(4, 6), 16) / 255;
const max = Math.max(r, g, b);
const min = Math.min(r, g, b);

let h;
if (max === min) h = 0;
else if (max === r) h = (60 * ((g - b) / (max - min)) + 360) % 360;
else if (max === g) h = 60 * ((b - r) / (max - min)) + 120;
else h = 60 * ((r - g) / (max - min)) + 240;

return h;
}

/* --------------------- Overlay controls --------------------- */
function drawOverlayControls() {
  // Sway is always on, no controls needed
}

function findFlowerAt(px, py) {
if (!flowers || !flowers.length) return null;

let best = null;
let bestDist = Infinity;

for (const f of flowers) {
if (f.growthStage !== undefined && f.growthStage !== GROWTH_STAGES.BLOOM) continue;

const t = frameCount * 0.01 + f.phase * 0.001;

const swayNoise = swayOn
? map(noise(t), 0, 1, -1, 1) * 4
: 0
const swayLean = swayNoise + partLean(f);

const totalSway = swayLean;

const flowerX = f.x + totalSway;
const flowerY = f.baseY - f.stemLen - liftOf(f);

const d = dist(px, py, flowerX, flowerY);
if (d < f.size * 1.5 && d < bestDist) {
bestDist = d;
best = f;
}
}

return best;
}

function handleGardenPointer(px, py) {
if (step !== "garden") return;

/* THE GARDENER IS ASKED FIRST, since they stand in front of the front row and
   a bloom behind them must not answer a tap that landed on a person. */
if (gardenerPatted(px, py)) return;

const tapped = findFlowerAt(px, py);
/* THE BUTTERFLIES ARE ASKED LAST, on empty ground only. They are drawn OVER
   everything, so by paint order they should win; but they move and a flower
   does not, and the flower is the point of the garden. */
if (!tapped && window.GardenLife && GardenLife.startle(px, py)) return;

/* THE SPARKLE FIRES ON ANY TAP THAT LANDS ON A FLOWER, before the card
   decides whether to open or close: the burst answers the finger, and
   whether the card is coming or going is a separate question. */
if (tapped) fireBurst(tapped.x + partLean(tapped),
                      tapped.baseY - tapped.stemLen - liftOf(tapped),
                      tapped.hue);

/* A SECOND PRESS ON THE SAME FLOWER PUTS THE CARD AWAY. It used to re-open it
   on the same bloom, so the only way to dismiss one was to find bare ground.
   `hoverSuppress` stops a mouse re-opening it on the very next frame, since
   the pointer is still over that bloom; it is released as soon as it moves. */
const shown = window.GardenSocial && GardenSocial.peekOpen && GardenSocial.peekOpen() &&
  GardenSocial.peekFor && GardenSocial.peekFor();
if (tapped && shown && shown.createdIndex === tapped.createdIndex) {
if (GardenSocial.peekClose) GardenSocial.peekClose();
hoveredFlower = null;
hoverSuppress = tapped;
return;
}

if (!tapped) {
hoveredFlower = null;
} else if (hoveredFlower && hoveredFlower.createdIndex === tapped.createdIndex && !(window.GardenSocial && GardenSocial.peekOpen && GardenSocial.peekOpen())) {
hoveredFlower = null;
} else {
hoveredFlower = tapped;
}

/* Tapping a bloom opens its likes and comments. The hover tooltip is left
   exactly as it was, since it answers a different question: the tooltip is
   what the flower SAYS, at a glance, and the panel is what other people have
   said back. Tapping empty ground closes the panel, which is the gesture
   anyone would try first.

   `roomKey` and `speciesList` are handed over here because the sketch
   declares them with `let` and `const`, so neither is on `window` for the
   social module to find. */
/* A TAP SHOWS THE SMALL CARD, not the whole panel: the sentence, who planted
   it, a heart and a comment count. Its comment button is what opens the
   panel. Where the bloom sits on the SCREEN is handed over, since only the
   sketch knows how the canvas is scaled. */
if (window.GardenSocial) {
if (tapped) {
showPeekFor(tapped);
hoveredFlower = null;
} else {
GardenSocial.close();
}
}
}

/* The one place the card is opened, so a hover and a press can never put it in
   different places or hand it different things. */
function showPeekFor(f) {
if (!window.GardenSocial || !f) return;
const sp = speciesList.find(x => x.id === f.species);
const rect = canvas.elt.getBoundingClientRect();
const sx = rect.width / width, sy = rect.height / height;
const headY = f.baseY - f.stemLen - liftOf(f);
const anchor = {
  x: rect.left + f.x * sx,
  top: rect.top + (headY - f.size * 1.3) * sy,
  bottom: rect.top + (headY + f.size * 1.1) * sy
};
/* A DEMO FLOWER IS FILED UNDER A DAY THAT DOES NOT EXIST. The panel keys a
   Supabase row on `day` plus `created_index`, and a like on an invented
   flower would otherwise write a row into the real day's bucket. The suffix
   costs nothing, keeps the card working so the gratitude can be read, and
   puts anything it ever does write somewhere obviously set apart. */
const sday = f.demo ? roomKey + "-demo" : roomKey;
if (GardenSocial.peek) GardenSocial.peek(f, { day: sday, meaning: sp ? sp.meaning : "", anchor });
else GardenSocial.open(f, { day: sday, meaning: sp ? sp.meaning : "" });
}

/* HOVERING A BLOOM OPENS THE SAME CARD A TAP DOES, and the closing rule is the
   personal garden's for the same reason: the card carries a heart and a
   comment button, so shutting it the moment the pointer leaves the bloom would
   put both out of reach. It stays while the pointer is over the bloom OR over
   the card, and closes a quarter of a second after leaving both. */
let peekHoverTimer = null;
let hoverSuppress = null;

function hoverPeekTick() {
if (isTouchDevice) return;
if (!window.GardenSocial || !GardenSocial.peekOpen) return;
const f = (hoveredFlower && hoveredFlower.gratitude) ? hoveredFlower : null;
if (f !== hoverSuppress) hoverSuppress = null;
if (f && !hoverSuppress) {
if (peekHoverTimer) { clearTimeout(peekHoverTimer); peekHoverTimer = null; }
const cur = GardenSocial.peekFor && GardenSocial.peekFor();
if (!cur || cur.createdIndex !== f.createdIndex) showPeekFor(f);
return;
}
const over = GardenSocial.peekOver && GardenSocial.peekOver();
if (!f && GardenSocial.peekOpen() && !over && !peekHoverTimer) {
peekHoverTimer = setTimeout(function () {
peekHoverTimer = null;
if (!(GardenSocial.peekOver && GardenSocial.peekOver()) && !hoveredFlower &&
    GardenSocial.peekClose) GardenSocial.peekClose();
}, 250);
}
}

function checkHover(px = mouseX, py = mouseY) {
let best = null;
let bestDist = Infinity;

for (const f of flowers) {
if (f.growthStage !== undefined && f.growthStage !== GROWTH_STAGES.BLOOM) continue;

const t = frameCount * 0.01 + f.phase * 0.001;

const swayNoise = swayOn
? map(noise(t), 0, 1, -1, 1) * 4
: 0
const swayLean = swayNoise + partLean(f);

const totalSway = swayLean;

const fx = f.x + totalSway;
const fy = f.baseY - f.stemLen - liftOf(f);

const d = dist(px, py, fx, fy);
if (d < f.size * 1.5 && d < bestDist) {
bestDist = d;
best = f;
}
}

hoveredFlower = best;
}

function drawCheckbox(x, y, checked, label, boxSize = 22) {
stroke("#0f5132");
noFill();
rect(x, y, boxSize, boxSize, 6);

if (checked) {
noStroke();
fill(224, 242, 255, 140);
rect(x + 2, y + 2, boxSize - 4, boxSize - 4, 5);

stroke("#0f5132");
strokeWeight(1.4);
const cx = x + boxSize / 2;
const cy = y + boxSize / 2;
line(cx - boxSize * 0.25, cy,
cx - boxSize * 0.05, cy + boxSize * 0.22);
line(cx - boxSize * 0.05, cy + boxSize * 0.22,
cx + boxSize * 0.30, cy - boxSize * 0.18);
}

noStroke();
fill("#0f5132");
textAlign(LEFT, CENTER);
textSize(14);
text(label, x + boxSize + 8, y + boxSize / 2);
}

function hitBox(box, px = mouseX, py = mouseY){
return (
px >= box.x &&
px <= box.x + box.w &&
py >= box.y &&
py <= box.y + box.h
);
}

// ---------------------------- SCENERY HELPER FUNCTIONS ----------------------------

function buildClouds(reset = false) {
const n = 4;
if (reset) clouds = [];
for (let i = 0; i < n; i++) {
clouds[i] = clouds[i] || {};
clouds[i].x = reset ? random(-180, width + 180) : (clouds[i].x ?? random(-180, width + 180));
clouds[i].y = random(height * 0.10, height * 0.30);
clouds[i].speed = random(0.25, 0.6);
clouds[i].size = random(70, 120);
}
}

/* ════════════════════════════════════ THE SCENE FOLLOWS THE VISITOR'S CLOCK
   Character for character the personal garden's, because the two sketches
   carry hand ported copies of the same painters and a sky that differed
   between them would read as two different days. `GardenDaylight` is one
   module at the v2 root for exactly that reason. **Edit one and edit the
   other**, which is the rule the growth sequence already carries. */
let SKY_FALLBACK = {
  skyTop: "#cfeef0", skyBot: "#f9ffff",
  back: "#a9d9cf", front: "#8fcfbe", fore: "#7ec4b4", ground: "#dff0e8",
  sunCore: [255, 220, 120], sunRay: [255, 210, 120],
  sunR: 60, sunX: 0.85, sunY: 0.18, sunAlpha: 1, rays: 1,
  cloud: "#ffffff",
  stars: 0, fold: 0, dark: 0, phase: "day"
};
function sky() {
  return (window.GardenDaylight && window.GardenDaylight.now()) || SKY_FALLBACK;
}

function drawSky() {
  const p = sky();
  const top = color(p.skyTop), bot = color(p.skyBot);
  for (let y = 0; y < height; y++) {
    const t = y / height;
    const c = lerpColor(top, bot, t);
    stroke(c);
    line(0, y, width, y);
  }
  drawStars(p);
}

/* Seeded and fixed, in the top 58 percent only, driven by the clock rather
   than by `frameCount`. The personal garden's own note has the reasoning. */
function drawStars(p) {
  if (p.stars <= 0.01) return;
  const n = Math.round(width / 26);
  const t = millis() / 1000;
  noStroke();
  for (let i = 0; i < n; i++) {
    const rx = (Math.sin(i * 12.9898) * 43758.5453) % 1;
    const ry = (Math.sin(i * 78.233) * 12345.6789) % 1;
    const x = Math.abs(rx) * width;
    const y = Math.abs(ry) * height * 0.58;
    const tw = 0.55 + 0.45 * Math.sin(t * 0.7 + i * 1.7);
    const r = 0.8 + Math.abs(rx) * 1.1;
    fill(255, 255, 245, 255 * p.stars * tw * 0.9);
    circle(x, y, r * 2);
  }
}

function drawSunGradient() {
  const p = sky();
  const sx = width * p.sunX;
  const sy = height * p.sunY;
  const R  = p.sunR;
  const co = p.sunCore, ry = p.sunRay;

  noStroke();
  const step = Math.max(2, R / 7.5);
  for (let r = R; r > 0; r -= step) {
    const a = map(r, R, 0, 0.15, 1) * p.sunAlpha;
    fill(co[0], co[1], co[2], 255 * a);
    circle(sx, sy, r * 2);
  }

  if (p.rays <= 0.02) return;
  stroke(ry[0], ry[1], ry[2], 120 * p.rays);
  for (let i = 0; i < 12; i++) {
    const a = i * 30;
    const x1 = sx + cos(a) * (R * 0.92);
    const y1 = sy + sin(a) * (R * 0.92);
    const x2 = sx + cos(a) * (R * 1.5);
    const y2 = sy + sin(a) * (R * 1.5);
    line(x1, y1, x2, y2);
  }
}

/* The hero's cloud, not three circles.
   index.html's hero draws a rounded bar with two circles sitting on it,
   asymmetric, and the gardens drew a symmetric trio, so the same page carried
   two different clouds. These are the hero's own proportions, averaged across
   its three sizes and taken relative to the bar's width W:

     bar     W wide, 0.269W tall, its top 0.19W down
     bump 1  0.433W across, at 0.138W from the left, flush with the top
     bump 2  0.314W across, at 0.456W from the left, 0.052W down

   `c.size` stays the centre circle diameter it always was, so the stored
   clouds do not change; W is 1.6 of it, which is the width the old trio
   spanned. The alpha is the hero's 0.9, not the old 205. */
/* ═══════════════════════════════════════════════════════════════════════════
   A CLOUD IS ONE OUTLINE, NOT A BAR WITH TWO CIRCLES ON IT

   It was a rounded rectangle and two discs, drawn as three separate fills at
   alpha 230, and the author's description of it was exact: "circle circle and
   ovals". Two faults, and the second is the one that made it unfixable by
   nudging the numbers.

   THE SILHOUETTE IS THE ORIGINAL ONE AND IT IS STAYING. Two redraws were
   tried, four descending bumps and then a tall centre with two shoulders,
   and the author's verdict on both was that the old cloud was better. It
   was: a bar with a big disc and a small one on it is the cloud everybody
   draws, and the numbers below are the original's, to the digit.

   WHAT WAS ACTUALLY WRONG WAS NEVER THE SHAPE, IT WAS THE SEAMS. The three
   pieces were filled SEPARATELY at alpha 230, so every place a disc crossed
   the bar came out a shade denser than the rest and the assembly was drawn
   in light: you could see the bar, and you could see two circles on it. The
   fix is this one path and a fully opaque fill, which is the author's own
   instruction. The shape nobody needed to change.

   AND THREE TRANSLUCENT FILLS OVERLAP INTO SEAMS. At alpha 230 every place a
   disc crossed the bar came out a shade denser, so the joins were drawn in
   light: the assembly was visible even when the silhouette was not. This is
   ONE path, filled once, so there is nothing to seam.

   THE SHAPE IS A UNION, COMPUTED, NOT A TRACED OUTLINE. A stadium bar along
   the bottom and four discs sitting on it; `cloudOutline` walks the width and
   takes the HIGHEST of the five at each step for the top edge and the bar's
   own underside for the bottom. Every disc's bottom is kept inside the bar
   (`cy + r <= 0.46`), which is what guarantees the union is one connected
   shape with no floating lump and no vertical cut at either end.

   EVERY NUMBER IS A FRACTION OF THE CLOUD'S WIDTH, and the figures are shared
   by all four places a cloud is drawn in this project: both gardens, the
   landing page's card panels, and the hero, which bakes this same outline
   into an SVG symbol because its clouds are markup rather than canvas. The
   box comes out 0.46 of the width tall, which is the 0.459 the old assembly
   measured, so nothing that positions a cloud had to move.
   ═══════════════════════════════════════════════════════════════════════ */
var CLOUD_BAR = [0, 1, 0.3245, 0.1345];
var CLOUD_BUMPS = [[0.3545, 0.2165, 0.2165], [0.613, 0.209, 0.157]];
function cloudOutline(W) {
  var x0 = CLOUD_BAR[0], x1 = CLOUD_BAR[1], bcy = CLOUD_BAR[2], br = CLOUD_BAR[3];
  var L = x0 + br, R = x1 - br, N = 44, i, pts = [];
  function barY(x, s) {
    var k = x < L ? x - L : (x > R ? x - R : 0);
    return bcy + s * Math.sqrt(Math.max(0, br * br - k * k));
  }
  function top(x) {
    var t = barY(x, -1), j, b, d;
    for (j = 0; j < CLOUD_BUMPS.length; j++) {
      b = CLOUD_BUMPS[j]; d = b[2] * b[2] - (x - b[0]) * (x - b[0]);
      if (d > 0) t = Math.min(t, b[1] - Math.sqrt(d));
    }
    return t;
  }
  for (i = 0; i <= N; i++) { var xa = x0 + (x1 - x0) * i / N; pts.push([xa * W, top(xa) * W]); }
  for (i = N; i >= 0; i--) { var xb = x0 + (x1 - x0) * i / N; pts.push([xb * W, barY(xb, 1) * W]); }
  return pts;
}

function drawClouds() {
noStroke();
const cc = color(sky().cloud || "#ffffff");
/* FULLY OPAQUE, ON THE AUTHOR'S INSTRUCTION. It was 230, which is what
   made the overlaps inside a cloud visible; opaque, plus the single path
   above, and a cloud is one solid shape. */
cc.setAlpha(255);
for (const c of clouds) {
c.x += c.speed;
if (c.x > width + 170) c.x = -170;

fill(cc);
const W = c.size * 1.6;
const x = c.x - W / 2, y = c.y - W * 0.22;
/* ONE SHAPE, ONE FILL. See `cloudOutline` above: three translucent
   fills used to overlap into visible seams along every join. */
const pts = cloudOutline(W);
beginShape();
for (let i = 0; i < pts.length; i++) vertex(x + pts[i][0], y + pts[i][1]);
endShape(CLOSE);
}
}

/* ------------------------------------------------------------- the gardener
   ONLY YOURS, AND ONLY BESIDE YOUR OWN FLOWER. Twenty gardeners standing in
   one meadow is a lobby rather than a garden, which is the conclusion the 3D
   exploration reached and wrote down: what is left of somebody who was here
   for a minute is their flower, not a figure of them.

   NO FLOWER, NO GARDENER. The build page's first screen says they "stand
   beside the flower you planted that day", so on a day you have not planted
   there is nothing for them to stand beside.

   They paint before `drawForegroundHill()`, so the hill buries their feet the
   way it buries a stem. */
/* EVERY GARDENER IN THE ROOM, not only yours, and this is the whole reason
   the look travels with the flower. It used to draw one figure, beside the
   one flower marked `isMyFlower`, because the room held nothing about anybody
   else; a shared garden where only you have a face is a private garden with
   strangers' flowers in it.
   WHOSE IS WHOSE IS NOT GUESSED: a figure is drawn only for a flower whose
   own record carries a look, so a bloom planted as a name or anonymously has
   nobody standing at it, which is exactly what those two choices mean. */
let gardenerHits = [];
/* TWENTY FIGURES IN ONE MEADOW IS A LOBBY, which is the conclusion the 3D
   exploration reached about the same question and for the same reason: what
   is left of somebody who was here for a minute is their flower, not a
   picture of them. The NEWEST are kept, since those are the people still
   about, and the rest stand as flowers alone. */
const MAX_GARDENERS = 6;
function sharedHillTop(x) {
  /* the SAME expression `drawForegroundHill` draws its edge with, lift and
     all, so the feet follow the ground rather than a guess at it */
  return height * 0.76 - noise(x * 0.004, 321.45) * 20;
}
function drawGardeners() {
  gardenerHits = [];
  if (!window.GardenGardener || !window.AvatarDraw) return;
  if (typeof window.drawSpeciesBloom !== "function") return;

  const withLook = flowers.filter(f => f.look && !f.anon);
  if (!withLook.length) return;
  /* NEWEST FIRST, then back into planting order so they paint left to right
     and a nearer figure is never drawn behind a further one. */
  withLook.sort((a, b) => (b.createdIndex || 0) - (a.createdIndex || 0));
  const shown = withLook.slice(0, MAX_GARDENERS)
    .sort((a, b) => (a.createdIndex || 0) - (b.createdIndex || 0));

  const h = Math.max(96, Math.min(Math.min(height * 0.19, width * 0.34), 180));
  const gap = h * 0.55;
  for (const f of shown) {
    /* BESIDE IT ON WHICHEVER SIDE HAS ROOM. Standing always to the left puts
       a gardener half off the screen whenever somebody's flower lands near
       the left edge, and a phone is 375 wide. */
    const gx = Math.max(gap, Math.min(width - gap,
      f.x < width / 2 ? f.x + gap : f.x - gap));
    const gy = sharedHillTop(gx) + h * 0.10;
    /* ONLY YOURS TAKES THE PAT. The clock is one for the whole page, so
       feeding it to every figure would wink the entire meadow at once. */
    window.GardenGardener.paintAt(drawingContext, f.look, gx, gy, h,
      f.isMyFlower ? window.GardenGardener.patNow() : null);
    /* WHERE THEY WERE DRAWN, kept so a tap can find them. The hit box is the
       BODY, not the whole 360 box: most of that box is clear margin above the
       flower, and a tap in empty sky two heads up should not pat anybody. */
    gardenerHits.push({ x: gx, y: gy, w: h * 0.42, h: h * 0.72, mine: !!f.isMyFlower });
  }
}
/* A PAT IS A TAP ON A GARDENER, and it is checked BEFORE the flowers, since
   a bloom behind them must not answer a tap that landed on a person. Anybody
   can be patted, not only your own: a garden where only your figure answers
   is a garden with one real person in it and five cardboard ones. */
function gardenerPatted(mx, my) {
  for (const g of gardenerHits) {
    if (Math.abs(mx - g.x) > g.w / 2) continue;
    if (my > g.y || my < g.y - g.h) continue;
    window.GardenGardener.pat();
    return true;
  }
  return false;
}

function drawForegroundHill() {
noStroke();

const baseY = height * 0.76;

const lift = 20;

fill(sky().fore);

beginShape();
for (let x = 0; x <= width + 20; x += 10) {
const bump = noise(x * 0.004, 321.45) * lift;
const y = baseY - bump;
vertex(x, y);
}
vertex(width + 20, height);
vertex(0, height);
endShape(CLOSE);

}

function drawHillsBack() {
noStroke();
fill(sky().back);
beginShape();
for (let x = 0; x <= width + 20; x += 10) {
vertex(x, height * 0.56 + noise(x * 0.002, 0.1) * 52);
}
vertex(width + 20, height);
vertex(0, height);
endShape(CLOSE);

}

function drawHillsFront() {
noStroke();
fill(sky().front);
beginShape();
for (let x = 0; x <= width + 20; x += 12) {
vertex(x, height * 0.66 + noise(x * 0.0025, 20.2) * 46);
}
vertex(width + 20, height);
vertex(0, height);
endShape(CLOSE);
}

function drawGround() {
noStroke();
const groundTop = height * 0.805;
fill(sky().ground);
rect(0, groundTop, width + 20, height - groundTop);
}

// ---------------------------- FLOWER BLOOM/LEAF DRAWING FUNCTIONS ----------------------------

/* ONE CONNECTED TULIP. It used to be three overlapping pieces, a notched
   crown on top, a round bowl under it and a pale oval over the middle, all
   slightly see through, so a darker band showed where the crown overlapped the
   bowl, the crown's sides stepped in from the bowl's, and the oval floated. It
   read as a flower in parts. Now: the back petals as one solid silhouette
   rising from the base to two outer tips, the front petal rising unbroken from
   the same base to the centre tip, and a soft highlight that follows the front
   petal. The same shapes in all seven copies. Extents barely moved (the centre
   tip is 0.06 Rt taller), and BLOOM_BOX and BLOOM_METRICS were re-measured. */
function drawTulipBloom(R, hue, sat, light) {
noStroke();
const Rt = R * 1.15;
fill(hue, sat, light - 7, 1);
beginShape();
vertex(Rt * 0, Rt * 0.8);
bezierVertex(Rt * -0.34, Rt * 0.8, Rt * -0.54, Rt * 0.58, Rt * -0.53, Rt * 0.24);
bezierVertex(Rt * -0.52, Rt * -0.08, Rt * -0.44, Rt * -0.4, Rt * -0.3, Rt * -0.62);
bezierVertex(Rt * -0.24, Rt * -0.5, Rt * -0.14, Rt * -0.4, Rt * 0, Rt * -0.36);
bezierVertex(Rt * 0.14, Rt * -0.4, Rt * 0.24, Rt * -0.5, Rt * 0.3, Rt * -0.62);
bezierVertex(Rt * 0.44, Rt * -0.4, Rt * 0.52, Rt * -0.08, Rt * 0.53, Rt * 0.24);
bezierVertex(Rt * 0.54, Rt * 0.58, Rt * 0.34, Rt * 0.8, Rt * 0, Rt * 0.8);
endShape(CLOSE);
fill(hue, sat, light, 1);
beginShape();
vertex(Rt * 0, Rt * 0.8);
bezierVertex(Rt * -0.26, Rt * 0.78, Rt * -0.4, Rt * 0.5, Rt * -0.38, Rt * 0.14);
bezierVertex(Rt * -0.36, Rt * -0.2, Rt * -0.2, Rt * -0.48, Rt * 0, Rt * -0.66);
bezierVertex(Rt * 0.2, Rt * -0.48, Rt * 0.36, Rt * -0.2, Rt * 0.38, Rt * 0.14);
bezierVertex(Rt * 0.4, Rt * 0.5, Rt * 0.26, Rt * 0.78, Rt * 0, Rt * 0.8);
endShape(CLOSE);
/* NO HIGHLIGHT on the tulip. It was the set's only translucent fill and its only asymmetric marking; see CLAUDE.md. */
}

function drawRoseBloom(R, hue, sat, light) {
push();
colorMode(HSL, 360, 100, 100, 1);
angleMode(DEGREES);
noStroke();

function petal(rotation, distance, w, h, sMod, lMod) {
push();
rotate(rotation);
translate(0, -distance);

fill(hue, sat * sMod, light + lMod, 1);

const width  = w;
const height = h;

beginShape();
vertex(0, 12);
bezierVertex(-width / 3.2, 5,
-width / 1.4, -height / 3.5,
-width / 4.5, -height * 0.75);
bezierVertex(-width / 12, -height * 0.82,
width / 12,  -height * 0.82,
width / 4.5, -height * 0.75);
bezierVertex(width / 1.4,  -height / 3.5,
width / 3.2,  5,
0,            12);
endShape(CLOSE);

pop();
}

const scaleAmount = R / 70;
push();
scale(scaleAmount, scaleAmount);

for (let i = 0; i < 8; i++) petal(i * 45, 35, 75, 44, 1.0, -10);
for (let i = 0; i < 8; i++) petal(i * 45 + 22.5, 26, 65, 38, 0.95, -5);
for (let i = 0; i < 6; i++) petal(i * 60 + 15, 18, 52, 32, 0.9, 0);
for (let i = 0; i < 5; i++) petal(i * 72 + 20, 11, 40, 26, 0.85, 5);
for (let i = 0; i < 5; i++) petal(i * 72 + 56, 6, 30, 22, 0.8, 10);

fill(hue, sat, light - 10); circle(0, 0, 24);
fill(hue, sat * 0.95, light - 5); circle(0, 0, 19);
fill(hue, sat * 0.9, light); circle(0, 0, 14);
fill(hue, sat * 0.85, light + 5); circle(0, 0, 9);
fill(hue, sat * 0.8, light + 10); circle(0, 0, 5);

pop();
pop();
}

function drawSunflowerBloom(R, hue, sat, light) {
noStroke();

const petals = 18;
const w = R * 0.45;
const h = R * 1.25;

for (let i = 0; i < petals; i++) {
push();
rotate(i * (360 / petals));
fill(hue, sat * 0.9, light + 12, 0.95);
ellipse(0, -R * 0.72, w, h);
pop();
}

fill(28, 45, 42);
circle(0, 0, R * 1.35);

fill(23, 40, 58);
circle(0, 0, R * 1.05);
}

/* =========================================================================
   PEONY and POPPY, which replaced the lotus and the sakura. The same two
   shapes as the personal garden's, in this sketch's own family. Edit one and
   edit the other, as with every other species here.

   THE PEONY IS THREE RINGS AND A PALE CENTRE: rounded petals rather than the
   daisy's sixteen narrow ones, each ring smaller, deeper and turned half a
   step, and a small warm middle, which is what separates it from the rose.
   THE POPPY IS FOUR PETALS AND A DARK EYE, which is the only four petalled
   bloom and the only near black centre in the set.
   ========================================================================= */
function drawPeonyBloom(R, hue, sat, light) {
  push();
  noStroke();
  const petal = (ang, d, w, h, s, l) => {
    push();
    rotate(ang);
    translate(0, -d);
    fill(hue, s, constrain(l, 18, 96), 1);
    ellipse(0, 0, w, h);
    pop();
  };
  /* TEN outer petals at 36 degrees, alternating length and tone. Two rings of
     five shared a start angle and left the bloom measurably lopsided. */
  for (let i = 0; i < 10; i++) {
    petal(i * 36, i % 2 ? R * 0.537 : R * 0.657, R * 0.388, i % 2 ? R * 0.627 : R * 0.686,
          i % 2 ? sat * 0.78 : sat * 0.62, i % 2 ? light + 8 : light + 16);
  }
  for (let i = 0; i < 6; i++) petal(i * 60 + 18, R * 0.299, R * 0.299, R * 0.478, sat * 0.92, light - 3);
  fill(48, 80, 86, 1);
  ellipse(0, 0, R * 0.27, R * 0.27);
  pop();
}

/* EIGHT PETALS, in two layers: four deep ones on the axes and four brighter
   ones turned 45 degrees over them. Four petals alone read as a cross with
   gaps in it; the second layer fills those gaps and is what makes it a
   flower rather than a symbol, and the two tones are what keep the layers
   apart when a sender re-colours the whole bloom. Geometry ported from the
   reference drawing: back d 0.475 of R, front 0.45, and a dark eye with its
   ribs and six stamen dots. */
/* HIBISCUS: five broad petals, a deep throat, and the stamen column at
   FULL botanical length, which is the one thing no other species in the
   set has. The throat is what names it at garden size and the column is
   what names it in the guide, where a bloom is drawn large. */
function drawHibiscusBloom(R, hue, sat, light) {
  push();
  noStroke();
  push();
  fill(hue, sat, light-2, 1);
  ellipse(R*0, R*-0.44, R*0.92, R*1.06);
  pop();
  push();
  rotate(72);
  fill(hue, sat, light-2, 1);
  ellipse(R*0, R*-0.44, R*0.92, R*1.06);
  pop();
  push();
  rotate(144);
  fill(hue, sat, light-2, 1);
  ellipse(R*0, R*-0.44, R*0.92, R*1.06);
  pop();
  push();
  rotate(216);
  fill(hue, sat, light-2, 1);
  ellipse(R*0, R*-0.44, R*0.92, R*1.06);
  pop();
  push();
  rotate(288);
  fill(hue, sat, light-2, 1);
  ellipse(R*0, R*-0.44, R*0.92, R*1.06);
  pop();
  push();
  fill(hue, sat+14, light-14, 1);
  ellipse(R*0, R*-0.45, R*0.045, R*0.7);
  pop();
  push();
  rotate(72);
  fill(hue, sat+14, light-14, 1);
  ellipse(R*0, R*-0.45, R*0.045, R*0.7);
  pop();
  push();
  rotate(144);
  fill(hue, sat+14, light-14, 1);
  ellipse(R*0, R*-0.45, R*0.045, R*0.7);
  pop();
  push();
  rotate(216);
  fill(hue, sat+14, light-14, 1);
  ellipse(R*0, R*-0.45, R*0.045, R*0.7);
  pop();
  push();
  rotate(288);
  fill(hue, sat+14, light-14, 1);
  ellipse(R*0, R*-0.45, R*0.045, R*0.7);
  pop();
  push();
  fill(hue, sat+16, light-24, 1);
  ellipse(R*0, R*0, R*0.58, R*0.58);
  pop();
  push();
  fill(hue, sat+22, light-34, 1);
  ellipse(R*0, R*0, R*0.32, R*0.32);
  pop();
  push();
  rotate(128);
  fill(hue, sat*0.42, light+24, 1);
  ellipse(R*0, R*-0.7, R*0.058, R*1.22);
  pop();
  push();
  rotate(128);
  fill(46, 74, 60, 1);
  ellipse(R*0.04, R*-0.95, R*0.085, R*0.085);
  pop();
  push();
  rotate(128);
  fill(46, 74, 60, 1);
  ellipse(R*-0.04, R*-1.03, R*0.085, R*0.085);
  pop();
  push();
  rotate(128);
  fill(46, 74, 60, 1);
  ellipse(R*0.04, R*-1.11, R*0.085, R*0.085);
  pop();
  push();
  rotate(128);
  fill(46, 74, 60, 1);
  ellipse(R*-0.04, R*-1.19, R*0.085, R*0.085);
  pop();
  push();
  rotate(128);
  fill(46, 74, 60, 1);
  ellipse(R*0, R*-1.26, R*0.085, R*0.085);
  pop();
  push();
  rotate(128);
  fill(hue, sat+18, light-30, 1);
  ellipse(R*0, R*-1.385, R*0.095, R*0.095);
  pop();
  push();
  rotate(128);
  fill(hue, sat+18, light-30, 1);
  ellipse(R*0.0713, R*-1.3332, R*0.095, R*0.095);
  pop();
  push();
  rotate(128);
  fill(hue, sat+18, light-30, 1);
  ellipse(R*0.0441, R*-1.2493, R*0.095, R*0.095);
  pop();
  push();
  rotate(128);
  fill(hue, sat+18, light-30, 1);
  ellipse(R*-0.0441, R*-1.2493, R*0.095, R*0.095);
  pop();
  push();
  rotate(128);
  fill(hue, sat+18, light-30, 1);
  ellipse(R*-0.0713, R*-1.3332, R*0.095, R*0.095);
  pop();
  pop();
}

function drawPoppyBloom(R, hue, sat, light) {
  push();
  noStroke();
  const petal = (ang, d, w, h, s, l) => {
    push();
    rotate(ang);
    translate(0, -d);
    fill(hue, min(100, s), constrain(l, 10, 96), 1);
    ellipse(0, 0, w, h);
    pop();
  };
  for (let i = 0; i < 4; i++) petal(i * 90,      R * 0.475, R * 0.675, R * 1.05, sat * 1.05, light - 13);
  for (let i = 0; i < 4; i++) petal(i * 90 + 45, R * 0.450, R * 0.650, R * 1.00, sat, light + (i % 2 ? -4 : 2));
  fill(hue, 34, 13, 1);
  ellipse(0, 0, R * 0.40, R * 0.50);
  fill(hue, 30, 27, 1);
  for (let i = -1; i < 2; i++) ellipse(0, R * 0.1125 * i, R * 0.275, R * 0.022);
  fill(hue, 40, 7, 1);
  for (let i = 0; i < 6; i++) {
    const a = i * 60 + 30;
    ellipse(sin(a) * R * 0.2875, -cos(a) * R * 0.2875, R * 0.043, R * 0.043);
  }
  pop();
}

function drawPeonyPreview(pg, R, hue, sat, light) {
  pg.push();
  pg.noStroke();
  const petal = (ang, d, w, h, s, l) => {
    pg.push();
    pg.rotate(ang);
    pg.translate(0, -d);
    pg.fill(hue, s, constrain(l, 18, 96), 1);
    pg.ellipse(0, 0, w, h);
    pg.pop();
  };
  /* TEN outer petals at 36 degrees, alternating length and tone. Two rings of
     five shared a start angle and left the bloom measurably lopsided. */
  for (let i = 0; i < 10; i++) {
    petal(i * 36, i % 2 ? R * 0.537 : R * 0.657, R * 0.388, i % 2 ? R * 0.627 : R * 0.686,
          i % 2 ? sat * 0.78 : sat * 0.62, i % 2 ? light + 8 : light + 16);
  }
  for (let i = 0; i < 6; i++) petal(i * 60 + 18, R * 0.299, R * 0.299, R * 0.478, sat * 0.92, light - 3);
  pg.fill(48, 80, 86, 1);
  pg.ellipse(0, 0, R * 0.27, R * 0.27);
  pg.pop();
}

function drawHibiscusPreview(pg, R, hue, sat, light) {
  pg.push();
  pg.noStroke();
  pg.push();
  pg.fill(hue, sat, light-2, 1);
  pg.ellipse(R*0, R*-0.44, R*0.92, R*1.06);
  pg.pop();
  pg.push();
  pg.rotate(72);
  pg.fill(hue, sat, light-2, 1);
  pg.ellipse(R*0, R*-0.44, R*0.92, R*1.06);
  pg.pop();
  pg.push();
  pg.rotate(144);
  pg.fill(hue, sat, light-2, 1);
  pg.ellipse(R*0, R*-0.44, R*0.92, R*1.06);
  pg.pop();
  pg.push();
  pg.rotate(216);
  pg.fill(hue, sat, light-2, 1);
  pg.ellipse(R*0, R*-0.44, R*0.92, R*1.06);
  pg.pop();
  pg.push();
  pg.rotate(288);
  pg.fill(hue, sat, light-2, 1);
  pg.ellipse(R*0, R*-0.44, R*0.92, R*1.06);
  pg.pop();
  pg.push();
  pg.fill(hue, sat+14, light-14, 1);
  pg.ellipse(R*0, R*-0.45, R*0.045, R*0.7);
  pg.pop();
  pg.push();
  pg.rotate(72);
  pg.fill(hue, sat+14, light-14, 1);
  pg.ellipse(R*0, R*-0.45, R*0.045, R*0.7);
  pg.pop();
  pg.push();
  pg.rotate(144);
  pg.fill(hue, sat+14, light-14, 1);
  pg.ellipse(R*0, R*-0.45, R*0.045, R*0.7);
  pg.pop();
  pg.push();
  pg.rotate(216);
  pg.fill(hue, sat+14, light-14, 1);
  pg.ellipse(R*0, R*-0.45, R*0.045, R*0.7);
  pg.pop();
  pg.push();
  pg.rotate(288);
  pg.fill(hue, sat+14, light-14, 1);
  pg.ellipse(R*0, R*-0.45, R*0.045, R*0.7);
  pg.pop();
  pg.push();
  pg.fill(hue, sat+16, light-24, 1);
  pg.ellipse(R*0, R*0, R*0.58, R*0.58);
  pg.pop();
  pg.push();
  pg.fill(hue, sat+22, light-34, 1);
  pg.ellipse(R*0, R*0, R*0.32, R*0.32);
  pg.pop();
  pg.push();
  pg.rotate(128);
  pg.fill(hue, sat*0.42, light+24, 1);
  pg.ellipse(R*0, R*-0.7, R*0.058, R*1.22);
  pg.pop();
  pg.push();
  pg.rotate(128);
  pg.fill(46, 74, 60, 1);
  pg.ellipse(R*0.04, R*-0.95, R*0.085, R*0.085);
  pg.pop();
  pg.push();
  pg.rotate(128);
  pg.fill(46, 74, 60, 1);
  pg.ellipse(R*-0.04, R*-1.03, R*0.085, R*0.085);
  pg.pop();
  pg.push();
  pg.rotate(128);
  pg.fill(46, 74, 60, 1);
  pg.ellipse(R*0.04, R*-1.11, R*0.085, R*0.085);
  pg.pop();
  pg.push();
  pg.rotate(128);
  pg.fill(46, 74, 60, 1);
  pg.ellipse(R*-0.04, R*-1.19, R*0.085, R*0.085);
  pg.pop();
  pg.push();
  pg.rotate(128);
  pg.fill(46, 74, 60, 1);
  pg.ellipse(R*0, R*-1.26, R*0.085, R*0.085);
  pg.pop();
  pg.push();
  pg.rotate(128);
  pg.fill(hue, sat+18, light-30, 1);
  pg.ellipse(R*0, R*-1.385, R*0.095, R*0.095);
  pg.pop();
  pg.push();
  pg.rotate(128);
  pg.fill(hue, sat+18, light-30, 1);
  pg.ellipse(R*0.0713, R*-1.3332, R*0.095, R*0.095);
  pg.pop();
  pg.push();
  pg.rotate(128);
  pg.fill(hue, sat+18, light-30, 1);
  pg.ellipse(R*0.0441, R*-1.2493, R*0.095, R*0.095);
  pg.pop();
  pg.push();
  pg.rotate(128);
  pg.fill(hue, sat+18, light-30, 1);
  pg.ellipse(R*-0.0441, R*-1.2493, R*0.095, R*0.095);
  pg.pop();
  pg.push();
  pg.rotate(128);
  pg.fill(hue, sat+18, light-30, 1);
  pg.ellipse(R*-0.0713, R*-1.3332, R*0.095, R*0.095);
  pg.pop();
  pg.pop();
}

function drawPoppyPreview(pg, R, hue, sat, light) {
  pg.push();
  pg.noStroke();
  const petal = (ang, d, w, h, s, l) => {
    pg.push();
    pg.rotate(ang);
    pg.translate(0, -d);
    pg.fill(hue, min(100, s), constrain(l, 10, 96), 1);
    pg.ellipse(0, 0, w, h);
    pg.pop();
  };
  for (let i = 0; i < 4; i++) petal(i * 90,      R * 0.475, R * 0.675, R * 1.05, sat * 1.05, light - 13);
  for (let i = 0; i < 4; i++) petal(i * 90 + 45, R * 0.450, R * 0.650, R * 1.00, sat, light + (i % 2 ? -4 : 2));
  pg.fill(hue, 34, 13, 1);
  pg.ellipse(0, 0, R * 0.40, R * 0.50);
  pg.fill(hue, 30, 27, 1);
  for (let i = -1; i < 2; i++) pg.ellipse(0, R * 0.1125 * i, R * 0.275, R * 0.022);
  pg.fill(hue, 40, 7, 1);
  for (let i = 0; i < 6; i++) {
    const a = i * 60 + 30;
    pg.ellipse(sin(a) * R * 0.2875, -cos(a) * R * 0.2875, R * 0.043, R * 0.043);
  }
  pg.pop();
}

function drawCherryBloom(R, hue, sat, light) {
noStroke();
const Rb = R * 1.7;

for (let i = 0; i < 5; i++) {
const angle = i * 72;
push();
rotate(angle);

fill(hue, sat * 0.8, light + 15, 0.85);
beginShape();
vertex(0, -Rb * 0.65);
bezierVertex(Rb * 0.28, -Rb * 0.52,
Rb * 0.40, -Rb * 0.20,
Rb * 0.28, 0);
bezierVertex(Rb * 0.18, Rb * 0.12,
0, Rb * 0.18,
-Rb * 0.18, Rb * 0.12);
bezierVertex(-Rb * 0.28, 0,
-Rb * 0.40, -Rb * 0.20,
-Rb * 0.28, -Rb * 0.52);
endShape(CLOSE);

pop();
}

fill(hue, sat * 0.6, light - 5);
circle(0, 0, Rb * 0.24);
}

function drawLilyBloom(R, hue, sat, light) {
noStroke();
const Rl = R * 1.08;
const petals = 6;

for (let i = 0; i < petals; i++) {
const a = i * 60;
push();
rotate(a);

fill(hue, sat * 0.85, light + 8, 0.9);
beginShape();
vertex(0, -Rl * 1.0);
bezierVertex(Rl * 0.30, -Rl * 0.72,
Rl * 0.42, -Rl * 0.30,
Rl * 0.22, Rl * 0.04);
bezierVertex(Rl * 0.12, Rl * 0.20,
0, Rl * 0.26,
-Rl * 0.12, Rl * 0.20);
bezierVertex(-Rl * 0.22, Rl * 0.04,
-Rl * 0.42, -Rl * 0.30,
-Rl * 0.30, -Rl * 0.72);
endShape(CLOSE);

pop();
}

fill(hue, sat * 0.65, light - 5);
circle(0, 0, Rl * 0.36);
fill(hue, sat * 0.45, light + 10);
circle(0, 0, Rl * 0.20);
}

function drawDaisyBloom(R, hue, sat, light) {
noStroke();

const petals = 16;
const cfg = speciesShapeCfg("daisy");
const Rd = R * 0.8;
const wBase = Rd * cfg.w;
const hBase = Rd * cfg.h;

for (let i = 0; i < petals; i++) {
const a = i * (360 / petals);
push();
rotate(a);

fill(hue, sat * 0.9, light + 10, 0.85);
ellipse(0, -Rd * 0.7, wBase, hBase);

pop();
}

fill(50, 80, 70);
circle(0, 0, Rd * 0.5);
fill(45, 70, 75);
circle(0, 0, Rd * 0.35);
}

// ===== LOTUS BLOOM =====
function drawLotusBloom(R, hue, sat, light) {
push();
noStroke();

let drawPetal = (x, y, scX, scY, rot, c) => {
push();
translate(x, y);
rotate(rot);
scale(scX, scY);
fill(c);
beginShape();
vertex(0, 0);
bezierVertex(R * 0.5, R * -0.5, R * 0.5, R * -1.5, 0, R * -2);
bezierVertex(-R * 0.5, R * -1.5, -R * 0.5, R * -0.5, 0, 0);
endShape(CLOSE);
pop();
};

let col = color(hue, sat, light, 0.8);

drawPetal(0, 0, 0.9, 1, 0, col);
drawPetal(0, 0, 0.9, 0.75, -50, col);
drawPetal(0, 0, 0.9, 0.75, 50, col);
drawPetal(0, 0, 0.9, 0.9, -30, col);
drawPetal(0, 0, 0.9, 0.9, 30, col);
drawPetal(0, 0, 0.9, 1, 0, col);
pop();
}

// ===== LAVENDER BLOOM =====
/* Phalaenopsis, face on. Three narrow sepals behind (one up, two down), two
   broad petals in front, and the lip at the bottom in a deeper tone. The lip is
   what makes it read as an orchid rather than a generic five petalled bloom.
   It is a CENTRED bloom, unlike the lotus it replaces, so it needs none of
   lotus's origin nudge or label offset. */
function drawOrchidBloom(R, hue, sat, light) {
noStroke();
const Ro = R * 1.28;
const lobe = (ang, len, wid, sa, li, al, pinch, oy, ox) => {
push();
translate(ox || 0, oy || 0);
rotate(ang + 90);
fill(hue, sa, li, al);
beginShape();
vertex(0, 0);
bezierVertex(wid, -len * (pinch || 0.22), wid, -len * 0.82, 0, -len);
bezierVertex(-wid, -len * 0.82, -wid, -len * (pinch || 0.22), 0, 0);
endShape(CLOSE);
pop();
};
lobe(-90, Ro * 0.97, Ro * 0.34, sat * 0.72, light + 13, 0.95, 0.34);
lobe(50, Ro * 0.96, Ro * 0.38, sat * 0.72, light + 13, 0.95, 0.40);
lobe(130, Ro * 0.96, Ro * 0.38, sat * 0.72, light + 13, 0.95, 0.40);
lobe(-22, Ro * 1.00, Ro * 0.66, sat * 0.80, light + 17, 1.00, 0.52);
lobe(-158, Ro * 1.00, Ro * 0.66, sat * 0.80, light + 17, 1.00, 0.52);
/* the centre, off the flat reference: the lip's side lobes are ONE
   horseshoe curling in round the column, drawn as a thick arc with
   round caps and a gap left at the top for the pale anther cap to
   sit in, with the midlobe flaring below */
push();
noFill();
stroke(hue, sat + 24, light - 26, 1);
strokeWeight(Ro * 0.10);
strokeCap(ROUND);
arc(0, Ro * 0.02, Ro * 0.31, Ro * 0.27, 316.00, 584.00);
pop();
fill(hue, sat + 24, light - 26, 1);
ellipse(0, Ro * 0.12, Ro * 0.09, Ro * 0.23);
ellipse(0, Ro * 0.25, Ro * 0.26, Ro * 0.18);
fill(hue, sat * 0.35, light + 27, 1);
ellipse(0, -Ro * 0.12, Ro * 0.15, Ro * 0.15);
}

/* Pompom chrysanthemum: concentric rings of short rounded petals, lightening
   inward so it reads as a ball rather than a disc. A chrysanthemum is in the
   same family as the daisy, so drawn as a single flat bloom the two tiles are
   the same picture twice; the pompom is what keeps them apart. */
function drawChrysanthBloom(R, hue, sat, light) {
noStroke();
const Rm = R * 1.12;
const rings = [
{ n: 18, r: 0.92, pw: 0.23, ph: 0.32, dl: -9, a: 0.95 },
{ n: 16, r: 0.70, pw: 0.21, ph: 0.29, dl: -3, a: 1 },
{ n: 12, r: 0.49, pw: 0.19, ph: 0.26, dl:  4, a: 1 },
{ n: 8,  r: 0.27, pw: 0.17, ph: 0.23, dl: 10, a: 1 }
];
for (let ri = 0; ri < rings.length; ri++) {
const ring = rings[ri];
for (let i = 0; i < ring.n; i++) {
push();
/* each ring is offset, or the petals line up into spokes */
rotate(i * (360 / ring.n) + ri * 11);
fill(hue, sat, light + ring.dl, ring.a);
ellipse(0, -Rm * ring.r, Rm * ring.pw, Rm * ring.ph);
pop();
}
}
fill(hue, sat * 0.6, light + 16, 1);
circle(0, 0, Rm * 0.14);
}

function drawLavenderBloom(h, hue, sat, light) {
push();
noStroke();

let levels = 8;
let spacing = (h / levels) * 1.15;

for (let i = 0; i < levels; i++) {
let t = i / (levels - 1);

let y = -10 - i * spacing;

let pWidth = lerp(14, 7, t);
let pHeight = pWidth * 1.6;
let xOffset = lerp(7, 2, t);

let baseLight = lerp(light - 10, light + 10, t);

fill(hue, sat, baseLight - 5, 0.9);
push();
translate(-xOffset, y);
rotate(-40);
ellipse(0, 0, pWidth, pHeight);
pop();

fill(hue, sat, baseLight - 2, 0.9);
push();
translate(xOffset, y);
rotate(40);
ellipse(0, 0, pWidth, pHeight);
pop();

if (i < levels - 1) {
fill(hue, sat - 5, baseLight + 5, 0.8);
push();
translate(0, y - spacing * 0.45);
ellipse(0, 0, pWidth * 0.65, pHeight * 0.85);
pop();
}

if (i === levels - 1) {
fill(hue, sat + 5, light + 15);
ellipse(0, y - 10, 6, 11);
}
}

pop();
}

/* ONE soft shadow for the whole flower.

   The garden's ground runs #a9d9cf, #8fcfbe and #7ec4b4, all pale teals, and
   the planter picks the hue freely, so a pale teal or pale blue bloom sat on
   that ground at almost no contrast and disappeared into the grass. A shadow
   works whatever hue is chosen, where an outline or a floor on lightness
   would fight the choice the person just made.

   The first version set drawingContext.shadow* and let EVERY PETAL cast one.
   That reads as petal by petal shading rather than as a flower standing on
   grass, because a petal's shadow falls on the petals around it. Canvas has
   no way to shadow a group of shapes as one, and an exact silhouette would
   mean rendering the bloom to an offscreen buffer, which these sketches
   cannot do: the species functions draw through p5's globals, and the only
   parallel families that take a buffer are the PREVIEW ones, which are
   separate copies and would put a different flower's outline under the
   flower actually drawn.

   So it is one ellipse, per bloom, sized from each species' MEASURED painted
   extent. It is drawn far off canvas and brought back purely as its own
   shadow, which is what makes it a single soft shape with one alpha and no
   seams anywhere.

   BLOOM_BOX is [centre y, half width, half height] as multiples of R,
   measured by rendering each species alone and reading back its painted
   bounding box. Lotus and lavender grow UPWARD from an origin that
   bloomOriginNudge pushes down, which is why their centre y is negative and
   why a shadow centred on the origin would have sat below the flower.
*/
var BLOOM_BOX = {
  /* RE-MEASURED, by painting each species alone through `drawBloom` at R 60
     and reading back its bounding box, in both gardens, which agree exactly.
     The old figures ran about 8 percent large and 0.05 R low across the set,
     and two were plainly wrong: the lotus sat 0.08 R lower than its petals
     and 0.08 R wider, and the lavender was recorded at 0.48 R wide for a spike
     that paints 0.26, so it wore a halo nearly twice its own width. Re-measure
     if any species' drawing changes. */
  tulip:     [ 0.08, 0.61, 0.84],   /* re-measured for the connected tulip */
  rose:      [ 0.00, 1.00, 1.00],
  sunflower: [ 0.00, 1.32, 1.35],
  sakura:    [-0.06, 1.05, 1.05],
  /* MEASURED at R 100. The widest thing in the set at 1.13 R, and all of the
     extra is the stamen column: the petals stop at 0.97. */
  hibiscus:  [-0.03, 1.13, 0.95],
  peony:     [-0.08, 0.96, 0.92],  /* measured: the ruffled ring is not symmetric */
  poppy:     [ 0.00, 1.00, 1.00],
  lily:      [ 0.00, 0.94, 1.08],
  daisy:     [ 0.00, 1.00, 1.00],
  lotus:     [-1.00, 1.15, 1.00],
  lavender:  [-0.97, 0.26, 0.96],
  orchid:    [-0.14, 1.21, 1.10],
  chrysanth: [ 0.00, 1.19, 1.21]
};

/* HALO_BOX is the ellipse that best FITS each silhouette, which is not the
   box that bounds it. BLOOM_BOX above is the true painted extent and stays
   that way; the halo is the only thing that reads this.

   THE PEONY IS WHY. Its ruffled outline reaches 0.96 R at its longest petals
   and stops at 0.61 R between them, so an ellipse sized to the bounding box
   sat 15 percent outside the flower in those gaps and showed there as a dark
   patch. Fitting the ellipse to the outline by least squares over 720
   directions puts it between the notches and the tips instead, which is what
   a shadow of that flower would actually be.

   THE LAVENDER HAD THE SAME FAULT THE OTHER WAY. It is a spike, so its
   bounding box is mostly empty air either side of it and the halo was nearly
   twice the width of anything it was under.

   Measured, not chosen: every figure is BLOOM_BOX times that species' own
   fitted shrink, and the shrink is capped at 1 so no halo grew. A solid
   bloom barely moves (rose 0.99, tulip 1.00, daisy 0.96) and a notched or
   thin one tightens (peony 0.86, lily 0.94 by 0.81, lavender 0.67 wide).
   Re-measure with the silhouette fit if any species' drawing changes. */
var HALO_BOX = {
  tulip:     [ 0.08, 0.61, 0.83],
  rose:      [ 0.00, 0.99, 1.00],
  sunflower: [ 0.00, 1.15, 1.16],
  sakura:    [-0.06, 0.99, 0.99],
  /* SIZED TO THE PETALS, NOT THE COLUMN: 0.74 at the notch, 0.98 at the tip,
     0.89 between them, measured over 720 directions with the column's sector
     skipped. An ellipse covering the column would be the lavender's fog. */
  hibiscus:  [ 0.00, 0.89, 0.89],
  peony:     [-0.08, 0.68, 0.68],   /* sized to its NOTCH, not its tips */
  poppy:     [ 0.00, 0.90, 0.90],
  lily:      [ 0.00, 0.88, 0.87],
  daisy:     [ 0.00, 0.96, 0.96],
  lotus:     [-1.00, 1.05, 0.83],
  lavender:  [-0.97, 0.24, 0.96],
  orchid:    [-0.14, 1.20, 1.05],
  chrysanth: [ 0.00, 1.05, 1.13]
};

/* A BLOOM CASTS NO SHADOW ON THE SKY, and that is the whole of this.

   The halo exists because a pale bloom on the pale teal ground can vanish
   into it: swept over every species at every hue the planter can pick, the
   worst case against the grass is 1.00, which is invisible. Against the SKY
   the same sweep never falls below 1.26, because the sky runs #cfeef0 to
   #f9ffff and every bloom is darker than that. So up there the halo buys
   nothing, and it costs plenty: dark teal fog reads far louder on near white
   than it does on mid teal grass, which is what a tall flower's bloom looked
   like against the sky.

   It is also what a shadow IS. A flower casts one on the ground it stands
   on, not on the air behind it.

   So the strength is how much of the bloom actually overlaps the ground,
   ramped rather than switched, or a bloom drifting across the skyline would
   pop. The line is the BACK hill's own edge at this bloom's x, the same
   expression drawHillsBack draws, since that is the highest ground edge on
   the page and everything above it is sky whatever layer the flower is in.

   IT READS THE LIVE TRANSFORM for the same reason bloomShadow does: the
   opening scales the bloom, so its extent on the canvas is not R alone. */
function groundK(ctx, R, box) {
  var tf = ctx.getTransform(), dens = pixelDensity();
  var sc = Math.sqrt(tf.a * tf.a + tf.b * tf.b) / dens;
  var ox = tf.e / dens, oy = tf.f / dens;
  var top = oy + (box[0] - box[2]) * R * sc;
  var bot = oy + (box[0] + box[2]) * R * sc;
  if (!(bot > top)) return 0;
  var ground = height * 0.56 + noise(ox * 0.002, 0.1) * 52;
  return Math.max(0, Math.min(1, (bot - ground) / (bot - top)));
}

/* A little smaller than the bloom, so the flower overhangs its own shadow
   rather than sitting inside a dark halo the same size as itself. */
var SHADOW_FIT = 0.82;

function bloomShadow(f, R, alphaK) {
  var k = (alphaK === undefined) ? 1 : alphaK;
  if (k <= 0) return;
  var box = HALO_BOX[f.species] || HALO_BOX.daisy;
  var ctx = drawingContext;
  var rx = box[1] * R * SHADOW_FIT;
  var ry = box[2] * R * SHADOW_FIT;
  if (!(rx > 0 && ry > 0)) return;

  /* A RADIAL GRADIENT, NOT THE CANVAS SHADOW API. The halo used to be an
     ellipse drawn 6000 units off to the right and dragged back as its own
     shadow, with the offset and blur converted by hand from the transform.
     That arithmetic was right and it still came out wrong on an iPhone:
     WebKit handles canvas shadow offsets and blur differently from Chrome
     under a scaled context, and an offset of 18000 device pixels at a pixel
     density of 3 is exactly where engines disagree. A gradient is drawn in
     the current transform like any other shape, so it lands in the same
     place, at the same softness, in every browser, and it costs less.

     WHAT READ AS HARSH WAS THE REACH, NOT THE DARKNESS AT THE RIM. The old
     halo darkened the ground by 15 out of 255 and was STILL doing it 24px
     out from the petals of a 46px bloom, which is a disc drawn around the
     flower rather than something the flower is standing on. Sampled just
     outside the petals at 2, 6, 10, 16, 24 and 34px, a pale daisy now
     darkens the ground by 7.8, 3, 0, 0, 0 and 0, against that flat 15 at
     every one of them: about half as dark where it is seen at all, and gone
     within 10px instead of carrying on past 34.

     THREE THINGS DO THAT, and the first two are what matter. There is NO
     FLAT CORE any more: a constant alpha out to (rx - blur) ended on a
     visible rim, and that rim is the edge that read as hard. The fit is
     0.82 rather than 0.90, so the strong part of the gradient no longer
     reaches the full width of the painted box and cannot show through the
     gaps between petals. The alpha is 0.15.

     TIGHTENING THE FIT FURTHER IS THE WRONG LEVER, and the sweep is worth
     keeping because it looks like the obvious next step. From 0.82 down to
     0.74 the rim a pale daisy casts falls 7.8, 5.7, 4.7, 3.7 and the
     sunflower's falls 4, 1.7, 0, 0, so the round blooms lose the halo
     altogether well before a notched one loses its overhang. At 0.70 it
     ended inside the petals and did nothing whatever: the pixel just outside
     them measured identical with it on and off, which is the feature
     switched off rather than softened. It has to reach a little PAST the
     bloom or it is not lifting anything off the grass.

     THE PEONY STILL SHOWS A HALO IN ITS NOTCHES, and that is a silhouette
     property rather than a size one, which is why the sweep above cannot
     fix it. Its outline is ruffled, so measured from its own centre the
     petals stop at 29px in two places and at 46px in another, while the
     ellipse is sized to the box the longest petals set. In those gaps the
     halo reads 13.5 at 12px out where the daisy's is already 0. Over the
     same sweep it only goes 13.5, 11.5, 10.7, 9.7, so it costs every other
     species its rim to buy almost nothing here. It is left alone: it is
     still short of the old halo, which was 15 at 24px on every species at
     every angle. A per species halo shape is the fix if it ever matters.

     CENTRING WAS NEVER THE FAULT, and it was measured rather than assumed.
     Every species' BLOOM_BOX matches its painted box exactly, and the
     rendered halo's midpoint sits within half a pixel of that box's centre
     on all ten. Only the reach moved. */
  /* THE SOFT EDGE IS A FRACTION OF THE HALO, NOT OF R, and the lavender is
     what proved it. The gradient is drawn inside a scale(1, ry / rx), so a
     blur given in x is multiplied by the aspect ratio in y. The lavender's
     halo is 6px wide and 36 tall, an aspect of 5.7, so a 15.6px blur became
     88px vertically: a 124px tall fog around a 44px spike. At 0.43 of rx the
     whole ellipse simply grows by 43 percent in both axes, so the soft edge
     is proportional to the shape rather than to the canvas. A round bloom is
     unchanged, the daisy's blur measuring 15.57 against the old 15.64. */
  var blur = rx * 0.43;
  var outer = rx + blur;
  var a = 0.15 * k * groundK(ctx, R, box);
  if (!(a > 0)) return;
  var ink = "rgba(18,62,56,";
  ctx.save();
  ctx.translate(0, box[0] * R);
  ctx.scale(1, ry / rx);
  var g = ctx.createRadialGradient(0, 0, 0, 0, 0, outer);
  g.addColorStop(0.00, ink + a.toFixed(3) + ")");
  g.addColorStop(0.60, ink + (a * 0.88).toFixed(3) + ")");
  g.addColorStop(0.80, ink + (a * 0.62).toFixed(3) + ")");
  g.addColorStop(1.00, ink + "0)");
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(0, 0, outer, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}
/* `shadowK` scales the drop shadow, 0 for none. A growing bloom passes a
   ramp so the shadow arrives with the flower rather than appearing whole on
   one frame. Everything else leaves it out and gets the full shadow. */
/* A FLOWER CLOSES AT NIGHT (NYCTINASTY). The personal garden's own note has
   the full reasoning; the short of it is that this is a TRANSFORM around the
   dispatch rather than a drawing change, because folding each species
   properly would mean editing twelve blooms in seven places. Narrower than it
   is shorter, 0.58 against 0.86, because that is what closing looks like, and
   the shadow is INSIDE the scale because `bloomShadow` reads the live
   transform and a shut flower must not sit on an open flower's halo.
   **Identical in both gardens. Edit one and edit the other.** */
function drawBloom(f, shadowK) {
colorMode(HSL, 360, 100, 100, 1);
noStroke();

const R     = f.size;
const hue   = f.hue;
const sat   = f.sat;
const light = f.light;

const fold = sky().fold;
const folded = fold > 0.01;
if (folded) {
  push();
  /* UNIFORM, PLUS A NOD. Uneven scaling read as a squashed drawing rather
     than a shut flower; the personal garden's note has the reasoning.
     **Identical in both. Edit one and edit the other.** */
  scale(1 - 0.30 * fold);
  rotate(6 * fold);
}

bloomShadow(f, R, shadowK);

if (f.species === "tulip") {
drawTulipBloom(R, hue, sat, light);
} else if (f.species === "rose") {
drawRoseBloom(R, hue, sat, light);
} else if (f.species === "sunflower") {
drawSunflowerBloom(R, hue, sat, light);
} else if (f.species === "chrysanth") {
drawChrysanthBloom(R, hue, sat, light);
} else if (f.species === "orchid") {
drawOrchidBloom(R, hue, sat, light);
} else if (f.species === "hibiscus") {
  drawHibiscusBloom(R, hue, sat, light);
} else if (f.species === "peony") {
drawPeonyBloom(R, hue, sat, light);
} else if (f.species === "poppy") {
drawPoppyBloom(R, hue, sat, light);
} else if (f.species === "sakura") {
drawCherryBloom(R, hue, sat, light);
} else if (f.species === "lily") {
drawLilyBloom(R, hue, sat, light);
} else if (f.species === "lotus"){
drawLotusBloom(R, hue, sat, light);
} else if (f.species === "lavender"){
drawLavenderBloom(R * 1.5, hue, sat, light);
} else {
drawDaisyBloom(R, hue, sat, light);
}

/* THE FOLD ENDS HERE, BEFORE THE LABEL, and that is not a detail. This
   garden draws the planter's NAME inside `drawBloom`, unlike the personal
   one, so a `pop()` left at the end of the function would squash somebody's
   username to 58 percent of its width every night. The scale belongs to the
   petals and to nothing else. */
if (folded) pop();

const scaleFactor = (width < 720 ? gardenScale : 1);
const labelSize = max(11, 16 * scaleFactor);

const maxChars = width < 720 ? 9 : 11;
const lines = labelLines(f, maxChars);
/* The STACK is centred on the bloom, not hung from its middle: with two
   lines the pair straddles `labelY` by half a line each way, so a one line
   and a two line label sit on the same centre. */
const lineH = labelSize * 0.92;
const lineOff = (lines.length - 1) * lineH / 2;

textAlign(CENTER, CENTER);
textSize(labelSize);
noStroke();

const labelY = (f.species === "lotus")    ? -f.size * 0.6
             : (f.species === "lavender") ? -(10 + f.size * 0.75)
             : 0;

const outlineSat   = sat * 0.85;
const outlineLight = light - 20;

const o = 1 * scaleFactor;

for (let li = 0; li < lines.length; li++) {
  const ln = lines[li];
  const ly = labelY - lineOff + li * lineH;
  fill(hue, outlineSat, outlineLight, 0.85);
  text(ln, -o, ly);      text(ln,  o, ly);
  text(ln,  0, ly - o);  text(ln,  0, ly + o);
  text(ln, -o, ly - o);  text(ln,  o, ly - o);
  text(ln, -o, ly + o);  text(ln,  o, ly + o);
  fill(0, 0, 100);
  text(ln, 0, ly);
}

colorMode(RGB);
}

function drawLeafOnStem(
x0, y0,
c1x, c1y,
c2x, c2y,
x3, y3,
t, side, len
) {
const px = bezierPoint(x0, c1x, c2x, x3, t);
const py = bezierPoint(y0, c1y, c2y, y3, t);
const tx = bezierTangent(x0, c1x, c2x, x3, t);
const ty = bezierTangent(y0, c1y, c2y, y3, t);

const stemAngle = atan2(ty, tx);

const flareDeg = 55;
const angle = stemAngle + side * flareDeg;

const scaleFactor = (width < 720 ? gardenScale : 1);

push();
translate(px, py);
rotate(angle);

const w = len * scaleFactor;
const h = len * 0.45 * scaleFactor;

noStroke();
fill(120, 210, 90);

beginShape();
vertex(0, 0);
quadraticVertex(w * 0.15, -h * 0.06,
w * 0.40, -h * 0.30);
quadraticVertex(w * 0.80, -h * 0.55,
w,        -h * 0.05);
quadraticVertex(w * 0.82,  h * 0.22,
w * 0.35,  h * 0.16);
quadraticVertex(w * 0.10,  h * 0.04,
0, 0);
endShape(CLOSE);

stroke(70, 150, 85);
strokeWeight(1.3 * scaleFactor);
line(0, 0, w * 0.9, 0);

pop();
}

/* `lenK` is how far the pair has unfolded, 1 when finished, and `tAt` is
   where on the curve they sit. Both are optional: every finished flower
   calls this with neither and gets exactly what it always got. A growing one
   passes both, because on a half risen stem the attachment point is at a
   different PARAMETER even though it is at the same HEIGHT. */
function drawLeavesOnStem(x0, y0, c1x, c1y, c2x, c2y, x3, y3, lenK, tAt) {
const tAttach = (tAt === undefined) ? LEAF_T : tAt;
const baseLen = 32;
const k = (lenK === undefined) ? 1 : lenK;
if (k <= 0) return;

const scaleFactor = (width < 720 ? gardenScale : 1);
const len = baseLen * scaleFactor * k;

drawLeafOnStem(x0, y0, c1x, c1y, c2x, c2y, x3, y3, tAttach, -1, len);
drawLeafOnStem(x0, y0, c1x, c1y, c2x, c2y, x3, y3, tAttach,  1, len);
}

function drawFlowerStemAndLeaves(f) {
const scaleFactor = (width < 720 ? gardenScale : 1);

const t = frameCount * 0.01 + f.phase * 0.001;

const swayNoise = swayOn
? map(noise(t), 0, 1, -1, 1) * 4
: 0
const swayLean = swayNoise + partLean(f);

const totalSway = swayLean;

stroke(40, 120, 90);
strokeWeight(max(2, (f.size / 40) * 3) * scaleFactor);
noFill();

const c1x = 10;
const c1y = -stemOf(f) * 0.4;
const c2x = -6;
const c2y = -stemOf(f) * 0.7;
const x3  = totalSway;
const y3  = -stemOf(f);

bezier(0, 0, c1x, c1y, c2x, c2y, x3, y3);
drawLeavesOnStem(0, 0, c1x, c1y, c2x, c2y, x3, y3);
}

function drawFlowerBloom(f) {
const t = frameCount * 0.01 + f.phase * 0.001;

const swayNoise = swayOn
? map(noise(t), 0, 1, -1, 1) * 4
: 0
const swayLean = swayNoise + partLean(f);

const totalSway = swayLean;

push();
translate(totalSway, -stemOf(f));
drawBloom(f);
pop();
}

// ---------------------------- GROWTH ANIMATION FUNCTIONS ----------------------------

function updateGrowthStage(f) {
if (f.growthStartTime === undefined || f.growthStartTime === 0) {
f.growthStage = GROWTH_STAGES.BLOOM;
return;
}
const elapsed = millis() - f.growthStartTime;
/* The same two figures the drawing uses, or a flower would be handed to the
   bloom pass while it is still opening and jump to full size. */
if (elapsed < GROW_RISE) f.growthStage = GROWTH_STAGES.BUD;
else if (elapsed < GROW_RISE + GROW_OPEN) f.growthStage = GROWTH_STAGES.STEM;
else f.growthStage = GROWTH_STAGES.BLOOM;
}

/* GROWING, in two stages that lead into each other rather than cutting.

   It was a green ellipse on a stub for two seconds, then a longer stem with a
   slightly bigger green ellipse for three, and then the finished bloom at full
   size in a single frame: three pictures rather than one thing growing.

   Now the stem rises the whole way with a real BUD riding its tip, the bud
   ripens from leaf green to the flower's own colour as it climbs, and then it
   OPENS, the bloom scaling up out of it while the bud shrinks away behind.

   THE TIMINGS AND THE SHAPES ARE THE SAME IN BOTH GARDENS, and they are
   written out in each rather than shared, like the seven copies of the flower
   maths, because the drawing goes through p5's globals. **Edit one and edit
   the other.** */
const GROW_RISE = 3400;   /* stem from nothing to full, bud on the tip */
const GROW_OPEN = 1700;   /* the bud opens into the bloom */

function growEase(t) { return 1 - Math.pow(1 - t, 3); }

/* THE LEAVES. They used to arrive in a single frame at the very end, because
   nothing drew them until growth was over and `drawFlowerStemAndLeaves` took
   over, so a finished flower simply had leaves that the growing one never
   had. They now unfold while the stem is still climbing.

   `LEAF_T` is where they attach along the stem's curve and has always been
   0.60. `LEAF_FRAC` is what that means as a fraction of the stem's HEIGHT,
   and the two are not the same number. It is `bezierPoint(0, 0.4, 0.7, 1,
   0.60)`, which is 0.6336, and it does not depend on how long the stem is:
   the rising stem is the finished one with every control point scaled by the
   same amount, so those 0.4 and 0.7 are constants.

   That is what lets a leaf STAY WHERE IT CAME OUT while the stem goes on
   growing past it, which is what a plant does. Drawn at a fixed parameter
   instead, the leaves slide up the stem with the tip. */
const LEAF_T = 0.60;
const LEAF_FRAC = 0.6336;   /* bezierPoint(0, 0.4, 0.7, 1, LEAF_T) */
/* The moment the tip first reaches that height, inverting `growEase`. */
const LEAF_AT = GROW_RISE * (1 - Math.cbrt(1 - LEAF_FRAC));

/* THE LEAVES FINISH WITH THE BLOOM, not before it. They used to unfold over
   900ms and then sit at full size for the remaining three seconds, so the
   one thing still visibly growing while the flower opened was the flower,
   and the leaves read as having been dropped in and stopped. They now run
   from the moment they appear all the way to the end of the whole sequence.

   `leafEase` is a smoothstep, NOT the cubic ease-out the stem uses.
   `growEase` is 0.93 of the way done by the time the bloom starts opening,
   which over a four second ramp is the same early finish in a slower dress.
   A smoothstep is 0.63 there, so a third of the growth is still to come
   while the petals open, and it leaves and arrives gently, which is what
   lets them start from nothing without reading as a pop. */
function leafEase(t) { return t * t * (3 - 2 * t); }
function leafGrowth(elapsed) {
  const span = GROW_RISE + GROW_OPEN - LEAF_AT;
  return leafEase(constrain((elapsed - LEAF_AT) / span, 0, 1));
}

/* Which PARAMETER on the current curve sits at a given fraction of the
   finished stem's height. Bisection, since the cubic has no tidy inverse and
   eighteen halvings put it well inside a pixel. */
function stemParamAtFrac(frac) {
  if (frac >= 1) return 1;
  if (frac <= 0) return 0;
  let lo = 0, hi = 1;
  for (let i = 0; i < 18; i++) {
    const mid = (lo + hi) * 0.5;
    if (bezierPoint(0, 0.4, 0.7, 1, mid) < frac) lo = mid; else hi = mid;
  }
  return (lo + hi) * 0.5;
}

/* A closed bud: a teardrop with two sepals at its foot and one seam down it,
   drawn around the origin so the caller only has to stand at the stem's tip.

   `colorMode` is set INSIDE, because the growth pass runs in RGB (the stems
   are `stroke(40, 120, 90)`) while a flower's own colour is HSL, and lerping
   between the two needs them in one space. p5's push saves the mode. */
/* The shorter of the two ways round a 360 degree wheel. See the note in
   `drawBudShape`. Identical in both gardens. */
function shortHue(from, to, t) {
  const d = ((to - from + 540) % 360) - 180;
  return (from + d * t + 360) % 360;
}

function drawBudShape(f, r, ripe) {
  const w = r * 0.60;
  push();
  colorMode(HSL, 360, 100, 100, 1);
  noStroke();
  /* Sepals first, so the bud sits in front of them. */
  fill(122, 34, 38);
  ellipse(-w * 0.62, r * 0.42, w * 1.0, r * 0.62);
  ellipse(w * 0.62, r * 0.42, w * 1.0, r * 0.62);
  /* A BUD RIPENS THE SHORT WAY ROUND THE WHEEL, and `lerpColor` does not.
     It moves every component in a straight line, so a green bud at hue 112
     ripening into a rose at 350 was walked through 231 on the way: the bud
     came out PURPLE on every warm flower, which is the one thing a red rose
     bud must not be. Taking the shorter arc sends it 112 to 51 to 350, down
     through yellow green and orange, which is how a bud actually colours up.
     Saturation and lightness are straight lines; only hue is an angle. */
  const skin = color(shortHue(112, f.hue, ripe),
                     lerp(36, f.sat, ripe),
                     lerp(50, f.light, ripe));
  fill(skin);
  beginShape();
  vertex(0, -r);
  bezierVertex(w * 1.06, -r * 0.44, w * 0.94, r * 0.52, 0, r * 0.64);
  bezierVertex(-w * 0.94, r * 0.52, -w * 1.06, -r * 0.44, 0, -r);
  endShape(CLOSE);
  /* One seam, so it reads as wrapped rather than as a leaf. */
  noFill();
  stroke(hue(skin), saturation(skin), max(0, lightness(skin) - 14), 0.65);
  strokeWeight(max(1, r * 0.1));
  bezier(0, -r * 0.82, w * 0.42, -r * 0.3, w * 0.34, r * 0.2, 0, r * 0.5);
  pop();
}

function drawFlowerWithGrowth(f) {
  const elapsed = millis() - f.growthStartTime;
  const scaleFactor = (width < 720 ? gardenScale : 1);
  if (elapsed >= GROW_RISE + GROW_OPEN) { drawFlowerStemAndLeaves(f); return; }

  const budR = max(7, f.size * 0.34 * scaleFactor);
  const weight = max(2, (f.size / 40) * 3) * scaleFactor;

  if (elapsed < GROW_RISE) {
    /* RISING. The stem EASES OUT, so it leaves the ground quickly and slows as
       it arrives, which is what reads as growing rather than as a line being
       extended at a constant rate. */
    const p = growEase(elapsed / GROW_RISE);
    const len = f.stemLen * p;
    push();
    stroke(40, 120, 90);
    strokeWeight(weight);
    noFill();
    bezier(0, 0, 10 * p, -len * 0.4, -6 * p, -len * 0.7, 0, -len);
    pop();
    /* The pair unfolds once the tip has climbed past where they belong. They
       are placed by HEIGHT, not by parameter, so they stay put while the
       stem carries on past them. */
    if (p >= LEAF_FRAC) {
      drawLeavesOnStem(0, 0, 10 * p, -len * 0.4, -6 * p, -len * 0.7, 0, -len,
                       leafGrowth(elapsed), stemParamAtFrac(LEAF_FRAC / p));
    }
    const r = budR * (0.45 + 0.55 * p);
    push();
    translate(0, -len - r * 0.5);
    /* Green for the first half of the climb, then ripening. */
    drawBudShape(f, r, constrain((p - 0.55) / 0.45, 0, 1));
    pop();
    return;
  }

  /* OPENING. The stem is done, so the bloom scales up out of the bud while the
     bud shrinks behind it: one becomes the other rather than swapping. */
  const q = growEase((elapsed - GROW_RISE) / GROW_OPEN);
  push();
  stroke(40, 120, 90);
  strokeWeight(weight);
  noFill();
  bezier(0, 0, 10, -f.stemLen * 0.4, -6, -f.stemLen * 0.7, 0, -f.stemLen);
  pop();
  /* STILL GROWING, and at their finished position. `leafGrowth` reaches 1
     exactly when this phase ends, so the handover to
     `drawFlowerStemAndLeaves`, which always draws them full size, lands on
     the same number rather than on a step. */
  drawLeavesOnStem(0, 0, 10, -f.stemLen * 0.4, -6, -f.stemLen * 0.7, 0, -f.stemLen,
                   leafGrowth(elapsed));

  if (q < 0.98) {
    push();
    translate(0, -f.stemLen - budR * 0.5 * (1 - q));
    drawBudShape(f, budR * (1 - q * 0.72), 1);
    pop();
  }
  /* NO SHADOW UNTIL THE BLOOM IS NEARLY THERE, then it comes up over the last
     third of the opening. A bud has nothing to cast one, and a shadow that
     simply switched on at the final frame would be the same pop in a
     different place. */
  push();
  translate(0, -f.stemLen);
  scale(0.18 + 0.82 * q);
  drawBloom(f, constrain((q - 0.66) / 0.34, 0, 1));
  pop();
}

// ---------------------------- SPARKLE FUNCTION ----------------------------

function drawNewestSparkles() {
let myFlower = null;
for (const f of flowers) {
if (!f.isMyFlower) continue;
if (f.growthStage !== GROWTH_STAGES.BLOOM) continue;
if (!myFlower || (f.createdIndex || 0) > (myFlower.createdIndex || 0)) {
myFlower = f;
}
}
if (!myFlower) return;

/* THEY DO NOT EXPIRE, AND THAT IS A FIX RATHER THAN A PREFERENCE. This used
   to fade out over a minute from `plantedTime`, so the one mark in the
   meadow saying WHICH of these is yours was gone sixty seconds after you
   planted it and could never come back: nothing stored `plantedTime` and
   nothing restored `isMyFlower`, so a reload left the garden with no answer
   to "where is mine" at all. The personal garden has never expired its own
   (`isLatest`, alpha 1), so the shared one was also the odd garden out. The
   room is keyed by the date, so these go at midnight with the flower.

   The Garden Tips card has promised the whole time that sparkles mark your
   bloom; now they do. */
const alpha = 1;

const t = frameCount * 0.01 + myFlower.phase * 0.001;
const swayNoise = swayOn ? map(noise(t), 0, 1, -1, 1) * 4 : 0;
const cx = myFlower.x + swayNoise + partLean(myFlower);
const baseCy = myFlower.baseY - myFlower.stemLen - liftOf(myFlower);

let cyOffset, orbitW, orbitH;
if (myFlower.species === "lavender") {
const h = myFlower.size * 1.5;
cyOffset = -(10 + h * 0.5);
orbitW   = myFlower.size * 0.75;
orbitH   = h * 0.6;
} else if (myFlower.species === "lotus") {
cyOffset = -myFlower.size * 0.6;
orbitW   = myFlower.size * 0.85;
orbitH   = myFlower.size * 0.85;
} else {
cyOffset = 0;
orbitW   = myFlower.size * 1.4;
orbitH   = myFlower.size * 1.0;
}

const cy = baseCy + cyOffset;
const R = myFlower.size;

push();
colorMode(HSL, 360, 100, 100, 1);

const numParticles = 8;

for (let i = 0; i < numParticles; i++) {
const angle = (frameCount * 1.8 + i * (360 / numParticles)) % 360;
const wobble = sin(frameCount * 3 + i * 47) * R * 0.1;
const px = cx + cos(angle) * (orbitW + wobble);
const py = cy + sin(angle) * (orbitH + wobble);

const twinkle = map(sin(frameCount * 4 + i * 33), -1, 1, 2, 5);

const sparkHue = (i % 2 === 0) ? myFlower.hue : (myFlower.hue + 40) % 360;
const sparkLight = (i % 2 === 0) ? 95 : 80;

fill(sparkHue, 80, sparkLight, alpha);
noStroke();

push();
translate(px, py);
rotate(frameCount * 2 + i * 45);
beginShape();
for (let s = 0; s < 4; s++) {
const outerA = s * 90;
const innerA = outerA + 45;
vertex(cos(outerA) * twinkle, sin(outerA) * twinkle);
vertex(cos(innerA) * twinkle * 0.35, sin(innerA) * twinkle * 0.35);
}
endShape(CLOSE);
pop();
}

colorMode(RGB);
pop();
}

// ---------------------------- LAYER-SEPARATED DRAWING ----------------------------

function getLayerSorted(layerName) {
const layer = flowers.filter(f => f.layer === layerName);
layer.sort((a, b) => {
const aGrowing = (a.growthStage !== undefined && a.growthStage !== GROWTH_STAGES.BLOOM) ? 1 : 0;
const bGrowing = (b.growthStage !== undefined && b.growthStage !== GROWTH_STAGES.BLOOM) ? 1 : 0;
if (aGrowing !== bGrowing) return aGrowing - bGrowing;
const aBloomY = a.baseY - a.stemLen;
const bBloomY = b.baseY - b.stemLen;
return aBloomY - bBloomY;
});
return layer;
}

// Bloomed stems, drawn BEFORE their hill so the hill hides the base
function drawFlowersStemsOnly(layerName) {
const layer = getLayerSorted(layerName);
for (const f of layer) {
updateGrowthStage(f);
if (f.growthStage !== GROWTH_STAGES.BLOOM) continue;
push();
translate(f.x, f.baseY);
drawFlowerStemAndLeaves(f);
pop();
}
}

// Growing sprouts, drawn BEFORE their hill so the hill hides the base
function drawFlowersGrowingOnly(layerName) {
const layer = getLayerSorted(layerName);
for (const f of layer) {
updateGrowthStage(f);
if (f.growthStage === GROWTH_STAGES.BLOOM) continue;
push();
translate(f.x, f.baseY);
drawFlowerWithGrowth(f);
pop();
}
}

// Blooms, drawn AFTER their hill so they float above the landscape
function drawFlowersBloomsOnly(layerName) {
const layer = getLayerSorted(layerName);
for (const f of layer) {
if (f.growthStage !== GROWTH_STAGES.BLOOM) continue;
push();
translate(f.x, f.baseY);
drawFlowerBloom(f);
pop();
}
}

function drawHoverTooltip() {
if (!hoveredFlower || !hoveredFlower.gratitude) return;
/* The tap card already shows this sentence; two copies of it on one bloom is
   the doubling the card replaced. */
if (window.GardenSocial && GardenSocial.peekOpen && GardenSocial.peekOpen()) return;

const t = frameCount * 0.01 + hoveredFlower.phase * 0.001;
const swayNoise = swayOn
? map(noise(t), 0, 1, -1, 1) * 4
: 0
const swayLean = swayNoise + partLean(hoveredFlower);
const totalSway = swayLean;

const flowerX = hoveredFlower.x + totalSway;
const flowerY = hoveredFlower.baseY - hoveredFlower.stemLen - liftOf(hoveredFlower);

push();
textSize(14);
const boxPadding = 12;
const lineHeight = 18;
const maxWidth = 250;

const words = hoveredFlower.gratitude.split(" ");
let lines = [];
let currentLine = "";

for (let word of words) {
let testLine = currentLine + word + " ";
if (textWidth(testLine) > maxWidth - boxPadding * 2) {
lines.push(currentLine.trim());
currentLine = word + " ";
} else {
currentLine = testLine;
}
}
if (currentLine.trim().length > 0) lines.push(currentLine.trim());

const boxWidth = min(textWidth(hoveredFlower.gratitude) + boxPadding * 2, maxWidth);
const boxHeight = boxPadding * 2 + lines.length * lineHeight;

let tooltipX = flowerX - boxWidth / 2;
let tooltipY = flowerY - hoveredFlower.size * 1.5 - boxHeight - 5;

tooltipX = constrain(tooltipX, 10, width - boxWidth - 10);
tooltipY = constrain(tooltipY, 10, height - boxHeight - 10);

fill(255, 255, 255, 240);
noStroke();
rect(tooltipX, tooltipY, boxWidth, boxHeight, 8);

fill(0);
textAlign(LEFT, BOTTOM);
const startY = tooltipY + boxHeight - boxPadding;

for (let i = lines.length - 1; i >= 0; i--) {
const yPos = startY - (lines.length - 1 - i) * lineHeight;
text(lines[i], tooltipX + boxPadding, yPos);
}

pop();
}

// ---------------------------- SPECIES PREVIEW DRAWING FUNCTIONS ----------------------------
function drawPreviewStemAndLeaves(pg) {
const c1x = 5;
const c1y = -24;
const c2x = -3;
const c2y = -44;
const x3 = 0;
const y3 = -52;

const leafSlots = [
{ t: 0.4, side: -1 },
{ t: 0.7, side: 1 }
];

pg.colorMode(RGB, 255);

for (const slot of leafSlots) {
const { t, side } = slot;

const px = pg.bezierPoint(0, c1x, c2x, x3, t);
const py = pg.bezierPoint(0, c1y, c2y, y3, t);
const tx = pg.bezierTangent(0, c1x, c2x, x3, t);
const ty = pg.bezierTangent(0, c1y, c2y, y3, t);

const stemAngle = pg.atan2(ty, tx);
const flare = side * 35;
const outwardAngle = stemAngle + flare;
const aimUp = pg.lerp(outwardAngle, -80, 0.35);

pg.push();
pg.translate(px, py);
pg.rotate(aimUp);
if (side < 0) pg.scale(-1, 1);

const len = 20;
const baseOffset = 1;
const baseWidth = 1;

pg.noStroke();
pg.fill(120, 210, 90);

pg.beginShape();
pg.vertex(baseWidth, baseOffset);
pg.quadraticVertex(len * 0.10 + baseWidth, -len * 0.05 + baseOffset,
len * 0.30, -len * 0.35 + baseOffset);
pg.quadraticVertex(len * 0.10, -len * 0.80 + baseOffset,
0, -len + baseOffset);
pg.quadraticVertex(-len * 0.10, -len * 0.80 + baseOffset,
-len * 0.30, -len * 0.35 + baseOffset);
pg.quadraticVertex(-len * 0.10 -baseWidth, -len * 0.05 + baseOffset,
baseWidth, baseOffset);
pg.endShape(CLOSE);
pg.stroke(70, 150, 85);
pg.strokeWeight(1);
pg.line(0, baseOffset, 0, -len + baseOffset);

pg.pop();
}
}

function drawTulipPreview(pg, R, hue, sat, light) {
pg.noStroke();
const Rt = R * 1.15;
pg.fill(hue, sat, light - 7, 1);
pg.beginShape();
pg.vertex(Rt * 0, Rt * 0.8);
pg.bezierVertex(Rt * -0.34, Rt * 0.8, Rt * -0.54, Rt * 0.58, Rt * -0.53, Rt * 0.24);
pg.bezierVertex(Rt * -0.52, Rt * -0.08, Rt * -0.44, Rt * -0.4, Rt * -0.3, Rt * -0.62);
pg.bezierVertex(Rt * -0.24, Rt * -0.5, Rt * -0.14, Rt * -0.4, Rt * 0, Rt * -0.36);
pg.bezierVertex(Rt * 0.14, Rt * -0.4, Rt * 0.24, Rt * -0.5, Rt * 0.3, Rt * -0.62);
pg.bezierVertex(Rt * 0.44, Rt * -0.4, Rt * 0.52, Rt * -0.08, Rt * 0.53, Rt * 0.24);
pg.bezierVertex(Rt * 0.54, Rt * 0.58, Rt * 0.34, Rt * 0.8, Rt * 0, Rt * 0.8);
pg.endShape(pg.CLOSE);
pg.fill(hue, sat, light, 1);
pg.beginShape();
pg.vertex(Rt * 0, Rt * 0.8);
pg.bezierVertex(Rt * -0.26, Rt * 0.78, Rt * -0.4, Rt * 0.5, Rt * -0.38, Rt * 0.14);
pg.bezierVertex(Rt * -0.36, Rt * -0.2, Rt * -0.2, Rt * -0.48, Rt * 0, Rt * -0.66);
pg.bezierVertex(Rt * 0.2, Rt * -0.48, Rt * 0.36, Rt * -0.2, Rt * 0.38, Rt * 0.14);
pg.bezierVertex(Rt * 0.4, Rt * 0.5, Rt * 0.26, Rt * 0.78, Rt * 0, Rt * 0.8);
pg.endShape(pg.CLOSE);
/* NO HIGHLIGHT on the tulip. It was the set's only translucent fill and its only asymmetric marking; see CLAUDE.md. */
}

function drawRosePreview(pg, R, hue, sat, light) {
pg.push();
pg.colorMode(pg.HSL, 360, 100, 100, 1);
pg.angleMode(pg.DEGREES);
pg.noStroke();
function petal(rotation, distance, w, h, sMod, lMod) {
pg.push();
pg.rotate(rotation);
pg.translate(0, -distance);
pg.fill(hue, sat * sMod, light + lMod, 1);

const width  = w;
const height = h;

pg.beginShape();
pg.vertex(0, 12);
pg.bezierVertex(-width / 3.2, 5,
-width / 1.4, -height / 3.5,
-width / 4.5, -height * 0.75);
pg.bezierVertex(-width / 12, -height * 0.82,
width / 12,  -height * 0.82,
width / 4.5, -height * 0.75);
pg.bezierVertex(width / 1.4,  -height / 3.5,
width / 3.2,  5,
0,            12);
pg.endShape(pg.CLOSE);

pg.pop();
}

const scaleAmount = R / 70;
pg.push();
pg.scale(scaleAmount, scaleAmount);
for (let i = 0; i < 8; i++) petal(i * 45, 35, 75, 44, 1.0, -10);
for (let i = 0; i < 8; i++) petal(i * 45 + 22.5, 26, 65, 38, 0.95, -5);
for (let i = 0; i < 6; i++) petal(i * 60 + 15, 18, 52, 32, 0.9, 0);
for (let i = 0; i < 5; i++) petal(i * 72 + 20, 11, 40, 26, 0.85, 5);
for (let i = 0; i < 5; i++) petal(i * 72 + 56, 6, 30, 22, 0.8, 10);
pg.fill(hue, sat, light - 10); pg.circle(0, 0, 24);
pg.fill(hue, sat * 0.95, light - 5); pg.circle(0, 0, 19);
pg.fill(hue, sat * 0.9, light); pg.circle(0, 0, 14);
pg.fill(hue, sat * 0.85, light + 5); pg.circle(0, 0, 9);
pg.fill(hue, sat * 0.8, light + 10); pg.circle(0, 0, 5);
pg.pop();
pg.pop();
}

function drawSunflowerPreview(pg, R, hue, sat, light) {
pg.noStroke();
pg.colorMode(pg.HSL, 360, 100, 100, 1);
const petals = 18;
const w = R * 0.45;
const h = R * 1.25;
for (let i = 0; i < petals; i++) {
pg.push();
pg.rotate(i * 20);
pg.fill(hue, sat * 0.95, light + 6, 0.9);
pg.ellipse(0, -R * 0.7, w, h);

pg.pop();
}
pg.fill(28, 45, 42);
pg.circle(0, 0, R * 1.35);
pg.fill(23, 40, 58);
pg.circle(0, 0, R * 1.05);
pg.colorMode(pg.RGB);
}

function drawCherryBlossomPreview(pg, R, hue, sat, light) {
pg.noStroke();
const Rb = R * 1.7;
for (let i = 0; i < 5; i++) {
const angle = i * 72;
pg.push();
pg.rotate(angle);
pg.fill(hue, sat * 0.8, light + 15, 0.85);
pg.beginShape();
pg.vertex(0, -Rb * 0.65);
pg.bezierVertex(Rb * 0.28, -Rb * 0.52,
Rb * 0.40, -Rb * 0.20,
Rb * 0.28, 0);
pg.bezierVertex(Rb * 0.18, Rb * 0.12,
0, Rb * 0.18,
-Rb * 0.18, Rb * 0.12);
pg.bezierVertex(-Rb * 0.28, 0,
-Rb * 0.40, -Rb * 0.20,
-Rb * 0.28, -Rb * 0.52);
pg.endShape(pg.CLOSE);

pg.pop();
}
pg.fill(hue, sat * 0.6, light - 5);
pg.circle(0, 0, Rb * 0.24);
}

function drawLilyPreview(pg, R, hue, sat, light) {
pg.noStroke();
const Rl = R * 1.08;
const petals = 6;
for (let i = 0; i < petals; i++) {
const a = i * (360 / petals);
pg.push();
pg.rotate(a);
pg.fill(hue, sat * 0.85, light + 8, 0.9);
pg.beginShape();
pg.vertex(0, -Rl * 1.0);
pg.bezierVertex(Rl * 0.30, -Rl * 0.72,
Rl * 0.42, -Rl * 0.30,
Rl * 0.22, Rl * 0.04);
pg.bezierVertex(Rl * 0.12, Rl * 0.20,
0, Rl * 0.26,
-Rl * 0.12, Rl * 0.20);
pg.bezierVertex(-Rl * 0.22, Rl * 0.04,
-Rl * 0.42, -Rl * 0.30,
-Rl * 0.30, -Rl * 0.72);
pg.endShape(pg.CLOSE);

pg.pop();
}
pg.fill(hue, sat * 0.65, light - 5);
pg.circle(0, 0, Rl * 0.36);
pg.fill(hue, sat * 0.45, light + 10);
pg.circle(0, 0, Rl * 0.20);
}

function drawDaisyPreview(pg, R, hue, sat, light) {
pg.noStroke();
const petals = 16;
const cfg = speciesShapeCfg("daisy");
const Rd = R * 0.8;
const wBase = Rd * cfg.w;
const hBase = Rd * cfg.h;
for (let i = 0; i < petals; i++) {
const a = i * (360 / petals);
pg.push();
pg.rotate(a);
pg.fill(hue, sat * 0.9, light + 10, 0.85);
pg.ellipse(0, -Rd * 0.7, wBase, hBase);

pg.pop();
}

pg.fill(50, 80, 70);
pg.circle(0, 0, Rd * 0.5);
pg.fill(45, 70, 75);
pg.circle(0, 0, Rd * 0.35);
}

// ===== LOTUS PREVIEW =====
function drawLotusPreview(pg, R, hue, sat, light) {
pg.push();
pg.noStroke();
const Rd = R;

let drawPetal = (x, y, scX, scY, rot, c) => {
pg.push();
pg.translate(x, y);
pg.rotate(rot);
pg.scale(scX, scY);
pg.fill(c);
pg.beginShape();
pg.vertex(0, 0);
pg.bezierVertex(Rd * 0.5, Rd * -0.5, Rd * 0.5, Rd * -1.5, 0, Rd * -2);
pg.bezierVertex(-Rd * 0.5, Rd * -1.5, -Rd * 0.5, Rd * -0.5, 0, 0);
pg.endShape(CLOSE);
pg.pop();
};

let col = pg.color(hue, sat, light, 0.8);

drawPetal(0, 0, 0.9, 1, 0, col);
drawPetal(0, 0, 0.9, 0.75, -50, col);
drawPetal(0, 0, 0.9, 0.75, 50, col);
drawPetal(0, 0, 0.9, 0.9, -30, col);
drawPetal(0, 0, 0.9, 0.9, 30, col);
drawPetal(0, 0, 0.9, 1, 0, col);
pg.pop();
}

// ===== LAVENDER PREVIEW =====
function drawOrchidPreview(pg, R, hue, sat, light) {
pg.push();
pg.noStroke();
const Ro = R * 1.28;
const lobe = (ang, len, wid, sa, li, al, pinch, oy, ox) => {
pg.push();
pg.translate(ox || 0, oy || 0);
pg.rotate(ang + 90);
pg.fill(hue, sa, li, al);
pg.beginShape();
pg.vertex(0, 0);
pg.bezierVertex(wid, -len * (pinch || 0.22), wid, -len * 0.82, 0, -len);
pg.bezierVertex(-wid, -len * 0.82, -wid, -len * (pinch || 0.22), 0, 0);
pg.endShape(pg.CLOSE);
pg.pop();
};
lobe(-90, Ro * 0.97, Ro * 0.34, sat * 0.72, light + 13, 0.95, 0.34);
lobe(50, Ro * 0.96, Ro * 0.38, sat * 0.72, light + 13, 0.95, 0.40);
lobe(130, Ro * 0.96, Ro * 0.38, sat * 0.72, light + 13, 0.95, 0.40);
lobe(-22, Ro * 1.00, Ro * 0.66, sat * 0.80, light + 17, 1.00, 0.52);
lobe(-158, Ro * 1.00, Ro * 0.66, sat * 0.80, light + 17, 1.00, 0.52);
/* the centre, off the flat reference: the lip's side lobes are ONE
   horseshoe curling in round the column, drawn as a thick arc with
   round caps and a gap left at the top for the pale anther cap to
   sit in, with the midlobe flaring below */
pg.push();
pg.noFill();
pg.stroke(hue, sat + 24, light - 26, 1);
pg.strokeWeight(Ro * 0.10);
pg.strokeCap(ROUND);
pg.arc(0, Ro * 0.02, Ro * 0.31, Ro * 0.27, 316.00, 584.00);
pg.pop();
pg.fill(hue, sat + 24, light - 26, 1);
pg.ellipse(0, Ro * 0.12, Ro * 0.09, Ro * 0.23);
pg.ellipse(0, Ro * 0.25, Ro * 0.26, Ro * 0.18);
pg.fill(hue, sat * 0.35, light + 27, 1);
pg.ellipse(0, -Ro * 0.12, Ro * 0.15, Ro * 0.15);
pg.pop();
}

function drawChrysanthPreview(pg, R, hue, sat, light) {
pg.push();
pg.noStroke();
const Rm = R * 1.12;
const rings = [
{ n: 18, r: 0.92, pw: 0.23, ph: 0.32, dl: -9, a: 0.95 },
{ n: 16, r: 0.70, pw: 0.21, ph: 0.29, dl: -3, a: 1 },
{ n: 12, r: 0.49, pw: 0.19, ph: 0.26, dl:  4, a: 1 },
{ n: 8,  r: 0.27, pw: 0.17, ph: 0.23, dl: 10, a: 1 }
];
for (let ri = 0; ri < rings.length; ri++) {
const ring = rings[ri];
for (let i = 0; i < ring.n; i++) {
pg.push();
pg.rotate(i * (360 / ring.n) + ri * 11);
pg.fill(hue, sat, light + ring.dl, ring.a);
pg.ellipse(0, -Rm * ring.r, Rm * ring.pw, Rm * ring.ph);
pg.pop();
}
}
pg.fill(hue, sat * 0.6, light + 16, 1);
pg.circle(0, 0, Rm * 0.14);
pg.pop();
}

function drawLavenderPreview(pg, h, hue, sat, light) {
pg.push();
pg.noStroke();

let levels = 8;
let spacing = (h / levels) * 1.15;

for (let i = 0; i < levels; i++) {
let t = i / (levels - 1);

let y = -10 - i * spacing;

let pWidth = pg.lerp(14, 7, t);
let pHeight = pWidth * 1.6;
let xOffset = pg.lerp(7, 2, t);
let baseLight = pg.lerp(light - 10, light + 10, t);

pg.fill(hue, sat, baseLight - 5, 0.9);
pg.push();
pg.translate(-xOffset, y);
pg.rotate(-40);
pg.ellipse(0, 0, pWidth, pHeight);
pg.pop();

pg.fill(hue, sat, baseLight - 2, 0.9);
pg.push();
pg.translate(xOffset, y);
pg.rotate(40);
pg.ellipse(0, 0, pWidth, pHeight);
pg.pop();

if (i < levels - 1) {
pg.fill(hue, sat - 5, baseLight + 5, 0.8);
pg.push();
pg.translate(0, y - spacing * 0.45);
pg.ellipse(0, 0, pWidth * 0.65, pHeight * 0.85);
pg.pop();
}

if (i === levels - 1) {
pg.fill(hue, sat + 5, light + 15);
pg.ellipse(0, y - 10, 6, 11);
}
}
pg.pop();
}

function drawPreviewBloom(pg, speciesId, hue) {
pg.push();
pg.colorMode(HSL, 360, 100, 100, 1);
pg.noStroke();
const baseR = 30;
const scaleMap = {
daisy: 0.95,
tulip: 1.00,
rose: 0.95,
sunflower: 0.80,
lily: 0.95,
sakura: 0.95,
lotus: 0.8,
orchid: 0.95,
chrysanth: 0.95,
lavender: 0.9
};
const scale = scaleMap[speciesId] || 1.0;
const R = baseR * scale;
const sat = defaultSat(speciesId);
const light = defaultLight(speciesId);

if (speciesId === "lotus") {
pg.translate(0, R * 0.8);
drawLotusPreview(pg, R, hue, sat, light);
} else if (speciesId === "lavender") {
  pg.translate(0, R * 1.2);
  drawLavenderPreview(pg, R * 1.5, hue, sat, light);
} else if (speciesId === "tulip") {
drawTulipPreview(pg, R, hue, sat, light);
} else if (speciesId === "rose") {
drawRosePreview(pg, R, hue, sat, light);
} else if (speciesId === "sunflower") {
drawSunflowerPreview(pg, R, hue, sat, light);
} else if (speciesId === "chrysanth") {
drawChrysanthPreview(pg, R, hue, sat, light);
} else if (speciesId === "orchid") {
drawOrchidPreview(pg, R, hue, sat, light);
} else if (speciesId === "hibiscus") {
  drawHibiscusPreview(pg, R, hue, sat, light);
} else if (speciesId === "peony") {
drawPeonyPreview(pg, R, hue, sat, light);
} else if (speciesId === "poppy") {
drawPoppyPreview(pg, R, hue, sat, light);
} else if (speciesId === "sakura") {
drawCherryBlossomPreview(pg, R, hue, sat, light);
} else if (speciesId === "lily") {
drawLilyPreview(pg, R, hue, sat, light);
} else {
drawDaisyPreview(pg, R, hue, sat, light);
}

pg.colorMode(RGB);
pg.pop();
}

function drawSpeciesPreviews() {
const isNarrow = viewW() <= 768;

speciesList.forEach(sp => {
const holder = speciesButtons[sp.id]?.holder;
if (!holder) return;

holder.elt.innerHTML = "";

/* SQUARE, 76, for the compact tiles. 76 is the size the history strip measured
   as the smallest square that holds every species without clipping, at the
   preview family's fixed radius. Drawn at twice the density and shown at 56,
   so it is sharp on a phone. */
const pgW = 76;
const pgH = 76;
const pg = createGraphics(pgW, pgH);

pg.angleMode(DEGREES);
pg.pixelDensity(2);
pg.colorMode(RGB, 255);
pg.clear();

pg.push();
const centerY = pg.height * 0.52;
pg.translate(pg.width / 2, centerY);
drawPreviewBloom(pg, sp.id, chosenHue);
pg.pop();

const canvas = pg.canvas;
if (canvas) {
canvas.style.display = "block";
canvas.style.width  = "56px";
canvas.style.height = "56px";
canvas.style.margin = "0";
canvas.style.pointerEvents = "none";
canvas.style.objectFit = "contain";
holder.elt.appendChild(canvas);
}
});
}

function updateConfirmPreview() {
  const meaningDiv = select("#confirm-meaning");
  if (meaningDiv) {
    const sp = speciesList.find(x => x.id === chosenSpecies);
    meaningDiv.html(sp ? sp.name + " : " + sp.meaning : "");
  }
  const holder = select("#confirm-preview");
  if (!holder) return;
  holder.elt.innerHTML = "";
  const pg = createGraphics(140, 140);
  pg.angleMode(DEGREES);
  pg.pixelDensity(1);
  pg.colorMode(RGB, 255);
  pg.clear();
  pg.push();
  pg.translate(pg.width / 2, pg.height / 2);
  drawPreviewBloom(pg, chosenSpecies, chosenHue);
  pg.pop();
  const canvas = pg.canvas;
  if (canvas) {
    canvas.style.display = "block";
    canvas.style.width = "100%";
    canvas.style.height = "100%";
    canvas.style.objectFit = "contain";
    holder.elt.appendChild(canvas);
  }
}

function rebalanceRowsForNarrowScreens() {
if (!flowers || !flowers.length) return;
if (width >= 720) return;

const baseMaxPerRow = 9;
const comfyTotal    = baseMaxPerRow * 3;

const total = flowers.length;

const ordered = [...flowers].sort((a, b) => {
const ai = (a.createdIndex !== undefined) ? a.createdIndex : 0;
const bi = (b.createdIndex !== undefined) ? b.createdIndex : 0;
return ai - bi;
});

let rowCapacity;
if (total <= comfyTotal) {
rowCapacity = baseMaxPerRow;
} else {
rowCapacity = Math.ceil(total / 3);
}

const frontLimit = Math.min(total, rowCapacity);
const midLimit   = Math.min(Math.max(total - frontLimit, 0), rowCapacity);

gardenScale = 1;
if (total > comfyTotal) {
gardenScale = comfyTotal / total;
gardenScale = constrain(gardenScale, 0.75, 1);
}

const baseBands = {
front: { min: 0.16, max: 0.24 },
mid:   { min: 0.22, max: 0.32 },
back:  { min: 0.28, max: 0.38 }
};

const stemCompress = map(gardenScale, 0.75, 1, 0.75, 1);

ordered.forEach((f, i) => {
let layer;
if (i < frontLimit) layer = "front";
else if (i < frontLimit + midLimit) layer = "mid";
else layer = "back";

f.layer = layer;

const b = baseBands[layer] || baseBands.front;
const band = {
min: b.min * stemCompress,
max: b.max * stemCompress
};

if (f.baseStemNorm == null) {
f.baseStemNorm = random(band.min, band.max);
}
if (f.stemJitter == null) {
f.stemJitter = random(-0.01, 0.01);
}

let stemNorm = f.baseStemNorm + f.stemJitter;
stemNorm = constrain(stemNorm, band.min, band.max);

f.stemNorm = stemNorm;
f.stemLen  = f.stemNorm * height;

if (f.baseSizeNorm == null) {
const defaultSizePx = f.size || (height * 0.045);
f.baseSizeNorm = defaultSizePx / height;
}

let sizeNorm = f.baseSizeNorm * map(gardenScale, 0.75, 1, 0.85, 1);
sizeNorm = max(sizeNorm, 0.026);

f.sizeNorm = sizeNorm;
f.size     = f.sizeNorm * height;
});
}

function spreadFlowersHorizontallyForNarrowScreens() {
if (!flowers || !flowers.length) return;
if (width >= 720) return;

const leftMargin = 40;
const rightMargin = 40;
const usable = max(40, width - leftMargin - rightMargin);

["front", "mid", "back"].forEach(layerName => {
const row = flowers.filter(f => f.layer === layerName);
const n = row.length;
if (n === 0) return;

row.sort((a, b) => {
const ai = (a.createdIndex !== undefined) ? a.createdIndex : a.x;
const bi = (b.createdIndex !== undefined) ? b.createdIndex : b.x;
return ai - bi;
});

for (let i = 0; i < n; i++) {
const t = (n === 1) ? 0.5 : i / (n - 1);
const targetX = leftMargin + t * usable;

row[i].x = targetX;
}

});
}

function updateResponsiveFlowerLayout() {
if (!flowers || !flowers.length) return;

const groundY = height * 0.76;

for (const f of flowers) {
if (f.layer !== "front" && f.layer !== "mid" && f.layer !== "back") {
f.layer = "front";
}

if (f.xNorm == null || f.xNorm <= 0 || f.xNorm > 1.2) {
f.xNorm = (f.x || random(50, width - 50)) / width;
}
if (f.stemNorm == null) f.stemNorm = f.stemLen / BASE_H;
if (f.sizeNorm == null) f.sizeNorm = f.size / BASE_H;

f.x       = f.xNorm * width;
f.stemLen = f.stemNorm * height;
f.size    = f.sizeNorm * height;

let baseY = groundY;

if (f.layer === "mid") {
baseY = groundY - height * 0.06;
} else if (f.layer === "back") {
baseY = groundY - height * 0.10;
}

f.baseY = baseY;
}
/* This cap runs over `flowers`, NOT over a stray `f`. It used to sit outside
   the for...of above and reference that loop's variable, so it threw a
   ReferenceError on every resize under 720px and took the two calls below it
   down with it: on a narrow screen the rows were never rebalanced and the
   flowers never spread out. The personal sketch carried the identical bug and
   was fixed the identical way. It stayed invisible for as long as it did
   because this page had no viewport meta, so a phone reported 980 and the
   branch never ran at all. */
if (width < 720) {
  const maxStemForWidth = width * 0.45;
  for (const f of flowers) {
    if (f.stemLen > maxStemForWidth) f.stemLen = maxStemForWidth;
  }
}

rebalanceRowsForNarrowScreens();
spreadFlowersHorizontallyForNarrowScreens();
keepFlowersOnScreen();
}

/* Nothing planted may hang off the edge: a flower's drawn x is held in far
   enough for its whole name label and bloom. See the personal garden's copy. */
function keepFlowersOnScreen() {
if (!flowers || !flowers.length || !width) return;
push();
textSize(max(11, 16 * (width < 720 ? gardenScale : 1)));
const maxChars = width < 720 ? 9 : 11;
for (const f of flowers) {
  /* THE WIDEST LINE, through the same function the draw uses, or the two
     disagree and a bloom is held in for a label it is not drawing. */
  let wide = 0;
  for (const ln of labelLines(f, maxChars)) wide = Math.max(wide, textWidth(ln));
  const half = Math.max(wide / 2 + 10, (f.size || 20) * 1.4 + 6);
  if (half * 2 < width) f.x = constrain(f.x, half, width - half);
}
pop();
}

/* THE WINDOW IS ASKED FOR ITS SIZE, NEVER p5's CACHE. p5 fills `windowWidth`
   and `windowHeight` once, when p5.js ITSELF is parsed in the head, and
   refreshes them only when a resize event fires. A tab that is in the
   background, restored from the back forward cache, or coming back on iOS
   reports 0 at that moment, so `createCanvas(windowWidth, windowHeight)`
   makes a DEAD 0 by 0 canvas; no resize ever follows to correct it, and the
   garden comes up blank with its chrome around it and NO error anywhere.
   That is far more likely here than it looks, because this sketch is
   INJECTED after the session check rather than parsed with the page. */
function viewW() { return window.innerWidth  || document.documentElement.clientWidth  || windowWidth  || 0; }
function viewH() { return window.innerHeight || document.documentElement.clientHeight || windowHeight || 0; }

/* ═══════════════ THE SHARED GARDEN HAD NO RESIZE HANDLER AT ALL
   This function is the personal garden's `windowResized` almost character
   for character, and it was called `resizeGardenCanvas`, **which is a name
   p5 never calls.** It ran ONCE, from `setup`, so this page has never
   responded to a window resize in its life: drag the window and the canvas
   kept its old size with the meadow laid out for a width that no longer
   existed, and a phone turned on its side kept the portrait layout.

   IT IS ALSO WHY A BLANK GARDEN HERE COULD NEVER RECOVER. The note under
   "A STARTED SKETCH CAN STILL COME UP BLANK" says a tab in the background
   reports 0 for its width when p5 is parsed, `createCanvas(0, 0)` makes a
   dead canvas, "and no resize ever follows to correct it". On the personal
   garden a resize DOES follow, because its handler is named what p5 looks
   for. Here nothing did, so a 0 by 0 canvas stayed 0 by 0 for the life of
   the page. Found exactly that way: `width` and `height` both 0 with
   `viewW()` returning 1024 and `frameCount` climbing past 700.

   THIS IS THE STANDING RULE PAYING OUT AGAIN: a bug found in one hand
   ported sketch is a thing to go and look for in the other. The two were
   ported from each other and one of them got the p5 lifecycle name. */
function windowResized() {
resizeCanvas(viewW(), viewH());

groundLevel = height * 0.76;
buildClouds(true);
updateResponsiveFlowerLayout();
}

// ----------------------------------------------------------------------------------------
let canvas;

function setup() {
buildUI();

canvas = createCanvas(viewW(), viewH());
canvas.parent("garden-wrap");
canvas.style("pointer-events", "none");
canvas.style("position", "absolute");
canvas.style("top", "0");
canvas.style("left", "0");
canvas.style("z-index", "1");
canvas.mousePressed(() => {
if (step !== "garden") return;
handleGardenPointer(mouseX, mouseY);
});

canvas.touchStarted(() => {
if (step !== "garden") return;

if (touches && touches.length > 0) {
for (let i = 0; i < touches.length; i++) {
const t = touches[i];
handleGardenPointer(t.x, t.y);
}
}

return false;
});

angleMode(DEGREES);
noiseSeed(9999);

windowResized();

initDailyGarden();
/* Already planted today: straight into the garden. Asking somebody what they
   are grateful for, letting them type it, and only then telling them they
   have already answered is the wrong order to find that out in. The check
   here is the BROWSER marker, since `username` is still empty at boot and the
   name check has nothing to match against yet. */
/* ARRIVING BY A CIRCLE LINK SKIPS THE FORK: the question it asks has
   already been answered by whoever sent the link. */
showStep(sharedPlantedToday("") ? "garden" : (circleCode ? "landing" : "where"));

mountJournal();

/* The other way in: signed in on a second device, so there is no marker here
   but their name is in today's room. Only ever jumps while the landing step
   is still untouched, so nobody is pulled out of a sentence they are
   part way through writing. */
if (window.GardenAccount) {
GardenAccount.onChange(function () {
const u = GardenAccount.username && GardenAccount.username();
if (!u) return;
if ((step === "landing" || step === "where") && !gratitudeText.trim() && sharedPlantedToday(u)) {
showStep("garden");
}
});
}
}

/* ═══════════════════════════════════════════════════════════════════════════
   AN ANONYMOUS FLOWER IS AN ADJECTIVE AND ITS SPECIES

   "Lovely Lily", "Sunny Sunflower". Every anonymous bloom used to read
   "Someone", so a meadow with four of them had four identical labels and no
   way to tell one person's flower from another's.

   IT IS STILL ANONYMOUS. Nothing about the planter goes into it: the
   adjective is picked at random and the noun is the species they chose,
   which is already public on the flower itself. The real name is never
   written to the room.

   AT TRUE MODULE SCOPE, AND IT TOOK TWO GOES TO GET THERE. It lived inside
   `buildUI()`, so nothing in `draw()` could see it: `demoFlowers()` called
   it and threw `anonAlias is not defined` on the first frame, and the
   workaround was a second, shorter adjective list written beside the demos.
   That left one meadow naming its anonymous flowers two different ways, one
   alliterative and one not.

   MOVING IT NEXT TO `DEMO_COUNT` WAS NOT ENOUGH, which is the part worth
   keeping: **the whole demo block lives INSIDE `draw()`**, lines 3205 to
   3496, so a function declared beside `DEMO_COUNT` is declared inside the
   draw loop and is invisible to `buildUI`, which is where a REAL planter
   choosing anonymous calls it from. The symptom was the demos working
   perfectly, because they are in that same block, while the real path had
   silently lost its only copy. **Check which function a line is inside
   before calling a move to module scope done**: in this file the top level
   is not where the indentation suggests.

   `rng` IS OPTIONAL AND THE DEMOS PASS ONE. `Math.random` is right for a
   real planter and wrong for the five demo flowers, which have to be the
   same five all day: an unseeded pick would rename them on every reload.
   ═══════════════════════════════════════════════════════════════════════ */
const ANON_WORDS = {
  daisy:     ["Dear", "Dainty", "Dreamy", "Darling"],
  tulip:     ["Tender", "Thoughtful", "Tranquil", "True"],
  rose:      ["Restful", "Radiant", "Ready", "Rosy"],
  sunflower: ["Sunny", "Steady", "Soft", "Sincere"],
  lily:      ["Lovely", "Lively", "Light", "Little"],
  hibiscus:  ["Happy", "Hopeful", "Humble", "Hearty"],
  orchid:    ["Open", "Optimistic", "Openhearted"],
  lavender:  ["Lucky", "Loyal", "Lilting", "Low-key"]
};
function anonAlias(sp, rng) {
  const list = ANON_WORDS[sp];
  const noun = sp ? sp.charAt(0).toUpperCase() + sp.slice(1) : "Someone";
  if (!list || !list.length) return noun;   /* a species with no list still gets a name */
  const r = (typeof rng === "function") ? rng() : Math.random();
  return list[Math.floor(r * list.length)] + " " + noun;
}

/* ═══════════════════════════════════════════════════════════════════════════
   THE POINTER PARTS THE GARDEN, A FLOWER LIFTS, AND A TAP SPARKLES

   The personal garden's copy of this, ported, which is this project's standing
   arrangement for anything both gardens do: the same maths written out twice
   rather than shared, and **edited together**. The reasoning is recorded in
   full beside the personal garden's copy and in the hero's; what matters here
   is the parts that would be wrong if they drifted.

   THE SHAPE IS `u * exp(-(u^2 + v^2))`, A GAUSSIAN DERIVATIVE, and the stem
   the pointer sits directly over is why. `sign(dx) * falloff` is
   DISCONTINUOUS there: the flower snaps from full lean one way to full lean
   the other as the cursor crosses it. This one is odd in u and smoothly zero
   at the middle, so a bloom is pushed ahead of the pointer, passes through
   upright as it goes by, and is pushed the other way behind it.

   IT PEAKS AT u = 0.707, WHERE `u * exp(-u^2)` IS 0.429, so the 2.33 scales
   that peak to `LEAN_MAX` exactly. Change one and the other is wrong.

   A DAMPED SPRING, NOT AN EASE, so a stem overshoots a little and settles
   rather than arriving and stopping.

   IT RIDES THE SWAY'S OWN PATH. Five places in this file compute a noise sway
   and add it to a flower's x; the lean is added to the same number in the
   same five, so nothing new has to know where a flower is. Two of those are
   HIT TESTS rather than draws (`findFlowerAt` and the hover), and that is the
   half that would break silently if it were missed: a leaning bloom whose hit
   test did not lean would answer taps at the place it used to be.

   OFF FOR TOUCH AND FOR REDUCED MOTION. A finger is not a hover, and somebody
   who asked for less movement did not ask for a still garden, only a still
   one: the flowers stay exactly where they are planted. */
const LEAN_MAX = 13, LEAN_R = 190, SPRING_K = 0.18, SPRING_D = 0.76;
const LIFT_MAX = 7, LIFT_K = 0.18;
let leanX = [], leanV = [], liftK = [];
let partOff = false;
try {
  partOff = !!(window.matchMedia &&
    (window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
     window.matchMedia("(hover: none)").matches));
} catch (e) {}

function updateParting() {
  const n = flowers.length;
  if (leanX.length !== n) {
    leanX = new Array(n).fill(0); leanV = new Array(n).fill(0);
    liftK = new Array(n).fill(0);
  }
  const live = !partOff && step === "garden" && !isSaving &&
               mouseX > 0 && mouseY > 0 && mouseX < width && mouseY < height;
  for (let i = 0; i < n; i++) {
    const f = flowers[i];
    let target = 0;
    if (live) {
      const u = (f.x - mouseX) / LEAN_R;
      const v = ((f.baseY - f.stemLen - liftOf(f)) - mouseY) / LEAN_R;
      target = 2.33 * LEAN_MAX * u * Math.exp(-(u * u + v * v));
    }
    leanV[i] = (leanV[i] + (target - leanX[i]) * SPRING_K) * SPRING_D;
    leanX[i] += leanV[i];
    const want = (!partOff && hoveredFlower === f) ? LIFT_MAX : 0;
    liftK[i] += (want - liftK[i]) * LIFT_K;
  }
}
/* THE INDEX IS LOOKED UP RATHER THAN STORED. `flowers` is re-copied out of
   the shared room whenever it changes, so a field written onto a flower would
   be thrown away on the next diff; an index is read fresh every call. It is
   O(n) against a meadow of a few dozen, which is nothing. */
function partLean(f) { const i = flowers.indexOf(f); return i < 0 ? 0 : (leanX[i] || 0); }
function liftOf(f)   { const i = flowers.indexOf(f); return i < 0 ? 0 : (liftK[i] || 0); }
/* THE LIFT IS PART OF THE STEM, NOT AN OFFSET ON THE HEAD, so the stem grows
   with it and the bloom does not float off its own tip. The GROWING path is
   deliberately left alone: a flower still coming out of the ground is not
   something anybody is hovering, and lifting it would fight the growth. */
function stemOf(f)   { return f.stemLen + liftOf(f); }

/* ─────────────────────────── A TAP THROWS THE GARDEN'S OWN SPARKLE
   The four pointed star `drawNewestSparkles` already uses, inner corners at
   0.35 of the radius, so a tapped flower and a newly planted one speak the
   same language. The loop only runs while a burst is alive. */
let bursts = [];
function fireBurst(x, y, hue) { bursts.push({ x: x, y: y, hue: hue, t: millis() }); }
function drawBursts() {
  if (!bursts.length) return;
  const now = millis();
  bursts = bursts.filter(b => now - b.t < 900);
  push();
  colorMode(HSL, 360, 100, 100, 1);
  noStroke();
  for (const b of bursts) {
    const k = (now - b.t) / 900;
    const out = 14 + 42 * (1 - Math.pow(1 - k, 3));
    const a = 1 - k;
    for (let i = 0; i < 9; i++) {
      const ang = i * 40 + k * 18;
      const sx = b.x + cos(ang) * out;
      const sy = b.y + sin(ang) * out;
      const r = 5.5 * (1 - k * 0.55);
      fill(b.hue, 70, 82, a * 0.9);
      beginShape();
      for (let q = 0; q < 8; q++) {
        const rr = q % 2 ? r * 0.35 : r;
        vertex(sx + cos(q * 45) * rr, sy + sin(q * 45) * rr);
      }
      endShape(CLOSE);
    }
  }
  pop();
  colorMode(RGB);
}

function draw() {
updateParting();
/* The room has answered and there is a frame on the canvas, so the loader
   has something real to hand over to. `showing()` keeps this to one call
   rather than one a frame. */
if (window.GardenLoader && GardenLoader.showing() && shared && frameCount > 1) {
GardenLoader.done();
}
/* ═══════════════════════════ FIVE FLOWERS ARE ALWAYS ALREADY HERE (DEMO)
   An empty meadow is a bad first impression and a worse interview: on a quiet
   day the shared garden is a field of grass, and somebody being shown the
   project cannot see what it is FOR. These five make it look like a day that
   somebody else has already been in.

   ╔═══════════════════════════════════════════════════════════════════════╗
   ║  KENISHA: THESE ARE NOT REAL PEOPLE. Set DEMO_COUNT to 0 and they go  ║
   ║  away completely. Worth knowing before a user test: a participant who ║
   ║  reads them will believe five strangers planted today, so either say  ║
   ║  so in the briefing or turn them off for the sessions where it would  ║
   ║  change what somebody tells you.                                      ║
   ╚═══════════════════════════════════════════════════════════════════════╝

   THEY ARE LOCAL AND NOTHING WRITES THEM TO THE ROOM. That is the whole
   design and it is not negotiable: `shared.flowers` is a PUBLIC p5.party
   object that both this copy and the frozen root share, so five invented
   flowers pushed into it would appear in everybody's garden on that date,
   including strangers', and could not be taken back out. They live in the
   local `flowers` array only, are rebuilt per page load, and are invisible
   to `sharedPlantedToday`, which reads the room rather than this array.

   SEEDED BY THE DATE, so they are the same five all day and a different five
   tomorrow, which is the rule the room key itself follows: a reload is not a
   reroll. */
const DEMO_COUNT = 5;
/* CHINESE INDONESIAN GIVEN NAMES, which is who this is actually for. The
   first list was a scatter of short international names and read as a demo
   from nowhere; the project is written in Jakarta for Indonesian young
   adults, and a meadow whose five strangers are plausibly the participant's
   own classmates is a very different first impression from one whose five
   could be anybody.

   THEY ARE STORED LOWER CASE AND TYPED BY `typeLike`, which is the bit that
   makes them read as five PEOPLE rather than five rows of a list. Everybody
   used to be lower case, on the reasoning that the field asks for "your name
   or nickname" and that is what people type: true of most people, and the
   giveaway was that it was true of ALL five. A real meadow has somebody who
   capitalises, somebody who shouts, and somebody who holds the last letter
   down. */
const DEMO_NAMES = ["jessica", "kevin", "vivian", "felicia", "andre",
                    "michelle", "brandon", "clarissa", "nicholas",
                    "angeline", "steven", "natasha"];

/* ═══════════════════════════════════════════════════════════════════════════
   FIVE PEOPLE TYPE IN FIVE WAYS

   ONE STYLE PER PERSON, APPLIED TO BOTH THEIR NAME AND THEIR SENTENCE, and
   that is the whole of why it reads as a person rather than as noise. Somebody
   who writes in capitals writes their name in capitals too; somebody who holds
   the last letter down does it in both places. Styling the two independently
   would give a meadow where the handwriting changes halfway through a flower.

   LOWER CASE IS STILL THE COMMONEST, at about four in ten, because it is what
   most people actually type into a box asking for a nickname. The point was
   never that lower case was wrong, it was that all five being lower case is a
   thing five strangers do not do.

   NOTHING HERE TOUCHES AN ANONYMOUS ALIAS. "Lovely Lily" is generated by this
   project rather than typed by anybody, so shouting it would be the project
   putting words in somebody's mouth. Their SENTENCE is still styled, since
   they did type that. */
const DEMO_TYPING = [["lower", 0.38], ["title", 0.34], ["stretch", 0.17], ["caps", 0.11]];
function pickTyping(rng) {
  let r = rng(), acc = 0;
  for (const t of DEMO_TYPING) { acc += t[1]; if (r < acc) return t[0]; }
  return "lower";
}
function typeLike(s, style) {
  if (!s) return s;
  if (style === "caps")  return s.toUpperCase();
  if (style === "title") return s.charAt(0).toUpperCase() + s.slice(1);
  if (style === "stretch") {
    /* The last letter held down, which is what a phone keyboard does when
       somebody leans on it. Only on a letter: a sentence ending in a full
       stop would come out "today..", which reads as a typo rather than as
       a person. */
    const last = s.charAt(s.length - 1);
    return /[a-z]/.test(last) ? s + last + last : s;
  }
  return s;
}
/* Small on purpose. The whole argument of the project is that the thing you
   noticed can be tiny, and five grand gratitudes in the meadow would quietly
   say the opposite to everybody who reads them. */
const DEMO_WORDS = [
  "the bus came straight away",
  "my mum called for no reason",
  "cold water after a hot walk",
  "someone held the lift",
  "finished a thing I kept putting off",
  "the cat sat on me",
  "a good orange",
  "rain on the window while I worked",
  "my friend texted first",
  "warm laundry",
  "found a song I forgot about",
  "nobody needed anything from me today"
];
let demoCache = null;
function demoFlowers() {
  if (DEMO_COUNT <= 0) return [];
  /* NEVER IN A CIRCLE. These exist so a quiet PUBLIC day is not a field of
     grass to somebody being shown the project; a circle of three friends
     opening their garden to find five strangers already in it is the exact
     opposite of what a circle is for, and the first thing anybody would ask
     is who those people are. */
  if (circleCode) return [];
  if (demoCache) return demoCache;
  /* One seeded generator, so the five are stable within a day and the SAME
     five for everybody looking at that date. `todayStr()` is the room key's
     own date, so they turn over at midnight with the garden. */
  const key = todayStr();
  let h = 2166136261;
  for (let i = 0; i < key.length; i++) { h ^= key.charCodeAt(i); h = Math.imul(h, 16777619); }
  const rnd = () => { h = Math.imul(h ^ (h >>> 15), 2246822507); h ^= h >>> 13; return ((h >>> 0) % 100000) / 100000; };

  const layers = ["back", "mid", "front", "mid", "front"];
  /* `addFlower`'s own ranges, so a demo stands exactly as tall as a real
     flower planted into that row would. Further back is taller. */
  const DEMO_STEM = { front: [0.16, 0.22], mid: [0.26, 0.32], back: [0.33, 0.39] };
  /* DRAWN WITHOUT REPLACEMENT. Picking independently from each list gave two
     flowers called "noor" and two people grateful for "warm laundry" in the
     same meadow, which reads as a bug rather than as five people: five
     strangers do not share a name, and the whole argument of the band is
     that everybody noticed something DIFFERENT. `take` removes what it
     returns, so the five cannot collide. */
  const take = (arr) => arr.splice(Math.floor(rnd() * arr.length), 1)[0];
  const names = DEMO_NAMES.slice();
  const words = DEMO_WORDS.slice();
  const out = [];
  for (let i = 0; i < DEMO_COUNT; i++) {
    const sp = speciesList[Math.floor(rnd() * speciesList.length)].id;
    /* ROUGHLY A THIRD ANONYMOUS, which is about what the identity row's own
       choices would produce.

       IT IS `anonAlias`, THE SAME ONE A REAL PLANTER GETS, handed the
       SEEDED generator so the five keep their names all day. It used to be
       a second, shorter adjective list written here, because `anonAlias`
       was declared inside `buildUI()` and calling it from `draw()` threw;
       that left one meadow naming its anonymous flowers two different ways,
       one alliterative and one not. The function moved out instead. */
    const isAnon = rnd() < 0.34;
    /* ONE HAND PER PERSON. See `typeLike` above: the same style goes on the
       name and on the sentence, because one person typed both. */
    const hand = pickTyping(rnd);
    const name = isAnon ? anonAlias(sp, rnd) : typeLike(take(names), hand);
    out.push({
      word: name,
      gratitude: typeLike(take(words), hand),
      look: null,
      anon: isAnon,
      demo: true,
      species: sp,
      layer: layers[i],
      /* Spread across the width in five bands with a little jitter, so they
         never stack and never line up either. */
      xNorm: (i + 0.5) / DEMO_COUNT + (rnd() - 0.5) * 0.09,
      baseY: 0, x: 0, stemLen: 0, size: 0,
      /* THE STEM COMES OFF THE LAYER, and it used to be one flat range for
         all five. `addFlower` has always given a back row flower a longer
         stem than a front row one, so the five demos were the only flowers
         in the meadow standing the same height whatever row they were in,
         and a back row at a front row's height is what reads as a garden
         with no depth in it. These are `addFlower`'s own bands. */
      stemNorm: DEMO_STEM[layers[i]][0] +
                rnd() * (DEMO_STEM[layers[i]][1] - DEMO_STEM[layers[i]][0]),
      sizeNorm: 0.034 + rnd() * 0.006,
      phase: rnd() * 360,
      petals: speciesPetalCount(sp),
      hue: Math.round(rnd() * 360),
      sat: defaultSat(sp),
      light: defaultLight(sp),
      /* WELL ABOVE ANY REAL INDEX, so a demo can never be mistaken for a
         planted flower by anything matching on `createdIndex`. */
      createdIndex: 900000 + i,
      growthStage: GROWTH_STAGES.BLOOM,
      growthStartTime: 0,
      isOld: true
    });
  }
  demoCache = out;
  return out;
}

/* THE DIFF COUNTS REAL FLOWERS ONLY, AND IT HAS TO ASK ABOUT THE DEMOS TOO.
   Two separate traps here, both found by measuring rather than reading.
   With five demos appended, `flowers` is permanently longer than
   `shared.flowers`, so the old test fired on EVERY frame and re-copied the
   whole room sixty times a second. And counting only the real ones is not
   enough either: on an EMPTY room, which is the exact case these exist for,
   `0 !== 0` is false, the block never runs, and the demos are never
   appended. Measured that way, with `total: 0` on a garden that should have
   had five. It has to fire while the demos are MISSING as well. */
const realCount = flowers.reduce((n, f) => n + (f.demo ? 0 : 1), 0);
const demoWant  = demoFlowers().length;
const demoHave  = flowers.length - realCount;
if (shared && shared.flowers &&
    (realCount !== shared.flowers.length || demoHave !== demoWant)) {
const oldMyFlower = (myLocalFlowerIndex >= 0 && myLocalFlowerIndex < flowers.length)
? flowers[myLocalFlowerIndex] : null;

flowers = shared.flowers.map(f => ({ ...f }));

for (let i = 0; i < flowers.length; i++) {
if (flowers[i].growthStage === undefined) {
flowers[i].growthStage = GROWTH_STAGES.BLOOM;
flowers[i].growthStartTime = 0;
}
}

if (oldMyFlower) {
for (let i = 0; i < flowers.length; i++) {
if (flowers[i].createdIndex === oldMyFlower.createdIndex &&
flowers[i].word === oldMyFlower.word) {
flowers[i].growthStage = oldMyFlower.growthStage;
flowers[i].growthStartTime = oldMyFlower.growthStartTime;
flowers[i].plantedTime = oldMyFlower.plantedTime;
flowers[i].isMyFlower = true;
myLocalFlowerIndex = i;
break;
}
}
}

flowers = flowers.concat(demoFlowers());

/* The room has just been re-copied, so anything that was marked mine was
   thrown away with the old array. `oldMyFlower` puts it back for a visit
   that planted; this is what puts it back for one that did not. */
claimMyFlower();

updateResponsiveFlowerLayout();
}

background(240);
drawSky();
drawSunGradient();
drawClouds();
/* The birds go in with the clouds, so the hills paint over them at the
   horizon exactly as they paint over a distant cloud. `drawingContext` is
   p5's own 2D context, already scaled by the pixel density, so garden-life
   draws in p5 units without knowing it is inside a sketch. */
if (window.GardenLife) GardenLife.sky(drawingContext, width, height, { horizon: height * 0.56, dir: 1 });

// Back row: stems + growing BEFORE hill, blooms AFTER hill
drawFlowersStemsOnly("back");
drawFlowersGrowingOnly("back");
drawHillsBack();
drawFlowersBloomsOnly("back");

// Mid row: stems + growing BEFORE hill, blooms AFTER hill
drawFlowersStemsOnly("mid");
drawFlowersGrowingOnly("mid");
drawHillsFront();
drawFlowersBloomsOnly("mid");

// Front row: stems + growing BEFORE hill, blooms AFTER hill
drawGround();
drawFlowersStemsOnly("front");
drawFlowersGrowingOnly("front");
drawGardeners();
drawForegroundHill();
drawFlowersBloomsOnly("front");

maybeSnapshot();

// Sparkles on top of everything
/* The butterflies and the motes go on LAST, over the flowers and over the
   labels, because they are in the air in front of the garden. They stay
   under drawNewestSparkles so the burst that fires when a flower is planted
   is still the brightest thing on screen. */
if (window.GardenLife) GardenLife.meadow(drawingContext, width, height, { horizon: height * 0.56 });

drawNewestSparkles();
drawBursts();

if (isSaving) {
drawSavedMessageBox();
return;
}

if (step === "garden") {
drawOverlayControls();

/* No hover box: a click or a tap opens the flower's card, the same card on
   every device. Hovering only marks the cursor as over something to press. */
if (!isTouchDevice) {
checkHover();
if (canvas && canvas.elt) canvas.elt.setAttribute("data-gg-hot", hoveredFlower ? "1" : "0");
hoverPeekTick();
}
}
}

/* ONE FLOWER A DAY, the same rule the personal garden has always had.
   Without it one person can fill the meadow on their own, and a shared garden
   that is mostly one voice is not shared.

   Two checks, because neither is enough alone. The ROOM is the honest one:
   today's flowers are right there in `shared.flowers`, so a name that has
   already planted is visible to everybody and cannot be hidden by clearing
   anything. The BROWSER marker catches the same person typing a fresh name,
   which the room cannot see.

   Neither is airtight, and that is the accepted cost of a garden anyone can
   plant in without an account: somebody determined can clear their storage
   and type a new name. The alternative was to require an account to plant at
   all, which was considered and turned down, because being able to try this
   in ten seconds is the point of the page. */
const SHARED_DAY_KEY = "gg_shared_last_planted";

function sharedPlantedToday(name) {
  try {
    if (localStorage.getItem(SHARED_DAY_KEY) === roomKey) return "browser";
  } catch (e) {}

  const n = String(name || "").trim().toLowerCase();
  if (n && shared && Array.isArray(shared.flowers)) {
    for (let i = 0; i < shared.flowers.length; i++) {
      if (String(shared.flowers[i].word || "").trim().toLowerCase() === n) return "name";
    }
  }
  return null;
}

function markSharedPlanted() {
  try { localStorage.setItem(SHARED_DAY_KEY, roomKey); } catch (e) {}
}

/* ═══════════════════════════════════════════════════════════════════════════
   WHICH FLOWER IS MINE, AFTER A RELOAD

   `isMyFlower` was set in ONE place, `addFlower`, and nothing ever put it
   back. So it survived exactly as long as the tab did: reload the page, open
   the garden on a laptop having planted on a phone, or simply come back an
   hour later, and the sketch no longer knew which of the flowers in the
   meadow was yours. Everything keyed on that flag went quiet with it, the
   sparkles first.

   TWO WAYS BACK, because neither covers the other. The room is keyed by the
   date and so is this note, so both expire with the garden.
     · THE INDEX, written here when you plant. It is the only thing that can
       find an ANONYMOUS flower, whose `word` is an invented alias that
       matches no name anybody could look up.
     · THE NAME, for a flower planted under an account on another device,
       which this browser has no note of at all.

   IT IS A LOCAL NOTE AND NOTHING GOES INTO THE ROOM. `createdIndex` is
   already public, so writing it down here tells nobody anything they could
   not read already, and the room stays exactly as honest as it was. */
const SHARED_MINE_KEY = "gg_shared_mine";

function rememberMine(f) {
  try { localStorage.setItem(SHARED_MINE_KEY, roomKey + "|" + f.createdIndex); } catch (e) {}
}

function claimMyFlower() {
  if (!flowers || !flowers.length) return;
  for (let i = 0; i < flowers.length; i++) if (flowers[i].isMyFlower) return;

  let idx = null;
  try {
    const raw = localStorage.getItem(SHARED_MINE_KEY) || "";
    const bits = raw.split("|");
    if (bits[0] === roomKey && bits[1] !== undefined) idx = Number(bits[1]);
  } catch (e) {}

  const me = (typeof myPlantedName === "function") ? myPlantedName() : "";
  for (let i = 0; i < flowers.length; i++) {
    const f = flowers[i];
    if (f.demo) continue;
    const byIndex = idx !== null && f.createdIndex === idx;
    const byName  = !!me && String(f.word || "").trim().toLowerCase() === me;
    if (byIndex || byName) {
      f.isMyFlower = true;
      /* NO `plantedTime`, DELIBERATELY. A flower reclaimed on a later visit
         was not planted just now, and writing the current moment in would be
         a lie the history could read back. Nothing needs it any more. */
      myLocalFlowerIndex = i;
      return;
    }
  }
}

/* Runs whenever the username step is shown or the name is typed, so somebody
   is told BEFORE they pick a flower rather than after. */
/* The sentence is written; go to the flowers, skipping the name step that no
   longer exists as a screen. Signed in, the account's name is the flower's. */
function goToFlowers() {
  const acc = window.GardenAccount;
  const u = (acc && acc.isLive() && acc.username()) || "";
  if (u) username = u;
  if (username && sharedPlantedToday(username)) { showStep("garden"); return; }
  showStep("select");
  drawSpeciesPreviews();
  syncSelectName();
}

/* THE FLOWER SCREEN NO LONGER CARRIES A NAME FIELD, so this is a no-op kept
   only because three call sites still reach for it and deleting it would mean
   chasing all three for nothing. `#select-name` is now on the CONFIRM card
   and `syncNameRow` owns it; this must NOT touch it, or it would hide the
   field the identity choice has just revealed. */
function syncSelectName() {}

function refreshUsernameStep() {
  if (!usernameNote || !usernameContinueBtn) return;
  const why = sharedPlantedToday(username);
  if (!why) {
    usernameContinueBtn.html("Continue to Flower Selection");
    if (window.applyAccountUsername) window.applyAccountUsername();
    else usernameNote.html("");
    return;
  }
  usernameNote.html(why === "name"
    ? "That name has already planted today. The garden takes one flower a day from each person, and it starts fresh tomorrow."
    : "You have planted today. The garden takes one flower a day, and it starts fresh tomorrow.");
  usernameContinueBtn.html("See today's garden");
}

function todayStr() {
const d = new Date();
const y = d.getFullYear();
const m = String(d.getMonth() + 1).padStart(2, "0");
const day = String(d.getDate()).padStart(2, "0");
return `${y}-${m}-${day}`;
}

function initDailyGarden() {
  if (partyIsHost()) {
    if (!shared.flowers) {
      partySetShared(shared, { flowers: [] });
    }
  }

  if (partyIsHost()) {
  shared.flowers = shared.flowers.filter(f => f.word !== "");
  flowers = shared.flowers.map(f => ({ ...f }));
}
  
  const arr = shared.flowers || [];
  // Make a local copy for this device only
  flowers = arr.map(f => ({ ...f }));

  updateResponsiveFlowerLayout();
}

function drawUserMessageForPNG(flower) {
if (!flower) return;

push();
textSize(18);
textAlign(CENTER, TOP);
noStroke();

const padding = 14;
const lineHeight = 22;
const maxWidth = 320;

const words = flower.gratitude.split(" ");
let lines = [];
let current = "";

for (let w of words) {
let test = current + w + " ";
if (textWidth(test) > maxWidth - padding * 2) {
lines.push(current.trim());
current = w + " ";
} else {
current = test;
}
}
if (current.trim().length > 0) lines.push(current.trim());

const boxW = maxWidth;
const boxH = padding * 2 + lines.length * lineHeight;

const x = width - boxW - 30;
const y = height - boxH - 140;

fill(255, 255, 255, 240);
rect(x, y, boxW, boxH, 10);

fill(0);
let ty = y + padding;
for (let line of lines) {
text(line, x + boxW / 2, ty);
ty += lineHeight;
}

pop();
}

function drawSavedMessageBox() {
const myFlower = getMyFlower();
if (!myFlower || !myFlower.gratitude) return;

const padding = 14;
const lineHeight = 20;

const maxBlockW = 440;
const blockW = min(width * 0.9, maxBlockW);

textSize(15);
const maxTextWidth = blockW - padding * 2;
const words = myFlower.gratitude.split(" ");
let lines = [];
let current = "";

for (let w of words) {
const test = current + w + " ";
if (textWidth(test) > maxTextWidth) {
lines.push(current.trim());
current = w + " ";
} else {
current = test;
}
}
if (current.trim().length > 0) lines.push(current.trim());
const titleH = 26;
const totalTextH = titleH + lines.length * lineHeight;

const centerX = width / 2;

const baseY = height * 0.78;

push();
colorMode(RGB);
textAlign(CENTER, TOP);
noStroke();

const label = `@${username.trim()}`;
fill(15, 81, 50);
textSize(18);
let y = baseY;
text(label, centerX, y);

y += titleH;
fill(40);
textSize(15);
for (let line of lines) {
text(line, centerX, y);
y += lineHeight;
}
pop();

const question = "What are you thankful for today?";
const invite   = "Come plant your own gratitude flower in the garden.";

push();
textAlign(CENTER, TOP);

const questionY = baseY + totalTextH + 16;

fill("#0f5132");
textSize(16);
text(question, centerX, questionY);

fill("#2f6f57");
textSize(14);
text(invite, centerX, questionY + 22);

pop();
}

function getMyFlower() {
if (!flowers || !flowers.length) return null;
/* `isMyFlower` FIRST, because an anonymous flower carries no name to match
   on and every anonymous flower's word is the same empty string: matching by
   word alone would hand back somebody else's. That flag is set when this
   visit plants and re-attached on every room update by `createdIndex`. */
for (let i = flowers.length - 1; i >= 0; i--) {
if (flowers[i].isMyFlower) return flowers[i];
}
if (!username) return null;
const myWord = username.trim().slice(0, 20);
for (let i = flowers.length - 1; i >= 0; i--) {
if (flowers[i].word === myWord) return flowers[i];
}
return null;
}

function saveGarden() {
}

function buildUI() {
const root = select("#ui-root");
const isNarrow = viewW() <= 768;

/* Landing */
/* ONE CHIP BUILDER FOR BOTH CIRCLE SCREENS, because the fork's screen and
   the in-circle row draw the same control and a second copy would drift the
   way everything else in this project does. */
function chip(row, label, onGo, muted) {
  const b = createButton(label).parent(row);
  b.style("padding", "7px 13px");
  b.style("border", "1.5px solid " + (muted ? "#dce9e5" : "#bde0d6"));
  b.style("border-radius", "var(--gg-r-pill)");
  b.style("background", muted ? "#f6faf8" : "#ffffff");
  b.style("color", muted ? "#6d8f8a" : "#1d6466");
  b.style("font-family", "Arial, Helvetica, sans-serif");
  b.style("font-size", "var(--gg-t-sm, 14px)");
  b.style("font-weight", muted ? "400" : "600");
  b.style("cursor", "pointer");
  b.style("pointer-events", "auto");
  b.mousePressed(onGo);
  return b;
}

/* ═══════════════════════════════════════════════════════════════════════════
   WHERE SHOULD IT GO? THE SHARED GARDEN FORKS LIKE THE PERSONAL ONE

   The personal garden opens on "Which way today?" and two choices, and this
   page now opens the same way with the question this page actually has:
   the open garden, or a circle.

   WHY A FORK RATHER THAN A ROW UNDER THE BUTTON. The circle was offered as a
   small second thing beneath the writing box, which made it a decision to
   notice while you were already answering a different one, and most people
   never saw it. Where a flower goes is not a footnote to writing it: it is
   the first thing to settle, it is settled once, and after that the page is
   about the sentence.

   IT IS THE SAME SHAPE AS THE PERSONAL GARDEN'S, deliberately, down to the
   two line buttons: a bold label saying where, and a quiet line under it
   saying who can read it. Somebody who has used one garden already knows how
   this screen works.

   NEITHER IS RECOMMENDED AND NEITHER IS THE DEFAULT. The open garden is
   first because it is the page's own name and the thing most people came
   for, not because a circle is lesser.

   ARRIVING BY A CIRCLE LINK SKIPS THIS ENTIRELY. The question has been
   answered by whoever sent the link, and asking it again would invite
   somebody to plant somewhere other than the garden they were invited to. */
whereWrap = createDiv().id("where-wrap").parent(root).addClass("gg-wrap");
whereWrap.style("display", "none");
whereWrap.style("z-index", "100");
whereWrap.style("pointer-events", "auto");

/* ═══════════ ONE QUESTION CONTAINER, AND IT IS THE PERSONAL GARDEN'S ═══════
   Measured at 1024 before this pass, the five cards this garden asks its
   questions on were 540, 540, 540, 540 and 420 wide, on three different
   paddings, while the personal garden asked the same kind of question on a
   card that is 460 everywhere. Nothing chose those numbers; they were
   written at different times, which is the whole of what "uniform them" is
   about.

   IT IS `gcard` IN `personal-garden-sketch.js`, CHARACTER FOR CHARACTER.
   The two sketches are hand ported copies of each other and this project
   already pays for that in seven places, so the rule is the growth
   sequence's own: **edit one and edit the other.**

   THE PICKER IS THE ONE EXCEPTION AND IT IS DELIBERATE. `selectCard` keeps
   its own width because eight tiles inside 404px of content fall to two
   columns and that screen gets considerably taller on a laptop. One stated
   exception beats five accidental widths. */
function gcard(wrap) {
  const c = createDiv().addClass("gg-card").parent(wrap);
  c.style("max-width", "460px");
  c.style("width", "min(460px, 92vw)");
  c.style("box-sizing", "border-box");
  c.style("padding", "24px 28px 20px 28px");
  return c;
}

const whereCard = gcard(whereWrap);
/* ═══════════ THE STEP'S QUESTION IS THE TITLE, NOT THE GARDEN'S NAME
   It read "The Shared Garden", which is the one entry screen in either
   garden that NAMED itself instead of asking anything: the personal
   garden's fork says "Which way today?" and this said where you were and
   never what was being decided. The two screens ask the same KIND of
   question and now both ask it.

   "Who should see it?" IS THE AXIS, not "where should it go": both choices
   are the shared garden, and the only thing that differs between "anyone
   who opens it today" and "only the people you give the code to" is who
   reads it afterwards.

   IT STAYS INSIDE THE CARD, and that is deliberate rather than a
   half-finished job. Every title in THIS garden is inside its card
   (circles, username, select, confirm and the meadow itself); every title
   in the personal garden is above it. Moving this one out would fix a
   difference between the gardens by inventing a worse one inside this one,
   and moving all six is a different job. */
createElement("h1", "Who should see it?").addClass("gg-title").parent(whereCard);
/* THE SECOND SENTENCE WENT WITH THE TITLE CHANGE. It read "One flower
   either way. Only who can read it changes", and the second half is now the
   heading directly above it, which is the lede-repeats-the-title fault this
   project has already cut twice from About. What is left is the half the
   title does NOT say: that choosing a circle does not buy you a second
   flower, you still plant one today. */
const whereSub = createP("One flower either way.")
  .addClass("gg-sub").parent(whereCard);
whereSub.style("margin-bottom", "18px");

/* The same two line button the personal garden's fork uses. The under line
   is what a visitor is actually choosing between, since "circle" on its own
   is a word from another app and could mean almost anything. */
/* ═══════════ AN ICON ON EACH CHOICE, THE SAME LANGUAGE AS THE PERSONAL
   GARDEN'S FORK. Stroked at 1.5 on a 24 box in `currentColor`, which is what
   the four corner controls draw in, rather than the solid fills the species
   use: these are interface, not flowers. A MEADOW of three stems for the
   open garden, because what that choice buys is other people's flowers
   standing beside yours; a RING of three for a circle, because that is the
   only picture of "a few people you chose" that needs no label. */
const ICO_MEADOW =
  '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">' +
  '<g stroke="currentColor" stroke-width="1.6" stroke-linecap="round">' +
  '<path d="M6 20.2v-5.1M12 20.2v-7.9M18 20.2v-6"/>' +
  '<circle cx="6" cy="13" r="2.1"/><circle cx="12" cy="10.2" r="2.4"/>' +
  '<circle cx="18" cy="12.1" r="2.1"/></g></svg>';
const ICO_CIRCLE =
  '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">' +
  '<circle cx="12" cy="12" r="7.1" stroke="currentColor" stroke-width="1.5"/>' +
  '<g fill="currentColor">' +
  '<circle cx="12" cy="4.9" r="2.1"/><circle cx="18.2" cy="15.6" r="2.1"/>' +
  '<circle cx="5.8" cy="15.6" r="2.1"/></g></svg>';

/* ══════════════════ TWO CHOICES SIDE BY SIDE, THE ICON ON TOP
   THE PERSONAL GARDEN'S FORK, TO THE NUMBER, on the author's instruction.
   These two were stacked full width with the icon inline beside the label,
   which is the shape the personal fork was rebuilt AWAY from and for the
   reason that applies here too: stacked full width, the one screen that
   offers a CHOICE reads as a list of two things to do in order. Side by side
   is what says either, not both.

   The two gardens' first screens ask the same KIND of question, so they are
   the same object: a two column grid at a 10px gap, a 30px icon on its own
   line, the label, then the sub at 12.5px and 0.85. The old card differed on
   five numbers at once (icon 19 inline, padding 11px 12px, line-height 1.25,
   sub margin 3px, sub opacity 0.88), none of which was a decision: they were
   simply written at a different time.

   THE CARD KEEPS ITS SUB WHERE THE FORK'S WAS CUT, and that is not an
   inconsistency. The fork's said "both end in the same place", which is pure
   reassurance and is Hortus's to say; this one says "only who can read it
   changes", which is the CONSEQUENCE of the choice and the one fact this
   project will not let a card leave out. */
const whereRow = createDiv().parent(whereCard);
whereRow.style("display", "grid");
whereRow.style("grid-template-columns", "1fr 1fr");
whereRow.style("gap", "10px");
whereRow.style("margin-top", "4px");

function whereBtn(label, under, icon, fn) {
  const b = createButton("").parent(whereRow);
  b.addClass("gg-hov");
  b.html('<span style="display:block;margin:0 auto 7px;width:30px;height:30px">' +
         (icon || "") + '</span>' +
         '<span style="display:block">' + label + '</span>' +
         '<span style="display:block;font-weight:400;font-size:var(--gg-t-xs, 12px);' +
         'opacity:0.85;margin-top:auto;padding-top:5px">' + under + '</span>');
  /* THE SUB SITS AT THE BOTTOM, `margin-top:auto` INSIDE A FLEX COLUMN, and
     that is what keeps the pair level. "Today's open garden" wraps to two
     lines where "A circle" takes one, so with the sub following the label
     the two sub lines started at different heights and the pair read as
     uneven. The grid already stretches both buttons to one height, so
     pushing the sub down aligns the icons at the top AND the subs at the
     bottom with only the label block differing. The landing page's own cards
     solve the same fault by RESERVING two lines, which needs a measured
     number and leaves dead space at any width where both labels fit on one;
     this needs neither. */
  b.style("display", "flex");
  b.style("flex-direction", "column");
  b.style("background", "#1d6466");
  b.style("color", "#fff9e3");
  b.style("border", "none");
  b.style("border-radius", "var(--gg-r-ctl)");
  b.style("padding", "16px 12px 15px");
  b.style("font-size", "var(--gg-t-md, 16px)");
  b.style("font-weight", "700");
  b.style("line-height", "1.3");
  b.style("width", "100%");
  b.style("cursor", "pointer");
  b.style("margin-bottom", "0");
  b.style("pointer-events", "auto");
  /* THE ICONS ARE STROKED AT 1.5 ON A 24 BOX, so they have to be told to
     fill the 30px slot rather than keeping their own 19px width. */
  b.elt.querySelectorAll("svg").forEach(function (sv) {
    sv.setAttribute("width", "30");
    sv.setAttribute("height", "30");
    sv.style.display = "block";
  });
  b.mousePressed(fn);
  return b;
}
whereBtn("Today's open garden", "Anyone who opens it today can read it",
         ICO_MEADOW, () => showStep("landing"));
whereBtn("A circle", "Only the people you give the code to",
         ICO_CIRCLE, () => showStep("circles"));

const wherePeek = createButton("Or look at today's garden first").parent(whereCard);
wherePeek.style("display", "block");
wherePeek.style("width", "100%");
wherePeek.style("margin", "12px 0 0");
wherePeek.style("padding", "8px 4px");
wherePeek.style("background", "none");
wherePeek.style("border", "none");
wherePeek.style("color", "#2c7a7b");
wherePeek.style("font-size", "var(--gg-t-sm, 14px)");
wherePeek.style("text-decoration", "underline");
wherePeek.style("cursor", "pointer");
wherePeek.style("pointer-events", "auto");
wherePeek.mousePressed(() => { browsing = true; showStep("garden"); });

/* ═══════════════════════════════════════════════════════════════════════════
   THE CIRCLE SCREEN: make one, join one, or go back to one you are in

   This is the second half of the fork, and everything about how a circle
   WORKS is written at the top of this file beside `CIRCLES_KEY`. What is
   here is only the three things somebody can do about one.

   IT SAYS WHAT A CIRCLE CANNOT PROMISE, in the line under the heading.
   Anybody handed the code is in, so the copy says "only the people you give
   the code to" and never "private": the page must not imply a guarantee the
   mechanism cannot enforce. */
circlesWrap = createDiv().id("circles-wrap").parent(root).addClass("gg-wrap");
circlesWrap.style("display", "none");
circlesWrap.style("z-index", "100");
circlesWrap.style("pointer-events", "auto");

const circlesCard = gcard(circlesWrap);
createElement("h1", "A circle").addClass("gg-title").parent(circlesCard);
createP("A garden only the people you give the code to can see. It empties at midnight, like the open one.")
  .addClass("gg-sub").parent(circlesCard);

const circleRow = createDiv().parent(circlesCard);
circleRow.style("display", "flex");
circleRow.style("flex-wrap", "wrap");
circleRow.style("justify-content", "center");
circleRow.style("gap", "7px");
circleRow.style("margin", "4px 0 0");

chip(circleRow, "Make a circle", () => {
  const code = makeCode();
  /* NAMED BY THE PERSON MAKING IT, because "quiet-fern-moth" is a good thing
     to read down a phone and a poor thing to find in a list next week. The
     prompt is the browser's, which is plain, and that is the right weight
     for a thing that takes two seconds: a card of its own would make making
     a circle feel like setting up an account, which is what this avoids. */
  askCard({
    title: "Name this circle",
    note: "Its code is " + code + ". Anybody you give that to can plant in it.",
    value: "Our circle",
    ok: "Make it"
  }, (name) => {
    rememberCircle(code, String(name).trim().slice(0, 28) || code);
    location.href = circleLink(code);
  });
});

chip(circleRow, "Join with a code", () => {
  askCard({
    title: "Join a circle",
    note: "Paste the code a friend gave you, or the whole link.",
    hint: "quiet-fern-moth",
    ok: "Join"
  }, (v) => {
    if (!v) return;
    let code = cleanCode(v);
    /* A WHOLE LINK PASTED IN IS THE NORMAL CASE, since that is what somebody
       is sent. Pulling the code out of it beats telling them off. */
    const m = String(v).match(/[?&]circle=([^&#\s]+)/);
    if (m) code = cleanCode(decodeURIComponent(m[1]));
    if (!code) return;
    /* THE SECOND CARD OPENS FROM THE FIRST'S CALLBACK, which is the one
       place the callback shape costs something: with `prompt` these two read
       as consecutive lines. `askCard` refuses to open over itself, so the
       close has to have finished, and it has: `done` is called after
       `close`. */
    askCard({
      title: "Joined",
      note: "What do you call this circle? This is only for your own list.",
      value: code,
      ok: "Save it"
    }, (label) => {
      rememberCircle(code, String(label).trim().slice(0, 28) || code);
      location.href = circleLink(code);
    });
  });
});

/* ═══════════════════════════════════════════════════════════════════════════
   YOUR CIRCLES: THE WAY BACK, WITHOUT THE LINK

   A circle is a code in a room key, so returning to one is a navigation and
   nothing more. What was missing was anywhere to navigate FROM: the browser
   had remembered every circle it had been in since the feature was built,
   and nothing ever showed that list, so the only way back was the original
   message.

   THERE WAS A LIST ONCE AND IT WAS TAKEN OUT, because the first thing it
   produced was "what is quiet-fern-moth": a code somebody had joined once
   with no context, which reads as a bug rather than as a shortcut. What was
   wrong was the NAMING, not the list, so a circle is shown by the name its
   owner gave it, joining asks for one, and anything still carrying a bare
   code can be named from the card it is standing in.

   IT IS LOCAL AND IT IS NOT A MEMBERSHIP LIST. Planting here still takes no
   account, so this is a note this browser keeps, like the once a day marker.
   Clearing storage loses the list and loses nothing else: the circle is
   still there and the code still opens it, which is exactly what "anybody
   you give the code to is in" means.

   LEAVING IS `forgetCircle` AND IT ONLY FORGETS. It cannot remove anybody
   from a circle, because there is nobody to remove; it takes the row off
   this browser. The confirm says so rather than saying "Leave", which would
   promise what the mechanism cannot do. */
const circleList = createDiv().parent(circlesCard);
circleList.style("margin", "14px 0 0");

function paintCircleList() {
  circleList.html("");
  const list = myCircles().filter(c => c.code !== circleCode);
  if (!list.length) { circleList.style("display", "none"); return; }
  circleList.style("display", "block");

  const lab = createP(list.length === 1 ? "A circle you are in:" : "Circles you are in:")
    .parent(circleList);
  lab.style("font-family", "Arial, Helvetica, sans-serif");
  lab.style("font-size", "var(--gg-t-xs, 12px)");
  lab.style("letter-spacing", "0.08em");
  lab.style("text-transform", "uppercase");
  lab.style("color", "#6d8f8a");
  lab.style("margin", "0 0 7px");

  const row = createDiv().parent(circleList);
  row.style("display", "flex");
  row.style("flex-wrap", "wrap");
  row.style("justify-content", "center");
  row.style("gap", "7px");

  list.forEach(c => {
    /* A CHIP AND ITS CROSS ARE TWO BUTTONS IN ONE PILL, not one button that
       does two things depending on where it was hit. The pill is the border,
       so the pair reads as one object. */
    const pill = createDiv().parent(row);
    pill.style("display", "inline-flex");
    pill.style("align-items", "stretch");
    pill.style("border", "1.5px solid #bde0d6");
    pill.style("border-radius", "var(--gg-r-pill)");
    pill.style("overflow", "hidden");
    pill.style("background", "#ffffff");

    const go = createButton(c.name || c.code).parent(pill);
    go.style("padding", "7px 6px 7px 13px");
    go.style("border", "none");
    go.style("background", "none");
    go.style("color", "#1d6466");
    go.style("font-family", "Arial, Helvetica, sans-serif");
    go.style("font-size", "var(--gg-t-sm, 14px)");
    go.style("font-weight", "600");
    go.style("max-width", "190px");
    go.style("overflow", "hidden");
    go.style("text-overflow", "ellipsis");
    go.style("white-space", "nowrap");
    go.style("cursor", "pointer");
    go.style("pointer-events", "auto");
    go.attribute("title", "Open " + (c.name || c.code) + " (" + c.code + ")");
    go.mousePressed(() => { location.href = circleLink(c.code); });

    const x = createButton("&times;").parent(pill);
    x.style("padding", "7px 11px 7px 7px");
    x.style("border", "none");
    x.style("background", "none");
    x.style("color", "#8fb3ae");
    x.style("font-family", "Arial, Helvetica, sans-serif");
    x.style("font-size", "15px");
    x.style("line-height", "1");
    x.style("cursor", "pointer");
    x.style("pointer-events", "auto");
    x.attribute("aria-label", "Forget " + (c.name || c.code));
    x.attribute("title", "Take this off your list. The circle itself stays.");
    x.mousePressed(() => {
      if (!window.confirm(
        'Take "' + (c.name || c.code) + '" off this list?\n\n' +
        "The circle itself carries on and its code still works, so anybody " +
        "with the link can send it to you again.")) return;
      forgetCircle(c.code);
      paintCircleList();
    });
  });
}
paintCircleList();
repaintCircles = paintCircleList;

const circlesBack = createButton("Back").parent(circlesCard);
circlesBack.addClass("gg-hov");
circlesBack.style("background", "#e0e0e0");
circlesBack.style("color", "#666");
circlesBack.style("border", "none");
circlesBack.style("border-radius", "var(--gg-r-pill)");
circlesBack.style("padding", "11px");
circlesBack.style("font-size", "var(--gg-t-sm, 14px)");
circlesBack.style("width", "100%");
circlesBack.style("margin", "16px 0 0");
circlesBack.style("cursor", "pointer");
circlesBack.style("pointer-events", "auto");
circlesBack.mousePressed(() => showStep("where"));

landingWrap = createDiv().id("landing-wrap").parent(root).addClass("gg-wrap");
landingWrap.style("display", "flex");
landingWrap.style("z-index", "100");
landingWrap.style("pointer-events", "auto");

const card = gcard(landingWrap);
/* ARRIVING BY LINK IS JOINING. Somebody handed a circle's link has plainly
   been invited into it, so it goes into this browser's list on arrival and
   they never have to keep the message it came in. The code is its own name
   until whoever made it tells them a better one. */
if (circleCode && !myCircles().some(c => c.code === circleCode)) rememberCircle(circleCode, circleCode);

createElement("h1", circleCode ? circleName() : "The Shared Garden").addClass("gg-title").parent(card);
createP(circleCode
  ? "A circle. Only the people with this link plant here."
  : "Plant one thing you're grateful for.")
.addClass("gg-sub")
.parent(card);

gratitudeField = createElement("textarea").parent(card);
gratitudeField.attribute("maxlength", "100");
gratitudeField.attribute("placeholder", "I am grateful for...");
gratitudeField.style("width", "100%");
gratitudeField.style("box-sizing", "border-box");
gratitudeField.style("border", "2px solid #bde0d6");
gratitudeField.style("border-radius", "var(--gg-r-ctl)");
gratitudeField.style("height", "110px");
gratitudeField.style("padding", "18px 16px 16px 16px");
gratitudeField.style("font-size", "var(--gg-t-md, 16px)");
gratitudeField.style("resize", "vertical");
gratitudeField.style("pointer-events", "auto");
gratitudeField.input(() => {
gratitudeText = gratitudeField.elt.value;
charCount.html(`${gratitudeText.length}/100`);
});

/* ═══════════════════════════════════════════════════════════════════════════
   WHAT CAME ACROSS FROM THE PERSONAL GARDEN

   The other garden writes one note into this browser when somebody presses
   "Share it in the shared garden" after planting: the sentence they wrote,
   the species and the hue, keyed by today's date. This reads it ONCE and
   clears it, so a reload is a blank card again and nobody's gratitude sits
   in storage longer than the walk between two pages.

   THE DATE IS CHECKED, so a note left by a tab closed yesterday cannot
   pre-fill tomorrow's meadow with a sentence about a different day.

   IT IS FILLED IN, NOT SENT. The box is a box: it can be edited, emptied, or
   abandoned, the flower is still chosen on the picker and the planting still
   takes the hold. Nothing about the once a day rule changes either, so
   somebody who has already planted here is refused exactly as before. */
let carried = null;
try {
  const raw = localStorage.getItem("gg_carry_to_shared");
  if (raw) {
    localStorage.removeItem("gg_carry_to_shared");
    const c = JSON.parse(raw);
    if (c && c.day === todayStr()) carried = c;
  }
} catch (e) {}
if (carried && carried.gratitude) {
  gratitudeField.elt.value = carried.gratitude;
  gratitudeText = carried.gratitude;
  const note = createP("Brought over from your own garden. Change it or leave it.")
    .parent(card);
  note.style("font-family", "Arial, Helvetica, sans-serif");
  note.style("font-size", "var(--gg-t-xs, 12px)");
  note.style("color", "#5a9e8e");
  note.style("text-align", "left");
  note.style("margin", "6px 0 0");
  /* THE FLOWER COMES TOO, BUT ONLY AS A STARTING POINT. The picker opens on
     the species and the hue they planted at home, so the two gardens show
     the same flower when somebody meant them to; every tile is still live
     and changing it costs one tap. Carrying the sentence and NOT the flower
     was the alternative, and it would have made the same gratitude grow as
     two different plants. */
  if (carried.species) chosenSpecies = carried.species;
  if (typeof carried.hue === "number") chosenHue = carried.hue;
}

charCount = createP(carried && carried.gratitude ? (carried.gratitude.length + "/100") : "0/100").style("text-align", "right").parent(card);
continueBtn = createButton("Continue").addClass("gg-btn").parent(card);
/* ONE ACTION, TWO WAYS IN. The button and the Enter key run the identical
   function, including its refusal on an empty box, so the key can never be
   a second route through the flow with different rules. */
const landingGo = () => {
if (!gratitudeText.trim()) return;
browsing = false;
goToFlowers();
};
continueBtn.mousePressed(landingGo);
if (window.GardenEnter) GardenEnter.on(gratitudeField, landingGo);

/* A WAY IN WITHOUT WRITING ANYTHING FIRST. It is a quiet text link under the
   button rather than a second button, because it is the smaller of the two
   things to do here and a pair of equal buttons would make choosing one of
   them a decision.
   NOTHING IS LOST BY TAKING IT: whatever has been typed stays in the field,
   and the way back is on screen the whole time you are looking. */
/* ═══════════════════════════════════════════════════════════════════════════
   IN A CIRCLE, THE LANDING CARD SAYS SO AND CARRIES THE LINK

   The MAKING and JOINING of circles is a screen of its own now, reached from
   the fork before this one; see `circlesWrap` below. What stays here is what
   is true only while you are standing IN a circle: which one it is, how to
   hand it on, and the way back out to the open garden.

   IT IS NOT ON THE OPEN GARDEN'S CARD AT ALL. It used to be, as a row under
   the button offering a circle to everybody who arrived, which put a second
   decision underneath the one thing this page exists for. The fork asks that
   question properly, once, before anybody starts writing. */
if (circleCode) {
  const circleBox = createDiv().parent(card);
  circleBox.style("margin", "16px 0 0");
  circleBox.style("padding", "14px 0 0");
  circleBox.style("border-top", "1px solid #e6efed");
  circleBox.style("text-align", "left");

  const circleHead = createP("You are in the circle <b>" + circleName() + "</b>.")
    .parent(circleBox);
  circleHead.style("font-family", "Arial, Helvetica, sans-serif");
  circleHead.style("font-size", "var(--gg-t-sm, 14px)");
  circleHead.style("line-height", "1.5");
  circleHead.style("color", "#2f6260");
  circleHead.style("margin", "0 0 9px");

  const circleRow = createDiv().parent(circleBox);
  circleRow.style("display", "flex");
  circleRow.style("flex-wrap", "wrap");
  circleRow.style("gap", "7px");

  chip(circleRow, "Copy the link", () => {
    const link = circleLink(circleCode);
    const say = ok => { circleHead.html(ok
      ? "Link copied. Anybody you send it to can plant in <b>" + circleName() + "</b>."
      : "Your circle's link is <b>" + link + "</b>"); };
    try { navigator.clipboard.writeText(link).then(() => say(true), () => say(false)); }
    catch (e) { say(false); }
  });
  chip(circleRow, "Today's open garden", () => {
    location.href = location.origin + location.pathname;
  }, true);
  /* NAMING A CIRCLE YOU ARRIVED AT BY LINK. Somebody handed a link has
     plainly been invited, so the page does not interrogate them on arrival:
     it remembers the circle under its own code and offers the name here,
     once, and only while the name IS still the code. */
  if (circleName() === circleCode) {
    chip(circleRow, "Name this circle", () => {
      askCard({
        title: "Name this circle",
        note: "This is only for your own list, so pick anything.",
        value: circleCode,
        ok: "Save it"
      }, (label) => {
        rememberCircle(circleCode, String(label).trim().slice(0, 28) || circleCode);
        circleHead.html("You are in the circle <b>" + circleName() + "</b>.");
      });
    }, true);
  }
}
const peekLink = createButton("Or look at today's garden first").parent(card);
peekLink.style("display", "block");
peekLink.style("width", "100%");
peekLink.style("margin", "10px 0 0");
peekLink.style("padding", "8px 4px");
peekLink.style("background", "none");
peekLink.style("border", "none");
peekLink.style("color", "#2c7a7b");
peekLink.style("font-size", "var(--gg-t-sm, 14px)");
peekLink.style("text-decoration", "underline");
peekLink.style("cursor", "pointer");
peekLink.style("pointer-events", "auto");
peekLink.mousePressed(() => { browsing = true; showStep("garden"); });

/* A WAY BACK TO THE FORK, so choosing the open garden is not a one way door.
   Only outside a circle: in one, the fork was never shown, and the way out
   is "Today's open garden" in the row above, which is a navigation rather
   than a step. */
if (!circleCode) {
  const backToWhere = createButton("Back").parent(card);
  backToWhere.style("display", "block");
  backToWhere.style("width", "100%");
  backToWhere.style("margin", "2px 0 0");
  backToWhere.style("padding", "8px 4px");
  backToWhere.style("background", "none");
  backToWhere.style("border", "none");
  backToWhere.style("color", "#6d8f8a");
  backToWhere.style("font-size", "var(--gg-t-sm, 14px)");
  backToWhere.style("cursor", "pointer");
  backToWhere.style("pointer-events", "auto");
  backToWhere.mousePressed(() => showStep("where"));
}

/* Username */
usernameWrap = createDiv().id("username-wrap").parent(root).addClass("gg-wrap");
usernameWrap.style("z-index", "100");
usernameWrap.style("pointer-events", "auto");

const usernameCard = gcard(usernameWrap);

createElement("h2", "Choose Your Username").addClass("gg-title").parent(usernameCard);
createP("Your chosen name will appear on your flower in the garden")
.addClass("gg-sub")
.parent(usernameCard);

usernameField = createElement("textarea").parent(usernameCard);
usernameField.attribute("maxlength", "20");
usernameField.attribute("placeholder", "Enter your name or nickname...");
usernameField.attribute("rows", "1");
usernameField.style("width", "100%");
usernameField.style("box-sizing", "border-box");
usernameField.style("border", "2px solid #bde0d6");
usernameField.style("border-radius", "var(--gg-r-ctl)");
usernameField.style("height", "110px");
usernameField.style("padding", "18px 16px 16px 16px");
usernameField.style("font-size", "var(--gg-t-md, 16px)");
usernameField.style("margin-bottom", "20px");
usernameField.style("resize", "none");
usernameField.style("pointer-events", "auto");
usernameField.input(() => {
username = usernameField.elt.value;
refreshUsernameStep();
});

usernameNote = createP("").parent(usernameCard);
usernameNote.style("font-size", "var(--gg-t-xs, 12px)");
usernameNote.style("color", "#2c7a7b");
usernameNote.style("margin", "-12px 0 14px");
usernameNote.style("text-align", "left");

/* Signed in, the name is the account's and cannot be edited, so a flower in
   the meadow is traceable to a real account rather than to whoever typed that
   word today. Signed out, the free text box works exactly as it always has,
   which is what keeps the shared garden something anyone can try without an
   account. */
window.applyAccountUsername = function () {
if (!usernameField) return;
const acc = window.GardenAccount;
const u = (acc && acc.isLive() && acc.username()) || "";
if (u) {
username = u;
usernameField.elt.value = u;
usernameField.elt.readOnly = true;
usernameField.style("background", "#f1f8f7");
usernameField.style("color", "#5a8f8d");
usernameNote.html("Signed in as " + u + ", so your flower carries this name.");
syncSelectName();
/* THE ACCOUNT ARRIVES AFTER THE ROOM DOES, which is a network race and not
   an edge case: `claimMyFlower` runs on a room copy, and at that moment
   there may be no name to match on yet. This is the other end of it, so a
   flower planted on another device is found the moment the session lands. */
if (typeof claimMyFlower === "function") claimMyFlower();
if (typeof sharedPlantedToday === "function" && sharedPlantedToday(u)) refreshUsernameStep();
} else {
usernameField.elt.readOnly = false;
usernameField.style("background", "#ffffff");
usernameField.style("color", "#1d6466");
usernameNote.html("");
syncSelectName();
}
};
if (window.GardenAccount) GardenAccount.onChange(window.applyAccountUsername);
else window.applyAccountUsername();

usernameContinueBtn = createButton("Continue to Flower Selection")
.addClass("gg-btn")
.parent(usernameCard);
usernameContinueBtn.mousePressed(() => {
if (!username.trim()) return;
/* Already planted: this button shows the garden instead of the picker. */
if (sharedPlantedToday(username)) { showStep("garden"); return; }
showStep("select");
drawSpeciesPreviews();
});

const backBtn1 = createButton("Back").addClass("gg-back").parent(usernameCard);
backBtn1.mousePressed(() => showStep("landing"));

/* Select */
selectWrap = createDiv().id("select-wrap").parent(root).addClass("gg-wrap");
selectWrap.style("z-index", "100");
selectWrap.style("pointer-events", "auto");
selectWrap.style("padding", isNarrow ? "10px 8px 8px" : "20px 12px");
selectWrap.style("align-items", "center");

const selectCard = createDiv().addClass("gg-card").parent(selectWrap);
selectCard.style("box-sizing", "border-box");
selectCard.style("width", isNarrow ? "96vw" : "540px");
selectCard.style("max-width", isNarrow ? "540px" : "640px");
selectCard.style("display", "flex");
selectCard.style("flex-direction", "column");
selectCard.style("justify-content", "flex-start");
selectCard.style("max-height", isNarrow ? "calc(100dvh - 40px)" : "calc(100vh - 60px)");

if (isNarrow) {
selectCard.style("padding", "34px 22px 28px");
} else {
selectCard.style("padding", "26px 24px 18px");
}

const titleText = "Choose Your Flower";
const selectTitle = createElement("h2", titleText)
.addClass("gg-title")
.parent(selectCard);

selectTitle.style("text-align", "center");
/* NO SIZE OVERRIDE ON A PHONE. It set 28 here while the stylesheet's own
   768 block already takes every `.gg-title` down, so the picker was the one
   screen in the garden whose title did not follow the others. */
if (isNarrow) {
selectTitle.style("line-height", "1.2");
selectTitle.style("margin", "0 auto 4px auto");
} else {
selectTitle.style("margin", "0 0 8px 0");
}

const selectSub = createP("Pick today's flower.")
.addClass("gg-sub")
.parent(selectCard);
selectSub.style("margin", "4px 0 16px 0");
selectSub.style("text-align", "center");
selectSub.style("color", "#1f7460");

const grid = createDiv().addClass("gg-grid").parent(selectCard);
grid.style("flex", "1 1 auto");
if (isNarrow) {
grid.style("gap", "10px");
grid.style("margin-top", "6px");
} else {
grid.style("margin-top", "12px");
}

speciesList.forEach(sp => {
const tile = createDiv().addClass("gg-tile").parent(grid);
tile.style("pointer-events", "auto");
tile.style("overflow", "visible");

const holder = createDiv().addClass("preview-holder").parent(tile);
holder.style("overflow", "visible");

if (isNarrow) {
tile.style("padding", "2px 2px 4px 2px");
tile.style("min-height", "76px");
holder.style("height", "34px");
holder.style("width", "70px");
} else {
holder.style("height", "100px");
holder.style("width", "140px");
}
holder.style("display", "flex");
holder.style("align-items", "center");
holder.style("justify-content", "center");

const nameSpan = createSpan(sp.name).parent(tile);
nameSpan.style("font-weight", "700");
nameSpan.style("margin-top", "4px");
nameSpan.style("text-align", "center");
nameSpan.style("width", "100%");
nameSpan.style("color", "#0f5132");
if (isNarrow) {
nameSpan.style("font-size", "var(--gg-t-sm, 14px)");
}

const meaningSpan = createSpan(sp.meaning).addClass("gg-tile-meaning").parent(tile);
meaningSpan.style("text-align", "center");
meaningSpan.style("width", "100%");
meaningSpan.style("color", "#2c7a7b");
meaningSpan.style("line-height", "1.2");
/* ONE SIZE, `--gg-t-xs`. It was 9 on a phone and 11 on a laptop with the
   stylesheet forcing 11.5 over both, so one line of text had three values
   and the one that actually painted was in neither branch. */
meaningSpan.style("font-size", "var(--gg-t-xs, 12px)");
tile.mousePressed(() => {
  /* NO NAME GUARD HERE ANY MORE, and leaving it in was a real bug. It read
     `if (!username.trim()) { ...ask for a name...; return; }`, which was
     right while the field sat at the top of THIS card. The field moved to
     the confirm step, so `username` is empty here for anybody signed out:
     every tile press was refused, and the warning it wrote went onto a card
     that is not on screen. The picker simply did nothing.

     THE ONCE A DAY CHECK STAYS BUT ONLY WHEN THERE IS A NAME TO CHECK.
     Signed in there is one and this catches it early; signed out there is
     nothing to look up yet, and the plant button checks again anyway, which
     is the check that has always been the authority. */
  if (username.trim() && sharedPlantedToday(username)) { refreshUsernameStep(); return; }
  chosenSpecies = sp.id;
  showStep("confirm");
});

speciesButtons[sp.id] = { tile, holder };
});
const backBtnSelect = createButton("Back")
.addClass("gg-back")
.parent(selectCard);
backBtnSelect.mousePressed(() => showStep("landing"));

/* THE NAME IS ASKED FOR HERE, AND ONLY WHEN IT HAS TO BE. It had a whole step
   of its own between the sentence and the flowers. Signed in, a flower is
   planted under the account's username and cannot be renamed, so that step
   asked a question it already knew the answer to. Signed out, the same field
   is moved to the top of this screen, so there is still one screen fewer. The
   old step is still built, because its note and its planted-today check are
   reused, but nothing sends anybody to it. */
/* THE NAME IS NOT ASKED FOR HERE ANY MORE. It sat above the flower grid, so
   the first thing this garden asked was who you are, before you had chosen
   anything and before anybody had said the flower could be anonymous. Asking
   for a name and then offering anonymity a screen later is asking for
   something you may not need. The field moved to the CONFIRM card, where the
   identity question already lives, and shows only if "My name" is chosen. */
backBtnSelect.style("margin-top", "8px");

/* Confirm / Customize Color */
const confirmWrap = createDiv().id("confirm-wrap").parent(root).addClass("gg-wrap");
confirmWrap.style("z-index", "100");
confirmWrap.style("pointer-events", "auto");
confirmWrap.style("display", "none");
/* No wash over the viewport. At 85 percent opaque this hid the sky, hills and
   ground behind it, so the garden appeared to vanish the moment you reached
   the colour step. Every other step leaves the wrap transparent and lets its
   card stand on the scene, and the card carries its own background. */

/* IT WAS 420 WIDE WITH A 28px TITLE, the narrowest card and the smallest
   title in a garden whose other five ran 540 and 42. `text-align: center` is
   the only thing here that is this card's own. */
const confirmCard = gcard(confirmWrap);
confirmCard.style("text-align", "center");

createElement("h2", "Your Flower").addClass("gg-title").style("margin-bottom", "8px").parent(confirmCard);

/* The same line the personal garden puts under its heading, species then what
   it stands for, so the meaning is still in front of you at the colour step
   and not only back on the grid where you picked it. */
const confirmMeaning = createDiv().id("confirm-meaning").parent(confirmCard);
confirmMeaning.style("text-align", "center");
confirmMeaning.style("font-size", "var(--gg-t-sm, 14px)");
confirmMeaning.style("color", "#2c7a7b");
confirmMeaning.style("font-style", "italic");
confirmMeaning.style("margin-bottom", "4px");

const confirmPreviewHolder = createDiv().id("confirm-preview").parent(confirmCard);
confirmPreviewHolder.style("width", "140px");
confirmPreviewHolder.style("height", "140px");
confirmPreviewHolder.style("margin", "12px auto");

const confirmColorLabel = createP("Choose your flower color:").parent(confirmCard);
confirmColorLabel.style("font-size", "var(--gg-t-sm, 14px)");
confirmColorLabel.style("color", "#0f5132");
confirmColorLabel.style("margin", "12px 0 8px 0");

const confirmSlider = createSlider(0, 360, chosenHue);
confirmSlider.parent(confirmCard);
confirmSlider.addClass("gg-hue-slider");
confirmSlider.style("width", "100%");
confirmSlider.style("pointer-events", "auto");
confirmSlider.style("margin-bottom", "16px");
const confirmSliderEl = confirmSlider.elt;
confirmSliderEl.style.background = "linear-gradient(90deg,#f7a9a8,#f4e98c,#9be4a5,#8dd7f5,#c9a4f9,#f79ad3,#f7a9a8)";
confirmSliderEl.style.borderRadius = "999px";
confirmSlider.input(() => {
  chosenHue = confirmSlider.value();
  updateConfirmPreview();
});

/* ------------------------------------------------- who this flower is from
   THREE WAYS, AND THE MIDDLE ONE IS WHAT THE GARDEN ALWAYS DID. Somebody who
   touches none of this gets exactly the meadow they got before, which is why
   "name" is the default rather than the safest option: making anonymous the
   default would empty the garden of people to buy a setting most visitors
   never open, and the whole point of a shared garden is that it is shared.
   THE GARDENER OPTION ONLY APPEARS IF THERE IS ONE. Offered to somebody who
   has never been to the studio it is a control that does nothing, and a line
   under the row says where to go instead. */
/* A RULE AND AN EYEBROW, because this is not another styling choice. It sat
   at the colour label's exact size and colour, so a question about whether
   your name goes on a public flower looked like a peer of "choose your
   flower color". The rule is where the card stops being about the bloom and
   starts being about you, and the eyebrow is the page's own language for a
   section beginning. It stays AFTER the colour on purpose: that keeps the
   two flower choices together and leaves the privacy line as the last thing
   read before the button that acts on it. */
const idRule = createDiv().parent(confirmCard);
idRule.style("height", "1px");
idRule.style("background", "#d9ece5");
idRule.style("margin", "18px 0 14px 0");

const idLabel = createP("Who is this from?").parent(confirmCard);
idLabel.style("font-size", "var(--gg-t-xs, 12px)");
idLabel.style("font-weight", "700");
idLabel.style("letter-spacing", "0.07em");
idLabel.style("text-transform", "uppercase");
idLabel.style("color", "#0f5132");
idLabel.style("margin", "0 0 10px 0");

const idRow = createDiv().parent(confirmCard);
idRow.style("display", "flex");
idRow.style("gap", "6px");
idRow.style("margin-bottom", "8px");
idRow.style("pointer-events", "auto");

const idNote = createP("").parent(confirmCard);
idNote.style("font-size", "var(--gg-t-xs, 12px)");
idNote.style("color", "#5a9e8e");
idNote.style("line-height", "1.5");
idNote.style("margin", "0 0 14px 0");

const ID_NOTE = {
  gardener: "Your gardener stands beside it, with your name on the flower.",
  name: "Your name is on the flower. Nobody stands beside it.",
  anon: "The flower says Someone. Nothing about you is kept with it."
};
let idButtons = [];
function haveGardener() {
  return !!(window.GardenGardener && GardenGardener.has() && window.AvatarDraw);
}
/* A HOISTED `var`, FOR THE REASON WRITTEN ON `nameRowEl` BELOW: `paintIdRow`
   runs once from `buildIdRow()` long before the plant button exists, and
   `typeof` on a `const` in its temporal dead zone THROWS rather than
   answering "undefined". */
var plantBtnEl = null;
function syncPlantBtn() {
  if (!plantBtnEl) return;
  const ready = !!identity;
  plantBtnEl.elt.disabled = !ready;
  plantBtnEl.style("opacity", ready ? "1" : "0.45");
  /* THROUGH `setLabel`, NEVER `html()`. `GardenHold.arm` wraps the label in
     its own span so the fill can sweep BEHIND the words; `html()` would
     replace that span with a bare text node and the sweep would then paint
     over the text. Falls back to `html()` only when the module is absent. */
  const words = ready ? "Hold to plant" : "Choose how to sign it";
  if (plantHold) plantHold.setLabel(words); else plantBtnEl.html(words);
}
function paintIdRow() {
  idButtons.forEach(b => {
    const on = b.__id === identity;
    b.style("background", on ? "#26a69a" : "#ffffff");
    b.style("color", on ? "#ffffff" : "#1d6466");
    b.style("border-color", on ? "#26a69a" : "#bde0d6");
  });
  idNote.html(ID_NOTE[identity] || "Pick one. Nothing is planted until you do.");
  syncPlantBtn();
  /* GUARDED ON A HOISTED `var`, AND THE OBVIOUS GUARD THROWS. `paintIdRow`
     runs once from `buildIdRow()` BEFORE the name row below it exists, and
     the first attempt tested `typeof syncNameRow === "function"`, which
     passes: a function DECLARATION is hoisted. What is not hoisted is the
     `const nameRow` inside it, and **`typeof` on a `const` in its temporal
     dead zone throws a ReferenceError rather than returning "undefined"**,
     so the usual typeof guard is no guard at all here. `nameRowEl` is a
     `var`, which hoists as undefined and can be tested safely. */
  syncNameRow();
  /* The same hoisting trap as `syncNameRow`: this also runs before the note
     below it is built, so it is guarded on the element rather than on the
     function. */
  if (publicNote) syncPublicNote();
}
/* ══════════════════════════════════════════════ AN ANONYMOUS FLOWER IS NAMED
   Every anonymous bloom used to read "Someone", so a meadow with four of them
   had four identical labels and no way to tell one person's flower from
   another's. An ALLITERATIVE ALIAS gives each one a name without giving it a
   person: "Lovely Lily", "Sunny Sunflower".

   IT IS STILL ANONYMOUS, and that matters because this project's rule is that
   anonymity here is honest or it is nothing. Nothing about the planter goes
   into it: the adjective is picked at random and the noun is the species they
   chose, which is already public on the flower itself. The real name is still
   never written to the room.

   IT IS STORED IN `word` RATHER THAN DERIVED AT THE DRAW, and it has to be:
   the room is shared, so an alias computed per viewer would give the same
   bloom a different name on every screen. `anon` stays true alongside it, so
   nothing downstream has to guess.

   THE COST IS UNCHANGED. `sharedPlantedToday` reads names out of the room and
   an alias matches no real username, so an anonymous flower is still invisible
   to it and only the browser marker holds that person to one a day. */
function buildIdRow() {
  idRow.elt.innerHTML = "";
  idButtons = [];
  const opts = [];
  if (haveGardener()) opts.push(["gardener", "My gardener"]);
  opts.push(["name", "My name"], ["anon", "Anonymous"]);
  /* IF THE GARDENER IS GONE, so is the choice that needed one. Somebody can
     reach this card, open the studio in another tab and come back. */
  if (identity === "gardener" && !haveGardener()) identity = "name";
  opts.forEach(([id, text]) => {
    const b = createButton(text).parent(idRow);
    b.__id = id;
    b.style("flex", "1");
    b.style("padding", "10px 4px");
    b.style("min-height", "44px");
    b.style("border", "2px solid #bde0d6");
    /* `--gg-r-ctl`, the corner every other CHOICE in the project takes: the
       fork's two, this garden's own where tiles, the flower picker's eight.
       `--gg-r-sm` 8 is a badge or a swatch, not something you pick. */
    b.style("border-radius", "var(--gg-r-ctl)");
    b.style("font-size", "var(--gg-t-sm, 14px)");
    b.style("font-weight", "600");
    b.style("cursor", "pointer");
    b.style("pointer-events", "auto");
    b.mousePressed(() => { identity = id; paintIdRow(); });
    idButtons.push(b);
  });
  if (!haveGardener()) {
    const hint = createP("").parent(idRow.parent());
    hint.style("display", "none");
  }
  paintIdRow();
}
buildIdRow();
if (window.GardenGardener && GardenGardener.onChange) GardenGardener.onChange(buildIdRow);

/* ───────────────────────────────────── THE NAME, ASKED ONLY IF IT IS WANTED
   It lives here rather than above the flower grid, and it appears only when
   "My name" is the choice. Signed in it never appears at all: the account's
   username is used and cannot be edited, which is what makes a flower in the
   meadow traceable to a real account.

   `usernameField` and `usernameNote` are the SAME ELEMENTS the old username
   step built, simply re-parented. The old step is still constructed because
   its planted-today check is reused, and building a second field here would
   be two inputs writing to one variable. */
var nameRowEl = null;      /* `var`, so `syncNameRow` can test it before this runs */
var publicNote = null;     /* and the same for `syncPublicNote`, see below */
const nameRow = createDiv().id("select-name").parent(confirmCard);
nameRowEl = nameRow;
nameRow.style("text-align", "left");
nameRow.style("margin", "4px 0 14px");
const nameLabel = createElement("label", "Write your name").parent(nameRow);
nameLabel.attribute("for", "select-name-field");
nameLabel.style("display", "block");
nameLabel.style("font-size", "var(--gg-t-xs, 12px)");
nameLabel.style("font-weight", "600");
nameLabel.style("color", "#0f5132");
nameLabel.style("margin", "0 0 6px");
usernameField.parent(nameRow);
usernameField.id("select-name-field");
usernameField.style("height", "46px");
usernameField.style("padding", "11px 14px");
usernameField.style("margin-bottom", "4px");
usernameField.style("width", "100%");
usernameField.style("box-sizing", "border-box");
usernameNote.parent(nameRow);
usernameNote.style("margin", "0");

/* ENTER HERE MOVES TO THE PLANT BUTTON, IT DOES NOT PLANT. Every other
   field's Enter goes to the next card, which is reversible by a Back;
   planting is the one gesture on this page that is not, and it was
   deliberately made a HOLD so that it is felt rather than tapped. A key in
   a name field that put a flower in a public meadow would undo that whole
   argument. It dismisses the phone's keyboard and puts the button under the
   thumb, and the button's own keyboard path takes it from there. */
if (window.GardenEnter) GardenEnter.on(usernameField, () => {
  /* `plantBtnEl`, the hoisted `var`, and not the `const plantBtn`
     declared further down: the same temporal dead zone reason
     `nameRowEl` exists. */
  if (plantBtnEl && plantBtnEl.elt && !plantBtnEl.elt.disabled) plantBtnEl.elt.focus();
});

/* ONE PLACE DECIDES WHETHER IT IS ON SCREEN, called from `paintIdRow` so it
   can never disagree with which identity button is lit. */
function syncNameRow() {
  if (!nameRowEl) return;                /* not built yet, see paintIdRow */
  const acc = window.GardenAccount;
  const signedIn = !!(acc && acc.isLive() && acc.username());
  nameRowEl.style("display", (identity === "name" && !signedIn) ? "block" : "none");
}
syncNameRow();

/* ═══════════════════════════════════════════════════════════════════════════
   WHAT SHARING MEANS, SAID ONCE, DIRECTLY ABOVE THE BUTTON

   Out of the expert interview, 19:08: **"are you sure you want to share this
   to the communal space just like it is?"** Her worry is somebody putting
   something into a public place without having registered that it is one.

   IT IS A LINE AND NOT A SECOND GATE, and that is the whole decision. Planting
   is already a HOLD, so a confirmation dialogue on top of it would be two
   walls in front of the one action this page exists for, and a dialogue
   everybody dismisses teaches nothing. What was actually missing is the FACT:
   the card showed the flower, the sentence and the name and never said in
   words that the three of them are about to be readable by strangers until
   midnight. Said plainly, once, where the decision is made.

   IT NAMES THE DAY, because the room key is the date and that is the honest
   limit: this is not for ever, it is for today.
   ═══════════════════════════════════════════════════════════════════════ */
/* A HOISTED `var`, NOT A `const`, AND THAT IS THE SAME TRAP AS `nameRowEl`
   TWENTY LINES UP. `paintIdRow` runs once from `buildIdRow()` before this
   line has executed, and `typeof` on a `const` in its temporal dead zone
   THROWS a ReferenceError rather than returning "undefined", so the usual
   guard is no guard at all. A `var` hoists as undefined and can be tested. */
publicNote = createP("").parent(confirmCard);
publicNote.style("font-family", "Arial, Helvetica, sans-serif");
publicNote.style("font-size", "var(--gg-t-xs, 12px)");
publicNote.style("line-height", "1.45");
publicNote.style("color", "#5a8f8d");
publicNote.style("margin", "2px 0 12px");
publicNote.style("text-align", "left");
/* FILLED ONCE HERE AS WELL AS FROM `paintIdRow`. That function runs from
   `buildIdRow()` BEFORE this line has executed, so the one call it makes is
   skipped by the null guard and nothing else would ever fill the box: the
   note was built, laid out and left EMPTY, which measured as a blank
   paragraph sitting above the Plant button. */
syncPublicNote();

/* THE SENTENCE CHANGES WITH THE IDENTITY CHOICE, because what is public is
   not the same in the three cases, and a line that said "your name" to
   somebody who had just chosen anonymous would be wrong in the one place it
   has to be right. Called from `paintIdRow`, like `syncNameRow`, so it can
   never disagree with which button is lit. */
function syncPublicNote() {
  if (!publicNote) return;
  /* THREE WORDINGS, BECAUSE WHAT IS PUBLIC IS NOT THE SAME IN THE THREE
     CASES. `identity` starts null on purpose, so the neutral one is what
     somebody reads before they have chosen, and it must not promise either
     way: telling a visitor their name is going on it before they have been
     offered anonymous would be wrong in the one place this has to be right. */
  /* IN A CIRCLE THE SENTENCE HAS TO CHANGE, and it is the one place on the
     page where getting this wrong would be a lie: "anyone can read them" is
     true of the open garden and false of a circle, and a visitor who read it
     in a circle would either be needlessly frightened or would stop
     believing the line in the garden where it IS true. */
  const where = circleCode ? "the circle " + circleName() : "today's garden";
  const who = circleCode ? "everyone with its link" : "anyone";
  const what = identity === "anon"
    ? "Your words go into " + where + ", where " + who + " can read them. No name is stored."
    : identity === "name"
    ? "Your words and your name go into " + where + ", where " + who + " can read them."
    : "Whatever you plant goes into " + where + ", where " + who + " can read it.";
  publicNote.html(what + " It clears at midnight.");
}

const plantBtn = createButton("Plant in Garden").addClass("gg-btn").parent(confirmCard);
plantBtnEl = plantBtn;
syncPlantBtn();
/* HELD, NOT TAPPED. See the personal garden's own note: the IKEA effect, and
   one shared module so the gesture is the same in both gardens. `arm`
   REPLACES the click handler rather than adding to it, because p5's
   `mousePressed` fires on mousedown and would plant at the start of the
   hold. `plantHold` is kept so `syncPlantBtn` can rewrite the label through
   it; writing `plantBtn.html(...)` directly would throw the label span away
   and the sweep would then paint over the words. */
var plantHold = null;
const doPlant = () => {
  /* No identity, no flower. The button is disabled in that state, so this is
     the belt to that brace rather than the check itself. */
  if (!identity) return;
  /* A NAMED FLOWER NEEDS A NAME. Signed out, "My name" is the one choice that
     asks for something, and the field it asks in is directly above this
     button, so the warning lands where it can be read. The old username STEP
     carried this check and that step is no longer on the way here. */
  if (identity === "name" && !username.trim()) {
    usernameNote.html("Write a name, or plant it anonymously.");
    usernameField.elt.focus();
    return;
  }
  /* Checked again here, not only at the username step. Somebody can sit on
     the picker while another tab plants, and the room is the authority. */
  if (sharedPlantedToday(username)) { showStep("garden"); return; }
  const anon = identity === "anon";
  /* AN ANONYMOUS FLOWER CARRIES NO NAME AND NO FIGURE, and both have to be
     stripped at the call rather than hidden at the draw: the room object is
     public and a hidden name is a name anybody can read. */
  addFlower(gratitudeText, anon ? anonAlias(chosenSpecies) : username, chosenSpecies, chosenHue,
    (identity === "gardener" && haveGardener()) ? GardenGardener.get() : null, anon);
  markSharedPlanted();
  saveGarden();
  if (window.GardenJournal) {
    GardenJournal.record("shared", {
      day: todayStr(),
      species: chosenSpecies,
      hue: Math.round(chosenHue),
      sat: Math.round(defaultSat(chosenSpecies)),
      light: Math.round(defaultLight(chosenSpecies)),
      word: username,
      note: gratitudeText
    });
  }
  showStep("garden");
};
if (window.GardenHold) {
  plantHold = GardenHold.arm(plantBtn.elt, doPlant, { label: "Hold to plant" });
} else {
  plantBtn.mousePressed(doPlant);
}

const confirmBack = createButton("Back").addClass("gg-back").parent(confirmCard);
confirmBack.mousePressed(() => showStep("select"));

/* Garden */
gardenWrap = createDiv().id("garden-wrap").parent(root);
gardenWrap.style("pointer-events", "none");

saveBtn = createButton("").id("save-btn").parent(gardenWrap);
/* A camera, in slot 3 of the top right row of round icons: music at
   right 16, the account at 62, the journal at 108, this at 154. It was
   a labelled "Save PNG" pill, which made it the one control up there
   that was not an icon. */
saveBtn.html('<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" ' +
  'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
  '<path d="M3 8.5h3.2l1.4-2h7.8l1.4 2H21v10.5H3z"/><circle cx="12" cy="13.5" r="3.4"/></svg>');
/* No `title`: it would open the operating system's own tooltip on top of the
   project's hover label. `aria-label` is what a screen reader reads. */
saveBtn.attribute("aria-label", "Save a picture of your garden");
saveBtn.attribute("data-tip", "Save a picture");
saveBtn.style("display", "none");
saveBtn.style("pointer-events", "auto");
saveBtn.style("position", "fixed");
saveBtn.style("top", "20px");
saveBtn.style("right", "200px");
saveBtn.style("width", "38px");
saveBtn.style("height", "38px");
saveBtn.style("padding", "0");
saveBtn.style("border-radius", "50%");
saveBtn.style("align-items", "center");
saveBtn.style("justify-content", "center");
/* THE CAMERA IS THE ONE BUTTON A STYLESHEET CANNOT REACH, so it takes the
   tokens INLINE. p5.dom writes these as inline style, and inline beats any
   rule short of `!important`; what rescues it is that an inline value is
   allowed to BE a `var()`. So the one control nothing else could touch now
   follows `--gg-ctl-*` with the four beside it, and turns over at night with
   them. The tokens are published by `garden-cursor.js`. */
saveBtn.style("background", "var(--gg-ctl-bg)");
saveBtn.style("border", "1.5px solid var(--gg-ctl-line)");
saveBtn.style("color", "var(--gg-ctl-ink)");
saveBtn.style("box-shadow", "var(--gg-ctl-shadow)");
saveBtn.style("cursor", "pointer");
saveBtn.style("z-index", "261");
saveBtn.mousePressed(() => {
const prevSway = swayOn;

swayOn = false;
isSaving = true;

setTimeout(() => {
saveCanvas("gratitude_garden", "png");
swayOn = prevSway;
isSaving = false;
}, 80);
});
/* The line that says the day is done, the same one the personal garden has
   carried all along. Without it, arriving straight in the garden with the
   planting steps gone says nothing about WHY they are gone, and the only
   reading left is that something failed. It is centred at the top, which on
   this page is empty: Home is top left and the four round icons are top
   right. */
dailyNote = createDiv("").id("daily-note").parent(gardenWrap);
dailyNote.style("display", "none");
dailyNote.style("position", "absolute");
/* On the SAME ROW as the four round icons, not under them. They are 38px tall
   at top 20, so the box is given that exact height and centres its line inside
   it: one line lands level with the icons rather than floating in the sky
   below them.

   `min-height` rather than `height`, so a line that wraps grows DOWNWARD into
   empty sky instead of upward into the top edge of the window.

   The width cap is what keeps it off the icons without a media query. They
   occupy the right 192px and the Home link the left 120, so 200 either side is
   the clear middle; the 260 floor stops the box collapsing to nothing on a
   phone, where those controls are smaller anyway. */
/* 30, not 20. Level with the icons to the pixel read as slightly HIGH, because
   the icons are 38px circles and this is a single line of 15px text: the eye
   lines up the middle of the text with the middle of the mass above it, and
   a circle's mass sits lower than its box. Ten pixels down is where the two
   look level. */
dailyNote.style("top", "30px");
dailyNote.style("left", "50%");
dailyNote.style("transform", "translateX(-50%)");
dailyNote.style("min-height", "38px");
dailyNote.style("align-items", "center");
dailyNote.style("justify-content", "center");
dailyNote.style("text-align", "center");
dailyNote.style("max-width", "max(260px, min(620px, calc(100vw - 400px)))");
dailyNote.style("z-index", "30");
dailyNote.style("pointer-events", "none");
dailyNote.style("font-family", "Arial, Helvetica, sans-serif");
dailyNote.style("font-size", "var(--gg-t-sm, 14px)");
dailyNote.style("color", "#2c7a7b");
/* No text shadow. A white shadow under this teal on a pale sky is a halo
   rather than a lift: it fattens every letter by a pixel and reads as print
   that has not quite registered. */

tipsCard = createDiv().id("tips-card").parent(gardenWrap);
tipsCard.style("pointer-events", "none");
createElement("h3", "Garden Tips").style("margin-bottom", "8px").parent(tipsCard);
/* Four fragments, about five words each, and the brevity is the point: this
   card sits in the corner of a garden somebody is looking at, so it has to be
   read at a glance rather than studied. They were full sentences and ran to
   eleven words, which is a paragraph in that corner.

   What they SAY was rewritten too. Two of the originals had gone stale, since
   Save PNG is a camera in the row of icons now, and nothing anywhere said a
   flower can be liked, replied to, or looked back at by the day. */
/* THE TEST IS THAT A LINE NAMES SOMETHING INVISIBLE, which is the same test
   the personal garden's card now passes. A tip earns its place only if the
   visitor could not find the thing by looking.

   "Hover a flower for its message" SAID THE ONE WORD A PHONE CANNOT DO. The
   personal garden's equivalent has always said "Tap", and the pointer
   handler here branches on `pointerType` so a finger gets a tap and a mouse
   gets a hover: the card named the mouse half only, on a page most of these
   participants will open on a phone. "Tap a flower to read it" is true of
   both and is the word that works on the device that cannot do the other.

   "One flower a day, resets nightly" WAS TWO FACTS AND ONLY ONE OF THEM IS
   INVISIBLE. The hero already says "one a day, about two minutes, no
   streaks", and in the garden the daily note says so again to anybody who
   has planted. What nothing anywhere says is that the whole meadow is gone
   in the morning, which is the thing somebody would actually want to know
   before writing in it. */
const ul = createElement("ul").parent(tipsCard);
createElement("li", "Tap a flower to read it").parent(ul);
/* The line here used to be "Sign in to like or reply", which is off now.
   What replaces it is the other thing a visitor cannot see: the five
   examples are not people. */
createElement("li", "Some blooms here are examples").parent(ul);
createElement("li", "The whole meadow empties at midnight").parent(ul);
createElement("li", "Top right: music, account, theme, history, camera").parent(ul);
tipsCard.style("display", "none");

buildLogo();
}

function buildLogo() {
const logoImg = loadImage("LOGO-01.png", () => {

const logoDiv = createDiv();
logoDiv.id("gg-logo");
logoDiv.parent(gardenWrap);
logoDiv.style("display", "none");
logoDiv.style("position", "absolute");
logoDiv.style("width", "48px");
logoDiv.style("height", "48px");
logoDiv.style("bottom", "16px");
logoDiv.style("right", "16px");
logoDiv.style("cursor", "pointer");
logoDiv.style("z-index", "30");

let c = createImg("LOGO-01.png", "logo");
c.parent(logoDiv);
c.style("width", "100%");
c.style("height", "100%");
c.style("object-fit", "contain");
c.style("pointer-events", "none");

const tag = createDiv("linktree");
tag.parent(logoDiv);
tag.style("position", "absolute");
tag.style("bottom", "75px");
tag.style("left", "50%");
tag.style("transform", "translateX(-50%)");
tag.style("color", "#0f5132");
tag.style("font-size", "var(--gg-t-xs, 12px)");
tag.style("font-weight", "500");
tag.style("pointer-events", "none");
tag.style("opacity", "0");
tag.style("transition", "opacity 0.2s ease");

logoDiv.mouseOver(() => tag.style("opacity", "1"));
logoDiv.mouseOut(() => tag.style("opacity", "0"));

logoDiv.mousePressed(() => {
window.open("https://linktr.ee/kenoijam", "_blank");
});
});
}

function showStep(s) {

  /* HORTUS FOLLOWS THE STEP. One line, called from the one place that knows
     which screen is up, so the companion can never say something about a
     card nobody is looking at. An unknown step hushes it rather than
     throwing, so a step added here later simply gets no line. */
  if (window.GardenGuide && GardenGuide.step) GardenGuide.step(s);
  step = s;

  /* The garden is the backdrop for every step, not just the last one. This
     line was missing, so the CSS `display: none` on #garden-wrap stood at all
     times and the sky, hills and ground never appeared behind anything. The
     personal garden shows its wrap unconditionally for exactly this reason. */
  gardenWrap.style("display", "block");

  whereWrap.style("display", s === "where" ? "flex" : "none");
  circlesWrap.style("display", s === "circles" ? "flex" : "none");
  /* The list is repainted on arrival rather than only at build, so a circle
     joined or left in another tab is not shown stale. Through the hoisted
     handle, since `paintCircleList` is inside `buildUI`. */
  if (s === "circles" && repaintCircles) repaintCircles();
  landingWrap.style("display", s === "landing" ? "flex" : "none");
  usernameWrap.style("display", s === "username" ? "flex" : "none");
  selectWrap.style("display", s === "select" ? "flex" : "none");
  select("#confirm-wrap").style("display", s === "confirm" ? "flex" : "none");
  
  if (s === "confirm") {
    updateConfirmPreview();
  }

  /* Re-checked on arrival, not only as the name is typed: the room fills up
     while somebody is still on the landing step, and a signed in name is
     filled in for them rather than typed at all. */
  if (s === "username") {
    refreshUsernameStep();
  }

if (s === "garden") {
hoveredFlower = null;
}

if (canvas) {
canvas.elt.style.pointerEvents = (s === "garden") ? "auto" : "none";
}

const hasFlower = flowers && flowers.length > 0;

if (saveBtn) {
/* THE CAMERA DOES NOT WAIT FOR A FLOWER. Gated on `hasFlower` it left slot
   154 of the corner row empty on a quiet morning in a daily meadow, which is
   three icons and a gap where the fourth belongs. The personal garden's
   camera was gated the same way and was changed with it. */
saveBtn.style("display", step === "garden" ? "flex" : "none");
}
if (tipsCard) {
tipsCard.style("display", step === "garden" && hasFlower ? "block" : "none");
}
if (dailyNote) {
/* Only for somebody who has actually planted today. A visitor looking at the
   garden without having planted is being invited in, not told they are
   finished. */
const mine = !!sharedPlantedToday(username);
const inGarden = step === "garden";
/* THE NUDGE IS A LINE, NOT A GATE. Nothing blocks, nothing counts down and
   nothing closes: it says the garden is waiting for one and gives the way
   back to writing it, and somebody who ignores it can look as long as they
   like. That is the only version of this that belongs on a page about not
   being hurried. */
/* THE GARDEN ITSELF HAS TO SAY WHICH ONE IT IS. The meadow, the sky and the
   flowers are identical in a circle and in the open garden, so with nothing
   in words somebody could plant in the wrong one without ever knowing there
   were two. The line names it, and in a circle it also carries the way to
   hand the link on, which is the one thing a circle needs that the open
   garden does not. */
const whereNow = circleCode ? circleName() : "today's garden";
dailyNote.html(inGarden && mine
? "<span>Your flower is planted in " + whereNow + ". Come back tomorrow for another.</span>" +
  (circleCode ? "<button id=\"peek-back\">Copy the circle's link</button>" : "")
: (inGarden && browsing
? "<span>Have a look around" + (circleCode ? " in " + whereNow : "") +
  ". When something comes to mind,</span>" +
  "<button id=\"peek-back\">Plant yours</button>"
: ""));
const shown = inGarden && (mine || browsing);
/* `flex`, not `block`: the box is a fixed 38px tall so that its line sits
   level with the icons, and flex is what centres the line inside it. */
dailyNote.style("display", shown ? "flex" : "none");
/* THE PILL SITS UNDER THE LINE, NOT AT THE END OF IT. Beside the sentence
   it had to share a row with it, so on any window narrow enough for that
   line to wrap the button landed in the middle of a sentence; and a control
   at the end of a line of prose reads as the last word of the prose, which
   is the exact fault the underline had before it became a pill. On its own
   row it is plainly a thing to press. The box grows DOWNWARD into empty sky
   rather than upward into the top of the window, which is why `min-height`
   and not `height`. */
dailyNote.style("flex-direction", "column");
dailyNote.style("gap", "7px");
/* THE BOX IS `pointer-events: none` so it never swallows a tap meant for a
   flower under it, so the one thing in it that IS a control has to take them
   back for itself. */
dailyNote.style("pointer-events", "none");
const back = document.getElementById("peek-back");
if (back) {
  /* A FILLED PILL, NOT AN UNDERLINED WORD, and it is two problems at once.
     It was `#1d6466` text with an underline inside a 13px line, so the one
     thing to press on this screen was the quietest mark on it and read as
     part of the sentence rather than as a control. And a dark teal word on
     the sky fails outright after dark, where the rest of the note is handled
     by the `data-dark` block but an inline link would have needed its own
     rule; a pill carries its own background and is legible at every hour.
     `pointer-events:auto` is still load bearing: `#daily-note` is
     `pointer-events:none` so it cannot swallow a tap meant for a flower, so
     the one control inside it has to take them back for itself. */
  back.style.cssText = "border:none;cursor:pointer;" +
    "background:#1d6466;color:#fff9e3;font-family:Arial,Helvetica,sans-serif;" +
    "font-size:var(--gg-t-xs, 12px);font-weight:700;padding:6px 14px;border-radius:var(--gg-r-pill);" +
    "line-height:1.1;white-space:nowrap;pointer-events:auto;" +
    "box-shadow:0 2px 8px rgba(29,100,102,0.28);transition:filter .15s,transform .15s;";
  back.onpointerenter = () => { back.style.filter = "brightness(1.12)"; back.style.transform = "scale(1.04)"; };
  back.onpointerleave = () => { back.style.filter = ""; back.style.transform = ""; };
  /* ONE BUTTON, TWO JOBS, DECIDED BY WHICH LINE IT IS SITTING UNDER: already
     planted in a circle, it hands the link on; browsing, it goes back to
     writing. They can never both be on screen, since one line is for
     somebody who has planted and the other for somebody who has not. */
  back.onclick = () => {
    if (mine && circleCode) {
      const link = circleLink(circleCode);
      const span = dailyNote.elt.querySelector("span");
      const say = ok => { if (span) span.textContent = ok
        ? "Link copied. Send it to whoever should be in " + whereNow + "."
        : link; };
      try { navigator.clipboard.writeText(link).then(() => say(true), () => say(false)); }
      catch (e) { say(false); }
      return;
    }
    browsing = false; showStep("landing");
  };
}
}

const logo = select("#gg-logo");
if (logo) {
logo.style("display", step === "garden" && hasFlower ? "block" : "none");
}

loop();
}



/* -------------------------------------------------------------------------
   The journal

   Unlike the personal garden, this one has to WRITE things down. p5.party
   keys its room by the date and the demo server does not keep a room once
   its day has passed, so a past day has nothing to replay from unless it was
   recorded while it was happening. Checked: loading four past room keys
   returns objects with no `flowers` in them at all.

   Two writes: a row of your own in garden_entries, which draws your icon in
   the strip, and a snapshot of the whole meadow, which is what a past day
   actually shows. The snapshot is throttled, because the garden redraws sixty
   times a second and the room changes far less often than that.

   The icon is drawn by the preview family this sketch already owns, through a
   p5.Graphics whose canvas is blitted into the small DOM canvas the strip
   holds. An eighth copy of the flower maths would drift from the seven that
   already exist.
   ------------------------------------------------------------------------- */
let journalBuf = null;
let lastSnapshot = 0;

function paintJournalBloom(el, species, hue) {
if (!el || !el.width) return;
/* SQUARE, because the strip's slot is square and squashing a tall buffer
   into it would stretch every bloom sideways. */
if (!journalBuf) {
/* 76, and every step down to it was measured rather than chosen. This
   garden's preview draws at a fixed baseR of 30, so the buffer's size is
   the only thing deciding how much of the slot a bloom fills. Painted and
   read back, the bounding box of all eight species runs:

     buffer   tallest   shortest   clipped
       132     well under half                  a speck in a square
        96     69%       51%       none
        84     79%       58%       none
        76     87%       64%       none
        70     94%       70%       none
        64    100%       77%       sunflower, sakura and lavender

   76 is the last size where the widest species still has air around it.
   Below it the sunflower touches two edges and the lavender runs off the
   top, and an icon cut off at the edge of its slot reads as broken rather
   than as large. */
journalBuf = createGraphics(76, 76);
journalBuf.angleMode(DEGREES);
journalBuf.pixelDensity(2);
}
journalBuf.clear();
/* drawPreviewBloom draws around the ORIGIN and leaves the centring to its
   caller, which is why the icons first came out as a quarter of a flower in
   the top left corner. The picker translates before calling it; so does
   this. */
journalBuf.push();
journalBuf.translate(journalBuf.width / 2, journalBuf.height / 2);
drawPreviewBloom(journalBuf, species, hue);
journalBuf.pop();
const c = el.getContext("2d");
c.clearRect(0, 0, el.width, el.height);
c.drawImage(journalBuf.canvas, 0, 0, el.width, el.height);
}

/* The name today's flower was planted under. The typed one if this visit
   planted it, otherwise the account's username, which is what a signed in
   person always plants as. */
function myPlantedName() {
const typed = String(username || "").trim();
if (typed) return typed.toLowerCase();
const a = window.GardenAccount;
const n = a && a.username && a.username();
return n ? String(n).trim().toLowerCase() : "";
}

function mountJournal() {
if (!window.GardenJournal) return;
GardenJournal.mount({
garden: "shared",
/* The ROOM is the authority on what you planted today, and it is handed over
   here so that it OUTRANKS both this browser's note and the account's row:
   entries() is the most trusted of the three sources the strip merges.

   Without it the strip could only show what this browser happened to have
   written down, so planting on a phone and opening the history on a laptop,
   or planting at all before any of this was written, left today's slot empty
   or holding something stale. The flower standing in the meadow under your
   name is the one that was planted, whatever any note says. */
entries: function () {
const out = {};
const me = myPlantedName();
if (!me || !shared || !Array.isArray(shared.flowers)) return out;
const day = todayStr();
/* Backwards, so that if a name somehow appears twice the strip shows the
   most recent one rather than the first. */
for (let i = shared.flowers.length - 1; i >= 0; i--) {
const f = shared.flowers[i];
if (String(f.word || "").trim().toLowerCase() !== me) continue;
out[day] = {
day: day, species: f.species, hue: f.hue, sat: f.sat, light: f.light,
word: f.word, note: f.gratitude || ""
};
break;
}
return out;
},
meaning: function (sp) {
const found = speciesList.find(x => x.id === sp);
return found ? found.meaning : "";
},
paint: paintJournalBloom
});
}

/* Called from draw(). Cheap on every frame, but the write itself happens once
   a minute at most and only from somebody signed in. */
function maybeSnapshot() {
if (!window.GardenJournal) return;
if (!shared || !Array.isArray(shared.flowers) || !shared.flowers.length) return;
const now = Date.now();
if (now - lastSnapshot < 60000) return;
lastSnapshot = now;
GardenJournal.snapshot(todayStr(), shared.flowers);
}
