/* =========================================================================
   garden-cursor.js  -  the chrome every page shares and no page owns

   Three things live here, and they are together because all three are needed
   on all four pages and none belongs to any one of them: the cursor, the
   little label that appears under an icon when you hover it, and the rule
   that gets those icons out of the way while a phone is scrolling. Putting either
   in a page's own stylesheet is how the cursor ended up on one page of four
   in the first place.

   The label is CENTRED under its button. It used to be anchored to a corner,
   which pointed it at the gap between two icons rather than at the one it
   belonged to, and the music button carried a `title` as well, so hovering it
   produced the custom label and then the operating system's own on top.

   A FLAT FIVE PETALLED FLOWER at rest, shrinking to a SPARKLE over anything
   you can press. Both in the favicon's blue, so the mark in the tab and the
   mark under the pointer are the same colour.

   It is not a rose and no longer tries to be. A rose was drawn here, with a
   spiral centre and three rounds of overlapping petals, and at thirty pixels
   it was a blue smudge that did not read as a rose anyway.

   That way round is deliberate and it is the reverse of where this started.
   A solid bloom over a control sits on top of the very thing being aimed at,
   at the moment its label is opening and wanting to be read. At rest there is
   nothing underneath to hide, so the rose can be large enough to read as a
   rose, and the sparkle that replaces it is small and mostly empty.

   The personal garden retints BOTH with the hue of the flower planted most
   recently. The rings, the scallops and the points are the favicon's whatever
   colour they are wearing.

   It is an inline SVG data URI, so no image file is added and the bloom can be
   RECOLOURED at runtime without touching a stylesheet.

   It used to live in bouquet-style.css and appear on one page of four, which
   made it the odd page out rather than a theme. It is injected from here now,
   and every page loads this file.

   In the personal garden the bloom takes the hue of the flower planted most
   recently, so the cursor is the last thing that grew rather than a fixed
   decoration. Everywhere else it is the project's own butter yellow.
   ========================================================================= */
(function () {
  "use strict";

  /* This page's own script tag, read the way `garden-music.js` reads its
     `data-mood`: one shared file, and each page says on the tag what it wants
     from it. `document.currentScript` is only valid while this file is being
     parsed, so it is captured here and nowhere later. */
  var TAG = document.currentScript;

  /* ═══════════════════════════════ `?reset=1`: A CLEAN PARTICIPANT, ON PURPOSE
     FOR USER TESTING ON ONE MACHINE. Everything this project remembers about
     a visitor is in `localStorage` and `sessionStorage`, and there are about
     TWENTY keys: the letter, the introduction, the tour, the companion's
     dismissal, the loader, the music hint, the music state, the theme, the
     fertilizer, the circles, the gardener, the carry note, both shared-garden
     markers, the journal, the once-a-day marker, the garden itself and its
     name. Clearing those by hand between participants is a list nobody gets
     right twice.

     WHY NOT JUST INCOGNITO. Incognito does work, with one trap that is easy
     to walk into and impossible to see afterwards: **every incognito window
     shares ONE session until the LAST one is closed.** Opening a second
     incognito window for the next participant does not reset anything, and
     nothing on screen says so, so participant two silently inherits
     participant one's letter, tour and garden. This is deterministic instead,
     and it works in an ordinary window.

     IT CLEARS BY PREFIX, NOT BY A LIST, so a key added later is covered
     without anybody remembering to come back here.

     IT SIGNS OUT TOO. Supabase keeps its session under an `sb-` key, so
     without this the next participant arrives signed in as the last one,
     which is the worst version of this bug: their garden, their username,
     their once-a-day limit.

     `deepstream-db/` IS LEFT ALONE. That is p5.party's own cache for the
     live room, not a record of the visitor, and clearing it mid-connection
     is a risk for no gain.

     IT RUNS BEFORE ANYTHING ELSE READS STORAGE, which is why it lives in this
     file: `garden-cursor.js` is loaded from the HEAD on all four pages, ahead
     of the letter, the guide and the account module. */
  /* ═══════════════════════ `?replant=1`: ONE MORE FLOWER, FOR THE FACILITATOR
     A SCALPEL WHERE `?reset=1` IS A HAMMER. Mid-interview the useful thing is
     "try that once more", and a full reset is the wrong tool for it: it wipes
     the garden they just made and sits them through the letter and the whole
     five step tour again, which is a minute of a session spent on something
     they have already seen. This clears the TWO once-a-day markers and
     nothing else, so the flower they planted is still standing in their
     garden and the letter, the tour, Hortus's introduction, the theme, the
     music and their circles are all untouched.

     IT IS HIDDEN ON PURPOSE AND MUST STAY HIDDEN. "One a day, about two
     minutes, no streaks" is printed on the hero and is one of the arguments
     the project is making, so a BUTTON offering another flower would
     contradict the thing being tested and would be a feature the after has
     and the frozen before does not. A query string nobody is shown is
     neither.

     IT CLEARS BOTH COPIES, like the reset, because `localStorage` is scoped
     to the ORIGIN rather than the path. So it is run from a v2 URL even when
     the next thing is the BEFORE, and `&to=before` lands there.

     TWO THINGS IT CANNOT DO, both of which live outside this browser:
     the shared garden also refuses a NAME that is already in today's room,
     so a second shared flower needs a different name; and a signed-in
     account keeps `last_planted` on its own row, so the no-account route is
     the one to use in testing. */
  (function () {
    try {
      var isReset   = /[?&]reset=1\b/.test(location.search);
      var isReplant = /[?&]replant=1\b/.test(location.search);
      if (!isReset && !isReplant) return;

      if (isReplant && !isReset) {
        /* EXACTLY TWO KEYS, NAMED RATHER THAN MATCHED BY PREFIX. The reset
           sweeps by prefix so a key added later is covered without anybody
           remembering; this is the opposite case, where the whole point is
           that everything else survives, so a prefix would be a trap waiting
           for the next `gratitude_` key somebody adds. */
        try { localStorage.removeItem("gratitude_last_planted"); } catch (e) {}
        try { localStorage.removeItem("gg_shared_last_planted"); } catch (e) {}
      } else {
      var kill = /^(gg_|gratitude|personal_gratitude|community_garden|sb-)/;
      var doomed = [];
      for (var i = 0; i < localStorage.length; i++) {
        var k = localStorage.key(i);
        if (k && kill.test(k)) doomed.push(k);
      }
      for (var j = 0; j < doomed.length; j++) localStorage.removeItem(doomed[j]);
      try { sessionStorage.clear(); } catch (e) {}
      }
      /* THE PARAM HAS TO GO OR EVERY RELOAD RESETS AGAIN, and a participant
         who refreshes would lose their own garden mid-session. `replace`
         rather than `assign` so the reset URL is not left in the history for
         them to press Back into.

         ═══════════ `&to=before` LANDS ON THE FROZEN COPY, ALREADY CLEAN
         BOTH COPIES SHARE ONE `localStorage`, because it is scoped to the
         ORIGIN and not to the path, so a reset run from anywhere clears the
         keys of both. Verified: a garden planted at `/` reads back in full
         at `/v2/`, and `/v2/?reset=1` empties it for both.

         THAT CUTS BOTH WAYS AND IT IS WHY THIS EXISTS. A participant who
         does the BEFORE and then the AFTER arrives at the after with
         `gratitude_last_planted` already set to today, so the after sends
         them straight to the garden and they never see the reflection flow
         at all. The reset has to run between the two CONDITIONS, not only
         between participants.

         The reset itself can only live in v2, since the root is frozen, so
         reaching a clean BEFORE meant resetting here and then navigating by
         hand. This makes it one bookmark: it clears, then goes to the parent
         of `/v2/`.

         IT TAKES NO URL AND CANNOT BE AN OPEN REDIRECT. The destination is
         COMPUTED from this page's own path rather than read out of the query
         string, so there is nothing for anybody to point elsewhere.
         Computing it also keeps it right on both localhost and the Pages
         URL, where the root is `/Gratitude-Garden/` rather than `/`. */
      var clean;
      if (/[?&]to=before\b/.test(location.search)) {
        clean = location.pathname.replace(/\/v2\/[^/]*$/, "/");
      } else {
        clean = location.pathname +
          location.search.replace(/[?&]reset=1\b/, "")
                         .replace(/[?&]replant=1\b/, "")
                         .replace(/[?&]to=before\b/, "")
                         .replace(/^&/, "?") +
          location.hash;
      }
      location.replace(clean);
    } catch (e) {}
  })();

  var STYLE_ID = "gg-cursor-style";
  var INK = "%231d6466";        /* the outline, dark teal, url encoded */
  /* The favicon's own blue. It was 47, the palette's butter yellow, which is
     what the clickable bloom wore before this; with the resting sparkle now
     sampled off the tab icon, a yellow bloom beside it read as two unrelated
     marks. The personal garden still moves this, and only this. */
  var DEFAULT_HUE = 206;

  /* Five petals round a centre. Everything is a fraction of `reach`, which is
     how far the bloom paints from its own middle, so one function draws both
     sizes and the shape cannot drift between them. The hotspot is dead centre:
     a flower has no tip to point with, so the thing being pointed at sits
     under the middle of it.

     `fallback` is what the browser uses if it refuses the image, and it has to
     differ by state: `auto` at rest, `pointer` over a clickable, or a machine
     that will not draw a custom cursor loses the only signal it had. */
  function hsl(h, sa, l) { return encodeURIComponent("hsl(" + h + "," + sa + "%," + l + "%)"); }

  /* `hx`/`hy` is the hotspot, in the drawing's own coordinates, because the
     two states point with different parts of themselves: an arrow points with
     its tip, a flower has no tip and points with its middle. */
  function svg(box, body, hx, hy) {
    return "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='" +
      box + "' height='" + box + "' viewBox='0 0 " + box + " " + box + "'>" + body +
      "</svg>\") " + hx + " " + hy + ", ";
  }

  /* THE FAVICON'S OWN ROSE, and its colour.

     The tab icon is a rose of concentric scalloped rings in a single blue.
     Sampled off `apple-touch-icon.png`, that blue is hue 206 at about 58
     percent saturation, running from 47 percent lightness on the outer ring
     inward to a near white middle with a dark eye. So the cursor is not "a
     blue flower", it is THAT flower: the thing in the tab and the thing under
     the pointer are one mark.

     206 also does something no other hue in the project can. Every colour on
     these pages is a teal, a cream or a pastel bloom, so a saturated blue is
     the one thing that is never mistaken for the page it is sitting on. The
     saturation is pushed to 66 and the outer ring darkened to 42 against the
     icon's own 58 and 47, because an icon sits in a browser chrome of its own
     while this has to hold against six different section colours. */
  var FAV_H = 206;
  var FAV_S = 66;

  /* FIVE FLAT PETALS AND A CENTRE. That is the whole drawing.

     This started as the favicon's concentric rings, then became a rose: a
     spiral centre inside three rounds of overlapping cupped petals, eighteen
     shapes in all. Rendered at thirty pixels it was a blue smudge, and it did
     not read as a rose either, which is the honest verdict on detail at icon
     size. **A cursor can carry about six shapes. Anything past that is
     texture nobody can see and weight everybody pays.**

     So: one ring of five petals, one flat blue, one outline, one centre. It is
     what a flower looks like at this size, and it still reads at twenty, which
     is what the phone and the smaller of the two states need. */

  /* The double outline is what makes it work on ANY ground, and it is measured
     rather than belt and braces. Against the six colours these pages are made
     of, no single outline can do it: dark teal scores 1.00 against the dark
     teal band and 1.35 against the dark green card, and cream scores 1.00
     against cream and 1.06 against the pale blue. A near black line inside a
     cream halo always has one of the two separating: 13.2 on cream, 6.5 on
     dark teal. */
  var HALO = "%23fff9e3";
  var LINE = "%23102e34";

  function petals(R, out, stroke, width, fill) {
    for (var i = 0; i < 5; i++) {
      out.push("<ellipse cx='0' cy='" + (-R * 0.56).toFixed(2) + "' rx='" +
        (R * 0.40).toFixed(2) + "' ry='" + (R * 0.47).toFixed(2) + "' transform='rotate(" +
        (i * 72) + ")' fill='" + fill + "' stroke='" + stroke + "' stroke-width='" + width + "'/>");
    }
  }

  function flowerArt(hue, R) {
    var out = [];
    /* EVERY halo first, then every petal. Interleaved, a later petal's cream
       stroke lands on top of an earlier petal's fill and cuts a pale scar
       across the flower. */
    petals(R, out, HALO, R * 0.26, "none");
    out.push("<circle r='" + (R * 0.30).toFixed(2) + "' fill='none' stroke='" + HALO +
      "' stroke-width='" + (R * 0.26).toFixed(2) + "'/>");
    petals(R, out, LINE, R * 0.11, hsl(hue, FAV_S, 60));
    out.push("<circle r='" + (R * 0.26).toFixed(2) + "' fill='" + hsl(hue, FAV_S, 82) +
      "' stroke='" + LINE + "' stroke-width='" + (R * 0.11).toFixed(2) + "'/>");
    return out.join("");
  }

  /* Same double outline as the rose, for the same reason: this one has to
     hold on the dark teal band and the dark green card as well as on cream. */
  function sparkleArt(hue, R) {
    var inner = R * 0.30, d = "";
    for (var i = 0; i < 8; i++) {
      var a = i * 0.7854;
      var rad = (i % 2 === 0) ? R : inner;
      d += (i ? "L" : "M") + (Math.cos(a) * rad).toFixed(2) + " " + (Math.sin(a) * rad).toFixed(2);
    }
    return "<path d='" + d + "Z' fill='none' stroke='" + HALO +
      "' stroke-width='3.4' stroke-linejoin='round'/>" +
      "<path d='" + d + "Z' fill='" + hsl(hue, FAV_S, 54) +
      "' stroke='" + LINE + "' stroke-width='1' stroke-linejoin='round'/>";
  }

  /* THE ROSE IS AT REST AND THE SPARKLE IS ON A CONTROL, and that is the
     reverse of where it started.

     The bloom used to appear over anything clickable, which is the moment you
     least want a solid object under the pointer: it sat on top of the icon or
     the word being aimed at, exactly when its label was opening and wanting to
     be read. At rest there is nothing underneath to hide, so the rose can be
     the size it needs to be to read as a rose, and the sparkle over a control
     is small, mostly empty, and gets out of the way.

     The rose is 30 across; NOTHING HERE MAY EXCEED 32. Windows refuses a
     custom cursor larger than 32 by 32 outright and falls back to the plain
     system arrow, which would lose the mark entirely on every Windows
     machine. */
  function calm(hue) {
    return svg(30, "<g transform='translate(15 15)'>" + flowerArt(hue, 12.6) + "</g>", 15, 15) + "auto";
  }
  function keen(hue) {
    return svg(20, "<g transform='translate(10 10)'>" + sparkleArt(hue, 8.4) + "</g>", 10, 10) + "pointer";
  }

  /* Every clickable thing takes the bloom, and the CLASSES are listed as well
     as the elements. That is not belt and braces: `.bq-btn-outline` is a class
     rule carrying `cursor: pointer`, which outranks a bare `button` selector,
     so the buttons kept the system pointer until they were named here.
     Anything new that sets its own `cursor: pointer` on a class has to be
     added to this list.

     What is NOT here matters as much. Three entries were taken out because
     they made the flower appear over things nobody would call a button:

       .garden-card-inner  the whole of each of the three cards, six hundred
                           pixels of title, paragraph and small print, when
                           the only thing to press is the button at its foot.
       .flower-tile        the whole of each guide tile, its name and its
                           meaning included.
       label[for]          a form label, which is clickable in the technical
                           sense and in no other.

     All three still work exactly as before; they just show the sparkle while
     you read them. The rule is that the bloom marks a thing that ANSWERS the
     pointer, and a big box you happen to be able to click is not one. `.wig`
     is in the list for the same rule read the other way: those words are not
     links, but they do answer. */
  var CLICKABLE = [
    "a", "button", "[role=\"button\"]", "summary",
    /* the bouquet builder */
    ".bq-btn", ".bq-btn-outline", ".bq-btn-ghost", ".bq-step-btn", ".bq-wrap-fix",
    ".bq-letter-close", ".bq-swatch", ".bq-flower-tile", ".bq-foliage-tile",
    ".bq-card-tag", ".bq-mode-tile", ".bq-template-tile", ".bq-city-tile",
    ".bq-shop-tile", ".bq-pay-tile", ".bq-pay-chip", ".bq-step-dot",
    /* the gardens, built by p5.dom with their own classes */
    ".gg-btn", ".gg-back", ".gg-tile", ".gg-card-btn",
    /* the garden canvas while the pointer is over a flower: the sketch sets
       this attribute, since a flower is clicked for its card and there is no
       hover box any more to say so */
    "canvas[data-gg-hot=\"1\"]",
    /* the landing page */
    ".btn-primary", ".btn-outline", ".btn-on-dark", ".btn-card-light",
    ".side-nav-item", ".card-fold-toggle",
    /* The wiggling words in the headings. They are not links, but they do
       answer when the pointer crosses them, and the bloom is what says so
       before you find out by accident. */
    ".wig",
    /* the panels this project adds */
    ".ga-mini", ".ga-btn", ".ga-link", ".ga-rename-link", ".gj-day", ".gj-arrow",
    ".gs-btn", ".gs-link"
  ].join(",\n");

  /* EVERY rule in here carries `!important`, and it is the fix for a real bug
     rather than a shortcut.

     This file is loaded from the head, so its style tag is the FIRST one in
     the document. Every module that builds a control of its own then appends
     a style tag AFTER it, and several of them set `cursor: pointer` on an ID:
     `#gj-btn`, `#gg-music-btn`, `#ga-friends-btn`, `#gj-close`. An id beats an
     element selector outright, and a later tag beats an earlier one at equal
     specificity, so the four round icons in the corner of every page kept the
     system arrow while everything around them drew a flower. `#save-btn` was
     worse: both gardens set its cursor INLINE, which nothing but `!important`
     can reach at all.

     Adding those ids to the list below would not have worked. Each selector in
     a list carries its own specificity, so `#gj-btn` there would only TIE with
     the module's own rule, and the module's tag comes later.

     The exceptions keep `!important` too, so they still win the way they
     always did: by being declared last, and by being more specific. */
  var IMP = " !important; }\n";

  function css(hue) {
    return "body { cursor: " + calm(hue) + IMP +
      CLICKABLE + " { cursor: " + keen(hue) + IMP +
      /* Declared LAST so they win. A caret and a grab handle each say
         something true about the control, and a decorative cursor would throw
         that away. */
      "input, textarea, select, [contenteditable=\"true\"] { cursor: auto" + IMP +
      "input[type=\"range\"], .gg-hue-slider, .bq-light-slider { cursor: grab" + IMP +
      "input[type=\"range\"]:active, .gg-hue-slider:active, .bq-light-slider:active { cursor: grabbing" + IMP +
      "button:disabled, .ga-mini:disabled, .ga-btn:disabled, .gj-arrow:disabled, " +
      ".bq-btn:disabled, .bq-btn-outline:disabled, .bq-btn-ghost:disabled, " +
      ".bq-step-btn:disabled, .gj-day:disabled { cursor: not-allowed" + IMP +
      /* A touch screen has no cursor to draw, and a coarse pointer with a
         hover-less device gains nothing from this. */
      "@media (hover: none) { body, " + CLICKABLE + " { cursor: auto" + IMP + "}\n";
  }

  /* ------------------------------------------------------------- tooltips */
  /* A short label under any control carrying `data-tip`. The browser's own
     `title` already does this, but only after a long pause and in the
     operating system's styling, and the top right of every page is now a row
     of four unlabelled icons, which is exactly where a fast, legible answer
     to "what is this" is worth having.

     It is pure CSS off an attribute, so a module adds a tooltip by setting
     one attribute and nothing has to be built. */
  var TIP =
    "[data-tip]{position:relative;}" +
    /* CENTRED on the button, not hung off one corner. These are round icons in
       a row eight pixels apart, and a label anchored to an edge pointed at the
       gap between two of them rather than at the one it belongs to. */
    "[data-tip]::after{content:attr(data-tip);position:absolute;top:calc(100% + 9px);" +
      "left:50%;background:rgba(29,100,102,0.95);color:#fff9e3;" +
      "font-family:Arial,Helvetica,sans-serif;font-size:var(--gg-t-xs, 12px);font-weight:700;" +
      "line-height:1;letter-spacing:0.01em;padding:7px 10px;border-radius:var(--gg-r-sm);" +
      "white-space:nowrap;pointer-events:none;opacity:0;" +
      "transform:translateX(-50%) translateY(-3px);" +
      "z-index:400;box-shadow:0 3px 12px rgba(29,100,102,0.22);" +
      "transition:opacity .16s ease .22s,transform .16s ease .22s;}" +
    "[data-tip]:hover::after,[data-tip]:focus-visible::after{opacity:1;" +
      "transform:translateX(-50%);}" +
    /* Nothing to hover on a touch screen, and a label stuck open after a tap
       is worse than none. */
    "@media (hover:none){[data-tip]::after{display:none;}}" +
    "@media (prefers-reduced-motion:reduce){[data-tip]::after{transition:opacity .01s;}}";

  /* ------------------------------------------------- the tips card folds */
  /* Both gardens build a `#tips-card` in the bottom left corner: a heading and
     four or five lines. On a desktop it sits in empty grass. On a phone the
     garden is a strip and that card is a paragraph across the bottom third of
     it, so it folds to its own heading and opens on a tap.

     It lives here rather than in either sketch because both build the same
     card, and a copy in each would be a fifth place the same idea is written
     down in this project. */
  /* THE HOME BUTTON MATCHES THE ROW OF ICONS OPPOSITE IT. It was drawn on a
     16 unit grid at a stroke of 1.8 while every other icon uses a 24 unit
     grid at 2, so at the same 16px it came out a third heavier; and on a
     phone it was 39 by 35 at 20px down against their 34 by 34 at 16. The
     selector carries `html body a` so it outranks the phone rules in each
     page's own stylesheet, which set the same properties with
     `!important`, and the pages set it INLINE as well. */
  var HOME =
    /* Laptop: the pill keeps its word, but stands 38 tall like the icons and
       draws its house at their 18px, which is their 1.5px line exactly. */
    /* THE COLOUR IS PINNED TOO. The personal garden's phone stylesheet sets
       every link to `color: inherit !important`, and Home is a link, so on a
       phone it took the page's near black while the icons opposite it stayed
       dark teal. */
    "html body a#back-to-home{color:#1d6466 !important;height:38px !important;box-sizing:border-box !important;" +
      "padding-top:0 !important;padding-bottom:0 !important;}" +
    "html body a#back-to-home svg{width:18px !important;height:18px !important;}" +
    "@media (max-width: 768px){" +
      "html body a#back-to-home{top:16px !important;left:12px !important;" +
        "width:34px !important;height:34px !important;padding:0 !important;gap:0 !important;" +
        "box-sizing:border-box !important;border-radius:50% !important;" +
        "justify-content:center !important;font-size:0 !important;line-height:0 !important;}" +
      "html body a#back-to-home svg{width:16px !important;height:16px !important;}}";
  function swapHomeIcon() {
    var a = document.getElementById("back-to-home");
    var old = a && a.querySelector("svg");
    if (!old || old.getAttribute("data-gg-home")) return;
    var NS = "http://www.w3.org/2000/svg";
    var svg = document.createElementNS(NS, "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("width", old.getAttribute("width") || "16");
    svg.setAttribute("height", old.getAttribute("height") || "16");
    svg.setAttribute("fill", "none");
    svg.setAttribute("stroke", "currentColor");
    svg.setAttribute("stroke-width", "2");
    svg.setAttribute("stroke-linecap", "round");
    svg.setAttribute("stroke-linejoin", "round");
    svg.setAttribute("aria-hidden", "true");
    svg.setAttribute("data-gg-home", "1");
    ["M3.5 10.6 12 3.6l8.5 7", "M5.8 9v10.2a1 1 0 0 0 1 1h3.4v-5.4a1 1 0 0 1 1-1h1.6a1 1 0 0 1 1 1v5.4h3.4a1 1 0 0 0 1-1V9"]
      .forEach(function (d) {
        var path = document.createElementNS(NS, "path");
        path.setAttribute("d", d);
        svg.appendChild(path);
      });
    old.parentNode.replaceChild(svg, old);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", swapHomeIcon);
  else swapHomeIcon();

  var TIPS =
    "#tips-card h3{cursor:pointer;}" +
    "@media (max-width: 768px){" +
      /* `!important`, because the sketch sets `pointer-events: none` on this
         card INLINE and inline beats a plain rule. That one word is why the
         tips would not open: the heading never received the tap at all, and
         nothing about the fold was wrong. The heading also needs a cursor and
         a touch target of its own. */
      "#tips-card{pointer-events:auto !important;" +
        /* LIFTED CLEAR OF SAFARI'S BAR. On an iPhone the heading sat about
           20px above Safari's floating toolbar, and Safari claims taps that
           close to its bar to bring the toolbar up, so the page never saw
           them. The tap worked in every desktop emulation and not on the
           phone, which is the signature of exactly this. */
        "bottom:calc(64px + env(safe-area-inset-bottom, 0px)) !important;}" +
      "#tips-card h3{display:flex;align-items:center;gap:8px;cursor:pointer;pointer-events:auto !important;padding:6px 0;min-height:34px;}" +
      "#tips-card h3::after{content:'';width:8px;height:8px;flex:0 0 auto;" +
        "border-right:2px solid currentColor;border-bottom:2px solid currentColor;" +
        "transform:rotate(45deg) translate(-2px,-2px);opacity:.7;" +
        "transition:transform .2s ease;}" +
      "#tips-card[data-open=\"1\"] h3::after{transform:rotate(-135deg) translate(-3px,-3px);}" +
      /* OPEN, IT IS A CARD. Closed it is a heading on the grass; opened, the
         list ran straight across the flowers and the hills with nothing behind
         it and could not be read. The panel only appears while it is open. */
      "#tips-card[data-open=\"1\"]{background:rgba(255,253,247,0.97) !important;" +
        "border-radius:var(--gg-r-card) !important;padding:8px 14px 12px !important;" +
        "box-shadow:0 12px 32px rgba(29,100,102,0.22) !important;" +
        "left:10px !important;width:auto !important;right:10px !important;max-width:360px !important;z-index:60 !important;}" +
      "#tips-card[data-open=\"1\"] ul{margin:4px 0 0 !important;padding-left:18px !important;}" +
      "#tips-card ul{display:none;}" +
      "#tips-card[data-open=\"1\"] ul{display:block;}}";

  function wireTips() {
    var card = document.getElementById("tips-card");
    if (!card || card._folded) return;
    var head = card.querySelector("h3");
    if (!head) return;
    card._folded = true;
    card.setAttribute("data-open", "0");
    /* A BUTTON IN EVERYTHING BUT NAME. A plain heading is not something iOS
       treats as pressable, and on a phone where `cursor` is switched off it
       had nothing else to say so. The role and tabindex make it a control,
       and the toggle answers `touchend` directly as well as `click`, with
       the synthetic click after a touch ignored so one tap is one toggle. */
    head.setAttribute("role", "button");
    head.setAttribute("tabindex", "0");
    head.setAttribute("aria-expanded", "false");
    var lastTouch = 0;
    function toggle() {
      var open = card.getAttribute("data-open") !== "1";
      card.setAttribute("data-open", open ? "1" : "0");
      head.setAttribute("aria-expanded", open ? "true" : "false");
    }
    head.addEventListener("touchend", function (e) {
      lastTouch = Date.now();
      e.preventDefault();
      toggle();
    }, { passive: false });
    head.addEventListener("click", function () {
      if (Date.now() - lastTouch < 700) return;
      toggle();
    });
    head.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggle(); }
    });
  }
  /* The gardens build their card from a p5 sketch that starts well after this
     file runs, so it is looked for a few times rather than once. */
  function watchTips() {
    var tries = 0;
    var t = setInterval(function () {
      wireTips();
      if (++tries > 40 || document.getElementById("tips-card")) clearInterval(t);
    }, 250);
  }
  if (document.body) watchTips();
  else document.addEventListener("DOMContentLoaded", watchTips);

  /* ------------------------------------------- the icons get out of the way */
  /* On a PHONE the four round icons are fixed over a page whose copy runs the
     full width, so a section title passes underneath them on the way past and
     is cut in half while it does. On a wide screen this never happens, because
     the content is narrower than the window and the corner is empty.

     Padding the copy away from them was the other option and it is worse: the
     overlap only exists for the second or two a title is level with them, and
     the fix would cost every phone screen 90px of width for ever.

     So they fade while the page is actually moving and come back 550ms after
     it stops. Scrolling is when you are reading the page rather than reaching
     for a control, which is exactly when they are not wanted. */
  var SCROLL_HIDE =
    "@media (max-width: 768px){" +
      "#gg-music,#ga-friends-btn,#gj-btn,#save-btn{" +
        "transition:opacity .2s ease,visibility 0s linear 0s;}" +
      "html[data-gg-scrolling=\"1\"] #gg-music," +
      "html[data-gg-scrolling=\"1\"] #ga-friends-btn," +
      "html[data-gg-scrolling=\"1\"] #gj-btn," +
      "html[data-gg-scrolling=\"1\"] #save-btn{" +
        "opacity:0;pointer-events:none;}" +
      /* A FROSTED STRIP BEHIND THE ICONS ONCE THE PAGE HAS SCROLLED. Fading
         the icons while the page moves was not enough: when scrolling stops
         they come back, and whatever title had stopped under them was covered
         until the next scroll. The strip gives the icons their own ground, so
         copy passes under a band rather than under four circles. It is not
         there at the top of a page, where nothing is underneath them, and the
         gardens never set the flag because they do not scroll. */
      "html[data-gg-scrolled=\"1\"] body::before{content:'';position:fixed;left:0;right:0;top:0;" +
        "height:62px;z-index:195;pointer-events:none;background:rgba(255,253,247,0.8);" +
        "-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);" +
        "box-shadow:0 1px 0 rgba(29,100,102,0.08);}" +
      /* The gardens' step screens scroll inside their own fixed wrap, so they
         start below the icon row instead: a card taller than the screen then
         scrolls in the space under the icons, never beneath them. */
      "html body .gg-wrap{top:58px !important;}}" +
    "@media (prefers-reduced-motion:reduce){" +
      "html[data-gg-scrolling=\"1\"] #gg-music," +
      "html[data-gg-scrolling=\"1\"] #ga-friends-btn," +
      "html[data-gg-scrolling=\"1\"] #gj-btn," +
      "html[data-gg-scrolling=\"1\"] #save-btn{transition:none;}}";

  var scrollTimer = null;
  function watchScroll() {
    var root = document.documentElement;
    window.addEventListener("scroll", function () {
      /* Only where the rule above can fire. A garden does not scroll at all,
         so this costs those pages nothing either way. */
      if (window.innerWidth > 768) return;
      root.setAttribute("data-gg-scrolled", window.scrollY > 8 ? "1" : "0");
      root.setAttribute("data-gg-scrolling", "1");
      clearTimeout(scrollTimer);
      scrollTimer = setTimeout(function () {
        root.removeAttribute("data-gg-scrolling");
      }, 550);
    }, { passive: true });
  }
  if (document.body) watchScroll();
  else document.addEventListener("DOMContentLoaded", watchScroll);

  var tag = null;
  /* Both states take the hue now. The rose is the one you actually look at,
     so in the personal garden it is the rose that should carry the colour of
     the flower planted most recently; leaving it fixed and tinting only the
     little sparkle would have put the personal touch on the half nobody
     studies. */
  /* ═══════════════════════════════ THE CORNER ROW'S SKIN, DEFINED ONCE
     Five round buttons sit in the top right of every page: music, account,
     theme, history and the camera. They are built by FOUR different modules
     plus both garden sketches, and every one of them wrote the same four
     colours out by hand. So they drifted, and the drift showed exactly where
     this project's drift always shows, at night.

     MEASURED BEFORE: at `clock=1` with `data-dark` reading 1, the theme
     button was dark teal with a cream rim and cream ink while music and the
     account were still cream with a sky rim and dark teal ink. **Three
     buttons 46px apart and the middle one inverted relative to its
     neighbours.** The theme button was the one that was RIGHT: the project
     turns every ground and ink over at night, and a cream disc on a navy sky
     is a bright blob. It was simply the only one that did it.

     THIS IS VARIABLES, NOT A RULE, AND THAT IS THE WHOLE POINT. A shared
     rule here would have to beat four modules that append their stylesheets
     AFTER this one, so it would need `!important` on every declaration, which
     is the fight every other control in this project has already lost once.
     Custom properties have no such problem: each module keeps its own
     selector and only the VALUES are shared. It is the device
     `garden-daylight.js` already uses for `--dl-*`.

     THE CAMERA CONSUMES THEM FROM ITS INLINE STYLE, which is why this works
     everywhere. Both sketches set `saveBtn`'s background with p5.dom, and
     inline beats any stylesheet short of `!important`; an inline value is
     allowed to BE a `var()`, so the one button nothing could reach now
     follows the same tokens as the four beside it.

     Day values are music's and the account's, being the majority; night
     values are the theme button's, being the ones that were correct. */
  /* ═════════════════════════ THE DESIGN SYSTEM, SUCH AS IT IS, IN ONE PLACE
     Audited across both gardens, the landing page and the five modules:
     **THIRTEEN border radii** (6, 7, 8, 10, 12, 14, 16, 18, 20, 28, 50, 999
     and 50%), **EIGHTEEN font sizes in the gardens alone** (11 to 42), and
     four different card and field grounds. That is not a system with some
     drift in it; it is no system.

     THE SKILL NAMES THE OPPOSITE FAULT TOO, and it is worth stating so this
     does not over-correct: one radius on everything regardless of hierarchy
     is a generated-page tell. The answer is neither thirteen values nor one.
     It is a SHORT SCALE where each step means something:

       --gg-r-pill   a chip or a round control: fully round
       --gg-r-ctl    a button, a field, a tile: 12
       --gg-r-card   a panel that holds controls: 18
       --gg-r-sm     a small mark, a badge, a swatch: 8

     THE TYPE IS A MODULAR SCALE FROM THE 14px BODY, at about 1.25, which is
     the major third The Elements of Typographic Style reaches for first:

       --gg-t-xs  12     small print, chips, counts
       --gg-t-sm  14     body, subs, card copy
       --gg-t-md  16     fields and button labels. **16 IS A FLOOR**: iOS
                         zooms a focused field under 16 and never zooms back
       --gg-t-lg  21     a heading inside a card
       --gg-t-xl  26     a heading inside a WIDE card, or one standing alone
       --gg-t-2xl 34     the page title

     SIX, AND THE SIXTH WAS THE MISSING STEP. It was five, and the jump from
     21 to 34 is 1.62 where every other step is about 1.25, so a heading that
     was too big for a card and too small for a page title had nowhere to go:
     the shared garden's six card titles were sitting at 32 and 28, both of
     them off the scale, for exactly that reason. From 14 the major third
     runs 17.5, 21.9, 27.3, 34.1, so 26 is the step the scale already implied
     and this project's own notes had already named it ('a heading inside a
     card is 26px').

     Six sizes against eighteen. Everything between them was a number
     somebody reached for once.

     THE CONTROL HEIGHT IS ONE NUMBER TOO. `--gg-ctl-h` is 46px, which is
     this project's own recorded touch target and was already the phone
     value: a 16px label in a box that fits it exactly is about 30px tall,
     which is under what a thumb reliably hits. Applied as a `min-height`, so
     a taller control (a two line label) still grows.

     THE SURFACES ARE TWO, NOT FOUR. `snow` is `#fffafa`, a PINK-tinted white
     at hue 0; `#fdfbf2` is a cream-tinted one at hue 49; `#ffffff` is
     neutral. Three whites inside one card is what the author saw. */
  var SYS = ":root{" +
      "--gg-r-pill:999px;--gg-r-ctl:12px;--gg-r-card:18px;--gg-r-sm:8px;" +
      "--gg-t-xs:12px;--gg-t-sm:14px;--gg-t-md:16px;" +
      "--gg-t-lg:21px;--gg-t-xl:26px;--gg-t-2xl:34px;" +
      "--gg-ctl-h:46px;" +
      /* THE CARD IS THE LETTER'S OWN `#fffdf7`, which is the warm white this
         project already uses for the one surface it designed on purpose. */
      "--gg-surface:#fffdf7;--gg-field:#fdfbf2;--gg-line:#bde0d6;--gg-focus:#26a69a;}";

  var CTL = ":root{" +
      "--gg-ctl-bg:rgba(255,249,227,0.92);" +
      "--gg-ctl-bg-hover:#e1f7f7;" +
      "--gg-ctl-line:#b7e4e7;" +
      "--gg-ctl-ink:#1d6466;" +
      "--gg-ctl-shadow:0 2px 10px rgba(29,100,102,0.14);" +
      "--gg-ctl-shadow-hover:0 4px 14px rgba(29,100,102,0.2);}" +
    /* `data-dark` is `garden-daylight.js`'s own flag on `<html>`, one
       threshold for the whole page, so the corner row cannot disagree with
       the grounds about what time it is. */
    "html[data-dark='1']{" +
      "--gg-ctl-bg:rgba(15,59,64,0.88);" +
      "--gg-ctl-bg-hover:rgba(15,59,64,0.98);" +
      "--gg-ctl-line:rgba(255,249,227,0.34);" +
      "--gg-ctl-ink:#fff9e3;" +
      "--gg-ctl-shadow:0 2px 10px rgba(0,0,0,0.30);" +
      "--gg-ctl-shadow-hover:0 4px 14px rgba(0,0,0,0.38);}";

  function apply(hue) {
    if (!tag) {
      tag = document.getElementById(STYLE_ID);
      if (!tag) {
        tag = document.createElement("style");
        tag.id = STYLE_ID;
        (document.head || document.documentElement).appendChild(tag);
      }
    }
    tag.textContent = SYS + CTL + css(hue) + TIP + SCROLL_HIDE + TIPS + HOME;
  }

  apply(DEFAULT_HUE);

  /* ==================================================================
     THE TRAIL, opt in with `data-trail` on this file's own script tag.

     IT IS AN ADDITION, NOT A REPLACEMENT. The two cursor shapes stay exactly
     as they are, because they do a job the trail cannot: the flower at rest
     and the sparkle over a control are this site's only signal for what can
     be pressed, and that took several rounds to settle. The trail is the
     charm on top of it.

     THE SPARKLE IS THE PROJECT'S OWN, four outer points with the inner
     corners at 0.35 of the radius, which is `drawNewestSparkles` exactly: the
     shape the gardens throw when a flower is planted, the shape the landing
     page's drifting motes are drawn as, and the shape the hero objects wear
     on hover. A trail in some other shape would be a fifth kind of sparkle on
     a site that has one.

     ONLY THE LANDING PAGE ASKS FOR IT. The gardens already carry butterflies,
     birds, motes and a planting burst, and a trail there is one moving thing
     too many.
     ================================================================== */
  var TRAIL = TAG && TAG.getAttribute("data-trail");

  function startTrail() {
    if (!TRAIL || !window.matchMedia || !document.body) return;
    /* a touch screen has no pointer to trail, and reduced motion has opted
       out of exactly this kind of thing */
    if (window.matchMedia("(hover: none)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    var LIFE = 780, GAP = 15, CAP = 26;
    var c = document.createElement("canvas");
    c.id = "gg-trail";
    c.setAttribute("aria-hidden", "true");
    /* ABOVE EVERYTHING AND CLICKABLE BY NOTHING. A trail that stopped at a
       modal would read as the pointer going behind it, and with
       pointer-events none there is nothing it can ever intercept. */
    c.style.cssText = "position:fixed;inset:0;width:100%;height:100%;" +
      "pointer-events:none;z-index:99999;";
    document.body.appendChild(c);
    var ctx = c.getContext("2d");

    var dpr = 1, W = 0, H = 0;
    function size() {
      dpr = Math.min(2, window.devicePixelRatio || 1);
      W = window.innerWidth; H = window.innerHeight;
      c.width = Math.round(W * dpr); c.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    size();
    window.addEventListener("resize", size);

    var live = [], lastX = null, lastY = null, running = false;

    function star(x, y, r, rot) {
      ctx.beginPath();
      for (var i = 0; i < 8; i++) {
        var a = rot + i * Math.PI / 4;
        var rad = (i % 2 === 0) ? r : r * 0.35;
        var px = x + Math.cos(a) * rad, py = y + Math.sin(a) * rad;
        if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      ctx.closePath();
    }

    function frame() {
      var now = performance.now();
      ctx.clearRect(0, 0, W, H);
      var keep = [];
      for (var i = 0; i < live.length; i++) {
        var p = live[i];
        var t = (now - p.born) / LIFE;
        if (t >= 1) continue;
        keep.push(p);
        var x = p.x + p.vx * t * 46, y = p.y + p.vy * t * 46 - t * t * 16;
        /* it fades on a curve rather than in a straight line, so a sparkle is
           plainly there for most of its life and then goes quickly */
        var a = Math.pow(1 - t, 1.6);
        var r = p.r * (1 - t * 0.5);
        /* A DARK LINE INSIDE A WARM FILL, which is the argument the cursor
           itself is built on: no single colour works on every ground this
           page has. On cream the gold body measures about 1.1 against the
           paper and the dark edge is what draws it; on the dark teal band the
           edge vanishes and the gold body carries it. */
        star(x, y, r, p.rot + t * 1.1);
        ctx.fillStyle = "rgba(251,228,132," + (a * 0.92).toFixed(3) + ")";
        ctx.fill();
        ctx.lineWidth = 1.1;
        ctx.strokeStyle = "rgba(20,73,75," + (a * 0.5).toFixed(3) + ")";
        ctx.stroke();
      }
      live = keep;
      if (live.length) { requestAnimationFrame(frame); }
      else { running = false; ctx.clearRect(0, 0, W, H); }
    }

    window.addEventListener("pointermove", function (e) {
      if (e.pointerType === "touch") return;
      if (lastX === null) { lastX = e.clientX; lastY = e.clientY; return; }
      var dx = e.clientX - lastX, dy = e.clientY - lastY;
      var d = Math.sqrt(dx * dx + dy * dy);
      /* A STILL POINTER SPAWNS NOTHING. Without the distance gate, a pointer
         resting on a control piles a sparkle on the same pixel every frame
         and the trail becomes a bright blob sitting under the hand. */
      if (d < GAP) return;
      lastX = e.clientX; lastY = e.clientY;
      live.push({
        x: e.clientX, y: e.clientY, born: performance.now(),
        r: 5 + Math.random() * 4.5, rot: Math.random() * Math.PI,
        /* it drifts the way the pointer was already going, gently, and rises */
        vx: (dx / d) * (0.1 + Math.random() * 0.14),
        vy: (dy / d) * (0.1 + Math.random() * 0.14) - 0.12
      });
      if (live.length > CAP) live.splice(0, live.length - CAP);
      /* THE LOOP RUNS ONLY WHILE SOMETHING IS ALIVE. A permanent rAF on a page
         that already paints six sticky canvases is a cost for nothing. */
      if (!running) { running = true; requestAnimationFrame(frame); }
    }, { passive: true });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", startTrail);
  } else { startTrail(); }

  window.GardenCursor = {
    /* The personal garden calls this with the hue of its newest flower. Any
       page that never calls it keeps the butter yellow. */
    tint: function (hue) {
      var h = Number(hue);
      if (!isFinite(h)) return;
      apply(((h % 360) + 360) % 360);
    },
    reset: function () { apply(DEFAULT_HUE); }
  };
})();
