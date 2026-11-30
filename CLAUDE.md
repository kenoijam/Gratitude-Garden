# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

"Gratitude Garden" is a static, dependency-free web project by Kenisha Gabriella Wijaya. Users answer reflection prompts and a flower is planted in a generative garden scene. There is no build system, no package manager, no tests, and no git repository. Every file is served as-is.

## THERE ARE TWO SITES IN THIS REPO NOW: THE ROOT IS FROZEN, `/v2/` IS THE WORK

**Read this before the section below, because it decides WHICH COPY a change
belongs in.** The project is being user tested as a before and an after: an
interview against the site as it stands, then an interview against a changed
one. That needs both online at the same time, so:

| | | |
|---|---|---|
| `/` | the BEFORE | **frozen. Do not change it**, except as below. |

**THE FREEZE HAS EXACTLY ONE APPROVED EXCEPTION, and the test for any
other is in the exception itself.** The five DEMO flowers were ported
into the root's shared garden on the author's instruction. The freeze
exists so the before does not drift TOWARD the after; this went the
other way. v2 had those five and the root had none, so on a quiet day
the before's shared garden was a field of grass while the after's looked
busy, which is a difference the experiment never meant to test and which
flatters the after on exactly the feature that garden is about.
**A change to the root is allowed only when it REMOVES a difference the
table below does not list. Anything that adds one is the drift the
freeze is for.**
| `/v2/` | the AFTER | every new feature goes here |

- **WHAT ACTUALLY DIFFERS, which is the thing the testing measures.** Keep
  this table true; it is the experiment's own definition.

  | | `/` the BEFORE | `/v2/` the AFTER |
  |---|---|---|
  | the first visit letter | **absent** | present |
  | the mascot | absent | present |
  | the guide and the fertilizer of the day | absent | present |
  | footer "Why this exists" | absent | present |
  | the garden knows the hour, and the page dims with it | absent | present |
  | planting is held, not tapped | absent | present |
  | small circles in the shared garden | absent | present |
  | a door from the personal garden to the shared one | absent | present |
  | Enter goes to the next card | absent | present |
  | everything else | identical | identical |

  **THE ONE-SCREEN LANDING PAGE CAME OFF THIS TABLE TOO**, on the author's
  instruction, and the table is back to nine rows. It was added as a tenth
  (`six sections, scrolled` against `ONE SCREEN, with a menu`) and has been
  taken off again: the page scrolls and the rail is back, so the two copies
  differ by their features rather than by their shape. The CUTTING that pass
  forced is what was kept, and it changed no row here, because every one of
  those cuts was made to BOTH the thing and its duplicate rather than to one
  version of the site.

  **SCROLL AS GROWTH CAME OFF THIS TABLE**, on the author's instruction, in
  the same pass that took out the 22 scroll reveals. It was a row here; it
  is absent from BOTH copies now, so the experiment differs by one feature
  fewer and this table is still true. `garden-growth.js` is intact on disk
  and unlinked, so putting the row back is one script tag and one div.

- **THE LETTER IS TWO PARAGRAPHS AND HAS NOW BEEN CUT THREE TIMES.** The
  third cut took the middle one, "That's why I made Gratitude Garden: a
  personal little garden to record your days, and a shared one to see what
  other people are grateful for", because it DESCRIBED THE SITE: the two
  gardens are the section below with a picture, a paragraph and a button
  each, and the hero's own two controls. **A letter that explains the product
  stops being somebody talking.** What stays is the part only she can say,
  the comparison story with its concrete list and the closing line, neither
  ever touched. Measured: the card is 462px where three paragraphs made 549
  and four made 584. **Every shortening has removed whole sentences and left
  the rest exactly as written; do not rewrite a line here to save room.**
- **THE LETTER WAS TAKEN BACK OUT OF THE ROOT, and it is a SPLIT rather than a
  deletion.** It was written before the two versions existed, so it had landed
  in the root and then been copied into v2, which left the before carrying one
  of the after's biggest features: the first thing a visitor sees, saying why
  the project exists. `garden-letter.js` is still in the root directory and
  `.footer-as-link` is still in the root stylesheet, both unused, so putting it
  back is the script tag and the footer `<li>` and nothing else.

- **`/v2/` IS A SELF CONTAINED COPY, NOT A SET OF OVERRIDES.** It carries its
  own `index.html`, `styles.css`, `config.js`, fonts, images, every root
  `garden-*.js`, and its own `personal-garden/` and `shared-garden/`. Every
  path inside those pages is already relative (`../garden-music.js`), so the
  copy needed **zero path edits**: verified by loading `/v2/` and reading the
  network log, where all eleven requests resolved under `/v2/` and not one
  reached back to the root.
- **A SECOND COPY OF THE SHARED FILES IS NORMALLY THE THING THIS PROJECT
  FIGHTS, and here it is the point.** The whole file is about one flower
  living in seven places and drifting. A frozen before has the opposite
  requirement: it must NOT follow the after. A copy that cannot drift is
  exactly what a control condition is.
- **`garden3d/`, `bouquet/`, `avatar/` AND `guestbook/` ARE NOT COPIED.** None
  is linked from the site, and `garden3d` alone is 884KB of vendored three.js.
  If the after ever links one, copy it in then.
- **BOTH COPIES SHARE ONE SUPABASE PROJECT AND ONE p5.PARTY ROOM**, and both
  are worth knowing before testing.
  - Supabase: one account works on both, which is wanted. But the v2 URL has
    to be added to Supabase's **Site URL and Redirect URLs** or password
    recovery sends people to the root copy. That is step 5 of
    `SUPABASE-SETUP.md`.
  - p5.party: **THEY NO LONGER SHARE A ROOM.** The app name is still
    `gratitude_garden` on the same server, but v2's key is
    `garden-v2-<date>` against the root's `garden-<date>`, so the two
    conditions are independent. They DID share one, and it was wrong three
    ways: a participant's flower from one condition stood in the other, the
    second condition's meadow was populated by the first, and because this
    garden allows one flower per name per day, somebody who planted as "ani"
    in the before was REFUSED when they tried to plant as "ani" in the after.
    **The root is not the copy that moved**, deliberately: it is the frozen
    one, and any link or screenshot of it still points at the room it always
    did.
- **VERIFIED IDENTICAL AFTER THE COPY, by measurement rather than by looking**:
  `/` and `/v2/` both report `CSS1Compat`, a 2560 by 552 meadow canvas at 1280
  wide, the ground pixel at `#8fcfbe` and the back hill at `#a9d9cf`, six
  `.section-dust` canvases, and the personal garden's sign in gate with the
  same twelve scripts.

## ONE BUTTON, ONE TYPE SCALE, ONE QUESTION CONTAINER (v2 ONLY)

Run with the `frontend-design` skill across the landing page and both
gardens, and **the counting is the finding** rather than anything that was
judged by eye. Before this pass: **18 distinct font sizes** in the two garden
sketches and their stylesheets, **26 distinct button paddings**, and on the
landing page nine buttons that were 50px pills against one that was a 12px
rounded rectangle.

**IT IS v2 ONLY, ON THE AUTHOR'S INSTRUCTION, AND THE COST IS ON THE RECORD.**
Applying it to both copies identically was offered and refused. So the
experiment table's last row, "everything else: identical", is now untrue on
TYPE SIZE and CARD WIDTH as well as on the personal garden's flow: every
garden screen in the after is tidier than the same screen in the before, on
something the nine listed features do not cover. **That is a second unlisted
difference, and like the flow one it is the author's to word rather than
mine.** It is recorded here so it is not discovered during a viva.

### THE SCALE GAINED ITS MISSING STEP, AND NOTHING HAD EVER USED IT

- **`--gg-t-*` WAS PUBLISHED AND REFERENCED BY NOTHING.** Swept: **zero**
  uses across every file in v2. The radii were applied everywhere; the type
  scale was written down and then every size was typed out by hand again,
  which is how eighteen of them accumulated under a published five.
- **THE HOLE WAS AT 26.** The scale ran 12, 14, 16, 21, 34, and 21 to 34 is a
  jump of 1.62 where every other step is about 1.25. So a heading too big for
  a card and too small for a page title had nowhere to go, which is exactly
  what the shared garden's 32 and 28 were. From 14 the major third runs 17.5,
  21.9, 27.3, 34.1, so **26 is the step the scale already implied** and this
  file had already named it in prose. It is `--gg-t-xl`, and 34 became
  `--gg-t-2xl`.
- **`--gg-ctl-h` 46px IS THE ONE CONTROL HEIGHT**, this project's own
  recorded touch target and already the phone figure. Applied as a
  `min-height`, so a wrapped label still grows.

### THE LANDING PAGE'S BUTTON IS ONE OBJECT, AND THE BORDER IS WHY IT IS

- **THE HERO'S WAS THE ONLY RECTANGLE.** `.hero-btn` was `border-radius:
  12px` at a 1.04rem label while `.btn-primary`, `.btn-outline` and the two
  card buttons were 50px pills at 1rem and 0.92rem. **The page's most
  important control was the one that did not match it.** Nine agreed and one
  did not, so the pill is the smaller change and the hero keeps its weight
  through colour and size instead of through a different shape.
- **THREE LABEL SIZES INSIDE TWELVE PERCENT IS NOISE, NOT A SCALE.**
  0.92rem, 1rem and 1.04rem. `--btn-size` is **16px and deliberately NOT
  1rem**, which on this page's 17px root is 17: a button label is a control
  rather than body copy, so it should not scale with the reading size, and 16
  is what both gardens now carry and the iOS floor besides. **One label size
  in the whole project.**
- **TWO HORIZONTAL PADDINGS AND ONE VERTICAL.** `--btn-pad-x` 2.4rem for a
  button standing on the page, `--btn-pad-x-card` 1.8rem for one inside a
  card, which is a step that means something; `--btn-pad-y` is one number, so
  height never varies with width.
- **THE BORDER IS WHAT MADE THEM THREE HEIGHTS, AND MATCHING THE PADDING WAS
  NOT ENOUGH.** Measured at 1024 on identical padding: a filled button with
  `border: none` came out **49** tall, the hero's 1.5px bordered one **52**
  and `.btn-outline`'s 2.5px one **54**. Border is part of a box's height.
  `--btn-border` is 1.5px on every one of them, differing only in COLOUR,
  which on a filled button is its own background and so invisible, and 1.5 is
  the project's own line weight (the garden tiles, the corner icons, every
  stroked icon). **`.btn-primary:hover` has to move its `border-color` with
  its background** or a darker ring shows on hover.
- **`.hero-btn` NEEDED ITS OWN `font-size`, NOT ONLY ITS LABEL'S.** The label
  is a span; left alone, the element's line box was struck from the inherited
  17px root and the button came out 53 against everything else's 49.
- **`.cta-link` TOOK `.hero-link`'S HOVER.** They are the same control, the
  quiet link beside the one loud button, at the top of the page and at the
  bottom, and one lifted and thickened its underline while the other changed
  colour alone. That inconsistency was introduced one commit earlier by
  fixing the hero's.
- **Measured after at 1280, 820 and 390**: every button on the page reports
  **16px / 50px / 52 tall / 1.5px**, one value across the set, and
  `scrollWidth === clientWidth` at every scroll position.

### THE TWO GARDENS NOW ASK THEIR QUESTIONS ON ONE CARD

- **THE SHARED GARDEN HAD NO HELPERS AT ALL**, where the personal garden has
  `gcard`, `gtitle`, `ghead`, `gsub` and `gbtn`. So its six cards were built
  by hand and measured **540, 540, 540, 540, 540 and 420** wide against the
  personal garden's uniform 460, on three paddings, with **five titles at 42
  and one at 28** against the personal garden's 34. The same words, "Your
  Flower", were a 34px page title in one garden and a 28px card heading in
  the other.
- **`gcard` IS NOW IN BOTH SKETCHES, CHARACTER FOR CHARACTER**, and the rule
  is the growth sequence's own: **edit one and edit the other.**
- **THE PICKER IS THE ONE STATED EXCEPTION.** `selectCard` keeps 540, because
  eight tiles inside 404px of content fall to two narrow columns and that
  screen gets considerably taller on a laptop. One exception that is written
  down beats five widths that were not.
- **FIVE OF THE PERSONAL GARDEN'S EIGHT CARDS COPIED `gcard`'S BODY BY HAND**,
  and two of those copies carried **`max-width: "460"` with no unit**. A
  unitless non-zero length is invalid CSS and is dropped silently, so the
  gratitude card and the moments card had no max-width at all and were held
  in only by the `width` beside it. **A helper that is duplicated rather than
  called is a helper that has already failed.**
- **`gcard`'s `wide` PARAMETER IS DELETED.** The picker passed `true` and the
  body ignored it, which is worse than not offering it.
- **THREE WRAPS OF SIX CARRIED 16px OF THEIR OWN PADDING** in the shared
  garden, so on a phone the same card measured 367 inside the bare wraps and
  358 inside these: two gutters from two different elements for one screen.
  The padding is gone and the card's own `min(94vw, 460px)` is the gutter.
- **THE TITLE IS 34 IN BOTH GARDENS NOW, AND THE PLACEMENT STILL DIFFERS.**
  Inside the card here, above it there, which is the author's own decision
  and is now the ONLY axis the two disagree on. 34 over a 14px sub is 2.43,
  which is the interval this file already records wanting; 42 over 16 was
  2.63 and the 28 was nothing at all.
- **`.gg-btn` AND `.gg-back` WERE 18px WHILE `gbtn` WROTE 16 INLINE**, so the
  same forward action was two sizes depending on which garden you stood in
  and which of the two helpers built the button. Both are `--gg-t-md` now
  with `--gg-ctl-h`. The 768 block still takes buttons to 18 at 52px tall,
  which is a touch target rather than drift.
- **Measured after at 1280 and 390, both gardens, all fourteen cards**: every
  question container is **460 on a laptop (the picker 540) and 367 at left 12
  on a phone**, every title one size, every sub 14, every button
  16px/46px-min, and no page scrolls sideways.

### AND THEN THE SMALL SIZES, WHICH WERE MOST OF THEM

The pass above left "13px back links, 12.5px chips and the 13.5px identity
row" for a separate round. This is that round, and it went wider than the
sketches because the same drift was in the stylesheets and in every shared
module.

- **MEASURED AFTER, BY READING EVERY RENDERED ELEMENT rather than the
  source**: the personal garden reports **12, 14, 16, 21, 26, 34** and the
  shared garden **12, 14, 16, 21, 34**, with **one** element off the scale
  on each, which is the close cross and is deliberate. Before: eighteen.
- **THE MAP, and it is the whole of the judgement**: 10.5, 11, 11.5, 12 and
  12.5 go to `--gg-t-xs`; 13, 13.5, 14, 14.5 and 15 to `--gg-t-sm`; 16, 17
  and 18 to `--gg-t-md`; 20 and 22 to `--gg-t-lg`. Most of the small ones
  move UP a hair, which is the right direction for a thirty minute session
  read off somebody else's laptop.
- **A GLYPH IS NOT TYPE.** The close crosses (`.gg-g-x` 15, `.gl-x` 19) and
  the circle chip's `x` are left alone and the reason is written beside
  them: their size is how big an x should be drawn inside a 22px circle,
  which has nothing to do with how big words are. **Do not put them on the
  scale.**
- **EIGHT BUTTONS IN THE PERSONAL GARDEN WERE HAND COPIES OF `gbtn`**, and
  routing them through it fixed four things at once rather than one. They
  were `padding: 14px` at 15px where the helper writes 12px at 16; they
  carried no `.gg-hov`, so the four Continues and Plant answered a pointer
  with nothing; the three Backs were `#666` on `#e0e0e0`, which is **4.34**
  against the 4.5 a 14px label needs, where `gbtn`'s own `#555` is 5.82; and
  `backBtn2` wrote through `.elt.style` with a hard-coded `12px` radius,
  the token's value spelled out, so it was the one Back that would not have
  followed if `--gg-r-ctl` ever moved.
- **A BUTTON IS A PILL AND A FIELD IS NOT, AT EVERY WIDTH.** `.gg-btn` and
  `.gg-back` were `--gg-r-ctl` 12 on a laptop while the 768 block forced
  `--gg-r-pill` with `!important`: one control, two shapes, decided by the
  window. Every button in the project is round-ended now and **shape
  encodes role**, so a field, a tile and a day cell keep the 12px corner and
  you can tell what a thing does before you read it. `--gg-r-sm` 8 went off
  the two option grids and off the identity row for the same reason: it is a
  badge or a swatch, not something you pick.
- **THE LETTER'S "Come in" WAS FAILING AA, AND IT IS THE FIRST BUTTON ANYBODY
  EVER PRESSES HERE.** `#26a69a` with `#fffdf7` measures **2.94**. It is
  `#1d6466` with `#fff9e3` at 6.49, hover `#257e78` at 4.59, which is what
  `.btn-primary`, `.gg-btn`, `.ga-btn` and `.gs-btn` all carry. **That is a
  fifth teal removed**, after the four this file already records.
- **SIX DEAD RULES DELETED FROM THE TWO 768 BLOCKS.** `.gg-btn`, `.gg-back`,
  `#tips-card h3`, `#tips-card li`, `.gg-title` and `.gg-sub` were each set
  twice inside the SAME media block, the second time with `!important`, so
  the first set could never fire. Six of the eighteen sizes the gardens were
  counted as having were never once on screen. **A rule that cannot fire is
  worse than no rule**, because the next person edits it and nothing moves.
- **`.gg-sub` WAS 16 IN THE STYLESHEET AND 14 IN `gsub`**, so a sub built by
  `createP(...).addClass("gg-sub")` came out two steps larger than one built
  by the helper on the very next card. Both are 14. Two cards also wrote
  `font-size: 13px` over the class; those inline overrides are gone rather
  than retuned, so there is one place a sub's size is decided.
- **THE PICKER'S MEANING LINE HAD THREE VALUES FOR ONE LINE OF TEXT**: 9 on a
  phone and 11 on a laptop in the sketch, with the stylesheet forcing 11.5
  over both, so the one that painted was in neither branch. It is
  `--gg-t-xs`; measured after, the eight tiles are 84 tall at 1024 and 78 at
  390 with nothing overflowing.
- **THE GARDEN'S OWN NAME IS 26, NOT 28**, which is `--gg-t-xl` and the
  figure this file already claimed while the code said otherwise. Its note
  is derived at a ratio rather than fixed, so the two shrink together when
  `fitTitle` narrows the title; that ratio went **0.46 to 0.54** so the note
  lands on `--gg-t-sm` 14, which is what the shared garden's own daily note
  is. The pair's interval goes 2.15 to 1.86 and still reads as a step, since
  the title is Fraunces semibold and the note is Arial.
- **THE SIGN IN GATE WAS A WHOLE OFF-SCALE FAMILY IN `rem`**: 0.74, 0.75,
  0.78, 0.8, 0.82, 0.83 and 0.95. It is the FIRST screen of the personal
  garden in testing, and its input was 0.95rem, which is 15.2px and under
  the iOS zoom floor; the blanket 16px rule at the end of the file was all
  that stood between it and a page that zooms in and never zooms out.
  Measured after: the card reports 12, 14, 16 and 26 and nothing else.
- **THE SHARED MODULES WERE SWEPT TOO**, since they draw on every page:
  `garden-account.js`, `garden-guide.js`, `garden-journal.js`,
  `garden-music.js`, `garden-letter.js`, `garden-cursor.js` and
  `shared-garden-social.js`. **Zero px literals left in any of them** bar the
  two glyphs. The history book, the account panel and the letter were each
  re-measured open: no overflow, and the book's weekday heads went 10.5 to
  12 and still fit seven across.
- **THE LANDING PAGE'S OWN SIZES ARE STILL ITS OWN, and that is correct
  rather than missed.** It reports 28 distinct sizes at 390, because its
  scale is `rem` and `vw` clamps that are measured and recorded elsewhere in
  this file. Only its BUTTONS were brought onto the project's scale. Forcing
  a 460px garden card's steps onto an 820px landing card is the
  one-size-for-everything fault the skill names.

### WHAT WAS DELIBERATELY NOT SWEPT

- **THE LANDING PAGE'S OWN RADII AND TYPE.** Its `.cta-inner` is an 820px
  card at 28 and its section titles run on `vw` clamps that are measured and
  recorded; mapping a 460px garden card's 18 onto them would be the
  one-radius-for-everything fault the skill names. Only the BUTTONS were
  unified, because a button is the one element a visitor has to recognise
  instantly and it may differ by weight and never by shape.
- **THE REMAINING SMALL SIZES IN THE SKETCHES.** 13px back links, 12.5px
  chips and the 13.5px identity row are still hand written. They are inside
  cards that are now uniform, and moving them is a separate pass with
  contrast re-measured wherever a size crosses 16px or 18.66px.
- **THE DEAD `powderblue` FOCUS RULE** near the top of both garden
  stylesheets. It has never fired, the real focus treatment at the end of
  each file is already correct, and this file already records both facts.

## THE ONE-SCREEN LANDING PAGE IS REVERSED, AND THE CUTS SURVIVED IT

**The page scrolls again and the side rail is back.** The one-screen pass
after krillion put the five sections and the footer inside `#page-more` and
opened them from a hamburger sheet; the author's instruction was to keep the
rail and the scroll and get rid of what was genuinely redundant instead. So
the SHAPE went back and the SUBTRACTION stayed, which is the half of that
pass that was worth anything.

- **WHAT WAS DELETED, and it is all of the machinery.** `#gg-menu-btn`, the
  whole `#gg-sheet` panel and its five rows, the `#page-more` wrapper, its
  close button, the inline script that drove all three, the
  `html[data-more-open]` rules and the phone's `height: 100dvh` pin on the
  hero. `.gg-menu-btn`, `.gg-sheet*`, `.page-more-close` and `.hero-today*`
  are all still in the stylesheet, unused, the way every `.cta` rule is.
- **THREE WAYS TO FIVE SECTIONS WAS THE REDUNDANCY.** With the rail and the
  scroll both back, a hamburger holding the same five rows is a third route
  to places you walk past anyway, and its rows duplicated the rail one for
  one. **A menu earns its place when there is no other way through, which is
  exactly the case the one-screen page created and then solved.**

### WHAT krillion ACTUALLY TEACHES, measured rather than admired

**Its first screen carries ELEVEN controls**, which is MORE than this page
ever did: a hamburger, three corner icons, "how to play", Privacy, a Puffer
Party promo, the main button and three footer links. So the lesson is not
that it holds less.

- **IT SORTS ITS ELEVEN INTO FOUR WEIGHTS WITH A PIECE OF REST IN THE
  MIDDLE.** Identity at the top (wordmark, tagline, one rules line, each
  smaller than the last), about 110px of empty sky with a boat in it, then
  the controls at the bottom, with the chrome pinned to the edges. The
  waterline does the organising for free.
- **OURS HAD SEVEN TIERS AND NO STEPS BETWEEN THEM.** Measured at 1440 by
  900 before this pass: headline 52, subtitle 191, TODAY line 288, quiet
  button 349, loud button 416, rules 489, chips 511, so **486px of a 900
  window as one unbroken column with gaps of 8, 12, 17, 18, 19 and 28.**
  Nothing was grouped with anything. That, rather than any one item, is what
  "weird and too much information" was.
- **THE FIX IS A GAP, NOT A DELETION, and it is `3.2rem` on `.hero-actions`
  (2.2 on a phone).** It is larger than every gap inside that column, so the
  headline and the controls read as two blocks. Measured after at 1440: the
  rest gap is 73 against internal gaps of 27, 21 and 8, which is 2.7 times
  the largest of them.

### FOUR THINGS CUT FROM THE HERO, AND EACH ONE WAS SAID TWICE

- **THE SUBTITLE DESCRIBED THE BUTTONS UNDER IT.** "A gentle digital space
  for your thoughts. Reflect by yourself, or share what you noticed in a
  meadow everybody plants in" is the personal garden and then the shared
  garden, named in prose directly above the two controls that ARE those two
  places. The phone version restated the headline instead. **A new subtitle
  there has to say something neither the headline nor the buttons do**, or it
  will be cut a second time.
- **THE THREE GHOST CHIPS WERE THREE OF THE MENU'S FIVE ROWS.** The eight,
  How it works and Why this exists, offered on the hero and again one tap
  away. The menu has gone and the chips did not come back: the sections are
  scrolled to now, and the letter is still on the footer's own button.
- **TWO TRACKED ALL-CAPS LABELS HAD COME BACK.** "TODAY" over the day's line
  and "OPEN TO ALL" on the quiet button. **The design pass deleted six of
  those from this page as template chrome and these two arrived afterwards**,
  which is the pattern to watch: a named default removed in one pass returns
  in the next unless somebody is counting.
- **THE HERO'S FERTILIZER LINE WENT TO THE BAND, AND THE PAT IS THE WHOLE
  ARGUMENT.** Both printed the same sentence from the same
  `GardenGuide.fertilizer()` call, about a screen apart once the page
  scrolled. They were not equal copies: the band's is one you UNCOVER, by
  patting Hortus, with the heart leaving his crown and the line arriving
  260ms later, remembered for the day under `gg_fert_seen`; the hero's was
  that sentence sitting there as a label. **The copy carrying the small
  event is the one that was kept**, and the band is then the only place that
  line exists rather than a second printing of the top of the page.

### ONE BUTTON AND A LINK, AND THE LABELS NAME THE GARDEN

- **"Plant today's flower" WAS AMBIGUOUS AND THE AUTHOR CAUGHT IT.** Both
  gardens plant a flower, so the label said nothing about which one you were
  about to land in. It is **"Plant in your own garden"** with **"or plant in
  the shared garden"** under it: one verb, one construction, and the only
  word that changes between the two is the one that actually differs, which
  is who reads it afterwards. **"Visit" was weighed and refused**: it says
  nothing about what happens there, and both gardens are visited.
- **THE WEIGHT IS THE ARGUMENT, NOT THE ORDER.** They were two buttons of
  the same width and the same height, which is a pair of equals however they
  are coloured, so the hero asked for a decision before anything had been
  read. Private first and public BY CHOICE is now said in weight rather than
  in position. The "OPEN TO ALL" chip went with the second button; the
  shared garden's own card still carries that small print.

### THE HEADLINE'S BREAK IS WRITTEN, AND THE SPACE BEFORE IT IS LOAD BEARING

Left to the wrap it broke after "one", stranding a short word at the end of
a long first line: measured at 1440, **625px against 390px, a ratio of 1.6 to
1**. Every line was geometrically centred and the block still read lopsided,
because all the mass sat in line one. That is what "the text does not feel
centred" was. Broken at the comma, where the sentence already pauses, the two
halves are 20 characters each and measure **574 and 533**.

- **`.hero-br` IS OFF UNDER 768**, where the headline wraps to three lines on
  its own and a forced break would make it four.
- **AND IT NEEDS A SPACE IN FRONT OF IT.** Written `</em><br>one` the break
  carries the word gap, so the moment the rule hides it on a phone there is
  nothing between "Gratitude," and "one": they weld into one unbreakable
  token and the line measured **387 of a 390 screen**, running under the
  right edge. With the space kept, it collapses at a line end on a laptop and
  the phone still has somewhere to wrap. Measured after at 390: three lines,
  the widest 296, with 47px of margin a side.

### THE BUTTONS RAN EDGE TO EDGE ON A PHONE, AND IT WAS ONE LINE

`.hero-actions { max-width: 100% }` in the 768 block, inside a `.hero` that
gave up its own 1.5rem of side padding when the section's gutter became the
margin. So the column touched both screen edges: measured at 375, the button
was 375 wide at left 0. It carries `padding: 0 1.4rem` with `box-sizing:
border-box` now, 1.4rem being this project's phone gutter, the same number
`section`, `.meadow-scene`, `.cta` and the footer all take. Measured after at
390: left 24, right 366.

### THE BAND SAID THE SAME FACT THREE TIMES IN FOUR LINES

The title is "Fertilizer of the DAY", the closed state read "Pat Hortus for
TODAY'S", and the note under it is "A new one EVERY DAY". Three claims of one
fact is the fact making no impression, and the author's own wish was that the
band say the line is new each day. The closed state is **"Pat Hortus to see
it."** now, so each line does one job: the title what it is, the invitation
what to do, the note that it changes.

## THE FOOTER IS ONE FLAT COLUMN, AND THE LOGO IS THE ONLY WAY OUT

Four things, and three of them were the same fault: a thing offered twice.

- **THE FOLDS WENT.** Two `<details>` columns closing on a phone, which was
  right when this footer also carried a paragraph describing the project and
  a three line account note. It holds a heading, a button, a line and three
  links, so hiding that costs more than it saves. The script that closed them
  is deleted with them; About's fold had gone earlier, so it had nothing left
  to act on.
- **"Explore" WENT, AND "Gratitude Garden" STAYED.** "Explore" labelled a list
  of three, which is a heading doing no work, and nesting three links under a
  category is a filing system for a thing that fits on one row. The brand
  heading stays because **with the hero's wordmark deliberately off, this is
  the only place on the landing page that names the site to a reader at
  all**; the tab title does not count. That was raised and decided before the
  cut rather than noticed after it.
- **THE SOCIAL ICON ROW WENT, AND THE REASON IS TEN LINES BELOW IT.** It held
  Instagram and a Linktree icon, and `.footer-logo-link` at the foot of the
  same footer has ALWAYS wrapped `LOGO-01.png` in a link to that same
  Linktree. So one of the two icons duplicated a link in the same element,
  and a Linktree carries Instagram by definition. **The author's instruction
  was "the Linktree in my logo only", and the logo already was it.**
- **THE LETTER'S LINK IS "Why I made this" NOW**, the author's own wording.
  First person is what the letter is, and it reads as a person rather than as
  a page section. It is still a `<button>` dressed as a link, since it opens
  a card rather than going anywhere.
- **`.footer-col` IS KEPT ON THE WRAPPER ALTHOUGH THERE IS ONE COLUMN**, and
  that is not laziness: `.footer-col ul a` and `.footer-col ul
  button.footer-as-link` are where every link colour and hover in here lives.
  **`.footer-links` HAS TO BE SCOPED `.footer-col ul.footer-links`** for the
  same reason `.footer-social` was: `.footer-col ul` sets
  `flex-direction: column` and one class cannot out-specify a class plus an
  element, so a bare `.footer-links` would lose and the three links would
  stack. Three on one row is the whole point of taking them out from under a
  heading.
- **Verified**: no `details` left in the footer, no `[data-fold-phone]` on the
  page, the links in a row, the letter still opens from its button, and at
  390 the row wraps to two lines inside the gutter with no sideways scroll.

### "Meet Hortus" IS A CARD, AND HE HAD NO WAY BACK EITHER

**The tour runs once (`gg_tour_done`) and the introduction rides once on the
front of the day's fertilizer (`gg_met_hortus`), so everything that says who
he is could only ever be seen once, by one person, on one machine.** That is
the argument this file already makes about the LETTER, in its own words: a
thing that can only be seen once cannot be read twice, shown to anybody, or
demonstrated. It was just as true of him and nothing fixed it.

- **A CARD RATHER THAN A TOUR REPLAY, on the author's instruction.** The tour
  walks the page and needs the page under it; a card answers one question in
  one place and can be opened from anywhere. `GardenGuide.meet()`.
- **IT DOES NOT BREAK "IT SAYS ITS NAME ONCE, EVER".** That rule is about him
  introducing HIMSELF, unprompted, on arrival. This is somebody pressing a
  link that says Meet Hortus, which is a request rather than a greeting, and
  `gg_met_hortus` is neither read nor written here.
- **THE FIGURE IS PATABLE AND THAT IS WHY IT IS SHOWN AT 150.** `patHost` is
  the same pat the band and the companion give, exported rather than written
  a third time. This is the one place where patting him IS the demonstration.
- **THE COLUMN HUSHES WHILE THE CARD IS OPEN, which is the band's own lesson
  arriving a third time.** The band carries its own Hortus and with the
  floating one up there were TWO of the same character on screen at once;
  `quiet: true` fixed it there. The card had the identical fault, **caught by
  looking at the render rather than by any measurement**. It is `data-hushed`
  and NOT `putAway`: putting him away is the visitor's decision and survives
  the visit, so the previous value is remembered and handed back on close
  rather than guessed.
- **IT BUILDS ITS OWN STYLE TAG** rather than adding to `CSS`, because `CSS`
  is injected by `build()` and `build()` does not run when the companion is
  off (`gg_guide_off`) or on a page with no `#home`. The card has to work on a
  page where the column never appeared.
- **z-index 9500 IS THE LETTER'S**, measured against this page: the side nav
  is 9000, the tour's veil 9400 and its column 9450, so anything lower lets
  the rail stand on top of a card meant to be the only thing on screen.
- **FOUR WAYS OUT, the letter's own four**: the button, the corner cross, the
  surround and Escape.
- **A CACHED SCRIPT COST A ROUND, AGAIN.** `GardenGuide.meet` read
  `undefined` while the file on disk plainly exported it. What settled it in
  one line was reading the RUNNING object's keys and comparing them to the
  file fetched with `{cache:"reload"}`: `say,step,mode,patHost,rubToPat,
  putAway,fertilizer,name,reset` with no `meet`. **Check the running exports
  against the file before believing an export is missing.**
- **Verified**: the card builds and shows at 9500, the heading and figure
  draw, the pat redraws him and throws the heart, the companion goes hushed
  while it is open and un-hushed after, and at 390 the card is 358 by 413 at
  left 16, wholly inside the viewport with no sideways scroll.

### THE TOUR LOST ITS DEAD STEP, AND A PRONOUN WENT WITH IT

- **THE `about` STEP IS CUT AND ITS LINE WAS FOLDED IN, NOT DELETED.** It read
  "The whole idea: notice one small thing, and plant it", and the step after
  it says "Here are the two places to plant IT": deleting the step left the
  next one's pronoun pointing at nothing. The gardens step carries both now
  and the tour is **five steps for five sections**. Verified by clearing
  `gg_tour_done` and walking it: 1 of 5 at scrollY 0, then 878, 1634, 2784,
  3829, so every step moves the page to a distinct place. Before the fix step
  3 showed at step 2's position.
- **`SAYS.gardens` HAD THE SAME ORPHANED PRONOUN.** "Two places to do it" was
  leaning on About's own ambient line one section above. It is "Two places to
  plant what you noticed" now. **An ambient line is read on its own, never as
  the next in a sequence**, since somebody can arrive straight at any section.
- **`SAYS.about` IS RETIRED, NOT DELETED**, the way every `.cta` rule was
  while that section was cut. The observer only watches sections that exist,
  so it is unreachable rather than broken.

### THE FOOTER CARRIES THE REAL LOGO, AND IT IS A SWAP

`.footer-brand-logo` set the name in Fraunces at 1.4rem in the palette's
yellow, which is the name drawn in a face the logo does not use.
`gratitude-garden-logo.png` is the author's own lockup, a script wordmark and
a butterfly mark in the palette's mint with a pink centre, 1320 by 475, drawn
at 200 wide. **A swap rather than an addition**, and it keeps the name in the
one place the page still states it, since the hero's wordmark is off.

- **THE CONTRAST IS A REAL STEP DOWN AND IT IS ON THE RECORD.** Measured by
  reading the file's own pixels back against the footer's `#1d6466`: the mint
  at `rgb(168,216,200)` is 66.5 percent of the mark at **4.34:1**, a paler
  mint 31.5 percent at 4.52, and the pink centre 2 percent at 3.73. All three
  clear the **3:1** that non-text graphics and large text need, and the
  typeset yellow it replaced ran at roughly 9:1. The name survives for a
  screen reader in the `alt`.
- **`width` AND `height` ARE ON THE ELEMENT AS WELL AS IN THE RULE**, which
  reserves the box before the image arrives so the footer does not jump as it
  loads. `max-width: 100%` keeps it inside the phone's gutter; measured at
  390, 200 by 72 at left 24.
- **`LOGO-01.png` IS A DIFFERENT ASSET AND THE TWO MUST NOT BE CONFUSED.** It
  is the author's own personal mark, two pale sweeping curves, and it is what
  the footer's bottom right wraps in the Linktree link. It is also what both
  garden sketches 404 on, which is the known breakage recorded below.
- **THE MARK IS A BUTTERFLY AND SO IS HORTUS, and using it AS Hortus was
  refused.** He carries five faces, a pat that winks and sends a heart off his
  crown, a gaze that follows the pointer, a breath and a wing flap, all driven
  by `gm-wings` and `gm-eyes` in his SVG; this has no face and no parts to
  drive, so the swap would not restyle the character, it would delete it and
  leave a sticker. **The mark is the butterfly as a monogram and Hortus is the
  butterfly as somebody**, which is a better relationship than one drawing.

### "Make an account" HAS SINCE LEFT THE FOOTER ALTOGETHER

**The corner already had it.** `garden-account.js` loads with
`data-chip="top"` on this page, so the account icon in the top right row
opens the very same sign in card: the footer link was a second route to one
thing. The row is **Meet Hortus, The Personal Garden, The Shared Garden, Why
I made this**.

**THE COST, STATED ONCE AND NOT BURIED: nothing in WORDS on this page now says
an account exists or that it is optional.** The corner chip is an unlabelled
icon carrying it in an `aria-label`. About said it until three commits ago,
the footer's note until two, and this link until now; all three were cut on
instruction knowing it. **If a line about accounts is ever wanted back, the
two garden cards are where it costs least.**

### "Make an account" WAS A PLAIN LINK, AND ITS NOTE WENT FIRST

A bordered 44px pill beside three plain links read as one button with some
text round it. It is the fourth `button.footer-as-link` in the row now, which
is what the letter's link already was.

- **THE `<span>` INSIDE IT IS LOAD BEARING.** The handler writes "Accounts are
  not switched on yet" into `b.querySelector('span')` and sets `disabled` when
  no project is configured, so the span cannot be flattened away.
  `.footer-col ul button.footer-as-link[disabled]` carries the dim that
  `.footer-join[disabled]` used to, or a dead control reads as a live one.
- **ITS NOTE IS CUT AND THE COST IS REAL.** "One name across both gardens.
  They work without one" was **the last place on the page saying an account is
  optional**, and About was cut two commits earlier partly on the grounds that
  this note already said it. Cut on the author's instruction, knowing that.
  **Any new line in this footer should say that before it says anything
  else**, and the garden cards are the other place it could go.

### THE CLOSING SECTION TAKES THE HERO'S PAIR, NOT THE PAIR THAT WAS CUT

On the author's instruction it now ends with the same button and link the
hero opens with. **That is not the pairing this section was cut for**: that
was two OUTLINE buttons of equal weight, a choice between two things the page
had already explained. One loud button and one quiet link is a hierarchy, and
ending on the pair the page opened with is what makes it a last word rather
than a new question.

- **IT IS `.cta-link`, NOT `.hero-link`, AND REUSING THAT CLASS WOULD BE A
  BUG.** `.hero-link` takes `--dl-sky-ink` under `html[data-ink]`, which is
  the ink MEASURED AGAINST THE SKY. This one stands on the closing card's
  white, so it would be handed a colour chosen for a different ground and
  would go cream on a pale card after dark.
- **`display: block`, NOT `inline-block`.** The button beside it is inline, so
  as an inline-block it sat on the SAME ROW and the two read as controls side
  by side, which is the equal pairing the hero was rebuilt to remove. A block
  puts it on its own line and `.cta`'s own `text-align: center` centres it.
- **THE GUIDE'S SWEEP WAS RE-RUN, because the footer's links moved.** The
  standing rule is to re-run `document.elementFromPoint` over Hortus's box if
  anything under him moves, and those links went from a right hand column to
  a left hand row. Swept every 8px over the whole 260 by 212 box at the
  `start` spot at 1440 by 900: nothing clickable underneath.

## ABOUT IS CUT AND THE CLOSING SECTION IS BACK: `home, wisdom, gardens, flowers, start`

Still five sections and the footer, and the trade is a section that REPEATED
for a section that ACTS.

- **ABOUT HAD SHRUNK TO A HEADING AND ONE SENTENCE, AND BOTH WERE SAID
  BETTER ELSEWHERE.** The heading was "One practice, two places", which is
  the job of `#gardens` directly below it, and that is why this section's
  lede had already been cut TWICE for being the title again. The sentence was
  "One account joins them up: a username, and your garden on any device. Skip
  it and both still work here", which the FOOTER already carries as
  `.footer-join-note`, shorter and standing beside the button that acts on
  it: **"One name across both gardens. They work without one."** So nothing
  was lost, which was checked before the cut rather than hoped afterwards.
- **A SECTION WHOSE HEADING BELONGS TO THE NEXT SECTION AND WHOSE ONE
  SENTENCE BELONGS TO THE FOOTER IS NOT A SECTION.** Every `.about*` rule,
  its grid areas and `.about-more` are still in the stylesheet, unused.
- **THE CLOSING SECTION IS BACK, AND THE CUT WAS RIGHT ABOUT ITS CONTENT AND
  WRONG ABOUT THE POSITION.** It held an eyebrow, a heading, a line and TWO
  outline buttons to both gardens, which `#gardens` offers one section
  earlier with a picture, a paragraph, small print and a button each. **What
  earns the place is being LAST, not being a choice**: somebody who has read
  to the bottom is as far from anything to press as this page can put them,
  and below 1100 there is no rail to get home with. It is ONE line and ONE
  button, the hero's own shape.
  - **THE SHARED GARDEN IS DELIBERATELY NOT THERE.** It has a full card a
    section above and a link in the hero, and putting it here rebuilds the
    pair that was cut.
  - **THE LINE IS A `section-title`, NOT A `section-desc`, AND THAT IS NOT A
    SIZE CHOICE.** The wiggle is a SELECTOR, `[data-wiggle], .section-title
    em`, so a section with no title is the one section whose heading never
    springs, which is the exact fault the Fertilizer band had to be given a
    heading to fix. One line that IS the title satisfies both.
  - **v1's EYEBROW "Ready to begin?" DOES NOT COME BACK.** The design pass
    deleted six tracked all-caps eyebrows from this page and two of them have
    already crept back once since.
  - Its rail item is **v1's own**, icon and label unchanged.
- **IT WAS SIX EDITS AND I DID FIVE.** The sixth is `garden-guide.js`, whose
  `TOUR` and `SAYS` both key on section ids, and missing it left the tour with
  a dead `about` step for two commits. See the fix below and the amended rule
  under the section order.
- **THE FIVE EDITS, TWICE OVER, AND BOTH TIMES THE CURVES WERE THE ONES THAT
  BITE.** Markup, the `.side-nav-item`, `sectionIds`, the `SECTIONS` sparkle
  list, and the curve colours, since every curve is painted in the colour of
  the section ABOVE it. Cutting About puts the band directly above the
  gardens, so **`.gardens::before` goes cream to `--band`**; restoring the
  closing section puts it between the flower guide and the footer, so
  **`footer::before` goes cream back to `--paper-cool`**. Verified by reading
  all five back: every curve now equals the ground of the section above it.

### THE RULES LINE BELONGED TO THE HEADLINE, NOT TO THE SHARED GARDEN

It sat at the foot of the control column directly under "or plant in the
shared garden", so "one a day, about two minutes, no streaks" read as
qualifying THAT LINK when it is true of both gardens and of the whole
practice. It is under the headline now, which is where krillion keeps its own
rules line: beneath the tagline and a long way above the button. It also
gives the headline a companion, so the identity block is two things rather
than one line floating in a lot of sky.

### THE HERO'S COPY SAT HALF THE MEADOW'S TRANSPARENT BAND TOO HIGH

`.hero-text-block` and `.meadow-scene` both carry `margin-top: auto`, so the
free space splits evenly, and measured at 1440 by 900 it did: 140 above the
copy and 140 below it **to the canvas's BOX**. But the meadow canvas is
transparent sky for its first **59px**, so the first PAINTED pixel is at 649
rather than 590, the air below was really 199 against 140, and the block's
centre landed at 295 against an optical centre of 324.

- **THIS FILE ALREADY RECORDED THE TRAP AND THE FIGURE WENT STALE.** The
  hero's centring note says "measure the balance against the meadow's first
  PAINTED pixel, not its canvas top", with the band at 28px. It is 59px now,
  so the error had doubled and nobody had re-measured. **Re-measure whenever
  the meadow's slice, scale or hill heights change.**
- **`padding-top` ON `.hero` IS THE WHOLE FIX**, and on desktop the
  arithmetic is exact: it shifts the content down by the band AND takes the
  band out of the free space the two autos divide, so each gets
  `(F - band) / 2` and the copy ends up `band / 2` lower, which is the error.
  **6.5vh**, which is 58.5px at a 900 window. Measured after: 174 above, 175
  below.
- **THE PHONE NEEDS ITS OWN FIGURE AND IT IS NOT ITS OWN BAND.** At 6.5vh it
  over-corrected, 166 above against 131 below; **2.4vh** balances it at 149
  and 147. The band there measures 56px, so the correction is NOT equal to
  the band, because the 768 block rewrites the hero's box underneath it.
  **That is why both figures are measured rather than derived.**
- **A `vh` ARITHMETIC SLIP COST A ROUND.** It was written 3.8vh "which is
  59px at 900"; 3.8vh of 900 is 34. **Check a `vh` against the window it is
  meant to equal.**

## THE PAGE IS FIVE SECTIONS NOW, AND THE TYPE AND THE SPACING WERE REDRAWN

Seven things in one pass, all of them measured at 390 and 1440 before and
after. **`home, wisdom, about, gardens, flowers`**, and the footer. **About
has since been cut and the closing section put back**, so the live order is
`home, wisdom, gardens, flowers, start`; see the section below. Everything
else in this block still holds.

- **THE CLOSING SECTION IS CUT, AND IT HAS SINCE COME BACK as one line and
  one button; the account below is of the cut and still explains the five
  edits.** `#start` held one heading, one line and two
  outline buttons to the Personal Garden and the Shared Garden, which is
  exactly what `#gardens` already offers as two full cards with a picture, a
  paragraph, a small print line and a button EACH. The page's last word was
  its own middle with the pictures taken off. 553px at 1440.
  - **THE FIVE EDITS, AND THE FIFTH IS THE ONE THAT BITES.** The markup, the
    `.side-nav-item`, `sectionIds`, the `SECTIONS` sparkle list, and
    **`footer::before`, which had to go from pale blue to CREAM**: every curve
    is painted in the colour of the section ABOVE it, and the footer now
    follows the flower guide rather than the closing section. Verified by
    reading both back: the curve and `#flowers`' own ground are the same
    string at noon and the same string at night.
  - Every `.cta` rule is still in the stylesheet, unused.
- **ABOUT'S FOUR CARD ROW IS CUT, and two of the four failed a test nobody
  had applied.** The rule for that grid was that a card must be true of BOTH
  gardens, and all four were; what none of them was checked against is
  whether the page ALREADY said it. "The same eight" is the flower guide one
  section down, and "One a day" is in the shared card's own small print. That
  left two claims in four boxes. About is a heading and one paragraph now,
  and that paragraph is still the one place on the page that says what an
  account buys and that you can skip it.
  - **AN EMPTY GRID AREA IS NOT FREE, and it cost 37px.** `.about` is a grid,
    so taking the row out of the markup left `"title" "body" "cards"` with
    nothing in `cards`: an implicit track of 0px, and **the `row-gap` in front
    of it is paid whether the track holds anything or not.** About measured 93
    of bottom clearance against 56 everywhere else. Dropping `cards` from the
    areas was not enough either, since an implicit third track still appeared;
    `grid-template-rows: auto auto` is what pins it, in all three places the
    areas are declared.
  - **`.about::after` IS DELETED, NOT EMPTIED, FOR THE SAME REASON.** It
    carried the phone's "Swipe to see more" hint for a scroller that no longer
    exists, and a pseudo element on a grid is a GRID ITEM: blanking its
    `content` still left a track and a gap.
- **EVERY CURVED SECTION CLEARS ITS CURVE BY ONE NUMBER, and it had drifted.**
  `.about`, `.gardens` and `.catalogue` carried `padding-top: 116px` under a
  comment claiming 100px of clearance, on the reasoning that each had 24px of
  its own margin below the padding. That margin went when About became one
  centred column, so the real figure measured **76 against `.wisdom`'s and the
  footer's 100**. It is **140 on desktop and 96 on a phone**, which is 100 and
  56 clear of the 40px the curve dips in, and the bottoms match the tops.
  Measured after: 100/100 on all five at 1440, 56/56 at 390.
- **THE PHONE'S 32px OF HEADROOM WAS THE "too close".** The previous pass took
  every section to `padding-top: 72px`, which is 32 clear, and a 35px section
  title starting 32px under a roll reads as crowded. 96 is this file's own
  recorded phone figure.
- **THE HERO PAIR WAS 64.8 OVER 17.85, A RATIO OF 3.63**, and both ends were
  wrong: the headline was the loudest thing on a page about slowing down, and
  the one line under it was set SMALLER than the body copy in every section
  below. It is **56.2 over 20.4, a ratio of 2.75**, which is the interval
  `.gg-title` and `.gg-sub` already run at in both gardens.
  - **THE SECTION TITLES HAD TO COME DOWN WITH IT.** At 3.8vw they were 54.7
    against the hero's new 56.2, three percent apart, so the hero stopped
    being the biggest thing on the page. 3.3vw is 47.5, a step of 1.18.
  - **THE PHONE HEADLINE IS SET BY THE 480 BLOCK, NOT THE 768 ONE.** Both are
    a bare `.hero-title`, the 480 rule is further down the file, and a later
    rule wins at equal specificity: an edit made in the 768 block changed
    nothing at 390 and the measurement still read 39px. The two carry the same
    clamp now. **Eighth time this project has been caught by a rule written
    above the one it was meant to beat.**
- **THE GUIDE'S TILE LOSES ITS CARD FROM 1100 DOWN.** A white box with a
  1.5px sky border and an 18px corner is the shape a tile needs while it
  carries a name, a mood line and a chip; the mood and the chip are already
  hidden at that width, so the box was drawn round a flower and a word. The
  RING above 1100 sets its eight blooms straight on the open cream with no
  panel at all, and these are the same eight flowers. The tap target is the
  padding and is unchanged.
- **THE GUIDE'S HEADING WAS THE ONE TITLE NOT CENTRED, and only below 881.**
  `text-align: center` sat inside the `min-width: 881px` block that turns the
  ring on, so under it the heading fell back to the section's own `start`.
  Measured at 390: `text-align` computed `start` here against `center` on the
  other four. It is in the base rule now.
- **Measured after**: 390 document 4249 to 3609, every section 0.41 to 1.20
  screens, no sideways scroll. 1440 document 5493 to 4642.

## BOTH ENTRY SCREENS ASK A QUESTION NOW, AND ONE OF THEM NAMED ITSELF

The author spotted it: entering a garden, nothing tells you where you are.
Measured, the fault was sharper than that and it was an inconsistency rather
than an absence.

| | said | where |
|---|---|---|
| personal fork | "Which way today?" | ABOVE the card |
| shared where | "The Shared Garden" | INSIDE the card |

**One asked the question and never said where you were; the other said where
you were and never asked the question.** The shared one is now "Who should
see it?".

- **"WHO SHOULD SEE IT?" IS THE AXIS, and "where should it go" is not.** Both
  choices ARE the shared garden, so "where" names nothing; the only thing
  that differs between "anyone who opens it today" and "only the people you
  give the code to" is who reads it afterwards.
- **THE SUB LOST ITS SECOND SENTENCE.** It read "One flower either way. Only
  who can read it changes", and that second half is now the heading directly
  above it, which is the lede-repeats-the-title fault already cut twice from
  About. What is left says the thing the title does not: choosing a circle
  does not buy a second flower.
- **THE TITLE STAYS INSIDE THE CARD, AND THAT IS A DECISION.** Every title in
  the SHARED garden is inside its card (where, circles, username, select,
  confirm and the meadow); every title in the PERSONAL garden is above it.
  Moving this one out would fix a difference between the gardens by
  inventing a worse one inside this one, and moving all six is a different
  job. **The two gardens still disagree about placement and that is now the
  only axis they disagree on.**
- **NAMING THE GARDEN ON ENTRY WAS WEIGHED AND REFUSED**, with two options
  written out: the name as the big title with the question demoted into the
  card, and a quiet name line above the question. Both were turned down by
  the author. The first partly reverses "the step's question is the page
  title"; the second is structurally the eyebrow pattern this project
  deleted six of. **What answers "where am I" is the button they pressed to
  get here**, which on the landing page says "Plant in your own garden" or
  "or plant in the shared garden".
- **THIS SCREEN IS v2 ONLY**, since the root has no `where-wrap` at all:
  circles are a listed difference, so the screen that offers them is too.

## THE TWO FIRST SCREENS ARE ONE OBJECT NOW, AND HORTUS TOOK A LINE

Both gardens open on the same KIND of question, two choices with nothing
between them, and they were built months apart and differed on five numbers
at once. On the author's instruction they are the same object.

- **THE FORK'S SUB IS CUT AND HORTUS SAYS IT.** It read "Both end in the same
  place. Only the order changes.", which describes no control on that card
  and tells nobody anything they need in order to press either button: it is
  pure REASSURANCE, and that is the one thing this file already says a card
  cannot give itself without sounding anxious. It is the author's sentence
  moved **verbatim** into `GARDEN_SAYS.personal.fork`, not a rewrite, and it
  replaces "Two ways in. Either is fine.", which was the same idea said
  weaker. It passes his own tone test: a fact about the two paths, asking the
  visitor to do nothing.
  - **THE COST, ON THE RECORD:** somebody who has dismissed him
    (`gg_guide_off`) never reads it. The two labels and their own sub lines
    still describe both paths, so what is lost is the reassurance rather than
    the information, and the card is a title and two labelled choices now at
    **174px against 233**.
  - **THE SHARED CARD KEEPS ITS SUB, AND THAT IS NOT AN INCONSISTENCY.** "One
    flower either way. Only who can read it changes" is the CONSEQUENCE of
    the choice, which is the one fact this project refuses to let a card
    leave out. One is reassurance and one is a privacy fact; they have
    different owners.
- **THE SHARED GARDEN'S TWO CHOICES WERE STACKED FULL WIDTH**, with the icon
  inline beside the label at 19px. That is the shape the personal fork was
  rebuilt AWAY from, for a reason that was just as true here: stacked full
  width, the one screen that offers a CHOICE reads as a list of two things to
  do in order. They are the fork's grid now, two columns at a 10px gap with a
  30px icon on its own line.
- **FIVE NUMBERS DIFFERED AND NONE OF THEM WAS A DECISION**: icon 19 inline
  against 30 on top, padding `11px 12px` against `16px 12px 15px`,
  line-height 1.25 against 1.3, sub margin 3px against 5px, sub opacity 0.88
  against 0.85. They were written at different times, which is the whole of
  what "uniform them" was asking about.
- **THE SUB IS PUSHED TO THE BOTTOM, `margin-top:auto` IN A FLEX COLUMN, and
  that is the one thing neither card had.** "Today's open garden" wraps to
  two lines where "A circle" takes one, so with the sub simply following the
  label the two sub lines started at different heights and the pair read as
  uneven. The grid already stretches both buttons to one height, so pushing
  the sub down aligns the icons at the top AND the subs at the bottom with
  only the label block differing.
  - **THE LANDING PAGE SOLVES THE SAME FAULT BY RESERVING TWO LINES** on
    `.garden-card-title`, and that was weighed and refused here: a reservation
    needs a measured number and leaves dead space at every width where both
    labels do fit on one line, which at 1440 is both of them.
  - **IT IS APPLIED TO THE PERSONAL FORK TOO, where it changes nothing
    today**, because both labels there are one line. That is the point: the
    two are one object rather than two that happen to match, and a longer
    label can never break the pair later.
- **Measured at 390 and 1440, both gardens**: every button reports
  `icon-top 16` and `sub-top 74`, the pair is level, and neither page
  scrolls sideways. The shared card went 319 to 337 tall on a phone.

## A TABLET'S HEADLINE WAS SMALLER THAN A PHONE'S, AND IT IS TWO FLOORS

The type scale is built out of `vw` clamps, and **a clamp's FLOOR governs a
band of widths that nobody ever measures**, because the attention goes to the
phone and to 1440. Measured across the whole range, the band between them was
the only one with no hierarchy left in it.

| | 375 | 767 | 820 before | 820 after | 1440 |
|---|---|---|---|---|---|
| `.hero-title` | 36.8 | 51.0 | **35.7** | **49.3** | 56.2 |
| `.section-title` | 34.9 | 49.3 | **34.0** | **40.8** | 47.5 |
| `.garden-card-title` | 27.2 | 27.2 | 35.7 | 35.7 | 35.7 |

- **THE HEADLINE DROPPED 28 PERCENT AS THE SCREEN GOT WIDER.** `.hero-title`
  was `clamp(2.1rem, 3.9vw, 3.5rem)` and 3.9vw does not reach 2.1rem until
  **915px**, so everything from 768 to 915 sat on a 35.7px floor while the
  phone rule's own cap holds 49.3. **A phone's headline was larger than a
  tablet's**, which is the kind of thing only a sweep finds: at any one width
  the page looks fine.
- **THE FIX IS THAT THE FLOOR IS NOW THE PHONE RULE'S CAP, 2.9rem, the SAME
  NUMBER.** That is what makes the two meet at 768 by construction rather
  than by tuning, and it is why it is one value rather than a new media
  query. **Keep them equal or the cliff comes back.** 3.9vw passes 2.9rem at
  1264, so the band is flat at 49.3 to there and then rises exactly as
  before: **nothing at or above 1264 moves and nothing under 768 moves**,
  verified at 1440 reading the same 56.2 / 47.5 / 35.7 this file already
  records.
- **THE SECTION TITLES HAD THE IDENTICAL FAULT AND THE SAME CURE**, floor
  2rem to 2.4rem, which is what keeps the 1.18 step under the hero rather
  than letting it collapse. **This is the flattening this file already
  records fixing ONCE at desktop** ("three percent apart, so the hero stopped
  being the biggest thing on the page"): it was fixed there by moving the
  `vw`, which does nothing for a band governed by a floor, so the same fault
  was still sitting in the tablet range afterwards. **Fixing a scale at one
  width does not fix it at another when the two are governed by different
  terms of the same clamp.**
- **`.garden-card-title` IS A FLAT 2.1rem AND IS DELIBERATELY LEFT THERE.** A
  garden card is 354px wide at 820 and about 380 at 1440, so it is nearly the
  same object at both and its heading should not scale with the window. What
  was wrong was never the card: at 820 the HERO had shrunk to meet it, and
  the two measured identically at 35.7 with a 34.0 section title between
  them, which is three levels inside five percent. With the hero at 49.3 the
  steps read 1.21 and 1.14.
- **Measured after at 375, 767, 769, 820, 1024, 1280 and 1440**: the hero is
  the largest text at every one, the scale never inverts, `scrollWidth`
  equals `clientWidth` throughout, and the headline holds two lines at 820
  (66..755 of 820) and three at 375.
- **A PANE TRAP THAT PRODUCED TWO FALSE ROWS.** `resize_window` followed
  immediately by a read reports the PREVIOUS width in `innerWidth` while the
  computed styles are already the new ones, so a sweep written as resize,
  read, resize, read silently pairs each width with the wrong numbers. Wait
  between the two, and sanity check a reading against the rule it should
  satisfy before believing it.

## `GardenLoader` IS UNDEFINED ON EVERY PAGE AFTER THE FIRST, AND IT STAYS

Recorded rather than fixed, deliberately.

- **The early return for `gg_loaded` sits at the TOP of the IIFE and
  `window.GardenLoader = {...}` at the BOTTOM**, so a return visit inside one
  session skips the loader AND never makes the export. The module's own
  contract, which this file states as "ask the module, never the DOM", is
  therefore only available on the first page of a session.
- **EVERY CALLER ALREADY GUARDS** (`window.GardenLoader && ...showing()`, and
  the shared garden's `done()` is inside that same guard), and a missing
  module reads as "nothing is up", **which is the correct answer when the
  loader skipped**. So it works, by luck rather than by contract.
- **IT IS NOT FIXED BECAUSE `garden-loader.js` IS IN BOTH COPIES AND THE ROOT
  IS FROZEN.** Fixing only v2 would make the before and the after differ in a
  tenth way, and the experiment's table is its own definition. **If the root
  is ever unfrozen, move the export above the early return in both.**

## THE PHONE PASS, AND THE CARD HAD NO GUTTER FOR ITS WHOLE LIFE

Four faults, measured at 390 by 844 in both gardens, and the first of them is
the one everything else sat inside.

- **`.gg-card` HAS NEVER CARRIED `box-sizing`, IN EITHER GARDEN, AND THE PHONE
  BLOCK'S `width: min(94vw, 460px)` IS PLAINLY MEANT AS THE PAINTED WIDTH.**
  94vw buys 3 percent of gutter a side; left at the default `content-box` the
  card's 36px of padding and 2px of border are added ON TOP, so at a 390 screen
  it painted **390 and ran edge to edge with nothing either side**. The gutter
  the rule was written to buy went entirely to its own padding. Measured after:
  **367 wide at left 12**, in both gardens, at every step.
  - **IT IS SCOPED TO THE PHONE BLOCK, beside the width it fixes**, not added
    to the base rule. That rule has no width at all, so on a laptop
    `box-sizing` would change nothing it was asked to change and would quietly
    narrow the content of any card `buildUI()` sizes inline.
  - **CLAUDE.md ALREADY RECORDED THIS EXACT TRAP ONE CARD OVER.** The note
    under the sign in gate says `personal-garden-style.css` had no
    `box-sizing` anywhere and that `.gg-auth-card` needed a scoped one because
    its fields hung 26px over both edges. **The same missing rule was under
    every other card on the page and nobody had measured one.**
- **`window.__tuneWhy` THREW ON EVERY VISIT TO THE WHY CARD, INSIDE
  `showStep`, AND IT WAS MY OWN.** It wrote to `whyHead`, the card's heading,
  which went when the step's question became the page title. **An uncaught
  throw inside `showStep` takes the rest of that function with it**, which is
  the same shape of fault as the tour's dead `about` step: nothing crashes
  visibly, the step shows, and whatever `showStep` had left to do silently
  does not happen.
  - **IT IS DELETED RATHER THAN REPOINTED AT THE TITLE.** Its own comment
    says only one wording is left: what it still did was set the sub and the
    placeholder to the values they already carried and call a label function
    the field already drives. **A tuner with one wording to choose from is a
    function that can only ever go stale**, and this one had.
  - **FOUND BY READING THE CONSOLE, not by looking at the card**, which
    rendered perfectly. The browser pane's console buffer SURVIVES
    NAVIGATION, so a fixed error goes on being reported: it was confirmed
    gone by reading `typeof window.__tuneWhy` off the running page and
    walking the card again, never by the buffer going quiet.
  - **Swept for the rest**: every identifier in both sketches ending Head,
    Title or Heading was checked against its own declaration, and this was
    the only undeclared one.
- **THE PICKER'S PHONE RULE HAD NEVER APPLIED, and a second rule below it
  had.** One `.gg-tile` rule in the 768 block set a smaller padding with no
  `!important` and lost to the inline padding `buildUI()` writes; a second,
  later in the same block, set `min-height: 150px` WITH `!important` and won.
  So the tile was **76 by 180** and the picker card 569 tall. It is
  `#pick-wrap .gg-tile` at `padding: 10px 6px` and `min-height: 0`, both
  forced: **74 by 103, and the card 414**. Eighth control in this project
  caught by the inline-versus-stylesheet rule, and the first caught by two
  rules in the same block disagreeing.
- **THE GARDENS' SECONDARY BUTTONS AND THE FORK FAILED AA, and they were the
  last ones left.** `gbtn`'s primary was `#26a69a` with white at **3.00** and
  its secondary `#e0e0e0` with `#666` at 4.07; the shared garden's own card
  buttons were the same `#26a69a`. All of them take `#1d6466` with `#fff9e3`
  at **6.49** now, which is the landing page's `.btn-primary` and the figure
  every other forward button in the project already carries, and the
  secondary's label went to `#555` for 5.45. **Five teals were doing the work
  of one before this pass and there is one.**
- **Walked both gardens end to end at 390 rather than sampled**: the fork,
  the picker, why, what shaped your day, moments, the gratitude card and the
  preview all land at 12..378 with nothing overflowing the card and no
  sideways scroll, and the shared garden's first screen reads the same.
- **TABLETS WERE MEASURED AND NEED NOTHING.** At 820 by 1180 the 768 block
  does not match, so a tablet takes the desktop layout: card 520 of 820,
  tiles 108 by 97, title 34, corner icons clear, no sideways scroll. **That
  is the right answer rather than a gap** - a tablet has the width a laptop
  has and the phone rules exist to recover width a phone does not have.

## A REFERENCE FOR INTERACTIONS, RECORDED AND NOT YET ACTED ON

**`https://www.urjasrivastava.com/`**, given by the author for its
interactivity, and specifically for its small invitational labels, the
"pick me up" kind of text attached to an object rather than to a heading.

- **THE IDIOM ALREADY EXISTS HERE and that is the place to start from
  rather than inventing a second one**: the hero's flowers name what they
  stand for on hover, the corner icons carry `data-tip` labels, Hortus
  speaks a line per section, the gardeners on the landing page answer a
  hover with a bubble, and the Fertilizer band is uncovered by patting him.
  What that reference seems to offer is the same device applied to objects
  that currently say nothing.
- **NOT BUILT, AND THE TIMING IS THE REASON.** Every new interaction in v2
  is another difference the experiment's table does not list, days before
  the sessions. **Anything added now is untested and unlisted at once.**
  The honest order is: run the test, then build off what the participants
  actually say, with this reference in hand.
- Nobody has read the site itself yet; this is the author's description of
  it recorded so it is not lost, not an analysis of it.

## "or plant in the shared garden" HAD A HOVER THAT DID NOTHING

- **IT HAD ONE HOVER AND IT WAS A COLOUR, AND THE NIGHT RULE CANCELLED IT.**
  `.hero-link:hover` sets `--darkteal`, and the `html[data-ink]` rule below
  it sets the HOVERED colour to the same `--dl-sky-ink` as the resting one.
  `data-ink` is always present once `garden-daylight.js` has run, so the two
  were identical: measured, `rgb(15,59,64)` resting and `rgb(15,59,64)`
  hovered. **The one control beside the hero's main button answered a
  pointer with nothing.**
- **THAT RULE IS NOT THE BUG AND MUST NOT BE DELETED.** The hero's ink is
  MEASURED against the sky on every recompute, so a hand-picked hover colour
  is a colour chosen for a different ground and would drift out of contrast
  at some hours. The same reasoning is already recorded for `.cta-link`.
- **SO THE HOVER IS NOT A COLOUR.** It lifts 2px, which is the lift
  `.btn-primary` and `.hero-btn` already use, so the pair answers a pointer
  with ONE gesture; and the underline goes 1px to 2px and drops a pixel,
  which is a link's own way of saying it is live. Neither touches the ink.
  The colour hover stays as the fallback for a page that never gets
  `data-ink` because the daylight module failed to load.
- **`transform` WORKS HERE ONLY BECAUSE THE LINK IS ALREADY `display:
  block`.** It is ignored on a non-replaced inline element, which an `<a>`
  is by default, so this was checked before being written rather than after.
- **THE MEASUREMENT WAS DEFEATED ONCE BY THE TRANSITION, which this file
  already warns about.** The pane throttles `requestAnimationFrame`, which
  is what drives CSS transitions, so the first read came back
  `matrix(1,0,0,1,0,0)` and `1px`: the START values, looking exactly like a
  rule that had not applied. **Kill the transition before measuring one.**
  With it off: `matrix(1,0,0,1,0,-2)`, thickness 1px to 2px, offset 4 to 5,
  ink unchanged.
- **v2 ONLY**, since the root's hero has no such link at all.

## THE LOADER CLIPPED THE LAVENDER, AND IT WAS THE ONLY ONE

`garden-loader.js` drew every species at a flat `R = S * 0.26` with its
origin at a flat `headY = S * 0.40`, which assumes a bloom paints about as
far above its origin as below it. **Seven of the eight do.**

- **THE LAVENDER GROWS ENTIRELY UPWARD OUT OF ITS ORIGIN**, and measured on
  the catalogue's own drawing it reaches **2.13 R above and nothing below**.
  At R 34.3 that wants 73px of room above a head sitting 52.8px down a 132px
  canvas, so the top 20px of the spike was cut off. Measured across all
  eight: it was the only one touching an edge.
- **IT MEASURES RATHER THAN CARRYING A TABLE.** `BLOOM_METRICS` already
  records every painted box, but it is not exported and this file runs on
  pages that do not have it. Rendering the chosen bloom once, offscreen,
  costs one small `getImageData` during a screen that is already waiting,
  and it cannot go stale the way a second copy of those figures would.
- **IT LOWERS THE HEAD BEFORE IT SHRINKS THE FLOWER, and that is the whole
  point.** Capping R would have left the lavender two thirds the size of
  every other bloom. The head drops instead, to at most `0.60 S`, which
  gives the spike its room and leaves a shorter stem: **which is what a
  lavender actually looks like.** R only comes down if even the lowest head
  is not enough, which none of the eight needs.
- **Measured after, all eight**: seven keep R 34.3 at head 52.8, completely
  unchanged, and the lavender keeps **full size** at head 77.9 with its
  spike running y 5 to 77. Nothing touches an edge.
- **v2 ONLY, AND THAT IS NOT AN OVERSIGHT.** The root's loader has no
  `_ringSpecies` branch at all; it draws the generic six petal bloom, which
  is symmetric and was never at risk.

## HORTUS HAD TWO VOICES, AND THE SHORT ONE WAS THE GOOD ONE

Counted rather than judged. The lines he says INSIDE a garden average **6
words**; the tour averaged **17**, with the gardens step at **26**. Same
character, two registers.

| | before | after |
|---|---|---|
| tour | 17.0 words | **9.2** |
| landing, ambient | 11.8 | **8.2** |
| the gardens | 6.0 | 6.0, untouched |

- **TWO INSTRUCTIONS CAME OUT WITH THE WORDS**, which is the tone rule
  paying off rather than luck. "Pat me on this band to read today's" and
  "Go and plant it" both told the visitor to do something, and this file
  already records that his lines are NOT instructions because every card
  says what to do in its own heading. **Nothing is lost**: the band's own
  closed state reads "Pat Hortus to see it", so the one place that needs
  the instruction still carries it.
- **THE 26 WORD STEP WAS A MERGE SCAR.** `gardens` had absorbed the cut
  `about` step's line, so it carried the whole idea AND the two places in
  one breath. It still carries both, in 12 words.
- **TWO THINGS WERE PROTECTED.** The fork's line is the author's own
  sentence moved verbatim off the card, and the fertilizer list is hers to
  fill. Neither was touched.
- Verified in the running tour: all five read in a bubble that is now one
  size at every step rather than growing for the long ones.

## LIKES AND COMMENTS ARE OFF, AND THE FLOWER COPY WAS WRITTEN FOR v1

### `SOCIAL_OFF` AT THE TOP OF `shared-garden-social.js`, IN BOTH COPIES

Off on the author's instruction, and **retired rather than deleted**, which
is how this project puts things away: `garden3d`, the bouquet, the guest
book and the friends list are all still on disk and unreachable.

- **IT RIDES THE `live` FLAG THE MODULE ALREADY HAD**, which is why it is one
  line instead of surgery on six call sites. `live` is what the module
  already checks when no Supabase project is configured, and every one of
  those checks does exactly what is wanted: the heart-and-comment row is
  hidden in `showPeek`, the counts are never fetched (`loadPeek` returns),
  a press on the heart does nothing (`peekLike` returns), and `.pk-by`
  loses its bottom margin so the card closes up neatly. **That state was
  already reachable and already correct; it only had to be made
  deliberate.** Verified: the card reads "Lavender | Warm laundry | Planted
  by Brandon" with the row hidden.
- **IT ALSO STOPS THE QUERIES**, so a project whose SQL has not been run
  cannot print a setup warning at a participant.
- **BOTH COPIES.** Likes and comments were in both and are on no row of the
  table, so turning them off in one would invent a tenth difference.
- **TWO LINES OF COPY WENT WITH THEM**, also in both: the tips card's "Sign
  in to like or reply" is now "Some blooms here are examples", which is the
  other thing a visitor cannot see and the thing a participant most needs
  told; and the landing page's shared card ended "signing in lets you like
  one or write back", now "the whole meadow starts again tomorrow".

### THE FLOWER COPY SAID THE GARDEN CHOOSES, WHICH IS v1'S BEHAVIOUR

v1's personal garden ALWAYS infers the flower from the answers. v2 forks:
**Flower first** you pick the bloom, **Words first** your answers pick it.
Three pieces of copy described only the second, so each was wrong on a path
somebody will actually take. All three are now v2-only wordings, and v1
keeps its originals **because they are true of v1**.

| | was | is, in v2 |
|---|---|---|
| the ring's side note | "Your own garden chooses for you. Elsewhere you pick." | "Pick your own, or let your day choose." |
| Hortus on the guide | "Yours is chosen for you." | "Yours is your choice, or your day's." |
| the personal card | "Answer a few daily prompts, and your words choose a symbolic flower." | "Choose a bloom, or answer a few prompts and let your words choose one." |

- **HORTUS'S LINE STAYS A STATEMENT**, not "pick one or let the day choose",
  which is the instruction his whole table is written to avoid.
- Measured after: both garden cards still hold their reserved **four lines**,
  and the ring note is **170px**, exactly its column, with no sideways
  scroll at 1280 or 1440.

### A GAP IN THE EXPERIMENT TABLE, FOUND ON THE WAY AND NOT FIXED HERE

The table's last row says **everything else is identical**, and the personal
garden's FLOW is not: v1 runs `prompt1 -> prompt2 -> prompt3 -> prompt4 ->
preview`, five cards with two writing boxes, and v2 runs `fork -> pick ->
why -> prompt2 -> prompt3 -> prompt4 -> preview`, seven cards with three.
The fork, the picker with its colour slider, the emotion shades and the
rotating last question all came out of the expert interview and none is on
the table. **That is the author's call to word, not mine**, which is why no
row was invented; it is recorded so it is not discovered during a viva.

## THE VOLUME PANEL WORE A DIFFERENT SKIN FROM EVERY OTHER ICON

Four round icons drop a dark teal LABEL on hover and the fifth dropped a
cream PILL: two design languages falling out of buttons eight pixels apart.

| | the label | the volume panel, before |
|---|---|---|
| background | `rgba(29,100,102,.95)` | `rgba(255,249,227,.92)` |
| border | none | 1.5px sky |
| radius | 8px | 999px |
| shadow | `0 3px 12px /.22` | `0 2px 10px /.14` |

- **IT IS THE LABEL'S VALUES NOW, in BOTH copies**, so the row drops one
  thing whichever button you are over. Verified by reading the pill's
  computed style against the label's `::after`: identical on all four.
- **THE SLIDER HAD TO TURN OVER WITH IT.** Its track and thumb were drawn
  for a cream ground, and a `#1d6466` thumb on dark teal is the thumb
  vanishing. Cream thumb, `rgba(255,249,227,0.34)` track, cream focus ring.
- **TWO THINGS ARE DELIBERATELY STILL DIFFERENT.** The label waits .22s and
  appears; this opens INSTANTLY and waits to close, because it is a panel
  somebody moves their pointer INTO and a pointer clipping a corner on the
  way down must not dismiss it. And it stays RIGHT-anchored where the label
  is centred: music is the rightmost icon, so a centred panel runs off the
  window (measured at a 580 window, centred spans 495 to 607 against an edge
  at 580).

## THE TOUR PARKED HORTUS LOW ON ONE SIDE

The ambient spots are written for somebody SCROLLING PAST, where a low
figure is fine because the eye is already moving. On the tour he is the
narrator and the page is scrolled FOR you, so the same spots read as the
character leaving.

- **MEASURED AT 1280 BY 860, walking all five**: the figure's top went 323
  (centre stage), then 420, 460, **630**, 500. Step four sat at 630 of an
  860 window.
- **AND ALL FOUR WERE ON THE RIGHT EDGE anyway**, although `flowers` asks
  for the left: `moveTo` clamps a left spot clear of the side nav and falls
  back to the right when it cannot, so the walk down the page the varied
  spots were written for had already collapsed into one corner.
- **A FLOOR PLUS A QUARTER OF THE SPOT, and a plain floor was tried first.**
  `Math.max(spot, floor)` put all four on the IDENTICAL pixel, since every
  ambient spot is below the floor: he stopped being low and started being
  motionless, which trades one fault for another. `floor + spot * 0.25`
  keeps their order and relative spacing inside the visible band.
- **A FRACTION OF THE WINDOW, NOT A PIXEL COUNT**, so it holds at any
  height. Measured after: tops of 298, 308, 350 and 318, a 52px travel, with
  the bottom third starting at 568.
- **THE AMBIENT PLACEMENT IS UNTOUCHED.** The lift is inside `tourGo`, so
  scrolling the page normally still puts him where it always did.
- **SWEPT AGAIN AT EVERY NEW SPOT**, which is the standing rule whenever one
  moves: `document.elementFromPoint` every 8px over the whole column with it
  hidden, at all four steps. Nothing clickable underneath any of them.

## THE HERO'S BUTTERFLIES NEVER ANSWERED, AND IT WAS TWO COORDINATE SPACES

Both gardens startle a butterfly that is touched; the hero drew its own from
the SAME `GardenLife.meadow` call and nothing ever told them. The landing
page is the page most visitors see, so it was the one place the life did not
answer.

- **THERE IS ONE `flyHits` LIST AND TWO CALLERS FILL IT IN DIFFERENT UNITS.**
  `drift` records PAGE coordinates (it adds `originX` and `scrollY`, since
  its canvases are sticky and inset); `meadow` records the CANVAS's own
  units, which in the hero are LOGICAL units of a 1440 wide scene then
  scaled to fit. The landing page's one listener called
  `startle(clientX + scrollX, clientY + scrollY)`, so it could only ever
  reach the `drift` butterflies and the hero's could not be hit at all.
- **A SECOND CALL IN THE OTHER SPACE WOULD HAVE CROSS-MATCHED.** Both
  populations are alive at once on that page, so a tap near the top could
  match a hero butterfly whose LOGICAL coordinates happened to equal the
  tap's PAGE coordinates, and one nowhere near the finger would bolt. `seen`
  therefore tags each hit with its space and `startle` searches only the one
  it was asked for.
- **THE DEFAULT IS `"canvas"`, WHICH IS WHY NEITHER GARDEN CHANGED.** They
  call `startle(mouseX, mouseY)` on a canvas that IS the window, so their
  units and the viewport agree; `meadow` tags `"canvas"` and the default
  matches it. Only the landing page's full-page dust passes `"page"`.
- **THE FLOWER STILL WINS THE PRESS.** `tapAt` runs first and the butterfly
  is asked only when no bloom was found, which is the order both gardens
  use. **`tapAt` had to start RETURNING whether it hit**; it returned
  nothing, so the fall-through would have fired on every tap including the
  ones that landed on a flower.
- **Verified by dispatching real pointer events on the canvas**: one press
  produces two calls, `canvas(...)` from the hero and `page(...)` from the
  dust. On a butterfly: `canvas(170,85)=true` and the page call `false`.
  Away from one: both false. The gardens' two-argument call still returns a
  boolean and does not throw.
- **A MEASUREMENT TRAP THAT INVALIDATED A WHOLE RUN.** The only exposed
  probe for a butterfly's position IS `startle`, and it has a SIDE EFFECT:
  scanning for one startles it, thousands of times, so a "control" run that
  scans is not a control. Both the control and the test measured 0 movement
  for that reason. **Assert the return value instead of trying to measure
  the flight**; the flight is unchanged code already measured in the gardens
  at 37px away and 42px up over 250ms.

## THE GATE'S GARDEN STOPPED 18 PERCENT SHORT OF THE BOTTOM (v2 ONLY)

A pale band under the hills on the FIRST screen of the garden, and the cause
is one of CSS's genuinely counter-intuitive rules.

- **A PERCENTAGE BACKGROUND POSITION IS NOT AN OFFSET.** The three hills were
  at `0 76%`, `0 64%` and `0 55%`, which reads as "start this hill 76 percent
  down" and is not what the value means: it aligns the IMAGE's 76% point with
  the CONTAINER's 76% point, so a layer 24% tall lands its top at
  `(100 - 24) * 0.76 = 57.8%` and its BOTTOM at **81.8%**. All three stopped
  short the same way and the bottom fifth was the sky gradient's last stop, a
  near white `#f9ffff`.
- **`0 100%` IS THE FIX AND THE SIZES NEVER MOVED.** Bottom-aligned, each
  layer occupies exactly the bottom slice its own size asks for, so the three
  tops land at 76, 64 and 55 for real. They were right all along and were
  being measured from the wrong edge.
- **THE ROOT NEVER HAD IT, so this REMOVES a difference rather than adding
  one.** Its hills are still one SVG data URI whose paths close with
  `L100,100 L0,100 Z` and fill to the bottom by construction. The bug arrived
  in v2 alone when the hills became CSS ellipses so `garden-daylight.js`
  could recolour them, which a data URI cannot do: **a custom property cannot
  reach inside a `url("data:...")`.**
- Verified at noon and at `?clock=1`, and at 375 wide: the overlay fills the
  window, the hills reach the bottom edge, the night gate keeps its navy sky
  and moon, and nothing scrolls sideways.

## THE SIGN IN GATE WAS A FIXED NOON GARDEN

**`.gg-overlay` is the one place in this project that paints a garden in CSS
rather than on a canvas**, and that is not a style choice: the sketch is
injected only once there is a garden to draw, so when the gate appears there
is no canvas to ask what hour it is. Every colour in it was therefore the
`day` keyframe written out by hand, and somebody who had chosen Dark met a
pale blue sky and a yellow sun on the very first screen of the garden, with
`data-dark` reading 1 behind it.

- **`garden-daylight.js` PUBLISHES THE SKY, THE THREE HILLS AND THE SUN NOW**,
  as `--dl-sky-top`, `--dl-sky-bot`, `--dl-back`, `--dl-front`, `--dl-fore`,
  `--dl-sun-rgb`, `--dl-sun-a` and `--dl-sun-r`. That is the contract `.hero`
  already uses for its own CSS sky, so nothing new was invented and no second
  copy of the night palette exists.
- **THE HILLS ARE THREE CSS ELLIPSES, AND THAT SWAP IS WHAT MADE IT
  POSSIBLE.** They were one `url("data:image/svg+xml…")` with three fills
  written inside it, and **a custom property cannot reach inside a data URI**,
  so those three could never move whatever the module published.
- **`--dl-sun-rgb` IS A TRIPLE, NOT A COLOUR**, the same device
  `--dl-sky-halo-rgb` already uses: CSS cannot put an alpha onto a hex held in
  a variable, so the gate writes `rgba(var(--dl-sun-rgb), 0.9)` itself. The
  radius rides `sunR`, so the moon is the small disc the canvas draws rather
  than a dimmed sun.
- **EVERY VALUE FALLS BACK TO THE DAY KEYFRAME**, so a page that fails to load
  the module gets exactly the gate it had before.
- Verified at both ends on a phone: at hour 1 the sky is `#13293f` to
  `#25495f` with a near white moon over dark teal hills, and at hour 13 it is
  the pale blue and yellow gate it has always been.

## LIGHT, DARK AND AUTO (`v2/garden-theme.js`), v2 ONLY

**ONE MODULE AT THE v2 ROOT, loaded by the landing page and both gardens**,
like `garden-music.js` and `garden-daylight.js`.

- **IT OWNS NO COLOUR, AND THAT IS THE WHOLE DESIGN.** Dark is not a theme
  bolted onto the daylight module: it is that module's keyframe at **one in
  the morning**, with its own navy sky, its moon, its stars, its dark teal
  section grounds and its cream ink, every one of them already measured. So
  the button sets an HOUR and nothing downstream has to know it exists: the
  gardens' `draw()` asks the clock every frame, the CSS variables are written
  on every recompute, and `data-dark` and `data-ink` flip on their own. **A
  real second palette was the alternative and this project has already
  rejected three invented night palettes for landing outside the teal
  family.**
- **LIGHT IS 13 AND DARK IS 1, because both sit well inside a FLAT stretch of
  the curve**: `day` runs 12 to 16.4 and `night` 21 to 4.6, so neither is
  interpolating toward a neighbour and a picked mode cannot drift.
- **`?clock=` STILL WINS over the button**, and the order matters: the query
  string is the demo override, so an interview link pinning an hour must not
  be undone by whatever the last person pressed on that laptop.
- **THE CACHE NEEDED A THIRD BRANCH.** `now()` short circuits for 12 seconds,
  and separately for a pinned `?clock=`; a pinned MODE is just as still, so
  without its own branch it recomputed the whole curve every 12 seconds for
  an hour that cannot move.
- **`onChange` EXISTS FOR ONE CALLER AND IT IS NOT A TIDINESS.** Everything
  that paints off the clock does it per frame except **the hero's sun, which
  is a canvas on a 10 second poll**, and 10 seconds is a long time to sit on
  the wrong sun. It fires immediately with the current mode, so it is the
  button's first paint as well as its subscription.
- **THE STATE IS SHARED ACROSS ALL FOUR PAGES**, `gg_theme` in
  `localStorage`, for the same reason `gg_music_on` is: they are one origin,
  and a preference that reset on every navigation is not a preference.
- **THE ICON CARRIES THE STATE, because the hover label does not exist on a
  phone.** `data-tip` is removed under `(hover: none)`, so a three state cycle
  with no visible state is a button you press blind. Sun, moon, and for auto
  one disc that is sun on the left and crescent on the right. Stroked at 1.5
  on a 24 box in `currentColor`, the corner row's own language.
- **IT TURNS OVER ON A DARK SKY ITSELF**, off `html[data-dark="1"]`, which is
  the page's own flag, so the button cannot disagree with the grounds about
  what time it is.
- **SLOT 3, `right: 108`, THE SAME SLOT ON EVERY PAGE, and two controls moved
  to make room.** The row is now **music 16, account 62, theme 108, history
  154, camera 200** (phone 12, 54, 96, 138, 180, ending at 214 of 375). That
  is **five edits in four files**: `#gj-btn`'s two rules in
  `garden-journal.js`, and `#save-btn` in BOTH gardens' stylesheet AND both
  sketches, because the sketch writes that one inline and the phone rule
  carries `!important`.
- **A CACHED HTML COST A ROUND.** The pane served the garden page without the
  new script tag through a reload, so `GardenTheme` was undefined and it
  looked exactly like the module failing its own guard. `fetch(url,
  {cache:"reload"})` then a reload. **Fourth time in this project, and the
  first on an HTML file rather than a script or a stylesheet.**

## ABOUT'S LEDE IS GONE, AND IT IS THE SECOND ONE CUT FOR THE SAME FAULT

**THE WHOLE SECTION HAS SINCE GONE, so this is history rather than a live
rule. It is kept because the FAULT it names is the live part**: a lede under
a heading that says the heading again. That is what eventually emptied this
section, and it is the test any new lede anywhere on the page has to pass.

"One you keep, one you share" was the section title directly above it said
once more in different words, and the two garden cards in the very next
section say it a third time with pictures and a button each. A heading, a
lede and a card row all making one claim is the heading doing no work. The
account paragraph is the whole of the copy now, and it is the one thing on
that page nothing else says.

**ITS OWN PREDECESSOR WENT FOR THE SAME REASON**: the lede before it was "One
practice, two ways, grown from the same eight flowers", which was also the
title. **A new lede there has to say something the title does not**, or it
will be cut a third time.

## A PHONE HAD MORE GUTTER THAN A LAPTOP, AND TWO CARDS TOOK A ROW EACH (v2)

Measured rather than looked at, at 375, 390, 820 and 1440. Four faults, and
the two that mattered were both one number in the wrong place.

- **THE GUTTER WAS `3.6rem`, WHICH IS 61px A SIDE AT A 17px ROOT.** So a 375
  phone lost **122px of 375** to side padding and every line, card and tile
  ran inside 253px, while a 1000px laptop takes 2.5rem. **A phone had more
  side padding than a laptop.** It is `1.4rem`, 24px, the ordinary phone
  gutter, and the content went 253 to 328, a third wider.
  - **IT IS ONE NUMBER AND FOUR PLACES PULL AGAINST IT.** `.meadow-scene`
    cancels it with negative margins to go full bleed, and `.cta` and the
    footer write their own padding shorthand. Change one without the other
    three and the hero overflows sideways. The 480 block takes the same
    1.4rem for that reason rather than a tighter value of its own.
- **BETWEEN 769 AND 1100 THE TWO GARDEN CARDS TOOK A ROW EACH.** The 1100
  block set `.gardens-grid { 1fr }`, so at 820 each card was a **735px slab**
  and that section measured **1857px, 2.06 screens for two cards**. Two across
  is 355 each, which is the width the desktop gives them at about 1200, so
  nothing inside a card had to change: **1857 to 1089**.
- **AND THE FLOWER GUIDE WAS TWO ACROSS THERE, at 360px a tile**, wider than
  the desktop ever draws one, putting eight tiles on four rows: 1531px. Four
  across is 176 each: **1531 to 666**.
- **THE TILE ITSELF KEPT ITS DESKTOP SHAPE FROM 769 TO 1100**, measured at 820
  as **168 wide by 320 tall**, a 1 to 1.9 box round a round thing, which is
  the exact fault the phone's `aspect-ratio: 1` rule was written for. That
  rule MOVED to a `@media (max-width: 1100px)` block of its own rather than
  being copied: the column count still differs by width and stays in each
  block, the tile does not.
- **`.flower-svg-wrap` WENT 86 TO 110 WITH IT.** The wider gutter made the
  phone tile 157 square rather than 119, so a fixed 86px picture left 50px of
  air under the bloom. `renderFlowerCanvas` takes its radius from
  `min(W*0.30, H*0.28)` and the HEIGHT binds in a square tile, so filling that
  air is **29 percent more flower in the same box**, radius 31 against 24.
- **THREE SMALLER ONES, ALL THE SAME SHAPE: a gap stacked on a gap.**
  `.today-inner` carried 51px of its own padding inside a 96px-padded section,
  so the band's real headroom was **107px against About's 32** and it held one
  sentence, a 150px Hortus and a title in 0.81 of a screen; `.flowers-grid`
  put 1.8rem under a header that already ends with its own margin; and
  `.cta-buttons` added 1.5rem under a paragraph already carrying 2rem, so 60px
  sat between one line of copy and the first button. The band is **658 to
  444**, and all six curved sections now clear their curve by 32, the figure
  four of them already used.
- **THE HERO WAS LEFT ALONE ON PURPOSE.** It is `min-height: 100dvh`, so the
  air inside it is the auto margins dividing slack and shortening anything
  there moves the copy without shortening the page. The air is sky with clouds
  in it, which is the picture. Its own `1.5rem` of side padding went, since
  the section's gutter is the margin now and 1.5rem on top of it made the
  headline's column 49px narrower a side than everything under it.
- **Measured after.** 390: document 4549 to 4249, every section 0.38 to 1.15
  screens, no sideways scroll, the meadow still full bleed at 390. 820:
  document **6695 to 5062**, every section 0.52 to 1.21. 1440 unchanged:
  gardens two across, flowers four, the ring on, no sideways scroll.

## FOUR SMALL THINGS IN THE SAME PASS (v2)

- **THE HEART IS MEASURED OFF THE FIGURE, NOT OFF A FIXED CORNER OFFSET.** It
  was `right: 38px; bottom: 92px; width: 26px` with four more overrides, and
  **every one was tuned when the figure was 92px.** It is 140 on the landing
  page, 90 on a phone, 84 in a garden, 150 in the band and 210 on the tour's
  stage, so the heart had drifted below the head and read as the wrong size.
  `HEART_OF` 0.20 of the width is 28px at 140, which is the 26 those offsets
  were written for, and `HEART_AT` 0.30 of the height puts its lower edge just
  above the crown, so it still leaves the top of the head and never the face.
  **The placement is written INLINE, which is what beats all five stylesheet
  rules without needing `!important`.**
- **THE HERO'S DAY INK IS BACK TO THE PAGE'S OWN COLOURS**, under
  `html[data-ink="dark"]` only: the title and the mark `--darkteal`, the
  subtitle `--ink`, the ems `--teal`. Night keeps cream and the gardens keep
  `#0f3b40`. **The cost is on the record**: the hero's worst flat ratio over
  the day goes 2.36 to 1.87, both of them inside the minutes the halo carries,
  and noon goes 9.97 to 5.59.
- **BOTH FORKS CARRY AN ICON ON EACH CHOICE.** A flower and a pencil in the
  personal garden, a meadow and a ring in the shared one, stroked at 1.5 on a
  24 box in `currentColor`, which is the four corner controls' own language
  rather than the solid fills the twelve species use. `forkBtn` and `whereBtn`
  take it, so neither call site builds a button by hand.
- **HORTUS HAD NOTHING TO SAY ON THE SHARED GARDEN'S TWO NEW STEPS.** `where`
  and `circles` are the first two screens there now, and an unknown step
  hushes rather than throwing, so the shared garden met you in silence while
  the personal fork said hello. Neither new line explains its card, which says
  what it is itself.

## THE MEADOW ANSWERS THE POINTER (v2 ONLY)

Three things, all in `v2/index.html`'s hero script block and the rules at the
END of `v2/styles.css`. The root copy has none of them.

- **THE POINTER PARTS THE MEADOW.** Each bloom is pushed AWAY from the pointer
  and springs back, so walking the cursor along the row opens it ahead of you
  and closes it behind.
  - **THE SHAPE IS `u * exp(-(u^2+v^2))`, A GAUSSIAN DERIVATIVE, and the stem
    the pointer sits directly over is why.** The obvious `sign(dx) * falloff`
    is DISCONTINUOUS there: the flower snaps from full lean one way to full
    lean the other as the cursor crosses it. This one is odd in u and smoothly
    zero at the middle, so a bloom is pushed ahead of the pointer, passes
    through upright as it goes by, and is pushed the other way behind it.
    **That IS parting.**
  - **It peaks at u = 0.707 where `u*exp(-u^2)` is 0.429**, so the 2.33 in the
    expression scales that peak to `LEAN_MAX` exactly. Change one and the
    other is wrong.
  - **A DAMPED SPRING, NOT AN EASE.** `SPRING_K` 0.18 and `SPRING_D` 0.76 at
    the loop's 30fps. An exponential approach arrives and stops; a spring
    overshoots a little and settles, which is what a pushed stem does.
  - **The state lives OUTSIDE `draw()`**, in four arrays keyed by the flower's
    index, because `allFlowers` and every `draw*` function are declared inside
    it and nothing outside can see them.
  - **Measured rather than eyeballed**: with the pointer parked 70 logical
    units to the LEFT of the rose, its painted centroid moved 17 device pixels
    to the RIGHT, and after `pointerleave` it returned to within the sway's own
    swing.
- **A FLOWER ANSWERS A HOVER.** It lifts (`LIFT_MAX` 7, added to the stem
  length so the stem follows rather than the bloom detaching) and a label says
  what it stands for.
  - **THE WORDS COME FROM `flowerData` ITSELF**, exposed as
    `window._flowerMeanings`, because one flower says one thing everywhere is
    this project's oldest rule and a second copy of eight meanings would drift.
    `flowerData` is a `const` inside an IIFE, so the hero block cannot reach
    it; that one line is the whole bridge, the same device `window._bloomFns`
    already uses.
  - **`allFlowers` GAINED A NINTH COLUMN**, the species id, so a hit can be
    named at all.
  - **IT IS A DOM NODE, NOT PAINTED ON THE CANVAS**: real text in the page's
    own type, readable by a screen reader, crisp at any pixel ratio.
  - **PLACED FROM `c.offsetLeft`/`offsetTop`, NEVER FROM THE BOX ORIGIN.** The
    canvas is the window's width inside a `.meadow-scene` that is 10rem wider,
    so the two do not share an origin.
  - **CLAMPED AT THE TOP, NOT FLIPPED BELOW.** `.meadow-scene` carries
    `overflow:hidden`, so a box running off the top is cut in half; and under
    the bloom it would cover the flower it is naming. Both gardens clamp their
    own flower boxes for the same reason. Measured across the tallest, the
    shortest and both edge blooms: all four stay inside the canvas, the
    tallest landing at top 7.
  - **`pointer-events:none` on the tip**, or it steals the hover from the very
    flower it describes the moment it opens over it.
- **THE PAGE LEANS WITH YOU.** Nearer layers move more: hills 12 logical units
  inside the canvas, clouds 8px, sun 4px, all in the pointer's own direction.
  - **THE TRANSFORM GOES ON `.cloud-wrap`, NEVER ON A `.cloud`.** Each cloud is
    already running a `translateX` keyframe across the sky and a transform on
    the same element replaces it outright and freezes the drift. Verified
    after: all five are still running `cloudDrift1/2/3`.
  - **The hills are safe to shift** because those five ellipses already run
    from -80 to 1600 against a 1440 scene, so a dozen units cannot open a gap.
  - **The sun rule is scoped `html:not([data-hero])`**, since the `?hero=`
    drafts set their own transform on it to centre it.
  - **It is a TRANSITION, not a per-frame write.** The layers arrive a beat
    after the pointer, which is what reads as leaning rather than as the sky
    being dragged.
- **ALL THREE ARE OFF FOR TOUCH AND FOR REDUCED MOTION.** `pointerType ===
  "touch"` returns early (a finger is not a hover), and `@media (hover:none)`
  drops the transforms and hides the tip. The tap and its sparkle burst are
  untouched, since that answers a finger somebody deliberately put on a flower.
- **One listener on the HERO, not on the canvas**, passive, so the parallax
  works over the copy too and nothing can hold up a scroll.
- **Verified at 390**: no sideways scroll, a touch pointermove sets no
  parallax variable and opens no tip, and no console errors.

## THE GARDEN KNOWS WHAT TIME IT IS (`v2/garden-daylight.js`), v2 ONLY

**ONE MODULE AT THE v2 ROOT, read by BOTH gardens**, like `garden-music.js`,
`garden-life.js` and the rest. A sky that differed between the two pages
would read as two different days, and this project already pays for the same
flower maths living in seven places.

- **WHY IT EXISTS, out of the thesis's own sources.** Browning's *14 Patterns
  of Biophilic Design* lists **Connection with Natural Systems**, an awareness
  of natural process and temporal change, and it is the one pattern this
  project had NONE of: the garden was lit at the same hour for ever, so you
  could plant at six in the morning or at midnight and the sun sat in the same
  place at the same brightness. It also buys a little of Kaplan's **extent**,
  the sense that a place carries on being a place when you are not looking at
  it, which is the component of Attention Restoration Theory the gardens were
  weakest on.
- **IT IS THE VISITOR'S OWN CLOCK**, local, never a server and never UTC,
  because the point is that the garden agrees with the window they are sitting
  next to. **`?clock=21` pins an hour for a demo**, which matters for an
  interview held at two in the afternoon, and `GardenDaylight.override(h)`
  does the same from the console. It is a query string rather than a stored
  setting for the same reason the `?hero=` drafts are.
- **KEYFRAMES ON A 24 HOUR CURVE, INTERPOLATED, never stepped.** Six phases
  (night, dawn, morning, day, golden, dusk) and every value lerped between the
  two surrounding keys through a **smoothstep**, not a straight line: linear,
  the palette arrives at each key at full rate and visibly corners there.
- **THE `day` KEYFRAME IS THE GARDEN'S EXISTING PALETTE, to the byte.**
  `#cfeef0`, `#f9ffff`, `#a9d9cf`, `#8fcfbe`, `#7ec4b4`, `#dff0e8`. Verified by
  reading the canvas back at noon in both gardens: the hills come out exactly
  `#a9d9cf` and `#7ec4b4`. So midday is the garden it has always been and every
  other hour reads as that same garden at a different time rather than as a
  recoloured one. **Change a garden colour and change the keyframe with it.**
- **THE CLOUDS ARE DERIVED, NOT A KEYFRAME.** A cloud is only ever "white,
  pulled toward whatever the sky is doing", so it is `mix(white, skyTop,
  0.74 * dark)`. Left at a flat white they were the one daytime object on a
  night sky and read as pasted on, which is exactly how the first render
  looked.
- **A MOON, NOT A DIM SUN.** No rays, a quarter the radius, very nearly white.
  A sun drawn faint at night reads as an overcast afternoon. The ray loop
  returns early rather than stroking twelve lines at alpha 0, and the gradient
  step is `R / 7.5` rather than a flat 8, or a small moon is drawn in three
  bands and comes out as a target.
- **THE STARS ARE SEEDED AND FIXED**, in the top 58 percent only, which is
  where the back hill's own edge begins, so no star is ever painted inside a
  hill. One per 26px of width rather than a flat count, so a phone does not get
  forty crammed into a third of the sky, and the twinkle runs off the clock
  rather than `frameCount` so it is frame rate independent.

### A FLOWER CLOSES AT NIGHT, and it is a transform rather than a drawing

**Real blooms fold after dark and open in the morning (nyctinasty), and it is
the most alive thing a drawn garden can do for almost no code.** `fold` comes
off the same curve as the sky, so the garden shuts as the light goes rather
than at a threshold minute.

- **ONE `scale` AROUND THE DISPATCH IN `drawBloom`, in each garden.** Folding
  each species properly would mean editing twelve blooms in SEVEN places,
  which is this project's largest standing cost. This is one place per garden.
- **NARROWER THAN IT IS SHORTER, 0.58 against 0.86.** That is what closing
  looks like: the petals draw in around the stem and the bloom gets taller
  relative to its width. Scaled evenly it reads as the flower moving away.
- **THE SHADOW IS INSIDE THE SCALE ON PURPOSE.** `bloomShadow` reads the live
  transform off `ctx.getTransform()` precisely so it can be drawn inside one,
  so a closed bloom gets a closed bloom's halo; outside it, every shut flower
  would sit on a full width shadow.
- **IN THE SHARED GARDEN THE `pop()` GOES BEFORE THE LABEL, NOT AT THE END.**
  That sketch draws the planter's NAME inside `drawBloom`, unlike the personal
  one, so a `pop()` at the end of the function squashed somebody's username to
  58 percent of its width every night. Caught by reading the function rather
  than by looking at it.

### THE INK ON THE SKY IS MEASURED, NOT TAKEN OFF THE HOUR

**This replaces a night only block, and the block was wrong in a way that
only showed in the morning.** `garden-daylight.js` still puts the phase on
`<html>` as `data-daylight` and a coarser `data-dark`, and `data-dark` is
still what the page's flat SECTIONS switch on. What changed is the text
standing on the sky.

- **`data-dark` IS THE WRONG QUESTION FOR TEXT ON A SKY.** A section can
  change colour at a threshold; a sky cannot, because it is the picture, so
  it goes on sliding all day. `dark` is how much LIGHT THERE IS and what a
  letter needs to know is how light the PIXEL BEHIND IT is, and at dawn
  those are opposites: the sun is barely up and the sky it is coming up
  through is nearly white. **At about 06:20, `dark` had just crossed 0.45 so
  the ink was already cream while the sky at the horizon was `#fed2bb`:
  measured, 1.27 to one.** Thirty ten minute windows a day were under 4.5.
- **SO THE MODULE MEASURES.** `inkFor` computes the WCAG contrast of both
  inks against the seven colours it is about to paint and hands over the
  better one as `--dl-sky-ink`, the other as `--dl-sky-halo` (and as
  `--dl-sky-halo-rgb`, because CSS cannot add an alpha to a hex in a
  variable). `data-ink` carries the same decision for rules that have to
  switch something other than a colour.
- **ONE FLAG SERVES ALL THREE PLACES TEXT STANDS, and that was checked.**
  Sampled every five minutes, the sky, the ground and the hero want the same
  ink in **279 of 288** samples, and the nine that disagree sit at the
  crossover where both are marginal. The ink flips exactly TWICE a day.
- **THE DARK INK IS `#0f3b40` AND THE DARKENING IS A MEASURED FIX, NOT A
  RESTYLE.** At the old `#1d6466` the Garden Tips card was under 4.5 for
  **63 percent of the day**, because the garden's own ground is a mid teal
  and every earlier audit here sampled the NIGHT sky. It is the night
  footer's own colour, so nothing is invented.
- **`.gg-title` WAS NEVER IN ANY LIST AND IT IS NOW.** In the personal
  garden "Daily Reflection" is an `h1` standing ABOVE its card, directly on
  the sky: **1.38 at night**, 2.52 at dusk, nothing carrying it. It was
  missed because the SHARED garden uses that class inside its cards, so the
  class as a whole looks like card furniture, which is also why the rule is
  scoped `.gg-title:not(.gg-card .gg-title)`. Unscoped it would turn
  "Choose Your Flower" cream on a cream card, which is the Home pill's
  lesson again. 12.21 at night now.

### AND THEN A HALO, CENTRED, AS STRONG AS THE HOUR NEEDS

**Even the better of the two inks cannot clear 4.5 at every minute.** A dusk
sky is a mid blue over a mid peach and no flat colour reads on both: the best
of the two bottoms out at **2.44**. So the letters carry their own edge.

- **IT IS NOT THE SHADOW THIS PROJECT DELETED, and that note still stands.**
  That one was `1px 1px 0` hard white, an OFFSET, which fattened every letter
  on two sides and read as print that had not quite registered. This is
  CENTRED and BLURRED, three stacked passes from tight to wide, which is the
  same reasoning the bloom's own halo carries: centred and soft separates a
  thing from its ground and says nothing about where the sun is. **Do not put
  an offset shadow back.**
- **ITS EDGE AGAINST ITS OWN INK IS A FIXED 11.58 TO ONE** whatever the sky
  is doing, and that is the mechanism: the glyph is defined by its own edge
  rather than by the sky behind it, which is why it survives the minutes the
  flat ratio cannot.
- **THE STRENGTH IS NOT FIXED.** `--dl-halo-k` is how badly the hour needs
  it, 0 wherever the flat ratio already clears AA and 1 where it has fallen
  to 2, and the three alphas are a `calc()` on it. Measured: k is **0 for
  most of the day**, 0.31 at 06:00, 0.41 at 19:00, 0.79 at 19:30. So noon is
  clean dark teal with a faint edge and dusk firms up. **Its fallback is 1**,
  so a page that fails to load the module gets the full halo rather than
  none: the failure worth guarding is unreadable text, not a soft headline.
- **THE HERO KEEPS ITS SUNSET AND TAKES THE SAME HALO.** Switching the
  hero's sky day and night was weighed and refused because of the HORIZON:
  the hero's meadow canvas takes `back`, `front`, `fore` and `fold` from the
  same module and slides, and the gradient's bottom stop is mixed toward
  that ground, so a switching sky over a sliding meadow puts a midday blue
  directly above a golden olive field. Capping the travel was measured too
  and is worse: at 19:00 it would hold the hero at **0.14 of a sunset when
  the hour wants 0.89**. The hero's `em` takes `--dl-sky-accent`, the yellow
  on a dark ink and the dark teal on a light one, rather than `--teal`,
  which is a colour this project has already had to take off three other
  pieces of text for failing AA.
- **MEASURED IN THE REAL GARDEN, not only on paper**, reading the canvas
  pixel behind each element at thirty minute steps: **worst 2.55, and 7 of
  58 samples under 4.5**, all inside 05:30 to 06:30 and 19:00 to 19:30,
  against a worst of **1.00** before. Everything else runs 4.45 to 12.81.
  The module's own predicted worst agrees with the measured garden to two
  decimals (3.47 and 2.53 predicted against 3.47 and 2.55 measured).
- **TWO MEASUREMENT TRAPS, BOTH OF WHICH PRODUCED FALSE READINGS FIRST.**
  The ink crossfades over 0.9s, so a sample taken 120ms after changing the
  hour reads a MID colour like `rgb(161,175,163)` that is neither ink and
  reports a ratio of 1.00; **wait past the transition and assert the colour
  is one of the two before trusting a number.** And the pane serves stale
  screenshot FRAMES, so two different hours came back as the same grey
  picture while the DOM plainly held the right values: measure, and force a
  paint with a wait before believing a screenshot.

## THE DESIGN PASS, AND WHAT THE BRIEF REFUSED TO GIVE UP

Run with the `frontend-design` skill against the whole of v2. The skill's own
rule is that **the brief's words win**, and on this project the brief pins
almost everything worth pinning, so the useful half of the pass was finding
where v2 had spent the freedom it DID have on defaults.

- **THE PALETTE AND THE TYPE WERE NEVER IN QUESTION.** Three night palettes
  were rejected in one session for drifting off it, and every ground and ink
  carries a measured ratio. Worth recording that v2 **just misses the skill's
  first calibration trap**: cream plus a high contrast serif plus a terracotta
  near `#D97757` is the generated-page cluster, and the only thing standing
  between this page and that description is that its accent is TEAL. That is
  luck turned into a reason to keep it.
- **COUNTED IN THE CODE RATHER THAN GUESSED**: 22 fade-and-slide-up reveals,
  7 tracked all-caps eyebrows, 6 headlines carrying one italic accent word, 2
  middle-dot meta strings, 1 trailing arrow.
- **THE EYEBROWS ARE GONE, all six**, including the hero's "YOUR DAILY
  GRATITUDE PRACTICE" and the band's "Today". A tracked all-caps label over
  every heading is named template chrome, and the band's own note arguing for
  one was an argument from CONSISTENCY WITH ITSELF rather than from anything
  the section needed. The headings stand alone.
- **THE TWO MIDDLE-DOT CHIPS ARE COMMAS NOW**: "Private, on every device" and
  "Open to all, one a day". `A · B` is named in the skill as chrome that turns
  up whatever the subject.
- **"Swipe to see more" LOST ITS ARROW.** "Swipe" already says direction.
- **THE ITALIC ACCENT WORD STAYS, AND IT IS THE ONE PLACE THE SKILL LOSES.**
  It is the skill's first named tell and it is also load bearing here: the
  wiggle is a SELECTOR, `[data-wiggle], .section-title em`, so the em IS the
  emphasis and removing it would delete the wiggle from five words. The skill
  asks for a distinctive page; the em is what five of those words animate off.
  **Do not take the `<em>` out of a section title without rewiring the wiggle
  first.**
- **THE CARD BADGES (REFLECT, SHARE) ARE STILL ALL CAPS** and were left out of
  the sweep on purpose: they are pills with icons inside the cards rather than
  eyebrows over headings, their contrast is measured per card, and the verbs
  are the theme reading down the row. They are the one named default still
  standing, and that is on the record rather than overlooked.

## SCROLL AS GROWTH, UNLINKED (`v2/garden-growth.js`)

**IT IS OFF THE PAGE. `garden-growth.js` is intact and nothing loads it**,
which is how this project retires things: the script tag and the
`#growth-rail` div were removed from `v2/index.html` and nothing else
changed, so it comes back in one revert. Everything below still describes
how it worked.

**WHY IT WENT.** The frontend-design pass found 22 fade-and-slide-up
reveals, which is the commonest generated-page tell there is, and argued
that the vine was the page's one orchestrated scroll moment and the reveals
were competing with it. The author's answer was to take out BOTH, so a
scroll on this page now moves the page and nothing else. That quiet is a
decision rather than an omission.

**ONE THING IT LEFT BEHIND THAT MUST STAY.** `window._ringSpecies` was added
FOR this vine, and `garden-loader.js` now picks its random species from it.
Removing that export with the vine would have left the loader drawing its
generic bloom on every page.

## HOW IT WORKED, WHILE IT WAS ON

**One stem down the whole page, grown by the scroll**, from the top of the
section under the hero to the footer, putting out a leaf every 235px of itself
and opening one flower at the end. The reference is jld2nd.dev.

- **WHY: Strauss and Fuad-Luke's slow design principle EVOLVE**, that an
  artefact should reveal itself over time rather than arriving whole. Every
  section of this page is about something that takes time, the About grid
  says in so many words that your flower grows, and until this nothing on the
  landing page grew. It is the one place where the page performs its own
  subject.
- **THE GROWTH IS A `stroke-dashoffset` ON ONE PATH.** The browser already
  knows that path's length, so revealing it is a single number per frame and
  nothing is rebuilt as the page moves. The leaves are CSS transforms toggled
  by a class, so each animates itself once and is never touched again.
- **z-index 4, AND IT IS MEASURED AGAINST THIS PAGE.** Section content is 5,
  so the stem passes BEHIND every paragraph and card; the section backgrounds
  and their curves carry no z-index at all, so it passes OVER those, which is
  the whole point of a stem that crosses the joins. Dust is 6, Hortus 240, the
  music button 260, the side nav 9000, the letter 9500.
- **IT IS `position: absolute` WITH NO POSITIONED ANCESTOR**, so it resolves
  against the initial containing block, which is anchored at the DOCUMENT
  origin: `top` is a page coordinate and `right` is measured from the
  viewport's right edge. That is why it needs no wrapper and why body did not
  have to become `position: relative`.
- **THE PATH IS MEASURED, NEVER WRITTEN.** Its height IS the page's height
  between those two points, so a hand written `d` would be right at one window
  size and wrong at every other. Rebuilt on a WIDTH change or a document
  HEIGHT change only, never on a plain resize: iOS collapses its address bar
  as you scroll and that fires one. The height is in the test because the
  footer's folds and the About scroller change how tall the page is without
  the window moving, and because the fonts land after boot and every section
  grows when they do, which is what the three re-measures are for.
- **A POLYLINE EVERY 8px RATHER THAN A BEZIER**, because `getTotalLength` and
  `getPointAtLength` are what place the leaves and a dense polyline gives both
  to well under a pixel.
- **A LEAF EVERY FIXED ARC LENGTH, NOT EVERY FIXED FRACTION**, so a longer page
  gets MORE leaves rather than the same leaves further apart, which is what a
  plant does. Alternating sides, each turned by the stem's own tangent where it
  joins, because a leaf at a right angle to its stem reads as a bracket.
- **HIDDEN UNDER 1100px, THE SIDE NAV'S OWN BREAKPOINT.** That is where the
  page's side padding drops to 2.5rem and the copy moves into the gutters;
  above it there is 5rem of empty margin and the stem has a lane. A vine over a
  paragraph is the fault the side nav was removed for. Measured at 1440: the
  rail sits at 1388 to 1432 against content ending at 1355, and
  `scrollWidth === clientWidth`, so nothing overflows sideways.
- **REDUCED MOTION GETS THE WHOLE STEM, NOT NO STEM**, grown to full length
  with every leaf out, which is the choice `garden-life.js` already makes: the
  picture is not what anybody opted out of.
- **Verified at 1440 by 900**: rail top 900, height 3505, path 3525 long, 14
  leaves, and the offset lands exactly where the arithmetic says at every
  scroll position (y 2600 gives 1109). **The pane throttles `requestAnimationFrame`,
  so a reading taken straight after `scrollTo` reports the PREVIOUS position**;
  dispatch `scroll` and await a few frames before measuring.

## LIGHT BY DAY, DARK BY NIGHT, AND THE GROUNDS SWITCH RATHER THAN SLIDE

Four section grounds, each its own token, each one of the project's own
colours. **Day: every ground light and every ink dark**, which is the
author's instruction and which cost the page its one dark section. **Night:
the project's own dark teals, nothing invented.**

| | day | night | used by |
|---|---|---|---|
| `--paper` | `#fff9e3` cream | `#1d6466` | About, the flower guide |
| `--paper-cool` | `#e1f7f7` | `#17565a` | the gardens, the closing section |
| `--band` | `#dff0e8` | `#134a4e` | the Fertilizer band |
| `--foot` | `#1d6466` | `#0f3b40` | the footer |

- **THEY SWITCH, THEY DO NOT CROSSFADE, AND THAT IS MEASURED.**
  Interpolating a ground from light to dark walks it through a MID TONE, and
  a mid tone is the one ground on which neither ink works: across the band's
  own two ends, **every blend between 20 and 70 percent leaves BOTH the dark
  ink and the cream under 4.5, bottoming out at 2.58 and 2.80.** The text can
  only ever be one or the other, so a blended ground means an hour every
  evening when the page cannot be read. A boolean has no such window, and the
  1.2s CSS transition is the only time anything is in between.
- **`data-dark` IS THAT SAME THRESHOLD NOW, `dark >= 0.45`, AND IT USED TO BE
  THE PHASE NAME.** That was wrong in a way worth recording: dusk begins at
  19:00 and `dark` is only about 0.33 there, so the ink flipped to cream while
  the grounds were still two thirds light. One number decides both, so the
  ground and the ink can never disagree about what time it is. Measured: light
  at 18:30 and 19:00, dark from 19:24; light again at 06:30, dark at 06:00.
- **THE SKY AND THE GARDENS STILL SLIDE.** This is only the page's flat
  sections, which carry text; a canvas sky carries none.
- **THE BAND LOST ITS DARKNESS AND THE PAGE LOST A STOP.** The note this
  reverses is still true: a dark band was one short stop between two long
  cream ones. What keeps it a stop at all is that `#dff0e8` is the only light
  colour on the page NOT already in use, cream being About and the flower
  guide and pale blue being the gardens and the closing section. It is the
  gardens' own ground, so it is in palette by construction.
- **THE FOOTER IS ITS OWN TOKEN AND STAYS DARK.** It shared `--band` until the
  band went light, which would have taken the footer with it. A dark foot is
  where a page ends and it interrupts nothing, since there is nothing after.
- **THE BAND'S THREE INKS TURN OVER WITH IT**, `--band-ink`, `--band-em` and
  `--band-soft`: 5.79, 3.68 and 4.76 on the pale green, 9.4, 7.81 and 8.24 on
  the night teal. **The eyebrow is NOT the em**: at 12.24px it needs 4.5 and
  the accent carries 3.68, so it takes the page's body ink like every other
  section's eyebrow. The accent is for the one emphasised word in the title,
  which is large text.
- **THREE EARLIER NIGHT PALETTES EACH INVENTED A COLOUR AND EACH LANDED
  OUTSIDE THE PALETTE**: a sandy mix toward a hand picked target, a dimmed
  khaki, and the daylight module's own NIGHT keyframe, which is right in
  principle and wrong in fact because that keyframe's sky is a NAVY and a navy
  band under teal sections reads as two palettes. The lesson is that a night
  colour has to come from the palette, and this palette's dark end is teal.
- **THE PALETTE TOKENS THEMSELVES DO NOT MOVE.** `--cream` is the section
  paper AND the label on every dark button; `--darkteal` is a ground AND
  twenty two pieces of text. One token cannot darken for one job and lighten
  for the other, which is what broke the first attempt at doing this through
  the palette: the buttons came out dark on dark.
- **`--grass` STILL FOLLOWS THE CLOCK**, because unlike the others it is only
  ever a ground. It is the meadow's own `fore`, so `.wisdom::before`, the roll
  out of the hero, matches the strip it rolls off. That is the fix for "the
  last section of the hero garden is still light green at night."
- **THE COPY ON THOSE GROUNDS TURNS OVER BY NAME, and it has to be a list.**
  Half of the body ink's uses sit on WHITE cards, which stay white at every
  hour: a token that went light would take the feature cards and the flower
  tiles down with it. The list was built by WALKING the sections and reading
  each element's own computed background. `.cta` is deliberately not in it:
  its content is inside a white card.
- **MEASURED AT BOTH ENDS: zero failures by day and zero at night.** The four
  the sweep prints are its own limit: two badges and two notes carry a
  translucent background over a card GRADIENT, which a walker that stops at
  the translucent layer cannot composite.
- **THREE PRE-EXISTING FAILURES FELL OUT OF THE RE-MEASURE, all `--teal` as
  text at every hour**: `.feature-desc` 3.69 on white, `.section-label` 3.49
  on cream, `.flower-mood` 3.69 on white. All take the body ink now. Two chips
  were darkened: `chip-rose` 4.23 and `chip-daisy` 4.45.
- **THE MOON HAS NO RAYS.** The rays ARE the thing that says sun, so dimming
  the figure could never have fixed it.
- **TWO MEASUREMENT TRAPS COST A ROUND EACH.** The pane serves a CACHED
  stylesheet through a reload, so a whole audit ran against the old rules and
  reported the day palette with the variables plainly set. And the pane
  throttles `requestAnimationFrame`, **which is what drives CSS transitions**,
  so a transitioned property reads at its START value indefinitely: kill the
  transitions before measuring one.

## THE VINE GROWS THE REAL EIGHT, THE WAY A GARDEN FLOWER GROWS

Three goes. Leaves down the stem, which the author called weird; a generic
five petal bloom at each node; and now **the project's own eight species,
drawn by the project's own code, each one rising as a BUD and opening as you
reach it.**

- **A GREEN STEM PUTTING OUT GREEN LEAVES IS A CREEPER**, and a creeper is
  decoration on a page whose whole argument is that what you noticed becomes
  a flower.
- **AND A BLOOM THAT FADES UP AT FULL SIZE APPEARS RATHER THAN GROWS**, which
  was the second thing wrong and probably the one that read as weird. Both
  gardens plant in two movements, `GROW_RISE` then `GROW_OPEN`: the stem rises
  with a bud on its tip and the bud opens into the bloom while shrinking
  around it. The same two movements here, driven by the SCROLL rather than by
  a clock.
  - **THE PROPORTIONS ARE THE GARDENS' OWN.** 3400ms of rise against 1700ms
    of opening is two thirds to one third, so `OPEN_AT` is 0.66. The bloom
    scales 0.18 to 1 through the opening, which is their figure exactly.
  - **THE BLOOM DOES NOT REPLACE THE BUD.** They overlap: the bloom grows out
    while the bud shrinks around it, so there is no frame where one picture
    swaps for another. A straight crossfade was the obvious alternative there
    too, and it reads as two drawings dissolving.
  - **NO CSS TRANSITION ON ANY OF IT.** A transition plays at its own speed
    once triggered; this has to follow the scroll BOTH ways, which is what
    makes it read as the page growing the flower rather than as the flower
    noticing it has been scrolled past. Every scale is written per frame.
  - **THE BUD RIPENS THE SHORT WAY ROUND THE WHEEL**, green at hue 112 to the
    flower's own, through `shortHue`. A straight lerp sends green to a rose at
    350 through 231 and the bud comes out PURPLE on every warm flower. Same
    trap the gardens record, written out again here because this file cannot
    reach their copy.
  - **THE BUD IS THE GARDENS' OWN SHAPE**: sepals, a teardrop body and a seam
    down it. A sphere on a stem reads as a PIN, and the seam is what says the
    thing is closed and about to open rather than merely round.
- **THE SPECIES COME FROM `window._bloomFns`, `_fitBloom` AND
  `_ringSpecies`**, which are the landing page's own catalogue family and the
  flower guide's own list of the eight with their palette. So a bloom on this
  vine is the SAME DRAWING in the SAME COLOUR as the bloom in the guide a
  screen further down. `_ringSpecies` was added for this.
- **A CANVAS PER NODE, NOT SVG, BECAUSE THAT IS WHAT THOSE FUNCTIONS TAKE.**
  Each is a `position:absolute` child of the RAIL rather than of the SVG,
  placed in rail coordinates, which the SVG shares because its viewBox is 1:1
  with its pixel size. The spur, its leaf and the bud stay in the SVG.
- **`window._ringSpecies = RING` HAS TO SIT AFTER THE ARRAY, AND THAT COST A
  ROUND.** It went beside `_fitBloom` sixty lines earlier; `RING` is a `var`,
  so the NAME is hoisted and the VALUE is not, and the export quietly assigned
  `undefined`. The vine fell back to its generic bloom and looked exactly like
  a change that had not happened.
- **THE LANE WIDENED 44 TO 60 AND THE SWAY CAME DOWN 13 TO 10**, so a 28px
  species bloom on a 12px spur lands inside the window. Measured at 1440: the
  blooms span 1376 to 1420 against content ending at 1355, and
  `scrollWidth === clientWidth`.
- **Verified by scrolling**: a node at 0.63 of its window is a bud with no
  bloom, at 0.92 the bloom is at 0.915 while the bud is down to 0.104, and
  past its window it is a full flower.

## THE SHARED GARDEN ANSWERS THE POINTER, AND HAD NO RESIZE HANDLER

The personal garden's parting, lift and tap sparkle, ported. Same gaussian
derivative, same damped spring, same `LIFT_MAX` into the stem through
`stemOf`. **Edit one and edit the other**, like the growth sequence.

- **Measured here**: a pointer 70 to the left leans the bloom **+9.74**, 70
  to the right **-9.74**, directly over it **0** because the shape is odd in
  u and smoothly zero at the middle, and it settles to 0 when the pointer
  leaves. The lift runs 0 to 7 and back.
- **FIVE PLACES ADD THE SWAY TO A FLOWER'S X AND ALL FIVE TAKE THE LEAN, AND
  TWO OF THEM ARE HIT TESTS.** `findFlowerAt` and the hover box, not just the
  draws. That is the half that would have broken silently: a leaning bloom
  whose hit test did not lean answers taps where it used to be.

**AND THE OLDER BUG UNDER IT: THIS PAGE HAD NO `windowResized`.** The
function is the personal garden's almost character for character and was
called **`resizeGardenCanvas`, which is a name p5 never calls**; it ran once,
from `setup`. So the shared garden has never responded to a window resize in
its life: drag the window and the canvas kept its old size with the meadow
laid out for a width that no longer existed, and a phone turned on its side
kept its portrait layout.

- **IT IS ALSO WHY A BLANK GARDEN HERE COULD NEVER RECOVER.** The note under
  "A STARTED SKETCH CAN STILL COME UP BLANK" says a 0 by 0 canvas gets no
  resize to correct it. On the personal garden one DOES arrive, because its
  handler is named what p5 looks for. Found exactly that way, with `width`
  and `height` both 0 while `viewW()` returned 1024 and `frameCount` climbed
  past 700.
- **THE STANDING RULE PAYING OUT AGAIN**: a bug found in one hand ported
  sketch is a thing to go and look for in the other. Both were ported from
  each other and only one got the p5 lifecycle name.

## THE TWO GARDENS HAVE A DOOR BETWEEN THEM (v2)

They have stood side by side on the landing page since they existed with no
way across: somebody who wrote a gratitude in the personal garden and wanted
it in the meadow had to go back to the front page, open the other garden and
type it again from cold.

- **OFFERED AFTER PLANTING, NOT BEFORE**, as a pill under the personal
  garden's daily note. You have seen what you made, so the offer costs
  nothing and can be ignored; offered on the way through it would read as the
  private garden asking to publish something unfinished.
- **THIS DIRECTION AND NOT THE OTHER, which was weighed.** Private first and
  public BY CHOICE is the order this project argues for everywhere else, and
  the shared garden pulling from the personal one would have to reach into
  another garden's storage or account row to find anything.
- **IT IS A BROWSER NOTE, NOT A QUERY STRING.** A gratitude in a URL is a
  gratitude in the address bar, in the history and in anything that logs a
  referrer, which is the opposite of what the private garden is for. Keyed by
  the DATE, so a note left by a tab closed yesterday cannot pre-fill
  tomorrow's meadow, and **read once and cleared**, so nobody's sentence sits
  in storage longer than the walk between two pages.
- **THE SENTENCE, THE SPECIES AND THE HUE TRAVEL. NOTHING ELSE DOES.** Not
  the mood, the shaper, the moments or the photograph: those are the private
  garden's. Carrying the sentence without the flower was the alternative and
  it would have made the same gratitude grow as two different plants.
- **IT FILLS A BOX, IT DOES NOT SEND.** The field can be edited or emptied,
  the picker is still live on the carried species, the planting still takes
  the hold, and the once a day rule refuses exactly as before.
- **Verified end to end**: the note written, the field pre-filled at 19/100,
  `chosenSpecies` lavender and `chosenHue` 272 carried, the key cleared, and
  `shared.flowers` untouched.

## ONE ANONYMOUS ALIAS, AND IT WAS IN THE WRONG SCOPE TWICE

An anonymous flower is an alliterative adjective and its species, "Lovely
Lily", "Sunny Sunflower". The project was doing it two different ways in one
meadow: `anonAlias` for a real planter, and a second, shorter, NON alliterative
adjective list written beside the five demo flowers.

- **THE DUPLICATE EXISTED BECAUSE OF SCOPE.** `anonAlias` and `ANON_WORDS`
  were declared INSIDE `buildUI()`, so nothing in `draw()` could see them and
  calling it from the demos threw. One table and one function now, with an
  OPTIONAL `rng` argument: `Math.random` for a real planter, the demos' own
  seeded generator for the five, which have to keep their names all day.
- **MOVING IT NEXT TO `DEMO_COUNT` WAS NOT ENOUGH, and this is the part worth
  keeping.** The whole demo block lives INSIDE `draw()`, so a function
  declared beside `DEMO_COUNT` is declared inside the draw loop and is
  invisible to `buildUI`, which is where a REAL planter choosing anonymous
  calls it from. The symptom was the demos working perfectly, because they
  are in that same block, while the real path had silently lost its only
  copy. **Check which function a line is inside before calling a move to
  module scope done**: in this file the top level is not where the
  indentation suggests.
- Verified: `anonAlias` reachable globally, "Dainty Daisy", "Lilting
  Lavender", "Optimistic Orchid", "Hearty Hibiscus", and stable under a seed.

## SMALL CIRCLES: A GARDEN WITH THE PEOPLE YOU CHOOSE (v2)

Out of the expert interview at **48:14**: *"the idea of having this kind of a
smaller circle optional, keep it for yourself or share it communally, share it
with your circle, with your community that you choose... let them have this
garden together, bring friends"*, and the line the whole feature turns on,
**"not for the social validation, but just simply for the social blessing."**
She grounds it at 46:34 in Erikson's isolation versus intimacy, which is the
developmental question of this project's own age group, and at 47:54 in low
maintenance friendship. It was the one thing she argued FOR that the project
had no answer to: a gratitude could be private, or public to every stranger on
the internet that day, with nothing in between.

- **A CIRCLE IS A CODE, AND THAT IS THE WHOLE MECHANISM.** The room key is
  `garden-<date>-<code>` instead of `garden-<date>`. Everybody holding the
  code is in the circle.
- **THERE IS DELIBERATELY NO MEMBERSHIP TABLE**, and the reasoning is the one
  that keeps the public garden open: planting here takes no account on
  purpose, because being able to try the page in ten seconds is the point of
  it, and a circle you have to sign up for is a circle most people never make.
  A table would also mean a new Supabase step, a new set of policies, and a
  feature simply missing on any copy where the SQL has not been run. A code
  works today, on a static site, for somebody with no account.
- **WHAT THAT COSTS, SAID PLAINLY ON THE PAGE:** anybody given the code is in.
  It is a quiet room rather than a locked one. The copy says "only the people
  you give the code to", never "private", because the page must not imply a
  guarantee it cannot enforce. For real membership, the friends system in
  `garden-account.js` is already built and behind `FRIENDS_OFF`.
- **EVERYTHING ELSE FOLLOWED FOR FREE, and that is the sign the design is in
  the right place.** The once a day marker already stores `roomKey`, so a
  circle and the open garden are counted separately; `GardenSocial` is handed
  `roomKey` at the call site, so likes and comments land in their own bucket;
  the day snapshot is keyed the same way. **None of those three needed a
  line.**
- **THE DATE IS STILL IN THE KEY**, so a circle empties at midnight exactly
  like the open garden. A circle that accumulated for ever would be a feed,
  and the one thing this project has never been is a feed.
- **IT IS READ IN `preload`**, because p5 names the room before anything else
  runs, so the circle cannot be chosen from a card inside the sketch: it comes
  off the URL, which is also what makes a circle SHAREABLE. Choosing one from
  the landing card navigates.
- **THE CODE IS THREE WORDS, NOT A HASH.** "quiet-fern-moth" is a thing
  somebody can read down a phone to a friend in a cafe, which is how a circle
  actually gets made; a base64 string is a thing you have to copy and paste.
  20 by 20 by 20 is 8000 a day, and a collision only ever means two circles
  sharing a garden, which midnight clears. `cleanCode` sanitises anything that
  reaches the room key, since that string goes to somebody else's websocket
  server.
- **ARRIVING BY LINK IS JOINING.** Somebody handed a circle's link has plainly
  been invited, so this browser remembers its NAME and they never have to keep
  the message. "Join with a code" accepts a WHOLE LINK pasted in, because that
  is what people are actually sent.
- **TWO ACTIONS, AND THEN THE CIRCLES YOU ARE ALREADY IN.** The list was
  taken out once and is back, and both halves of that are worth keeping.
  - **WHY IT WENT:** a chip per remembered circle, and the first thing it
    produced was "what is quiet-fern-moth", a code somebody had joined once
    sitting on the first card of the page with no context, which reads as a
    bug rather than as a shortcut.
  - **WHY IT CAME BACK:** the absence was the bigger fault. Without it a
    circle could only be returned to by keeping the link, so somebody in a
    circle with three friends had to find a message from last week every
    day. A garden you have to dig a link out of to reach is not somewhere
    anybody goes daily, which is the one thing this project is asking for.
  - **WHAT WAS ACTUALLY WRONG WAS THE NAMING, NOT THE LIST.** A circle is
    shown by the name its owner gave it; joining with a code now asks for a
    name as a second prompt, cancellable to the code; and a circle arrived
    at by LINK is never interrogated on load, it carries a "Name this
    circle" chip that appears only while its name is still its code.
  - **THE ONE YOU ARE STANDING IN IS LEFT OUT OF THE LIST**, because the
    line above already says you are in it and a chip that reloads the page
    you are on is a dead control.
  - **LEAVING IS `forgetCircle` AND IT ONLY FORGETS.** It cannot remove
    anybody from a circle, because there is no membership to remove from;
    it takes the row off this browser. The confirm says so rather than
    saying "Leave", which would promise what the mechanism cannot do.
  - **IT IS A BROWSER NOTE, NOT A MEMBERSHIP TABLE**, like the once a day
    marker beside it. Clearing storage loses the list and nothing else: the
    circle is still there and the code still opens it, which is exactly
    what "anybody you give the code to is in" means.
  - Verified: three seeded circles render by name, an unnamed one renders
    as its code, the current circle is excluded, a chip navigates to
    `?circle=`, and the cross drops the row from both the card and
    `localStorage`.
- **NO DEMO FLOWERS IN A CIRCLE.** The five exist so a quiet PUBLIC day is not
  a field of grass; a circle of three friends opening their garden to find
  five strangers in it is the exact opposite of what a circle is for.
- **THE GARDEN ITSELF SAYS WHICH ONE IT IS**, in the daily note, because the
  meadow, the sky and the flowers are identical in both and with nothing in
  words somebody could plant in the wrong one without ever knowing there were
  two. In a circle that line also carries the way to hand the link on.
- **THE "WHAT SHARING MEANS" LINE CHANGES WITH IT**, and this is the one place
  where getting it wrong would be a lie: "anyone can read them" is true of the
  open garden and false of a circle, and a visitor who read it in a circle
  would either be needlessly frightened or would stop believing the line in
  the garden where it IS true.
- **STILL ON THE LANDING PAGE'S OWN COPY**: the shared garden card's small
  print says "Open to all", which is now true of the default and not of the
  whole page. That copy is measured and was left alone.

## THREE THINGS OUT OF THE EXPERT INTERVIEW (v2)

Viola Amelia, school counsellor, 30 October 2026. The transcript is rough
machine output from a mix of English and Indonesian; quote it by timecode.

- **A CLOSER WORD FOR THE FEELING (34:14 to 40:26).** Her argument is emotion
  granularity: *"you don't feel angry, you just feel annoyed"*, *"sad plus
  angry equals disappointment"*. `dayRatingOptions` was already eight
  feelings rather than a 1 to 5 rating, which is most of the way there; what
  was missing is the second word. `EMOTION_SHADES` gives each of the eight
  four closer ones, shown only once a feeling is picked, the way the picker
  shows its colour slider only once a flower is. **Tapping the chosen one
  clears it**, which is the rule every optional pick here follows.
  - **IT DOES NOT CHANGE WHICH FLOWER GROWS, deliberately.** The species is
    decided by the feeling and the shaper, and a shade that moved it would
    mean two people who felt the same thing got different flowers for
    choosing a different word for it, which punishes the precision this is
    asking for. The naming IS the value.
  - **THE CARD NO LONGER ADVANCES ITSELF, so Continue had to be revealed.**
    It is built `display:none` because the tap used to jump straight on; with
    the auto advance gone and nothing showing the button there was no way off
    that screen at all.
- **MOMENTS, NOT THE DAY (26:05 to 27:49).** *"I have a day with three bad
  moments"*, against overgeneralisation. Two copy changes and no code: the
  rating card asks "How did today feel, **on the whole**?", which is the
  difference between asking for a verdict and asking for a summary, and the
  free box asks for moments rather than "anything else", because a box
  labelled anything else invites the summary, which is the easiest thing to
  write.
- **THE LAST QUESTION ROTATES (31:33, 33:04).** She asked for *"one thing
  that you are proud of yourself today"* beside the gratitude one. The
  author's call was that it is the same SHAPE of question, so it is the same
  card with the words changed rather than a sixth screen: only the heading,
  the line and the placeholder move.
  - **PICKED BY THE DATE**, never at random, which is the fertilizer of the
    day's own rule: the same question all day for everybody and a reload is
    not a reroll. It is also the variety the dosage research asks for, since
    the same question every evening for a fortnight is what a gratitude
    practice goes stale on.
  - **WHAT WAS ASKED IS STORED WITH THE ANSWER, as `gladAsk`.** The history
    prints the ask above the writing, and an answer to "proud of" filed under
    the gratitude line would be a record of something nobody said. A day from
    before the rotation carries none and keeps the bare line it always had.
- **WHAT SHARING MEANS, SAID ONCE, ABOVE THE BUTTON (19:08).** *"Are you sure
  you want to share this to the communal space just like it is?"*
  - **A LINE AND NOT A SECOND GATE**, and that is the whole decision.
    Planting is already a HOLD, so a dialogue on top of it would be two walls
    in front of the one action the page exists for, and a dialogue everybody
    dismisses teaches nothing. What was missing is the FACT: the card showed
    the flower, the sentence and the name and never said in words that the
    three are about to be readable by strangers.
  - **THREE WORDINGS**, driven from `paintIdRow` like `syncNameRow`, because
    what is public differs in the three cases and `identity` starts null:
    telling somebody their name is going on it before they have been offered
    anonymous would be wrong in the one place this has to be right.
  - **IT IS A HOISTED `var` AND IT IS FILLED TWICE.** `paintIdRow` runs from
    `buildIdRow()` BEFORE this line executes, so `typeof` on a `const` there
    would throw (the `nameRowEl` trap again) and the one call it makes is
    skipped by the null guard. Without a second call at creation the note was
    built, laid out and left EMPTY, which is how it measured.
- **NOT BUILT, ON THE AUTHOR'S INSTRUCTION: the 119 help line and the
  disclaimer** (16:51 to 17:46). Asked for explicitly to be left out. Her
  call; it is recorded here so nobody adds it back by accident, and so it is
  on file that the expert recommended it.
- **SMALL CIRCLES ARE BUILT AND THIS NOTE USED TO SAY THEY WERE NOT.** It
  read "STILL OPEN: small circles, a garden shared with chosen friends
  (48:14)", which was written before they were built and was never updated,
  so this file carried a whole section describing the feature AND a line
  saying it was outstanding. **Checked in the running page rather than
  resolved on paper**: opening `?circle=quiet-fern-moth` gives
  `roomKey = garden-2026-11-26-quiet-fern-moth`, `circleCode` set, the code
  remembered in `gg_circles`, and the card titled with the code over "A
  circle. Only the people with this link plant here" with Copy the link,
  Today's open garden and Name this circle under it. See the small circles
  section above.
- **STILL OPEN from that interview**, and it is now one thing: the 14 day pre
  and post gratitude measure she wants instead of a single session (56:03).
  **`FRIENDS_OFF` is NOT that**, and it is worth separating: the friends
  system is real membership and is still behind that flag, while circles
  deliberately have no membership table at all.

## ENTER GOES ON (`v2/garden-enter.js`), v2 ONLY

**One module at the v2 root, used by every text field in both gardens.** Every
field in this project is a `<textarea>`, including the ones that want a word,
so Enter put a newline in a box nobody wanted one in and the only way forward
was to reach for the mouse. A reflection flow whose whole argument is that it
should not feel like a form was asking for a mouse at the end of every sentence.

- **SHIFT+ENTER STILL MAKES A NEW LINE**, so a paragraph is still possible and
  the key that does the obvious thing is the unmodified one. That is the
  convention every chat box has taught, which is the whole reason it is safe.
- **IT RUNS THE STEP'S OWN ACTION**, handed over at the call site, so the
  gating a card already does is honoured without the module knowing anything
  about it. A key that skipped a check the button enforces would be a second
  route through the flow with different rules. The gratitude card's Enter
  therefore leaves on an EMPTY box exactly as its button does, or the one
  optional question in the flow would quietly become required.
- **IT BLURS FIRST**, because on a phone the keyboard covers the bottom third
  and a card that changes underneath it leaves somebody reading through a
  keyboard they then have to dismiss by hand.
- **AN IME MID COMPOSITION IS IGNORED** (`isComposing`, `keyCode === 229`).
  Enter there is choosing a candidate, and a key that jumped the card out from
  under somebody typing in Chinese or Japanese would be unusable.
- **ENTER IN THE SHARED GARDEN'S NAME FIELD MOVES TO THE PLANT BUTTON, IT DOES
  NOT PLANT.** Every other Enter goes to a card a Back can undo; planting is
  the one gesture here that cannot be, and it was deliberately made a HOLD so
  it is felt rather than tapped. A key in a text field that put a flower in a
  public meadow would undo that whole argument. It uses `plantBtnEl`, the
  hoisted `var`, not the `const plantBtn` declared further down: the same
  temporal dead zone reason `nameRowEl` exists.

## A FIELD IS A WRITING SURFACE, AND THE FOCUS RULE HAD NEVER FIRED

Every box you type into was a white rectangle on a white card behind a pale
ring, so the one place on the screen asking for something was the quietest mark
on it. Both garden stylesheets end with a treatment that gives it a surface.

- **`textarea:focus { border-color: powderblue }` HAS NEVER ONCE FIRED, in
  either garden, for the whole life of this project.** `buildUI()` writes
  `border: 2px solid #bde0d6` INLINE on every field and inline beats a
  stylesheet on everything but `!important`, so a focused field has always
  looked exactly like an unfocused one. **Seventh control caught by that trap.**
  The colour it was reaching for, `powderblue`, is a stock CSS keyword that
  appears nowhere else in the palette; the ring is `#26a69a` now, which is the
  teal a chosen picker tile already wears.
- **THE HALO NEEDS NO `!important` AND THE BORDER DOES.** `box-shadow` is a
  property `buildUI()` never writes, so it wins unaided, the same device
  `.gg-hov` and the picker's hover lift use; the border has to be forced
  because the inline shorthand sets its colour. Measured: with the declarations
  applied the border computes `rgb(38,166,154)` against the inline
  `2px solid rgb(189,224,214)`.
- **A MEASUREMENT TRAP, AND IT COST A ROUND.** The browser pane's window is not
  focused, so **`:focus` never matches there** however the element is focused:
  `document.activeElement === el` is true while `el.matches(":focus")` is
  false. And the pane throttles `requestAnimationFrame`, **which is what drives
  CSS transitions**, so a transitioned property read in the pane can sit at its
  START value indefinitely and look like a rule that did not apply. Kill the
  transition and apply the declarations through a class to test them.

## FIVE DEMO FLOWERS: CHINESE INDONESIAN NAMES, AND A STEM PER ROW

- **THE NAMES ARE CHINDO GIVEN NAMES NOW**, which is who this is actually for.
  The first list was a scatter of short international names and read as a demo
  from nowhere; a meadow whose five strangers are plausibly the participant's
  own classmates is a very different first impression. Lower case on purpose:
  the field asks for "your name or nickname" and that is what people type.
- **THE STEM COMES OFF THE LAYER, and it used to be one flat range for all
  five.** `addFlower` has always given a back row flower a longer stem than a
  front row one, so the demos were the only flowers in the meadow standing the
  same height whatever row they were in. `DEMO_STEM` holds `addFlower`'s own
  bands. Verified: back 0.38, mid 0.32 and 0.29, front 0.16 and 0.19, five
  distinct names, five distinct gratitudes, `shared.flowers` holding 0 demos.

## THE SHARED GARDEN'S SPARKLES WERE GONE, AND IT WAS TWO FAULTS

The Garden Tips card has said the whole time that sparkles mark your bloom.

- **`isMyFlower` WAS SET IN ONE PLACE AND NEVER PUT BACK.** `addFlower` set it,
  and nothing restored it, so it survived exactly as long as the tab did:
  reload, or open the garden on a laptop having planted on a phone, and the
  sketch no longer knew which flower in the meadow was yours. **`claimMyFlower()`
  runs after every room copy** and takes two routes, because neither covers the
  other: a local note of the `createdIndex` written when you plant, which is
  the only thing that can find an ANONYMOUS flower whose `word` is an invented
  alias nobody could look up; and the NAME, for a flower planted under an
  account on another device this browser has no note of. Both are keyed by the
  room, so both expire with the garden, and **nothing goes into the room**:
  `createdIndex` is already public.
- **IT RUNS FROM `applyAccountUsername` TOO**, because the account arrives
  after the room does and that is a network race: at the moment of the room
  copy there may be no name to match on yet.
- **A DEMO CAN NEVER BE CLAIMED.** Verified: the index path, the name path, and
  a stored index of 900000 claiming nothing.
- **THE SPARKLES NO LONGER EXPIRE.** They faded out over 60 seconds from
  `plantedTime`, so the one mark saying which flower is yours was gone a minute
  after planting and could never come back. The personal garden has never
  expired its own (`isLatest`, alpha 1), so the shared one was the odd garden
  out as well as the broken one. The room is keyed by the date, so these go at
  midnight with the flower. **A reclaimed flower is given no `plantedTime`**,
  deliberately: it was not planted just now and the history could read that
  back.

## "PLANT YOURS" SITS UNDER THE LINE, NOT AT THE END OF IT

Beside the sentence it shared a row with it, so on any window narrow enough for
that line to wrap the button landed mid sentence; and a control at the end of a
line of prose reads as the last word of the prose, which is the exact fault the
underline had before it became a pill. `#daily-note` is a flex COLUMN with a
7px gap now, so the box grows downward into empty sky rather than upward into
the top of the window, which is why it is `min-height` and not `height`.
Measured: sentence 62 to 78, pill 85 to 111, centred to the pixel.

## THE BACK ROW IS THE TALLEST ROW (PERSONAL GARDEN), AND IT WAS THE SHORTEST

It ran 0.11 to 0.21 of the height against a front row of 0.13 to 0.23, so the
flowers furthest back were the stubbiest things in the garden and the depth was
carried entirely by `targetBaseY` lifting their feet. What that reads as is a
back row that has not grown. **A garden is not a photograph and these rows are
not a perspective: they are a stage, and on a stage the back stands taller so
nothing is hidden behind anything.**

- **THE LIMIT IS `minAllowedY`, NOT TASTE, AND THE TWO MUST BE READ TOGETHER.**
  A back flower's highest painted pixel is `0.76 - 0.17 (the lift) - stem -
  size`, and that ceiling scales the WHOLE garden down the moment anything
  crosses it. The band is 0.24 to 0.30 now, which tops out near 0.245, so the
  ceiling came down from 0.32 to **0.24**. Raise either and check the other, or
  every flower in the garden quietly shrinks the day somebody plants a ninth.
  0.24 is still clear of everything above it: the name sits at 18 on a laptop
  and its line runs to about 140 on a phone, against 195 at 0.24 of an 812 tall
  screen.
- **`STEM_FLOOR.back` MOVED WITH THE BAND**, 0.11 to 0.24, since it is that
  band's own lowest value.
- **Measured over 24 planted flowers**: front 0.181 average, mid 0.218, back
  0.269, highest painted top 0.289 of the height, and the garden is NOT scaled
  down.
- **The shared garden already did this correctly** and needed nothing: its own
  `addFlower` bands run front 0.16 to 0.24, mid 0.26 to 0.36, back 0.32 to
  0.42. Only its five demos were flat.

## THE HERO FOLLOWS THE CLOCK TOO, AND `tint` IS NOT `dark`

The landing page opens on `#b7e4e7 -> #e1f7f7 -> #fff9e3` and the gardens on
`#cfeef0 -> #f9ffff`, so handing the hero the garden palette would change what
it looks like AT NOON, which is the one rule the daylight module is built on.
The hero keeps its own day colours and is PULLED toward the garden's by a
second number.

- **`tint` IS HOW FAR THE SKY HAS MOVED FROM MIDDAY; `dark` IS HOW FAR THE
  LIGHT HAS DROPPED.** They are not the same and golden hour proves it:
  `dark` is 0.10 there while it is one of the most differently COLOURED hours
  of the day, so a hero blended by `dark` would have shown 10 percent of a
  sunset. `tint` runs 0 at noon, 0.16 morning, 0.80 golden, 0.85 dawn, 0.95
  dusk, 1 night.
- **THE THREE STOPS GO OUT AS CSS VARIABLES** (`--dl-hero0/1/2`, plus
  `--dl-cloud`), because the hero's sky is a CSS gradient rather than a
  canvas, and `.hero` uses them with its own colours as the FALLBACK so a
  page that fails to load the module gets the sky it always had. They are
  written on every recompute rather than on a phase change, or the gradient
  would step between phases while the gardens' canvas slid.
- **THE HERO'S COPY TURNS OVER WITH IT**, and it is the only copy on the page
  that has to: the hero is the one section whose ground is the sky rather
  than cream, so its eyebrow, title and subtitle are the only body text a
  night sky ever sits behind.
- **THE SUN KEEPS ITS SHAPE AND LOSES ITS COLOUR** rather than being swapped
  for a moon, which would mean a second drawing in the markup. Desaturated,
  brightened and brought to 44 percent it reads as a small pale disc with a
  faint halo, which is what a moon is at that size.
- **The hero's own meadow canvas and its eleven flowers follow too**, same
  uniform shrink and nod, so the meadow on the landing page and the meadow
  you plant in are shut at the same hour.

### THE NIGHT FOLD IS UNIFORM, because uneven scaling reads as SQUASHED

It was `scale(0.58, 0.86)` at full fold, on the reasoning that a closing
flower draws its petals in around the stem. Rendered, that is not what it
reads as, and the author's word for it was "squished": the eye knows the shape
of a daisy and sees it DISTORTED rather than shut. It is a uniform
`scale(0.70)` plus a 6 degree nod now, which cannot look squashed at all, and
the closing is carried by the bloom getting smaller on its stem and tipping
like a head. The rotate is about the bloom's own origin, which sits at the tip
of the stem. **All three copies, both gardens and the hero.**

## FIVE DEMO FLOWERS IN THE SHARED GARDEN, LOCAL ONLY (v2)

An empty meadow is a bad first impression and a worse interview: on a quiet
day the shared garden is a field of grass and somebody being shown the project
cannot see what it is for. `DEMO_COUNT` at the top of the draw loop is 5; set
it to 0 and they go away.

- **NOTHING WRITES THEM TO THE ROOM, AND THAT IS NOT NEGOTIABLE.**
  `shared.flowers` is a PUBLIC p5.party object that this copy and the frozen
  root both share, so five invented flowers pushed into it would appear in
  everybody's garden on that date, strangers' included, and could not be
  taken back out. They live in the local `flowers` array, are rebuilt per page
  load, and are invisible to `sharedPlantedToday`, which reads the room.
  Verified: `shared.flowers` holds 0 with five on screen.
- **SEEDED BY `todayStr()`**, so they are the same five all day and a
  different five tomorrow, which is the rule the room key already follows.
- **THE DIFF HAD TO LEARN ABOUT THEM, TWICE OVER.** `flowers.length !==
  shared.flowers.length` fired on EVERY frame once five extras were appended,
  re-copying the whole room sixty times a second; counting only the real ones
  fixed that and broke the empty case, where `0 !== 0` is false so the block
  never ran and the demos never appeared at all. Measured as `total: 0` on a
  garden that should have had five. It tests the real count AND whether the
  demos are missing.
- **THEY DRAW NAMES AND GRATITUDES WITHOUT REPLACEMENT.** Picking
  independently gave two flowers called "noor" and two people grateful for
  "warm laundry" in one meadow, which reads as a bug: five strangers do not
  share a name, and the band's whole argument is that everybody noticed
  something different.
- **THE ALIAS IS BUILT IN PLACE, NOT BY `anonAlias`.** That function and its
  `ANON_WORDS` are declared INSIDE `buildUI()`, so nothing in `draw()` can see
  them and calling it threw `anonAlias is not defined` on the first frame and
  took the sketch down. It also picks with `Math.random`, which would rename
  the five on every reload.
- **A DEMO IS FILED UNDER `roomKey + "-demo"` for the social panel**, since
  that keys a Supabase row on day plus created index and a like on an invented
  flower would otherwise write into the real day's bucket. `createdIndex`
  starts at 900000 so nothing matching on it can confuse a demo for a planted
  flower.
- **THE GRATITUDES ARE DELIBERATELY SMALL.** The project's whole argument is
  that what you noticed can be tiny, and five grand gratitudes in the meadow
  would quietly say the opposite to everybody who reads them.
- **SAY SO IN A USER TEST, or turn them off.** A participant who reads them
  will believe five strangers planted today.

## "PLANT YOURS" IS A PILL, NOT AN UNDERLINED WORD

In the browsing nudge it was `#1d6466` text with an underline inside a 13px
line, so the one thing to press on that screen was the quietest mark on it and
read as part of the sentence. It is a filled dark teal pill with cream text
now, which also solves the second problem: a dark teal word on the sky fails
outright after dark, where the rest of the note is handled by the `data-dark`
block, and a pill carries its own background at every hour.
`pointer-events:auto` is still load bearing, since `#daily-note` is
`pointer-events:none` so it cannot swallow a tap meant for a flower.

## THE FOOTER HEADINGS HAD NO AIR, AND `margin: 0` WAS WHY

**HISTORY: the folds are gone and so is the rule this describes.** It is kept
for the mechanism, which recurs: a rule that tightens a `summary` around its
own word wipes the margin its child was carrying, so the space has to move
onto the summary.

`.footer-col h4` sets `margin-bottom: 0.9rem` and `.footer-brand-logo` sets
`0.2rem`, and `.footer-fold > summary > h4, .footer-fold > summary >
.footer-brand-logo { margin: 0 }` wipes both. That rule is right, since it
keeps the summary's box tight around the word, so the space moved onto the
SUMMARY instead: `1rem` on desktop, `0.7rem` on a phone when open and `0` when
closed, where a closed fold has nothing under its heading and the gap would
only push the rule below it away.

## PLANTING IS HELD, NOT TAPPED (`v2/garden-hold.js`), v2 ONLY

**ONE MODULE AT THE v2 ROOT, used by both gardens' Plant buttons**, so the
gesture that puts a flower in the ground is the same gesture in both places.

- **WHY: Norton, Mochon & Ariely's IKEA effect**, *when labor leads to love*.
  The effort somebody puts into making a thing is itself what makes them value
  it, and planting was ONE TAP at the end of a flow that had just asked three
  questions: the least laboured moment in the whole thing, on the screen where
  the flower becomes theirs. It is also Hallnas & Redstrom's *slowness of
  appearance*: the one gesture that commits something should not be the
  quickest thing on screen.
- **900ms, AND IT IS NOT A TIME GATE.** About as long as a deliberate press
  and nowhere near long enough to be a chore. 1600 was tried and reads as the
  button being broken.
- **`arm` REPLACES THE CLICK HANDLER, IT DOES NOT ADD TO ONE.** p5's
  `mousePressed` is a `mousedown` listener, so leaving it bound would plant
  the flower at the START of the hold, which is the whole thing this replaces.
  Both call sites are guarded on the module, so a page that fails to load it
  still plants on a press rather than not at all.
- **THE KEYBOARD DOES NOT HOLD.** `click` with `detail === 0` is a keyboard
  activation and fires immediately. Holding Enter is not what any keyboard
  user expects and a gesture that cannot be performed without a pointer is an
  accessibility regression rather than a design. The pointer path ignores
  `click` entirely (`detail !== 0`), or every press would plant twice.
- **THE FILL IS A `::after`, AND IT HAS TO BE.** Both gardens build these
  buttons with p5.dom and set every colour inline, so a background written in
  a stylesheet would lose; an overlay child wins by being a different element.
  The label is wrapped in its own span at `z-index: 1` so the sweep passes
  BEHIND the words.
- **THE SHARED GARDEN'S `syncPlantBtn` GOES THROUGH `setLabel`, NEVER
  `html()`.** `html()` would replace the label span with a bare text node and
  the sweep would then paint over the text.
- **A SHORT PRESS NAMES THE GESTURE RATHER THAN FAILING SILENTLY.** It springs
  back and the label says "Hold it a moment" for 1100ms. A button that does
  nothing on a tap is a broken button; one that says what it wants is a button
  with a gesture. The button's resting label is "Hold to plant" for the same
  reason, so the first press is not the one that teaches it.
- **RELEASING SPRINGS BACK FASTER THAN IT FILLED**, 220ms against the fill's
  120ms per step. A fill that drains at the rate it filled reads as an
  animation playing backwards; a snap reads as letting go.
- **A TOUCH POINTER CALLS `preventDefault` ON `pointerdown`** and the button
  carries `touch-action: none`, or the hold is cancelled by the scroll the
  same finger starts.
- **Verified by dispatching real pointer events**: a 280ms press leaves
  `flowers.length` at 0 and the label at "Hold it a moment", then settles back
  to "Hold to plant"; a 1140ms press plants and moves to the garden. The
  `::after` resolves to `matrix(0.62, 0, 0, 1, 0, 0)` at `--hold: 0.62`.
  **Read that transform AFTER its 120ms transition**, or it reports the
  fallback 0 and looks like the variable is not reaching the pseudo element,
  which cost a round here.

## THE MASCOT (`v2/garden-mascot.js`), v2 ONLY

**A round butter BUTTERFLY with pale blue wings and a flower on each antenna,
drawn in code like everything else here.** It came from the author's own
sketches and is deliberately NOT a line for line transcription of them.

- **WHY IT LOST ITS OUTLINE, ITS TEXTURE AND ITS BLACK EYES.** The sketches
  carry a 3px dark brown keyline round every shape, a diagonal hatch over the
  body and the wings, and black dot eyes. **Nothing else in this project has
  any of the three.** All twelve species, the gardener and every icon are
  solid fills with no stroke, and they build depth by laying a second fill at
  a lower lightness over the first; the only stroked thing in the whole flower
  set is the orchid's horseshoe, which is recorded as the exception it is. An
  outlined mascot would be the one outlined object on the site.
- **WHAT IT TOOK FROM THE PROJECT INSTEAD**: the palette exactly; the STEM
  GREEN `hsl(140,52%,32%)` for the antennae rather than brown, which is what
  every stem in both gardens is drawn in; the five petal bloom the letter and
  the cursor already draw, so the thing on its head is this project's flower;
  and the four pointed sparkle from `drawNewestSparkles`, inner corners at
  0.35 of the radius.
- **IT IS CALLED HORTUS**, Latin for garden. It names the PLACE rather than
  the creature, which is why it beat the butterfly words: a mascot called
  Butterfly is a label, and this one is the garden itself come to meet you. It
  is one constant, `NAME` in `garden-guide.js`, read by the introduction and
  both aria-labels, so renaming it is one line.
- **THE BODY IS AN EGG, NOT AN ELLIPSE, and that is closer to the sketch.**
  What the author drew is narrower at the top and heavier at the bottom; a
  true ellipse is rounder and blander, and a disc has no direction, so the
  face floated in the middle of it with nothing to sit on. The widest point is
  at y 126, BELOW the middle, which is the whole of what makes it an egg
  rather than an ellipse. Half width runs about 40 at eye level and 46 at the
  cheeks, against the old flat 51, and the feet moved 168 to 171 with the new
  bottom edge at 167.
- **IT FLIES DOWN THE PAGE, ALTERNATING SIDES.** `spot` on each `SAYS` entry
  is `[side, bottom]` in the VIEWPORT, since the element is fixed. Alternating
  is what reads as travelling down a page rather than as a badge in a corner
  changing its words, and the heights vary so the path is not a straight
  zigzag.
  - **ON THE LEFT THE WHOLE COLUMN FLIPS**, bubble, notch, close cross and
    heart together. A panel right aligned over a figure on the left points its
    notch at empty air, which is the fault the landing band's own gardener
    bubble already records.
  - **THE LEFT EDGE IS THE SIDE NAV'S LANE AND THE CLEARANCE IS MEASURED.**
    That rail is 48px circles at `left: 14` above 1100px, CENTRED, so how far
    down the window its last button reaches depends on the window's own
    height: a hand tuned `bottom` that clears it at 900 sits on it at 1100.
    `moveTo` clamps the requested height against the rail's measured bottom,
    and falls back to the right edge if a spot cannot clear it at all.
  - **`offsetParent` IS NULL FOR A `position:fixed` ELEMENT, and that cost a
    round.** The first clamp tested `nav.offsetParent !== null` to decide
    whether the rail was on screen, which reports a perfectly visible fixed
    nav as hidden, so the clamp never fired and the sweep still found a
    `.side-nav-item` under the figure. Measure the RECT and read `display`.
  - **SWEPT AT EVERY SPOT** with `document.elementFromPoint`, every 8px over
    the whole box: all six clear at 1440 by 900, with the flower guide's
    clamping itself from 90 to 64. **Re-run that sweep if any spot moves.**
  - **A PHONE PINS IT** bottom right with `!important`, since 375 wide with a
    90px figure and a bubble beside it is the whole screen. `moveTo` returns
    early under 768, and a width change back over it re-applies the section's
    spot while a change under it CLEARS the inline anchors, or a left spot
    written on a laptop sits in the phone rule's way as dead inline style.
- **IT IS 140px, UP FROM 92, AND THE REASON IS THE MEADOW'S OWN BUTTERFLIES.**
  `garden-life.js` flies ambient butterflies across the hero at roughly the
  size the mascot was sitting at, so a butterfly mascot in the corner read as
  a third piece of scenery rather than as somebody talking to you. Half as
  large again is what separates a character from the life around it. 90 on a
  phone, up from 62.
- **IT BREATHES, FLAPS AND WATCHES THE POINTER, AND ALL OF IT IS CSS.** The
  figure is rebuilt as a STRING whenever the pose changes, so anything that
  moved every frame would mean regenerating the whole SVG sixty times a
  second. `garden-mascot.js` therefore emits two hooks that exist only for
  this, `gm-wings` and `gm-eyes`, and the guide drives them from a stylesheet.
  - **THE FLAP AND THE BREATH RUN AT 2.6s AND 3.4s**, deliberately unrelated,
    so they drift against each other instead of locking into one beat. Same
    rule the hero's flowers and the landing band's five gardeners follow:
    things that rise and fall together read as the page tilting rather than as
    several living things.
  - **`transform-box:view-box` IS WHAT MAKES `transform-origin` MEAN VIEWBOX
    UNITS.** Without it the origin is the element's own bounding box and the
    wings shear sideways instead of folding about the body.
  - **A CSS TRANSLATE IN px ON AN SVG CHILD IS IN USER UNITS**, so the gaze is
    written straight in viewBox numbers with no conversion.
  - **THE GAZE IS MEASURED FROM THE EYES, NOT THE FIGURE'S CENTRE.** They sit
    at y 112 of a 200 unit box, well above the middle, and measured from the
    centre the eyes looked down at everything. It is capped at 2.6 units,
    about half an eye's width, and eased in over the first 260 pixels so a
    pointer right beside it does not slam them to full deflection. Vertical
    travel is 0.75 of horizontal, because a face has less room up and down.
  - **One passive document listener**, and it writes a transform only when the
    eyes have moved a tenth of a unit, so a pointer crossing the page does not
    set a style sixty times a second for a picture that has not changed. A
    touch pointer is ignored: a finger is not a gaze.
- **A TAP DOES SOMETHING VISIBLE NOW.** It only repeated the line, and if the
  bubble was already up that is a press with no answer at all, which is most
  of what "not that interactive" meant. It beams and throws the project's four
  pointed sparkle for 1400ms, which is the `planted` pose, then settles back
  to the section's. That is deliberately SHORTER than the bubble's 7000ms
  hold, so the face settles while the words are still readable rather than
  everything going quiet at once.
- **IT SAYS ITS NAME ONCE, EVER.** A character that introduces itself every
  visit is one that has not remembered you, which is the opposite of what a
  companion is for. The introduction rides on the FRONT of the day's
  fertilizer line rather than taking a bubble of its own, because two bubbles
  the moment somebody arrives is the crowding the letter already waits to
  avoid. `gg_met_hortus` in **`localStorage`**, for the same reason the letter
  uses it: meeting somebody is not a thing that happens again next week. The
  put-away flag stays in `sessionStorage`, because that IS about this visit.
- **THE WINGS ARE THE AMBIENT BUTTERFLIES', and that was a gap worth closing.**
  `garden-life.js` is the one other place this project draws a butterfly, and
  its ambient ones carry two things the mascot did not: a thin darker keyline
  at `lineWidth` 0.09 of their own size, and ONE pale spot per wing at alpha
  0.55, with the note that at that size a pattern is mud but a single lighter
  mark is what stops a wing reading as a flat petal. Both are true here and a
  mascot built differently from the butterflies flying past it is the odd one
  out. The mascot's stroke is 2.6 against a 200 unit box, which is the same
  weight scaled up.
- **THE EDGE BELONGS TO THE WINGS AND NOT TO THE BODY.** That is where this
  project puts a stroke; the flowers, the gardener and the mascot's own body
  are solid fills and stay that way.
- **A HEAD PAT IS A WINK AND A HEART, AND IT IS NOT INVENTED HERE.**
  `AvatarDraw.patFx` already decides what a pat looks like everywhere else:
  one eye winks, the smile widens, and a heart rises out of the crown, and the
  gardener takes it in both gardens and in the studio. Hortus takes the same,
  at the same 1100ms, so there is one grammar for "you touched me". The wink
  is an ARC rather than a dash, which is that module's own note: a flat line
  is a closed eye on a sleeping face.
  - **THE HEART IS A SEPARATE ELEMENT, NOT PART OF THE FIGURE.** Inside the
    SVG it would be redrawn with the pose and its animation would restart from
    wherever the string rebuild left it; outside, a second pat throws the old
    one away and starts a new one cleanly.
  - **It leaves the TOP OF THE HEAD**, never the face, because the antennae
    and their flowers are up there and anything rising from the face would be
    rising out of the flower. `AvatarDraw` records the same reasoning.
- **A NOSE AND TWO HANDS.** The nose is a rounded triangle, point down, drawn
  as a three point path STROKED IN ITS OWN FILL with a round join, which is
  what rounds the corners; three quadratic curves would do the same and take
  three times the numbers. It is coral, warmer than the cheek and darker than
  both, so it is the one warm mark on the face, and it sits y 117 to 123
  against a mouth starting at 125. **Any new mouth has to respect that 2px
  gap** or the face gains a blob.
- **THE HANDS SIT ACROSS THE SILHOUETTE'S EDGE, half in and half out.** The
  body's half width at y 140 is about 44, so its edge is at 56 and 144 and a
  hand centred at 54 and 146 straddles it. Wholly outside they read as two
  beads floating beside the figure; wholly inside they are a mark on the
  belly. Drawn after the body and before the face, in `bodyLow`.
- **RUBBING ITS HEAD PATS IT, and the test is DIRECTION CHANGES.** A distance
  or a dwell test cannot tell a rub from crossing the figure on the way
  somewhere else: 300px straight across it is a lot of travel and not a rub,
  where three reversals in under a second is nothing else. **Three, not two**:
  two fire on an ordinary wobble of the hand while reading the bubble, which
  pats it at random. The count resets after 700ms with no reversal so a slow
  browse never accumulates one, and it cools down for the pat's own 1100ms or
  a rub that carries on re-fires `react` every few frames and the wink never
  finishes.
- **THE NOSE POINTS UP.** It pointed down first and read as a BEAK: a
  downward triangle on a round face is the one shape the eye finds a bird in.
- **THE ROUNDING IS THE STROKE WIDTH, so the path has to SHRINK as the stroke
  grows** or the nose gets bigger rather than softer. At `stroke-width` 3.4
  the drawn triangle is 6.2 by 4.8 and the finished mark is about 9 by 8,
  which is what the 7 by 5.5 shape at 2.2 came to.
- **A PAT IS EXPORTED, NOT WRITTEN TWICE.** `GardenGuide.patHost(host, px,
  backTo)` gives any element that draws a Hortus the same wink, the same
  heart and the same 1100ms. The Fertilizer band uses it.
  - **The band's figure took no pointer events at first**, on the argument
    that two tappable Hortuses is two characters. **That objection died when
    the companion learned to hush itself on that band**: there is only one of
    them on screen there, so the one you can see is the one you can touch.
    Verified with `document.elementFromPoint`, which returns the figure's own
    path.
  - **The heart has an `is-here` variant** that centres it on its host and
    leaves from the host's upper third, since the column's own position is
    tuned to the column.
- **ONE BODY, FIVE FACES.** `POSES` holds welcome, listen, hard, planted and
  bye, and only the face and the wing scale change between them. Five whole
  drawings is how five expressions drift into five characters.
- **DEPTH BY LIGHTNESS NEEDS A STEP PER PART, which the feet proved TWICE.**
  Drawn in `bodyLow` they were the body's own bottom shading exactly and
  disappeared into it, so they went to a third step, `#e7bf43`. That step
  separates on a 360px inspection render and does NOT at the sizes he is
  drawn, 140 on the landing page and 90 on a phone, where the belly dome and
  the feet read as one gold mass with two bumps on it. They are a FOURTH
  step, `#d9ab2f`. **Two parts on the same step are one part, and a step is
  only real at the size the thing is DRAWN rather than the size it is
  inspected at.**
- **THE FEET HAVE TO CLEAR THE BODY.** Its lowest pixel is 117+49=166 as an
  ellipse and 167 as an egg, so feet centred at 161 showed two pixels of
  themselves. They are at 172.
- **HE HAS NO LEGS, SO THE STANCE IS THE ONLY THING THAT CAN SAY FEET.** They
  were `rx 12` at cx 85 and 115, which is 30 apart on a body 92 wide with a
  SIX UNIT GAP between them, both tucked well inside the silhouette: a pigeon
  stance, and two lozenges almost touching under a round belly read as a
  pedestal rather than as feet. They are `rx 10, ry 6.5` at **78 and 122**,
  44 apart, which puts each one under the body's own widest point, each
  turned **12 degrees OUTWARD**, which is what makes a flat oval read as a
  foot seen from the front rather than a shoe seen from above. Toes turned IN
  read as shy.
  - **NO LEGS WERE ADDED, and a stub was drawn and refused.** It reads as a
    doll's joint, and the two hands are the same lozenge with nothing holding
    them on either, so a leg on the feet alone would leave the hands as the
    odd pair. The lightness step above is what separates all four.
- **IT IS A BUTTERFLY, NOT A BEE, AND THE WINGS ARE THE ONLY THING THAT SAYS
  SO.** This was got wrong twice and both failures are worth keeping.
  - **ELLIPSES MADE A BEE.** Four of them at `cy 98` and `cy 137`, with the
    upper pair's top edge at y 73 against a body whose own top is 68, so no
    wing ever rose above the shoulder and both sat tight against the flanks.
    Small wings held low IS a bee. A butterfly's wings are larger than its
    body and the upper pair clears the shoulder, and that is what the eye
    reads before it reads the face, the antennae or anything else.
  - **THE FIRST PATHS CAME OUT SMALLER THAN THE ELLIPSES THEY REPLACED**,
    because **a bezier falls well short of its control points**. Written to
    controls at x 188 the curve actually topped out near 180, where the old
    ellipse reached 195. **This project has now been caught by that three
    times**: the basket's handle, the hair's side parting, and here. Aim a
    curve by the shape it draws, never by the numbers that steer it, and
    MEASURE the result.
  - **THE FIGURES THAT HOLD, read back off the rendered path**: the upper wing
    spans y 42 to 117 and reaches x 191, against a body that tops out at 68
    and reaches 151. So it clears the shoulder by 26 and the flank by 40.
  - **ONE SIDE IS DRAWN AND MIRRORED** by `translate(200,0) scale(-1,1)` about
    x=100, never written out twice, or the two halves drift.
  - **THE WINGS GO DOWN FIRST**, before the antennae and the body, so both of
    those pass in front of them.
- **THE HARD DAY MOUTH IS NOT A FROWN.** A small line with the faintest dip
  reads as concern; a drawn frown reads as sulking, which is the wrong thing
  to say to somebody having a hard day.
- **CHECKED ON ALL FOUR GROUNDS IT CAN STAND ON** (cream, pale sky, the dark
  teal band and the meadow's grass) and at 200, 120, 84, 56 and 40px. It holds
  to 56 comfortably and still reads at 40.

## HORTUS IS IN THE GARDENS TOO (v2 ONLY)

**One file, two modes.** `data-guide` on `garden-guide.js`'s own script tag,
the way `garden-music.js` is handed a mood: `page` is the landing page,
driven by scrolling past sections, and `personal` and `shared` are the
gardens, driven by the STEP the sketch is on.

- **IT IS THE SAME FILE RATHER THAN A SECOND ONE** because Hortus has to be
  ONE character. The name, the introduction, the pat, the gaze, the
  breathing, the flap and the bubble are identical, and a second copy of them
  would drift within a session, which is the fault this project already pays
  for in seven places. What differs is a table of lines and what drives it,
  which is about thirty lines.
- **THE SKETCH DRIVES IT: `GardenGuide.step(s)` from its own `showStep`**, one
  line in each garden. Polling a global was the alternative and it is worse:
  `step` is a `let` in a classic script, so it is reachable but only by a bare
  reference, and a poll can always be a frame behind what is on screen.
- **AN UNKNOWN STEP HUSHES RATHER THAN THROWING**, so a step added to either
  sketch later simply gets no line until somebody writes one.
- **IT ARRIVES SILENT IN A GARDEN and waits for the first `step()`.** Speaking
  on boot would put a line up before the sketch has decided which screen the
  visitor is on: somebody who has already planted today goes straight to the
  garden, which is a hushed screen, and a greeting there is a companion
  talking over the thing it just hushed itself for.
- **THE GARDEN ITSELF IS HUSHED, in both.** You came to look at it, and a
  character talking over the thing you came for is the one behaviour that
  would make anybody close it.
- **THE LINES ARE NOT INSTRUCTIONS.** Every card already says what to do in
  its own heading, and a companion repeating it is a second voice saying the
  same thing. What these say is that whatever you put is allowed, which is
  the thing a card cannot say about itself without sounding anxious.
- **THERE IS NOWHERE TO FLY TO IN A GARDEN, so `moveTo` returns early.** All
  four corners are spoken for: Home top left, the four round icons top right,
  the Garden Tips card bottom left and the account or friends button bottom
  right. It holds one place, bottom right at **84**, which clears that button
  (38px tall at bottom 20, so it owns up to 58) with 26 to spare. 72 on a
  phone. Swept with `document.elementFromPoint`: nothing clickable under it.
- **THE INTRODUCTION IS SITE WIDE, NOT PAGE WIDE.** `gg_met_hortus` is one key
  for the whole project, so somebody who arrives straight at a garden still
  meets it, and somebody who met it on the landing page is not introduced
  twice.
- **IT IS MARKED AS MET ONLY ONCE IT HAS BEEN ON SCREEN FOR TWO SECONDS, and
  that is a bug fixed rather than caution.** Marking it at the moment the line
  is composed loses the greeting to any step that is immediately superseded:
  **the personal garden calls `showStep` more than once while it boots**, so
  the introduction was said and replaced inside 400ms and the only trace left
  was `gg_met_hortus` sitting at 1. Measured exactly that way. The timer is
  restarted by every later line, so the greeting rides whichever line is
  actually on screen once things settle.

## SIX SMALL v2 FIXES, AND WHAT EACH ONE WAS

- **THE WHOLE FACE RIDES IN `gm-eyes` NOW, CHEEKS AND NOSE INCLUDED.** The
  gaze is a transform on that group and only the eyes were in it, so at full
  deflection the eyes had moved and the nose had not: the face came apart
  rather than glancing. The group keeps its name because the guide's
  stylesheet and `aimEyes` both select it. `p.extra`, the sparkles and the
  heart, stays outside.
- **`GardenGuide.rubToPat(el, fire)` IS EXPORTED**, so the band's Hortus takes
  the same three reversal rub as the companion rather than a second copy of
  the test. The companion now calls it on itself too; there is one
  implementation.
- **THE BAND IS A COLUMN AT EVERY WIDTH: title, Hortus, then the day's line.**
  Side by side the words were already level with the thing you were patting,
  so the pat uncovered nothing. The figure is the middle of the band and the
  line comes out from under it. The wrapping row is gone, and with it every
  `width: 100%` that row needed and the phone block's `order: -1`.
- **THE PERSONAL PICKER'S TILES HAD NO HOVER AT ALL, AND `.gg-tile:hover` IS
  WHY.** That rule exists in `personal-garden-style.css` and sets exactly one
  property, `border`, which is the one property `buildUI()` writes INLINE on
  every tile. Inline beats a stylesheet rule without `!important`, so the
  hover has never once fired on the flower picker. **Fourth control in this
  project caught by that.**
  - **THE FIX IS NOT `!important` ON THE BORDER.** The JS also uses the border
    to mark the CHOSEN tile, teal `#26a69a` against the others' `#bde0d6`, so
    a hover forced over it would paint out the selection.
  - **A LIFT AND A DEEPER SHADOW NEED NOTHING**, because neither `transform`
    nor `box-shadow` is set inline. Same device as `.gg-hov`: pick a property
    the JS does not write and it cannot be beaten. Scoped `#pick-wrap` so the
    other `.gg-tile` screens keep what they had, and added to the
    `(hover: none)` list with the rest. Measured: the tile's top goes 309.5 to
    306.5 on hover and the inline border is untouched.
- **THE PERSONAL PICKER SHOWS NO MEANINGS.** Picking the flower first is
  picking by SHAPE; eight definitions on that grid led the choice, which is
  the write-first path's job and the thing this fork is an alternative to. The
  sub line says so. **The shared garden's picker keeps its meanings**, because
  there the meaning IS the choice.
- **THE CAMERA NO LONGER WAITS FOR A FLOWER, in both gardens.** It was gated
  on `hasFlower` with the tips card and the logo, which left slot 154 of the
  corner row empty on an unplanted garden: three icons and a gap. An empty
  meadow is still a picture of your garden.
- **NOTHING IS CHOSEN IN "Who is this from?" UNTIL SOMEBODY CHOOSES.**
  `identity` starts `null`, so no button is lit and the name field is shut.
  It defaulted to `"name"`, which opened that field on arrival and asked for a
  name before anybody had said they wanted one on the flower. **This reverses
  the note under "Who a flower is from" above**, which argued name-by-default
  so that touching nothing gave the garden you always had; the author asked
  for the field to appear only on an explicit choice, and a privacy question
  that answers itself is not a question. The cost is one tap: Plant is
  disabled and reads "Choose how to sign it" until then, and `syncPlantBtn`
  is guarded on a hoisted `var` for the same temporal dead zone reason
  `nameRowEl` is. The plant handler also checks for a NAME when the choice is
  "My name" and nobody is signed in, since the old username step carried that
  check and is no longer on the way here.

## THE FIRST VISIT IS A TOUR, AND HORTUS STANDS BESIDE THE CARD

- **A SIX STEP TOUR ON THE FIRST VISIT, `gg_tour_done` in `localStorage`.**
  The ambient one line per section is a companion keeping you company; it
  never says how any of this works, and the letter cannot, since the letter's
  whole job is the one thing that is NOT on the page. The tour scrolls to each
  section in turn and says what that part is for.
  - **IT WAITS FOR THE BUTTON rather than running on a timer**, so there is no
    hold timer on a tour line at all. A tour that advances itself is a
    slideshow you are chasing.
  - **IT REPLACES THE FIRST AMBIENT LINE, and the greeting with it.** Its own
    step one is the hello, so `meet()` is marked when it starts; otherwise
    Hortus would say hello and then say hello again.
  - **THE OBSERVER IS NOT STARTED UNTIL IT ENDS**, and `say()` returns early
    while `tourAt >= 0`, because a tap on the figure also reaches `say` and
    would drop somebody out of step three into an ambient line with no Next
    under it. `endTour` calls `watch()`, whose observer fires immediately with
    whatever is intersecting, so the first ambient line arrives on its own and
    must NOT be re-said or the same sentence prints twice.
  - **SKIPPING AND THE CORNER CROSS BOTH END IT FOR GOOD.** Offering it again
    to somebody who dismissed it is the nagging this project avoids.
  - **THE SPOTS ARE `SAYS`' OWN**, so the figure lands where an ordinary scroll
    past would put it. The band's `quiet` is deliberately IGNORED on the tour:
    there is a line to say about that band, and its own figure is the thing
    being pointed at.
  - **STEP ONE IS CENTRE STAGE, big and in the middle, and then it flies off.**
    An introduction delivered from the bottom right corner is a notification.
    Every other step points at a SECTION, so it belongs beside that section;
    this one points at Hortus, so it belongs where you are looking. The figure
    goes to **210px from 140** (140 from 90 on a phone) and the column goes to
    the middle, and the flight out to the corner on Next is what makes it read
    as a character leaving rather than as a panel moving.
  - **IT IS `left:0;right:0` WITH `align-items:center`, NEVER A TRANSFORM.**
    The column is what the heart is positioned from and a transformed ancestor
    would drag the heart with it and become the containing block for anything
    fixed inside, which is a trap this project has recorded twice. Stretching
    the column across the viewport costs nothing and keeps the `left`/`right`
    transition, so the flight still animates.
  - **THE COLUMN TURNS OVER ON THE STAGE: figure on top, bubble underneath**,
    which is the reverse of the corner, and the hero forced it. Measured at
    1440 by 900 the hero's copy runs y 173 to 417 and the meadow starts at
    590, so the clear band is 173px against a column of 328 and SOMETHING is
    going to be covered. Figure first puts the big cheerful thing across the
    headline and the pale bubble over the subtitle, rather than the other way
    round. The notch moves to the top with it, centred, so it points at the
    head.
  - **IT SITS AT 0.42 OF THE FREE SPACE, AND NOTE WHICH WAY THAT GOES.** The
    value is a `bottom`, so a LARGER fraction LIFTS the column. Written as
    0.46 first, aiming to sit slightly high, which measured the column's
    middle at 473 against a window middle of 450: 23px the wrong way.
  - **THERE IS A VEIL AND A SCROLL LOCK ON STEP ONE, AND THIS REVERSES WHAT
    WAS WRITTEN HERE.** The note read: NO VEIL, because the letter already
    dims the page on a first visit and a second dimmed card in a row reads as
    a stack of modals rather than as somebody saying hello. The author
    overruled it, and the fault it fixes is real: the introduction sat over a
    page that could still be scrolled, so somebody could be half a screen
    away before Hortus had finished saying hello, with a fixed figure
    following them down and the words in it no longer about anything.
    **Step one only**, since every later step has to scroll to its section.
  - **`backdrop-filter: blur(7px)` OVER A TINT, WITH A DARKER TINT AS THE
    FALLBACK.** Where the blur is unsupported the colour alone still
    separates the figure, so the veil never fails open; where it is supported
    the page stays legible as a place rather than going to a black sheet,
    which is the difference between an introduction and an error dialog.
  - **z-index 9400 FOR THE VEIL AND 9450 FOR THE COLUMN, measured against
    what is actually on the page.** At its usual 240 the column is under the
    music button at 260 and far under the SIDE NAV at 9000, so both would
    have stood on top of the veil and stayed pressable, and a rail of section
    links is exactly the escape this is meant to close. 9500 is the letter's
    and must always win.
  - **THE VEIL IS INERT: a tap on it does NOT dismiss.** The point is that
    the visitor makes a choice, and Skip is in the bubble to be made.
  - **`overflow:hidden` ON BOTH `html` AND `body`**, plus `overscroll-behavior`
    and a cancelled `touchmove` on the veil itself. html alone is enough in
    most browsers and not in some mobile ones. **`overflow:hidden` only stops
    the USER**: `window.scrollTo` still moves the page, which is why the lock
    has to be tested with a real wheel event rather than from the console.
    Tested that way, six wheel ticks leave `scrollY` at 0.
  - **STEP ONE SCROLLS TO THE TOP BEFORE LOCKING.** It never scrolled, on the
    argument that its own section is the top of the page. True on arrival and
    false after the letter, which can be read for as long as somebody likes
    while they scroll; locking them wherever they stopped would freeze them
    halfway down a section with a greeting over it.
  - **`putAway` HAS TO CALL `stage(false)`, AND FORGETTING IT BRICKED THE
    PAGE.** The corner cross does not go through `endTour`, so with the veil
    added it hid Hortus and left a blurred, unscrollable sheet over the site
    with nothing on it to dismiss: the visitor's own "not now" locked them
    out of the page entirely. **Any new path that ends the tour has to come
    off the stage.**
  - **THE PHONE STAGE BEATS THE PHONE PIN ON SPECIFICITY, NOT ON ORDER.** The
    `(max-width:768px)` block pins the column bottom right with `!important`,
    so the stage rule carries `!important` too and wins only because
    `#gg-guide[data-stage='1']` is one id and one attribute against a bare id.
    Its vertical is a flat `18vh` rather than the measured centring, since the
    column is most of a phone screen tall and there is nothing to centre it
    in. Measured at 390 by 844: centred to the pixel, nothing covered at all,
    no sideways scroll. It reads BETTER than the laptop one.
  - **`endTour` HAS TO CALL `stage(false)`.** `moveTo` writes left, right and
    bottom but nothing else clears the attribute, so somebody who skips on
    step one would leave a 210px Hortus standing in the middle of the page and
    `setPose` would go on reading the big size off it.
  - **THE RESIZE HANDLER NEEDS A `tourAt === 0` BRANCH**, or a window dragged
    while the stage is up falls through to `moveTo(SAYS[current].spot)` and
    the figure is sent to the corner mid-introduction.
- **IN A GARDEN IT STANDS BESIDE THE CARD, NOT IN THE CORNER.** Every garden
  screen is one card in the middle of the scene, and a companion answering it
  from the bottom right was a long way from the thing it was answering.
  - **IT GOES TO THE RIGHT OF THE CARD AND THE COLUMN FLIPS LEFT**, so the
    bubble opens away from the card rather than over the words it is about.
  - **`data-perched` EXISTS BECAUSE THE CORNER RULE CARRIES `!important`.**
    That rule is scoped `#gg-guide:not([data-perched])` now; unscoped, an
    `!important` declaration beats the inline position and the figure could
    never move. It is the FALLBACK: no card on screen, a window under 900, or
    no room for the bubble, and it goes back to the corner.
  - **MEASURED FOUR TIMES: now, next frame, 140ms and 460ms.** A card's WIDTH
    is not settled when it is shown, and `step()` is called from the sketch's
    own `showStep` so the old card may still be up. Measured before this: the
    garden step kept the fork card's perch, the picker's card ended 4px PAST
    the figure, and "why that one" left a 56px gap. After: every step in both
    gardens sits 26px clear with the bottoms level, and the garden itself
    falls back to the corner.
  - Swept with `document.elementFromPoint` over the whole perched column at
    1280: nothing clickable underneath.
- **`.gg-hov` GIVES EVERY `gbtn` BUTTON A HOVER**, which the fork's two
  choices and every Back in the personal garden did not have. They are built
  by p5.dom with inline colours, so `.gg-btn:hover` could not reach them;
  adding that class instead would have dragged its
  `background: mediumturquoise !important` along and repainted every card
  button. The lift is `.gg-btn`'s own 1.03 and the colour step is a
  `filter: brightness`, which is colour agnostic, so one class serves the
  teal primary and the grey secondary. It is in the `(hover:none)` block with
  the rest.

## THE SECTION ORDER MOVED (v2): THE FERTILIZER BAND IS SECOND

`home, wisdom, about, gardens, flowers, start`. The band is something to read
BEFORE reflecting, so it sits straight after the hero rather than fifth, and
somebody who only reads the top of the page still gets it. It is also what a
dark teal band is best at: one short stop between two long cream ones.

**MOVING OR CUTTING A SECTION IS SIX EDITS THAT MUST ALL AGREE, AND THE SIXTH
WAS FOUND THE HARD WAY.** `garden-guide.js` keys BOTH `TOUR` and `SAYS` on
section ids, so a section that goes leaves a tour step pointing at nothing and
an ambient line that can never fire. **`tourGo` guards its scroll with
`if (sec && i > 0)`, so it does not throw**: the step shows its line while the
page sits still at the PREVIOUS step's section, which is worse than a crash
because only walking the whole tour finds it. It sat that way for two commits
after About was cut. The five below are still the five; this is the one that
is easy to forget because it is in another file.

**MOVING A SECTION IS FIVE EDITS THAT MUST ALL AGREE**, and the old note said
four. The fifth is the sparkle list.

1. the markup
2. the `.side-nav-item` order and its `data-section`
3. the `sectionIds` array that drives the scroll spy
4. **the three CURVE COLOURS**, since every curve is painted in the colour of
   the section ABOVE it, so moving one section changes its own curve and its
   new neighbour's: `.wisdom::before` cream to **grass**, `.about::before`
   grass to **dark teal**, `.cta::before` dark teal to **cream**. The other
   two are untouched because their neighbours did not move. Get one wrong and
   a section wears a roll in a colour that appears nowhere near it.
5. **the `SECTIONS` array in `index.html`** that builds the per section
   sparkle canvases, which is in document order and carries a dark/light flag
   per section.

- **THE BAND NEEDED A REAL `section-title`.** The wiggle is a SELECTOR,
  `[data-wiggle], .section-title em`, so a section with no title is the one
  section whose heading never springs. Measured across all five: this was the
  only one with no `.section-title` and so the only one with no wiggling word.
  A heading also gives it the shape every other section has, an eyebrow over
  a title, rather than a label floating over a sentence.
- **"Swipe to see more" IS GONE FROM THE BAND, AND IT WAS A LIE.** That hint
  is a phone only `::after` written for `.tips-grid`, which was a horizontal
  scroller of three cards; the band replaced that grid, so the hint sat under
  one centred sentence promising something to swipe to that was not there.
  **`.about::after` keeps its copy and that one is honest**: `.about-right`
  really is `overflow-x: auto` with scroll snapping on a phone, measured at
  899 of scroll width against 274 of client width. **Check that the thing
  actually scrolls before writing a hint saying it does.**
- **`flex-basis` IS ALONG THE MAIN AXIS, and the phone block changes the
  axis.** `.today-line` carries `flex: 1 1 320px` so it shares the desktop
  row with the figure; the moment the mobile block turns `.today-inner` into
  a COLUMN that 320px becomes a HEIGHT. Measured: a 48 character sentence
  rendering 320px tall and the band at 957px on a 780 screen, a screen and a
  quarter for one line. `flex: 0 0 auto` in the phone block is the whole fix,
  and it brought the band to 737 with the line at 99.
- **EVERYTHING FULL WIDTH IN `.today-inner` HAS TO SAY `width: 100%`**, since
  it is a wrapping flex ROW: the new title did not, and sat to the LEFT of
  the day's line on the same row rather than above it.

## THE FERTILIZER OF THE DAY IS A BAND, AND IT REPLACED THE TIPS (v2 ONLY)

`#wisdom` keeps its id, its dark teal ground, its curve and its side nav
entry; only what stands on it changed, and its nav LABEL went from Tips to
Today. **Renaming the section would have meant four edits that all have to
agree** (the markup, the nav item, `sectionIds` and the styles), and there
was nothing to gain from it.

- **THE TIPS WERE NOT REDUNDANT, THEY WERE GENERIC.** "One practice, two
  places" says what the site IS; this band said something about the PRACTICE,
  which nothing else on the page does. What was wrong is that all three tips
  could have sat on any gratitude app ever made.
- **AND THE FERTILIZER HAD NOWHERE TO LIVE.** It was a line in Hortus's
  bubble, which can be dismissed, is skipped on a second visit and is off on
  a touch screen, so the one feature the after version is being tested for
  could be missed entirely. A band is somewhere nobody can close.
- **THE BAND READS `GardenGuide.fertilizer()`**, never a second copy of the
  lines, so the band and the bubble can never show different days. **That is
  why the `GardenMascot` guard moved out of the top of `garden-guide.js` and
  into `boot()`**: returning early left the export unmade whenever the drawing
  was missing, and the LIST does not need a mascot, only the figure does.
- **ONE LINE AND NOTHING ELSE on the band.** A band holding a single sentence
  is what makes that sentence worth stopping for; anything beside it and the
  eye starts comparing rather than reading. It is sized like a section title,
  not like body copy.
- **THE COMPANION STANDS DOWN ON ITS OWN BAND, and that was a fault caught by
  looking.** The band carries its own Hortus and its own line, so with the
  floating one up there were TWO of the same character on screen at once a
  few hundred pixels apart, saying different things. `quiet: true` on the
  `SAYS` entry hides the column for that section and shows it again on the
  next. It is NOT `putAway`, which is the visitor's decision and survives the
  visit; this is the guide getting out of its own way.
- **HUSHED IS A FADE, NOT A DISPLAY CHANGE**, so the column keeps its box and
  the flight back in animates from where it stood. `pointer-events:none` is
  what stops an invisible Hortus swallowing a tap on the band behind it.
- **`!important` ON THE HUSHED OPACITY, AND IT IS ORDER RATHER THAN
  SPECIFICITY.** `#gg-guide[data-in='1']{opacity:1}` is declared further down
  the same CSS string at identical weight, one id and one attribute, so the
  later rule won and the first attempt did nothing: the flag was set, the
  measurement said hushed, and the figure was plainly still at 100%. **Sixth
  time this project has been caught by a rule written above the one it was
  meant to beat.**
- **The band's own figure takes no pointer events.** The Hortus you talk to is
  the one that follows you; a second tappable one is two characters.

## THE MASCOT WALKS DOWN THE PAGE (`v2/garden-guide.js`), v2 ONLY

**It says one line per section as you scroll, and the first one is the
fertilizer of the day.** This REPLACED the planned storytelling rewrite, and
the reason is worth keeping: a character saying the line leaves every
section's own words untouched, so the before and the after differ by a
feature somebody can point at in an interview rather than by a hundred small
copy edits nobody can.

- **IT SPEAKS ON ARRIVAL AND THEN STOPS**, `HOLD` 7000ms. A companion that
  talks while you read is the one everybody closes.
- **THE HERO NO LONGER SAYS THE FERTILIZER, AND THAT WAS REDUNDANCY I PUT
  THERE.** `SAYS.home` carried `line: null`, which means "say the day's
  fertilizer", and it was written while the Fertilizer band sat FIFTH. The
  band is SECOND now, so Hortus said the day's line in the hero and the band
  printed the identical sentence one section later. **The band owns the
  fertilizer**, because a band cannot be dismissed, is not skipped on a second
  visit and is not off on a touch screen, which is the whole argument for
  moving it there. The bubble says the thing a band cannot, which is hello:
  "So glad you came! Wander wherever you like, and I will keep you company."
  **`line: null` still means the fertilizer** and the branch in `say` is kept,
  so a section can be handed it again without rewiring anything; nothing on
  the page uses it now.
- **THE FERTILIZER LIST IS THE AUTHOR'S TO FILL** and is marked as such in a
  box at the top of the file. Three placeholders are in it so the rotation can
  be demonstrated. It is picked **by the date**, not at random, so it is the
  same line all day for everybody and a reload is not a reroll.
- **ENCOURAGEMENT, NEVER ADVICE ABOUT GRATITUDE.** The Wisdom section already
  gives advice, so advice here would be the same thing said twice. What
  nothing else on the site says is that you are doing all right, which is what
  the perched gardeners were written for.
- **ASK THE MODULE, NEVER THE DOM, and this was a real bug.** The first
  version looked for `#gg-letter` to decide whether to wait for the letter. On
  a first visit there is no such element yet: `garden-letter.js` builds it only
  once the loader has cleared, several hundred milliseconds later. So the guide
  found nothing, concluded no letter was coming, and said its line underneath
  the one that then appeared. **`garden-letter.js` gained `showing()` and
  `pending()` for this**, the same contract `GardenLoader` already offers and
  for the same reason: there is no event to listen for. `pending()` is false
  only once boot has DECIDED either way, which is the state the DOM cannot
  report.
- **A CACHED SCRIPT COST A ROUND HERE TOO.** The pane kept running the old
  `garden-letter.js` through a reload, so `pending` was not a function, the
  guard fell through and the measurement looked exactly like the bug not being
  fixed. `fetch(url, {cache:"reload"})` on the script then a reload is the fix,
  which is the third time this project has recorded it.
- **`hard` AND `bye` ARE DELIBERATELY UNUSED ON THIS PAGE.** They belong where
  somebody is actually having a day: a hard day in the personal garden's
  writing step, and a goodbye once a flower is planted. Spending them on a
  marketing section leaves nothing for the moments that need them.
- **THE HEIGHTS VARY, AND THEY ALL VARY ON THE RIGHT.** The brief was that
  Hortus should not always sit at the bottom. On the RIGHT that is free:
  nothing is over there but the music and account buttons at the very top.
  **ON THE LEFT IT IS NOT, AND NO VALUE WRITTEN IN `SAYS` CAN CHANGE IT.** The
  side nav is a column of 48px circles CENTRED vertically at `left: 14`, so on
  a 900 tall window it runs roughly 300 to 600, and `moveTo` clamps any left
  spot to whatever leaves the figure clear of its last button. Measured at
  1440 by 900: `about` asked for 40, `flowers` for 90 and `start` for 30, and
  **every one of the three came back at 12**, so the last three steps of the
  tour landed on the identical pixel and the walk stopped reading as a walk.
  `start` therefore moved to the RIGHT. The tour now reads centre, high right,
  low left, mid right, low left, mid right: tops of 346, 329, 617, 369, 617
  and 409.
- **`start` IS AT 220 AND NOT 40, AND THE FOOTER IS WHY.** The closing section
  is only 575 tall, so at the bottom of the page the FOOTER is already on
  screen beneath it: measured, the footer begins at y 575 and the Explore
  column's `<summary>` runs 715 to 745 across x 746 to 1325, squarely in the
  right lane. At 40 the bubble sat on it. The column has to keep its lower
  edge above 715, which is a `bottom` of at least 185.
- **ALL SIX SWEPT AGAIN AFTER THE MOVE**, with `document.elementFromPoint`
  over the bubble and the figure at each section's REAL scroll offset and the
  real clamped placement: nothing clickable under any of them at 1440 by 900.
  **Re-run it if any spot moves.** Two warnings about doing that sweep, both
  of which produced false results first: hiding the other sections to bring
  one into view makes the page short enough that the FOOTER rises into the
  viewport and every spot reports footer links underneath; and replicating
  the nav clamp by hand gets a different answer from the real one, because
  `moveTo` runs BEFORE the new pose and text are set and so measures the
  previous step's column height.
- **`scrollIntoView({behavior:"smooth"})` DOES NOT MOVE THE BROWSER PANE AT
  ALL**, which is what the tour uses, so the tour's own scrolling cannot be
  verified here and has to be walked in a real browser. `window.scrollTo`
  DOES work once `document.documentElement.style.scrollBehavior = "auto"` is
  set, which is the existing note on this page read properly: an earlier round
  concluded "the pane cannot scroll this page" and that was wrong, the reads
  were simply taken mid-animation.
- **z-index 240, measured.** Section content tops out at 5 and the page dust is
  6, so it clears the page; the music button is 260, the flower modal 300, the
  side nav 9000 and the letter 9500, so it goes under all of those.
- **`#gg-guide[hidden]{display:none !important}` IS LOAD BEARING.** `hidden`
  loses to any author rule and this element sets its own `display:flex`.
  **Fifth time in this project.**
- **THE COLUMN IS `pointer-events:none` AND THE TWO CONTROLS TAKE THEIR OWN
  BACK**, which is the rule `#daily-note` already follows. Swept every 8px over
  the whole 260 by 165 box with `document.elementFromPoint`: nothing clickable
  underneath it at 1280. **Re-run that sweep if it moves.**
- **THE SIZE FOLLOWS A WIDTH CHANGE ONLY.** The figure picks 62 or 92 when it
  is drawn, so without a resize handler a phone turned on its side keeps the
  size it had when it last spoke. Height is ignored because iOS collapses its
  address bar as you scroll and that fires a resize.
- **THE OBSERVER PICKS WHICHEVER SECTION COVERS THE MIDDLE OF THE SCREEN**, not
  whichever the callback happened to list first: several can be intersecting at
  once on a fast scroll.
- **Verified**: silent and un-arrived for the full 8 seconds the letter is up,
  then arrives within 400ms of it closing; all six sections fire their own
  line; dismiss sets `gg_guide_off` in `sessionStorage` and the element
  genuinely goes to `display:none`; at a true 390 viewport the mascot is 62px,
  the box sits inside the screen and there is no sideways scroll.

## THE PROJECT IS SHOWING TWO GARDENS ONLY, AND IT IS TEMPORARY

**Read this before anything else below, because most of this file describes pages the site no longer links to.** The feedback was that four destinations read as a feature party, so the project was narrowed to **The Personal Garden and The Shared Garden**. Everything else is still on disk, untouched, and unlinked.

| | state |
|---|---|
| The Personal Garden | live |
| The Shared Garden | live |
| The Bouquet Builder | **files intact, no link anywhere** |
| The Gardener's Studio and the gardener figure | **files intact, no link, not loaded** |
| The Guest Book | **files intact, no link** |
| Friends, inside `garden-account.js` | **behind `FRIENDS_OFF`** |
| Accounts, usernames, likes, comments, history | live, untouched |

- **NOTHING WAS DELETED AND NOTHING WAS REWRITTEN.** Every page still answers at its own URL, so you can open one to show somebody; nothing on the site points at it. That is the whole requirement: this has to come back in one revert.
- **THE GARDENS NEEDED ONLY THEIR SCRIPT TAGS REMOVED, and that is worth knowing before putting them back.** `bouquet-sketch.js`, `avatar-draw.js` and `garden-gardener.js` are gone from both garden pages, and no other line changed in either sketch. Every path that draws or pats a gardener already guarded on `window.AvatarDraw` and `window.GardenGardener`, so the sketches skip it; the shared garden's "who is this from" row asks `haveGardener()` and builds itself with two choices instead of three, falling back to `name`. **Restore the three tags and the gardener returns with the identity choice.**
- **`FRIENDS_OFF` IS ONE FLAG AT THE TOP OF `garden-account.js`.** The friends list exists almost entirely to send a bouquet, and with the builder unlinked a panel full of people to send nothing to is a feature pointing at a hole. The panel is who you are and a way out; its Account block is rebuilt in the early return rather than reached through the friends path, because the real one lives inside `loadFriends().then(...)` and that query would be a round trip for a list nothing shows. The chip's label follows the flag, since a button saying Friends that opens an account panel is worse than no label.
- **THE ACCOUNT STAYED, AND THE REASON IS THAT ALL OF IT IS GARDEN**: a username, the personal garden following you between devices, the once a day limit holding across them, and liking or replying in the meadow. None of that is friends.
- **WHAT THE LANDING PAGE LOST**: the bouquet card and the gardener band (commented out together in `#gardens`), all five perched gardeners, the three gardener and bouquet script tags with the block that painted them, the top nav's Bouquet entry, three footer links, and the closing section's third button. `.gardens-grid` went to **two columns**, which is the one CSS line that has to move with the card.
- **COPY THAT COUNTED TO THREE WAS REWRITTEN**, and it is easy to miss: the hero subtitle, the About lede and its three paragraphs, the About section title, the gardens eyebrow and description, all three Wisdom tips, and both gardens' Tips card line naming the corner icons. The gardens heading was "Reflect, share, give", where `give` was the bouquet and also the title's only `<em>`; it is "Reflect, and *share*" so the line still carries an emphasis for the wiggle to find.
- **THE BOUQUET FEATURE CARD IN ABOUT BECAME "Your history", and has since become "A flower that grows".** That grid is two by two so the count has to stay at four. See "THE ABOUT GRID'S BOTTOM ROW IS THE PRACTICE" below.
- **TWO DEAD LINKS SURVIVE ON PURPOSE**, in the `?hero=` drafts. Those are gated behind a query string, invisible to any ordinary visitor, and their painters already guard on `typeof renderBouquetCanvas === "function"`, so they simply do not paint. Leaving them is less to revert. **If a hero draft is ever promoted, those two objects and the three script tags have to come back together.**
- **The two painter blocks for the bouquet card and the hero objects are still in `index.html` and are inert**, each returning early on a missing element or a missing function. Same reasoning: less to undo.

## Running it

Serve the repo root over HTTP (relative paths and `localStorage` both need an origin, and opening `index.html` via `file://` breaks the garden pages):

```bash
cd "/Users/kenisha/Uni/EXPERIMENTAL/GRATITUDE GARDEN 2" && python3 -m http.server 8000
```

Then open `http://localhost:8000/`. Entry points: `/` (landing), `/personal-garden/personal-garden-index.html`, `/shared-garden/shared-garden-index.html`, `/bouquet/bouquet-index.html`.

Note the directory name contains a space, so quote paths in shell commands.

## Architecture

Four independent pages that share a visual language but **no code**, with one exception: `garden-music.js` at the root is loaded by all four (see "Sound" below). The eight species (tulip, rose, sunflower, **poppy**, lily, daisy, **peony**, lavender) are drawn by hand-ported copies of the same math in **seven** separate places. **The peony and the poppy replaced the lotus and the sakura**; both of those are still drawn everywhere and are hidden from every picker, for the reason in "The peony and the poppy" below. See "Keeping the flowers in sync" below:

| Page | Renderer | Persistence |
|---|---|---|
| `index.html` + `styles.css` | inline `<script>`, raw Canvas 2D | none |
| `personal-garden/` | p5.js global mode | `localStorage` |
| `shared-garden/` | p5.js + p5.party | realtime shared room |
| `bouquet/` | vanilla DOM + raw Canvas 2D | URL query string |

#### Keeping the flowers in sync

**A change to one flower's look must be applied in all seven sites.** They share no naming convention, so no single grep finds them all. The eight pickable species are tulip, rose, sunflower, **poppy**, lily, daisy, **peony** and lavender. FOUR more are drawn in all seven and hidden from every picker: an orchid, a chrysanthemum, and the **sakura and lotus** the poppy and the peony replaced. See "Two HIDDEN species" and "The peony and the poppy" below:

| # | Site | Signature (tulip) | Role |
|---|---|---|---|
| 1 | `personal-garden-sketch.js:467+` | `drawTulipBloom(R, hue, sat, light)` | live canvas |
| 2 | `personal-garden-sketch.js:797+` | `drawTulipBloomOnGraphics(pg, R, hue, sat, light)` | preview buffer, via `drawPreviewFlower()` (`:758`) |
| 3 | `shared-garden-sketch.js:478+` | `drawTulipBloom(R, hue, sat, light)` | live canvas |
| 4 | `shared-garden-sketch.js:1230+` | `drawTulipPreview(pg, R, hue, sat, light)` | preview buffer, via `drawPreviewBloom()` (`:1477`) |
| 5 | `bouquet-sketch.js:163+` | `drawTulip(ctx, R, hue, sat, light)` | raw Canvas 2D, `ctx` first |
| 6 | `index.html:200+` | `drawTulip(R, hue, sat, light)` | hero meadow block |
| 7 | `index.html:882+` | `drawTulip(ctx, cx, cy, R, hue, sat, light)` | card-scene / catalogue block; its comment calls it "exact p5.js math" |

Both gardens carry a full 8-species preview family alongside the live one (rows 2 and 4), just named differently, so a grep for `OnGraphics` finds only the personal garden's.

**Sakura is named three different ways.** The species id is `sakura` everywhere in the *data* (mood maps, `speciesList`, saved flowers), but the drawing functions are:

- `drawSakura`: bouquet and both `index.html` blocks
- `drawCherryBloom` / `drawCherryBloomOnGraphics`: personal garden
- `drawCherryBloom` / `drawCherryBlossomPreview`: shared garden

So grepping `sakura` finds the data and never the rendering code.

#### THE HIBISCUS AND THE ORCHID REPLACED THE PEONY AND THE POPPY

**The eight pickable species are tulip, rose, sunflower, HIBISCUS, lily, daisy, ORCHID and lavender.** Everything in the section below about the peony and the poppy is still true of how they are DRAWN; they are simply no longer pickable. Six species are now retired or hidden: peony, poppy, sakura, lotus and chrysanthemum, with the orchid having come the other way.

- **THE TWO HALVES OF THIS COST WILDLY DIFFERENT AMOUNTS, and that is the useful thing to know.** The orchid had been drawn in all seven sites for its whole life as a hidden species, so turning it on was a DATA EDIT in the four hiding places and nothing else, exactly as the note on hidden species promised. The hibiscus did not exist anywhere and had to be drawn seven times.
- **THE HIBISCUS WAS DEFINED ONCE AND THE SEVEN COPIES GENERATED FROM IT**, the way the connected tulip was, so they cannot drift. The definition is a list of ellipse ops with a per-site emitter; it is not kept in the repo, because the seven copies are the artefact and a generator left lying about invites somebody to edit the output instead.
- **WHAT IT IS**: five broad petals at 72 degrees, 0.92 R wide on a 0.44 R ring so they overlap about 1.7 times and read as one five lobed shape; a vein down each; a two step throat; and the stamen column at FULL botanical length, out to 1.31 R. **The throat names it at garden size and the column names it in the guide**, which is the split that lets one drawing serve a 30px bloom and a 170px one.
- **THE COLUMN SURVIVES AT GARDEN SIZE ONLY BECAUSE OF THE STIGMA.** A bare 1.3 R line at R 30 is a one pixel stroke that reads as a stray mark; the five lobed stigma at the tip gives it a terminus, so it reads as a thing pointing rather than as a scratch. **If the stigma is ever removed, the column has to go with it.**
- **THE ANTHERS ARE A FIXED GOLD**, not the flower's own hue, which is the daisy's precedent and the only one in the set: a part that stays the same colour whatever the sender picks.
- **`BLOOM_BOX` AND `HALO_BOX` DISAGREE MORE FOR THIS SPECIES THAN FOR ANY OTHER, on purpose.** Measured at R 100 the painted box is `l -0.95, r 1.13, t -0.97, b 0.92`, and the whole of that extra width is the column. `BLOOM_BOX` records it truthfully at `[-0.03, 1.13, 0.95]`. `HALO_BOX` is fitted to the PETALS alone at `[0.00, 0.89, 0.89]`, measured radially over 720 directions with the column's own sector skipped: 0.74 at the notch, 0.98 at the tip. **An ellipse stretched to cover the column would be the lavender's fog again**, which is the same reasoning that sizes the peony's halo to its notch.
- **THE RING SURVIVED THE SWAP WITH ONE THING TO WATCH.** The hibiscus is red at 352 and the rose is red at 350, which is **two degrees apart and the closest pair the wheel has ever carried**. They sit at opposite ends of it, so they are never neighbours and every ADJACENT step still climbs by at least 18 degrees. Moving the hibiscus off red was refused: a hibiscus is red, and the ring is a way of showing eight flowers rather than a promise about the spectrum.
- **ALL EIGHT MEANINGS MOVED, not just the two new ones**, because the set was re-grounded against gratitude research with a domain per flower. Rose love and connection, sunflower joy and warmth, orchid strength and resilience, tulip hope and new beginnings, lavender calm and safety, daisy simplicity and contentment, lily trust and faith, hibiscus presence and impermanence. **No word does duty for two of the eight**, which was checked: the sunflower moving off "resilience" is what freed that word for the orchid.
- **THE MOOD MAPS FOLLOW THE DOMAINS.** `stressed` and `work/school` go to the orchid, whose domain is growth after hardship; `grateful` and `a small joy` go to the hibiscus, whose domain is what is fleeting, and a small joy is exactly that. `tired` keeps the lily although its meaning moved from rest to faith, because nothing else was free.
- **Verified by exhausting the space rather than reading the maps**, which is this project's rule for every swap: 392 combinations of rating, shaper and journal text run through `chooseFlowerForMood`, **all eight pickable species reachable, not one retired species ever returned**, and every entry in `flowerMeanings` still carrying an ARRAY `keywords` so nothing can throw.
- **The orchid's chip colour changed with its status.** It was `--lightsky` while it was hidden and nothing ever showed it; a pickable orchid gets an orchid purple.
- **A CACHED SKETCH WASTED A CHECK AGAIN**, on the shared garden's picker this time. `fetch(url, {cache:"reload"})` on the script followed by a reload is the fix, and reading the live value back is the only way to know.

##### THE WHOLE ORCHID IS TRANSCRIBED NOW, and the last peonies are gone

The swap above left the orchid drawn exactly as it had been while it was
hidden, and the thing nobody had looked at was its CENTRE. It took three goes
and the last one was done by transcribing a drawing rather than designing a
shape. Separately, peony and poppy were out of every picker but still showing
in five places the pickers do not reach.

- **GO ONE: THREE LOBES ALL POINTING DOWNWARDS**, at 62, 118 and 90 degrees,
  so every part of the centre painted BELOW the origin: measured at R 150 its
  centre of mass sat at +0.254 Ro against a flower whose own painted middle is
  at -0.177 Ro, which is 52 percent of the way from the middle to the bottom
  edge. It read as a pendant hanging off the petals rather than as the middle
  of the flower.
- **GO TWO: TWO ARMS THAT RISE, which fixed the position and not the shape.**
  Anchoring the side lobes at the origin and tilting them 22 degrees off
  vertical does carry magenta ABOVE the junction where the two broad petals
  meet, and the centre of mass went from +0.254 Ro to +0.057. What two
  tapering lobes with a gap between them read as is a pair of horns.
- **GO THREE: ONE CLOSED RING with the column pale inside it.** Round, and
  a doughnut: it has no top, no bottom and no parts, where the thing it is
  drawing is plainly a little assembly stacked one part on another.
- **GO FOUR: FOUR PARTS off a pencil drawing.** Anther cap, pale column, the
  lip's side lobes closed round it as one mass, and the midlobe below with its
  two corners turned up. Right in its parts and still wrong as a picture: the
  mass was a soft egg where the reference has a hard little assembly, and at
  garden size it read as a blob with a dot on it.
- **GO FIVE: THE WHOLE FLOWER OFF A FLAT DRAWING, not the centre alone**, and
  that is what finally fixed the PETALS. Every round before it had tuned the
  centre inside petals nobody had looked at, which is most of why there were
  so many. The two broad petals are far rounder and swung far more horizontal
  than ours were, at **22 degrees off horizontal** against the old 50, with
  the lower sepals widened to match. **The petals have not moved since** and
  nothing below is about them.
- **GO SIX, AND THE ONE THAT HOLDS: THE ARMS ARE ONE HORSESHOE, NOT TWO
  SHAPES.** Go five drew them as two separate lobes either side of a column
  and it was wrong three ways at once, all of them the same mistake: a fat
  bezier lobe is a club, widest near its TIP, so the pair merged into one
  blocky hood at the top, the column vanished into it, and the whole centre
  read as a bat or a cape rather than as a flower's middle. Drawn as two slim
  upright ellipses instead it read as three vertical bars, which is worse. The
  reference's arms are ONE shape that curls in round the cap on both sides.
- **IT IS A THICK STROKED ARC WITH ROUND CAPS, and that is the first stroked
  thing in the whole set of twelve.** `arc` in p5, `ctx.ellipse` with start
  and stop angles on a raw canvas, a `lineWidth` of `0.10 Ro` and a **92
  degree gap left at the top** for the anther cap to sit in. Nothing else can
  make a crescent here: a ring needs its middle cut out, and these sketches
  have no compositing, only fills on whatever colour the petals happen to be.
- **THE GAP IS THE WHOLE CONTROL.** At 64 degrees the tips close over the cap
  and the centre is a doughnut again; at 92 they stand either side of it like
  a pair of horns, which is the reference. **The cap stays the topmost thing
  on the flower's middle**: it is what the horseshoe is cradling, and tips
  rising past it turn the group back into a V.
- **TWO p5 TRAPS, AND BOTH BITE SILENTLY.** The stroke is wrapped in
  `push()`/`pop()`, since `strokeWeight` and `strokeCap` are global state and
  a species function that leaks them changes every stroke drawn after it in
  that frame. And the constant is the GLOBAL `ROUND`, never `pg.ROUND`: a
  `p5.Graphics` carries the drawing methods and not the constants, so
  `pg.strokeCap(pg.ROUND)` passes `undefined` and the caps come out square on
  the preview family alone, which is the copy nobody looks at first.
- **THE HORSESHOE CHANGED NO TABLE, and that was checked rather than assumed.**
  A stroke reaches half its width past its own path, so it could have: the arc
  sits at `0.155 Ro` with a `0.05 Ro` overhang, which is nowhere near the
  petals. The painted box came back identical at `l -1.21, r 1.20, t -1.24,
  b 0.96`, so every table go five moved stayed where go five put it.
- **GO FIVE'S PETALS DID MOVE EVERYTHING, though.**
  That is the difference between this round and the four before it, which were
  all interior and left every table standing. The painted box went from
  `l -1.04, r 1.03, t -1.28, b 0.83` to **`l -1.21, r 1.20, t -1.24, b 0.96`**,
  so `BLOOM_METRICS.orchid`, `BLOOM_BOX.orchid` and `HALO_BOX.orchid` in BOTH
  gardens, the ring's own `cy` (`size*0.568` to **`size*0.542`**) and the
  avatar hood all moved with it. Checked after: the p5 preview family and the
  raw canvas family agree to a pixel, and all eight ring blooms still land
  between 0.478 and 0.500 of their slot.
- **THE ORCHID IS NOW WIDER THAN IT IS TALL, and that is what cost the avatar
  hood its single radius.** It spans 1.21 R across and 1.10 down, where it
  used to be 1.04 by 1.06, so no one `R` can land its tips at 84 on all three
  sides any more. The sides win, since the bonnet's WIDTH is what reads as a
  hood: `R: 70, dy: 10` puts them at 84.4 with the top and bottom at about 77.
- **THE CORNERS ARE WHAT NAME IT, and they have to be SMALL.** A phalaenopsis
  midlobe carries two antennae that turn up at its tip, and that anchor shape
  is the one part of the flower nothing else in the set has. Drawn at 0.18 Ro
  and near vertical they read as **a cat's face**, which is what three earlier
  lips did; at `0.12 Ro` long, `0.042 Ro` wide and 34 degrees off vertical
  they read as corners of the lip they belong to.
- **THE CAP IS A THIRD TONE, AND IT WAS MEASURED RATHER THAN CHOSEN.** The
  deep is `light - 15` and the sepals behind it are `light + 13`, so a cap
  anywhere near the petals disappears into them: at `sat * 0.95, light + 2` it
  was invisible at R 46 and a scan down the centre line could not tell it from
  the petal above. It is `sat * 1.05, light - 4`, which leaves three tones
  that separate, and it stays a pink cap rather than a second dark blob, which
  is what a fully deep one looked like.
- **THE COLUMN HAD TO GAIN COLOUR.** At `sat * 0.35, light + 26` it is
  effectively white, and ringed by deep magenta it read as a HOLE punched in
  the flower. It is `sat * 0.60, light + 20`, a soft pink that still reads as
  the palest thing on the bloom.
- **`lobe` CARRIES `oy` AND `ox` NOW, and they translate in FLOWER space
  before the rotate**, so a part can be anchored away from the origin. The
  midlobe's corners need both. The catalogue copy folds them into its own
  `cx, cy` translate.
- **NOTHING HAD TO BE RE-MEASURED THROUGH GOES TWO, THREE AND FOUR, and that
  was checked rather than assumed each time.** All three were interior, so the
  painted box came back identical every time at `l -1.04, r 1.03, t -1.28,
  b 0.83`. Go five moved the petals and moved everything with them. **Measure
  the box on any change at all**, interior or not; it is one run, and it is
  the difference between knowing and hoping.
- **`lobe` BRIEFLY GAINED AN `oy` AND HAS LOST IT AGAIN.** The arms had to be
  anchored away from the origin; the ring is ellipses and needs no such thing,
  so the parameter and its `translate` are gone from all seven rather than
  left sitting dead. The catalogue copy is the one that folded it into its own
  `cx, cy` translate, which is the thing to know if it ever comes back.
- **THE SEVEN COPIES WERE GENERATED FROM ONE DEFINITION**, the way the
  connected tulip and the hibiscus were, with one emitter per call style:
  p5 globals, p5 graphics, the bouquet's `ctx`, and `index.html`'s two compact
  blocks. Note that the two p5 families and the bouquet take ellipse
  DIAMETERS and the two `index.html` blocks take RADII.
- **THE RING NEEDED THE ORCHID'S ORIGIN MOVED, and it is the biggest shift of
  the eight.** The orchid paints 1.28 R above its origin and 0.83 below, so
  its middle sits 0.23 R high, which at the ring's R of 0.30 size is 14px up a
  210px slot. `cy` is `size*0.568` for it and `size*0.508` for the hibiscus.
  Verified by reading every ring canvas back: all eight painted centres now
  land between 0.478 and 0.500 of their slot.
- **WHERE THE LAST PEONIES WERE**, and none of them was a picker: the shared
  garden card's middle bloom on the landing page (putu's, the purple of its
  three), the hero drafts' palette and the two journal objects that use it,
  both example bouquets, the avatar studio's flower list and two of its five
  templates, and the modal's fallback SVGs.
- **THE DRAWING CODE STAYS. Retired, not deleted, as before.** A peony planted
  before the swap still draws and a bouquet link naming one still opens, which
  is the rule the swap was made under and the reason the ring's own peony
  branch was kept beside the two new ones.
- **THE HIBISCUS CANNOT RING A FACE, AND IT IS THE THIRD SPECIES THAT CANNOT.**
  As an avatar hood at R 88 the petals landed at 84 with everything else and
  the bonnet looked right; what it also did was send the stamen column, at
  1.13 R the longest thing any of the twelve paints, out from behind the head
  and down across the shoulder, ending in its stigma over the arm. It reads as
  a stray object laid on the figure. Dropping the column would mean a new
  argument in all seven copies of `drawHibiscus`, and the column is what names
  the species in the guide, so the hibiscus SPROUTS instead, which is the same
  answer the tulip and the lavender already get. The orchid rings the face at
  R 80 with `dy` 18, which lands every tip within a pixel of 84.
- **THE SPROUT SENTENCE MOVED ONTO THE TABLE THAT DECIDES THE DRAWING.** The
  picker printed one line for every sprout, "has no ring of petals to sit
  inside", and with three sprouts that is now wrong for whichever it was not
  written for: the hibiscus HAS a ring of petals and sprouts for the column.
  Each sprout entry in `HOOD` carries its own `note`, and the panel's own
  heading went from six ringing the face to five.

#### The peony and the poppy

**THE LOTUS AND THE SAKURA ARE OUT OF THE PICKERS. The peony took the lotus's place and the poppy took the sakura's**, with their meanings, keywords, mood mappings, hues, chips and catalogue tiles. Nothing else about the eight moved.

- **The reason is that neither retired species is a flower on a stem.** A lotus grows out of water and a cherry blossom grows on a branch, which is why the 3D exploration had to give one its own pool and the other a whole tree before it gave up and went back to stems. They are also exactly the two the florist research had already found could not be bought as cut stems, so the same pair fails for the same underlying reason in two unrelated places.
- **RETIRED, NOT DELETED, and the difference is load bearing.** Both keep their drawing functions in all seven sites, their rows in `LEGACY_SPECIES` and `SPECIES_MAP`, their `BLOOM_BOX` and `BLOOM_METRICS` entries and their origin nudges. Every bouquet link ever shared names its species, and every flower already planted carries its own, so a link from before the swap still opens and a lotus planted last year still draws and still says something when it is tapped. **Do not delete any of it.**
- **Their keyword lists are EMPTY, never missing**, with the real list parked beside them as `keywordsHidden`, which is the same rule the orchid and the chrysanthemum already follow and for the same reason: `chooseFlowerForMood` reads `.keywords` off entries in `flowerMeanings` and a removed field throws the moment anyone writes a journal entry.
- **Where the swap actually happens** is the same four places the hidden pair are hidden in: `SPECIES` against `LEGACY_SPECIES` in `bouquet-sketch.js`, `speciesList` in `shared-garden-sketch.js`, `ratingFlowerMap` / `shaperFlowerMap` / the `votes` object in `personal-garden-sketch.js`, and the catalogue tile markup in `index.html`. Everything else already carries all twelve.
- **The mood maps are a straight substitution and it holds semantically.** `stressed` and `work/school` pointed at the lotus for its resilience and now point at the peony for the same thing; `grateful` and `a small joy` pointed at the sakura for its reflection and now point at the poppy, which carries reflection in its own meaning. Nothing else in either map moved, so the vote arithmetic is untouched.
- **Verified by exhausting the space, not by reading the maps**: all 448 combinations of rating, shaper and journal text were run through `chooseFlowerForMood`, only the eight pickable species ever come out, none of the four hidden ones ever does, and both new species are reachable.

**THE PEONY IS THREE RINGS AND A PALE CENTRE, ported from the reference drawing rather than invented.** Ten outer petals at 36 degrees alternating two lengths and two tones, six shorter inner petals, and a small warm centre. A peony petal is nearly as wide as it is long, which is what separates it from the daisy's sixteen narrow ones, and the pale centre is what separates it from the rose, whose middle is a spiral of ever smaller petals in the flower's own colour.

- **IT IS DELIBERATELY IRREGULAR and its painted box is NOT symmetric.** Measured at R 100: left -0.96, right 0.95, top -1.00, bottom 0.84, so its centre sits 0.08 R above its origin. That is recorded rather than corrected, in `BLOOM_BOX` as `[-0.08, 0.96, 0.92]`, in `BLOOM_METRICS`, and as the ring's own `cy = size*0.525`. Two rings of five were tried at one point and made no difference at all, since five long petals at 72 degrees land in the same places whether they are written as one loop or two.

**THE POPPY IS EIGHT PETALS IN TWO LAYERS AND A DARK EYE.** Four deep petals on the axes and four brighter ones turned 45 degrees over them, then an eye that goes nearly black, three ribs across it and six stamen dots.

- **Four petals alone read as a cross with gaps in it.** The first version was the reference's earlier four petal drawing and it read as a symbol rather than a flower; the second layer fills the gaps and the two tones are what keep the layers apart when a sender re-colours the whole bloom.
- **The eye keeps a little of the flower's own hue** rather than being flat black, or a re-coloured poppy reads as a sticker stuck on a bloom. It is the only near black centre in the set and the poppy is the only eight petalled bloom, which is what makes it the easiest of the eight to name with the colour removed.
- Its painted box is symmetric and exactly 1.00 R.

**THE MEANINGS WERE AUDITED ACROSS ALL FIVE PLACES THEY APPEAR, and two of the eight disagreed with themselves before the swap ever happened.** A species' wording lives in `SPECIES` in the bouquet, `speciesList` in the shared garden, `flowerMeanings` in the personal garden, `flowerData` on the landing page and the catalogue tile's own `flower-mood` line. The rule has always been that one flower says one thing everywhere; these two did not.

- **The daisy was "Simplicity and joy" in three places and "Simplicity and lightness" in two.** It is joy everywhere now, which is also the better fit for a flower whose settled meaning is cheerfulness and innocence.
- **The lily was "Peace and restoration" in four places and "Peace and rest" in the bouquet.** It is restoration everywhere now.
- **The peony is "Honour and strength"**, not the "Honour and resilience" it arrived with. Resilience was already the sunflower's, and one word doing duty for two of eight is the thing this audit exists to catch. Honour and strength is also the better founded pair: the peony is the flower of honour and nobility in Chinese symbolism and of bravery in Japanese.
- **The sunflower keeps "Hope and resilience"** and that was checked rather than assumed. Hope is the common modern reading, and resilience is a real contemporary association rather than an invention. With the peony moved off the word, nothing is doubled.
- The other five were checked and left alone: rose love and depth, tulip renewal and change, lavender calm and safety, poppy memory and reflection, daisy as above. **Re-run the comparison across all five places if any wording is ever touched.**

**A NEW SPECIES HAS TO LAND INSIDE THE PALETTE'S EXISTING RANGE, on every page, and the poppy did not.** Each page carries its own saturation and lightness family and they are narrower than they look:

| | saturation | lightness |
|---|---|---|
| bouquet `SPECIES` | 40 to 82 | 52 to 70 |
| both gardens, `defaultSat` / `defaultLight` | 40 to 60 | 55 to 70 |
| the landing ring and its tiles | 42 to 62 | 55 to 70 |
| the hero meadow | 42 to 62 | 55 to 76 |

The poppy arrived at 68/54, 74/52 and 66/56, taken from the reference drawing's own scarlet, and it was the loudest thing on a page of pastels: in the ring it read as a sticker on a wheel of soft colour. It is 58 to 62 saturation and 56 to 58 lightness now, which keeps it plainly red while sitting in the family. **The hue was not what made it shout, the saturation was**, and the dark eye is what names the flower anyway.

**The seven copies were checked against each other rather than assumed**: the p5 preview family and the raw canvas family agree to within half a pixel at R 100 on both new species.

**THE COLOUR WHEEL ON THE LANDING PAGE LOST ITS GREEN.** The lotus had been pushed to hue 140 precisely because it was the one of three pinks that could go green, and it was filling the only stretch of the ring with nothing in it. A peony is pink and a poppy is red, so the yellow to cyan arc is now a 142 degree gap where it was 92. Only two hues moved for the swap: the daisy went 25 to 28 to keep 20 degrees clear of the poppy, and the two new flowers took the pink and red ends. Moving the lily out to about 150 and calling it a green white one would have balanced the spacing and taken a second liberty with a species' colour to prop up a device; the ring is a way of showing eight flowers, not a promise about the spectrum.

**THE TULIP IS ONE CONNECTED SHAPE in all seven sites.** It was three slightly see-through pieces (a notched crown, a round bowl, a floating pale oval), which showed a darker band where they overlapped and a step where the crown's sides met the bowl. It is now a solid back silhouette rising to two outer tips and a solid front petal from the base to the centre tip, and NOTHING ELSE. The copies were generated from one set of shapes, so they cannot drift. `BLOOM_BOX` in both gardens and `BLOOM_METRICS` in `index.html` were re-measured for it; the ring's per species origin offset for the tulip (`cy = size*0.465`) was not, and the shift is about a pixel.

**THE TULIP'S HIGHLIGHT IS GONE, from all seven sites, and it is the reason the tulip used to look unlike the rest.** It was a thin crescent down the LEFT of the front petal at `sat * 0.8, light + 14` and **alpha 0.32**, and it was two kinds of odd at once: the only translucent fill anywhere in the set, and the only asymmetric marking on any of the twelve species. At the size a garden draws a bloom it is about a pixel wide, so it read as a crease or a scratch rather than as shading.

- **Every other species builds depth from SOLID fills at a different lightness**, which is the idiom it broke. The rose is concentric circles from `light - 10` to `+10`, the poppy and the peony a solid centre, the lily a solid throat, the sunflower a solid disc. Petal alphas across the set run 0.85 to 1.0; nothing else is anywhere near 0.32.
- **It was also the WEAKEST highlight in the set, which is the argument against keeping it.** Measured on the painted pixels at the planter's `light 66`, the tulip's 95th percentile lightness was **68.2**, the lowest of all eight, where every other species reaches 73.9 to 82. So it was paying the cost of an odd marking without buying the depth one.
- **The tulip still reads, because the two-tone step does all the work**: a back silhouette at `light - 7` behind a front petal at `light`. Checked at R 30, 38, 46 and 60.
- **Nothing had to be re-measured.** The highlight sat inside the front petal, so the painted box is unchanged at 0.07, 0.60, 0.83 against the recorded 0.08, 0.61, 0.84, which is the same tolerance as before. `BLOOM_BOX`, `HALO_BOX` and `BLOOM_METRICS` all still hold.
- **A comment stands where each one was**, in all seven, so it does not get put back. Two alternatives were offered and turned down: mirroring the sliver so the petal curls both sides, and broadening it into soft shading. Both keep interior line work that no other species has.

#### Two HIDDEN species: orchid and chrysanthemum

**FOUR species are drawn everywhere and pickable nowhere**: `orchid` and `chrysanth`, which were never pickable, and `sakura` and `lotus`, which were until the peony and the poppy replaced them. All four are fully drawn in all seven sites and resolvable everywhere, and appear in **no picker, no catalogue and no mood map**. Nothing can plant one. They exist so the work is not lost, so old links and old flowers still render, and so turning any of them on is a data edit rather than a drawing job. The section below was written about the first two and applies to all four.

- **Where the hiding actually happens**, and it is only these four places. Everything else already handles all twelve: `SPECIES` vs `LEGACY_SPECIES` in `bouquet-sketch.js` (move the entries between the two lists); `speciesList` in `shared-garden-sketch.js`; `ratingFlowerMap`, `shaperFlowerMap` and the `votes` object in `personal-garden-sketch.js`, plus empty `keywords` arrays on the two hidden entries in `flowerMeanings`; and the catalogue tile markup in `index.html`. The drawing functions, `SPECIES_MAP`, `drawSpeciesBloom`, `bloomFns`, `flowerData`, `chipClasses`, the chip colours in `styles.css`, `defaultSat` / `defaultLight` / `speciesPetalCount` / `speciesShapeCfg` and every dispatcher already carry all twelve.
- **The hidden entries keep an EMPTY `keywords` array, never a missing one.** `chooseFlowerForMood` reads `.keywords` off entries in `flowerMeanings`, so removing or renaming the field throws the moment anyone writes a journal entry. The real lists are parked beside them as `keywordsHidden`, ready to swap back. That loop also iterates `votes` rather than `flowerMeanings`, so a keyword hit on a hidden species cannot write `votes[undefined]` and poison the result.
- **Verified by exhausting the space, not by reading the maps**: all 280 combinations of rating, shaper and journal text were run through `chooseFlowerForMood`, and only the original eight ever come out.
- **Every hidden species still draws**, which is deliberate: `SPECIES_MAP` resolves them, so a share link that names one opens instead of erroring, and the sync table above stays true.
- **The orchid is a phalaenopsis face on**: three sepals behind, two broad round petals in front swung nearly horizontal, and in the middle a pale anther cap crowning two upright arms with the column between them, all flaring into the midlobe below. That centre is what makes it read as an orchid rather than a generic five petalled bloom, and the whole flower was rebuilt five times; see "THE WHOLE ORCHID IS TRANSCRIBED NOW" above. It needs no label offset and no `bloomReach` entry, but it DOES need an origin nudge in the landing page's ring, since it paints 1.28 R above its origin and 0.83 below.
- **The chrysanthemum is a POMPOM and that is load bearing.** A chrysanthemum is in the same family as the daisy, and drawn as a single flat bloom the two tiles are the same picture twice. Four concentric rings of short petals lightening inward reads as a ball; the daisy is one flat ring of sixteen. Checked with colour removed, which is the case that matters since a bouquet sender can set any species to any hue.
- **Both were sized by measurement.** As a multiple of R the set runs tulip 0.61, lily 0.92, rose and daisy 0.98, lavender 0.39 wide by 1.06 tall, sunflower 1.33. The chrysanthemum lands at 1.17 and needs no scaling if it is ever turned on. The orchid was 1.02 and is **1.21** since it was redrawn from the flat reference, which puts it between the daisy and the sunflower rather than beside the rose. A spider chrysanthemum was drawn and rejected: unmistakable, but it reached 1.9R, read as tangled at garden size, and a spiky flower is the wrong shape for a meaning about quiet reflection.

#### Florist sourcing, RESEARCH ONLY, not applied to the code

This exists because the project may be made with real florists. **None of it is reflected in the eight above**, which are unchanged. The plan is for a florist orderable set to be its own separate thing for the real bouquet, not a change to the garden.

- **Six of the eight are easy**: rose, tulip, sunflower, lily and lavender are year round florist staples, and daisy is too once you say which one you mean.
- **Sakura cannot be ordered at all.** Cherry blossom sells as cut branches for a few weeks in early spring, not as bouquet stems, and drops petals within days.
- **Lotus is nearly as hard.** Fresh cut lotus is an expensive mid to late summer item moving mostly through Asian wholesale markets, and the blooms open and close on a daily cycle then collapse. Dried lotus *pods* are common year round, but that is the seed head, not the flower.
- **"Daisy" is ambiguous rather than hard.** A florist hears it and reaches for a gerbera; the drawing is a marguerite. Say which before anyone quotes.
- **Two smaller notes**: fresh lavender is summer only in most markets, dried is year round; and lily pollen stains and is toxic to cats, so florists strip the anthers for gift work.
- **This research is what the peony and the poppy eventually came out of.** The swap that shipped is not the orchid and the chrysanthemum below; it is the peony and the poppy, chosen by the author, and the two stand ins here stayed hidden. What the research got right was the PAIR: the lotus and the sakura are the two that fail, and they fail in the 3D exploration for the same underlying reason.
- **The two stand ins already drawn** are the orchid, for lotus, and the chrysanthemum, for sakura. Orchid is year round from Thailand and the Netherlands with two to three weeks of vase life; its meaning is looser than lotus's, closer to grace and endurance than to rising out of hardship, and it crowds the rose's "love and depth" a little. Chrysanthemum is a top three global cut flower, cheap and year round, and carries the reflection meaning honestly through the Chinese Four Gentlemen, where it is the flower of autumn and of the scholar in contemplation. **One warning if this ever ships to Europe:** in France, Italy, Spain, Belgium and Poland the chrysanthemum is a grave flower for All Saints' Day and a bouquet of them reads as a serious misstep. No such association in Indonesia, the UK, the US or Australia, where it is a Mother's Day flower.

### Personal garden (`personal-garden/personal-garden-sketch.js`, ~2300 lines)

Single-file p5 global-mode sketch. The entire UI is built imperatively in `buildUI()` with p5.dom (`createDiv`/`createButton`/`createElement`) and inline `.style()` calls into `#ui-root`. The HTML file is nearly empty, so **UI changes go in the JS, not the HTML**.

**The shared garden's `.gg-card` is padded `34px 28px 26px`.** At 20px a 40px title sat on the card's own edge. The flower grid and the colour step set their padding inline and keep their own.

**`.gg-title` and `.gg-sub` carry their own margins.** Left to the browser's h2 and p defaults there were 33px between a title and the line under it and only 18px between that line and the field it introduced, which reads as the line belonging to nothing. They are 10px and 26px now. Screens that set margins inline, the shared garden's select card among them, are unaffected, so check for an inline value before changing these.

One exception: `personal-garden-style.css` is not the near-empty file it looks like (401 lines of `.gg-card`, focus states, ~22 classes and 11 ID rules), and it ends with a `@media (max-width: 768px)` block (`:318`) that restyles `.gg-tile`, `.gg-btn`, `.gg-title`, `#tips-card` and others, some with `!important`. `buildUI()` sets those same properties inline. Inline usually wins, but not against `!important`, so **a mobile-only layout bug can come from either file; check the 768px block before chasing it through the JS**. `shared-garden-style.css` has the same shape (`:299`).

**Both garden stylesheets now END with a phone block, and every rule in it carries `!important`.** That is not defensiveness: `buildUI()` sets the very same properties inline with p5.dom `.style()` calls, and inline beats a stylesheet on everything except `!important`. It is the only way a stylesheet can reach a p5-built interface at all. **Anything added to `buildUI()` with an inline size needs a line here too**, or it stays at its desktop size on a phone while everything around it shrinks.

- The figures, the same in both files: `.gg-card` padding `22px 18px 20px` at `width: min(94vw, 460px)`; headings 25px; `.gg-sub` and `p` 15px; `.gg-btn` and `.gg-back` 16px with a `min-height: 46px`; `.gg-grid` two columns; `.gg-tile` a 150px minimum; `.preview-holder` 120 by 86; `#tips-card h3` 17px; `#daily-note` 14px.
- **Inputs are 16px and that is a hard floor, not a preference.** iOS zooms the whole page in when a focused field is under 16px, and it does not zoom back out. Every other size on the phone can be tuned; this one cannot go down.
- **A 46px minimum on the buttons is the touch target**, not the type size. A 16px label in a box that fits it exactly is about 30px tall, which is under what a thumb reliably hits.
- **The block sits at the END of the file**, like the bouquet's. A later rule beats an earlier one at equal specificity, so a phone override written above the base declaration it is overriding does nothing at all, silently. That trap has now been hit on three separate stylesheets in this project.

- Screen flow is a `step` string (`prompt1` → `prompt2` → `prompt3` → `flowerPreview` → `garden`) that toggles `display` on the wrapper divs and gates canvas `pointer-events`. Two functions do this: `showStep(s)` (`:2162`) and `updateScreen()` (`:1611`), which duplicate the show/hide logic with different reset behaviour, so check which one your code path actually calls. `step` starts at `"prompt1"` here, but `"landing"` in the shared garden.
- `chooseFlowerForMood()` picks the species by weighted vote: mood rating +4 (`ratingFlowerMap`), "what shaped your day" +3 (`shaperFlowerMap`), +2 per keyword hit from `flowerMeanings[species].keywords` against the journal text. `flowerMeanings` is also the source of the tooltip meaning and supportive quote.
- `addFlower()` fills three depth layers (`front`, `mid`, `back`, `ROW_CAPACITY = 8` each) and picks x by sampling 80 candidates and keeping the one with the most clearance from existing blooms.
- Flowers store **normalized** coordinates (`xNorm`, `stemNorm`, `sizeNorm`, relative to `BASE_W`/`BASE_H` = 1440×900). `updateResponsiveFlowerLayout()` re-derives pixel values on every resize and scales the whole garden down if the tallest bloom would exceed `height * 0.32`.
- `draw()` paints strictly back-to-front: sky → clouds → back-layer flowers → `drawHillsBack()` → mid flowers → `drawHillsFront()` → ground → front flowers → `drawForegroundHill()`. The hills are drawn *after* their layer's flowers so they occlude the stem bases.
**Every bloom casts ONE soft drop shadow, and it is legibility rather than style.** The ground runs `#a9d9cf`, `#8fcfbe` and `#7ec4b4`, all pale teals, and the planter picks the hue freely, so a pale teal or pale blue bloom sat on that ground at almost no contrast and disappeared into the grass. `bloomShadow(f, R)` runs before the species dispatch inside `drawBloom`, in **both** gardens.

- **A shadow was chosen over an outline or a floor on lightness** because it works whatever hue is picked, and the other two fight the choice the person just made.
- **The first version let EVERY PETAL cast one and it was wrong.** It reads as petal by petal shading rather than as a flower standing on grass, because a petal's shadow falls on the petals around it. Canvas cannot shadow a group of shapes as one.
- **An exact silhouette is not available to these sketches.** It would mean rendering the bloom to an offscreen buffer, and the species functions draw through p5's globals; the only parallel families that take a buffer are the PREVIEW ones, which are separate copies, so the outline under the flower would not be the flower's own.
- **So it is ONE ellipse per bloom, drawn far off canvas and brought back purely as its own shadow.** That is what makes it a single soft shape with one alpha and no seams. `BLOOM_BOX` holds `[centre y, half width, half height]` as multiples of R, **measured** by rendering each species alone and reading back its painted bounding box, not guessed. Lotus and lavender have a negative centre y because `bloomOriginNudge` pushes their origin down and they grow upward; a shadow centred on the origin sat below the flower. **`BLOOM_BOX` no longer feeds the halo**: it is still the true painted box, and `HALO_BOX` beside it is the ellipse the shadow is drawn from. See "The halo was too harsh" below.
- **Canvas shadow offsets and blur are NOT touched by the transform.** p5 scales `drawingContext` by the pixel density, so both have to be multiplied by `pixelDensity()` by hand, or the shadow lands in the wrong place and comes out half as soft as asked for.
- **`SHADOW_FIT` is 0.82**, so the flower overhangs its own shadow rather than sitting inside a dark halo exactly its own size. It multiplies `HALO_BOX`, not `BLOOM_BOX`. It was 0.90; see "The halo was too harsh" below for why it came down and why it must not go lower.
- **It is CENTRED on the bloom and light, not dropped below it.** A shadow cast down and to the side says the light is low and hard, which is the wrong weather for a pastel garden and read as a heavy smudge under every flower. Centred and soft it is a halo that separates the bloom from the grass and says nothing about the sun, which is what this needed to do in the first place.
- **Being centred costs contrast, and that was the trade accepted.** At `rgba(18,62,56,0.30)` offset down, the mean gain at the bloom edge was 0.21 and the average darkening 12 out of 255. At `0.18` centred it is 0.09 and 8.8. All eight species still gain: daisy 1.67 to 1.78, rose 1.65 to 1.77, tulip 1.87 to 1.98, sakura 1.35 to 1.44. **If it ever needs to be stronger, raise the alpha before putting the offset back.**

- Growth is time-based per flower (`GROWTH_STAGES.BUD/STEM/BLOOM` + `growthStartTime` from `millis()`); flowers restored from storage are forced to `BLOOM` with `isOld = true`.

**A flower GROWS, and the whole sequence is duplicated in both gardens.** `GROW_RISE` (3400ms) is the stem coming up out of nothing with a bud on its tip; `GROW_OPEN` (1700ms) is that bud opening into the bloom. `growEase` is a cubic ease-out, so it leaves the ground quickly and arrives slowly, which is the shape a plant actually grows in. `updateGrowthStages` reads the same two constants for its thresholds, so the stage a flower reports and the picture it draws can never disagree.

- **THE TIMINGS AND THE SHAPES ARE THE SAME IN BOTH GARDENS. Edit one and edit the other.** `GROW_RISE`, `GROW_OPEN`, `growEase`, `drawBudShape` and `drawFlowerWithGrowth` are character-for-character identical in `personal-garden-sketch.js` and `shared-garden-sketch.js`. A flower that took four seconds on one page and seven on the other would read as the two pages running at different speeds, which is the one thing a shared visual language cannot survive.
- **The bud is a real bud, not a small circle.** `drawBudShape` draws sepals, a teardrop body and a seam down it. A sphere on a stem reads as a pin, and the seam is what says the thing is closed and about to open rather than simply round.
- **The bloom comes OUT of the bud, it does not replace it.** Through `GROW_OPEN` the bloom scales 0.18 to 1 while the bud shrinks around it, so there is no frame where one picture swaps for another. A straight crossfade was the obvious alternative and it reads as two drawings dissolving rather than as one thing opening.
- **A BUD RIPENS THE SHORT WAY ROUND THE WHEEL, and `lerpColor` will not do it.** The skin goes from a green at hue 112 to the flower's own hue as `ripe` runs 0 to 1, and `lerpColor` moves every component in a straight line: green to a rose at 350 was therefore walked through 231, so the bud came out PURPLE on every warm flower and only looked right on the blues. `shortHue(from, to, t)` takes the shorter arc instead, sending it 112 to 51 to 350, down through yellow green and orange, which is how a bud actually colours up. Saturation and lightness stay straight lines; hue is the only one that is an angle. **Anything else in this project that interpolates a hue has the same trap waiting in it.**
- **`drawBudShape` sets `colorMode(HSL)` itself.** The gardens run in HSL, but a bud may be drawn from any call site, and a function that assumes the caller's colour mode paints grey the one time it is wrong.
- **THE LEAVES UNFOLD ON THE WAY UP, and they hold their height while the stem carries on past them.** Nothing drew them during growth at all: `drawFlowerStemAndLeaves` took over only once growth was over, so a pair of full sized leaves appeared in a single frame on a finished flower. They now come out at about one second and open over 900ms.
  - **Where they attach is a HEIGHT, not a parameter, and the two are different numbers.** `LEAF_T` is 0.60 along the stem's curve; as a fraction of the stem's height that is `bezierPoint(0, 0.4, 0.7, 1, 0.60)`, which is **0.6336**, confirmed against p5 at runtime. That figure does not depend on how long the stem is, because a rising stem is the finished one with every control point scaled by the same amount, so the 0.4 and 0.7 are constants.
  - **`stemParamAtFrac` bisects back to the parameter** that sits at a given fraction of the finished height, eighteen halvings, which is well inside a pixel. Drawn at a fixed parameter instead, the leaves slide up the stem with the tip, which no plant does; a real one puts out a leaf near the tip and then grows past it.
  - **`LEAF_AT` is the moment the tip first reaches that height**, `GROW_RISE * (1 - cbrt(1 - 0.6336))`, which is 967ms. `drawLeavesOnStem` takes an optional length multiplier and position so a finished flower calls it with neither and gets exactly what it always got.
  - **THEY FINISH WITH THE BLOOM, at 5100ms, not before it.** They first unfolded over 900ms and then sat at full size for the remaining three seconds, which made the flower the only thing still visibly growing and left the leaves reading as dropped in and stopped. `leafGrowth(elapsed)` runs from `LEAF_AT` to the end of the whole sequence, and the opening phase passes it too rather than drawing them full size.
  - **`leafEase` is a SMOOTHSTEP and it may not be `growEase`.** The stem's cubic ease-out is 0.93 done by the time the bloom starts opening, so stretching it over four seconds is the same early finish in a slower dress. A smoothstep is 0.632 there, verified at runtime, so a third of the growth is still to come while the petals open; it also leaves and arrives gently, which is what lets them start from nothing without reading as a pop.
- **NO DROP SHADOW UNTIL THE BLOOM IS NEARLY OPEN**, ramped in over the last third of `GROW_OPEN` through `drawBloom(f, shadowK)`. A bud has nothing to cast one, and switching the shadow on at the final frame would be the same pop somewhere else.
- **`bloomShadow` READS THE LIVE TRANSFORM, and that is a real bug fixed rather than a precaution.** The shape is drawn 6000 units off to the right and dragged back purely as its own shadow, and the offset and blur are DEVICE pixels the transform never touches. It used to convert them with the pixel density alone, which is right only while nothing else has scaled the canvas. The opening scales the bloom from 0.18 to 1, so an unaccounted scale of k left the shadow `6000 * (k - 1)` device pixels away: at 0.18 that is about 9800px off the left of the screen, and it slid in from there and snapped into place on the last frame. **That was the visible pop.** It takes the scale off `ctx.getTransform()` now, so a bloom drawn inside any `scale()` gets its shadow in the right place. Verified at three scales: the shadow's centre sits within half a pixel of the bloom's, and its width tracks the scale exactly.
- The old `drawBud` and `drawGrowingStem` are GONE from both files. Do not reintroduce them alongside this.

**THE v2 PERSONAL FLOW, AND THE COLOUR MOVED OFF THE LAST CARD.**

```
fork ──> pick a flower + ITS COLOUR ──> why that one? (optional)
     └─> how was your day? ──> who or what affected it? ──> what do you make of it?
                                   │
         both paths ──> who/what (flower path only) ──> anything else ──> one gratitude ──> your flower
```

- **THE COLOUR IS CHOSEN WITH THE FLOWER, not after everything else.** It sat
  on the final card, so the screen that exists to SHOW you what you made was
  still a form, and a bloom you had decided on four screens earlier arrived
  with one more decision attached. It is on the picker now, directly under
  the grid.
  - **HIDDEN UNTIL A FLOWER IS CHOSEN.** A colour slider over an empty grid
    is a control for a thing that does not exist and has nothing to recolour.
  - **PICKING A SPECIES RESETS THE HUE to that species' own**, which is the
    rule the gardener's flower slider already follows: a daisy's yellow
    handed to a rose chosen afterwards is a colour nobody asked for.
  - **ONLY THE CHOSEN TILE REPAINTS** as the slider moves. All eight on every
    input is eight buffers a frame for seven flowers nobody is colouring.
  - **AND A 150px PREVIEW OF THE CHOSEN FLOWER SITS ABOVE THE SLIDER.** The
    slider used to repaint the 56px tile and nothing else, so a hue was being
    judged on a bloom the size of a thumbnail: the colour is plainly changing
    and what it has changed TO is a guess until the card at the end.
    **A SEPARATE STEP WAS WEIGHED AND REFUSED**: it would give the biggest
    possible bloom and would also add a tap, add a sixth card to a flow this
    fork exists to shorten, and split one decision across two screens, which
    is the opposite of the reason the colour came off the final card. The grid
    stays underneath, so swapping flower is still one tap rather than a Back.
  - **THE BUFFER STAYS 120 AND THE DENSITY GOES TO 4.** `drawPreviewFlower`
    draws at a FIXED `R` of 40 whatever size the buffer is, so a bigger buffer
    only adds margin; what makes it crisp at 150 CSS pixels is the density.
    120 at 4 is 480 real pixels against the 300 a 2x screen needs. It is the
    SAME call as the tile's, never a second drawing, so the two cannot
    disagree: verified by reading both canvases back, rose at (190,71,91) and
    both landing on (71,190,71) together when the slider moves to 120.
  - **THE WRITE-FIRST PATH NEVER SEES A COLOUR CONTROL**, and that is correct:
    there the day chose the flower, and `chooseAndAsk`'s random hue is part
    of the same idea. `pickGo` no longer rolls one, since the slider owns it.
- **"WHO OR WHAT AFFECTED YOUR DAY" IS `prompt2` REUSED, reached from two
  places.** On the write path it comes before the flower as it always did; on
  the flower path it was added after "why that one". Its line in Hortus's
  table therefore says nothing about where it sits. Every exit from it forks
  on `pickedBySelf`, and so does its Back.
- **THE ENTRY'S BACK IS `prompt2` ON BOTH PATHS** now, because that question
  sits directly before it either way.
- **GRATITUDE STAYS OPTIONAL AND IS NOW ENCOURAGED.** Making it mandatory was
  asked for and refused on the reasoning already on file: gratitude produced
  on demand to get past a screen is a toll rather than gratitude, and this is
  the LAST card, three questions in and one tap from the flower. What changed
  is that the card now ARGUES for it: "It helps, even on the days it feels
  silly" names the exact case where somebody would skip. The button still
  reads "See Your Flower anyway" on an empty box, so the skip is still named
  rather than hidden; the card has simply stopped pretending to be neutral.

**THE FERTILIZER BAND IS TAPPED OPEN (v2).** The band shows "Pat Hortus for
today's" until the figure is patted, then the day's line. A line you
uncovered lands differently from one that was sitting there, and it gives the
one interactive thing on that band something worth doing.

- **REMEMBERED FOR THE DAY, not for ever and not for the visit.**
  `gg_fert_seen` holds the DATE it was opened, so scrolling back up does not
  re-hide a line already read, and tomorrow's is closed again because
  tomorrow it is a different line.
- **THE LINE ARRIVES 260ms AFTER THE PAT**, which is where the heart is clear
  of the head and the wink has landed, so the two read as one event rather
  than as a line appearing and a pat happening to it.
- **The unopened state is set in the BODY face at body size**, quieter than
  the day's own sentence, so the band plainly has something waiting rather
  than looking like today's fertilizer is "Pat Hortus".

**HORTUS IS NOT GOING ON THE CURSOR, and the reason is that the cursor is
already taken.** `garden-cursor.js` draws a five petal flower at rest that
becomes a sparkle over anything clickable, and that is the ONLY signal this
site has for what can be pressed; `data-trail` adds a sparkle trail on top.
A mascot following the pointer would cover the thing being aimed at and fight
the one signal that cannot be lost. It already glances toward the pointer
from wherever it stands, which is the same idea without the cost.

**THE LAST QUESTION IS THE ONE THE PROJECT IS NAMED AFTER, and it is its own screen.** The flow asked how the day felt, what shaped it, and whether there was anything else, and never once asked what anybody was glad of. It is `prompt1 -> prompt2 -> prompt3 -> prompt4 -> flowerPreview -> garden` now.

- **IT IS SKIPPABLE, AND THAT IS THE DESIGN RATHER THAN A CONCESSION.** Gratitude produced on demand to get past a screen is a toll, not gratitude, and this is the LAST card: three questions in and one tap from the flower is the cruellest place in the flow to put a wall. Requiring an answer was weighed again later and refused again for that reason.
- **THE SKIP IS NAMED RATHER THAN HIDDEN, which is the answer to the real worry.** Merely optional has its own fault: an optional box on the last card is the one a hurried visitor tabs past without ever reading, so the one question the project is named after becomes the one nobody answers. The button reads **"See Your Flower"** once there is text and **"See Your Flower anyway"** while the box is empty, so leaving it empty is a thing somebody notices doing rather than a default they fall through. `gladBtnLabel()` is the one place that decides, and it reads the FIELD rather than `gratitudeText`, so it cannot go stale; **both** of the places that clear the field call it, or the button keeps yesterday's label.
- **IT IS ONE WORD ADDED, NOT A DIFFERENT LABEL, on both counts.** The press does exactly the same thing either way, so a label that changed wholesale would read as a different control appearing where there is only one. And it may NOT promise planting: this button opens the flower PREVIEW and the planting is a tap further on, which is what ruled out "Plant without one". **"anyway" is the card's own word**, out of the line the rewrite shortened.
- **THE CARD IS THREE SHORT PIECES NOW, and each one carries a sentence the subtext used to.** The title is **"One small gratitude?"**, which has the project's word in it and carries "small is fine"; the line under it is **"A cup of tea counts. Write whatever you like."**, two short fragments on ONE line; and "an empty box is allowed" moved onto the button. **The second fragment is reassurance rather than instruction**, and it is the only thing on the card that says the subject is yours: "a cup of tea counts" answers how small is allowed and says nothing about how wide. Keep it to one line, which at this card's width is about 50 characters; the old three sentences wrapped to two and that was the complaint. It was a 23px heading over a three sentence paragraph that wrapped to two lines, which is a lot of reading for the quietest question in the flow. The placeholder went with it, from "Today I was glad of..." to "Today I was grateful for...", or the card asks for a gratitude and the box asks for something else.
- **A SCREEN OF ITS OWN RATHER THAN A SECOND BOX ON THE ONE BEFORE.** A card with two text areas on it is a form, and that card is already carrying the photo control. Being LAST is also what makes it the question you leave with.
- **`showStep` (~:3338) IS WHERE A STEP IS ADDED, not `updateScreen`**, which is dead and has been for a long time. Three edits: the flag, the wrap toggle, and the button wiring in the two neighbouring cards.
- **BOTH TEXTS FEED `chooseFlowerForMood`.** The keyword lists in `flowerMeanings` are full of gratitude words and this is the field most likely to hit them, so leaving it out would make the one question about gratitude the one question with no bearing on which flower grows. **Measured rather than assumed**: over all 56 combinations of rating and shaper, adding a gratitude sentence changes the species in **32** of them. The weighting is untouched, still two per keyword found anywhere in what was written.
- **`gratitude` IS ITS OWN FIELD ON THE FLOWER, not folded into `journal`.** The book prints the ask above the writing, and a day planted before this screen existed carries a journal and no gratitude, which has to stay tellable from a day that simply left it empty.
- **`.gj-glad` READS LOUDER THAN `.gj-quote` under it**, same left rule so the two are one block, in the garden's teal rather than the journal's grey green.
- **A NAME COLLISION COST A ROUND, and the console is what found it.** `buildUI` already had a `const card4`, the flower preview's card, so the new one threw `Identifier 'card4' has already been declared` and the whole sketch never ran: a blank garden with the page otherwise working. **Read the console rather than trusting that a script wrote what it meant to.**

**Accounts.** `personal-garden-auth.js` owns the Supabase client, every account screen and `GardenStore`, the single place the garden is read and written. The sketch knows nothing about accounts: `loadGarden` takes `window.__gardenBoot`, and `saveGarden`, `saveName`, `hasPlantedToday` and `markPlantedToday` all go through `GardenStore`. **Keep it that way.** Anything account-shaped, including the signed-in chip, is built by the auth module against `document.body`, not by `buildUI()`.

- **Four full screen steps, and only one may be on screen.** The sign in gate, the offer to carry a browser garden into a new account, and the set-a-new-password form all carry `.gg-overlay`, and each calls `clearOverlays()` before it builds. They used to share the id `gg-auth`, and the recovery form could appear on top of a gate that the session check had already raced ahead and built.
- **Everything appends through `onReady()`.** This module runs from the head, and whether `document.body` exists when the session check resolves is a network race. On a warm cache it resolved first and the sign in screen threw on `appendChild`, which locks everyone out.
- **The gate has a way past it without an account.** "Use this browser only, no account" drops straight into the localStorage mode the project has always had. Without it, configuring Supabase would make an account compulsory to use the garden at all.
- **A browser garden is offered, never taken.** On a first sign in where the account has no row (`freshAccount`) and this browser holds flowers, `offerLocal()` asks. `GardenStore.adoptLocal()` is the only thing that copies a local garden up, and it runs once, on that answer.
- **Password recovery is an auth state event, not a URL check alone.** `onAuthStateChange` fires `PASSWORD_RECOVERY` when the emailed link is opened; the `recovering` flag stops the garden booting behind the form. The reset needs the page's address listed under Supabase's Redirect URLs, which is step 5 of `SUPABASE-SETUP.md`.
- **`signOut` had no caller for its whole life.** A device could sign in with no way out or to switch account. `#gg-account` sits **bottom right**: Home is top left, and Save PNG and the music button are both top right. Bottom right is free only because of a bug, and the two are tied together. `buildLogo` creates `#gg-logo` inside `loadImage("LOGO-01.png", ...)`'s SUCCESS callback, and that file exists only at the repo root, so from `personal-garden/` it 404s and the callback never runs. **Fix that 404 and the logo reappears exactly under the chip**, at which point one of the two has to move.

**The sketch tag is not in the HTML.** `boot()` in the auth module injects `personal-garden-sketch.js` once there is a garden to draw, because p5 starts the moment it is parsed and its `preload()` cannot wait on a promise. Put the tag back in the HTML and the garden will render before the data arrives.

**An injected sketch has to be STARTED, and `boot()` does it by hand.** p5 in global mode only auto-starts from the window `load` event, and only if `window.setup` already exists at that moment. A sketch injected after a session check has resolved misses that event entirely, so the file parses, every function is defined, and nothing ever runs: a blank garden with no error in the console. `boot()` now calls `new p5()` from the tag's `onload`, guarded on `typeof window.frameCount === "undefined"` so it cannot start a second instance if p5 did manage to start one itself. `frameCount` is the tell, since p5 only defines it once a sketch is live. This had always been broken and was hidden by an unconfigured project, where the session check resolved synchronously and the sketch was injected before `load`.

**A STARTED SKETCH CAN STILL COME UP BLANK, and the second half of that is `windowWidth`.** The symptom is the same picture as the one above, which is what made it hard: the page's own flat background, the Home pill and the corner icons, nothing else, and **NO error in the console**. The difference is that p5 IS running; `frameCount` climbs. The canvas is 0 by 0.

- **p5 FILLS `windowWidth` AND `windowHeight` WHEN p5.js ITSELF IS PARSED, and refreshes them only on a resize event.** `setup()` called `createCanvas(windowWidth, windowHeight)`, so whatever the window reported while the HEAD was being parsed is what the canvas is sized to for ever. A tab that is in the background, restored from the back forward cache, or coming back on iOS reports **0** at that moment. `createCanvas(0, 0)` then makes a dead canvas and no resize ever follows to correct it.
- **The injection is what makes this likely rather than theoretical.** A sketch parsed with the page is created in the same breath as p5 itself; this one is created after a network round trip, so the gap between p5's cache being filled and the canvas being made is as long as a session check takes.
- **`viewW()` and `viewH()` are the fix, in BOTH sketches**, and they ask the window rather than p5: `window.innerWidth || document.documentElement.clientWidth || windowWidth || 0`. Every `createCanvas`, every `resizeCanvas`, `fitTitle`'s own 200px floor and the shared garden's two `isNarrow` tests go through them. **Nothing in either sketch may read `windowWidth` directly again.**
- **The shared garden had the identical lines and was fixed with it**, which is this project's standing rule: a bug found in one hand-ported sketch is a thing to go and look for in the other. It is less exposed there, since that sketch is a plain tag rather than an injection, but the fault is the same.
- **It was proved rather than guessed, and the proof is one line.** `window.dispatchEvent(new Event('resize'))` on the blank page brought `windowWidth` from 0 to 1024 and the whole garden appeared. After the fix, forcing `windowWidth = windowHeight = 0` and calling `windowResized()` leaves the canvas at full size where before it collapsed. **If a garden is ever blank again, read `width` and `height` before anything else**: p5 reporting 0 by 0 on a window that plainly is not says the canvas never got a size, and a blank page with no console error says almost nothing else.

**The gate, the carry-over offer and the reset form all stand IN the garden scene.** `.gg-overlay` paints the garden's own sky, sun and three hills as a CSS background, an inline SVG for the hills over a radial sun over the sky gradient, rather than a flat wash. The sun is `circle 190px`, a fixed radius and not a percentage: a percentage grows with the window and turns the sun into a wash across the whole sky. The card on top is the project's own `.gg-card` treatment, snow at radius 16 with the garden's shadow, a Fraunces 600 heading at 26px over a 15px line, and a button identical to `.gg-btn`. The heading is 26 and not `.gg-title`'s 42 for the reason given under Type: 42 belongs to a title standing on its own above a card, and this one is inside its card.

**`personal-garden-style.css` had no `box-sizing` rule anywhere**, and text inputs default to `content-box` while buttons default to `border-box`. The sign in fields therefore hung 26px over both edges of the card while the button under them fitted. `.gg-auth-card input, .gg-auth-card button { box-sizing: border-box }` is scoped to that card on purpose; a global `*` rule would re-lay out everything `buildUI()` sizes inline.

With `config.js` left on its placeholders, nothing is gated and the garden saves to this browser exactly as it always did, so the project still runs with no setup. `SUPABASE-SETUP.md` at the repo root holds the table, the row level security and the steps. The anon key is meant to be public; the RLS policies are what actually keep gardens apart.

`last_planted` lives on the account row, not in this browser, so the once a day limit follows someone between devices rather than resetting on each one.

Local keys, used only when no project is configured: `personal_gratitude_garden` (flower array JSON), `personal_gratitude_garden_name`, `gratitude_last_planted` (MM/DD/YYYY).

### Shared garden (`shared-garden/shared-garden-sketch.js`)

Same rendering engine, different state layer. `preload()` calls `partyConnect("wss://demoserver.p5party.org", "gratitude_garden")` and `partyLoadShared("garden-" + todayStr())`. **The room key is the date, so the garden resets daily, not weekly**, and the copy on the landing page and in the garden's own tips card both say so and everyone on that date shares one room. This points at the public p5.party demo server; there is no private backend.

- `shared.flowers` is the authoritative array. `draw()` diffs `flowers.length` against `shared.flowers.length` and re-copies on change, then re-attaches local-only animation fields (`growthStage`, `growthStartTime`, `isMyFlower`) by matching on `createdIndex` + `word`.
- `partyIsHost()` guards initialization and pruning in `initDailyGarden()`.
- Flow: `landing` → `username` → `select` → `confirm` → `garden`. Here the user picks the species directly from `speciesList`; there is no mood inference. Because the choice is the user's, `speciesList` carries a `meaning` for each species and the select tiles and the confirm card both show it. The wording is the personal garden's `flowerMeanings[...].meaning`, copied verbatim: the two gardens draw the same eight species, so a flower cannot stand for one thing on one page and something else on the other. **Change one and change the other.**
- `GARDEN_KEY` is vestigial, since this page uses no `localStorage`.
- (Resolved) `personal-garden-index.html` carried an inline `<style>` in its head holding `#save-btn { top: 16px !important; }`. That one line beat both the stylesheet and the sketch's own inline `.style("top", ...)`, so the Save PNG button stayed where it was however the JS was edited, and reading `saveBtn.style.top` back reported the value the JS had asked for rather than where the button actually was. The override is gone; the sketch's inline value already beat the stylesheet on its own. **Check where an element renders, not what its style attribute says.**
- (Resolved) The colour step washed the whole viewport with `rgba(207, 238, 240, 0.85)` on `#confirm-wrap`, so the garden appeared to vanish the moment you reached it. Every other step leaves its `.gg-wrap` transparent and lets the card stand on the scene. If a step ever loses the garden again, look for a background on its wrap.
- (Resolved) `showStep` never made `#garden-wrap` visible, so the CSS `display: none` on it stood at every step and the sky, hills and ground never appeared behind anything. The personal garden shows its wrap unconditionally for exactly this reason, and the shared one now does too. If a garden ever renders on a blank background again, this is the line to check.

#### A STALE GUARD KILLED THE SHARED PICKER (v2), and it was my own change

Moving the name field to the confirm card left this in the tile's handler:

```js
if (!username.trim()) { usernameNote.html("Add a name..."); return; }
```

Right while the field sat at the top of that card; fatal once it moved.
`username` is empty there for anybody signed out, so **every tile press was
refused and the warning it wrote went onto a card that is not on screen.**
The picker simply did nothing, with no error anywhere.

- **The once a day check stays, but only when there is a name to check.**
  Signed in there is one and it catches it early; signed out there is nothing
  to look up yet, and the plant button checks again, which has always been
  the authority.
- **HIT TESTING WAS NEVER THE PROBLEM, and checking it first is what found
  that.** `document.elementFromPoint` returned the tile at its centre and
  `pointer-events` computed to `auto`, which ruled out the whole class of
  overlay bug this project usually has and pointed straight at the handler.
  **When a control does nothing, ask whether the press ARRIVES before asking
  why it had no effect.**

#### A PREVIEW BUFFER IS ONLY CORRECT AGAINST THE `R` IT IS DRAWN AT (v2)

The personal garden's new flower picker drew each tile into a 76px
`p5.Graphics`, copied from the history strip's own note that 76 is the last
size where the widest species still has air around it. **That note is about a
preview drawn at `baseR` 30. `drawPreviewFlower` draws at R 40.** As a
multiple of R the set runs lavender 0.39 wide up to SUNFLOWER at 1.33, so a
sunflower spans about 106px and was clipped on all four sides: it rendered as
a beige RECTANGLE with a disc in it, not a flower. The buffer is 120 and the
canvas is still shown at 56, so nothing about the tile changed.

#### THE NAME IS ASKED LAST, AND AN ANONYMOUS FLOWER HAS A NAME (v2 only)

- **THE FIELD CAME OFF THE FLOWER SCREEN.** It sat above the grid, so the
  first thing this garden asked was who you are: before you had chosen
  anything, and before anybody had said the flower could be anonymous.
  Asking for a name and then offering anonymity a screen later is asking for
  something you may not need. It is on the CONFIRM card now, where the
  identity question already lives, and it appears only when "My name" is the
  choice. Signed in it never appears at all.
- **`syncNameRow` IS CALLED FROM `paintIdRow`**, so which field is on screen
  can never disagree with which identity button is lit.
- **`syncSelectName` IS NOW A NO-OP AND MUST STAY ONE.** Three call sites
  still reach for it. It used to set `row.hidden` on `#select-name`, which is
  the very row the identity choice now reveals, so leaving its body in place
  would hide the field the moment anything called it.
- **`typeof` ON A `const` IN ITS TEMPORAL DEAD ZONE THROWS, and that cost a
  round.** `paintIdRow` runs once from `buildIdRow()` before the name row
  below it exists, and the first guard was `typeof syncNameRow === "function"`,
  which passes, because a function DECLARATION is hoisted. What is not
  hoisted is the `const nameRow` inside it, and `typeof` on that raises a
  ReferenceError rather than returning "undefined". The guard is a hoisted
  `var nameRowEl`, which is undefined until assigned and can be tested.
- **AN ANONYMOUS FLOWER IS NAMED NOW: an alliterative alias**, "Lovely Lily",
  "Sunny Sunflower". Every one used to read "Someone", so a meadow with four
  of them had four identical labels and no way to tell one person's flower
  from another's.
  - **IT IS STILL ANONYMOUS.** Nothing about the planter goes into it: the
    adjective is random and the noun is the species they chose, which is
    already public on the flower itself. The real name is still never written
    to the room, which is this garden's standing rule.
  - **IT IS STORED IN `word`, NOT DERIVED AT THE DRAW, and it has to be.** The
    room is shared, so an alias computed per viewer would give the same bloom
    a different name on every screen. `anon` stays true alongside it.
  - **`flowerLabel` FALLS BACK TO "Someone"** for any anonymous flower planted
    before aliases existed, whose `word` is genuinely empty.
  - **THE COST IS UNCHANGED.** `sharedPlantedToday` reads names out of the
    room and an alias matches no real username, so an anonymous flower is
    still invisible to it and only the browser marker holds that person to one
    a day.

#### Who a flower is from, and looking before planting

**THREE WAYS TO BE ON A FLOWER, CHOSEN ON THE CONFIRM STEP.** `identity` holds `"gardener"`, `"name"` or `"anon"`.

| | what the garden shows |
|---|---|
| `gardener` | the figure stands beside the flower, with the name on it |
| `name` | the name alone, which is what this garden always did, and the DEFAULT |
| `anon` | the label reads Someone, and nothing identifying is stored |

- **THE IDENTITY QUESTION IS A SECTION, NOT A THIRD PICKER.** It sits AFTER the colour, which is the right order: the two flower choices stay together and the privacy line is the last thing read before the button that acts on it. What was wrong was the WEIGHT. `idLabel` carried the colour label's exact size and colour, so a question about whether your name goes on a public flower read as a peer of "Choose your flower color:". A hairline rule above it marks where the card stops being about the bloom and starts being about you, and the label is an uppercase eyebrow at 12.5px, which is this page's own language for a section beginning. **Moving it above the colour was refused**: it would put a privacy decision between somebody and the flower they came to make.
- **NAME IS THE DEFAULT ON PURPOSE.** Making anonymous the default would empty the meadow of people to buy a setting most visitors never open, and a shared garden of unnamed flowers is a private garden with strangers' flowers in it. Somebody who touches none of this gets exactly the garden they got before.
- **ANONYMOUS IS HONEST OR IT IS NOTHING.** The room object is PUBLIC and anybody can read it, so storing the name and hiding it at the draw would be a lie told somewhere people can check. `word` is left EMPTY and no look is written.
- **THE COST IS REAL AND IS ACCEPTED.** `sharedPlantedToday` reads names out of the room, so it cannot see an anonymous flower and only the browser marker then holds that person to one a day. That is the same guarantee this garden has always given anyone willing to clear their storage; planting here takes no account on purpose.
- **`getMyFlower` ASKS `isMyFlower` FIRST NOW.** It matched on the name, and every anonymous flower's name is the same empty string, so it would have handed back somebody else's.
- **`flowerLabel(f)` IS THE ONE PLACE A BLOOM'S LABEL IS DECIDED**, because it is read by the draw and again by `keepFlowersOnScreen`, which holds a flower in far enough for its own label. The two disagreeing would push blooms off the screen edge.
- **THE GARDENER OPTION ONLY APPEARS IF THERE IS ONE**, and if the gardener is removed while the card is open the choice falls back to `name` rather than leaving a dead selection. `GardenGardener.onChange` rebuilds the row.

**`drawGardener` BECAME `drawGardeners`, AND THE LOOK TRAVELS WITH THE FLOWER.** That is the whole point: the old one drew a single figure beside the one flower marked `isMyFlower`, because the room held nothing about anybody else, so a shared garden was a place where only you had a face.

- **A FIGURE IS DRAWN ONLY FOR A FLOWER WHOSE OWN RECORD CARRIES A LOOK**, never guessed, so a bloom planted as a name or anonymously has nobody at it, which is exactly what those choices mean.
- **`MAX_GARDENERS` IS 6, and twenty in one meadow is a lobby.** That is the conclusion the 3D exploration reached about the same question and for the same reason: what is left of somebody who was here for a minute is their flower, not a picture of them. The NEWEST are kept, then re-sorted into planting order so a nearer figure never paints behind a further one.
- **ONLY YOUR OWN TAKES THE PAT ANIMATION**, since the pat clock is one for the whole page and feeding it to every figure would wink the entire meadow at once. **Any of them can be patted**, though: a garden where only your figure answers has one real person in it and five cardboard ones.
- Verified with nine flowers carrying looks: six figures drawn, all on screen, and an anonymous flower draws none and labels Someone.

**LOOKING ROUND BEFORE PLANTING, as a FLAG rather than a step.** The garden was reachable only by planting in it, which asks somebody to write the one sentence they get for the day before they have seen the place or what anybody else wrote. `browsing` routes the landing step straight to the garden.

- **THE NUDGE IS A LINE, NOT A GATE.** Nothing blocks, nothing counts down and nothing closes. It rides in `#daily-note`, the box that already sits level with the corner icons, and carries the way back to writing. That is the only version of this that belongs on a page about not being hurried.
- **`#daily-note` IS `pointer-events: none`** so it never swallows a tap meant for a flower under it, so the one control inside it has to turn them back on for itself.
- Whatever was typed stays in the field, so taking the look costs nothing.

**A WARNING FROM TESTING THIS: THE ROOM IS LIVE AND PUBLIC, AND IT IS EASY TO WRITE TO BY ACCIDENT.** While checking the new drawing against the real room, `look` and `anon` ended up written onto a flower somebody had actually planted that day. It was found by reading the room back, and removed. A later probe confirmed that writing to a local `flowers` entry does NOT reach `shared.flowers`, so the two are genuine copies and the write came in by another route; the cause was not pinned down. **Test this page against a scratch array or a local room, read `shared.flowers` back afterwards, and never take it on trust that a local edit stayed local.**

### Shared garden: likes and comments (`shared-garden-social.js`)

**The shared garden stays OPEN.** Planting is still a typed name and a sentence, with no account and no Supabase call of any kind. What needs an account is REACTING: a like has to be countable once per person, and a comment has to carry a name that belongs to somebody. A gate on the page was the other option and it was refused on purpose, since the shared garden is the one place anyone can try in ten seconds and asking for an account at the door would cost that to buy a feature most visitors never touch.

**Where a flower lives is split, and the split is the whole design:**

| | holds | resets |
|---|---|---|
| p5.party | the living garden, the authority on what is planted today | daily, with the room key |
| Supabase | one row per flower somebody has reacted to, plus its likes and comments | never |

- **The Supabase row is created LAZILY**, the first time a signed in person opens that bloom, not when it is planted. So an anonymous planter costs the database nothing, there is no anonymous insert path to abuse, and the open garden stays open. A bloom and its row are tied together by `day` plus `created_index`, which p5.party already assigns and never reuses within a day.
- **A unique index on `(day, created_index)` is load bearing.** Two people opening the same bloom in the same second would each create a row and the comments would split across the two. Losing that race is normal rather than an error: the insert fails, and the code reads back the row the other person just made.
- **`likes` carries a unique index on `(post_id, user_id)`.** One like per person is enforced in the DATABASE, not in the page, because anyone can edit the page in their own browser.
- **The sketch knows almost nothing about this.** `handleGardenPointer` calls `GardenSocial.open(f, ctx)` on a tap and `GardenSocial.close()` on a tap into empty ground. That is the entire contract.
- **`roomKey` and `speciesList` are handed over at the call site**, not read off `window`. The sketch declares them with `let` and `const`, and neither lands on `window` in a classic script. Reaching for them was the first attempt and it filed every flower under `garden-unknown`, which is one bucket for every day at once.
- **The hover tooltip is untouched.** It answers a different question: the tooltip is what the flower SAYS at a glance, the panel is what other people have said back.
- **Commenter names come from a second query, not an embedded join.** A PostgREST join would need a foreign key from `comments` straight to `profiles`, and this schema points at `auth.users`, so asking for one would be a guess about somebody else's database. The comments are fetched, then every distinct commenter in one `profiles?id=in.(...)`.
- **A profile row is created on first sign in if it is missing**, since nothing else in the project creates one and a comment with no name under it is worse than no comment. `username` must be unique, so a collision retries once with the account's own id appended, which cannot collide.
- **Supabase answers a query against a missing column with a 400 and an error OBJECT, not a thrown exception.** A plain `res.data` read therefore turns "you have not run the SQL yet" into "this flower has no comments", which is the single most likely thing to go wrong on setup. `noteError` names it once in the console and the panel says so in words, pointing at Step 6 of `SUPABASE-SETUP.md`.
- **That message once fired on a database that was PERFECTLY SET UP, and the fix is worth keeping in mind for anything that blames the user's configuration.** Three things were wrong at once. The test was `/column|schema cache|does not exist|relation/`, and "relation" and "column" appear in Postgres errors that have nothing to do with a missing table, a permission refusal among them. The flag was STICKY for the life of the page, so one bad moment at any point made every flower opened afterwards carry the same wrong explanation. And the panel never showed what Supabase had actually said, so the wrong guess was the only thing anybody could read. Now the test is only `schema cache` or `does not exist`, `clearErrors()` runs on every panel open, and the real message is kept in `lastError` and shown. **A message that tells somebody to go and run SQL has to be right, because they will go and run it.**
- **Verified against the live project with the publishable key**: `posts`, `likes` and `comments` all answer, every column Step 6 creates is present, and the exact query the panel runs returns cleanly. An RLS refusal comes back as `new row violates row-level security policy for table "posts"`, which is correctly NOT a schema problem.
- **Signing up with confirmation emails left on returns a user and NO session.** The panel says to check the email rather than looking signed in while every write is refused.
- **The whole feature is optional.** With no project configured, or with the Supabase library missing, `GardenSocial.open` does nothing and the garden behaves exactly as it did before any of this existed.
- **(Resolved) The panel's phone layout could not fire for its whole life.** It becomes a bottom sheet under 560px, and `shared-garden-index.html` had no viewport `<meta>`, so a phone reported a 980px layout viewport and took the desktop side panel. The meta is in now and the sheet works: 375 wide, anchored to the bottom, 74vh.

**The key check moved to `config.js` as `window.readSupabaseConfig()`.** Both the personal garden's gate and this module need exactly the same one, and two copies of the rule that keeps a SECRET key out of a web page is one copy too many. It is the same function, moved: re-tested after the move on all eleven cases, 8 refused with their own reason and 3 accepted, the `service_role` JWT payload decode included.

### Bouquet (`bouquet/`)

The only page with real HTML markup and a real stylesheet. A seven-step wizard (`STEPS = ["flowers","foliage","wrap","card","letter","bg","reveal"]`) writes into one module-level `state` object; `goToStep()` toggles `.bq-step` visibility. Adding a step means touching four things: `STEPS`, the progress dots in the HTML (`data-idx` must stay in step order), the back and continue buttons in `initNav`, and `encodeState`.

The share link is the storage: `encodeState()` compacts `state` into short keys and base64url-encodes it into `?b=`. `boot()` checks for `?b=` first, and if present it hides the builder entirely and renders recipient view via `renderFinal(true)`, falling back to `#bqLinkError` if decoding fails. Anything added to `state` must be threaded through `encodeState`/`decodeState` or it silently will not survive sharing.

**Old share links must keep opening.** `decodeState` spreads a pre-per-species `h` across every species, defaults a missing `g` to `leaves`, and `WRAP_ALIASES` maps the three wrap ids the patterned set replaced (`marigold`, `ivory`, `plum`) onto papers that still exist. It also fans `f` when the link carries no `a` key: see "The stored order IS the arrangement" below. Wrap **ids never change**, only their names and colours, so a link naming `blush` still opens even though that paper is now called Peach and is no longer pink.

Conventions here that differ from the rest of the project:

- **Paper is a COLOUR and a PATTERN, chosen separately.** There were nine fixed colour-plus-pattern papers and every one collided with several flowers: against the eight default hues the worst case ran 1.02:1 to 1.27:1, and `dots` at hue 344 is the rose's hue exactly. No fixed set can fix that, because the sender also moves each species' hue. So `PATTERNS` holds six patterns, each carrying its own **saturation**, which is what keeps newsprint grey and kraft muted at any hue, and the sender sets hue and lightness with two sliders. `ink` is derived as 35 lightness steps below the paper at slightly more saturation; `ribbon` sits 165 degrees round, so it always separates from the paper.
  - **`currentWrap()` is the only thing that decides what gets drawn**, and `renderBouquetCanvas` now takes either an id or a built object. The landing page still passes the id string `butter`.
  - **The nine `WRAPS` are not gone and must not be deleted.** Every link made before this names one, and `state.legacyWrap` keeps it a preset so it renders with its hand-picked ribbon and ink rather than derived ones. Touching any control clears `legacyWrap`, since the sender has taken the paper over. All twelve old ids, the nine papers plus the three aliases, were checked to open with their exact original values.
  - **The link carries `wh`, `wl`, `wp`** for a built paper, or `w` for an untouched legacy one. `decodeState` accepts both.
  - **The default paper is `h225 l45`, and it was chosen by sweeping, not by taste.** Butter at lightness 76 warned on sight for most bouquets: hue 47 against a daisy at hue 52 is 5 degrees apart at 1.15:1. Sweeping every hue against all eight species, **nothing between lightness 46 and 93 carries the whole set**, and the only pale one that does is a near white mint at 94, which is the flat sheet failure the papers were darkened to avoid. This is the lightest paper that carries every species with margin, 4.03:1. Mid tones are the problem, not darkness.
  - **The check weighs HUE as well as luminance.** A bloom passes on a 2.0 luminance ratio, or on 1.5 once it is more than 60 degrees of hue away. Luminance alone is both too strict and too lax: a red rose on a navy stripe measures 1.62 and reads perfectly, while the same 1.62 between two pinks is mud. Same pairing the landing page's card colours were settled on. A pattern's saturation changes the paper's luminance, so switching pattern can flip the verdict; that is correct, not a bug.
  - **`PAPERS` is the twelve a florist actually wraps in**, four columns by three: Kraft, Newsprint, White, Butter, Blush, Sage, Lavender, Cellophane, Burgundy, Forest, Navy, Black. **Half of them fail the check and that is the point.** Newsprint, white, blush, sage, lavender and cellophane are pale by definition, and these flowers live at lightness 52 to 72, so no tuning makes them pass against a daisy; darkening a blush until it clears turns it into a dusty rose and the name stops matching the swatch. The four that always work are Burgundy, Forest, Navy and Black. A dark bouquet on a pale paper is lovely, and the check line is what says so per bouquet.
  - **Three of the twelve were retuned, and the ids did not move.** A `PAPERS` entry only sets the sliders, so unlike `WRAPS` nothing in a link names one and their colours can change freely; `id` is kept only so the grid can mark which swatch is current.
    - `cream` is **Newsprint**, `h210 s4 l88`, the grey the newspaper pattern already prints in rather than the old warm ivory. It clears 6 of 8; going darker makes it worse, not better, which is the mid tone rule again.
    - `charcoal` is **Black**, and it went `h210 s10 l24` to `h215 s6 l16` so the name is true.
    - `black` became **Butter**, `h47 s92 l76`, and it is **`butter` in `WRAPS` exactly**, ribbon hue 12 and all, so the landing page bouquet and the builder show one yellow rather than two. It clears 5 of 8, failing the sunflower, the daisy and the lily, which hue 47 always will. It briefly held a Terracotta, `h16 s55 l40`; that was the only paper ever kept at a deliberately worse ratio than it could have, on the argument that a darker one renders as chocolate and Kraft is already the brown.
    - **This is also the only `PAPERS` id that has ever changed**, `black` to `butter`, and it is safe for a reason worth knowing: a `PAPERS` id never reaches a link (`encodeState` writes `wh`/`ws`/`wl`/`wp`/`wr`, never a paper id) and `refreshWrapStep` marks the current swatch by comparing `h`/`s`/`l`/`p`, not by id. Only `WRAPS` ids are load bearing.
  - **`kraft` went LIGHTER, from `l66` to `l76`, and it improved the contrast.** That is the mid tone rule cutting the other way: at 66 kraft was sitting in the trap and cleared 1 of 8, at 76 it clears 3, because the dark blooms separate from it once it moves toward the pale end. It still warns on a pale bouquet, which is honest for a real kraft wrap. **`WRAP_DEFAULT` holds the same numbers and must be changed with it.** No real link depends on that default, since `encodeState` always writes `wh`, `wl` and `wp` together; it only fires on a malformed link.
  - **Saturation belongs to the PAPER, not to the material.** It used to come from the pattern, which drove Sage to a vivid green and Cream to a beige, because linen and korean carry a saturation suited to a coloured sheet while a neutral has to stay neutral whatever it is woven from. `state.wrapS` holds it, the material's own figure is only a fallback for a link that names none, and the link carries it as `ws`.
  - **Kraft is the default**, `h28 s38 l66`, and it is what the flowers step previews while you pick. It measures 1.04 against a lily, so on a pale bouquet the check warns from the first screen. That is the honest state of a real kraft wrap, and the sliders are one drag from changing it. Free sliders lost the curated starting points the old nine gave, which is a real cost: a sender should not have to build a colour from nothing. These were checked against all eight species instead of picked by eye, and each carries its worst ratio in a comment. **Picking one only SETS THE SLIDERS**, so a swatch is a starting point rather than a mode and there is still one system underneath.
  - **`kraft` is in that list knowing it fails, and that is deliberate.** A classic brown paper tan measures 1.04:1 against a lily and **no tan clears the set**: brown's hue sits near the sunflower, lily and daisy, so hue distance cannot rescue it the way it rescues forest green and teal, which both work at lightness 95. Brown only clears at lightness 24 to 25, a dark chocolate, which is `cocoa`. Kraft is offered anyway because brown paper is what a bouquet actually comes in, and the check line tells the truth per bouquet: fine behind roses and lotus, poor behind daisies and sunflowers.
  - **The ribbon is muted, `s: 46, l: 72`.** At 72 saturation it came out a hot coral or a hot green beside pastel blooms and pulled the eye off the flowers. The hue still comes from the paper, which is what keeps it separate; only the shout is gone.
  - **The ribbon does NOT follow the paper.** Each of the twelve papers carries its own hand-picked `r`, so choosing one sets the ribbon once; dragging the paper hue or lightness afterwards leaves it exactly where it is, and the ribbon slider overrides it for good. It used to be derived 165 degrees off the paper hue and recomputed on every slider move, which made it slide around under the sender while they were still choosing a colour. It is written to the link as `wr`.
  - **A pattern's ink goes the way there is ROOM, via `inkFor()`.** Fixed at 35 steps darker it vanished on a dark paper, and most papers are dark now that mid tones are out. Above lightness 55 it goes down, below it goes up. Newspaper, Polka dot, Gingham and Stripes all take it.
  - **Newspaper, Polka dot and Crinkle were painting in hard-coded colours** left from when each paper was one fixed colour: newsprint at hue 210, dots at a near white 350, fibres at browns 26 and 34. On a blue sheet they were brown specks and invisible dots. They derive from the paper now. If a new pattern is added, give it `wrap` and derive.
  - **Six materials, and between them they cover the whole range**: nothing, print, crease, weave, grid, film. Solid, Newspaper, Kraft, Linen, Grid, Cellophane. Korean wrap, tissue and deckle edge went because each was a subtler version of one of these and the row stopped being a choice.
  - **Grid is a PRINT and Linen is a WEAVE, and the numbers keep them apart.** Grid is a single thin rule every 26px; linen is threads every 5px at a low alpha with the odd slub. Drawn at similar densities the two are indistinguishable, which is why the gap is deliberate.
  - **`paintPattern` still handles six retired ids**: `korean`, `tissue`, `deckle`, `dots`, `gingham` and `stripe`. The first three came and went this session; the last three are named by `WRAPS`. **Delete any of those cases and old links break.**
  - **Kraft is deliberately soft.** At 34 creases with a 20 step tonal swing it read as crumpled foil; kraft is matte and its folds are gentle. It is 20 creases at half the swing and thinner lines.
  - **Cellophane is the one wrap you see through, and it needed no reordering.** Everything green and every bloom is already painted before the paper goes on, which is the rule the whole composition rests on, so `paintPanel` just drops the panel's alpha when the material carries a `sheer` figure. `patternCello` then paints its gloss at full strength on top. Reset `globalAlpha` at the end of `paintPanel` or every later panel inherits the sheerness.
  - **Crinkle was Brown paper, and it is creases now, not fibre.** The old texture was a speckle at 0.10 alpha and the honest answer to "what is the difference between Plain and this" was almost nothing. It draws 34 creases, each a shallow three point curve with a lit side and a shadowed side, both toned from the paper. **The id is still `kraft`**, because links name it; only the label changed, since the paper is whatever colour the sender picked and calling it brown described something it no longer is.
  - **The check line is the point of the rebuild.** `wrapContrast()` measures the paper against every bloom actually in the bouquet and warns below 2.0, with an "Adjust it for me" that calls `fixWrapLightness()`. That moves lightness the LEAST distance that clears, in whichever direction is nearer, which is often **darker**: with blooms spread over lightness 52 to 72, going up runs into the pale ones first. `goToStep` re-runs it on arrival, because the bouquet it measures against was still being picked when the step was built.
- **Every preview column carries the picker's own label, and that is load bearing, not decoration.** `.bq-pick-layout` is `align-items: start`, and the preview was the one thing on the step with no label above it, so its frame began level with the picker's LABEL rather than with the picker's first tile and rode about 22px high. Both boxes now start at 323px on the foliage step. `.bq-preview-col` had to become a flex column for it.
- **The last three steps preview the REVEAL, not just the note.** The card colour, the words and the backdrop were each chosen blind and only met at the reveal. The first version showed the note alone, which dropped the bouquet halfway through the wizard and stopped the preview being a preview of the same object; it is the bouquet, the card tucked into it, on the backdrop, and **only what the step is choosing changes**. Every holder paints the backdrop, so the ground does not change under the sender between step 4 and step 6.
  - `refreshNotePreviews(repaintBouquet)` walks every `[data-note-preview]` on the page, since the three steps are three separate sections and a single node cannot sit in all of them. Driven from the letter inputs, from picking a card colour or a backdrop, from `goToStep` and from `initResize`.
  - **The bouquet is repainted only when asked.** Typing fires this on every keystroke, and rebuilding an arrangement per character is real work for a picture that has not changed, so the letter step passes `false`. The `clientWidth > 0` test is the other half: a canvas on a `display: none` step measures 0 and `renderBouquetCanvas` falls back to a 320 wide bouquet, which then has the wrong height set on it when the step is finally shown.
  - **`data-note-mode` says whether the card is shut or open.** Shut on the card colour and backdrop steps, open on the letter step, which is the one where the words have to be readable while they are typed.
  - **The open note is anchored to the BOTTOM of the stage, not centred on it**, at 86 percent width. Centred and full width the bouquet came out as two slivers above and below, which reads as a note with an accident behind it. Anchored low it grows upward like a card lifted out of the wrap and the blooms stay visible above it: 94px of bouquet with a normal message, still 36px with the full 600 characters, where a centred note would have run off the top.
  - **The message scrolls inside the note rather than growing it**: a 600 character letter would otherwise push the preview past the picker beside it and the step would resize as it was typed, which is the exact thing the 980px card was unified to stop. It is left genuinely empty rather than filled with a placeholder string, so the stylesheet's `:empty` rule can show the grey hint.
  - **The preview column stays 280px on all six steps.** The card tag overlaps the wrap rather than sitting beside it, which is how the reveal composes them anyway, so a bouquet and a card fit. Widening only the last three would make the frame jump between steps 3 and 4, which is the resizing the card was unified to stop.
  - `.bq-note-bouquet` carries `data-no-tooltip`: these are illustrations of a choice being made, not a bouquet anyone is exploring, the same reason the landing page's examples opt out.
- **The drag hint is INSIDE the preview frame now**, pinned across its top at `z-index` 2 with `pointer-events: none`. The bouquet paints from about a fifth of the way down its 400 by 500 box, so the hint sits on canvas the bouquet never reaches.
- **The wrapping paper is painted on the canvas, not layered over it,** and it is ONE sheet. `CONE_TOP_HALF` / `SHOULDER_Y` / `SIDE_CURVE` define a single silhouette; `paperBack` and `coneFrontPath` both use it, and `coneRightSide` / `coneBottomAndLeftSide` are literally shared, so the sides of the front meet the back exactly. The sheet behind rises to ONE point at the centre (`BACK_TIP_Y`), each side sweeping up to it in a single curve: a row of separate corners reads as several bits of paper rather than one folded sheet. `SIDE_CURVE` holds the sides wide well down the sleeve before they draw in, which keeps the opening broad; a straight taper narrows it far too fast.
- **A bouquet is 5 to 12 stems** (`MIN_FLOWERS` / `MAX_FLOWERS`). Five is the floor because three left the wrap looking empty however the foliage was tuned. Bouquets shared before that floor existed can hold fewer and still render correctly: `decodeState` only requires at least one, the renderer takes any count, and the minimum applies solely to bouquets being built now. Every count-based tier below therefore keeps its branches for 3 and 4, which now serve only those older links.
- **THE PAPER NO LONGER MOVES WHEN A STEM IS ADDED.** `NOTCH_Y` and `BACK_TIP_Y` were tiers stepping at 4, 5, 7 and 9, so they held still for two or three stems and then JUMPED 6 to 12 units at a threshold: adding a flower made the whole wrapper bounce while the bouquet itself barely changed. Interpolating the tiers was tried first and was not enough, since spread smoothly they still moved the paper about 10 units per stem. They are now FLAT above 5 stems, at 286 and 84, the old middle of the range, so every count a sender can build draws the same paper: measured, the movement per added stem went from a worst case of 20 to **0**. The tiers were written when `MIN_FLOWERS` was 3 and the case they protect against is a deep opening under a tiny bunch, which can now only arrive from a share link made before the floor existed, so 3 and 4 keep their old smaller geometry exactly. The cost, stated plainly: a 5 stem bouquet gets an opening 12 units deeper than it used to and a 12 stem one 6 units shallower.
- **Three things are sized from the stem count,** all by `setNotchForCount`, which `buildArrangement` calls itself rather than trusting the caller so the paper and the bloom placement can never work from different values: `NOTCH_Y` (a deep opening under few flowers is mostly bare paper), `BACK_TIP_Y` (a tall point over a small bunch is a paper cone with a few flowers in it), and `STEM_COUNT`, which the greenery reads for density and length. Spread the tiers over the range that can actually occur: when the minimum moved to five, tiers that stepped at four and six put nearly every bouquet in the top tier and the variation collapsed. The front sweep's control point is tied to `NOTCH_Y`, not a fixed height, or a shallow opening ends up with its control above its own end point and the curve inverts.
- **The bunch may be wider than the paper, but only above it.** `BOUQUET_HALF` exceeds `CONE_TOP_HALF`, so flowers spread past the wrap once they clear the shoulder, which is how a real bouquet sits and what stops a small sleeve looking empty. Below the shoulder the sleeve is the limit, so nothing ever pokes out of the side of the paper itself. `ENVELOPE_BLEND` eases between the two, or blooms just above the paper snap outward.
- **Everything green and every bloom is painted BEFORE `paperFront`.** The paper then cuts across whatever sits low in the opening, which is how a real bouquet looks, and it is also why nothing can end up perched on top of the sleeve. Combined with `clipToEnvelope` it is what keeps leaves from straying outside the wrapper: below the paper edge they are hidden, wider than the sleeve they are clipped.
- **Three geometry helpers, and they must agree.** `coneHalfWidth(y)` is how wide the paper is; `frontTopAt(x)` is where the front edge sits, and is kept in step with the drawn path by hand, so change both together; `envelopeHalf(y)` is how wide the bouquet may be at a given height.
- **Patterns are painted through a clip.** Each panel builds its path then calls `paintPanel(ctx, wrap, dl)`, which clips, fills the base tone, runs `paintPattern`, then lays a translucent shade for folds. Every pattern is drawn across the whole 400x500 space rather than per panel, so one continuous sheet runs across the creases, and all of them are seeded so a link rebuilds identical paper.
- **Palette colours live in the JS, not the CSS.** `WRAPS`, `CARDS` and `BACKDROPS` are HSL values applied to swatches inline, because the canvas derives fold and shadow tones arithmetically via `tone()`. There are deliberately no `.wrap-*` / `.card-*` / `.bg-*` classes. Each `WRAPS` entry carries its own hand-picked `ribbon` colour, since a tone derived from a patterned sheet has nothing consistent to sit against.
- **Paper is a background, so it has to be darker than the flowers.** Sage, blush, polka dot, gingham and stripes all sat between lightness 70 and 94, at or above the pale blooms, and the bouquet came out as a flat sheet with slightly different pale shapes on it. They were brought down until there is something behind the flowers; measuring the median luminance change where blooms are painted over paper, sage went 91 to 133 and stripes 69 to 104. Only two pale papers remain, newspaper and brown paper, and both carry a dense printed pattern that holds the bunch on its own. Blush and polka dot were also the same pink to within four degrees of hue, one plain and one dotted, which is not two choices: `blush` is now a warm peach, and `picnic` is named Gingham after the pattern it actually draws. **The ids did not change**, only names, colours and ink.
- **Colour is per species, not per bouquet.** `state.hues` maps species id to hue, `hueFor()` falls back to that species' default in `SPECIES`, and `stemHue()` nudges individual stems of the same species a few degrees apart by seed. Each flower tile carries its own slider. Only hues that differ from the default are written to the link, under `hs`.
- **Every swatch carries a measured hairline, and it has to be a pseudo element.** The pale swatches had no edge at all: White is `#f8f8f7` on the paper box's cream `#fff9e3`, which is **1.01:1**, and the ring it replaced was 0.08 alpha, so at 1.06:1 it did not outline the tile it was drawn for. Newsprint was 1.25 and Cellophane 1.17, and Snow on the card grid and Cream on the backdrop grid are the same colour as the page behind them. `.bq-swatch::after` at `rgba(29,100,102,0.28)` measures 1.53:1 against a White tile and 1.55:1 against the cream box, while staying at 1.21:1 on the Black tile so it does not shout on the dark papers. **It cannot go back to being an inset `box-shadow` on `.bq-swatch` itself**: the paper and material swatches carry a `.bq-swatch-canvas` at `inset: 0`, and a positioned child paints over an inset shadow. The check badge is z-index 2 and stays above the ring's 1.
- **Twelve papers at four columns, six materials at three by two at every width.** Left on `auto-fit` these reflowed into uneven rows as the column narrowed and at the narrowest collapsed to one, so every one of these grids is a fixed count with a media query rather than `auto-fit`.
- **The wrap step's two columns must come out level, and the ratio is what does it.** The three sliders sat under the paper swatches, which made the left column a label, three rows of swatches, three sliders and the check line against a right column holding a label and three rows of tiles: 391px against 336, and the left box came to rest directly on the nav buttons. The sliders moved right, which flipped it to 391 against 558 and pushed the card past its 700 `min-height`. Both fixes are needed together: the material grid went to three by two so the right column loses a row, and `.bq-wrap-controls` went from `1.6fr 1fr` to **`1.25fr 1fr`**. Measured after: 383 and 385, card back to 700, material tiles 81px rather than 69, and 132px of clearance above the buttons. **Check both columns and the card height after touching either one**, since the two move against each other.
- **`.bq-wrap-controls` is `align-items: stretch`, and it has to be.** The left box's height follows how many lines the check message wraps to, so at `start` the two columns lined up only by coincidence: on a paper that passes the message is one line, the box ended at 660 and the ribbon slider hung 21px below it, while a warning wrapped to two lines and they matched. `.bq-wrap-check` also reserves **two lines** (`min-height: 2.9em`), or the whole block grows and shrinks by 21px every time a swatch is clicked, which is visible movement directly under the cursor doing the clicking. Both are needed: stretch levels the columns, the reserve stops the step breathing.
- **The three sliders are one group under one heading.** As three peers of the Material label above them, "Or mix your own" sat directly under the material tiles and read as being about the material. `.bq-slider-group` carries the picker label and the three inside it take `.bq-control-sub`, which is lighter, so the column has one level of hierarchy rather than four labels of equal weight.
- **`.bq-nav` carries `padding-top: 30px` as well as `margin-top: auto`.** The auto margin is what keeps Continue in the same place on every step, but it gives NO gap at all on a step whose content already fills the card: on the catalogue and the template gallery the last row of pictures ran straight into the Back button and the two read as one block. The padding is a minimum the auto margin cannot provide. Measured after: every step has at least 30px from its last content to the buttons.
- **One card, every step: 980px, and the number is not arbitrary.** It is the widest the card can be while the flower grid still holds four columns, since five need 646px of content and 980 leaves 620 after the padding, the 280px preview and the gap. Wider and the eight species fall 5 and 3. Before this the card was 640 on four steps, 900 on flowers and 1040 on wrap, and the preview shrank from 280 to 260 on the wrap step, so the page resized as you moved through the wizard: measured heights ran 722, 800, 843, 532, 539, 532. **`.bq-card` carries `min-height: 700px` and `margin-top: auto` on its nav**, which puts every step within 5px of the same height and the Continue button within 5px of the same place; it had been jumping 145px. The three text-only steps cap their own content at 620px and centre it, so a wider card does not stretch a letter into a banner. Mobile clears the min-height, since there you scroll.
- **THE TOOLTIP IS POSITIONED IN THE HOLDER, BUT MEASURED FROM THE CANVAS, and the offset between the two has to be added.** It was not, so the name and meaning floated far above the bloom they described, clamped against the top of the frame. In the studio the canvas is centred in a stage larger than itself, so `canvas.getBoundingClientRect()` minus `holder.getBoundingClientRect()` is the correction. Measured after: the tip sits 7.8px above the bloom's top edge and is centred on it to the pixel.
- **Blooms can be pointed at.** `renderBouquetCanvas` records every bloom's centre and radius on the canvas as `_blooms`, converted to CSS pixels so a pointer position needs no rescaling, and `attachBloomTooltip` hit tests it back to front. One `pointer` handler serves both hover and tap: it branches on `pointerType`, so a mouse gets hover and a finger gets tap, with a second tap dismissing. It applies to the live preview and the received bouquet, but a canvas can opt out with `data-no-tooltip`, which the landing page's examples do: those are illustrations, not a bouquet anyone is exploring.
- **A tier holding one stem puts that stem at its own midpoint.** With four stems or fewer every tier holds exactly one, so the whole bunch used to collapse onto the centre line as a vertical stack of overlapping blooms. `wholeBunchFan` measures the fan across the bunch as a whole below that count, and widens `spreadX` while it does, since the count based width is at its narrowest exactly when the stems most need telling apart. A finished bouquet is at least `MIN_FLOWERS`, so this shows in the live preview while picking and in share links made before that minimum existed.
- **The drag hint sits ABOVE the preview,** not under it, so it is read before the bouquet rather than found after it, and it only appears once there is a bouquet to rearrange.
- **The word in the interface is "foliage", never "greenery".** The step was called both, one in the progress dots and the other in its own heading. The code names follow it (`state.foliages`, `FOLIAGE`, `foliageSprig`, `#foliageGrid`), with the single exception of `greenery(ctx)`, the drawing pass. Landing page copy uses the same word.
- **Foliage is a sender choice, and it is drawn in three passes.** A scattered backdrop across the whole bunch first, then a fan rising from under the opening, then a weave low among the fill blooms. The backdrop is the one that stops the bouquet reading as empty: the fan radiates from a single point, so by the time it reaches the flowers it has spread far too thin to fill the gaps between them. Eight kinds including "None", which is the flower grid's count exactly, so the picker fills four columns by two on a wide screen and two by four on a phone with no orphan tile either way, and **up to two can be chosen and mixed** (`state.foliages`, capped by `MAX_FOLIAGE`). With two, each draws about 0.62 of its usual density and is nudged round by a different angle, so a pair reads as a fuller mix rather than simply twice the foliage. "None" is exclusive: picking it clears the rest, and picking a real kind drops it. A third pick pushes the oldest out rather than being refused, so the tiles never dead end. `decodeState` accepts all three shapes the `g` key has had: absent, a single id, and an array. `FOLIAGE` entries carry their own `sprigs` and `collar` counts and colour; all three passes then scale their count and length by `STEM_COUNT`, since foliage tuned for nine stems buries three. Per kind counts are not interchangeable: eucalyptus has much the largest leaves, so the count that suits fern or baby's breath turns the middle of the bouquet solid green, and it runs deliberately lower than the rest. `collar` is the low central pass, so cutting it is what thins the centre specifically. `foliageSprig()` draws one sprig along a shared quadratic, and how much it carries follows its own length: with a fixed count the long sprigs came out as bare wire with a couple of leaves stranded at the end. `renderFoliageTile` calls the same routine, so a tile cannot drift from what the bouquet draws.

  - **Berries and Bear grass are the two that took the set to eight**, and both were picked to be unlike the five already there rather than to be classic: olive and ruscus are the obvious florist greens and both draw pointed leaves up a stem, which is what Leaves already is, so a grid holding all three would read as one choice printed three times.
  - **Berries is the only kind carrying two colours.** Its `hue`/`sat`/`light` is still the GREEN, because the shared stem stroke at the top of `foliageSprig` reads those three and a red stem is nonsense; the fruit rides along as `accent`. Three fruits to a cluster, not one, since a single circle on a spur reads as a bead on a wire, with the back two darker and one highlight on the whole cluster rather than on each fruit. Its counts were first set low on the reasoning that a cluster weighs more than a leaf; rendered, the bouquet came out visibly emptier than the same one under eucalyptus, so they run with the rest of the set.
  - **Bear grass skips the shared stem**, the only kind that does apart from `gyp`, because the stem IS the blade and there is nothing to hang on it. Each blade is a filled taper rather than a stroked line, or it reads as wire, and the per blade bow is what stops three blades from one origin looking like a drawn asterisk. Its blades were thinned from 2.2 to 1.7 at the base: at the original width three sprigs read as an agave rather than as grass.
- **The band spans the paper, measured not assumed.** It reads its width from `coneHalfWidth` above and `tailHalfWidth` below, at its own height, plus a hair of overhang. Fixed at 30 either side it was narrower than the roughly 39 the sleeve is there, so the ribbon looked like it was sitting on the wrap rather than passing around it.
- **The ribbon is a flat bow with no band behind it.** A band across the paper kept reading as a printed stripe. It is fill only, no outline, the fold inside each loop drawn as a darker shape rather than a line, and nothing symmetrical. Two scales apply: the whole bow is scaled as a unit so its proportions stay put while it is sized against the sleeve, and the loops carry a second, smaller scale of their own, since at the same size as the rest they ran about two and a half times the width of the gathered paper and made the bow read oversized. The two tails part at the knot and sweep away in opposite directions: crossed tails read as a drawn symbol of a bow, parted ones read as ribbon.

**The stored order IS the arrangement.** `buildArrangement` used to call `fanOrder` on its input every render, which meant a stem's place was derived and could not be edited. `fanOrder` now runs in exactly two places: `changeFlower`, so repeats of one species still spread through the bunch rather than being dealt in a row, and `decodeState` for links made before this. Everywhere else `state.flowers` is taken as the order it is dealt in, each stem carries `st.idx` back out through `canvas._blooms`, and dragging one bloom onto another is a swap of two array entries. `encodeState` writes `a: 1` to say the list is already in arrangement order; a link without `a` is older and gets fanned on the way in, so it renders exactly as its sender saw it.

**Dragging swaps, it does not reposition.** `attachBloomDrag` is attached only to a canvas carrying `data-drag-swap`, which is the flowers step's live preview and nothing else, and it sets `touch-action: none` on that canvas so a finger drag is not read as a page scroll. A free drop was the alternative and it fights the sender: `settleTip` pulls every bloom back inside the envelope and above the front paper edge, so a flower dropped low or wide visibly springs somewhere else. Swapping keeps the shape the arrangement gave the bunch and moves only which flower stands where. The rings drawn during a drag go straight onto the canvas under a reset transform, since `_blooms` is recorded in CSS pixels already.

**Composition.** Blooms are placed first and stems drawn to reach them, the reverse of how it once worked. `buildArrangement` deals the sender's stems round robin into the three `TIERS`, back, middle and front. Each tier sits lower, narrower and slightly larger than the one behind, and alternate tiers carry a half step `stagger` so blooms fall into the gaps of the tier behind rather than lining up in columns. Two tiers is not enough: a dome plus a low fill leaves a visible gap across the middle and reads as two rows. Height within a tier comes from each flower's own seed, since a repeating pattern of fixed offsets reads as rows. `relaxTips` packs blooms at 0.62 of their combined radius rather than holding them a full radius apart, because real bunches overlap and polite spacing leaves paper showing between every flower. `settleTip` enforces the only two rules: a bloom must sit inside the envelope, and its centre must stay above the front paper's edge so it is never mostly hidden. The paper may still cut across its lower petals, which is exactly how a flower down in the wrap should look.

Things learned the hard way here, all of them only visible by rendering and looking:

- The fill blooms must follow the V down, lowest in the middle. Sat level across, they leave a wedge of bare paper below them, and seeing flowers there is the entire point of dropping the front.
- The greenery fan starts just under the opening, not at the tie. Started at the tie, almost every sprig falls behind the front of the wrap and the foliage choice does nothing. It is also kept fairly upright, since sprigs thrown wide land under the sweeping edge and are swallowed, and long enough to reach up between the blooms or a full bouquet simply covers the lot. Roughly every third sprig is a long one that breaks the top line, since cut foliage never comes trimmed to a single height.
- Foliage colours need real saturation. At sat 16 the eucalyptus was drawing perfectly well and was still invisible against kraft.
- Bloom size is a composition control. Large heads sit three across the mouth of the wrap and swallow everything behind them.

`bloomReach()` is how far a species paints below its origin. Lotus and lavender grow upward from an origin that `bloomOriginNudge` pushes down, so their reach is a small constant rather than the radius, and it already accounts for the nudge: do not add the nudge on top of it when reasoning about clearance.

**The reveal must not depend on `requestAnimationFrame`.** It does not fire while the document is hidden, and a link opened in a background tab, the normal case when tapping a link in a chat app, left the recipient with a blank stage: nothing painted, and the `revealed` class that fades in the canvas and the card never added. `renderFinal` paints synchronously, again on a timeout, and `initResize` redraws on `visibilitychange` and `pageshow`.

**Tile grids use `auto-fit`, not a fixed column count.** A tile's min content width is its 100px canvas plus padding, so a fixed `repeat(3, 1fr)` could not shrink below about 126px per column and the last column overflowed the grid and slid under the sticky preview panel.

**The flower tiles carry the name and the meaning only.** They used to carry a three line blurb under the meaning as well, which made the picking screen far taller than it needed to be; the shared garden's tiles show a name and a meaning, and these now match. `.fblurb` stays in the stylesheet because the foliage tiles still use it for their note.

**The flower tiles are centred.** They were left aligned for a while, on the argument that centred text starts at a different x on every line and a grid of tiles then has no common edge to read down. That was overruled: the picture and the stepper were centred anyway, so the words hanging left read as misaligned with the flower above them rather than as a column. `.bq-tile-hue` needs `align-self: stretch` under `align-items: center`, or the slider shrinks to its content. The blurb reserves a fixed three lines rather than relying on its character count: the eight blurbs are all 34 to 36 characters, but lavender's shorter words pack into fewer lines and left its tile shorter than the rest. Equal characters does not mean equal lines.

**The letter tag sits BEHIND the canvas** (`z-index` 1 against the canvas's 2), overlapping the sleeve. The canvas is transparent everywhere the bouquet is not painted, so the paper hides the card's inner edge and it reads as genuinely tucked into the wrap rather than propped beside it. Its position is a balance: pushed further in, the sleeve covers "Tap to open" and it stops reading as tappable.

**Every dimension in `drawLavender` scales with the height it is given.** The petal width was once a fixed 14 regardless, so when bloom sizes came down the spike kept its old width and read as short and fat. The ratios in there are the original numbers divided by the height they were drawn at; if you change one, change them as a set.

**A canvas is a bad flex item.** It carries an intrinsic size, and flex items may shrink below their stated width, so a canvas set to `width: 100%` inside a flex container collapses to its own intrinsic width instead of filling the box. Both the landing page card and one of the throwaway test harnesses hit this. Use `display: block` with `margin: 0 auto` to centre a canvas, not flex.

The previous version of all three files is kept in `bouquet/_previous/` since the project has no version control.

### Bouquet: the builder FORKS IN TWO

The first screen is a fork, not a step. `TRACKS` holds two step lists and `STEPS` is whichever one is live, so `goToStep`, the progress bar and the resize handler all keep working against one array without knowing which track they are on.

| track | steps | ends in |
|---|---|---|
| `physical` | city, pick, note, delivery, pay, done | a mock order from a florist |
| `digital` | flowers, foliage, wrap, card, letter, bg, reveal | the share link, exactly as before |

- **`setTrack(name)` reassigns `STEPS` and rebuilds the dots.** `#bqProgress` is now EMPTY in the HTML and built by `renderProgress()`, because the two tracks have different lengths and different names. Anything that hard codes seven dots breaks the moment the physical track is showing.
- **The mode chooser and the template gallery are in neither list.** They are `.bq-step` sections like everything else, so `goToStep` shows them by the same mechanism, but `STEPS.indexOf` returns -1 for them and `CHROMELESS` hides the progress bar. They are the questions that decide which bouquet you are making, not steps in making one.
- **Nothing about the share link changed.** `encodeState` and `decodeState` are untouched and still describe a digital bouquet only. A physical order is an order, not a gift you forward, so it has no link. `boot()` still checks `?b=` before anything else, so a received bouquet never sees the fork.
- **The landing page still loads this file** to draw its illustration, and `boot()` still returns immediately when `#bqBuilder` is absent. That guard now protects a great deal more code than it used to.

#### Physical: a mock Indonesian checkout

- **`CITIES`, `FLORISTS` and `CATALOGUE` are placeholder data**: **two** cities with their own ongkir, three florists each, and **six** bouquets attributed round robin so the catalogue always reads as local without needing six entries per city. It was six cities and nine bouquets. A placeholder that looks like a real offer is worse than an obviously short one, and six bouquets fill the grid at both three and two columns with no orphan tile.
- **Every catalogue entry carries `img: null`, and that is the placeholder switch.** While it is null the tile paints a labelled photo frame at 4:3; the moment a path is put there it renders a real photograph instead. That is the whole change needed when a florist sends their pictures, and it is why the frame is photo shaped rather than a drawn bouquet: a physical product is sold with a photograph.
- **The three payment methods are QRIS, virtual account and e-wallet, and all three are MOCKS.** They were chosen partly because none of them asks for a card number, which is how Indonesian checkout actually works and also means this flow never has a card field to get wrong. Nothing is transmitted anywhere and no money moves.
- **The QR decodes to nothing on purpose.** `drawMockQR` paints the three finder squares so it reads as a QRIS at a glance and random modules everywhere else, so a phone pointed at it simply fails to find a code rather than being sent somewhere. It is seeded off the order so it does not reshuffle on every repaint.
- **The virtual account prefix is 8808, which is not issued to any Indonesian bank.** A realistic looking prefix could be mistaken for an account that receives money. Every payment panel also says in words that it is a demo.
- **The total is a real sum of two real figures**, `physTotals()` adding the bouquet price to the city's ongkir, so the arithmetic on screen is honest even though the payment is not.
- Each step gates its own Continue: the card needs all three fields, delivery needs a name, at least eight digits of phone, ten characters of address and a date, and the date input's `min` is today, since a florist cannot deliver into the past.

#### Digital: nine templates

- **A template holds FIVE species, and where the repeats fall is a rule rather than a preference.** Ten stems drawn from two or three species read as a bunch of one flower with a garnish, which is not what a template is for. Two rules hold, and both were checked programmatically over all the templates rather than by eye:
  1. **No two NEIGHBOURING entries in `state.flowers` may be the same species.** The list is dealt round robin into the three tiers, so neighbours land side by side in the same region of the bunch.
  2. **A species' copies must sit at indices whose remainder on THREE differs.** There are three tiers and `buildArrangement` deals `index % 3`, so two copies at 2 and 5 both land in the front tier however far apart they look in the array. Rule 1 alone passes that pair and the bouquet still comes out with the repeats stacked.
- **Checking the array is not checking the bouquet.** A list can look beautifully mixed and still deal three roses into one tier, which is why the second rule is about the remainder and not the distance. If a template is ever edited by hand, re-run both tests over `TEMPLATES` rather than reading the lists.

- **A template is TEN stems and TWO foliages.** It was six and one, and that left every template looking like a hand of flowers rather than a bouquet somebody would send: the wrap read as mostly paper, and one foliage at the density tuned for nine stems cannot fill the gaps between them. `MAX_FLOWERS` is 12 and `MAX_FOLIAGE` is 2, so this sits near the top of what the builder itself allows, which is the point: a template must never promise something a sender could not make by hand. The two foliages are picked to be UNLIKE each other, since the mixer drops each to 0.62 density; two leafy kinds together read as one denser leafy kind.
- **FIVE presets and a sixth tile that is blank.** "Build your own" is IN the grid rather than a button underneath it, which fills three by two at every width and makes building from nothing one of the six choices rather than the thing you fall back to when none of the five fit. Its art slot is 175px to match the preset canvases, which are capped at 140 wide and painted at a fixed 5:4.
- **A template is nothing but a preset of `state`**, which is why it costs so little: every one renders through the same arrangement code as a hand built bouquet, so a template tile cannot promise something the builder would not produce.
- **Picking one lands on the LETTER step, not the reveal.** The words are the one thing a template cannot supply. Every other step is already answered and still reachable by walking back, so it is a shortcut rather than a lock.
- **`syncBuilderToState()` rebuilds every control after a template is applied**, and it deliberately does NOT call `initWrapStep`. That one binds the three sliders, which live outside the grid it clears, so calling it twice binds them twice; `refreshWrapStep` is the safe half. `initFlowerGrid`, `initFoliageGrid` and `initSwatchGrid` all clear their own container first, so re-running those is safe.
- **`markSwatch` only unlocks the Continue button once it has actually found the swatch.** Enabling it regardless would let a template naming a palette id that no longer exists walk the sender past a step with nothing chosen.
- **`buildWrap(h, s, l, pattern, ribbonHue)` was extracted out of `currentWrap()`** so the templates can describe a paper without going through `state`. Hand rolling that object at the call site got `pattern` and `ribbon` wrong on the first attempt, which is exactly the drift the extraction prevents: `currentWrap` returns `{id, name, h, s, l, pattern, ink, ribbon:{h,s,l}}`, not the `p`/`r` shorthand the template data uses.
- **The template canvas is capped at 140px wide, and that is arithmetic not taste.** `renderBouquetCanvas` takes its height from `clientWidth` at a fixed 5:4, so a 300px column paints a 375px tall bouquet and three rows of those run the card past 1300px.
- **They are painted on ARRIVAL, not at boot.** A canvas inside a step that is still `display: none` measures zero, the same rule the note previews already follow.

#### The digital builder is ONE SCREEN: the studio

**Much of the bouquet section above describes six separate step screens with a 280px preview column. That structure is gone from the running page.** The markup still carries the six sections, and `buildStudio()` in `bouquet-sketch.js` MOVES their controls into one `#bqStudio` screen at boot and then removes the empty sections. The notes above about each control (the paper check, the swatch hairline, foliage mixing, the note preview modes) all still hold; only where they sit changed.

- **Laptop is the Floret reference**: a rail of five tabs on the left, the bouquet large in the middle with the chosen stems along its foot, the options for that tab on the right ending in a Done button. The studio is one screen tall and the options panel scrolls inside itself.
- **Phone is the Humation customiser reference**: the bouquet pinned across the top (`--stage-h`, 38vh), the tabs pinned under it, the options scrolling beneath, Done fixed at the foot, and the selected flower's colour and count in a one row panel fixed just above Done.
- **The tabs run Paper, Flowers, Foliage, Card, Backdrop. PAPER IS FIRST**, since the paper is what the bouquet is built into. `renderLivePreview` therefore draws the empty paper when the studio exists and no stems are picked; it draws as a clean cone with its ribbon. "Build your own" lands on Paper.
- **The Paper tab is the twelve presets, then a row of eight `RIBBONS`, then a Custom drop-down** holding the materials and the three sliders. Ribbon swatches use the ribbon's own fixed 46 saturation and 72 lightness, so a swatch is exactly the colour drawn. Custom opens itself on arrival when the current paper matches none of the twelve.
- **Every tap on a flower tile adds a stem** and selects that flower for the colour and count panel; its minus is the way back down.
- **Flowers and foliage are TWO columns of WIDE tiles**, picture beside the name and meaning (or the foliage's note), because eight tiles three across left a gap. Every tile is a fixed 70px (66 on a phone), the name one line and the note clamped to two, or the rows followed the words and came out 70, 82 and 96 tall. The picture is drawn 62px wide in a 42px column and spills into the padding: its 100 by 84 box is mostly clear margin, and at 42px the bloom was 25px across. The papers, materials, cards and backdrops already fill their rows and keep their counts, with the same corner and chosen outline.
- **THERE IS NO PAPER CONTRAST LINE in the studio.** Paper is chosen before any flowers, so it had nothing to measure. `#wrapCheck` is removed at build; `paintCheck` already returns when it is missing.
- **A CARD AND A BACKDROP ARE ALWAYS SET, and that is a bug fix, not a nicety.** Done lets a bouquet through on five flowers alone, and a bouquet encoded with no card or backdrop is REJECTED by `decodeState` ("unknown palette id"), so its recipient got the broken link page. The old wizard gated both steps, which is why it never showed. `showStudio` sets Snow and Cream and marks them in their grids; Done sets them again. **Anything that can reach the reveal without visiting a step must give that step's state a valid value.**
- **THE CARD IS REQUIRED OF A HAND BUILT BOUQUET TOO, and a press that leads nowhere now says why.** Done used to go live on a picked backdrop alone, so a bouquet could be revealed and sent with no name on the card and nothing written in it; the template path had always asked for both. `missingForBouquet()` is the one list, so the button's label, whether Done is live and the words in the notice can never disagree. The card colour and the backdrop are NOT in it, since both default to Snow and Cream and a bouquet encoded without them is refused by `decodeState`.
  - **The notice exists because the button could do NOTHING.** While something is missing the label reads "Write your card" or "Pick a backdrop" and the press navigates there, but when you are already ON that tab there is nowhere to send you, so `next.tab` was null, `next.action` undefined and the press was silently ignored. It names what is still needed instead.
  - **It is a panel, not `window.alert`.** A blocking system dialog on a page dressed like this reads as an error the page did not expect, and it cannot point at the thing it is about. `.bq-need` is the project's own cream panel, anchored above the button that was just pressed, and it clears itself after six seconds or as soon as the press succeeds.
- **DONE WAITS FOR THE BOUQUET TO BE READY, and one button says what comes next until then.** `studioNext()` decides: under five stems it goes to Flowers ("Next: Flowers" from Paper, "Add N more" elsewhere); a hand built bouquet is ready only once a backdrop has been PICKED (`bgPicked`, set by a tap on `#bgGrid`, never by the Cream default that keeps links valid), and until then the laptop's button reads "Next: Foliage", "Next: Card" and so on, and "Pick a backdrop" on the last tab; a bouquet from a TEMPLATE is ready once the card's To and message are written, with "Write your card" until then, since the template already chose everything else. On a phone the button is shown only when ready (`.is-ready`); the arrows move between tabs.
- **No full size eye button, no watermark behind the bouquet, no Templates link.** On a phone the foot carries Previous and Next arrows; Previous on Paper is the way back to the templates. A laptop has no arrows, since the rail is always in view.
- **Sharing is ONE button for links**: `buildShareMenu()` moves copy, WhatsApp and email into a small menu. Where there is no hover and `navigator.share` exists it opens the phone's own share sheet instead; dismissing that sheet (`AbortError`) must not open the menu.
- **Send to a friend is its OWN button, always shown whenever accounts are configured**, because the phone's share sheet cannot reach friends on this site. Signed out it opens sign in, with no friends it opens the friends panel, otherwise the send dialog.
- **The reveal's buttons are one row**: Back, Share, Send to a friend, Start over, each 46px tall, in a column widened to 660. On a phone they are two by two. `renderFinal` sets the panel's `display` INLINE (flex for the sender, none for a recipient), so the phone grid is written as `.bq-share-panel:not([style*="none"])` with `!important`; a plain `!important` showed a recipient the sender's buttons.
- **Five tabs for seven old steps.** Card colour and the letter share the Card tab; the reveal is the Done button. `goToStep` still accepts every old name and `STUDIO_OF` maps it to a tab, so a template landing on `"letter"` and the reveal's Back naming `"bg"` work unchanged.
- **Everything was MOVED, nothing rewritten.** Every grid, field and canvas keeps its id and listeners. The old Continue and Back buttons are kept inside a hidden `.bq-legacy-nav`, because the gating code still reads and sets their `disabled`. Delete them and several `getElementById(...).addEventListener` calls in `initNav` throw.
- **A flower tile is a picture, a name and a meaning.** The stepper and per tile colour slider moved to one `#bqAdjust` panel for the selected flower (`studioPick`).
- **The studio stage is `.bq-studio-stage`, never `.bq-stage`.** That name belongs to the reveal, which caps it at 400px and at 240 on a phone; borrowing it shrank the phone band to 240 wide.
- **The studio fades in on OPACITY ONLY.** Every other step uses `bqFadeUp`, whose fill mode leaves a `transform` applied, and a transformed ancestor becomes the containing block for `position: fixed`. The phone's Done bar and colour panel are fixed inside the studio and would land at the foot of the studio instead of the screen.
- **The physical track is untouched** and still uses its section cards and numbered progress dots. `#bqProgress` is hidden on the studio (`CHROMELESS` includes `"studio"`).
- **The builder takes THE GARDENS' PALETTE in CREAM WITH WHITE ACCENTS**, set in the palette block of `bouquet-style.css`: cream (`#fff9e3`) panels with a warm `#efe6c8` hairline, WHITE tiles, chosen-stem chips, colour panel and fields ringed `#bde0d6` that turn `#26a69a` when chosen, the corner icons' sky ring on the rail, a PALE SKY TO WHITE stage (faded into cream it wrapped a kraft bouquet in yellow and the paper went muddy; the first screen's pictures use the same ground), and dark teal for text and Done. The mint whites it was first built in appeared on no other page.
- **The first screen is "How should it arrive?" with two picture cards**, built by `buildModeCards()` over the existing `#modePhysical` and `#modeDigital` buttons: a bouquet drawn by the real renderer (kraft with a delivery badge; a navy bouquet inside a phone outline with a link badge), a title and one short line. The picture's height follows the window on a laptop so the card is filled, and on a phone each card is a compact row. `paintModeCards()` runs on arrival and on resize, since a canvas on a hidden step measures zero.
- **The blob shapes and flat colour per step from the skincare and honey references were tried and taken out.** Those references are for the LANDING PAGE, later. The builder follows the florist and customiser references only.

#### A bouquet can arrive with the person who sent it

**AN OPTION ON THE REVEAL: your gardener stands beside the bouquet, holding it out.** Off by default, because most bouquets are sent by people who have never been near the studio.

- **THE LOOK TRAVELS IN THE LINK, as `gd`**, rather than being looked up from an account. Most of these go through a chat app to somebody who has never been here; looked up, the option would appear to do nothing in exactly the case it exists for.
- **`decodeState` MUST NOT REQUIRE IT.** Every link ever shared lacks the key, which is the rule already written down here: anything this project may not have written must not be required on the way back in.
- **`trimLook` TAKES TWO THINGS OUT, and the second is PRIVACY rather than size.** Every empty field goes, since null, empty string and empty object all mean the default and `AvatarDraw` puts the default back. Then `about` and `name` go: the reveal draws neither, and somebody's cosiest place and favourite snack should not ride along in a link they send to a group chat. Those belong to the guest book, where they are offered on purpose. Measured on a real saved gardener: **447 characters whole, 318 stripped**, on a link that is about 300 without it.
- **THE FIGURE GETS ITS OWN CANVAS, not the bouquet's.** The bouquet is rendered, MEASURED for what it actually painted, scaled to fit and rendered again, so anything drawn into that canvas is scaled by whatever the bouquet happened to need. A separate canvas also leaves the letter tag, which tucks under the wrap at `z-index` 1, exactly where it is.
- **THEY STAND ON NOTHING.** A cut bouquet is not planted in a meadow, so there is no ground and no hill to bury their feet in, which is the one place this differs from both gardens.
- **`#bqGardener[hidden] { display: none !important }` IS LOAD BEARING.** `hidden` loses to any author rule, and this element sets its own `display: block`. Third time in this project.
- **THE TOGGLE IS THE SENDER'S ONLY.** A recipient is looking at a finished thing, and showing it to them would let them turn OFF the person who sent it, which is somebody else's choice. With no gardener built it is DISABLED and says where to build one, rather than being a checkbox that does nothing.
- **THE LOOK IS COPIED INTO `state`, not referenced.** `GardenGardener` keeps one object and hands it out, so writing the same reference in would make editing a gardener silently rewrite a bouquet already built.
- **`bouquet-index.html` NOW LOADS `garden-gardener.js` AND `avatar-draw.js`.** The flower on the gardener's head is drawn by `drawSpeciesBloom`, which this page already defines in its own sketch, and `avatar-draw.js` reads it at DRAW time rather than at load, so the tag order does not matter.
- **A CACHED SKETCH COST A ROUND HERE.** The page kept running the previous `bouquet-sketch.js` through several reloads, including one with a cache-busting query on the HTML, which does nothing for a `<script src>` inside it. `encodeState.toString().indexOf("compact.gd")` is what settled it, and `fetch(url, {cache:"reload"})` on the script itself followed by a reload is what fixed it. **Check that the function you edited is the function that is running before believing a result.**

#### The garden cursor

A flat blue five petalled flower at rest, shrinking to a sparkle over anything clickable. It is an inline SVG data URI so no image file is added. The full account is under "`garden-cursor.js` owns the chrome every page shares" below; the thing to know here is that every rule it writes carries `!important`, so a `cursor: pointer` added anywhere in this page's stylesheet will simply not take.

### The viewport meta, and why the gardens read as tiny on a phone

**Both garden pages had no `<meta name="viewport">` at all, and that single missing line was the cause of the whole complaint.** Without it a phone lays a page out at **980 CSS pixels** and then scales the result down to fit the screen. So `innerWidth` reports 980, `matchMedia("(max-width: 768px)")` reports **false**, and every phone rule in both garden stylesheets was dead code that had never once matched. The sizes in those blocks were not wrong; the page simply never admitted it was on a phone.

- **Measure this numerically, never by looking.** A page laid out at 980 and scaled down looks exactly like a page laid out at 375 with everything too small, which is precisely how it was described. `matchMedia(...).matches` is the one line that separates the two, and the browser pane's viewport emulation is itself unreliable here, so check `innerWidth` and the media query together rather than trusting either.
- **It changes what p5 measures too, and that is the risk worth knowing.** `width` went from 980 to the real device width, so every `width < 720` branch in both sketches now fires on a phone for the first time. Those branches were written for phones, so this is them finally running, but it means a phone is now taking code paths nothing had ever exercised.
- **There is deliberately NO `maximum-scale`.** The old iOS script set `maximum-scale=1`, which blocks pinch zoom and takes the page away from anyone who needs to magnify it. The only thing it bought was stopping iOS zooming in on a focused field, which the 16px floor below does without that cost. That script is deleted from both pages; it never worked anyway, since the meta it reached for was not there.
- **The 16px floor on anything you type into is now in ALL FOUR stylesheets**, at the end of each, and it is written wide on purpose: `input`, `textarea` and `select` by type rather than scoped to a card. iOS zooms the page in on a focused field under 16px and does not zoom back out. The account overlay, the username claim screen and the friends panel are all built against `document.body` by other modules with their own markup, so a selector scoped to `.gg-card` would miss them, and the miss would only ever show on a real iPhone. Sliders are excluded, since a `range` is not typed into. Checked after on all four pages at 375: the only control left under 16px is the music volume slider.
- **Verified after, at 375 wide**: the media query matches, the p5 canvas is 375 by 812 rather than 980 wide, `.gg-card` is 343 (94vw), the title 25px, the line under it 15px, the buttons 46px tall, the picker two columns, the sign-in field 16px, and no page scrolls sideways.

**One trap that cost a round here: the HTML is indented with NON-BREAKING SPACES in places.** `personal-garden-index.html` line 11 begins `\xc2\xa0 <meta charset="UTF-8">`, a U+00A0 and then an ordinary space. A `replace()` written against two ordinary spaces matches nothing and **fails silently**, reporting success while changing the file not at all. Anchor a text edit on the tag itself, never on the whitespace in front of it, and check the file afterwards rather than trusting the script's own exit.

### Do not put anything above `<!DOCTYPE html>`

All four pages were briefly rendering in **quirks mode**, because a Supabase CDN tag and a `config.js` tag had been added above the doctype. Anything before the doctype makes the browser ignore it, and quirks mode silently changes layout on every page. Three of the four also loaded their own sketch a second time up there, which threw `SyntaxError: Identifier 'SPECIES' has already been declared` on both gardens and, on the personal garden, put the sketch tag back in the HTML that CLAUDE.md specifically says must not carry it.

The two Supabase tags now sit inside `<head>` on all four pages and the duplicate sketch tags are gone. `document.compatMode` reads `CSS1Compat` again everywhere. **If layout ever goes strange across the whole project at once, check `document.compatMode` before anything else.**

**`config.js` at the repo root is the ONE config**, holding `window.SUPABASE_URL` and `window.SUPABASE_ANON_KEY`, and all four pages load it. There was briefly a second at `personal-garden/supabase-config.js` which loaded *after* it and reassigned both values back to their placeholders, so real keys were silently discarded and accounts never switched on. That file is deleted; do not reintroduce a per page config.

The Supabase client is pinned to `@2.45.4` on all four pages rather than a floating `@2`, so every page loads the version the auth code was written against. The personal garden was loading it twice.

**The project is published.** `kenoijam/Gratitude-Garden` is a public repo served by GitHub Pages from `main` at the repository root, so pushing to `main` publishes: `https://kenoijam.github.io/Gratitude-Garden/`. That URL is what belongs in Supabase's Site URL and Redirect URLs, alongside localhost.

### Landing page (`index.html`)

**Card text is solid, never translucent, and one card still fails.** The three cards' descriptions were `rgba(...,0.78)` and `0.82`, mixing with the card behind them, and all three failed WCAG AA for body text: 3.19 on the green card, 3.77 on the yellow, 3.30 on the blue. Solid colours put the yellow and blue cards at 5.92 and 4.98. **The green card is capped at 3.95 even with pure cream text**, because its gradient runs to `#3a9e90`, and against that lightest stop cream is only 3.08. Fixing it properly means darkening the gradient, roughly `#164f51, #1f6f66, #2a8378`, which would take it to 4.31 at the worst point. That is a visible change to a card colour and has not been made. Card *titles* are large text and clear the 3.0 threshold on their own.

**Body copy is `#2f6260` and that is a floor, not a preference.** `.section-desc` sat at `#457f7f` and failed WCAG AA on every ground it is used on: 4.33 on cream, 4.10 on pale blue, 3.32 on the stronger sky, against a 4.5 requirement. It is 6.56, 6.21 and 5.03 now. **Check any new body colour against the darkest ground it will sit on**, which is `--sky`.

**Every section is one flat colour and every join is a CURVE, not a fade.** The curve is an ellipse in the neighbouring section's colour, pulled 60px outside the section, 100px tall and 110 percent wide, clipped by `overflow: hidden` so the edge reads as a soft roll. The tips section always worked this way; it is now the page's one divider.

```
hero     sky to a warm horizon, meadow over it, grass SOLID
about    cream       <- grass curve          753px  0.84 screens
gardens  pale blue   <- cream curve         1104    1.23
flowers  cream       <- pale blue curve      939    1.04
wisdom   dark teal   <- cream curve          721    0.80
start    cream       <- dark teal curve      669    0.74
footer   dark teal   <- cream curve
```

- **A curve beats a gradient here, and it is worth knowing why.** Fades across a section washed over the copy twice: once About faded from 64 percent while its last paragraph ran to 90, so the ground changed value as you read down and the text looked blurred. `.section-desc` was also `opacity: 0.8`, mixing the text with whatever was behind it, and is now a solid `#457f7f`. A curve is a shape, so it can never do that, and it reads as a join rather than as a section that could not decide on a colour.
- **Anything inside a section with a curve needs `position: relative` and a z-index,** or the curve paints over it. `.catalogue-header` and `.flowers-grid` carry it, as `.wisdom-inner` always did.
- **A section's bottom matches its top wherever the bottom was bigger.** Three were: about at 120 against 100, wisdom and the closing section at 140, and about again on mobile at 99 against 56. They are 100, 100, 100 and 56 now. The three that already sat under their top clearance were left alone, since the instruction was to shrink rather than re-balance, so gardens and the flower guide keep 61 and the footer 34. **The bottom padding is not the bottom clearance either**: about and the closing section each carry 24px of their own margin down there and about on mobile carries 27, which is why 124px of padding lands on 100 and 29px lands on 56. This cost the two shortest sections the height they had been padded to hold: about 0.84 to 0.81, wisdom 0.80 to 0.76, closing 0.74 to 0.70.

**The closing section is PALE BLUE, and `footer::before` moves with it.** The page ran hero, cream, pale blue, cream, dark teal, cream, which made it cream twice in three with only a dark teal band between them. In pale blue the run alternates properly. The curve into the footer is painted in the colour of the section above it, so it is pale blue too; miss that and the footer gets a cream roll off a blue section. **The card's border had to change with the ground**: white on pale blue is 1.11:1 and `--sky` against that ground is 1.23, so neither drew the card's edge; it is `rgba(29,100,102,0.26)`, measured at 1.49 on the card and 1.47 on the ground.

**THEY SIT WITH THEIR LEGS OVER THE EDGE, AND THEY SAY SOMETHING WHEN YOU REACH FOR THEM.** They were standing and silent, and both halves changed in the same round.

- **`paintSeated(ctx, look, cx, seatY, h)` ANCHORS AT THE HIP, not at the sole**, and that anchor is nearly the whole of the pose. `paintAt` hangs a figure by `FOOT`, which is right for ground and wrong for an edge: a seated figure hung that way floats above the thing it is meant to be on.
- **THE BEND IS THE CUE, NOT THE LENGTH, and two attempts went the other way first.** A shorter leg was the obvious reading of "the thighs point at the viewer, so only the shin shows", and it read as **a short person standing behind the card**, because a straight leg hanging from a hip is what standing looks like whatever its length. A wide bar of thigh drawn end on was the second try, and it was invisible the moment anybody wore a skirt: a skirt flares past the hem and covers exactly that band.
- **WHAT READS IS THE KNEE.** The thigh goes down and OUT to a knee wider than the hip, then the shin drops straight. That zigzag is a bent leg and nothing else, at any size, under any garment. It is ONE stroke per leg with a round join, because the join IS the knee and a mitred corner reads as an elbow; each starts inside the torso so the hip is a join rather than a seam.
- **`SEAT_DROP` IS 0 NOW.** The figure reaches as far below the hip as a standing one, and that is deliberate: shortening it removes the thing there is to look at without adding the thing that reads.
- **THE SHOES FOLLOW THE KNEES, AND THE OFFSETS ARE `drawFeet`'S OWN.** It draws a 30 wide shoe at `lx - 8` and `rx - 4`, so the standing shoe CENTRES sit at `lx + 7` and `rx + 11`; `legLX`/`legRX` work back from the knee through those two numbers. Got wrong once, and the shoes sat eleven units inside the legs they belonged to.
- **`SEAT_BOX` IS EXPORTED SO THE PAGE NEED KNOW NO GEOMETRY.** It says what fraction of the figure stands above `seatY` and what hangs below, and `perch()` splits its canvas in that proportion and sets the negative bottom margin from it. `bottom: 100%` alone puts the whole canvas above the edge, which is the standing position again.
- **THEY WENT FROM 62px TO 80px WIDE**, because a tenth of a small figure is ten pixels and at that size the entire pose was invisible.
- **A FIGURE THAT ANSWERS YOU IS A CONTROL**, so the old note that these take no pointer events no longer applies. The rule it came from still does and is a different rule: the flower cursor marks a control, and a large box you happen to be able to click is not one. So **the hit test is on the FIGURE, not the canvas**, recorded by the draw as `c._fig`, which is the same thing `gardenerHit` does in both gardens.
- **THE CANVAS STILL TAKES THE EVENTS, AND THAT WAS CHECKED RATHER THAN ASSUMED.** Listening on the parent instead would swallow nothing at all, but the cursor file's hook is `canvas[data-gg-hot="1"]`, scoped to a canvas, so the sparkle could not then be shown. Probed with `document.elementFromPoint` with the canvas made transparent: underneath the closing card's figure is `.cta-inner`'s own padding and underneath the footer's is `.footer-top` itself, so **no link or button is covered at either position**. Re-run that probe if either one moves.
- **WHAT THEY SAY IS ENCOURAGEMENT AND A NUDGE TO PLANT, and deliberately not the other two things.** Facts about the flowers belong to the guide further up the page and would be the same sentences twice; how the site works belongs to the three cards. What nothing else on the page says is the thing these exist for, that whatever you noticed today is enough.
- **ONE BUBBLE ELEMENT, MOVED**, rather than one per figure. Only one is ever pointed at, and a second panel left over from the last hover is the kind of thing that survives a resize and never leaves.
- **THE NOTCH POINTS AT THE HEAD, NOT AT THE MIDDLE OF THE PANEL.** These sit 8 and 9 percent from the right edge, so a 210px panel centred on one runs off the window and has to be pulled back; at `left: 50%` the notch then pointed at empty air beside them. `--notch` is set in JS and clamped 14px off each end so it cannot hang past a rounded corner. It is TWO rotated squares, which is the fix the music hint already carries.
- **A TAP PATS AS WELL AS SPEAKS.** Both gardens already answer a press on a gardener with a wink and a heart, and one sitting here refusing would be the odd one out. The frame loop runs ONLY while a pat is alive and stops itself, since this page is still and a permanent loop for two small figures is a cost for nothing.
- **FIVE ON THE PAGE, NOT TWO, AND THEY RUN DOWN IT.** On the About feature cards, on the three garden cards, on the flower ring, on the closing card and on the footer's rule. The note this replaces said two and no more, on the argument that the page already carries eleven hero flowers, three card pictures and eight guide blooms. What changed is that they are no longer decoration: they SIT and they answer you, so each is a thing to find rather than the same figure printed again. Without a gardener of your own each spot shows a DIFFERENT template, or the five are one stranger printed five times; with one they are all yours.
- **EVERY HOST NEEDS `position: relative`**, or `bottom: 100%` resolves against whatever ancestor happens to be positioned and the figure lands in another section. The ring's own perch lives INSIDE `#flowerRing` for that reason, which is safe because the ring APPENDS its blooms and leader lines rather than clearing itself.
- **NOTHING CLICKABLE IS UNDERNEATH ANY OF THEM, and that was swept rather than sampled.** Every 8 by 10 pixels of all five canvases was probed with `document.elementFromPoint` against `a, button, summary, input, select, textarea, [role=button]` with the canvas made transparent: all five come back clean at 1440. **Re-run that sweep if any of them moves**, and note that three sample points is not enough, since a `ul` box is far wider than its links and reports as covered when nothing is.
- **ABOUT'S ONE HIDES AT 1100, NOT 768.** That section is a grid of title, copy and cards, and below about 1000 it STACKS, which puts the copy column directly above the cards and the figure on top of the Read more fold. 1100 is where the page's side padding already drops.
- **STILL GONE UNDER 768px**, bubble and all. Verified at 375: `display: none`, no sideways scroll.

**TWO PERCHED GARDENERS ON THE WHOLE PAGE AND NO MORE.** One on the closing card's top edge and one on the footer's rule. The page already carries eleven hero flowers, three card pictures, eight guide blooms and five gardeners in the band, and another repeated figure past that stops being charm and starts competing.

- **THEY ARE YOURS IF YOU HAVE BUILT ONE**, falling back to a template otherwise, which is what makes them worth the pixels: a stranger's figure standing on a card is decoration, and your own standing there is the page remembering you.
- **NOT LINKS, no labels, `pointer-events: none`.** The rule already written down is that the flower cursor marks a CONTROL and a large box you happen to be able to click is not one.
- **EACH ONE LIVES INSIDE THE THING IT STANDS ON** so `bottom: 100%` puts its feet exactly on that edge: the closing card rather than `.cta`, whose padding is set in three separate places, and `.footer-bottom` rather than `<footer>`, since the rule they stand on IS that box's top border.
- **The footer's is on the RIGHT.** On the left it stood on top of the social icons; the right of that rule is the foot of the Explore column, which runs out four links earlier.
- **Gone under 768px.** The column is 375 wide there and either of them would be standing on copy rather than beside it.

**THE PAGE IS CALLED THE GARDENER'S STUDIO.** It was "build your gardener", the one page on a site of places named after the verb rather than the thing, so in a list beside The Personal Garden, The Shared Garden and The Bouquet Builder it read as a feature rather than a fourth place. **The INVITATION is still "build your gardener"**, on the buttons and the links that lead there, exactly the way the bouquet card says build a bouquet under the name The Bouquet Builder. Four places carry the name: the page's `<title>` and `h1`, the hero object's label, the footer's Explore column and the gardener band's copy.

**THE FOOTER SAYS WHAT IT IS AND THEN STOPS.** It carried a paragraph describing the project and a three line note about what an account buys, which is the whole of the landing page said again at the bottom of the landing page. `.footer-desc` is DELETED rather than merely unused, and the join note is one line. The reference this was laid out from puts an invitation, a mark and some links in that space and nothing else; the explaining is what the six sections above are for. Measured after: the footer is 450px at 1024 where it was comfortably past 500.

**THE FOOTER'S SIGN UP MAKES AN ACCOUNT, NOT A MAILING LIST, and that is the whole reason it is there.** The uncomfyworld reference puts a newsletter field in its footer; this project has no mailing list and no backend for one, so a box asking for an email with nothing behind it would be the single control on an otherwise honest page that does not do what it says. It HAS accounts, and the footer was the one place with no way into them.

- **It is a BUTTON, not a field.** An input would promise that typing in it is the thing that signs you up, and the real form has two fields and lives in `garden-account.js`.
- **It opens `GardenAccount.openSignIn()`**, which is what the chip in the corner already opens, so there is one sign in on the page rather than two. Signed in it opens the friends panel instead, and with accounts not configured it says so on the button rather than opening nothing.
- **THE SOCIAL ICON ROW IS GONE, Instagram with it.** It held Instagram at
  `gratitudegarden.id` and a Linktree icon, both as inline SVG. **The logo at
  the foot of this same footer has always linked to that same Linktree**, so
  one of the two was a duplicate of a link ten lines below it, and a Linktree
  carries Instagram, which is what a Linktree is for. The logo is the one way
  out now. `.footer-social` and its `a` rules are still in the stylesheet,
  unused, and the Instagram handle is recorded here so it is not lost.
- **`.footer-col ul` ALREADY SETS `flex-direction: column`** and outranks a bare class, so the social row has to be scoped `.footer-col ul.footer-social` or the two icons stack.
- Explore gained Build your gardener, so all four pages are named there.

**HISTORY, AND THE GULF IS THE LIVE PART: THE FOOTER IS ONE COLUMN NOW.**
With "Explore" cut there is nothing to put in a second column, so
`.footer-top` is a `1fr` grid. **Anything that ever puts two things back in
this row has to give each its own column rather than push them to the
edges**, which is what the rest of this note is about.

**THE FOOTER WAS TWO COLUMNS, NOT TWO EDGES.** `.footer-top` was `justify-content: space-between` on a 939px row carrying 403px of content, which left a **535px gulf** between Gratitude Garden and Explore, and the links were `align-items: flex-end` so they were ragged down their left side against the page edge. It is an even two column grid with a 3rem gap now, both columns left aligned, and the brand description can run to 340px rather than 260 since it has half the row. Measured after: the gap between the columns is 51px.

- **The vertical pair is even, and it had to be measured rather than set.** The gap above the divider is the 2.5rem margin under `.footer-top`, which reads 43px. `.footer-bottom` centres its credit in whatever is left after its padding, which adds about 12px on top, so 1.5rem read 38 and 2.5rem read 55. At **1.8rem** the gap under the divider reads 43 and matches the one above it exactly.
- **The phone block stacks a GRID now.** It set `flex-direction: column`, which does nothing to a grid, so it also needs `grid-template-columns: 1fr` or the two columns stay side by side on a phone.

**Every curved section clears its curve by the same amount: 100px on desktop, 56px on mobile.** The curve is `top: -60px; height: 100px`, so it dips 40px INTO the section below it, and the gap between that and the first line of copy is what reads as headroom. It was 20px in the footer against 124 in the closing section. **The top padding is not the clearance**: `.about`, `.gardens`, `.catalogue` and `.cta` each carry 24px between their padding and their first painted element and `.wisdom` and the footer carry none, which is why 116 and 140 both land on 100. Measure the first painted child, do not read the padding, and force `.reveal` elements `visible` first or its 24px transform is counted as spacing.
  - **The footer is set three times and the later rule wins every time.** Its base rule, the 1100px block and the 768px block all set `padding`, and the two blocks were overriding the headroom outright. This is the same trap as `.cta` being set twice in the mobile block.
  - **The cost was paid by `.gardens` and `.catalogue`,** which went from 1.23 and 1.04 screens to 1.26 and 1.08. `.about` and `.cta` were the two that LOST height, and they were already the shortest, so the padding their tops gave up was added to their bottoms and both hold their tuned 0.84 and 0.74 exactly.
- **A curve is only visible where two colours meet,** so the colours decide where the curves can go.
- **Every curve points DOWN, and there are no exceptions left.** A section curves into the one below by carrying a `::before` in the colour above, never a `::after` in the colour below. The tips section used to be the only one with a curve on both edges and the only one curving upward; the closing section carries that join on its own top now, and the footer carries the last one.
- **About's curve is a second curve, and that is deliberate but unsettled.** The meadow's ground already has a curved top edge from the hills, so `.about::before` puts another curve a short way below it. It was left out twice for exactly that reason and is now in on purpose, to see whether it reads as layered ground or as a mistake. **If it is the second, delete `.about::before` and the `position`/`overflow` on `.about`; that is the whole change.**
- **The flower guide's eight tiles are white with a `1.5px solid var(--sky)` border**, so that section must never take a sky ground or the border vanishes. It is cream. The cards do not need a border to read, because every one carries `box-shadow: 0 8px 32px rgba(29,100,102,0.10)` which draws its edge whatever the ground.
- **The PALE card is `#8fcfbe`, the meadow's own teal, and the personal garden holds it now.** The personal and bouquet cards swapped: the personal garden is the pale teal, the bouquet carries the dark green gradient, and every ink, badge, small print note, hint, fold button and chevron swapped with them, including the two inline note icons in `index.html`, which were drawn one for a dark ground and one for a pale one. `--bouquet-ink` is renamed **`--pale-card-ink`**, since it belongs to whichever card is pale rather than to the bouquet. All fifteen text elements were re-measured against the gradient colour actually behind each one, not against the card's worst stop: the lowest is the bouquet's small print at 5.29. **Measure a card's text against the gradient AT THAT ELEMENT'S POSITION.** Checking everything against the lightest stop reported two false failures, because the badge and the small print sit at the top of the card where the gradient is at its darkest. The teal was originally chosen for the bouquet because: the front strip of the hero's ground. It ties the card back to the top of the page and, more to the point, it is the only candidate that moved the HUE:

  | candidate | vs its ground | vs the yellow card beside it |
  |---|---|---|
  | `--sky` | L1.23 **dH4** | L1.19 |
  | `#8fcfbe` | L1.59 **dH16** | L1.53 |

  **Luminance alone is not enough when two colours share a hue.** Sky measured better than every pale alternative and still read as the same colour as the section behind it, because four degrees of hue is nothing. This is the lesson the whole colour pass kept teaching: check hue distance alongside contrast, and check a card against both of its neighbours, its ground and the card beside it.
- **Anything written on the bouquet card uses `--bouquet-ink`, `#14494b`.** Plain `--darkteal` on that teal measures 3.86, under the 4.5 body text needs; this is 5.68. The title, the description, the small print, the hint and the badge all take it, and so does the fold chevron on a phone.
- **Section heights are tuned, not accidental.** Nothing on the page should run much past one screen or fall much under three quarters of one. About was 0.74 wedged between a 1.00 hero and a 1.23 cards section; merging it into a single cream run with the cards instead produced a 1858px block, two full screens against neighbours of about one, which was worse. Splitting them and padding the ends is what balances it: 1.00, 0.84, 1.23, 1.04, 0.80, 0.74.
- **Three sections carry extra padding for that, and all three are scoped to desktop.** `.about` 130px, `.wisdom` and `.cta` 140px, against the standard 85px. Stacked into one column the copy wraps and they are already in proportion, so the mobile block sets 72px and 56px. **`.cta` is set twice in that block** and the later rule wins, so change both.
- **About is padded 130px rather than the standard 85px,** and 72px rather than 37px on a phone. At the standard padding it was 0.74 of a screen wedged between a 1.00 hero and a 1.23 cards section and read as a strip rather than a stop. It is 0.84 now, and running it into the cards as one cream region of about 1860px is the other half of that fix. The override is scoped: stacked into one column its copy wraps and it is already the tallest section, so the desktop value there would pad out something that needs no help.
- **The hero ends on a straight horizon, and that is deliberate.** Two other things were tried there and both were wrong for the same reason: **the ground already has a curved top edge from the hills**, so fading the grass out, or giving About a curve of its own, put a second soft edge a few pixels under the first. The meadow now stops on a clean line and the next curve is a whole section lower down.
- **A section with `overflow: hidden` does not clip the flower modal,** which is `position: fixed` and has no transformed ancestor. Adding a transform or a filter to a section would break that.

Section order is `home, about, gardens, flowers, wisdom, start`. There was a `how` section between about and gardens, one line per experience; it went because the three cards under it already show what it described, in the same order, with pictures. Adding or moving a section means four edits, not one: the markup, the `.side-nav-item` order and its `data-section`, the `sectionIds` array that drives the scroll spy, and the styles. All four must agree or the nav highlights the wrong thing. The hero's second button points at `#flowers` for the same reason: it used to point at `#how`.

**The three card buttons are one fill, and the dark card adds a ring.** All three are dark teal with a cream label. That measures 4.06 against the pale teal card and 6.04 against the yellow one, but **1.24 against the dark green one, and no single fill can fix that**: clearing 3:1 against the yellow card needs a luminance under 0.26 and clearing it against the dark green card needs over 0.52, so no colour does both. `.btn-on-dark` keeps the same fill and adds a cream inset ring, 4.29 against that card, and there it is the ring that draws the shape. `.btn-card-light` is still in the stylesheet; nothing uses it now.

**The bouquet has a panel too, and it is CSS rather than canvas.** `#bouquetShow::before` fills the builder's own backdrop form, `linear-gradient(160deg, ...)` from `bouquet-sketch.js:175`, with the garden's sky rather than one of the eight presets, so the row reads as three framed pictures. No hills and no ground, because a cut bouquet is not planted in a meadow. **It has to be a `::before` on the slot and not a fill on the canvas:** the letter tag tucks under the wrap at `z-index` 1 with the canvas at 2, so an opaque canvas would swallow it, and at `z-index` 0 the panel sits behind both. It stops 22px short of the bottom, where the garden canvases stop, since that strip belongs to the hint line.

**A badge's ICON has to swap with its card too.** The card swap moved every background, border and text colour but left the two inline SVGs alone, so REFLECT kept a white icon after its card went pale and GIVE kept a dark teal one after its card went dark. GIVE's simply was not there. Icons are inline `stroke` and `fill` attributes in `index.html`, not CSS, which is why a stylesheet-wide swap misses them.

**A card's badge and its small print share one tint.** The bouquet card's note carried a yellow wash while the badge directly above it carried a white one, so two chips on the same card were different colours, and both of the other cards already matched. The note takes `.badge-bouquet`'s values exactly, and its icon follows its text to cream. **The shapes stay different on purpose**: the badge is a 50px pill and the note a 12px rounded rectangle, on all three cards, because the badge is a label and the note is a sentence.

**The pale cards' badges and small print are a tint, never a white pill.** The personal card's were `rgba(255,255,255,0.62)` and `0.58` while the other two carried an 0.08 to 0.15 wash, so it read as noticeably heavier than the row it sits in. It takes the yellow card's treatment, which is the other pale card.

**One filled button per group, the rest outline.** The page had no `.btn-primary` on it at all: the hero carried two outline buttons and the closing section three, so the two most important actions on the page were also the quietest things on it. `Personal Garden` in the closing section is solid; everything beside it stays outline.

**The sky belongs to the hero, the sun belongs to the gardens, and both now run everywhere.** The page carried two clouds and two suns: the hero drew a rounded bar with two circles sitting on it, the gardens drew a symmetric trio, the hero's sun was a plain disc that pulsed and the gardens' was a soft glow with twelve rays. They were swapped, so the whole project draws one of each.
  - **The cloud lives in four places now**, and they all use the hero's fractions of the bar's width W: the bar is W by 0.269W with its top 0.19W down, bump one is 0.433W at 0.138W from the left flush with the top, bump two is 0.314W at 0.456W and 0.052W down, at alpha 0.9. Those are `drawClouds()` in both garden sketches and `cloud()` in `index.html`'s card panels, plus the hero's own CSS which is where the numbers came from. `c.size` is still the old centre circle diameter so stored clouds are untouched; W is 1.6 of it, the width the old trio spanned.
  - **The hero's sun is inline SVG, not a gradient**, because the rays have to be the shape `drawSunGradient()` draws: eight circles from r60 inward at rising opacity, then twelve rays from r55 to r90. **It is positioned off its DISC, not its box.** The svg is 180 units wide but only 120 of that is disc, so at 132px the disc is the 88px the old circle was, and `top` and `right` are pulled back by the 22px of ray that now sits outside it. It does not pulse, because the gardens' does not.
  - **p5's `draw()` is rAF driven and the browser pane is hidden here**, so a garden loads with `frameCount` at 0 and an empty canvas. Call `redraw()` a few times before sampling pixels, or you will measure a blank sky and think the clouds are broken.

**The bouquet is inset from its panel at BOTH ends.** `availH` takes 22 for the hint strip and then 8 twice, top and bottom. With only the top 8 the painted bottom landed at 278, exactly where the panel's 2px ring runs, and the wrap covered 104 of the 552 device pixels across it, so the frame read as broken open at the foot. The ring is on the `::before` at `z-index` 0 and the canvas is at 2, so the canvas always wins there; the fix is to keep the bouquet off it.

**THE LANDING PAGE'S PERSONAL CARD TOOLTIP IS NOW THE OLD GARDEN ONE, and the two have deliberately diverged.** The card copied the garden's five row box to the pixel, `Mood:`, `Shaped by:`, `Entry:`, a rule and the date. The garden's own box has since been cut to a glance, because tapping a flower there opens the book. The card is a still picture of a garden with nothing to tap, so the long box is still the more useful thing to show and it was left alone. **If it is ever brought back into line, the tooltip gets SHORTER, which only loosens the `headY` arithmetic below rather than breaking it.**

**One of the two personal card blooms carries an `Entry:` line and the other does not.** That is what says the journal field exists and is optional, which is also how the garden behaves: it shows the line only when something was written. It costs 15px of tooltip, 93 to 108, and the rose still clears its own head at `headY` 166 with 20px to spare.

**Opacity on text is the same bug as a translucent colour, and the audit has to read it.** `.section-desc` was caught years-equivalent ago; three more were not, because a contrast check that reads `color` and composites it over the ground **silently ignores `opacity`** and reports the solid number. Measured properly: `.cs-hint` was 2.76, 2.75 and 3.11 at 11.56px, `.hero-subtitle` 3.50 at 17.85px, `.flower-modal-quote` 4.31 at 16.15px. They are 5.06/4.55/4.52, 5.78 and 4.94 now. `.cs-hint` sits at 0.87, the point all three cards clear 4.5; the hero subtitle went solid at `#2f6260`, the body copy floor; the modal quote at 0.86. **Include `opacity` in any contrast check on this page**, and check the rendered number rather than the declared colour.

**The hero text is centred by auto margins, not by a padding.** `.meadow-scene` already carries `margin-top: auto`, so a second auto margin on `.hero-text-block` splits the free space evenly and the block lands halfway between the top of the page and the flowers at any window height. With the old fixed `padding-top: 140px` it sat 160 from the top and 316 above the meadow, which was obvious the moment the button under it went. **Measure the balance against the meadow's first PAINTED pixel, not its canvas top:** the canvas is transparent sky for its top 28px, so measuring to its box reports 206 against 166 where the eye sees 206 against 194. Two margins that only existed to separate the copy from the button went with it, the 2.5rem under the block and the 1.8rem under the subtitle; left in, the second was 30px of dead space inside the block and the autos centred the box rather than the words. Mobile puts the 2.5rem back, since `height: auto` there leaves no free space for the autos to divide.

**A gradient reads by its HUE drift, not its luminance range.** The personal card's three stops all sat at roughly hue 163, and it looked like one flat colour despite a 0.084 luminance range that is **wider** than the yellow card's 0.062. The yellow card only reads as a gradient because it swings 51 degrees to pale green at the end. The personal card's last stop is now 52 degrees away, `#c9e6c4`, for a 0.188 range; its top half stays teal, so it is still the teal card.

**The three panels are matched by weight, and the bouquet's is the one that has to be tuned.** Run to `#f9ffff` its panel averaged 0.898 luminance against the two garden panels' 0.72, and on the dark card it separated at 6.09 against their 1.18 and 1.32, so the third card pulled the whole row. Ending on `#a9d9cf`, the garden's back hill tone, puts it at 0.716 and 4.93. It cannot match their separation exactly, because that is the dark card's doing, not the panel's.

**The hint lines say "Tap or hover".** Under 768px the cards fold and the blooms are tap-to-open, which the pointer handler has always supported, so "Hover" alone was wrong on every phone.

**The hero carries no button at all now.** It had two, then one, and the last one had the same problem as the two before it: it only scrolled further down the same page, which a scroll gesture and the side nav already do. Pointing it at About rather than the gardens would have made it scroll to the immediately adjacent section, the emptiest version of the same action, so it went instead. `.hero-buttons` and its two mobile rules went with it. The page's one filled button is the closing section's.

**The closing section's buttons wrap, never nowrap.** Three `nowrap` buttons measured wider than `.cta-inner` and ran straight out through both sides of it. The box is 820px and `.cta-buttons` wraps, so a longer label can only ever push a button onto a second row.

**The bouquet is called "The Bouquet Builder"**, parallel to "The Personal Garden" and "The Shared Garden". Any new copy uses that name; "Build a Bouquet" is gone from every page including the builder's own `<title>`.

**The bouquet has no section of its own.** It is the third card in `#gardens`, alongside the two garden cards, because a section of its own carried five numbered steps that simply restated the How it works column below it. Anything that introduces the bouquet belongs in that card or in `.how-col-bouquet`, not in a fourth place.

**NEITHER DOES THE GARDENER. It is a BAND at the foot of `#gardens`**, under the three cards and sharing their pale blue, and that is the colours deciding rather than taste. It had a section of its own between the flower guide and Wisdom, which was the ONLY gap a new section fits without recolouring: every section is one flat colour and every join is a curve painted in the colour ABOVE, and **the flower guide can never take pale blue**, because its eight white tiles are bordered in `--sky` and the border vanishes. A band needs no curve, no colour, no side-nav entry and no sparkle canvas, it sits far higher up the page, and it reads in the right order: here are the three places, and here is who stands in them.

- **IT MUST BE A SIBLING OF `.gardens-grid`, NOT A CHILD.** Put inside the grid it becomes a FOURTH CELL, which is the fourth-card outcome the band exists to avoid; measured that way it also left 294px of empty ground under the button. As a direct child of the section it ends 59px above the curve, which is the section's own bottom padding.
- **THE BUTTON UNDER THE ROW GOES TO THE CHOICES, WHICH IS WHAT IT SAYS.** It read "Or build one from nothing" and pointed at the bare build page, which opens the EDITOR for anybody who has already made a gardener: a button inviting you to start showed you the middle of something you were half way through. It says "Start customising" and carries `?start=1`, which shows the gallery WITHOUT clearing anything, so walking back out leaves the saved gardener as it was.
- **THE FIVE EXAMPLES ARE LINKS, and each carries `?t=`**, so pressing one opens the build page already wearing that gardener. They looked pressable and were not, and the answer was to make them the templates rather than to make them look inert. No card panel behind them: five white cards in a row directly under three white garden cards reads as a second set of cards.
- **They read `AvatarDraw.TEMPLATES`**, which is the same list the build page's gallery reads, so the row here and the gallery there cannot drift.
- **They bob, each on its own period**, or the five rise and fall together and the row reads as the page tilting. Same rule the hero's objects follow, and it is off under `prefers-reduced-motion`.
- **Three and two on a phone, not five.** Five across 375 gives each gardener about 62px of column, at which the flower on their head is ten pixels and the row reads as five smudges.

**The bouquet card's illustration is drawn by the bouquet's own renderer.** `index.html` loads `bouquet/bouquet-sketch.js` and calls `renderBouquetCanvas` on `#landingBouquet`, rather than carrying a ninth copy of the flower code that would drift the moment the bouquet changed. Two things make that safe, and both must stay true: `boot()` returns immediately when `#bqBuilder` is absent, so none of the builder runs on the home page; and every one of the landing page's own `drawTulip` style functions lives inside an IIFE, so it does not collide with the sketch's top level names. If either ever stops holding, the home page breaks loudly.

**The cards carry no bullet list.** Each had three perks under its paragraph, which said the same thing the paragraph above them had just said, in shorter words, and pushed the button off the bottom of the screen. Removing them took about 80px off every card. A card is now badge, title, paragraph, the small print line, the picture and the button.

**A RESIZE IS NOT A REASON TO FOLD ANYTHING, and on a phone it fires constantly.** `applyFolding` shuts every card, which is right when the layout crosses 768 and wrong at every other moment, and it was reached from the window resize handler by way of `initFolding`. iOS collapses its address bar as you scroll, which fires a RESIZE, so opening a card and then scrolling closed it again under your thumb. `applyFolding` now remembers which side of the breakpoint it last folded for and does nothing unless that changed, and the page's resize handler ignores anything that is not a WIDTH change, which also stops eleven canvases repainting for a scroll.

**The three cards fold on small screens.** Stacked in one column they ran to nearly three screens of scrolling, so under 768px each collapses to its badge and title behind a chevron and only one opens at a time. All three start closed. Two things are load bearing: `.gardens-grid` must switch to `grid-auto-rows: auto` there, since the `1fr` that keeps the row of three level on a wide screen makes every row as tall as the tallest in one column, so opening one card stretched the closed ones to match and the fold saved nothing; and the slot's `_paint` must run when a card opens, because a canvas inside a `display: none` box measures zero and comes back blank. Folded 151px each, 855px for the section; one open, 1500px, against about 2600px before.

**TOUCHING A HERO FLOWER THROWS THE GARDENS' OWN SPARKLE.** Nine four pointed stars, the geometry `drawNewestSparkles` uses, out and fading over 900ms, tinted by that flower's hue.

- **The hit test reads positions the DRAW recorded, not the data.** `allFlowers` and every `drawDaisy` style function are declared INSIDE `draw()`, so nothing outside that function can see them; a first attempt at a hit test against `allFlowers` threw a `ReferenceError` on every tap, silently, inside a pointer handler. `draw()` now pushes each bloom's landed position into a `hits` array as it paints it. That is better than the data anyway: it carries the sway, and it holds only the flowers that survived `minSpacing`, so what is tappable is exactly what is on the screen.
- **The pointer is converted through the canvas's measured width**, not by assuming its box matches its CSS width. In an embedded or scaled view the two differ, and the tap then lands nowhere near the flower under the finger.
- **The tick loop no longer returns early under `prefers-reduced-motion`.** Reduced motion opts out of the drifting sway, not out of an answer to a finger somebody deliberately put on a flower, so the loop runs when there is a burst alive and the sway stays still.
- The canvas needs `pointer-events: auto` set in JS, since a tap has to reach it at all.

**The hero flowers sway.** Both gardens sway, so a still hero was the odd one out. It is deliberately small: `SWAY` is 3.2px at the bloom and nothing at the base, since the stem's control points take a fraction of the same offset, and each flower is offset in the cycle by its own x or the whole row leans together and reads as the page tilting. It runs at about 30 frames rather than 60, only while the hero is on screen, and not at all under `prefers-reduced-motion`. The geometry is measured in `measure()` and cached: reading the element's box per frame was 30 forced layouts a second for a number that only changes on resize.

**Where a species repeats in the hero, the repeats are pulled well apart.** Three sunflowers at 44, 18 and 62 and two daisies at 15 and 52. They were 44, 38, 50 and 15, 15, and at a few degrees apart a repeat reads as the same flower drawn twice rather than two people's choices.

**All three cards share one picture slot.** `.card-art-slot` is a fixed 250px box under the copy and above the button, holding the two gardens and the bouquet alike. It is positioned, never flexed: a canvas carries an intrinsic size and a flex item may shrink below its stated width, so a canvas laid out by flex collapses to its intrinsic width.

The meadows were once full-bleed backdrops behind the copy under a gradient, and the bouquet could not join them there: a bouquet is tall and its paper and ribbon sit at the bottom, exactly where such a gradient is at its most opaque, so the card erased the most recognisable part of its own picture. A lavender spike paints well over twice the height it is given and grows upward from its origin, so `paintBloom` gives it a smaller head and a shorter stem than the round blooms; the meadow scenes that used to fill these slots hit the same thing and had to be retuned for it.

**All three cards hold one still picture,** the thing you end up with, and nothing moves. They ran a three slide loop for a while, stepping through each flow on a 3.6 second timer, and it was both too busy to read and too small to be accurate: every screen had to be shrunk to about half size to fit, and half size is where the real questions, dates and usernames stop being legible. One picture at full garden size says more. `CARD_SHOWS` in `index.html` holds the two gardens' flowers; the bouquet card's block further down draws its own, after `bouquet-sketch.js` has loaded.

- **A flower's position is `headY`, how far its bloom sits from the TOP of the frame, not the length of its stem.** Measured from the ground instead, making the frame taller pushed every head down with it and the tooltips stopped landing at `TOP_Y`. The stem is derived: `floorY - headY`.
- **The flowers are the size the garden draws them, not a size that fits.** Both gardens give their first ten flowers a radius of 28 to 36 and print white text over a halo of the flower's own colour: the personal garden prints **the whole date**, `08/30/2026`, at 13px with four offsets, and the shared garden the username at 16px with eight, cut at 11 characters. Neither size varies by species. This is why the personal card holds **two** flowers and the shared card three: the date is wider than the flower it is printed on, in the garden as much as here, so two dates have to be pushed to opposite sides of the frame and a third will not fit. At 375px the canvas is 219 wide and the two dates measure 32 to 96 and 123 to 187, which is the whole of the margin there is. Three usernames fit because a username is short, and three is also what says the garden is shared.
- **The reveal's flower tooltip is snow, like the gardens'.** `.bq-bloom-tip` was dark teal with cream text, which read as a different product's tooltip sitting on the same page. The gardens pop a near white box with dark text when you hover a flower, and it does now too.
- **The tooltip is placed by the gardens' own arithmetic:** `top = flowerY - radius * 1.5 - boxHeight - 5`, then pulled back inside the frame, which is why a flower near an edge gets a box that is no longer centred on it. That is the garden's behaviour, not a bug. The one change is the top of that clamp: it is `TOP_Y = 8`, which is where the bouquet canvas starts in the card alongside, so a message that runs off the top lands level with the bouquet instead of at an arbitrary 4. Each flower's `stem` is then chosen so its box does clamp there *and* still clears its own head, which is why they differ: the personal garden's box is five rows and the shared garden's is one. Its contents match too: the personal garden stacks the species and meaning in bold, then `Mood:`, `Shaped by:`, `Entry:`, a rule and the date in grey, at 12px with 15px lines; the shared garden shows the gratitude sentence, black on white at 14px with 18px lines. `.card-tip.ct-plain` is the shared one.

- **The panel carries a ring, because it has to hold its edge on a PALE card.** On the dark green the sky measured 5.51:1 against the card and needed nothing; on the pale teal it is 1.45, and the panel's own ground band is 1.13, which is no boundary at all. `PANEL_RING` is a 2px line in `rgba(20,73,75,0.40)`, stroked after `ctx.restore()` so the whole width is drawn rather than its inner half, and `panelPath` insets by half the ring so the canvas edge does not cut it. It is a line and not a drop shadow because a shadow needs room outside the panel and the canvas is exactly the size of the slot.
- **Both garden cards paint the garden's own scene behind the flowers, and it is load bearing, not decoration.** The stem colour is `hsl(140,52%,28%)`, which the garden picked to sit on its pale sky; against the darkened personal card it measured **1.24:1** and the stems were simply not there. Rather than give one card its own stem colour, the flowers were given the ground they actually grow out of. `paintSceneBack` and `paintSceneFront` in `index.html` hold it, clipped to a rounded panel by `panelPath`, and one painter serves both cards because the two sketches hold the same six colours.
  - **The panel is a window onto the top 85% of the garden**, since the garden's bottom sixth is foreground hill and nothing else. Every band is the garden's own fraction over 0.85 (`0.56 -> 0.659`, `0.64 -> 0.753`, `0.75 -> 0.882`) and every noise amplitude is its pixel figure over the 765 of a 900 tall garden that this window covers. Change the window fraction and all six numbers move together.
  - **The card's blooms are all one layer and it is the garden's FRONT layer**, so the order is scene, then stems and blooms, then `paintSceneFront`, then the labels. That is `draw()` exactly: a front row stem crosses both hills, its base is buried by the foreground hill, and `drawAllDates()` runs after `drawForegroundHill()` so a label is never buried by the ground its own stem is buried in.
  - **`drawGround`'s `#dff0e8` is not painted here because it is not visible in the garden either.** It fills from 0.805 down and `drawForegroundHill` paints over it from 0.75, so it has never shown on either page.
  - **No sun and no drifting clouds.** The sun is a soft 120px feature in a 1440 wide scene and lands as a yellow blob in a 235 wide one, in the corner the tooltip opens into. The clouds are there but still, because these cards hold a still picture.
  - **A folded card measures zero and every slot is painted whether it is open or not**, so `paintGarden` runs at `h = -22` on a phone. Before the scene existed that was merely pointless; the cloud arcs turn it into a thrown `IndexSizeError` that stops the rest of the paint. `paintGarden` returns early on a non-positive width or height.
  - **The bouquet card gets no panel.** A bouquet has no garden to stand in, and its own paper and ribbon already hold it together on the teal. The row reads as two windows and one object, which is what they are.
- **`drawStem` puts its leaves at 0.42 of the way up, not 0.60.** A card's flower is drawn at the garden's own radius in a frame a third of the garden's height, so its stem is short, and at 0.60 the leaves came out tucked under the bloom's lower petals, which are painted after them. 0.42 is low enough to clear the head and high enough to clear the foreground hill.
- **What `headY` may be is decided by the tooltip, and the window is narrow.** With the box clamped to `TOP_Y` a bloom clears its own head only when `headY > TOP_Y + boxHeight + R`; above `TOP_Y + 5 + 1.5R` the box is no longer clamped and then it always clears. The personal box measures 93px, so its blooms cannot sit higher than about 135 whatever else is wanted, which is why they stand lower than the shared card's at 92 to 102 with its 44px box. Both were dropped to `R: 29`, the bottom of the garden's own 28 to 36, to buy back the stem length that costs. **Measure `offsetHeight` rather than counting rows**: the box is 93px, not the 91 the rows add up to.
- **The bouquet is sized from what it PAINTS, not from its canvas, and nothing is cropped.** A bouquet is drawn in a 400 by 500 box but only fills about 283 by 391 of it, so sizing it by the box counted those empty margins as bouquet and it came out a fifth smaller than it needed to be inside the same frame. `paint()` renders once, measures the painted extent with `paintedExtent()`, scales to fit, renders again, and sets `top` so the painted top lands at the frame's top. What hangs outside the frame is empty margin, and `#bouquetShow` clips it. It went through two rounds of being drawn larger than its box and genuinely cropped, with a mask fading the cut edge, to bring its blooms up to the size the gardens draw. Both failed the same way: the crop ran through the wrap, and a bouquet with its paper cut in half reads as an open envelope with flowers in it. **Do not go back to that.** Blooms land at radius 15 to 26 against the gardens' 30 to 34, which is the accepted price of the thing being legible as a bouquet. Its paper is `butter`, the palette's yellow.
- **Everything on the bouquet card is hit tested from the slot, not the canvas.** `#landingBouquet` keeps `pointer-events: none` so the letter behind it stays reachable: a canvas's box is a rectangle whatever its silhouette, and with events on it swallowed everything but a sliver of the card's right edge. So the slot carries the handlers and tests the pointer against `canvas._blooms`, which the renderer already records in CSS pixels. Hovering a bloom names it and gives its meaning, the same as the finished bouquet and the same as a flower in either garden; hovering the letter opens the note.
- **The letter tucks under the wrap's right edge,** placed from JS against the paper's edge read off the painted canvas rather than from a fixed offset, since that edge moves with the slot's width. About a fifth of it ends up behind the paper; at a third neither line on it could be read. It is behind the canvas at `z-index` 1 against its 2. The note it opens takes the card's own paper colour (`hsl(45,80%,92%)`, `.card-tip.ct-letter`) rather than the gardens' white, so opening it reads as the same object. It is positioned from the **centre** (`left: 50%; margin-left: 12px`), not from the right edge: the numbers were measured off the painted canvas, where the sleeve's right edge runs about 24px inside the tag's left edge, and anchoring to the right instead let a narrower card pull the tag clear of the wrap so it read as propped beside the flowers.
- **The slack goes above the picture, not into the copy.** `.card-art-slot { margin-top: auto }`, and `.garden-card-body` is `flex: 0 0 auto`. Give the slack to the copy instead and whichever card has the least text pushes its own picture down.
- **The title reserves two lines and the paragraph four**, since "The Bouquet Builder" wraps where "The Shared Garden" may not. Without those reservations every row below starts at a different height on each card.
- **`.card-art-slot > canvas` must not set `pointer-events: none`.** It did, and the two garden canvases silently stopped receiving any real pointer event, so nobody could hover a flower. The trap is in how it was checked: `canvas.dispatchEvent(new PointerEvent(...))` bypasses hit testing entirely and runs the handler regardless, so a test written that way passes over a card that is dead to the user. **Verify a hover with `document.elementFromPoint`,** which answers the question that actually matters: what would the cursor land on there.
- **The hint line lives inside the slot**, absolutely positioned along its bottom, and the canvases are drawn 22px short of the slot to clear it. **ON A PHONE IT NEEDS A STRIP OF ITS OWN.** The card is narrower there, the description is hidden and everything closes up, so "Tap or hover a flower" landed on the picture above it and on the button below. The slot takes a bottom margin and the hint drops into that margin, so the strip belongs to the hint and to nothing else. Measured after at 390: 39px of clear ground between the hint and the button, and the hint 30px below the canvas. Hung underneath the slot it would push that card's picture up by its own height and only that card would fall out of line, which is exactly what happened to the slideshow dots it replaced.

The meadows were once full-bleed backdrops behind the copy under a gradient, and the bouquet could not join them there: a bouquet is tall and its paper and ribbon sit at the bottom, exactly where such a gradient is at its most opaque, so the card erased the most recognisable part of its own picture. A lavender spike paints well over twice the height it is given and grows upward from its origin, so `paintBloom` gives it a smaller head and a shorter stem than the round blooms; the meadow scenes that used to fill these slots hit the same thing and had to be retuned for it.

**All three cards run the same three slide preview** in that slot: two steps from that card's own flow, then the thing you end up with. `CARD_SHOWS` in `index.html` holds the two gardens' copy and species; the bouquet card's block further down drives its own slides through `window._startShow`, the loop driver the card block exposes, so both live where their data lives and still keep one rhythm.

- **The step slides are the real screens shrunk, not a design of their own.** Same snow `.gg-card`, same `#0f5132` heading, the personal garden's real question and **all eight** of its real options in the 2 by 2 it lays them out in, with the `#bde0d6` border going to `#26a69a` when picked; its Your Flower card with the italic `Species : meaning` line, the real quote, the rainbow hue strip and the turquoise Plant button; the shared garden's Choose Your Flower title, sub and tile grid, then its confirm card; the builder's cream flower tiles and its letter card on its own paper. Sizes are roughly half, since the slot is about half the width of the card it copies. They are markup, not paint, so the words are real text in the page's own type. **If a garden screen changes, change these with it.**
- **Three slides, not four.** The row runs three cards in parallel and the eye reads across it. A fourth slide is another 3.6 seconds before a card comes back round, so seeing one card whole would take about fourteen, and the three cards would drift out of phase with each other. Two steps and the result is the shape; a third step is more of the same rather than more information.
- **The bloom labels and the tooltip are the gardens' own, to the pixel.** Both gardens draw their first ten flowers at radius 28 to 36 and print white text over a halo of the flower's own colour. The personal garden prints **the whole date**, `08/30/2026`, at 13px with four offsets; the shared garden prints the username at 16px with eight, cut at 11 characters with an ellipsis. Neither size varies by species: scaling the label from `R` shrank lavender's date, which the garden never does, so `paintBloom` scales it from the radius a *round* bloom would get at that canvas height. The tooltips match too: the personal garden stacks the species and meaning in bold, then `Mood:`, `Shaped by:`, `Entry:`, a rule and the date in grey; the shared garden shows the gratitude sentence, black on white. `.card-tip.ct-plain` is the shared one.
- **THE SHARED CARD'S THREE ARE THREE HUES, and putu's peony is the purple in the middle.** It was 320 against rachel's 340, which is one pink drawn twice with the blue tulip doing all the separating; the block's own comment has said "blue, purple, pink" the whole time. It is 285. The point of three is that a shared meadow reads as three different people rather than one person's palette.
- **Two blooms on the last slide, not three.** The date really is wider than the flower it is printed on, in the garden as much as here, so a third bloom put one date against the next. For the same reason each bloom's canvas is wider than its flower and `.cs-row` has no gap: the canvas is the spacing, and cutting it to the bloom clipped the date.
- **Tile canvases are measured from their tile, not from the slot.** Sizing them as the slot minus a guess at the paddings of the slide, the card and the tile ran the third bouquet tile 6px past the edge at 375px. `.cs-tile` and `.cs-btile` also need `min-width: 0`: a canvas carries an intrinsic width, so as a grid item it becomes its column's minimum and `1fr` stops dividing the row evenly, the same trap as a canvas in a flex container.
- **A planted bloom carries its label in the middle of its head,** white over a halo of the flower's own colour, which is exactly how both gardens draw the date and the username. Hovering or tapping pops the meaning, or what that person was grateful for, in a white box pinned to the slot, since a fixed height slot cannot grow a line.
- **Only the flowers are drawn,** one small canvas each, which is what makes hit testing unnecessary. They are sized from the slot at paint time: three fixed 74px blooms plus their gaps came to 270 in the 219 wide slot a phone gives, and the outer two hung over both edges of the card.
- **The bouquet slide holds one example, not a rotation.** The slide already comes and goes on the loop; a bouquet that also swapped between four while it showed would be two slideshows running at once in one small card.

**Every card and the About copy name the ACCOUNT, and that was a gap rather than a polish.** All of it was written before there were accounts, usernames, friends, likes or a history, so the page described three separate places with nothing joining them. The personal card said only that you see it; it now says it follows you between devices and keeps what you have planted. The shared card now says signing in lets you like a flower or write back, and its small print carries the one a day limit. The bouquet card says it can go straight to a friend as well as by link. About gained a fourth paragraph naming what one account actually does, and saying you can skip it entirely.

**The three cards' paragraphs are cut to FOUR LINES and their small print to a chip, and the reason is a bug rather than taste.** `.garden-card-desc` carried `margin-bottom: -0.5rem`, which pulled the small print 9px UP into the paragraph's last line on all three cards at once: a paragraph leaves no 9px of slack under its final line, so the pull came straight out of the text. It is **+0.55rem** now, which measures as a 9px gap; at 0 the chip sat directly on the text with only the line's own leading between them. It was also hiding a second fault, since a paragraph running to five lines grows past the four reserved by `min-height`, and the personal card's body came out 330px against the other two at 302 with the row of pictures no longer level. **Keep every one of the three to four lines, and if the gap under a paragraph ever needs closing, take it off the note's own padding rather than off the paragraph.** The notes are chips now, "Private", "Open to all", "By link or to a friend", because a sentence in a 12px rounded box is not a chip.

**THE ABOUT SECTION IS ONE COLUMN NOW (v2), and that is the fix the title
span only half made.** Spanning the title closed the void beside it and left
the real fault: **the two columns were never going to match.** Measured at
1440, the copy came to 244px against 333px of cards, and the two are not even
the same KIND of thing, so the eye reads a short lede stranded above a gap
beside a block of four bordered boxes. Tuning the copy to 333px would be
writing to fill a column.

- **One column cannot be uneven.** Title and copy centred across the section,
  the cards as ONE ROW underneath. It was four at about 290px each, which is
  the width they already had two across in half the section, so nothing
  inside a card moved; it is **two at 340** since the garden pair came off,
  centred under the copy. Two across under 1100 either way.
- **The copy is capped at 680 and centred.** Run the full 1190 it is a ruler,
  about 150 characters a line against the 75 a line can comfortably be read
  down; 680 is roughly 85 and keeps the block visibly narrower than the row of
  cards, which is what stops the two reading as one slab.
- **The title is centred**, like every other section's. Left aligned it was
  the only heading on the page not sitting over its own content.
- **EVERY ROW OF `grid-template-areas` MUST NAME THE SAME NUMBER OF COLUMNS or
  the whole property is INVALID and silently drops to `none`.** The first
  attempt left `grid-template-columns: 1fr 1fr` in place while the areas said
  `"title"` then `"body cards"`; the declaration was thrown away and the four
  cards landed on top of the heading and the copy. **The computed value
  reading `none` is the tell**, and it is worth checking before blaming
  anything else when a grid collapses.

**THE ABOUT TITLE SPANS BOTH COLUMNS, AND ITS LEDE NO LONGER REPEATS IT
(v2).** Two separate faults sat on top of each other. The grid areas were
`"title ." / "body cards"`, so the whole right half of the title row was
EMPTY: a 571px void beside the heading on a 1440 screen. And the first
sentence read "One practice, two ways, grown from the same eight flowers"
directly under a heading reading "One practice, two places", which is the
heading doing no work at all. The title now spans, and the lede is "One you
keep, one you share", which is the shortest true summary and is also what the
phone shows before Read more, so it has to stand alone. "Reflect, and share"
went with it, being the next section's heading said early.

**THE ABOUT SECTION IS CUT TO FOUR BLOCKS (v2), AND THE TWO GARDEN CARDS ARE
GONE.** It held a heading, a one line lede, a paragraph describing the two
gardens, a paragraph about the account, and a four card grid whose top row
was those same two gardens. **`#gardens`, the very next section, carries both
of them as full cards with pictures, small print and a button each**, so one
idea was stated three times inside one scroll, and Hortus now says the short
version a fourth.

- **WHAT WENT: the two garden feature cards, and the paragraph that described
  the same two.** The lede already says "one you keep, one you share".
- **WHAT STAYED: the account paragraph**, since nothing else on the page says
  what an account buys except the footer's own sign up, and the two cards
  that are about the PRACTICE rather than about a place.
- **THE "Read more" FOLD WENT WITH IT.** It existed because this was the
  longest unbroken run of prose on the page, sitting second, before anybody
  had seen anything. One short paragraph is not that, and a control hiding
  twenty words costs more than it saves. **`data-fold-phone` and
  `.about-more` are both still live**: the footer's two blocks use the hook,
  and the class is left in the stylesheet unused.
- **THE ROW IS FOUR CARDS ACROSS THE SECTION, and it was briefly two.** The
  two card version ran `repeat(2, minmax(0, 340px))` centred, because at
  `1fr 1fr` across the full 1190 a pair comes out as 590px cards carrying one
  line of text each; 340 put the row at 697 against the copy's own 680 so the
  two blocks shared an edge. With four it is `repeat(4, minmax(0, 1fr))`
  again, measured at 1440 as four cards of 290 on one row, which is the width
  they had when this grid also held the two gardens, so nothing inside a card
  moved either time.
- **THERE IS NO `justify-content` ON THE BASE RULE ANY MORE, and that is a bug
  removed rather than tidying.** Four `1fr` columns fill the row, so centring
  does nothing on a laptop; on a phone the 768 block turns this grid into a
  horizontal SCROLLER, and a centred overflow puts the FIRST card off the left
  edge where no scroll position can reach it. Measured when it did: the first
  card's left edge at -27 with `scrollLeft` already 0. The phone block resets
  it to `flex-start` as well, so this is belt and braces.
- **IT STILL SCROLLS ON A PHONE, SO THE HINT IS STILL HONEST.** `.about::after`
  says "Swipe to see more" and this project's rule is to check that the thing
  actually scrolls before writing a hint saying it does: measured at 390,
  `.about-right` is 899 of scroll width against 274 of client width, up from
  359 with two cards.
- **THE SECTION IS 0.75 OF A SCREEN**, 672px at 1440. It was 0.81 before the
  cut and 0.72 with only two cards. The page already runs 0.70 at the closing
  section and 0.76 at the band, so every one of those sits inside the range;
  and the top padding is not the place to tune it either way, because that
  padding is what holds every curved section's 100px of clearance from its
  own curve.

**THE ABOUT GRID'S BOTTOM ROW IS THE PRACTICE, NOT A THIRD AND FOURTH PLACE.** The heading over it says ONE PRACTICE, TWO PLACES, so the top row is the two places and the bottom row has to be what they have in common. It held **"Your history"** and **"Your account"** and both leant at the personal garden: the history is that garden alone, and the account's real sell is your own garden following you between devices. They are **"A flower that grows"**, **"The same eight"**, **"One a day"** and **"No streaks, no scores"** now, and since the two garden cards came off the grid those four are the whole of it: **the count is FOUR**, in one row across the section.

- **THE TEST FOR THIS GRID IS THAT A CARD MUST BE TRUE OF BOTH GARDENS.** That is what the heading above it claims and it is what rules out everything else: the history is the personal garden alone, the account needs a sentence rather than a chip and is named in the paragraph beside the grid instead, and the two places are the section directly below with pictures and a button each.
- **"One a day" and "No streaks, no scores" are the second pair, and both were said nowhere.** The once a day rule was only ever in the shared card's own small print although it holds in both, and nothing on the page had ever said there is no streak to keep, which is the project's actual position.
- **GOING TO FOUR CARDS WITH NO PARAGRAPH WAS ASKED FOR AND REFUSED.** A section of four equal boxes has no voice: every other section on this page makes a claim in a heading and then says something in its own words, and here the paragraph is the only thing that argues the heading. It is also the one place outside the footer that says what an account buys AND that you can skip it, and "Skip it and both still work here" is what stops the account reading as a wall. Four cards would additionally need two more, and the only obvious two are the two places, which is the redundancy the cut above removed.

- **THE ACCOUNT IS OFF THIS GRID, NOT OFF THE PAGE**, which is what makes dropping it affordable. It is named in the paragraph directly beside the grid, in the garden cards below, and in the footer's sign up. When it was ADDED here, replacing "8 Symbolic Species", nothing on the page mentioned it at all; that is no longer true.
- **"The same eight" IS NOT THE FLOWER GUIDE SAID TWICE, and that distinction is the whole reason it is allowed.** "8 Symbolic Species" was taken off this tile once before for exactly that fault. The guide further down says what each bloom MEANS; this card says the SET is the same in both gardens and a meaning does not change between them, which is the heading's own argument rather than a list repeated. Its icon is the page's own colour ring, eight dots round a dashed circle.
- **"A flower that grows" is the one thing on the landing page that mentions growth at all**, and it is true of both gardens, since `GROW_RISE`, `GROW_OPEN` and the bud are character for character identical in the two sketches.

**Reflect, share, give.** The three cards are badged with those verbs and each paragraph opens on one, so the theme reads straight down the row. The privacy facts moved to the small print line under each paragraph rather than being lost.

Note that `html` sets `scroll-behavior: smooth`, so anything that scrolls the page programmatically and then reads `scrollY`, or screenshots, has to wait for the animation or set `scrollBehavior = 'auto'` first. Checking the scroll spy without doing that reports the old section.

~1100 lines with three separate inline `<script>` blocks, opening at lines 103, 724 and 825: the hero meadow canvas (flower family #6 in the sync table), side-nav scroll-spy + flower catalogue modal (`flowerData` at ~line 753), and the card-scene + catalogue canvases (family #7). Both flower families live in this one file and must be edited separately. `styles.css` holds the design tokens (`--cream`, `--sky`, `--teal`, `--darkteal`, `--yellow`, `--lightsky`) that the bouquet page redeclares and the garden pages ignore.

## On a phone

**THE GARDEN'S NAME STARTS BELOW THE ICON ROW ON A PHONE.** Both are positioned from the top of the same screen: the four round controls sit at top 16 and are 34 tall, so they own everything down to 50, and the garden's name was placed at 18 and ran straight underneath them. On a laptop there is width enough that they never meet; on a phone the name is centred across the whole screen and the icons are in it. The name goes to 62 and the line under it to 106, both `!important` since `buildUI()` sets the same `top` inline. The line also needs a WIDTH, not just a cap: the sketch sizes it off a formula reserving 200px either side for the Home pill and the icons, which on a 390 screen leaves 195 and wraps a sentence to four lines, and below the icons there is nothing either side to reserve for.

**The side nav is HIDDEN below 1100px, not shrunk, and 1100 is not a taste.** The rail is 48px circles at `left: 14`, so it owns everything out to 62px, and below 1100 the sections and the footer drop to 2.5rem of side padding, which puts their first character at 42.5 and straight underneath it. At 800px wide its last button sat on the G of "Gratitude Garden" in the footer. 1100 is where that padding rule starts, so the rail leaves exactly when the copy moves into its lane; above it the padding is 5rem and both fit, measured at 23px of clearance. It was 768, and 36px circles at left 8 before that. On a narrow screen the copy runs the full width, so the column sat on top of the hero's paragraph and down the left edge of every section after it. What it offers is a jump between sections, which on a phone is what scrolling already is, so it was paying for itself in covered text and giving nothing back.

**The four round icons FADE WHILE THE PAGE IS MOVING and come back 550ms after it stops**, below 768px only. They are fixed over a page whose copy runs the full width, so a section title passes underneath them on the way past and is cut in half while it does; on a wide screen that never happens, because the content is narrower than the window and the corner is empty.

- **Padding the copy away from them was the other option and it is worse.** The overlap only exists for the second or two a title is level with them, and that fix would cost every phone screen 90px of width for ever.
- **It lives in `garden-cursor.js`**, which owns the chrome every page shares, as one rule keyed off `data-gg-scrolling` on the root element. The gardens do not scroll at all, so it costs those pages nothing either way.

**The page sparkles decide for THEMSELVES whether to draw, from the section's own box, every frame.** The IntersectionObserver is an optimisation and not the authority: it frees a canvas by setting it to zero when its section is far away, and if its callback was ever late, missed or never delivered, `rec.on` stayed false and that canvas stayed zero FOR GOOD, since no resize event fires to correct it. **That is how the sparkles vanished from the whole page**, with no error anywhere. `paint()` now tests the section's rect itself and the observer's flag only lets it release memory.

**`cursor: pointer` must not be set on any BOX this project draws a cursor over.** `cursor` INHERITS, so a value on `.garden-card` beat the flower and turned the pointer into the operating system's hand over a third of the landing page; `.flower-tile` had the same. Both are gone. The card is a link on a phone and the phone block is where that lives now.

**The hero's top padding is 82 on a phone, not 70.** The account and music buttons end at 52 there, and the eyebrow used to start level with them.

**The meadow shows a NARROWER SLICE of its logical scene on a small screen, it does not shrink.** It is drawn in a 1440 wide logical space and scaled to fit, so at 390 the scale was 0.27 and a bloom of radius 17 came out five pixels across. `geom.xk` then squeezes the flowers' x positions by the same ratio in `draw()`, so the row still spans the full width rather than running off the right edge, and `minSpacing` thins whichever end up too close. **`GardenLife.meadow` has to be passed `VIEW_W`, not `LOGICAL_W`**, or the butterflies and motes populate a scene half again as wide as the one on screen.

- **THE SLICE IS DERIVED UNDER 900, NOT STEPPED, and that removed two faults at once.** It was 540 under 620 and 980 under 900. The first left a phone at a scale of 0.72 with 12px blooms, still a row of specks; the second put a cliff at exactly 620 where the scale fell from 1.15 to 0.63 and every flower halved for one pixel of window. `VIEW_W = clamp(round(W / 0.95), 360, 980)` holds the scale at a constant 0.95 across the whole range, so a bloom is 27 to 44 pixels on every phone and every small tablet, which is the size the garden pages draw, and nothing jumps as the window is dragged.
- **`minSpacing` is a FRACTION of the width, 0.155, not a pixel count**, because the blooms are a constant fraction of the width too. The old fixed 104 and 88 were tuned when a phone bloom was 12px across and dropped all but three once the blooms doubled, leaving a third of the meadow bare. At 0.155 a phone keeps six of the eleven, spread from 26px to 349px of a 375 wide screen with 27px of clear ground between the closest pair. The first and last kept are both daisies, which is fine: they land at opposite ends, which is the rule the hero already follows for repeats.
- **The x positions span the full width whatever the slice, and the arithmetic is why.** `xk * scale` is `(VIEW_W/1440) * (W/VIEW_W)`, which is `W/1440` with the slice cancelled out. So changing `VIEW_W` changes only how big things are drawn, never where they sit. If the row ever ends short of the right edge, it is `minSpacing` dropping flowers, not the slice.

**THE HERO CANVAS HAS TO MULTIPLY BY THE DEVICE PIXEL RATIO, and it was the one canvas on the page that did not.** It set `c.width` to the CSS width, so on a phone at a ratio of 3 a 390 wide picture was stretched over 1170 real pixels and every stem and petal edge came out soft. That is the blur. It is capped at 2, past which the memory is real and the gain is not, and the context needs `setTransform(dpr,0,0,dpr,0,0)` before the existing `scale(scale, scale)`.

**A section title is `clamp(2.05rem, 9vw, 2.9rem)` on a phone.** It was `clamp(1.6rem, 6vw, 2.4rem)`, which resolved to 27.2px against a 34px control in the corner and a 16.15px line underneath: the loudest thing on the screen was a button, and the title's ratio to its own subtitle was 1.68 against the desktop's 3.06. It is 35 on a 390 screen now, which clears the control, and the hero went to 10.5vw to stay ahead of it.

**The guide's tiles are SQUARE on a phone**, `aspect-ratio: 1` with the pair centred. The mood line and the chip are already hidden at that width, so a tile is a flower and a name, and left to size itself it came out 130 by 209: a tall box round a round thing.

**The whole CARD is a link on a phone.** A folded card was two taps from the garden it describes, one on the chevron and one on the button at its foot. Tapping the card goes straight there now, and the chevron keeps its own job. Three things are excluded and each for its own reason: the chevron, because that is the fold; the picture, because tapping a bloom in it already pops what that flower meant; and any real link inside, which needs no help. **The `<a>` stays in the markup**, so a keyboard still has a proper link to land on.

**Three things shorten on a phone, and none of them is deleted.** The page is read there as one long column, so anything that is a comfortable paragraph beside a picture becomes a screenful on its own.

- **The hero's subtitle has two versions**, `.wide-only` and `.phone-only`, one shown at a time. Three lines of subtitle is most of a phone screen before anything has happened.
- **About opens on one paragraph** with the other three behind a Read more, using the same `data-fold-phone` hook as the footer. It is the longest unbroken run of prose on the page and it sits second, before anybody has seen anything.
- **Each card's paragraph is hidden**, leaving the badge, the title, the small print and the picture. The picture says more than the four lines did, and the `min-height` reserving those lines goes with them or the card keeps their height and shows nothing in it.

**THE EIGHT CATALOGUE TILES ARE SIZED BY MEASUREMENT, through one solver, and the hand-tuned `cy` switch is gone.** `BLOOM_METRICS` in `index.html` holds every species' painted bounding box at R=100 relative to its own origin, read back by rendering each one alone; `fitBloom(flower, W, H, fillH, fillW)` returns the radius and the origin that put that box at one size, centred.

- **At a uniform radius the eight are nowhere near one size**, which is what the old `R = min(W*0.30, H*0.28)` gave them: the sunflower spans 2.69 of R and the tulip 1.60, so the tulip filled 45 percent of its box beside a sunflower filling 75. Measured after the change, all eight span 62 to 62.5 pixels in a 108 by 77 tile and every one is centred to within 0.3 percent.
- **They are held to their BOUNDING SQUARE, the larger of width and height, not to height alone.** Equalising on height draws the lavender's thin spike as tall as the sunflower's whole disc, and a spike at full height beside a disc at full height reads as the lavender being the bigger flower.
- **Where a species paints is not where its origin is.** The lavender and the lotus grow entirely UPWARD out of theirs, so their `b` is 0; that is what the old per species `cy` switch was compensating for, badly. Centring the painted box does it for all of them at once.
- **The modal uses the same solver**, so the picture in the popup cannot drift from the tile that opened it. It falls back to the old figures only if opened before the third script block has parsed.
- **Re-measure `BLOOM_METRICS` if any species' drawing changes.**

**EVERY DIMENSION IN THE CATALOGUE'S `drawLavender` NOW SCALES WITH R, and it did not.** `pW`, `xO`, the 10px base offset and the tip ellipse were fixed pixel numbers, so only the spike's height followed the radius: shrink R for a phone tile and the thing got shorter while its petals stayed 14px wide, which is the same flower a third fatter. Measured at 32 by 58 on a phone against 32 by 85 on a laptop; it is 23 by 62 now, matching the 0.37 width to height the gardens draw. The ratios are the old numbers over 42, the R the desktop tile gave, so that tile is unchanged. The bouquet's own `drawLavender` carries a note about exactly this trap; this was the seventh copy that still had it. **Change them as a set.**

**A BARE `[data-flower="..."]` SELECTOR IS WRONG ON THIS PAGE.** The flower ring adds a `<button class="fr-bloom" data-flower="...">` for each of the eight, it sits EARLIER in the document than the catalogue canvases, and it carries no `data-hue`. So `openFlowerModal`'s colour lookup returned the ring's button, all three reads fell back to their defaults, and **every one of the eight opened in the same pink**: the green lotus, the blue tulip and the purple lavender all came out at hue 340. Measured across five species before the fix, every modal read 340 to 342 whatever its tile said. Scope it to `canvas.flower-canvas[data-flower="..."]`, and scope anything else that reads a flower's colour out of the page the same way.

**`renderFlowerCanvas` MEASURES the picture box, it does not dictate it.** It used to set the wrap to the tile's full `offsetWidth` and a hard coded 150 tall, INLINE, which beat the stylesheet: once the tiles went square on a phone the CSS asked for a 68px picture and got a 150px one anyway, so the canvas covered the name printed under it. **The wrap's size is the stylesheet's business.**

**The GARDEN TIPS card folds on a phone**, to its own heading with a chevron. On a desktop it sits in empty grass; on a phone the garden is a strip and the card is a paragraph across the bottom third of it. It is wired from `garden-cursor.js` rather than from either sketch, because both gardens build the same card and a copy in each would be a fifth place the same idea is written down. The card is built by a p5 sketch that starts long after that file runs, so it is looked for on a short interval rather than once.

**The BOUQUET BUILDER on a phone: the preview is NOT sticky and the nav moves to a bar at the foot.** Stuck to the top of a single column it pinned a full sized bouquet over the options underneath, so picking a flower meant scrolling past a picture that would not move. `.bq-sticky-bar` carries the step's own count and its two buttons instead, **by reading them rather than reimplementing them**: it copies the words and the disabled state off the step's real Back and Continue and clicks them, and a MutationObserver on the step keeps the two in step, so a gate added to any step is honoured here for free.

- **THERE IS NO PREVIEW IN THE COLUMN ON A PHONE. It is a button in the bar.** Three arrangements were tried and each failed its own way: pinned and full sized covered the options, pinned and short still sat over whatever scrolled under it, and left in the flow it went off the top so every change meant scrolling back. The answer is that a 375px column cannot hold two things at once, so the picture moved OUT of it. `.bq-peek` opens the bouquet full size over everything from an eye button at the left of the foot bar, and paints on open, since a canvas in a hidden box measures zero.
- **The bar asks the PAGE which step is live rather than trusting the name it was called with.** The mode chooser and the template gallery are shown by routes that do not always go through `goToStep`, so a bar left visible by an earlier step stayed up over both: a Back and a Continue across the bottom of a screen that has neither. It is also settled once at boot for the same reason.
- **`.bq-card` reserves 104px at the foot, not 88.** The bar is about 64 tall before the phone's own home indicator, and at 88 the last row of the template and material grids sat behind it.
- **A TEMPLATE IS A SHORTCUT, SO BACK UNDOES THE SHORTCUT.** Walking backwards out of a template dropped you into the wrap step of a bouquet you never built, which reads as the template having been a starting point you are now editing. `cameFromTemplate` sends the letter step's Back to the gallery instead, and is cleared by "Build your own" so a hand built bouquet still walks its steps.
- **The preview was a SHORT STRIP PINNED TO THE TOP for one round, and it is recorded here only so it is not tried again.** It was sticky and full sized first, which pinned most of a screen of bouquet over the options; it was then unpinned, which sent it up the page out of sight and left you scrolling back and forth to see what a change had done. 118px never leaves and costs about a seventh of a phone screen. It needs `order: -1` and a flex column, since sticking to the top of the viewport is no use to something laid out below the thing it describes.
- **The count note has a `data-short` for the bar.** "2 picked, the most you can mix" is right on the step, which has the width of the card; in the foot bar it shares a 375px row with a Back and a Continue and wrapped to three lines. The bar reads `data-short` when it is there and the full text when it is not, so a step that sets no short form still works.
- **The template grid stays at TWO columns all the way down**, where it used to fall to one under 480. Six templates in a single column is six full width tiles with most of them below the fold, so the choice reads as one option followed by a lot of scrolling.
- **The bar asks whether the reveal is VISIBLE, not what the step is called.** Testing the name alone was not enough: a received bouquet and `renderFinal` both put the reveal on screen without going through `goToStep`, which left the letter step's Back and "Reveal my bouquet" stuck across the bottom of a finished bouquet, on top of the share buttons that share that space. `renderFinal` hides the bar itself for the same reason.
- **Those overrides live at the END of `bouquet-style.css`, and they have to.** `.bq-preview-col` and `.bq-nav` are both declared after the 780px block that used to hold them, and at equal specificity the later rule wins: written in the earlier block they were quietly undone a hundred lines later.

**HISTORY: BOTH FOLDS AND THE SCRIPT ARE DELETED.** The footer carries a
heading, a button, a line and three links now, and a control that hides that
costs more than it saves; About's fold went earlier for the same reason, so
the script had nothing left to act on. The `open`-in-the-markup reasoning
below is still the right answer for any `details` this project adds later.

**The footer's two blocks WERE `<details open>` that CLOSE on a phone.** The `open` attribute is in the markup on purpose: a details element with no `open` arrives shut before any stylesheet can say otherwise, which would hide the page's only navigation at the foot of a desktop view. A small script closes everything carrying `data-fold-phone` under 768 and reopens it above, and **stops doing either the moment somebody opens or closes one by hand**, so a rotation cannot undo a reader's choice. They also need `width: 100%` there, since as flex items they were shrink to fit and the chevron sat against the heading instead of out at the edge.

## HORTUS'S TONE, OUT OF THE THESIS'S OWN SOURCES

The author asked what tone he needs and said "Go on, pat me" felt bad. Three
sources in `FYP/SOURCES` decide it, and they agree.

- **NEFF, self-compassion.** Its three components are self-kindness rather
  than harsh self-criticism, **common humanity** (an experience as part of
  the larger human one rather than isolating), and mindfulness. The paper's
  own words for the construct are **"non-evaluative and interconnected"**,
  and it counters downward social comparison. So: no praise, no
  disappointment, no comparison. Hortus's existing "Everybody here planted
  one today" is common humanity exactly, and is the model for the rest.
- **DECI, KOESTNER AND RYAN, the 1999 meta-analysis of 128 studies.**
  Engagement-, completion- and performance-contingent rewards all
  **significantly UNDERMINE** intrinsic motivation (d = -0.40, -0.36, -0.28),
  while **plain verbal positive feedback ENHANCES** free-choice behaviour
  (d = +0.33) and interest (+0.31). That is the evidence behind "no streaks,
  no scores" AND the evidence for what Hortus should do instead: say
  something kind that is contingent on nothing.
- **NITTONO, the power of kawaii.** Viewing cute images **narrows attentional
  focus and promotes careful, systematic behaviour** (a 44 percent and a 16
  percent improvement on two attention tasks). So Hortus being cute is not
  decoration: cuteness primes exactly the slow, careful attention a
  reflective practice wants, which is an argument for him being PRESENT at
  the moments that ask for care rather than parked in a corner.

### WHY "Go on, pat me" WAS WRONG, AND IT BROKE A RULE ALREADY WRITTEN HERE

It is an IMPERATIVE, and it asks the visitor to perform for the COMPANION'S
benefit. That is controlling language in Deci's sense and evaluative framing
in Neff's, and it also broke this file's own rule for his lines: **"THE LINES
ARE NOT INSTRUCTIONS."** It is "I like being patted" now, a statement about
himself that says the affordance is there and leaves the choice where it
belongs. **The test for any new line: could it be read as asking the visitor
to earn something, or to do something for Hortus? Then it is the wrong line.**

## THE CIRCLE FEATURE DIES SILENTLY, AND IT IS NOT ABOUT SIGNING IN

The author reported that making or joining a circle "doesn't work if you are
not signed in". **Signing in is not the fault**, and that was established by
doing it: signed out, with accounts configured, pressing "Make a circle"
generated `wide-star-newt`, wrote
`[{"code":"wide-star-newt","name":"Test circle"}]` to `gg_circles` and
navigated. The account-free design works exactly as written.

- **THE WHOLE FEATURE RUNS ON `window.prompt`, FOUR TIMES.** Naming a new
  circle, pasting a code, naming a joined circle, and naming one arrived at
  by link.
- **A SUPPRESSED DIALOG IS INDISTINGUISHABLE FROM A CANCELLED ONE.** Browsers
  can stop a page opening dialogs, which Chrome offers as "Prevent this page
  from creating additional dialogs" the second time one appears, and some
  embedded contexts do it unasked. A suppressed `prompt` returns **null**,
  and every call site reads null as "they cancelled" and returns silently.
  **So the chip does nothing, says nothing, and logs nothing.** That is the
  report, exactly.
- **THIS REVERSES THE NOTE THAT DEFENDS THE PROMPT.** It argued the browser's
  own dialog is "the right weight for a thing that takes two seconds" and
  that a card "would make making a circle feel like setting up an account".
  The weight argument is still right; what it did not account for is that a
  browser dialog is **the one piece of interface the browser can take away**,
  and a feature that can be silently removed by the user agent is worse than
  a slightly heavier one that cannot.
- **FIXED. `askCard` AT MODULE SCOPE REPLACED ALL FOUR PROMPTS**, in the
  project's own idiom: `#gg-ask` at z-index 9600 over a tinted veil, a
  `.gga-card` on the warm surface, a 16px field (the iOS floor), Enter to
  confirm, Escape or the veil to cancel. It writes a pasted code with
  `textContent` rather than `innerHTML`, since that string comes off the
  clipboard.
  - **Verified end to end rather than by reading**: pressing "Make a circle"
    raises the card and NOT a browser dialog, naming it "Test circle"
    navigates to `?circle=open-stem-robin`, the room becomes
    `garden-v2-<date>-open-stem-robin`, `gg_circles` holds the pair, and the
    garden's own note reads "You are in the circle Test circle" with Copy
    the link beside it.
  - **A CIRCLE IS STILL EMPTY ON ARRIVAL, BY DESIGN**, since `demoFlowers`
    returns nothing when `circleCode` is set. Measured: 0 flowers. **That is
    the right behaviour and a poor demo**, so a user test that wants a
    populated circle has to seed one beforehand; see the testing section.

## EVERY FORWARD BUTTON IN THE PERSONAL GARDEN FAILED AA

Reported as "the continue buttons are still gray after picking". They were,
and the label on two of them could not be read at all.

| button | background | label | contrast |
|---|---|---|---|
| Continue (mood) | **none set** | white | **1.15** |
| Continue (shaper) | **none set** | white | **1.15** |
| Continue (moments) | `#4db6ac` | white | 2.44 |
| See Your Flower | `#4db6ac` | white | 2.44 |
| Plant | `#4db6ac` | white | 2.44 |

- **TWO OF THEM NEVER SET A BACKGROUND.** `continueBtn1` and `continueBtn2`
  set `color: white` and nothing else, so they fell through to the browser's
  own `#efefef`. **White on #efefef is 1.15:1**: a live button, `disabled`
  false, whose label is invisible, on the two cards that open the whole flow.
  That is why it read as "still grey after picking" rather than as broken.
- **`#4db6ac` IS A FOURTH OFF-PALETTE TEAL**, after `mediumturquoise`,
  `#26a69a` and `--teal`. All five buttons take `#1d6466` with `#fff9e3`
  now, the landing page's `.btn-primary` and the gardens' `.gg-btn`: **6.49**.
  Five buttons that all mean "go on" look like one control.
- **A MISSING DECLARATION IS NOT A VISIBLE BUG, which is why this lasted.**
  Nothing throws, nothing logs, and the button is in the right place at the
  right size doing the right thing. **Read a control's COMPUTED background,
  not the lines that build it**: the fault is in what was never written.

### THE CARD HEADING WAS 23px WITH 10px UNDER IT

- **23 is not on a scale with the 14px line beneath it.** From 14 the classic
  steps are 17.5, 21, 26, so 21 is the one that belongs and 23 was a number.
- **10px under a 23px heading is under half its own size**, so the heading and
  its line had no interval and read as one block with no air. 16 is about
  three quarters of the heading's size, and `gsub`'s own 18 below still
  separates the pair from the control under it.

### THE TOUR ENDED AT THE FOOT OF THE PAGE

Its last step stands at `#start`, so finishing left somebody parked at the
bottom looking at the footer with the whole site behind them: a tour that
shows you round and abandons you in the back room. `endTour` returns to the
top now.

- **NOT ON A SKIP.** Somebody who presses Skip has asked for nothing more to
  happen, and hauling the page back is one more thing happening to them. The
  corner cross does not come through `endTour` at all, which is the same
  decision reached by a different route.
- **`scrollBehavior` IS SET TO `auto` AND RESTORED**, because `html` carries
  `scroll-behavior: smooth`: an unqualified `scrollTo` animates the whole
  document height while the ambient companion is deciding which section it is
  over, and the observer then fires for every section on the way past.

## "Daily Reflection" IS GONE: THE STEP'S QUESTION IS THE PAGE TITLE

Every step's card had a heading AND a 42px `.gg-title` above it. The title
said "Daily Reflection" on every screen while the heading was the thing that
changed, so **the loudest element on the page carried the least information
on it**, which is the frontend-design rule about structure encoding content
rather than decorating it, read backwards.

- **AND IT ONLY APPEARED ON TWO OF THE EIGHT STEPS.** `forkWrap` and
  `prompt1Wrap` built one; pick, why, prompt2, prompt3, prompt4 and the
  preview had none. So the flow had a page title that came and went, which
  nobody had noticed because no two steps were ever on screen together.
- **THE SLOT WAS ALREADY PER-STEP AND NOBODY WAS USING IT.** On the garden
  step this same `.gg-title` holds the garden's own NAME. It is a title, not
  a banner, and five of its six uses spent the biggest type on the page
  repeating one phrase.
- **EIGHT CARDS HAD FOUR HEADING TREATMENTS.** 21px via `ghead`, 23px
  hard-coded on three cards, 26px on the preview, with margins of 16, 16, 4
  and **2**. Only three of the eight went through the helper, so the helper
  was never the single place it looked like.
- **34px, NOT 42.** The questions are sentences where "Daily Reflection" was
  two words: measured, the longest ("How did today feel, on the whole?") is
  663px at 42 and 537 at 34, so 34 keeps it on one line on a laptop and holds
  a 2.4 ratio to the card's own 14px line.
- **THE SUB STAYS IN THE CARD.** It introduces the controls under it, and the
  sky is where this project measures contrast hardest, so one piece of type
  standing on it is enough.

### TWO TRAPS, AND BOTH WERE OLD FRIENDS

- **`gtitle(prompt4Wrap, GLAD.title)` THREW AND TOOK THE SKETCH DOWN.**
  `GLAD` is a `const` declared forty lines further on, so reading it there
  raised **"Cannot access 'GLAD' before initialization"** and the garden came
  up with no canvas. Third temporal-dead-zone fault in this file after
  `nameRowEl` and `card4`. The element still has to be CREATED there, since
  the wrap lays out in DOM order and a title appended after the card sits
  under it, so it is built empty and `gladTitle.html(GLAD.title)` fills it
  once `GLAD` exists.
- **`.gg-wrap` SET `display:flex` AND NO DIRECTION**, so every wrap defaulted
  to ROW. That was invisible while each held a single `.gg-card`, because one
  child centres the same either way, and only `prompt1Wrap` set `column` for
  itself. The moment every step gained a second child the untold wraps put
  the title BESIDE the card: "Your Flower" sat to the left of its own panel.
  **A flex container with one child hides its own direction**, so the default
  was never tested until a second child arrived. It is `column` on the rule
  now rather than on one wrap.

## THE FORK IS "Flower first" AND "Words first", SIDE BY SIDE

- **"Words first", NOT "Write first" OR "Reflect first".** The labels have to
  PAIR, and the pairing is what carries the meaning: both are nouns, both read
  as "X comes first", and the only thing that differs between them is which
  comes first, which is the only thing that differs between the paths.
  "Words" also covers the chip questions as well as the writing, which
  "Write" did not.
- **"Reflect first" WAS ASKED FOR AND REFUSED, with the author's agreement.**
  This card sits under a page headed **Daily Reflection**, so it would be the
  page title said again, which is the fault that has now cut two ledes from
  About; BOTH paths are reflection, so it names nothing that differs; and a
  verb beside a noun breaks the pair.

## THE FORK IS TWO CHOICES SIDE BY SIDE

- **STACKED FULL WIDTH READ AS A LIST, NOT A CHOICE.** The one screen that
  offers a fork looked like two things to do in order. Side by side is what
  says either, not both.
- **THE ICON IS 30px AND ON TOP.** Inline at 15 beside the title it was
  punctuation; on its own line it is the thing read first, which is what lets
  somebody choose before reading either label. The icons are stroked at 1.5
  on a 24 box, so they are resized in the DOM rather than left at their own
  width.
- **THE SUBTEXTS WERE NOT PARALLEL, AND THAT WAS THE REAL FAULT.** They read
  "Pick a bloom, then say why" and "Two questions, and your day picks one":
  the first describes what YOU do, the second what the SYSTEM does, so the
  pair could not be compared at all. They are "Choose a bloom, then tell me
  why" and "Answer two questions, I will choose", same construction, and the
  only thing that differs between the lines is **who chooses the flower**,
  which is the only thing that differs between the paths.
- Measured at 900: both at y 389, 196px each, genuinely level.

## FOUR FAULTS FOUND BY WALKING THE GARDENS

- **THE SUNFLOWER WAS CLIPPED BY A `+ 10`.** `drawPreviewFlower` ran
  `pg.translate(pg.width / 2, pg.height / 2 + 10)`, so every bloom was drawn
  ten units BELOW the buffer's middle. Most species have headroom to absorb
  it; the sunflower is the largest in the set at **1.33 R**, so at R 40 it
  reaches 53 units each way in a buffer with 60 to give, and 53 + 10 ran it
  past the bottom. Measured in the 150px preview: painted rows **64 to 479 of
  480**, so 64px of air above and a bottom margin of **zero**. Centred, it is
  **24 above and 24 below**. The two species that genuinely grow upward out
  of their origin keep their own named nudges.
- **THE GARDEN'S NAME AND ITS NOTE WERE 4px APART.** The note is placed at
  `18 + titlePx * 1.38 + 5`, where **1.38 is the title's LINE HEIGHT and the
  name is an `<input>` carrying 2px of padding**: measured at `titlePx` 26 the
  row is 41 rather than 36, a ratio of 1.58. So the `+5` was the whole gap and
  the real one was 4px, and hovering the name, which is an editable field,
  ran it into the line below. It is `1.58` and `+ 12`.
- **`.gg-hov` WAS NEVER DEFINED IN THE SHARED GARDEN.** `whereBtn` and every
  `gbtn` there call `addClass("gg-hov")`, and that stylesheet only MENTIONED
  the class in a comment: the three rules live in `personal-garden-style.css`
  and were never ported. **"Today's open garden" and "A circle", the first two
  buttons anybody meets in that garden, have had a class and no rule behind it
  for their whole life.** The standing rule paying out again: a thing found in
  one hand-ported file is a thing to go and look for in the other, which has
  now caught `windowResized`, `viewW` and a stylesheet rule.
- **THE GRATITUDE CARD IS NOT MISSING ON THE FLOWER PATH, and that was
  checked by walking it rather than by reading.** Pressed through: `pick ->
  why -> prompt2 -> prompt3 -> prompt4 -> flowerPreview`, and prompt4 is the
  gratitude card, its button reading "See Your Flower anyway" on an empty box.
  **What is probably true is that it does not REGISTER**: prompt3 and prompt4
  are two free-text boxes back to back, so on the flower path somebody answers
  "why that one", then a chip card, then two writing boxes in a row.

## THE FERTILIZER BAND WAS THE ONE GROUND OUT OF PALETTE

**It was the only section ground written as a literal rather than as a named
token**, and that was the tell before any colour was measured:

| token | value |
|---|---|
| `--paper` | `var(--cream)` |
| `--paper-cool` | `var(--lightsky)` |
| `--foot` | `var(--darkteal)` |
| `--band` | **`#dff0e8`, a hex** |

- **IT WAS A GREEN IN A FAMILY OF TEALS.** `#dff0e8` is hsl(**152**, 36%,
  91%). The whole cool palette runs **166 to 184**: grass 166, teal 173,
  lightsky 180, darkteal 182, sky 184. It sat 14 degrees below the coolest
  member, and **the NIGHT band was already at 184**, so the band disagreed
  with itself about its own hue between day and night.
- **IT HAD TO MOVE IN LIGHTNESS, NOT ONLY HUE, and that was the part worth
  measuring.** What made the old one read as a STOP was its 28 degrees of hue
  against the pale blue below it, not its lightness: it is only **1.06** from
  `--lightsky`. Corrected to 184 at the same lightness (`#dfeff0`) it came out
  1.06 from its own neighbour and stopped being a stop at all.
- **IT IS `--sky` NOW**, hsl(184, 50%, 81%), which is **1.24** from
  `--lightsky` and a real step, and is a token rather than a fourth pale hex.
  The run reads grass, sky, lightsky, cream, lightsky, darkteal, with no two
  neighbours alike.
- **`--band-soft` HAD TO DARKEN WITH IT, and it was the only ink that broke.**
  Measured on `--sky`: `--band-ink` 4.98 and `--band-em` 3.16 both still pass
  their large-text 3.0, but the note is 12px BODY text needing 4.5 and fell
  from 4.76 to **4.08**. It is `#326764`, hsl(176, 35%, 30%), measuring 4.68.
  **L30 against `--band-ink`'s L26**, so the note stays a step lighter than
  the title rather than collapsing into it.
- A lighter in-family value was found and refused: `#cdecee` satisfies
  everything but leaves the note at **4.51**, a pass with nothing in hand.

### THE GARDENS' PRIMARY BUTTON FAILED AA AT 1.80, AND IT IS FIXED

Taken on its own, on the author's instruction, out of the audit below.

- **`mediumturquoise` WITH A `snow` LABEL MEASURED 1.80 against the 4.5 a
  16px button label needs.** The most important action in both gardens,
  Continue and Plant and Sign in, had a label that barely read. As a SHAPE on
  its own `snow` card it was also 1.80, so the button hardly separated from
  the thing it sat on. Nobody had measured it because it is bright, and
  bright reads as visible.
- **Its hover was `turquoise`, brighter still**, taking cream to 1.53. A
  hover that makes a label LESS readable is the opposite of a hover.
- **It is `#1d6466` with `#fff9e3` now, which is the landing page's own
  `.btn-primary`**: 6.49 for the label, 6.62 as a shape. The same action is
  one colour across the site for the first time.
- **THE HOVER IS `#257e78`**, hsl(176, 55%, 32%), a visible lift from
  `--darkteal`'s L26 that keeps the cream label at **4.59**.
- **THE LANDING PAGE'S OWN PRIMARY HOVER HAD THE SAME FAULT, found on the way
  past.** `.btn-primary:hover` went to `--teal`, where cream measures
  **3.49**: this page's one filled button became unreadable the moment a
  pointer touched it. It takes `#257e78` too.
- **Six places, and they are not all stylesheets**: `.gg-btn` in both garden
  stylesheets, `.gg-auth-btn`, `.ga-btn` and `.ga-mini[data-kind="go"]` in
  `garden-account.js`, and `.gs-btn` in `shared-garden-social.js`.
- **STILL FAILING AND DELIBERATELY NOT TOUCHED: the personal garden's FORK
  buttons.** "Flower first" and "Write first" are built inline by `forkBtn`
  at `#26a69a` with white, measuring **3.00**, and each carries a SUBTITLE,
  which is small text needing 4.5. That is a different colour from the one
  the author approved changing, so it is recorded rather than swept in.

### THE FOOTER IS TWO LINKS, AND THEY ARE WHAT NOTHING ELSE OFFERS

"The Personal Garden" and "The Shared Garden" are cut from it. **The closing
section sits directly above the footer and offers both**, one as a filled
button and one as a link, about a hundred pixels up. That is the fault that
got the closing section itself cut the first time, a section repeating what
the section beside it already says, and it does not stop being the fault when
the repeat is a footer.

What is left opens a card each and neither exists anywhere else on the page:
**Why I made this**, the letter, which shows itself once on a first visit,
and **Meet Hortus**, whose tour runs once and whose introduction is marked
once. The footer holds what nothing else holds.

### THE GARDENS AND THE LANDING PAGE ARE IN DIFFERENT HUE FAMILIES

Measured, not guessed, and **not fixed**: this is recorded so the next person
knows the size of it before starting.

| | hue | where |
|---|---|---|
| garden card (`snow` `#fffafa`) | 0, a PINK white | every `.gg-card` |
| garden tile | neutral `#ffffff` | the picker tiles |
| garden field | 49, a CREAM white | every `textarea` |
| garden border `#bde0d6` | **163** | tiles and fields |
| garden primary (`mediumturquoise`) | 178 at 60% sat | `.gg-btn` |
| landing `--sky` | **184** | everything |
| landing `--teal` | 173 at 38% sat | the accent |

- **THREE DIFFERENT WHITES SIT IN ONE GARDEN CARD**: the card at hue 0, the
  tiles neutral, the fields at hue 49.
- **FOUR STOCK CSS KEYWORDS ARE DOING PALETTE WORK**, counted across v2:
  `snow` 25, `powderblue` 14, `mediumturquoise` 11, plus `lightseagreen`,
  `whitesmoke` and `gainsboro` twice each. **This is the `powderblue` fault
  this file already records as fixed, and it is not fixed**: `#B0E0E6` is
  hsl(187, 52%, 80%) against `--sky`'s hsl(184, 50%, 81%), which is a colour
  three degrees off a token, used fourteen times.
- **THE SAME ACTION IS TWO COLOURS ACROSS THE SITE.** The landing page's
  primary button is `--darkteal`; the gardens' is `mediumturquoise`,
  hsl(178, 60%, 55%), which is 18 points more saturated and 13 lighter than
  anything in the palette.
- **WHY IT IS NOT FIXED: THESE COLOURS ARE THE SAME IN v1.** v2 is a copy, so
  recolouring the gardens makes the before and the after differ in colour on
  every garden screen, which is not one of the nine features the test is
  measuring. **That is an experiment decision, not a design one**, and it
  belongs to the author.

## RUNNING THE USER TEST ON ONE LAPTOP

**`?reset=1` on any page makes a clean participant.** It clears every key
this project writes, by PREFIX rather than from a list, so a key added later
is covered without anybody remembering; it clears `sessionStorage`; it signs
out of Supabase; and it strips itself from the URL with `location.replace`,
so a participant who refreshes does not wipe their own session and cannot
press Back into the reset. `garden-cursor.js` owns it because that file is
loaded from the HEAD on all four pages, ahead of the letter, the guide and
the account module, so it runs before anything reads storage.

- **BOTH COPIES SHARE ONE `localStorage`, AND THAT IS THE BIGGEST FACT IN
  THIS SECTION.** It is scoped to the ORIGIN, not the path, so `/` and
  `/v2/` are one store. **Verified by measurement**: a garden planted at `/`
  reads back in full at `/v2/`, and `/v2/?reset=1` empties it for both.
  - **SO A PARTICIPANT WHO DOES THE BEFORE AND THEN THE AFTER NEVER SEES THE
    AFTER'S REFLECTION FLOW.** `gratitude_last_planted` is already set to
    today and the garden already holds today's flower, so the after's own
    `hasPlantedToday()` is satisfied and sends them straight to the meadow.
    **The reset has to run between the two CONDITIONS, not only between
    participants.**
  - **`?reset=1&to=before` IS THE ONE CLICK FOR THAT.** The reset can only
    live in v2 because the root is frozen, so reaching a clean BEFORE used to
    mean resetting in v2 and then navigating by hand. This clears and lands
    on the parent of `/v2/`. It takes **no URL** and cannot be an open
    redirect: the destination is COMPUTED from the page's own path, which
    also keeps it right on the Pages URL, where the root is
    `/Gratitude-Garden/` rather than `/`.
  - Three forms, all verified: `/v2/?reset=1` lands clean on the after,
    `/v2/?reset=1&to=before` lands clean on the before, and `?reset=1` on any
    sub-page clears and stays on that page.
- **ONE TAB, AND THE RESET URL IS ALWAYS A `/v2/` URL.** Both tools live in
  `v2/garden-cursor.js` and the ROOT HAS NEITHER: typing `?reset=1` or
  `?replant=1` on `/` runs nothing at all, silently, and does not even strip
  itself from the address bar. That is not a bug to fix in the root, because
  `localStorage` is scoped to the ORIGIN, so clearing from v2 clears for
  both; `&to=before` is what decides where you land. **So the facilitator
  always pastes a v2 URL, even when the participant is about to use v1.**
- **A PAGE LEFT OPEN IN ANOTHER TAB PUTS EVERYTHING BACK, AND IT PUTS THE
  ONCE A DAY MARKER BACK WITH IT.** The sketch holds `flowers` in memory and
  `saveGarden` writes that array through `GardenStore`, so a garden tab that
  was open BEFORE the reset is holding the old garden and will write it out
  again on its next save. **Measured**: with a garden page open, clearing the
  whole of `localStorage` and letting it save restored
  `personal_gratitude_garden`, `personal_gratitude_garden_name` AND
  `gratitude_last_planted`. That last one is the one that hurts, since it
  sends the next participant straight to the meadow with no prompts and
  nothing on screen says why. **Reset in the tab they are going to use, and
  have no other copy of the site open while you do it.**
- **`?replant=1` IS THE SCALPEL WHERE `?reset=1` IS THE HAMMER.** Mid
  interview the useful thing is "try that once more", and a full reset is
  the wrong tool: it wipes the garden they just made and sits them through
  the letter and the whole five step tour again. This clears the TWO
  once-a-day markers, `gratitude_last_planted` and `gg_shared_last_planted`,
  and nothing else.
  - **THE TWO KEYS ARE NAMED, NOT MATCHED BY PREFIX, and that is the
    opposite choice from the reset deliberately.** The reset sweeps by
    prefix so a key added later is covered without anybody remembering; here
    the whole point is that everything else survives, so a prefix would be a
    trap waiting for the next `gratitude_` key somebody adds.
  - **IT IS HIDDEN AND MUST STAY HIDDEN.** "One a day, about two minutes, no
    streaks" is printed on the hero and is one of the arguments the project
    is making, so a BUTTON offering another flower would contradict the
    thing being tested and would be a tenth feature the after has and the
    frozen before does not. A query string nobody is shown is neither.
  - **TWO THINGS IT CANNOT DO, both outside this browser**: the shared
    garden also refuses a NAME already in today's room, so a second shared
    flower needs a different name; and a signed-in account keeps
    `last_planted` on its own row, which is one more reason the no-account
    route is the one to use in testing.
  - Verified end to end: the two markers cleared while the garden, the
    name, `gg_letter`, `gg_tour_done`, `gg_met_hortus`, the theme and the
    circles all survived; the personal garden then offered the fork again
    with the earlier flower still in storage; the shared garden stopped
    refusing; and `?replant=1&to=before` landed on `/` with the garden
    intact.
- **INCOGNITO WORKS, WITH ONE TRAP THAT IS INVISIBLE AFTERWARDS.** Every
  incognito window shares ONE session until the LAST one is closed. Opening a
  second incognito window for the next participant resets nothing, and
  nothing on screen says so, so participant two silently inherits participant
  one's letter, tour and garden. If incognito is used anyway, **close every
  incognito window between participants**, not just the tab.
- **`deepstream-db/` IS LEFT ALONE.** That is p5.party's cache for the live
  room, not a record of the visitor.
- **WHAT A RESET DOES NOT UNDO:** a flower already planted in the shared
  garden. That is in a live room on somebody else's server, not in this
  browser.

### THE SHARED GARDEN IS SETTLED NOW, AND ONE THING IS STILL OPEN

Two of the three decisions below were taken on the author's instruction. The
third cannot be fixed in code.

- **(SETTLED) THE TWO CONDITIONS NO LONGER SHARE A ROOM.** v2's key is
  `garden-v2-<date>` against the root's `garden-<date>`. They were identical,
  which meant a participant's flower from one condition stood in the other,
  the second condition's meadow was populated by the first, and **a
  participant who planted as "ani" in the before was REFUSED in the after**,
  since this garden allows one flower per name per day.
- **(SETTLED) BOTH COPIES NOW HAVE THE FIVE DEMO FLOWERS.** `DEMO_COUNT` was
  5 in v2 and the root had none, so the after's meadow always looked busier
  than the before's. See the ported block in `shared-garden-sketch.js` and
  the note on the freeze at the top of this file.
  - **THE RESIDUAL DIFFERENCE, RECORDED RATHER THAN HIDDEN:** v2's demos use
    `anonAlias` and `typeLike`, so about a third of them are anonymous with
    an alliterative alias and the names are styled as five different people
    typing. The root has neither function and all five of its demos are
    plainly named. The root's `flowerLabel` returns a flat "Someone" for
    every anonymous flower, so porting the anonymity without the aliases
    would have put two identical labels in one meadow, which is the exact
    fault the aliases were written to fix.
  - **STILL SAY SO IN THE BRIEFING.** A participant who reads them will
    believe five strangers planted today, in BOTH conditions now, which is a
    claim the study would otherwise be making without saying so. Set
    `DEMO_COUNT` to 0 in both and they go away.
- **(STILL OPEN) IT IS A PUBLIC DEMO SERVER.** Anyone else in the world
  running an app named `gratitude_garden` on `demoserver.p5party.org` shares
  that room, so a stranger's flower can appear mid-session and a
  participant's gratitude is readable by them. Separate room keys do not
  help: the app name is what is public.

### WHAT THE PORT HAD TO GET RIGHT, AND HOW IT WAS CHECKED

Both of the bugs v2 recorded against this block were avoided, and both were
verified by running rather than by reading.

- **THE DIFF HAD TO LEARN ABOUT THEM, TWICE OVER.**
  `flowers.length !== shared.flowers.length` fires on EVERY frame once five
  extras are appended, re-copying the whole room sixty times a second;
  counting only the real ones fixes that and **breaks the empty case**, where
  `0 !== 0` is false so the block never runs and the demos never appear.
  Tested by marking the ARRAY (not its objects, which survive a re-copy
  because `demoCache` hands back the same references) and stepping six
  frames: the mark survives on an empty room and again with a real flower in
  it.
- **A REAL FLOWER ARRIVING WAS TESTED WITHOUT TOUCHING THE LIVE ROOM**, by
  swapping `shared` for a plain stub object, stepping frames, then restoring
  it. 1 real plus 5 demo, `growthStage` set, stable afterwards, and the room
  back at 0. **Never plant a test flower into the real room to check this.**
- **`sharedPlantedToday` NEEDED NO CHANGE AND THAT WAS CHECKED, NOT ASSUMED.**
  It reads `shared.flowers`, the ROOM, and demos are never written there, so
  a demo cannot refuse anybody their flower. Verified by calling it with
  three of the five demo names: none is blocked.
- **`demoFlowers` IS AT MODULE SCOPE.** v2 recorded the trap: its whole demo
  block lives inside `draw()`, so a function declared beside `DEMO_COUNT`
  there is declared inside the draw loop and is invisible to everything else.
- **The root's canvas is created once and never resized** (its
  `windowResized` is still named `resizeGardenCanvas`, which p5 never calls;
  that was fixed in v2 only). So measuring the demos' rows in a pane that was
  resized after load reports all five in the front row, which is the narrow
  screen rebalance acting on a stale canvas rather than a fault in the port.
  **Load the page at the width you mean to measure.** At 1280 the five land
  back, mid, front, mid, front across x 135 to 1191.

## THE DESIGN SYSTEM IS IN ONE PLACE NOW (`garden-cursor.js`)

Audited across both gardens, the landing page and the six modules. The
numbers are the finding:

| | distinct values in use |
|---|---|
| border radii | **13** (6, 7, 8, 9, 10, 12, 14, 16, 18, 20, 28, 50, 999, 50%) |
| font sizes, gardens only | **18** (11, 11.5, 12, 12.5, 13, 13.5, 14, 15, 16, 17, 18, 21, 25, 26, 28, 32, 34, 42) |
| card and field grounds | `snow`, `#ffffff`, `#fdfbf2`, `#cfeef0` |
| button padding | 14, 12, 11, `14px 16px`, `9px 14px`, `8px 4px` |

**That is not a system with drift in it; it is no system.**

- **THE SKILL NAMES THE OPPOSITE FAULT TOO, so this does not over-correct.**
  One radius on everything regardless of hierarchy is a named generated-page
  tell. The answer is neither thirteen nor one: it is a SHORT SCALE where
  each step means something. `--gg-r-pill` for a chip or a round control,
  `--gg-r-ctl` 12 for a button, field or tile, `--gg-r-card` 18 for a panel
  that holds controls, `--gg-r-sm` 8 for a badge or a swatch.
- **THE TYPE SCALE IS PUBLISHED AND NOT YET APPLIED.** `--gg-t-xs` 12,
  `--gg-t-sm` 14, `--gg-t-md` 16, `--gg-t-lg` 21, `--gg-t-xl` 34: a modular
  scale from the 14px body at about 1.25, the major third. **16 IS A FLOOR,
  NOT A STEP**, since iOS zooms a focused field under 16 and never zooms
  back. Five sizes against eighteen, and everything between them was a number
  somebody reached for once.
- **THREE WHITES SAT INSIDE ONE CARD.** `snow` is `#fffafa`, a PINK-tinted
  white at hue 0; `#fdfbf2` is cream-tinted at hue 49; `#ffffff` is neutral.
  There are two now: `--gg-surface` `#fffdf7`, which is the LETTER's own warm
  white, the one surface in this project that was designed rather than
  reached for, and `--gg-field` for anything typed into.
- **IT IS VARIABLES FOR THE SAME REASON `--gg-ctl-*` IS.** The modules append
  their stylesheets after `garden-cursor.js`, so a shared RULE would need
  `!important` on every declaration. Custom properties let every selector
  stay where it is and share only the values, and **an inline p5.dom style is
  allowed to be a `var()`**, which is what reaches the sketches.
- **Swept: 0 literal radii left outside `styles.css`**, across both garden
  stylesheets, both sketches and `garden-account`, `garden-journal`,
  `garden-guide`, `garden-letter`, `garden-music`, `garden-cursor` and
  `shared-garden-social`.

### WHAT WAS DELIBERATELY NOT SWEPT

- **THE LANDING PAGE'S OWN RADII.** `styles.css` still holds 30 literals, and
  that is correct rather than missed: its `.cta-inner` is an 820px card at 28
  and `.btn-primary` a pill at 50, and **a radius should scale with the
  element it is on**. Mapping a 460px garden card's 18 onto an 820px landing
  card would be the one-radius-for-everything fault. If those ever want
  tokens they need their own step, not these.
- **THE TYPE SCALE IS DEFINED AND NOT YET APPLIED.** Collapsing eighteen
  sizes to five moves text on every screen in both gardens, which is a much
  larger visual change than radii and needs its own pass with contrast
  re-measured where sizes cross the 16px and 18.66px WCAG thresholds.
- **BUTTON PADDING AND CONTROL HEIGHT.** Still six paddings. One control
  height is the next obvious step and it was not taken here.

## THE CORNER ROW'S SKIN IS DEFINED ONCE (`garden-cursor.js`)

Five round buttons sit in the top right of every page and they were built by
FOUR modules plus both garden sketches, each writing the same four colours out
by hand. They drifted, and the drift showed where this project's drift always
shows: at night.

- **MEASURED: at `clock=1` the theme button was dark teal with a cream rim and
  cream ink while music and the account were still cream with a sky rim and
  dark teal ink.** Three buttons 46px apart and the middle one inverted
  relative to its neighbours. **The theme button was the one that was RIGHT**,
  since the project turns every ground and ink over at night and a cream disc
  on a navy sky is a bright blob; it was simply the only one doing it. That
  button is mine, added earlier in the same session, so this was my own
  inconsistency.
- **IT IS VARIABLES, NOT A SHARED RULE, AND THAT IS THE POINT.** A rule here
  would have to beat four modules whose stylesheets append AFTER this one, so
  every declaration would need `!important`, which is the fight every other
  control in this project has already lost once. `--gg-ctl-bg`,
  `--gg-ctl-bg-hover`, `--gg-ctl-line`, `--gg-ctl-ink`, `--gg-ctl-shadow` and
  `--gg-ctl-shadow-hover` on `:root`, with an `html[data-dark='1']` override.
  Each module keeps its own selector and only the VALUES are shared, which is
  the device `garden-daylight.js` already uses for `--dl-*`.
- **DAY VALUES ARE MUSIC'S AND THE ACCOUNT'S, being the majority; NIGHT VALUES
  ARE THE THEME BUTTON'S, being the ones that were correct.** The theme
  button's own `html[data-dark="1"]` rule is deleted, since the tokens carry
  the turnover for the whole row.
- **THE HOVER IS NOW ONE GESTURE.** Four buttons lifted 1px and the theme
  button alone grew by `scale(1.06)`. All five lift, and all five deepen the
  shadow, which is the page's own idiom (`.hero-btn`, `.gg-hov`, the flower
  tiles).
- **THE CAMERA TAKES THE TOKENS INLINE, and that is the trick worth keeping.**
  `#save-btn` is written by p5.dom with `saveBtn.style("background", ...)`, so
  it is the one button a stylesheet cannot reach without `!important`. **An
  inline value is allowed to BE a `var()`**, so the four colours in each
  sketch are now `var(--gg-ctl-*)` and the button nothing could touch follows
  the row. Its stylesheet rules take the tokens too: the colours there are a
  dead copy kept in step, but **`#save-btn:hover` is LIVE**, since the sketch
  writes no hover inline.
- **Verified in the shared garden at both hours**: all five buttons report one
  treatment, and a sweep of their computed background, border, ink and shadow
  returns **one distinct value across the row**.
- **Verified at `clock=1`**: music, account and theme all report
  `rgba(15,59,64,0.88)`, `rgba(255,249,227,0.34)` and `rgb(255,249,227)`.

### A THIRD NAME COLLISION, AND ONLY HALF OF IT WAS VISIBLE

**`garden-guide.js` ALREADY HAD A `function meet()`**: the one line that
writes `gg_met_hortus` so he introduces himself once ever. Declaring a second
`function meet()` for the card did not shadow it or error. **Declarations
hoist and the LAST one wins**, so every existing call to the marker, from
`meetFirst` and from the tour's start, silently became a call to open the
card.

- **THE VISIBLE HALF: the card opened unbidden on both garden pages** the
  moment Hortus said his first line. Caught by LOOKING at a screenshot taken
  for something else entirely, not by any test.
- **THE QUIET HALF WAS WORSE.** The marker never ran, so `gg_met_hortus` was
  never set and he would have reintroduced himself on every visit for ever,
  breaking the rule this file states as **IT SAYS ITS NAME ONCE, EVER**.
  Nothing on screen would have shown that for a week.
- It is `showMeet` now; the export stays `GardenGuide.meet`, which is a
  property and collides with nothing. **Third collision recorded here**, after
  `card4` in the personal garden and `vary()` in the avatar kit. **Grep for a
  function name before declaring one in a file this long.**
- Verified: the card is never built on load, `gg_met_hortus` reads 1 again,
  and the footer link still opens it, hushes the column and restores it.

### HORTUS SAYS HELLO IN PLAIN WORDS

The card's heading read "Hortus" over a body opening "My name is Latin for
garden, so I am the garden come to say hello", which is **the heading said
again in different words: the exact fault that cut About's lede twice.** The
greeting is the heading now, "Hi, I am Hortus", and the body opens "Your
Gratitude Garden companion", which is the author's own wording and plainer
than the Latin was. The name is said once.

## The controls all live in one corner

**Every page's controls are one row of round icons in the top right**, 38px each with an 8px gap, so the slots are `right: 16, 62, 108, 154`.

| slot | control | built by |
|---|---|---|
| 16 | music | `garden-music.js` |
| 62 | account and friends | `garden-account.js` |
| 108 | history | `garden-journal.js` |
| 154 | save a picture | each garden's own sketch |

- **The history was a labelled pill in the BOTTOM LEFT and sat straight on top of the Garden Tips card.** That corner is the tips card's, on both gardens.
- **Save PNG was the only labelled control up there**, so it is a camera now. `#save-btn` is set inline by the sketch AND in the stylesheet; both carry the same numbers so the dead rule cannot resurface with the old pill look. It shows as `flex`, not `block`, or the icon does not centre.
- **The personal garden's bottom right `#gg-account` chip is gone** when `garden-account.js` is live, because that module's panel already shows the email and carries Sign out. Two places to sign out is one too many, and it also sat exactly where `#gg-logo` would reappear if the `LOGO-01.png` 404 were ever fixed.
- **The account icon has no written label, so its state is in `aria-label` and its hover tip**: Sign in, or Friends with the username. The pending count rides the icon's corner.
- **NONE of the four carries a `title`.** A `title` beside a `data-tip` means hovering produces the project's own label and then the operating system's on top of it. See "The hover labels" below.

## `garden-cursor.js` owns the chrome every page shares

Two things live in this one file, and they are together because both are needed on all four pages and neither belongs to any one of them: the cursor, and the hover label on an icon.

### The hover labels

**Any control carrying `data-tip` gets a short label under it.** The browser's own `title` already does this, but only after a long pause and in the operating system's styling, and the top right of every page is now a row of four unlabelled icons, which is exactly where a fast legible answer to "what is this" is worth having. It is pure CSS off an attribute, so a module adds one by setting a single attribute and nothing has to be built.

- **It is CENTRED on its button**, `left: 50%` with a `translateX(-50%)`. Anchored to a corner it pointed at the gap between two icons rather than at the one it belonged to, since these are round icons in a row eight pixels apart.
- **The music button has NO label, and that is the one exception.** Its volume panel drops into exactly the space a centred label would take, and pushed to the left instead it ran across the three icons beside it. It is also the one button in the row that explains itself, since hovering it slides out a volume slider. `data-tip-side="left"` is gone with it; nothing uses it.
- **None of these buttons carries a `title` any more.** `title` and `data-tip` together meant hovering produced the project's own label and then the operating system's on top of it, which is what "don't have it doubled" was. `aria-label` is what a screen reader reads and it is enough. **Do not add a `title` to anything that has a `data-tip`.**
- **`@media (hover: none)` removes it.** A label stuck open after a tap is worse than none.

### The cursor

**A FLAT FIVE PETALLED FLOWER at rest, shrinking to a SPARKLE over anything clickable, on ALL FOUR pages.** It used to live in `bouquet-style.css` and appear on one page of four, which made that page the odd one out rather than a theme.

- **THE FLOWER IS AT REST AND THE SPARKLE IS ON A CONTROL, which is the reverse of where it started.** A solid bloom over a control sits on top of the very thing being aimed at, at the moment its hover label is opening and wanting to be read. At rest there is nothing underneath to hide, so the rose can be the size it needs to read as a rose, and the sparkle that replaces it is small and mostly empty. **Do not swap them back without solving the covering.**
- **A CURSOR CAN CARRY ABOUT SIX SHAPES. Anything past that is texture nobody can see and weight everybody pays.** This is the rule the whole history of this file comes down to. It has been the favicon's concentric scalloped rings, then a rose with a spiral centre inside three rounds of overlapping cupped petals, eighteen shapes in all. At thirty pixels that was a blue smudge, and it did not read as a rose either. **Do not add layers, shading or a spiral back.**
- **So it is one ring of five petals, one flat blue, one outline, one centre.** `flowerArt()`, and that is the whole drawing. It is what a flower looks like at icon size and it still reads at twenty, which is what the smaller of the two states needs.
- **Its blue is the favicon's**, sampled off `apple-touch-icon.png`: hue 206 at about 58 percent saturation, pushed here to 66 because an icon sits in browser chrome of its own while this has to hold against six section colours. The flower is no longer the favicon's SHAPE, only its colour.
- **The DOUBLE OUTLINE is the only thing that works on every ground, and it was measured.** No single outline colour can do it: dark teal scores 1.00 against the dark teal band and 1.35 against the dark green card, and cream scores 1.00 against cream and 1.06 against the pale blue. A near black line inside a cream halo always has one of the two separating, 13.2 on cream and 6.5 on dark teal. The sparkle carries the same treatment for the same reason.
- **EVERY halo is stroked before ANY petal is filled.** Interleaved, a later petal's cream stroke lands on top of an earlier petal's fill and cuts a pale scar across the flower.
- **206 also does something no other hue here can.** Every colour on these pages is a teal, a cream or a pastel bloom, so a saturated blue is the one thing never mistaken for the page behind it.
- **Things tried and rejected, so they are not tried again:** a leaf (the one thing in a project of flowers that was not a flower); the same flower at two sizes (on pale cream the colour barely moved and a size step that small reads as the pointer wobbling); a bud drawn as five narrow petals tucked in (overlapping ellipses at that size read as a spindly star); and a plain teal arrow, accurate and with nothing to do with the project.
- **`DEFAULT_HUE` is 206 and `apply()` now moves BOTH states.** The rose is the one you actually look at, so in the personal garden it is the rose that carries the hue of the flower planted most recently; tinting only the little sparkle would have put the personal touch on the half nobody studies.
- **The rose is 30 pixels and NOTHING HERE MAY EXCEED 32.** Windows refuses a custom cursor larger than 32 by 32 outright, and a refused cursor falls back to the plain system arrow, so anything bigger silently loses the mark on every Windows machine.
- **The FALLBACK keyword differs by state**, `auto` at rest and `pointer` on a clickable. It is what a machine that refuses to draw a custom cursor gets, and giving both the same one would leave such a machine with no signal at all.
- **It is injected from JS rather than written in a stylesheet** so the bloom can be RECOLOURED at runtime. In the personal garden it takes the hue of the flower planted most recently, so the thing following the pointer is the last thing that grew. Everywhere else it is the palette's butter yellow.
- **EVERY rule carries `!important`, and that is a fix rather than a shortcut.** This file is loaded from the head, so its style tag is the FIRST in the document, and every module that builds a control appends its own tag after it. Four of them set `cursor: pointer` on an ID (`#gj-btn`, `#gg-music-btn`, `#ga-friends-btn`, `#gj-close`), which beats an element selector outright, and both gardens set `#save-btn`'s cursor INLINE, which nothing but `!important` reaches. So the four round icons in the corner of every page kept the system arrow while everything around them drew a flower. **Adding those ids to the list would NOT have worked**: each selector in a list carries its own specificity, so `#gj-btn` there would only tie, and the module's tag comes later.
- **The class list is still load bearing.** A class rule carrying `cursor: pointer` outranks a bare `button` selector, so every clickable class in the project is named explicitly. Anything new that sets its own `cursor: pointer` has to be added there.
- **What is NOT in that list matters as much, and three entries were removed.** `.garden-card-inner` put the flower over the whole of each of the three cards, six hundred pixels of title, paragraph and small print, when the only thing to press is the button at its foot. `.flower-tile` did the same across each guide tile. `label[for]` is clickable in the technical sense and in no other. All three still work exactly as before; they just show the arrow while you read them. **The rule is that the flower marks a CONTROL, and a large box you happen to be able to click is not one.**
- **Inputs, sliders and disabled controls are declared LAST so they win**, and they carry `!important` too, so they still win by order and by specificity. A caret and a grab handle each say something true about a control that a decorative cursor would throw away.
- **`@media (hover: none)` turns the whole thing off**, since a touch screen has no cursor to draw.

## The flower guide is a RING, and the grid beside it is the fallback

**The eight blooms drawn close up and set round a circle, with a hairline running out of whichever one is under the pointer to its own name and meaning.** It is a botanical plate: the specimen in the middle and the naming off to the side on a leader line, rather than a caption sitting under a picture in a box.

- **There was briefly a display heading and a numbers band here and both are GONE.** The heading mixed an italic serif drop capital with a sans second line, and the band carried four figures about the project. They came from a reference photograph and read as another site's furniture dropped onto this one. The heading is back to `Every mood has a <em>symbolic bloom</em>` and the band and all of its CSS are deleted. **Do not bring either back**; the thing that was wanted from that reference was the annotation lines, which is what the ring is.
- **The ring is ROTATED by half a step**, so the eight sit at 22.5, 67.5, 112.5 and 157.5 degrees either side rather than on the compass points. That is not decoration: a bloom at the very top has no side to put a label on, and one at the far left has no room above or below it. Off the axes every one of the eight has an unambiguous side and a clear run out to it.
- **Nothing in the geometry is a percentage.** A label's own measured width is the budget the ring lives inside, so `layoutRing` reads `offsetWidth` back and sizes the ring to what is left. The bloom's size and the radius each depend on the other, so it is solved in two passes rather than guessed.
- **The stage's height is measured, not set.** It comes out of the extreme label and bloom positions, so a long meaning can never run out of the section it annotates.
- **The ring IS A COLOUR WHEEL, and the hues were moved to make it one.** It used to carry the rose, the lotus and the sakura all at hue 340, three flowers in one pink sitting side by side, with a 140 degree jump from the sunflower straight to the lily. Clockwise from the top left it now runs rose 350, daisy 25, sunflower 48, lotus 140, lily 190, tulip 232, lavender 272, sakura 332, back to the rose: every step climbs and no two are closer than 18 degrees. None of the eight sits on a compass point either, which is what gives every one a side to put its label on.
- **THE LOTUS IS THE ONE THAT WENT GREEN, at hue 140, and it is the only one of the three pinks that could.** A rose has to be red and a cherry blossom has to be pink; a lotus comes in white and cream and a pale green white, so a soft sage one is a flower that exists. Its saturation is held down to 34, or it stops reading as a bloom and starts reading as a leaf. **Its position moved with its colour**, from beside the rose at the top to between the sunflower and the lily, which is where a green belongs on a wheel and is also the one stretch that had nothing in it.
- **The 92 degree step from the sunflower to the lotus is the yellow green arc, and it stays a gap on purpose.** None of the eight is a yellow green flower, and the leaves already are.
- **The blooms are `Rr * 0.85`, floored at 118 and capped at 176.** The chord between two neighbours is 0.765 of the radius and a bloom paints about four fifths of its square, so at this factor there is still air between them: measured at radius 140 the chord is 107 against painted blooms of 95.
- **TWO of the eight hues were moved to pull neighbours apart, and both live in `index.html` TWICE**: the `RING` array and the tile canvas's `data-hue`, which the popup also reads its colour from. The tulip was 280, four degrees off the lavender's 270, so the ring carried the same purple twice side by side; it is 232, between the lavender and the lily and still on the violet side of blue. The daisy was 55, three degrees off the sunflower's 45 with the same yellow; it is 22, between the sakura and the sunflower, which makes it the ring's one apricot. **The bouquet's own `SPECIES` palette is separate and was NOT touched**, since a hue there is the default for every bouquet ever built.
- **THE HEADING SITS ON TOP, like every other section's, and that is settled.** It was in the middle of the ring for a while. Distinctive, and wrong: all five other sections open with an eyebrow and a title near the top, landing within 75px of each other, so the flower guide hiding its title inside its content was the one section announcing itself differently and it read as belonging to another site. It cost as well, because type in the middle needs a wide empty circle, a wide circle needs a big radius, and a big radius made the section a screen and a third. **Do not put it back without re-reading this.**
- **Every bloom's ORIGIN in the ring is placed by MEASUREMENT, not by the catalogue tiles' numbers.** Where a species' origin goes is not where its middle ends up: each paints a different amount above and below it, and the lavender and the lotus grow upward out of an origin their own drawing pushes down. Painted and read back, the vertical centre landed at 0.519 of the slot for most of them, 0.635 for the tulip, 0.622 for the lavender and 0.461 for the lotus, against a middle of 0.5, which is the tulip sitting an eighth of its box low beside the lily. Each origin is shifted by its own error and all eight now land within 0.001. **Re-measure if any species' drawing changes.**
- **The eight stand on a faint DASHED CIRCLE**, added to the svg before anything else so every leader line and every bloom paints over it. Without it they read as eight flowers that happen to be scattered; with it the arrangement is plainly a diagram, which is what the labels are already pretending to be. It is the ruling on the page rather than a thing to look at: 1px, `rgba(66,146,136,0.30)`, dashed 2 on 7.
- **It is a CIRCLE with its radius CAPPED at 215, not solved from the width.** The height follows the radius directly, so letting it take all the width available runs the section past a screen and a half: at a 1240 box the width alone gives 403 and the section would be 1.58 screens. 215 keeps it at about 1.2, and the room that leaves at the sides is where the two corner notes sit. It was briefly an ELLIPSE, with the vertical radius capped and the horizontal one carrying on, which filled the sides with flowers instead of text; the notes do that job now.
- **The two SIDE NOTES flank the circle at MID HEIGHT**, one either side, turned inward: the left one is right aligned and the right one left aligned, so both read toward the diagram. They were in the top left and bottom right corners first, which is where the page is emptiest but also furthest from anything; the top one ended eighty pixels above the ring even began, and both read as stray paragraphs rather than as notes on it. They also let the section say two things it otherwise could not: that a meaning is fixed across the whole project, and that how you come by a flower differs by page.
- **The NOTE WIDTH is measured against the labels, and 170 is the answer.** Four of the eight blooms sit at 22.5 degrees either side of the horizontal, so their labels reach out across exactly the band these sit in: at a 1440 window they stop 198px short of the box's edge, and at 1360, the narrowest width the notes appear at, 189px. A 170px column leaves 19px at the worst of it. **Re-measure after changing that width, the radius, the label width or the leader lines**; all four move the same gap.
- **They are centred by `top: 0; bottom: 0` and flex, never a transform.** `.flower-ring` carries the `reveal` class and `.reveal.visible` sets `transform: none`, which has silently wiped a `translate(-50%, -50%)` in this file before.
- **Hidden below 1360**, where that band is too narrow to hold a column. The two sentences are a bonus, not something the section depends on.
- **The ring sits on the open cream, with no panel.** A ring in a box fights itself, and the open ground is what makes it read as a plate rather than a widget. The eyebrow and title above it are what tie it to the rest of the page.
- **The `.flowers-grid` above it is the same eight flowers and must NOT be deleted.** Exactly one of the two is on screen: the ring above 880px, the grid below it, and the grid at ANY width on a touch screen, since a ring whose whole point is hovering is useless without a pointer. That last rule is declared after the width one so it wins. Both open the same entry.
- **The centre line has to clear the inside of the ring.** The nearest bloom's edge runs about 95px from the middle and `.fr-centre` corners at about 80, which is why it is 9.2em wide and one short sentence.

## The letter (`garden-letter.js`)

**A NOTE FROM THE PERSON WHO MADE IT, SHOWN ONCE, on a first visit to the landing page.** The reference is the One Year app, which opens on a signed letter saying why it exists. Every other thing on this page describes what the site DOES; nothing said why anybody made it, and that is the one part that cannot be worked out from looking at it.

- **IT IS A LETTER RATHER THAN A PARAGRAPH, and that is the whole point.** The same sentences set as body copy in a section read as marketing. Signed, in the first person, with a flower over them, they read as somebody talking. The last line stands alone in the heading's face, since it is the one sentence the whole site is an argument for.
- **ONE COPY AT THE ROOT**, like `garden-music.js`, `garden-cursor.js`, `garden-loader.js`, `garden-life.js`, `garden-journal.js` and `garden-account.js`. Only `index.html` loads it, because a first hello belongs at the front door, but another page could carry it with one tag rather than a second copy of the words. `data-letter="off"` on the tag disables it.
- **THE WORDS ARE THE AUTHOR'S OWN AND ONLY SHE MAY CHANGE THEM.** The whole
  argument for a letter rather than a paragraph is that it is somebody
  talking, and a letter edited by anybody else is a page describing itself
  again. It has been shortened TWICE, both times on her instruction and both
  times **by cutting rather than rewriting**: about 150 words over four
  paragraphs down to about 70 over **two**. Her comparison and her concrete
  list (waking up, good food, amazing people) are the heart of it and have
  never been touched. What went: the tail of the opening sentence, the longer
  description of the two gardens, which the page itself says again a screen
  further down, and "a space to reflect, appreciate and share", which was the
  same idea as the clause directly after it.
- **THE CLOSING LINE KEPT ITS OWN PARAGRAPH AND THE STORY GAVE UP ITS TWO.**
  Going to two paragraphs meant merging somewhere, and merging the last line
  into the one before it would have buried the single sentence the whole site
  is an argument for at the end of a block of reasoning. The story is one
  paragraph; what it is FOR is the other.
- **ONE HEADING AND ONE BODY, AND THAT WAS A REAL FAULT.** The card carried
  **four type treatments in about four hundred pixels**: a 26px Fraunces
  greeting, 14.5px Arial paragraphs, a 17px Fraunces closing line and a 21px
  Fraunces italic signature. Two fonts and four sizes on a card this small
  reads as four different voices rather than one person talking, which is the
  one thing a letter cannot afford. The greeting is now the single heading and
  everything below it is Arial 15px; the closing line keeps its weight by
  being the last thing said rather than by changing face, and the signature is
  the body in italic and the garden's teal.
- **`gl-last` IS KEPT BUT NO LONGER CHANGES THE FACE OR THE SIZE**, only the
  colour. `build()` still puts it on whichever entry of `lines` is last, so
  adding a paragraph after the closing line moves it.
- **Measured after**: 487px tall at 470 wide, which fits a 640px laptop
  viewport with 77px above and 77 below and no scroll. It was 584 at four
  paragraphs and 549 at three.
- **THE WORDS LIVE IN `LETTER` AT THE TOP OF THE FILE**, not in the markup, so there is one copy of them and the footer's link opens the very same card.
- **IT WAITS FOR THE LOADER.** `garden-loader.js` holds a flower over the sky for up to nine seconds, and two cards stacked on a first visit is exactly what this is meant to avoid rather than cause. `GardenLoader.showing()` is polled, since the loader comes down on whichever of three things happens first and there is no event.
- **`localStorage`, NOT `sessionStorage`, and that is the difference between this and the music hint.** The hint is about the music playing right now, so it comes back next visit. This is about meeting somebody once. The key is `gg_letter`; `GardenLetter.reset()` clears it.
- **THERE IS A WAY BACK TO IT, and that is not a nicety.** A letter that can only ever be seen once cannot be read twice, shown to anybody, or demonstrated. The footer's Explore column carries "Why this exists", which calls `GardenLetter.open()`.
- **THE FOOTER'S WAY BACK IS A BUTTON DRESSED AS A LINK.** It opens a card rather than going anywhere, and an `href` to nowhere is the first thing a keyboard finds. `.footer-as-link` has to undo everything a `button` brings of its own: its font, padding, border and centred text.
- **z-index 9500, ABOVE THE SIDE NAV.** That rail is 9000 and runs down the left of the page above 1100px, so at the flower modal's 300 or the music button's 260 the rail would paint straight through the card.
- **FOUR WAYS OUT, the same four the photo viewer offers**: the button, the corner cross, a tap on the surround and Escape. The button is an invitation and the cross is a dismissal, and somebody who wants the second should not have to accept the first.
- **The flower above it is inline SVG, not one of the eight.** The eight are drawn by code that lives in the sketches, and a letter that waits for a flower renderer is a letter nobody reads. It is also honest about being a drawing rather than claiming to be a species.
- **A forced reflow between showing it and asking for the transition**, or the browser coalesces the two and the card simply appears. The wiggling words need the identical trick.
- **The music hint cannot collide with it**, and that was checked rather than arranged: the hint only fires once audio is genuinely running, which needs a gesture, and the first gesture is dismissing the letter. So the hint arrives after the card has gone.

## The loading flower (`garden-loader.js`)

**One bloom opening over the garden's own sky, on ALL FOUR pages.** The stem rises, the leaves unfold, six petals open one after another, the eye fills in, and it loops every two and a half seconds.

- **The shared garden is what needed it.** That page has to reach a websocket on somebody else's server and load a room before it can draw anything, and until it does there is a blank screen with no way of telling a slow connection from a broken page. The other three are quick, but **a loader that appears on one page of four reads as that page being the broken one**, so all four carry it.
- **Nothing in it is p5.** The gardens' flower code lives inside their sketches, and the sketch is precisely what has not loaded at the moment this has to draw. The bloom is drawn on a raw canvas and is deliberately NOT one of the eight: a loader showing a daisy would be promising a daisy.
- **Two ways out and both are needed.** `done()` is called by a page that has something to show, and a **CAP** hides it after 9 seconds whatever happens. A loader that can outlive its page is worse than none, because a failed connection would leave a flower turning over nothing for ever.
- **`hold()` must be called before the window's load event**, and it only works because both callers' script tags sit AFTER `garden-loader.js` in the head. Move either above it and the hold silently does nothing. The shared garden holds at the top of its sketch and releases from `draw()` on the first frame that has a room behind it; the personal garden holds in its auth module and releases from whichever arrives, the sign in gate or the garden.
- **There is a MINIMUM of 550ms.** A loader that flashes for 80ms reads as the page glitching rather than as the page loading.
- **It is skipped for the rest of the session**, under `gg_loaded` in `sessionStorage`. The wait is real the first time, when the fonts, the sketch and the room are all cold; walking from the bouquet back to the landing page is instant, and a loader over an instant page is a flicker.

## The hero's sky

**FIVE clouds in two speed groups, and the timings were searched rather than picked.** A cloud "arrives" when it crosses the left edge. With the old three, at 22, 30 and 25 seconds, the longest stretch with no arrival at all was **22 seconds**: the sky emptied on the left and the next cloud only turned up once the others had gone.

- **Even spacing needs a shared period**, since arrivals from clouds of unrelated periods drift in and out of phase; searching six clouds on six different periods never got the worst gap below 13 seconds. But one shared period means one speed, and clouds that never overtake each other read as printed on a sheet. **Two groups is the compromise**: three at 24s spread a third of a cycle apart give an arrival every 8s on their own, and two at 33s cross more slowly over the top of them. Worst stretch with no arrival: 8 seconds.
- **The negative `animation-delay` is what fills the sky on the first frame** rather than over the first half minute.

**The birds have their OWN canvas, `#hero-sky`, and the block that paints it was once LOST.** When the page's single fixed dust canvas was split into one per section, the canvas stayed in the markup and nothing called `GardenLife.sky` on it any more, so the hero had no birds at all for several commits. **If they ever vanish again, check that something still paints that element** before looking anywhere else.

- **The band is 8 to 30 percent of the hero's height**, where the clouds sit between 7 and 22 percent and stand about 90px tall, so the birds fly among them rather than above the flowers. The meadow canvas cannot hold them: it begins where the meadow does, well below the copy.
- **The SHARED GARDEN pins its birds left to right**, `dir: 1`. Everywhere else the direction alternates each crossing so the flock does not always come from the same side; that garden's sky is read alongside a meadow that fills from the left as the day goes on, so the two now move the same way.
- **The HERO pins its birds left to right too**, `dir: 1`, and its gap is 1. Alternating meant every other pass entered from the side the eye had just stopped watching, which reads as the flock having been away twice as long as it was.
- **`gap` is 1 against the gardens' 22, and `nBird` is 5 against the old 3.** A visitor reads the top of a page for a few seconds and then scrolls, so a flock away for twenty two of every fifty two seconds is one most people never see; at 22 across and 1 clear there is nearly always something in the air. A skein of three reads as three dots, five reads as a flock. `nBird` is shared with both gardens, which get the larger skein too.

## The wiggling words

**Two words in the hero spring letter by letter, once on arrival and again when the pointer crosses them.** A word carrying `data-wiggle` is split by script into one span per letter, because a whole word animating tips over as a block, which reads as a wobble; letters going in sequence read as something alive.

- **Which words is a SELECTOR, not a list.** `[data-wiggle], .section-title em`. Every section title already italicises the one word it turns on, so that em is the emphasis and no new markup is needed to say so; a section added later gets it for free and cannot be forgotten. The hero's two carry `data-wiggle` explicitly because neither is a section title. Seven words in all: Gratitude, bloom, places, give, symbolic bloom, tips, waiting.
- **EVERY WORD RUNS WHEN IT ARRIVES, through an IntersectionObserver, and that is what makes the page answer to a SCROLL rather than only to a pointer.** The rule before it was that only the words on screen AT LOAD ran by themselves and the rest waited for the pointer, because firing all seven in a chain at load would spend four seconds animating headings nobody had scrolled to, each finishing long before it was seen. An observer is the better answer to that same problem: a word runs exactly when it has an audience, it runs ONCE (`unobserve` on the way out), and **a touch screen with no pointer at all finally gets them**. The hover is untouched, so a word can still be replayed.
- **Several can arrive in one callback**, on a short section or a fast scroll, and firing them together reads as a heading twitching at once rather than as words springing in turn; they are staggered 260ms apart within a callback.
- **The gardener band's `<em>` is in the selector too** (`.gardener-h em`), since that heading is an h3 rather than a `.section-title`.
- **`.wig` is `display: inline`, and each WORD inside it is a `.ww` nowrap inline-block.** Both halves are load bearing. As an inline-block the whole emphasis became one unbreakable box and a two word phrase overflowed a phone. As plain inline with no word boxes, every letter is its own box and the browser broke lines BETWEEN LETTERS: "symbolic bloom" came out as "symbolic bloo" with the "m" on the next line, and so did "waiting" and "places". The splitter now divides on spaces first, so a break can only happen where a break belongs.
- **The three verbs in "Reflect, share, give" all move.** That title is the page's summary of itself, so it is the one place where the whole line is the emphasis, not just the em. The first two carry `data-wiggle`; `give` needs nothing, being an em in a section title.
- **`.wig` is in the cursor's clickable list.** Those words are not links, but they answer when the pointer crosses them, and the bloom is what says so before you find out by accident.
- **It is NOT a loop.** A headline that never stops moving is a headline nobody reads, and on a page whose subject is slowing down it would be the one thing on screen refusing to.
- **Punctuation is left out of the sequence.** A comma flying up on its own detaches from the word it belongs to. It keeps its own span so the spacing does not shift.
- **Only the LAST letter's `animationend` clears the class.** Every letter fires its own, so clearing on the first killed the other eight part way through and the word collapsed instead of finishing.
- **Re-running needs a forced reflow** between removing the class and adding it back, or the browser coalesces the two and nothing replays.
- The stagger is 38ms a letter and the keyframes peak at `-0.22em` and -5 degrees at 28 percent, then settle through two smaller overshoots. One overshoot alone reads as a bounce off a floor.

## The landing page sparkles are per SECTION, not per page

**One canvas inside each section at `z-index: -1`, and that value is the only one that works.** It paints above the section's own background colour and below everything in it. A single fixed canvas cannot reach that gap: in front of the sections it covers the cards, behind them the backgrounds hide it. This is what "the sparkles look weird above the containers" was.

- **The hero is deliberately excluded.** It already carries birds, butterflies and its own motes on the meadow canvas.
- **`position: sticky` with `margin-bottom: -100vh`**, so the backing store is one viewport rather than one whole section. On a 7500px page that is the difference between a few megabytes and tens of them.
- **The canvas is the section's FIRST child, and it must be.** It is sticky, so where it sits in the flow is where it rests before it sticks, and appended last that was the foot of the section. Each canvas therefore covered the bottom viewport of its section and only the sliver of the band that happened to overlap it ever drew: measured at THREE motes on screen where there should have been a dozen, which is exactly why the sparkles looked like they had gone. As the first child it rests at the section's top, sticks through it, and the negative bottom margin pulls the real content back up over it.
- **`.section-dust` carries `grid-column: 1 / -1; grid-row: 1`, for `.about` alone.** That section is a grid, so its canvas is a grid item and was being dealt into a cell: 561px wide in one column instead of 1190 across the section, plus an implicit row added to the layout. On the five block sections those two lines do nothing.
- **The count is one mote per 95px of section**, which works out at about nine on screen at a time whatever the section's height, since the canvas is one viewport tall. It was one per 62, roughly fourteen.
- **An IntersectionObserver frees the canvas of any section that is not near the viewport**, so two or three are allocated at a time rather than six.
- **None of these sections may gain a `transform`, `filter` or `opacity`.** Any of those makes the section a stacking context, which traps `z-index: -1` inside it and paints the canvas behind the background after all. The same rule already protects the flower modal.
- **`GardenLife.drift` takes `opts.only`** to draw a single band. The FULL band list is still passed every time, so the population signature does not change from one canvas to the next and nothing is re-seeded per section.
- **Butterflies keep to the MARGINS**, alternating sides, with a swing tied to the page's width rather than a pixel count. The copy sits in a centred block, so the outer sixth on each side is dependably empty. One hovering over a paragraph is something a reader has to look past.

## The history (`garden-journal.js`)

**A week strip, seven days across, with the flower planted that day drawn under each one.** One file at the repo root, loaded by both gardens, and the two need very different things from it. That difference is the whole design.

**It is called HISTORY on screen, and the file keeps its old name.** It was Journal, and that word was already taken: the personal garden asks for a journal ENTRY on the day it plants, so one word named both the thing you write and the record of every day you wrote one. The button, its `aria-label`, its hover tip and the panel heading all say History. The file is still `garden-journal.js` and the global is still `GardenJournal`, because every page loads it by that name and renaming it would break four script tags for a word.

| | where a past day comes from |
|---|---|
| personal | NOTHING new is stored. Every flower already carries its date, mood, shaper and journal entry, and that array already syncs to the account, so the log is a VIEW of data the garden has always had. |
| shared | everything has to be written down as it happens. |

- **p5.party does not keep a room once its date has passed.** Checked before building anything for it: loading four past room keys returns objects with no `flowers` in them at all. So the shared side writes two things when a flower is planted. A row in `garden_entries`, which is yours alone and draws your icon in the strip. And a snapshot of the whole meadow in `shared_days`, which is public and is what a past day replays from.
- **The snapshot is throttled to once a minute** and only written by somebody signed in, because the garden redraws sixty times a second and the room changes far less often than that.
- **A day with no snapshot says so.** The garden is only remembered from the day somebody signed in was standing in it, and the panel tells you that rather than showing an empty meadow as if nothing had been planted.
- **Neither garden needs an account for the strip to work.** Without one both fall back to this browser's storage, and only the whole-meadow replay is missing.
- **Three sources are merged on read, in order of how much they can be trusted**: the garden's own data first, then the account, then this browser.
- **The shared garden hands over the ROOM as its first source, and that is what makes today's icon right.** It had no `entries()` at all, so the strip could only show what this browser happened to have written down when the flower was planted. Plant on a phone and open the history on a laptop, or plant at all before any of this was written, and today's slot was empty or holding something stale. `entries()` now reads today's flower straight out of `shared.flowers`, matched on the name it was planted under, and because it is the most trusted of the three it outranks both the note and the account row. The flower standing in the meadow under your name is the one that was planted, whatever anything else says.
- **`myPlantedName()` is the typed name if this visit planted it, otherwise the account's username**, since a signed in person always plants as their username and cannot edit it.
- **The icon is drawn by each garden's OWN preview family**, through a `p5.Graphics` whose canvas is blitted into the small DOM canvas the strip holds. An eighth copy of the flower maths would drift from the seven that already exist. The two call it differently and that matters: `drawPreviewFlower` centres itself, `drawPreviewBloom` draws around the ORIGIN and leaves centring to its caller. Missing that gave a strip of quarter flowers tucked into the top left corner of every slot.
- **The buffer is SQUARE**, because the slot is square and a tall buffer squashed into it stretches every bloom sideways. The shared garden's is **76**, and every step down to it was measured by painting all eight species and reading back the bounding box. This garden's preview draws at a fixed `baseR` of 30, so the buffer's size is the only thing that decides how much of the slot a bloom fills:

  | buffer | tallest | shortest | clipped |
  |---|---|---|---|
  | 96 | 69% | 51% | none |
  | 84 | 79% | 58% | none |
  | 76 | 87% | 64% | none |
  | 70 | 94% | 70% | none |
  | 64 | 100% | 77% | sunflower, sakura, lavender |

  76 is the last size where the widest species still has air around it. Below it the sunflower touches two edges and the lavender runs off the top, and an icon cut off at the edge of its slot reads as broken rather than as large.
- **Everything works in YYYY-MM-DD** so days sort as strings. The personal garden stores MM/DD/YYYY on every flower, which is what its labels print, so `fromUS` is the one conversion.
- **A day in the future is disabled, not empty.** It has not happened; it is not a blank page.
### The book opens on a MONTH, and a day is a page you turn to

**The week strip is gone.** `garden-journal.js` now has two views of one book, set on the panel as `data-view`:

- **month**, what the History icon opens: the month's name between two arrows, the days of the week, and a seven across grid where each day shows the flower planted on it. A day with nothing is a pale empty ring, a day still to come a faint filled circle (and disabled), today's number sits in a dark teal pill, and days from the months either side are blank. The foot counts the month's flowers.
- **day**, what tapping a day or a flower card's "Read this day" opens: a "Month" link back, the date written out, the entry, and Earlier and Later entry along the foot, which still skip to days that hold something.
- **Every icon is fitted to one size by `paintFitted`**: the garden's own `paint` draws into a spare canvas, the painted pixels are measured, and exactly that box is drawn at 84 percent of the slot. Without it a month of species read as flowers of different sizes rather than as days.
- `open()` is this month; `openAt(day)` is that day's page. Several notes below describe the strip, the week and "the calendar is the header"; the month replaces all of that, and the rest (one fixed height, the photo, the lightbox exemptions, the shared meadow replay) is unchanged.

### The panel is a BOOK in the middle, and there is only one of it

**It is one reading view with two ways in**, and that is the whole design rather than a style choice. It used to slide in from the left. Tapping a flower is what changed that: a flower can be anywhere in the garden and a side panel always arrived in the same corner, so the thing you asked about and the answer were nowhere near each other. Centred, the answer arrives where you are looking, and the garden dims behind a veil rather than being shoved aside.

- **NOTHING MAY SHOW A DAY TWICE.** The book replaced the side panel outright on BOTH gardens, and the personal garden's hover box was cut down to a glance in the same pass, because between them the three would have printed one day's entry in three places. That constraint is the reason for every decision below; if something new wants to show a day, it opens the book.
- **The personal garden's hover box is species, meaning, date, and "Tap to read the day".** It used to carry the mood, what shaped the day and the whole journal entry, which is exactly what the book opens with. The long version had a second cost besides the doubling: a paragraph of journal made the box taller than the flower it belonged to and it covered its neighbours.
- **`drawHoverTooltip` returns early while the book is open.** The veil takes pointer events, so a hover can no longer be updated once the book is up, but the last flower the pointer crossed stays in `hoveredFlower` and its box would go on being painted underneath.
- **`mousePressed` in the personal sketch has three guards and each is load bearing.** p5 calls it for a press ANYWHERE in the window rather than only on its canvas, so without the target test it fires while somebody is pressing a button on a prompt card; it is gated on the garden step, since on the prompt screens the canvas is behind a card; and it re-runs `checkHover` from the press position rather than trusting `hoveredFlower`, because a touch screen never fires a move first.
- **The SHARED garden's flower tap is NOT this.** There a tap opens the likes and comments panel and always has. Only its History icon opens the book.
- **`openAt(day)` takes YYYY-MM-DD**, sets the chosen day and the week around it, then opens. `open()` is still today.
- **THE CALENDAR IS THE HEADER, and there is no date line and no panel title.** The strip already names the day in the cell it highlights, so printing "Sunday, September 13" over a calendar with the 13th ringed is the same fact twice in one square inch. The month carries the part the strip cannot show, in FULL, since it is the one word on that row and an abbreviation saves nothing; a week straddling two months names both, or it claims to be a September the second half of it is not in.
- **The page turn moved to the foot and is WORDED, not chevrons.** "Earlier entry" and "Later entry". The header already carries a pair of bare chevrons for the week, and two unlabelled pairs in one small panel is a guess about which moves what. They still skip to days that hold an entry rather than stepping through the calendar.
- **The page turn skips to the previous and next day that HAS an entry**, never through the calendar: a diary of one flower a day is mostly empty days and turning through those is turning through nothing. It is disabled at each end so the book cannot be turned to a blank, and from an empty day it steps to the nearest real one in that direction rather than refusing to move. The calendar lives in the week strip, which was kept because it is what makes the thing read as a diary.
- **The strip moved to the FOOT.** It is the ribbon along the bottom of a diary, an index you glance at, and the page itself is what you came for. It was at the top, above the entry, which made the index the first thing read.
- **The spine is a `::before` and `::after` on the panel, not a child**, so nothing in the layout has to know about it and the scrolling body slides under it cleanly. Every row is padded past it by hand.
- **The phone block is LAST in the CSS string and has to be.** It was written higher up first and did nothing: a later rule beats an earlier one at equal specificity, so the date stayed at 19px and went on wrapping. That is the fourth stylesheet in this project to hit that trap. "Sunday, September 13" at 19px measures about 185px against about 181px of room between the two page arrows on a 375 screen, which is why it wraps and why 16.5 fixes it. Measured, not guessed.
- The button is still slot 3 of the top right row, and the veil sits at 535 with the panel at 540, above the garden and below nothing that matters.

### Photos on an entry

**A personal garden entry can carry ONE photograph, and it needs an account.** It is the one part of the journal that is not a view of data the garden already had, so it is also the one part that cannot fall back to this browser: a photo is far too large for `localStorage` and there is nowhere else to put it. The control is BUILT on the journal step either way and simply DISABLED when signed out, rather than hidden, so the feature is discoverable and the reason it is unavailable is on screen.

- **It lives in `garden-journal.js`, not in the sketch.** `uploadPhoto(day, file)` and `photoUrl(path)` are exported on `window.GardenJournal`; the personal sketch owns only the file input, the thumbnail and the call. The journal already owns every other per-day fact, and splitting the photo across two files would put half of a day's record in each.
- **The bucket is PRIVATE and the URLs are SIGNED, which has a consequence worth knowing.** `createSignedUrl(path, 3600)` means a link copied out of the page stops working within the hour. That is the point, but it also means a URL cannot be stored anywhere: only the PATH goes in the `photo` column, and the signed URL is derived on read and cached in memory for the life of the page.
- **The path is `<uid>/<day>.<ext>` and the policies key on the first segment**, `auth.uid()::text = (storage.foldername(name))[1]`. So the shape of the path is what enforces the privacy, not a check in the page. Do not flatten it.
- **The extension is sanitised before it reaches the path.** Anything over five characters or carrying a character outside `a-z0-9` becomes `jpg`. A file name arrives from the visitor's own disk and goes straight into a storage key.
- **`upsert: true`, because a day has one photo.** Replanting or re-picking on the same day overwrites rather than accumulating, which matches how every other field on a day behaves.
- **Every failure returns an empty string rather than throwing.** An upload that fails must not take the flower down with it: the flower is the thing being planted and the photo is an extra on it.
- **The frame is inserted before the URL arrives.** `drawDetail` puts an empty `.gj-shot` in immediately and fills it when the signed URL resolves, so the panel does not reflow under somebody reading it.
- **THE PHOTO IS A 128px SQUARE AT THE FOOT OF THE PAGE, and it fills rather than letterboxes.** It began as a full width 4:3 frame about 320px tall, which made it by far the largest thing on the page. A square that letterboxes is a square with a picture floating in the middle of it, which is worse than either shape; a square that fills is a thumbnail, which is what this is. Cropping costs nothing HERE ONLY BECAUSE the whole picture is one tap away, so do not carry `cover` over to anywhere that has no full size view.
- **The page reads answers, then writing, then picture**: species, meaning, `Mood`, `Shaped by`, the entry, the photograph. The two one word facts are labels on the day and belong with the species above them; the sentence is the day itself and wants a clear run rather than being wedged between a photograph and a pair of fields.
- **Its badge is an ICON, not a worded chip.** "Tap to open" does not fit across a 56px stamp, and a label cut in half says less than no label. The words stay in the button's `aria-label`.
- **ONE SIZE, ALWAYS: `height: min(86vh, 520px)`.** A floor was tried first and was not enough. At `min-height` a day with a photo still measured 496 against 408 for a day with two lines, so turning a page changed the size of the thing being read and the book moved under the hand turning it. A fixed height is what a book has: the covers do not grow for a longer chapter. A short day carries empty page under the writing, which is what the foot of a diary page looks like anyway, and a long one scrolls inside.
- **520 was MEASURED, not picked.** The tallest ordinary day, species and meaning, the two fields, a two line entry and the 128px photograph, comes to 322px of page. At the first attempt of 470 the body held 278 and the photograph sat 23px under the fold, so every day with a picture had to be scrolled to see it. Re-measure this if anything is added to the page.
- **A TAP ON THE FULL SIZE PHOTO'S SURROUND IS NOT A TAP OUTSIDE THE BOOK.** The viewer is appended to `document.body` rather than to the panel, because it has to sit above the veil, so the panel's own dismiss rule counted a tap on its dark surround as a tap away from the book and shut both: one tap, and the entry you were reading was gone with the photo. Both dismiss paths now check the viewer first. Escape belongs to the photo while it is up and to the book afterwards, so a press closes one thing at a time. **Anything else that appends to the body while the book is open needs the same exemption.**
- **The frame is `object-fit: contain`, NOT `cover`, and that was a real fault.** A fixed 4:3 box cropping to fill turned a portrait photo into a strip through its middle; on a phone screenshot, which is the obvious thing somebody keeps with a day, that is most of the picture gone with no way to get it back. It letterboxes on a pale ground now, so whatever shape the photo is, all of it is in the panel.
- **`.gj-shot` is a real `<button>`, and tapping it opens the photo full size.** A 300px column shows a thumbnail whatever the fit, so there had to be a way to actually look at the thing. It is a `<button>` rather than a div so a keyboard reaches it and so the project's own cursor already treats it as something to press, since `button` is in the clickable list. It stays `disabled` until the picture has arrived, which is also what keeps the "Tap to open" chip honest.
- **The full size view is built and torn down per open, never kept in the document.** A signed URL expires within the hour, so one left lying in the markup is a broken picture waiting to happen. It closes on Escape, on a tap anywhere that is not the photo, on its own close button, and with the panel, since it is appended to `document.body` and would otherwise hang over a closed panel. All five were checked.
- **The control carries a GALLERY icon, not a camera, and keeps its words.** The input is `accept="image/*"` with no `capture`, so a phone offers the camera and the camera roll both; a camera icon would promise only the first. The label stays because an unlabelled dashed box in the middle of a form is a guess, and this is the one control on that step nobody is looking for. `createButton` writes its argument as innerHTML, which is what lets the icon be inline SVG rather than a file; the button needs `display: inline-flex` or the icon sits on the text's baseline and rides high.
- **It needs Step 8 of `SUPABASE-SETUP.md`**, which adds the `photo` column, the private `entries` bucket and four storage policies. Without it the column query fails the way every other missing column does here, with a 400 and an error object rather than a throw.

## THE TIPS CARD: A LINE EARNS ITS PLACE BY NAMING SOMETHING INVISIBLE

The older rule was BREVITY, about five words a line. The rule that matters
more is whether the line is worth having: **a tip earns its place only if
the visitor could not find the thing by looking.** Four lines each now.

| | personal | shared |
|---|---|---|
| 1 | Tap a flower to read that day | Tap a flower to read it |
| 2 | Click the name to rename it | Sign in to like or reply |
| 3 | Saved to your account / in this browser | The whole meadow empties at midnight |
| 4 | the corner icons | the corner icons |

- **"Sparkles mark your newest bloom" IS CUT, and it is the clearest failure
  of the test.** The sparkles are plainly visible, and knowing which bloom is
  the newest changes nothing anybody can do with the page: it described the
  decoration instead of telling anybody anything.
- **"Hover a flower for its message" NAMED THE ONE WORD A PHONE CANNOT DO.**
  The personal garden's equivalent has always said "Tap", and the shared
  garden's pointer handler branches on `pointerType` so a finger gets a tap
  and a mouse gets a hover: the card named the mouse half only, on a page
  most participants open on a phone.
- **"One flower a day, resets nightly" WAS TWO FACTS AND ONE WAS ALREADY
  EVERYWHERE.** The hero says "one a day, about two minutes, no streaks" and
  the daily note says it again to anybody who has planted. What nothing
  anywhere said is that the meadow is GONE in the morning, which is the half
  somebody would actually want to know before writing in it.
- **THE ICON LINE WAS WRONG IN v2 AND NOBODY HAD NOTICED.** It named four
  (music, account, history, camera) in both copies, but v2 added the THEME
  button, so that row is five there. v2's line names five and the root's
  names four. **This is the one line that is allowed to differ**, and it
  differs because a listed feature differs; checked by reading the live row
  rather than the note, which is also how the id turned up as `gg-theme`
  rather than the `gg-theme-btn` the obvious guess would use.
- **CHANGED IN BOTH COPIES, IDENTICALLY, AND THAT IS WHY IT IS ALLOWED.** The
  tips were character for character the same in `/` and `/v2/`, so improving
  only v2 would have invented a tenth difference. Changing both keeps them
  equal, which is what the freeze is protecting; it is text with no logic
  behind it, so the risk is not the porting kind.
- Verified in all four cards: each renders its four lines and each names the
  icons its own copy actually has.

## The Garden Tips card, on both gardens

**Every tip is a FRAGMENT of about five words, not a sentence.** This card sits in the corner of a garden somebody is looking at, so it has to be read at a glance rather than studied. They were full sentences running to eleven and twelve words, which is a paragraph in that corner.

**A tip is also only worth its line if it names something the visitor would not otherwise find**, and both lists were rewritten against that. Two of the shared garden's four had gone stale outright: Save PNG is a camera in the row of icons now, and nothing anywhere said that a flower can be liked, replied to, or looked back at by the day. The personal garden's said nothing about hovering a flower for its meaning, or about the history.

Both now end on the same line naming the four icons in the corner, since that row is where everything added this year lives and an unlabelled icon is exactly what a tips card is for. The personal garden's third line is still conditional on being signed in, and says where the garden is saved.

## The shared garden's daily note

**`#daily-note`, the line that says the day is done, and it is the personal garden's line brought across.** Arriving straight in the garden with the planting steps gone says nothing about WHY they are gone, and the only reading left is that something failed.

- **It sits on the SAME ROW as the four round icons**, not under them. They are 38px tall at top 20, so the box takes that exact height and centres its line inside it with flex, which puts the line level with the icons instead of floating in the sky below them. Its own top is **30, not 20**: level to the pixel read as slightly high, because the icons are 38px circles and this is a single line of 15px text, and a circle's visual mass sits lower than its box. Ten pixels down is where the two look level. It is `min-height`, not `height`, so a line that wraps grows DOWNWARD into empty sky rather than upward into the top edge of the window, and it must be shown as `flex` rather than `block` or the centring does nothing.
- **The width cap is what keeps it off the icons, and it needs no media query.** `max(260px, min(620px, calc(100vw - 400px)))`. The icons occupy the right 192px and the Home link the left 120, so 200 either side is the clear middle; the 260 floor stops the box collapsing on a phone, where those controls are smaller anyway. Measured at 1100: the note ends at 824 and the nearest icon starts at 908.
- **It shows only for somebody who has actually planted today**, tested with `sharedPlantedToday(username)`. A visitor looking at the garden without having planted is being invited in, not told they are finished.

## No white text shadow on either garden

**`text-shadow: 1px 1px 0 rgba(255,255,255,0.6)` is gone from the personal garden's title and both gardens' daily notes.** A white shadow under dark green or teal text on a pale sky is not a lift, it is a halo: it fattens every letter by a pixel on two sides and reads as print that has not quite registered. Both grounds are pale enough that the text already has its contrast, which is the only thing a shadow there could have been buying. **Do not add one back to make text "pop" on the sky.**

### One flower a day in the shared garden

**Two checks, because neither is enough alone.** The ROOM is the honest one: today's flowers are in `shared.flowers`, so a name that has already planted is visible to everybody and cannot be hidden by clearing anything. The BROWSER marker catches the same person typing a fresh name, which the room cannot see.

- **Neither is airtight, and that is the accepted cost of a garden anyone can plant in without an account.** Somebody determined can clear their storage and type a new name. Requiring an account to plant was considered and turned down, because being able to try the page in ten seconds is the point of it.
- **Checked at the username step AND again at the plant button.** The first is so nobody picks a flower for nothing; the second is because somebody can sit on the picker while another tab plants.
- **When it is blocked, Continue becomes "See today's garden"** rather than a dead button.
- **Already planted today goes STRAIGHT to the garden at boot.** Asking somebody what they are grateful for, letting them type it, and only then telling them they have already answered is the wrong order to find that out in. The boot check is the BROWSER marker, since `username` is empty at that point; the account's name is checked when it resolves, and only while the landing step is still untouched so nobody is pulled out of a sentence they are part way through.

## Sound

**`garden-music.js` at the repo root is loaded by ALL FOUR pages, and there is deliberately only one copy.** This project already pays for the same flower maths living in seven places; a second audio engine would drift the same way within a session. The page names its mood on the script tag itself, which is how one shared file tells four pages apart without any of them setting a global first:

```html
<script src="../garden-music.js" data-mood="calm"></script>
```

| page | mood | key | what makes it that mood |
|---|---|---|---|
| `index.html` | `whimsy` | F Lydian | the raised fourth, which never quite settles |
| personal garden | `calm` | D major pentatonic | the slowest, lowest and darkest of the four |
| shared garden | `bright` | G major pentatonic | four times the note density, and it climbs rather than wanders |
| bouquet | `romantic` | Eb major sevenths | the only sawtooth pad, plus a bass and a slow vibrato |

**Nothing is downloaded and there are no audio files in the repo.** Every note is synthesised by the Web Audio API as it plays, which is also why it never audibly loops: a clip repeats every thirty seconds and you start waiting for the join, while this only ever repeats its chord cycle. The reverb is a generated noise tail through a `ConvolverNode`, not a recorded room, for the same reason.

- **`MOODS` is the whole design surface.** Root, scale, chords, note rate, waveform, filter and reverb. All four progressions are I - vi - IV - V in some dress, because that shape resolves forever without ever asking for a cadence, and every `scale` is pentatonic or close to it, which is what lets a randomly chosen melody note never clash with the chord under it.
- **Each mood carries a `trim`, and the numbers are measured rather than chosen.** Four patches built from different waveforms do not arrive at the same loudness on their own. Untrimmed at the master output they ran calm 0.0426, whimsy 0.0270, bright 0.0193 and romantic 0.0187 RMS, a spread of about 7dB, which is plainly audible as a jump when you walk from the personal garden to the bouquet. **Re-measure and reset them if you change a mood's waveform, gain or note density.**
- **The trims were RE-MEASURED and they moved, so treat the current four as measurements rather than as settled values.** They are whimsy 0.98, calm 0.64, bright 1.27, romantic 1.66, and they were 1.00, 0.66, 1.45 and 1.50. The first pass matched the four over one long window, and what anybody actually hears is the first few seconds of a page. Measured two ways, over 32 seconds and again over just the eight seconds after the fade-in, the old trims came out at a **1.85dB** spread across the whole piece and **2.25dB** across the opening, the shared garden loudest and the bouquet quietest. Trimming against the MEAN of the two windows gives **0.60dB and 0.71dB**, both under the step anyone notices.
- **The opening matters more than the average, because the four fill up at different rates.** `noteSecs` runs 0.5 in the shared garden against 1.3 in the bouquet, so the bouquet is still arriving while the shared garden is already at full density. A trim fitted to the long window therefore lands the bouquet quiet exactly where somebody is deciding whether the page has sound at all.
- **The measurement is an OFFLINE render, not a listen.** Each mood goes through an `OfflineAudioContext` with `Math.random` seeded identically, which is what makes two moods comparable at all: the melody, the note gate and the reverb noise are all random, so an unseeded pair differs by more than the trims do. The harness pulls `MOODS` and every voice function out of `garden-music.js` **as text** and evaluates them, rather than holding its own copy, so it cannot drift from what the pages play. It is a throwaway file at the repo root, deleted after use. Peaks were checked alongside: the loudest is 0.155, so nothing is near clipping and a trim can be raised.
- **The slider position was never the problem and does not need changing.** `gg_music_vol` is one key on one origin and all four pages read it with the same 0.5 default, so the position is already shared. What differed was the patch behind it.
- **A sawtooth needs a much lower filter than a triangle to sound equally warm.** Romantic first measured a 467Hz spectral centroid against whimsy's 358, so the warmest mood was the second brightest. Its cutoff went 620 to 520 and its bell shimmer 0.26 to 0.20, which brought it to 432. Whimsy gets to 358 on a triangle at a 1500 cutoff, because a triangle has almost no harmonics to filter in the first place.
- **The scheduler queues notes against the AUDIO clock, never plays them from the timer.** `setTimeout` is nowhere near accurate enough to place a note. It only ever wakes up, looks `LOOKAHEAD` seconds forward and books whatever falls in that window.
- **Chords and melody run on two independent clocks, not one grid.** The melody drifts across the chord changes rather than landing on them, which is what stops it sounding like a sequence.
- **Stopping SUSPENDS the context, and it has to.** A suspended context freezes `currentTime`. Left running while silent, a hidden tab throttles the timer, the clock runs on, and the next wake-up finds every missed chord in the past and fires them all at once. `start()` also re-bases both clocks for the same reason.
- **The arming listeners must survive a gesture that did not unlock audio.** Browsers refuse to make sound before the visitor interacts, so the engine waits for a first gesture. A scroll or a wheel is NOT a user activation in Chrome, and this page is one people scroll, so removing the listeners just because one fired would spend the only chance on a gesture that was never allowed to unlock anything. They come off in `unarm()` once `ctx.state === "running"` and not before.
- **The music button owns `top: 20px; right: 16px` on every page**, 38px, z-index 260, which puts it above the gardens' Home link at 200 and below the landing page's flower modal at 300 and the bouquet's card modal at 900. It is built in JS against `document.body` with its own injected `<style>`, so adding it to a page is one script tag and nothing else.
- **Save PNG used to hold that exact spot on both gardens and was moved to `right: 66px`**, which leaves a 12px gap, measured. That is **three** places, because the personal garden sets it inline and in CSS and inline wins: `personal-garden-sketch.js` `saveBtn.style("right", ...)`, `personal-garden-style.css` `#save-btn`, and `shared-garden-style.css` `#save-btn`. The dead rule was moved with the live one so it cannot resurface with the old value.
- **The volume panel drops BELOW the button rather than sliding out beside it.** Sideways is the obvious direction and it would open straight onto Save PNG, which sits immediately to the left on both gardens.
- **The panel is a transparent wrapper with a `.pill` inside it, and that is the fix for a real bug, not decoration.** It first sat at `top: 44px` under a 38px button, which left a 6px gap belonging to neither element: `#gg-music` is only as tall as the button, so the moment the pointer entered that gap the hover was lost and the panel closed under the hand reaching for it. The wrapper is now `top: 100%` with a transparent `padding-top`, so the gap is INSIDE the panel and the hit area runs unbroken from button to slider while the gap still reads as a gap. Verified by walking a pointer down the centre: all 69 pixels hit test inside the control, zero breaks. Closing also carries a 350ms `transition-delay` so clipping a corner does not dismiss it, and it uses `visibility` rather than `pointer-events` because visibility transitions reliably with a delay and also keeps the slider out of the tab order while shut.
- **The slider input is 16px tall against a 4px visible track.** The track is styled through `::-webkit-slider-runnable-track` and `::-moz-range-track` so the grab area is the whole height of the pill's inside rather than the hairline you can see. At 4px it was accurate to about a pixel.
- **Bells are the only voice that creates a `StereoPannerNode`**, which makes panner count an exact note count. That is how the note densities above were measured, and it is much easier than trying to pick attacks out of the waveform.
- **Music is ON by default**, and always was: `wantOn` reads `gg_music_on` with a default of `"1"`. Nothing had to change for that. What was missing was TELLING anyone, which is what the hint below does.
- **The hint may only appear once the music is actually PLAYING.** It says so in words, so announcing it on load would be a claim the page cannot keep: audio does not start until the visitor's first gesture, and a scroll or a wheel is not a user activation in Chrome, so that gesture may be one the browser refuses to unlock sound on. `showHint()` is therefore called from the one place that already knows the context is genuinely running, which is the same place `unarm()` is called, both branches of it.
- **Once a VISIT, not once ever and not once a page.** `sessionStorage` under `gg_music_hint`, so walking between the four pages does not say it four times and a later visit is a new visitor as far as this is concerned. Anyone who has already muted is never told, since they plainly know how, and using the button at all marks it seen.
- **The hint hangs off the button, in the volume panel's corner, and that is deliberate.** It is pointing AT the button, so it has to come from the button. They cannot both be open: `pointerenter` on `#gg-music` dismisses the hint, since reaching for the control means it has done its job. It also goes on click and after 7 seconds.
- **The notch is two rotated squares, not one.** A single bordered square shows its own lower edges through the panel it is supposed to be part of, so the back one carries the border colour and the front one, 2px lower, carries the fill.
- Local keys, shared by all four pages since they are one origin: `gg_music_on` ("1"/"0") and `gg_music_vol` (0 to 1). The hint's marker is in `sessionStorage`, not here, because it is meant to come back.
- Everything is under one master gain, so a fade is a single ramp and there is exactly one place the volume lives. `MAX_GAIN` is 0.34, deliberately low: at the top of the slider this is still background music.

## Accounts, usernames and friends (`garden-account.js`)

**One file at the repo root, loaded by BOTH gardens, and it owns the only Supabase client on the page.** Two clients both watch the same stored session and both try to refresh it, and worse, the pages would drift apart on what a signed in person is called. `personal-garden-auth.js` and `shared-garden-social.js` both call `GardenAccount.client()` and fall back to making their own only if this file is not there.

It owns four things: the client and session, the profile row, the username, and friends. It deliberately does NOT own the personal garden's sign in gate or its `GardenStore`, nor the shared garden's comment panel.

- **A username is claimed on a screen of its own after the first sign in**, not as a third field on the sign up form. The reason is the failure case: a collision on a combined form comes back as an error after the account may already have been created, and the person is left looking at a form that half worked. The claim screen carries the same garden scene backdrop and the same `.gg-card` treatment as the sign in gate.
- **No profile row exists until a username is claimed.** An earlier version auto generated one from the email, which meant a garden full of names like `gardener_4f2a`, and nobody ever changes those. `openClaim` is what creates the row.
- **The uniqueness that matters is on `lower(username)`.** Keni and keni are the same person as far as finding somebody goes, and allowing both is how people get impersonated. The in page check is a courtesy that answers before the button is pressed; the unique index is what enforces it, and the claim button handles losing that race.
- **The username SEEDS the personal garden's name and then they are separate.** `seedNameFromUsername` fills the garden title only when it is empty, so somebody who has already named their garden does not have it renamed under them. If the username is still being claimed when the garden loads, it is taken through `onChange` when it arrives rather than given up on.
- **In the shared garden, a signed in person plants under their username and cannot edit it**, so a flower in the meadow is traceable to a real account. Signed out, the free text box works exactly as it always has, which is what keeps the page something anyone can try without an account. `window.applyAccountUsername` does it, driven by `GardenAccount.onChange`.
- **`friendships` rows are readable only by the two people in them.** The select in `loadFriends` carries no filter of its own on purpose: row level security already restricts it, and writing the rule twice invites the two copies to disagree when only the database's copy is enforced.
- **Only the person who was ASKED can accept**, which is the whole difference between a request and an announcement. That is an RLS policy on update, not a check in the page.
- **A unique index on the PAIR**, `least(requester_id, addressee_id), greatest(...)`, stops two people who request each other at the same moment becoming friends twice and appearing in every list double.
- **Declining DELETES the row rather than marking it**, so the pair are free to ask again another day. A kept row would be blocked by that pair index for good.
- **A friend's row shows the username under the name ONLY when it is a different string.** The test used to be that both fields exist, which is true the moment somebody renames themselves: the rename copies the new name into `display_name` as well whenever that was never set to anything of its own, so the two matched and the row printed the same word twice.
- **The claim screen has a SECOND way in, and its flag cannot get stuck.** It is meant to appear by itself the moment a new account first has a session, from either branch of `boot`, and that is still the only place a profile row is ever created. But an account with no username can do nothing: it cannot be searched for, and a comment it leaves has no name under it. So `openPanel` opens the claim instead of an empty friends panel when there is no profile, and `openClaim` clears `claimOpen` whenever the element is not actually in the page, since a flag cleared only on SUCCESS would otherwise lock the screen out for the rest of the visit.
- **A username can be changed from the friends panel**, through the same uniqueness check as claiming it. The display name follows it ONLY when it was never set to anything of its own, so somebody who has deliberately called themselves something else keeps it.
- **Nobody can rename anybody else, including from a tool.** The update policy on `profiles` is `auth.uid() = id`, so a rename can only be done by that person signed in, or by an owner in the Supabase dashboard's table editor.
- **Every panel closes on a tap anywhere outside it.** `pointerdown` rather than `click`, so it closes as the finger lands rather than when it lifts, and the toggle button is excluded or opening would immediately close again. The shared garden's comment panel makes ONE exception, the garden canvas: that is its own toggle and the sketch already decides there, so closing here too would shut the panel a fraction before the sketch opened it for the bloom just tapped.
- **The button has TWO states and that is the point.** Signed out it says Sign in and opens the sign in card; signed in it shows the username and opens the friends panel. A button that appeared only once you were signed in gave the landing page no way of GETTING signed in, which was exactly the gap there.
- **`data-chip` on the script tag names the corner**, the way `garden-music.js` names its mood. The gardens keep their bottom right; the landing page passes `top`, which puts the chip 8px to the left of the music button, since everything else that page carries is in the top corners.
- **There is ONE sign in form, `mountSignIn`, mounted wherever it is needed**: inside the shared garden's comment panel, and inside an overlay for the chip. The personal garden's gate is deliberately NOT this. It is a full page flow with password recovery and a carry-over offer, and folding it in would make one form answer to two very different situations.
- **Signing in from the standalone overlay RELOADS the page.** A page that signed in halfway through is worse than one that reloads: the personal garden in particular has already decided what to show long before that button is pressed.
- **SENDING IS A DIALOG IN THE MIDDLE OF THE SCREEN, not a panel at the foot.** It sat under the row of share buttons, which on a phone put it below the fold: you pressed "Send to a friend", nothing appeared to happen, and the thing that had happened was off the bottom of the screen. Choosing who a bouquet goes to is the most consequential press on the page and it was the easiest one to miss. It is `position: fixed` and centred, with its own veil as a `::before` so nothing separate has to be built or taken away again, and it closes on Escape.
- **THE CONFIRMATION REPLACES THE FORM.** A sent bouquet is finished, and a small line under a still filled in form invites sending the same thing again. The panel shows who it went to and offers one button, which is out; reopening it brings the form back, so a second bouquet never opens on the receipt.
- **ANY COLUMN THIS PROJECT DOES NOT WRITE MUST NOT BE REQUIRED.** A `bouquets` table left over from an earlier shape can carry one, and a `not null` on it refuses every send with a message naming a column that appears nowhere in the code: `null value in column "share_code" of relation "bouquets"`. Step 7 now CREATES the table rather than only altering it, which it never did, and clears that constraint by name if it is there. **A send that fails on a column you cannot find in the source is this, not the code.**
- **A sent bouquet carries `encodeState(state)`**, the exact string that already travels in a share link, so a sent bouquet and a linked one are the same object and open through the same code. Nothing new renders a bouquet. The send panel stays hidden unless there is an account AND it has at least one friend, since a picker with nothing in it is a dead end rather than an invitation.
- **The pip counts friend requests AND unopened bouquets**, because both are somebody waiting on you.
- **`onChange` fires immediately with whatever is known**, so a caller never has to handle "before the first event" as a separate case.
- **The friends button sits bottom right, and moves up to 60px when `#gg-account` exists.** That chip is built by another module whose session check may still be in flight, so the position is checked again a moment after load.

## The ambient life

**`garden-life.js` at the repo root is loaded by the HERO and both gardens, and there is deliberately only one copy.** Same reason as `garden-music.js`: this project already pays for the same flower maths living in seven places, and a second population of butterflies would drift within a session. The bouquet page does not load it, because a cut bouquet is not a meadow.

**It is written against a raw `CanvasRenderingContext2D` and nothing else**, no p5 and no DOM, which is what lets one file serve two kinds of page. `index.html` passes its own `getContext('2d')`; both gardens pass **`drawingContext`**, which is p5's own 2D context and is already scaled by the pixel density, so drawing on it in p5 units lands exactly where an `ellipse()` would. It does NOT carry p5's `colorMode` or `angleMode`, so everything in the file is CSS colour strings and radians, and every entry point brackets itself in `save`/`restore` so a sketch cannot inherit a stray transform or alpha.

Two entry points, because the life belongs at two different depths:

| call | what | where it goes |
|---|---|---|
| `GardenLife.sky(ctx, w, h, opts)` | the birds | straight after the clouds, so the hills cut them off at the horizon |
| `GardenLife.meadow(ctx, w, h, opts)` | butterflies and motes | last, over the flowers and the labels |
| `GardenLife.drift(ctx, w, h, opts)` | motes alone, across a whole PAGE | one fixed canvas over everything |

In both gardens `meadow` is called **before `drawNewestSparkles()`**, so the burst that fires when a flower is planted is still the brightest thing on screen.

- **The brief was "more lively, not overly crowded", and that is a POPULATION decision.** Two or three butterflies by width, one loose skein of three birds, and about a dozen motes. Everything is slow. A garden with twenty butterflies in it is an aquarium.
- **Everything is placed in BANDS, `[top, bottom]` in the caller's own units.** The defaults come off `opts.horizon`, which is all a garden has to pass, but a page may name any band outright and **the hero does**: its flowers grow UPWARD out of a ground line at the bottom of the picture, where a garden's sit around and below its horizon, so a band derived from one lands in the wrong place on the other.
- **Every vertical figure is a fraction of its band, never a pixel count.** The birds' spread across the skein and the arc of their crossing were both fixed pixel amounts at first, and the hero, which has a short sky, flew its lead bird out through the top of the canvas.
- **A butterfly cannot leave its band, and it is the ARITHMETIC that stops it rather than a clamp.** Home sits at 0.35 to 0.65 of the band and the two sines together can move it at most 0.312 of the band, so the deepest it reaches is 0.962. A clamp was the alternative and it reads as a ceiling the butterfly is sliding along. Sideways it may leave the scene entirely, which is different and wanted: one that never goes anywhere is on a leash.
- **Two sines of unrelated periods on each axis, never one.** One sine is an oval track and reads as a machine. Two that do not divide into each other never quite repeat.
- **The heading comes from where the butterfly is ABOUT to be**, sampled 0.18s ahead, not from a stored angle, so a turn reads as a turn rather than as a slide.
- **The wings never shut completely.** `open` bottoms out at 0.26, because a butterfly edge on for a whole frame simply disappears.
- **The sky is EMPTY most of the time and that is the design.** One skein crosses for 30 seconds and then the sky is clear for 22, with the direction flipping each pass and a new lane inside the band. A sky with birds permanently in it stops being a sky with birds in it.
- **A BUTTERFLY STARTLES WHEN IT IS TOUCHED, and this module has never had a hit test.** It draws on a raw context and knows nothing about the DOM, so the only honest way to find one is the answer the hero's own flowers already use: **the DRAW records where it painted each butterfly**, rather than anything trying to re-derive a position from two sines afterwards.
  - **The position is stored ON the butterfly, not pushed into a list cleared each pass**, because the landing page calls `drift` once PER SECTION with `opts.only`, six times a frame, and a list cleared at the top of a pass would hold only the last section's. Each one carries when it was last drawn and a stale one is skipped.
  - **The list is PRUNED, or it grows for ever.** The population is rebuilt whenever the page's shape changes, which on a page still loading its fonts is most frames for the first second, and every rebuild makes NEW objects: measured at **86 entries for six butterflies**. Anything not drawn for a second is dropped.
  - **Positions are recorded in PAGE space**, which is why `drift` takes `originX` as well as `scrollY`. Those canvases are sticky and inset, so a point drawn at canvas x 40 is not at page x 40, and a startle tested in one space against the other never matches. `meadow` passes neither, so there the three are the same number and a garden hands `startle` a plain canvas coordinate.
  - **It is an OFFSET on the flight, not a replacement for it**, so the butterfly settles back into its own two sines rather than restarting somewhere else. Out fast and back slowly: the lift is over in an eighth of the 1.5s and the settle takes the rest. **The amplitude is 0 at the instant of the startle**, which is correct and is worth knowing before testing it: reading the position back in the same frame shows no movement at all. Measured over 250ms: 37px away and 42px up, against a 4px drift with no startle.
  - **It goes AWAY from the finger**, never in a fixed direction. Startled toward the thumb that startled it reads as a moth at a lamp.
  - **The wings beat faster while it is startled.** The phase jumps when the rate changes, and a butterfly bolting is the one moment that is invisible.
  - **THE GARDENS ASK THE BUTTERFLIES LAST, on empty ground only**, and that is a choice rather than an oversight. They are drawn OVER everything, so by paint order they should win; but they move and a flower does not, and the flower is the point of the garden.
  - **The landing page listens on the DOCUMENT and prevents nothing.** Those canvases are `pointer-events: none` over the whole page and must stay so, since a full page sheet that took events would swallow every link and card under it. Whatever was under the finger still gets its click; a butterfly that happened to be there also bolts.
  - **A trap when testing this in the browser pane:** the hero ALSO calls `meadow`, at its own canvas size, so driving `meadow` by hand at a different size makes `ensure` rebuild the population between calls and the startle lands on an object that is then discarded. Drive it from a page with one caller, and force frames with `redraw()`.
- **The population is deterministic**, seeded through one `rnd(seed)` rather than `Math.random`, or the meadow would differ on every reload and, worse, on every rebuild after a resize.
- **It is rebuilt only on a real size change**, more than 40px either way. Rebuilding on every pixel of a window drag would restart every flight path in mid air.
- **Reduced motion gets the scene POPULATED but FROZEN**, at a fixed `t` of 8.4 seconds, rather than emptied. The butterflies are part of the picture; it is only their movement that was opted out of, and the hero's sway makes the same choice by keeping its flowers and setting its amplitude to zero. That moment was checked rather than picked: all three butterflies come out between 0.78 and 1.00 open, and the birds are a quarter of the way across.
- **Sizes come off a 1440 wide logical scene**, which is the gardens' `BASE_W` and the hero's logical width, so both land on the same figure with no page specific tuning. Clamped to 0.62 and 1.25, or a phone draws butterflies too small to read as butterflies.
- **`drift` is the landing page's, and it runs on its own fixed canvas**, `#page-dust` at `z-index: 6`. Six is measured, not guessed: every section's own content tops out at 5, and the flower modal is 300, the music button 260 and the side nav 9000, so the motes sit over the whole page and under all three.
- **The motes belong to the SECTIONS, not to the window.** They are held in page coordinates and drawn at `pageY - scrollY`, so scrolling carries them past exactly like the copy does. The first version held them in viewport coordinates, and the same dozen motes then hung in the same places however far the page was scrolled, which reads as dirt on the screen rather than as air in a room. Each band gets its own count from its own height, and only what is on screen is drawn, so a long page costs no more per frame than a short one.
- **`drift` carries BUTTERFLIES too, about one per section**, held in page coordinates like the sparkles and kept inside their own band by the same headroom rule the gardens use. They are drawn after the sparkles, so the one solid object on the canvas is never behind the specks of light. Measured across the landing page: 9 of 15 viewport positions down a 7511px page have one in view, which is present without being crowded.
- **The population is rebuilt only when the page's shape changes**, keyed on a signature of the width and every band's top, bottom and tone. Rebuilding on scroll would re-seed every mote thirty times a second.
- **A mote is a SPARKLE, the four pointed star the gardens throw around a newly planted flower, not a soft dot.** Two stacked circles was the first version and it read as jitter rather than as light: a dot two pixels across, moving a third of a pixel a frame and pulsing its radius, is just antialiasing changing its mind. A star has a shape to recognise, so the eye reads it as one thing turning. The geometry is `drawNewestSparkles` exactly, four outer points with the inner corners at 0.35 of the radius, over a soft halo. What differs is the SPEED: the garden's sparkle runs off `frameCount` at a rate that suits a burst lasting a few seconds, and these hang around as long as the page is open, so they are slowed right down and driven by the clock, which also makes them frame rate independent.
- **The brightness twinkles and the size barely moves.** A radius that swings hard is the other half of what read as jitter, along with sub pixel drift, which is why the drift and rise speeds went up rather than down.
- **A mote has TWO palettes and it is not decoration.** On a dark ground it is white and reads as light. On CREAM, which is most of the landing page, white is invisible and it has to go the other way, sitting DARKER than the ground: the pale tones become a warm gold and a soft teal, at 1.35 times the alpha to make up for the smaller contrast. `opts.toneAt(y)` answers the only question the module cannot answer for itself, is the ground behind this point dark, and the landing page answers it by measuring `#wisdom` and the footer once in PAGE space and adding `scrollY` per frame. Reading pixels back off the page every frame was the alternative.
- **The hero's birds are on their OWN canvas, `#hero-sky`, and not on the meadow canvas.** The meadow canvas begins where the meadow does, well below the copy, so a bird drawn in it could only ever fly just above the flowers, which is not where a bird is. `#hero-sky` covers the whole hero section at `z-index: 3`, over the clouds and the sun at 2 and under the copy at 5, and its band is 8 to 30 percent of the hero's height. Measured after: birds at y 105 to 140 with the clouds at 92 to 146, so they fly among them.
- **The hero sets its own bird rhythm**, `cross: 26, gap: 8` against the gardens' 30 and 22, plus a heavier ink and a slightly larger scale. A visitor reads the top of a page for a few seconds and then scrolls, so a flock that is away for twenty two of every fifty two seconds is one most people never see at all.
- **Painted only while the hero is on screen**, since there is nothing to look at once it has scrolled away.
- **The dust canvas re-sizes itself from `paint()` rather than trusting `measure()`.** A canvas sized while the window reports zero, which happens in a hidden tab and in some embedded views, stays zero for good otherwise: no resize event ever fires to correct it, and the page then carries an empty canvas with nothing on it and no error anywhere.
- **Verifying any of this needs `redraw()` first.** p5's `draw()` is rAF driven and the browser pane here is often hidden, so a garden sits at `frameCount` 0 with an empty canvas and a pixel sample reports nothing. This cost a full round of chasing a bug that did not exist, twice over: the second time the page was simply running a CACHED copy of the sketch, which `draw.toString().indexOf("GardenLife")` settles in one line.

## FOUR BUGS IN A ROW WHOSE CAUSE WAS `!important`, or the lack of it

The gardens build their interface with p5.dom and inline `.style()` calls, so a plain stylesheet rule cannot reach any of it. Every one of these looked like a different bug and was the same one:

- **The Garden Tips would not open.** The sketch sets `pointer-events: none` on `#tips-card` inline, and the phone block's `pointer-events: auto` lost to it, so the heading never received the tap. Nothing about the fold was wrong; the card was not listening. **Verified with `document.elementFromPoint` at the heading's centre**, which is the only test that answers "what would a finger land on here"; a dispatched click bypasses hit testing and passes over a card nobody can press.
- **The camera sat out of the row.** `#save-btn` has its `top` and `right` set inline by the sketch, so it kept its desktop 20 and 154 while the other three moved to the phone's 16 and their own slots. Four pixels low and sixteen to the left of a row it belongs to. The slots are 12, 54, 96, 138.
- **The garden's name came out in two sizes.** `#gg-name` is an input, so the phone block's blanket 16px floor on text fields raised it and left the "'s Gratitude Garden" beside it alone. **It cannot be corrected with another `!important` either**, because any `!important` beats the inline size `fitTitle` computes; it has to be LEFT OUT of the floor, which is what the id is for. `NAME_PX_MIN` is 16 on a phone instead, so `fitTitle` is the one thing that sizes the title and iOS still never zooms on it.
- **The friends panel peeked up from the foot of the landing page.** `translateY(102%)` clears a closed panel by two percent of its own height, which on a phone is about twelve pixels, and an address bar sliding in and out moves the sums by far more. It carries `visibility: hidden` when shut now, which no arithmetic can get wrong, and the phone rule uses `calc(100% + 40px)` so the clearance does not shrink with the panel.

**The rule this leaves behind: before changing a garden's layout in CSS, check whether the sketch sets that property inline.** If it does, the rule needs `!important` or it does nothing. And if the value is COMPUTED inline, as the title's is, `!important` is the wrong tool and the rule has to exclude it instead.

**Home is a HOUSE, not a back chevron.** A chevron pointing left means "the previous page", which is what the browser's own button underneath already says. This link always goes to one particular place, and the glyph everybody reads as that place is a house. On a phone it is the glyph alone, with the word in `aria-label`.

## Stems, halos, taps and the corner icons (a round of phone fixes)

- **A FLOWER PLANTED ON A PHONE WAS SAVED SHORT FOR GOOD.** `addFlower` in the personal garden multiplied the stem by 0.7 under 720px and then stored `stemLen / BASE_H`, while the layout reads it back as `stemNorm * height`. So a phone-planted flower carried about two thirds of its stem into storage and the phone layout shrank it again. The stem is now stored as `stemLen / height` with no narrow-screen shrink, and the narrow cap in `updateResponsiveFlowerLayout` is the one place a phone shortens stems. **`STEM_FLOOR` lifts flowers already saved short** to their layer's lowest planting range on every layout; nothing in a saved flower says where it was planted, so the floor is the only honest repair. The shared garden never had this: it recomputes stems from `baseBands` on every layout.
- **`BLOOM_BOX` WAS WRONG AND IS RE-MEASURED.** Painted through `drawBloom` at R 60 and read back, identically in both gardens, the old table ran about 8 percent large and 0.05 R low, the lotus sat 0.08 R low of its petals, and the lavender was recorded at 0.48 R wide for a spike that paints 0.26, which is why it wore a wide fog.
- **`bloomShadow` is a RADIAL GRADIENT in both gardens, not the canvas shadow API.** The old version drew an ellipse 6000 units away and dragged it back as a shadow, which is correct by the spec and came out wrong on an iPhone, where WebKit treats shadow offset and blur differently under a scaled context. A gradient is drawn in the current transform like any shape, so it needs no pixel density arithmetic. The soft edge is tied to `R` alone with no 6px floor, since the floor made the edge nearly as wide as a small phone bloom. Its darkness and fit are in the next block, which moved both.

**THE HALO WAS TOO HARSH, AND IT TOOK THREE PASSES.** It is 0.15 alpha on an ellipse from `HALO_BOX` at a fit of 0.82, with NO FLAT CORE, a soft edge of `rx * 0.43`, and it FADES OUT WHERE THERE IS NO GROUND BEHIND THE BLOOM. Every figure here was measured by painting a bloom on the garden's own mid ground band and reading pixels back, in both gardens.

**Pass one, the reach.** The old halo darkened the ground by 15 out of 255 and was STILL doing it 24px out from the petals of a 46px bloom, which is a disc drawn around the flower rather than something the flower stands on.

- **Removing the FLAT CORE is most of it.** A constant alpha out to `(rx - blur)` ended on a visible rim, and that rim is the edge that read as hard. It falls off from the centre the whole way now.
- **CENTRING WAS NEVER THE FAULT**, though it was half the complaint. Checked rather than assumed: every species' box matches its painted box, and the rendered halo's midpoint sits within half a pixel of that box's centre on all twelve.
- **DO NOT TIGHTEN THE GLOBAL FIT. 0.70 SWITCHES THE FEATURE OFF**, the pixel just outside the petals measuring identical with it on and off. Per species tightening is what `HALO_BOX` is for.

**Pass two, A BLOOM CASTS NO SHADOW ON THE SKY.** This is what a tall flower against the pale sky looked like, and the reason is measurable. Swept over every species at every hue a planter can pick, the worst contrast against the GRASS is **1.00**, which is invisible, and 57 percent of all pairs fall under 1.25, so down there the halo genuinely earns its place. Against the SKY the same sweep never falls below **1.26**, because the sky runs `#cfeef0` to `#f9ffff` and every bloom is darker than that. Up there it buys nothing and costs plenty, since dark teal fog reads far louder on near white than on mid teal grass.

- **`groundK` is how much of the bloom overlaps the ground**, ramped rather than switched or a bloom drifting across the skyline would pop. Measured at three heights: in the sky all eight species read 0 at 2, 12 and 20px out; straddling the line they read 4 to 5.7; on the ground 5.8 to 9.5.
- **The line is the BACK hill's own edge at that bloom's x**, the same expression `drawHillsBack` draws, since that is the highest ground edge on the page and everything above it is sky whatever layer the flower is in.
- **It reads the LIVE TRANSFORM**, like `bloomShadow`, because the opening scales the bloom and its extent on the canvas is not R alone.

**Pass three, `HALO_BOX`, the ellipse that FITS each silhouette rather than the box that bounds it.** Fitted by least squares over 720 directions, so it sits between the notches and the tips. A solid bloom barely moves (rose 0.99 of its box, tulip 1.00, daisy 0.96); a notched or thin one tightens.

- **THE SOFT EDGE IS A FRACTION OF THE HALO, NOT OF R, and the lavender proved it.** The gradient is drawn inside a `scale(1, ry / rx)`, so a blur given in x is multiplied by the aspect ratio in y. The lavender's halo is 6px wide and 36 tall, so a 15.6px blur became 88px vertically: a **124px tall fog around a 44px spike**. At `rx * 0.43` the ellipse simply grows 43 percent in both axes. A round bloom is untouched, the daisy's blur measuring 15.57 against the old 15.64, and it fixed the tulip (14.5 rim with 10.5 still showing at 12px, now 6.7 and 0) and the lily at the same time.
- **THE PEONY IS SIZED TO ITS NOTCH, NOT ITS TIPS, so it carries almost no halo and that is the trade.** Its ruffled outline reaches 0.96 R at its longest petals and stops at 0.61 R between them, and no ellipse follows that. Sized to the tips it put a dark wedge in every gap, which is what the screenshot showed. Sized to the notch it reads 0 everywhere, so the peony is the one species the halo does not lift. **A clean flower beat a lifted one**, since the fog was noticed and a missing 7 out of 255 will not be.
- **A TRUE SILHOUETTE IS STILL NOT AVAILABLE**, and it is the only real fix for the peony. It would mean drawing the bloom off canvas and dragging it back as its own shadow, which is exactly the implementation that was removed for being wrong on iPhone. Do not reach for it again without solving that.
- **Re-measure `HALO_BOX` with the silhouette fit if any species' drawing changes**, the same as `BLOOM_BOX` and `BLOOM_METRICS`.
- **THERE IS NO HOVER BOX IN EITHER GARDEN, AND HOVERING NOW OPENS THE CARD.** There is still only one thing a flower can say, but it arrives on a hover as well as on a press, so a laptop is no longer given nothing until it clicks. The card is the same card.
  - **THE CLOSING RULE IS SET BY THE BUTTON INSIDE IT.** Both cards carry one (Read this day; the heart and the comment count), and a card that shuts the moment the pointer leaves the bloom vanishes while you are moving towards it, so the button can never be reached. It stays while the pointer is over the bloom OR over the card, and closes 250ms after leaving both. The delay is what lets you cross the gap.
  - **WHETHER THE POINTER IS ON THE CARD IS ASKED OF ITS RECTANGLE, never of `pointerenter`.** The card is hidden and shown again under a pointer that has not moved, and no browser fires an enter event for an element that appears beneath a stationary cursor, so the flag alone went stale and the card shut while the pointer was resting on it. A document level `pointermove` keeps the last position and the test is arithmetic against `getBoundingClientRect`. The flag is kept as well, but only as a second opinion.
  - **A SECOND PRESS ON THE SAME FLOWER PUTS THE CARD AWAY**, in both gardens. Before it, the only way to dismiss one was to find bare ground, which on a full garden is a hunt. `hoverSuppress` is load bearing on a mouse: the pointer is still over that bloom when the press lands, so the hover tick would re-open the card on the very next frame and the press would appear to do nothing. It is released as soon as the pointer moves off.
  - **Verified with `document.elementFromPoint`**, which is the only test that answers what the cursor would actually land on: with the card open and the pointer resting on Read this day, the button is genuinely the element under it and the card is still up a second later.
- **It still sets `data-gg-hot` on the canvas**, which `garden-cursor.js` lists as clickable, so the cursor says a flower can be pressed. `drawHoverTooltip` still exists in both sketches and is no longer called.
- **The two cards are the SAME card**: 224px, the same ground, corner and shadow, the species as a small serif heading with a dot of the flower's own colour, and full width dark actions. Only what it says differs.
- **`keepFlowersOnScreen()` holds each flower's drawn x in far enough for its whole date or name label and bloom**, in both gardens, at the end of the layout. Stored `xNorm` is untouched, so a wide layout does not move; a flower planted at a wide window's edge no longer hangs off a phone.
- **A TAP ON A FLOWER SHOWS A SMALL CARD in both gardens, never the whole thing.** Personal: `showFlowerCard` in the sketch, species, meaning, the date written out and a Read this day button that opens the book. Shared: `GardenSocial.peek` in `shared-garden-social.js`, the sentence, who planted it, a heart that likes in place (sign in if signed out) and a comment count whose button opens the full panel. The shared card reads counts only; the post row is still created lazily on the first like or comment. Both hover tooltips return early while their card is open, or the same words show twice.
- **The shared garden has no name step as a screen.** `goToFlowers()` skips it. Signed in, the account's username is used; signed out, the same field is moved to the top of the flower screen (`#select-name`). The old step is still built because its note and planted-today check are reused.
- **The shared flower picker is two columns of wide 68px tiles**, all eight on one phone screen, overridden at the END of `shared-garden-style.css` with `!important` and scoped to `#select-wrap`. Its previews are a 76 square buffer at density 2 shown at 56.
- **Home matches the icon row, from `garden-cursor.js`.** Its house is redrawn on the 24 unit grid at stroke 2 by `swapHomeIcon()`; on a phone it is a 34px circle at 16 and 12, on a laptop the pill stands 38 tall with an 18px icon, which is the other icons' 1.5px line. The selector is `html body a#back-to-home` so it outranks each page's own `!important` phone rules and the inline style.
- **GARDEN TIPS ON AN IPHONE.** It worked in every emulation and not on the phone. The heading sat about 20px above Safari's floating toolbar, which takes taps that close for itself, and it was a plain heading. It is lifted to `bottom: calc(64px + safe area)` and given `role="button"`, `tabindex`, and a `touchend` toggle that ignores the click the phone fires after it. **Anything tappable near the bottom of a phone screen needs the same clearance.**
- **The bouquet reveal reads: bouquet, an "Edit bouquet" link, then Share and Send to a friend at their own width, then Start over as a text link.** Nothing stretches across the screen. Edit returns to the last studio tab.
- **Garden Tips OPENS AS A CARD on a phone**, a cream panel with a shadow, since opened on the grass its list ran across the flowers unreadably.
- **Titles no longer disappear under the corner icons on a phone.** Once a page has scrolled, `garden-cursor.js` sets `data-gg-scrolled` and a frosted strip sits behind the icons, so copy passes under a band. The gardens' step screens scroll inside fixed `.gg-wrap`s, which now start at 58px, below the icon row. **Home's colour is pinned** to the icons' dark teal, because the personal garden's phone stylesheet sets every link to `color: inherit !important`.
- **Bouquet tile pictures are fitted, not drawn to a box.** `fitThumb` paints with the real renderer into a spare canvas, measures the painted pixels and draws exactly that box at 78 percent of a 44px circle, so all eight flowers and all foliage read at one size. Tiles, chosen stems and the colour panel all use it.
- **Dragging blooms works with a finger.** `bloomAt` takes a slack (16px for touch), and the drag canvas cancels `touchstart` on a bloom and `touchmove` during a drag, since Safari scrolls from a touch that begins on a sticky element despite `touch-action: none`. On a drag canvas the tooltip is hover only.

## Three phone faults with one shape: something invisible eating the tap

**A BUTTON THAT NEEDS PRESSING TWICE IS ALMOST ALWAYS `:hover`.** Safari on iOS has no pointer to hover with, so it fakes one: the first tap on anything carrying a `:hover` rule APPLIES that rule instead of activating the thing, and the tap that does the work is the second. Every lift and colour change in this project was a bare `:hover`, so every one of them could eat a tap. All four stylesheets now turn those effects off under `@media (hover: none)`, which costs nothing, since a lift means nothing on a screen with no cursor to lift away from.

**The other half is the ZOOM DELAY.** A browser waits about 300ms after a tap on anything it might have to double tap to zoom, and a press that does nothing for a third of a second reads as a press that did not register. `touch-action: manipulation` on `button, a, [role=button], summary, input[type=range], label[for]` in all four stylesheets says these are never zoom targets and removes the wait.

**`hidden` LOSES TO ANY AUTHOR RULE, and that is what made the bouquet's foot bar unhideable.** `[hidden]` works through the browser's own stylesheet, which every author rule outranks, so `.bq-sticky-bar { display: flex }` in the phone block kept the bar on screen however many times the code set `bar.hidden = true`. Reading `bar.hidden` back said `true` while the thing was plainly visible, which is the worst kind of disagreement to debug: the JS and the screen each looked right on their own. It needs `.bq-sticky-bar[hidden] { display: none !important }`, in the same block, because that is the rule it is fighting. **Anything in this project that toggles `hidden` on an element whose display is set by a rule needs the same line.**

**THE SCROLL JITTER WAS THE PAGE DUST.** Six sticky canvases re-rasterising thirty times a second on top of a scroll asks the phone to repaint the layer underneath while it is already compositing the scroll. They now skip painting entirely while `html[data-gg-scrolling="1"]`, which is the flag `garden-cursor.js` already sets, so there is one answer to "is the page moving" rather than two. The motes drift a few pixels a second, so half a second of stillness under a thumb is invisible.

**A CARD THAT SEEMS TO OPEN UPWARD is the column moving, not the card.** Opening one closes the others, and if a card higher up was the open one, several hundred pixels vanish ABOVE your thumb and the whole page slides. Nothing animates upward. Scrolling the opened card's own top back to the top of the screen is what makes it read as opening downward from where you pressed.

## Known breakage, do not "fix" by accident, and don't be surprised by it

- (Resolved) `updateResponsiveFlowerLayout()` ended with an `if (width < 720)` block referencing `f` outside the `for...of` that declared it, so it threw a `ReferenceError` on every resize under 720px **and took the rest of `windowResized()` with it**. That stayed harmless only while nothing ran after it; `fitTitle()` does. The cap now runs over `flowers`, which is what the loops above it do, and it was never applied to anything before.
- (Resolved) **The SHARED sketch carried the identical bug and kept it for longer.** Same block, same stray `f`, and there the two calls immediately after it, `rebalanceRowsForNarrowScreens()` and `spreadFlowersHorizontallyForNarrowScreens()`, are exactly the narrow screen layout, so on a phone neither ever ran. It hid for as long as it did because that page had no viewport meta, so a phone reported 980 and the branch was never entered at all; adding the meta made it throw on the first load. **Fixing one sketch is not fixing the other. The two carry hand-ported copies of the same functions, so a bug found in one is a thing to go and look for in the other.**
- `drawFlowersStemsOnly`, `drawFlowersGrowingOnly`, `drawFlowersBloomsOnly` are each **defined twice** in the personal sketch (~lines 1238 and 1284); only the second definition is live. Edit the later one.
- (Resolved) Both garden `index.html` files ran `document.querySelector("[name=viewport]").setAttribute(...)` on iOS against a `<meta>` that was not on the page, so it threw on iPhone and iPad. Both pages now carry a real viewport meta and the script is gone. See **The viewport meta** below, which is the far larger half of this.
- Both garden sketches `loadImage("LOGO-01.png")` relative to their own directory; the file only exists at the repo root, so the in-garden logo 404s.
- `styles.css` `@font-face`s `Mauritius W01 Condensed.ttf` / `Mauritius W01 Italic.ttf`, neither of which is in the repo, so the landing page falls back to Georgia.
- (Resolved) **The daily prompts never came back the next day, and the cause was not the gate.** `setup()` ended with `if (flowers.length === 0) showStep("prompt1"); else showStep("garden")`. That runs after `buildUI()`, so it overrode the gate `buildUI` had just applied: anyone who had ever planted a flower was sent straight to the garden, for good, whatever the date. Both now ask the same question, `showStep(hasPlantedToday() ? "garden" : "prompt1")`.
- (Resolved) **`buildUI()` used to set `step` and toggle the wraps by hand instead of calling `showStep`**, so the daily note was never rendered on load: a returning visitor landed in the garden with no prompts and nothing on screen saying why. It goes through `showStep` now, which also gets the Save button, the tips card and the name field right.
- **`updateScreen()` (`:1594`) is dead. Nothing calls it.** It is `showStep`'s logic again with different reset behaviour, and it never rendered the daily note, which is the bug `buildUI` used to carry. Route through `showStep` rather than reviving it.
- **The marker is a cache; the garden is the truth.** Every flower carries the date it was planted, so `hasPlantedToday()` reads `lastPlanted` first, then requires a flower dated today to corroborate it, and clears the marker when the two disagree. This only ever unblocks. Before it, a marker that said today with no flower behind it shut the prompts off with no way back except clearing storage by hand. `loadGarden()` runs in `preload()`, which p5 finishes before `setup()`, so `flowers` is populated by the time anything asks. To get the prompt flow back for testing, delete today's flower or clear `gratitude_last_planted` (or the account's `last_planted`).
- `*-p5.dom.min.js` is a 0-byte file in both garden folders, still `<script src>`-ed. p5 v1 bundles DOM, so it is harmless.

## Type

**The font is Fraunces, and it is IN the repo.** `Fraunces.ttf` and `Fraunces-Italic.ttf` sit at the root with `Fraunces-OFL.txt` beside them. It replaced Mauritius, whose two files were named by `@font-face` for the project's whole life and never actually existed, so every page had always been rendering Georgia. **If a heading ever looks wrong, check the font is loading before changing a number.**

It is **one variable family** with a weight axis of 100 to 900. The italic is a second face on the same family, so `font-style: italic` picks it up on its own and the bouquet's letter needs nothing else.

**All four pages share it. What differs is the WEIGHT.** The landing page's headings are 700; the two gardens and the bouquet are **600, a real semibold**. That weight was wanted from the start and was impossible under Georgia, which renders 600 identically to 700; measured on Fraunces the same string runs 472.49, 489.11 and 505.73px at 400, 600 and 700, so 600 genuinely sits between. **Buttons are 700 everywhere and are a separate rule.**

**`font-variation-settings: 'SOFT' 50, 'WONK' 0` is on the heading rules, not globally.** SOFT rounds the terminals, which is the friendliness the font was picked for. WONK stays 0 because its slanted alternates are charming in a wordmark and distracting in a paragraph. Body text is Arial and is untouched. The personal sketch sets the same axes inline on its name field and suffix, since inline wins there.

Inline wins over the stylesheet, so the personal sketch's four card headings, its name field and its suffix all set `font-weight: normal` in the JS, and `fitTitle`'s measuring span has to carry the same weight or the width it computes is wrong.

**Georgia has exactly TWO weights, which is why the ratios below exist.** While Georgia was the fallback, 300/400/500 all rendered at 602.72px and 600/700/800 all at 701.91px, so a semibold was impossible and the titles had to earn presence from their RATIO to the line under them. Fraunces fixed the weight problem, but the ratios were right on their own merits and stayed.

| | title | sub | ratio |
|---|---|---|---|
| landing hero | up to 68 | 17.85 | about 3.4 |
| gardens `.gg-title` / `.gg-sub` | 42 | 16 | 2.63 |
| bouquet `.bq-title` / `.bq-sub` | 28 | 13 | 2.15 |
| the garden's own name and its note | 28 | 13 | 2.15 |

They were 1.73 and 2.22 and read flat next to a 3.4 hero. `fitTitle` derives the note from the title at 0.46, so that ratio holds at every shrunk size. **Check for an inline size before changing `.gg-sub`:** the personal garden's prompt cards set theirs in the JS, so the stylesheet value governs the shared garden's landing and little else there. **Primary buttons are weight 700 everywhere.** The gardens' `.gg-btn` was weight 400 and the personal garden's inline buttons were 600, which made a garden's main action the softest button in the project next to the landing page's bold ones. The two garden pages used `"Inter", sans-serif` throughout and the bouquet used plain `Georgia`, so the four pages read as four websites.

**The bouquet page sets `html { font-size: 17px }`,** the same root the landing page sets, because every size on that page is in rem and on the browser default of 16px they all came out about 6 percent smaller than the same text next door.

**A bouquet step heading is 26px and its line under it 15px.** The sub is not `.gg-sub`'s 18px: that size belongs under a 40px title, and under a 26px one it was nearly as large as the title itself. The personal garden runs a 13px line under a 23px heading, a ratio of 0.57, and 15px under 26px is 0.58.

**Why 26 and not 40.** The gardens carry four heading sizes and it matters which one a thing matches. `.gg-title` at 40px is a title standing on its own above everything, used for Daily Reflection and Choose Your Flower. A heading *inside* a garden card is 26px, the personal garden's Your Flower `h2`, or 23px for its prompt `h3`s, and the shared garden's confirm title is 28px. `.bq-title` sits at the top of a card on all seven steps, so it is the 26px one; at 40px it was the gardens' loudest size used in their quietest position. `.bq-sub` is 18px, which is `.gg-sub` exactly. **Do not widen the flower step to give a heading room:** at 900px its `auto-fit` grid holds four columns and the eight species fall 4 and 4, and past about 960px it becomes five and they fall 5 and 3.

The `@font-face` rules are repeated in all four stylesheets, with `../` paths in the three sub-pages, so every page loads the same family from the same two files at the repo root.

**The personal garden's own title is 26px serif, and it has to fit.** It was 15px Arial against a 21px serif "Garden Tips" in the corner, so the loudest heading on the page was a side note. 26px is the size a heading inside a card takes across this project, and the serif every other page puts its headings in; the note under it is 15px, the 0.58 ratio the bouquet's steps use. `#name-wrap` is `nowrap` and centred so it cannot fall back to a second line, and the field takes 30 characters, so **`fitTitle()` measures the rendered width and shrinks the whole title until it fits**, down to a 13px floor, rather than picking a size from a breakpoint. It runs on load, on every keystroke in the name and on resize, and it returns early under a 200px viewport, since a hidden tab reports 0 and would otherwise shrink the title to the floor and leave it there. The name field carries no right padding: with 4px there the box held the name away from the `'s` and the title read as "Keni 's Gratitude Garden".

Headings on the garden pages come from two places. `.gg-title` and `#tips-card h3` are in the stylesheets; the smaller card headings are built by `buildUI()` with p5.dom and carry inline `font-size` and `font-weight`, so those change in the JS. Inline wins over the stylesheet, so setting a heading's font in CSS alone will not take.

## The uncomfyworld pass: a hero of objects, and a gardener to build

**`https://uncomfyworld.com/` is the reference, and what was taken is its MECHANIC rather than its palette.** Its hero is a scatter of illustrated objects on a dark brown wood desk: each one sparkles, each names itself under the cursor, each goes somewhere. Its Build A Friend is a six page book with a numbered strip along the top, pickers on the left leaf and the thing you are making on the right. **The brown desk did NOT come across.** This project opens on a pale teal sky over a meadow, and a wood ground would have made the hero stop being a garden; the two palettes are opposites and the ground is the one part of that reference this page cannot borrow.

**The other binding constraint is that this repo ships THREE images in total**, `LOGO-01.png`, `apple-touch-icon.png` and `favicon.png`, and draws everything else in code. uncomfyworld's charm is hand painted raster illustration, which is exactly the thing that cannot be copied here. Everything below is inline SVG or canvas in the page's own tokens.

### The hero objects, behind `?hero=2`

**THREE DRAFTS ON ONE GATE, `?hero=2`, `?hero=3` and `?hero=4`**, which a small script at the top of `<body>` reads into `data-hero` on `<html>`. Promoting one is deleting that gate; dropping both is deleting the block. The three places become three objects standing in the meadow: a pot with one bloom, a patch with three, and a wrapped bouquet.

- **`?hero=2` keeps the copy in the MIDDLE with the objects AROUND it.** An arc along the bottom was the first layout and it read as a shelf: three things queued up with a screen of empty sky over them. The reference scatters its objects around something in the middle, and here the thing in the middle is the sentence. Two flank it and one stands below, which is a triangle rather than a row.
- **`?hero=3` is the same scene with no headline at all**, the wordmark being the only type on the page, which is the reference exactly.
- **`?hero=4` IS THE SAME LAYOUT WITH NO GARDEN BEHIND IT.** The meadow is eleven flowers, three hills, a ground, butterflies and motes, and every one of them is a detailed thing competing with the three detailed things in front of it. With it gone the hero is the sky gradient alone, which already ends in cream at the foot, so the objects stand on a pale surface with their own soft shadows under them. That is the reference's arrangement exactly: objects lying on an empty ground and nothing else in the picture.
  - **THE COPY NEEDS ITS SECOND AUTO MARGIN BACK when the meadow goes.** `.hero` is a flex column and `.hero-text-block` is centred by having `margin-top: auto` against `.meadow-scene`'s own `margin-top: auto` below it, the two splitting the free space between them. Hide the meadow and that single auto margin pushes the copy to the BOTTOM of the hero instead, which is the same arithmetic that centres it in the first place read backwards.
- **The shared rules key off a bare `[data-hero]`, not a list of values.** The gate only sets the attribute when `?hero=` is present at all, so the bare selector cannot be matched by accident, and it stops the list growing every time a draft is added. Only the differences between variants name a value.
- **A SMALL WORDMARK top left**, `.hero-mark`, which is what uncomfyworld puts in that corner. It is the only words on `?hero=3` and simply names the place on `?hero=2`.
- **TWO CLOUDS, NOT FIVE, on both.** The five were searched so the sky is never empty for more than 8 seconds, which is right for a hero that is mostly sky; with three objects, a sun, birds, motes and a meadow in it the same five are three too many. The two kept are one from each speed group, so they still overtake each other rather than reading as printed on a sheet.
- **A FIXED COPY WIDTH WAS A BUG, AND IT CAUSED BOTH COMPLAINTS AT ONCE.** It was capped at 540 while the headline's size is a `clamp` on `vw`, so the WIDER the window the more lines the title wrapped to: measured, two lines at 1024 and **four** at about 1400, which is what "crowded in the middle" was. The same constant left lanes of about 430px either side holding a 122px object, which is what "looks empty" was. One cause, two symptoms.
- **`--copy-w` AND `--lane` ARE THE ONLY TWO NUMBERS.** The copy is `min(640px, 46vw)`, the lane is what is left beside it, and the objects' size and position are both derived from the lane, so the two can no longer disagree at any width. The title's clamp came down to `clamp(1.95rem, 3.5vw, 3.05rem)` with it, so it sits on TWO lines at every width.
- **Each flanking object is CENTRED IN ITS OWN LANE**, `left: calc(var(--lane) / 2)`, so it can never overlap the copy however the window changes and it moves outward exactly as fast as the copy's edge does.
- **THE RIGHT HAND PAIR ARE ANCHORED BY `right`, not by `left: 100vw - ...`.** `100vw` counts the scrollbar and `innerWidth` does not, so a right edge computed from it lands about 15px past the window. Anchoring each side to its own edge cancels that.
- **FOUR OBJECTS, TWO TO A LANE, and the fourth is a PERSON.** Build your gardener joins the three places: it is what stops the scatter reading as three variations on a flower, it fills the lower half that one-per-lane left empty, and until it existed the avatar page had no front door anywhere on the site. The two gardens read down the left and the two things you make read down the right.
- **THE SUN MOVES TO THE TOP CENTRE, and it has to.** It lives at `right: 10%`, which is the middle of the right hand LANE, so the object standing there had the sun's rays glowing through it: measured, the bouquet spanned 799 to 972 against a sun at 812 to 944. The corner is not available once the lanes are in use, and the top centre was empty anyway.
- **A PHONE HAS NO LANES, so the copy goes to the TOP and the four objects fill below it in a two by two.** The laptop layout centres the copy with auto margins top and bottom, and on a phone that dropped it straight through the upper pair: measured, the title ran to y 560 with the pot and the bouquet starting at 452, and both labels landed on the subtitle. The sun goes back to the corner there, since with no lanes the corner is free again and a sun in the middle of a phone's sky sits behind the headline.
- **The row fallback is at 1000, not 900.** The lanes stop working the moment one falls under about 210px, which is a window of roughly 1000 against a 640 copy.

- **`z-index: 4` IS THE ONLY VALUE THAT WORKS.** The clouds and the sun are at 2, the birds at 3 and the copy at 5, and the meadow canvas is in normal flow with no z-index of its own. So 4 puts the objects in front of the meadow and behind the headline, which is what standing IN the garden means here.
- **The layer is `pointer-events: none` and each object takes its events back.** A full width sheet over the hero would swallow every tap on the meadow, and a tap on a flower there throws the gardens' own sparkle burst.
- **THE BOB AND THE HOVER LIFT ARE ON TWO DIFFERENT ELEMENTS.** Both are transforms, so on one element the hover simply replaces the idle float and the object DROPS to the ground as you reach for it. The bob is on `.ho-art` and the lift on the `svg` inside it.
- **The shadow is on the anchor, not on the art**, because the art is what floats: a shadow rising and falling with the object reads as the ground moving rather than as the object leaving it.
- **Each object bobs on its own period**, 5.2, 6.4 and 5.8 seconds with negative delays, or the three rise and fall together and the row reads as the page tilting. Same rule the hero's flowers sway by.
- **THE SPARKLE IS `drawNewestSparkles`' OWN GEOMETRY**, four outer points with the inner corners at 0.35 of the radius, which is the shape the gardens throw when a flower is planted and the shape the page's drifting motes are drawn as. Borrowing the reference's would have put a fourth kind of sparkle on a site that already has one.

**THREE OF THE FOUR ARE CANVASES PAINTED BY THE PROJECT'S OWN CODE, not drawings of it.** The bouquet is `renderBouquetCanvas` and every bloom is `drawSpeciesBloom`, both out of `bouquet/bouquet-sketch.js`, which is what the bouquet card further down this page already does. So an icon is a real example and cannot drift from the product. Only the gardener is still inline SVG, and that one is being worked on separately.

- **`drawSpeciesBloom` and `renderBouquetCanvas` are function DECLARATIONS**, so they reach this page's own scripts; `state` and `SPECIES` are `const` and do NOT land on `window`, but a classic script shares the global lexical scope, which is why `state.foliages = ...` resolves at all. The same trap the shared garden hit with `roomKey` and `speciesList`, read the other way round.
- **`.ho-lift` is a THIRD element and it had to be.** `.ho-art` carries the idle bob and the hover is also a transform, and the sparkles are now an svg laid OVER a canvas, so the two have to be lifted together rather than each carrying its own.
- **Each sparkle layer keeps its own viewBox**, matching its canvas's logical box, so a star is never stretched by being laid over a box of a different aspect.
- **THE PERSONAL GARDEN IS A JOURNAL WITH A BLOOM ON IT.** A pot said "a plant"; that page is a flower AND the entry it came from. The pages are drawn before the cover so a sliver of paper shows along the foot, which is what says book rather than card, and the elastic is what says journal rather than book.
- **A PEONY, NOT A ROSE, on the cover.** The 2D rose is concentric circles in one hue, which at icon size is a bullseye rather than a flower. The peony has ten outer petals and a pale centre and still reads as a bloom, and it is not one of the three on the shared patch.
- **THE SHARED PATCH IS THREE DIFFERENT SHAPES, not one shape in three colours**, which is what it was. A daisy is a flat ring of narrow petals, a tulip a closed cup and lavender a spike: the three most unlike each other in the set, and still three with the colour taken out.
- **They are sized against EACH OTHER, not given one radius.** As a multiple of R the set runs tulip 0.61 wide, daisy 0.98, and lavender 0.39 wide by 1.06 tall, so one radius draws a big daisy beside a narrow tulip and a lavender nobody can see. **LAVENDER GROWS UPWARD OUT OF ITS ORIGIN**, so its origin sits at the base of the spike where the others sit at the middle of the bloom.
- **The mound is drawn AFTER the stems so it buries their bases**, which is the order the gardens draw their hills in and for the same reason.
- **THE BOUQUET IS SCALED BY ITS PAINTED HEIGHT, not its width.** It is drawn in a 400 by 500 box and fills about 283 by 391 of it, so it has to be measured rather than sized by its canvas; and because it is taller than it is wide, matching the icon's WIDTH made it about twice the height of everything beside it and it dominated the corner. The drawn icons are 170 units tall in a 200 wide box, so their rendered height is 0.85 of the icon width, and the bouquet is given 1.08 of that. The empty margin is then pulled off the layout box with negative margins, so the label sits against the bouquet rather than against the box.
- **The painter repaints on WIDTH changes only.** iOS collapses its address bar as you scroll, which fires a resize, and rebuilding a bouquet arrangement for a scroll is real work for a picture that has not changed.
- **THE WRAP READ AS A SECOND PLANT POT** until its top edge was gathered. Drawn as a plain trapezoid with a flat rim it was a yellow pot standing beside the terracotta one, which is the same object twice. What makes paper paper is the TOP EDGE: it rises to a corner on each side, dips in the middle where the sheet folds down, and one crease runs the length of it.
- **THE LABEL COLOUR WAS MEASURED, and "it looks pale" was a contrast failure rather than an opacity bug.** At `--darkteal` it is **3.40** against the meadow's `--grass`, under the 4.5 body text needs at 17.3px. It is `--pale-card-ink` at **5.01** there and 6.9 on the sky, so it passes wherever the object happens to stand.
- **THE MIDDLE OBJECT STANDS NEAREST**, lowest and largest, with the outer two set back. Written the other way round it failed twice: on a horizon higher up the screen means further away, so a raised middle read as the far object being the big one, and its top blooms ran into the last line of the subtitle.
- **They OVERLAP the meadow rather than hovering above it.** At the first positions there was a band of empty sky between the objects and the grass and they read as floating in front of the garden.
- **`@media (hover: none)` shows every label and every sparkle.** The reference gets away with hiding its names because a book and an envelope say what they are; a pot and a patch of ground do not say which garden they open.
- **No `cursor` rule is written for these.** `a` is already in `garden-cursor.js`'s clickable list so they take the sparkle pointer for free, and a rule here would lose to it anyway, since every rule that file writes carries `!important`.
- **The hero still carries no button**, and that is not broken by this. The rule was that a button which only scrolls further down the same page is doing what a scroll and the side nav already do; these go to another page.

### The cursor trail

**`garden-cursor.js` grew a third thing, opt in with `data-trail` on its own script tag**, the way `garden-music.js` is asked for a mood on its. `document.currentScript` is captured at the top of the file, since it is only valid while that file is being parsed.

- **IT IS AN ADDITION, NOT A REPLACEMENT.** The two cursor shapes stay exactly as they are, because they do a job the trail cannot: the flower at rest and the sparkle over a control are the site's only signal for what can be pressed, and that took several rounds to settle.
- **THE SPARKLE IS THE PROJECT'S OWN**, four outer points with the inner corners at 0.35 of the radius, which is `drawNewestSparkles` exactly. A trail in any other shape would be a fifth kind of sparkle on a site that has one.
- **ONLY `index.html` ASKS FOR IT.** The gardens already carry butterflies, birds, motes and a planting burst, and a trail there is one moving thing too many.
- **A DARK LINE INSIDE A WARM FILL**, which is the argument the cursor itself is built on: no single colour works on every ground this page has. On cream the gold body measures about 1.1 against the paper and the dark edge is what draws it; on the dark teal band the edge vanishes and the gold body carries it.
- **A STILL POINTER SPAWNS NOTHING.** Without the 15px distance gate a pointer resting on a control piles a sparkle on the same pixel every frame and the trail becomes a bright blob sitting under the hand.
- **THE LOOP RUNS ONLY WHILE SOMETHING IS ALIVE**, and stops when the last sparkle dies. A permanent `requestAnimationFrame` on a page that already paints six sticky canvases is a cost for nothing.
- **`z-index: 99999` and `pointer-events: none`.** A trail that stopped at a modal would read as the pointer going behind it, and with no pointer events there is nothing it can ever intercept.
- **Off entirely under `(hover: none)` and `(prefers-reduced-motion: reduce)`**, and it ignores `pointerType === "touch"`: a touch screen has no pointer to trail.

### `avatar/`, build your gardener

**THE GARDENER STANDS IN BOTH GARDENS NOW, which is the promise the build page's first screen has always made and nothing kept.**

- **They paint just before `drawForegroundHill()` in BOTH sketches**, so the hill buries their feet exactly the way it buries a stem. In the personal garden that is after the front row, so they stand in front of the flowers, and `drawAllDates()` runs later still, so a gardener can never hide a date label. **The two sketches order their own hill differently** (the shared one draws front BLOOMS after its hill), so the insertion point is named by the hill, not by a line number.
- **The feet follow the ground, not a guess at it.** `gardenerHillTop` and `sharedHillTop` each re-use the exact expression their own `drawForegroundHill` draws its edge with, and the two differ: the personal hill is `height * 0.75` less a bump of `height * 0.02` at `noise(x * 0.002)`, the shared one `height * 0.76` less a FIXED 20 at `noise(x * 0.004)`.
- **Sunk by a tenth of their own height**, so what the hill covers is the shoes and a little ankle at any window size. A fixed pixel amount buries a phone gardener to the knee.
- **SIZED AGAINST THE SMALLER OF THE TWO DIMENSIONS**, `min(height * 0.19, width * 0.34)` clamped to 96 and 180. Taken off the height alone a phone drew somebody 154 tall in a window 375 wide, which is a person filling the garden they are standing in.
- **Personal garden: BOTTOM CENTRE**, because it is the only quadrant with nothing in it. The Garden Tips card owns bottom left, the friends button bottom right, and the daily note and the four round icons own the top.
- **Shared garden: ONLY YOURS, and only beside your own flower.** Twenty gardeners in one meadow is a lobby rather than a garden, which is the conclusion the 3D exploration already reached: what is left of somebody who was here for a minute is their flower, not a figure of them. **No flower, no gardener**, since the build page says they stand beside the one you planted that day. They stand on whichever side of it has room, since always standing to the left puts a gardener half off a 375 wide screen whenever a flower lands near the edge; measured at five flower positions across the width, every one lands fully on screen with 15px buried.
- **The three tags go in the HEAD of both garden pages, not at the foot of the body.** The sketch is INJECTED once the session check resolves and that is a network race: on a warm cache it can resolve before the body has finished parsing. `bouquet/bouquet-sketch.js` is among them because the flower they wear is the REAL 2D bloom; it costs **227KB** against the 898KB of p5 and 231KB of p5.party already there, and the alternative is an eighth hand-ported copy of the flower maths.

**A GARDENER TAKES A HEAD PAT: one eye winks and a heart rises out of the crown.** The two halves are deliberately in different files, because they are different questions. **`AvatarDraw.patFx(elapsed)` decides what a pat LOOKS like** and `GardenGardener.pat()` / `patNow()` decide **when one is running**, so the studio's figure and the gardener standing in either garden cannot drift apart on either half.

- **THE WINK IS AN ARC, NOT A DASH.** A flat line reads as a closed eye on a sleeping face; a shallow curve bending UP is what a wink is, and it is the mouth's own stroke weight so the two belong to one drawing. The smile widens a little with it, or the face reads as having something in its eye rather than as pleased.
- **THE HEART LEAVES THE TOP OF THE HEAD, not the middle of the face**, since the flower is on the head and anything leaving from there would be leaving the bloom. It rises and drifts out, which is the drift the planting sparkle already has, and fades over its last 40 percent.
- **The effects are MODULE STATE for the length of one paint**, set by `paint`/`paintAt`'s optional fourth argument and cleared on the way out. Threading them through four signatures is a lot of surface for one optional flag that only the face and the heart ever read.
- **THE GARDENER IS ASKED BEFORE THE FLOWERS**, in both gardens' pointer handlers. They are painted in front of the front row, so a bloom behind them must not answer a tap that landed on a person.
- **The hit box is the BODY, not the 360 box.** Most of that box is clear margin above the flower, and a tap in empty sky two heads up should not pat anybody.
- **ONLY THE STUDIO NEEDS A LOOP.** Both gardens already redraw sixty times a second, so there `patNow()` is simply read on the next frame. The build page is still, so a pat starts a `requestAnimationFrame` that stops itself the moment the pat is over; a permanent loop on a still page is a cost for nothing, which is the rule the cursor trail already follows.
- **A second pat while one is running RESTARTS the clock** rather than stacking a second loop: somebody patting repeatedly should get a wink each time, not a queue of them.
- **The landing band's five do NOT take a pat**, and that is the links deciding. They carry `?t=` and navigate, so a 1100ms pat would never finish; they bob instead.

**A FRIEND'S GARDENER IS THEIR AVATAR IN THE FRIENDS PANEL, and `avatarFor` is the one place that decides.** Their gardener if they have built one, **their initial if they have not, and NEVER a default figure in place of a missing one**, or every friend who has not been near the build page appears to have made the same gardener. It is guarded on `AvatarDraw` and on `drawSpeciesBloom` as well as on the look, because this module loads on pages that may not carry the drawing at all.

- **`GardenGardener.bubble(look, px)` draws it**, the same figure the gardens stand, at 1.16 of the circle so the flower does not clip: the figure's box carries clear margin at the top, and at 1.00 it floated in the middle with a ring of background round it. `.ga-av[data-gardener]` puts it on the garden's own pale sky rather than the initial's teal disc, which the figure's own teal merged into, and `overflow: hidden` makes the circle a crop rather than a frame.
- **`showMyGardener` is the door for somebody with an account, AND ONLY THEM.** Signed out, that button opens the sign in card rather than this panel, so nothing there is ever reached; the landing page's gardener band is the door for everybody else. It reads the look through `GardenGardener.get()` rather than off `profile`, so the panel never has to know whether it came from the account or the browser.
- **`GardenGardener.href()` works out where the build page is from its OWN script tag**, captured as `document.currentScript` at parse time, so a link to it is correct from the root, from a garden one level down, or from anywhere added later. `garden-cursor.js` reads its own tag the same way for `data-trail`.

**A gardener is KEPT now, and `garden-gardener.js` at the repo root is the one place a look is read and written.** One copy, like `garden-music.js`, `garden-life.js`, `garden-journal.js`, `garden-cursor.js` and `garden-account.js`; four pages need to know who your gardener is and a second copy of the rule would drift the way the flower maths already has in seven places.

- **IT OWNS THE LOOK, NOT THE DRAWING.** `avatar-draw.js` draws and this decides where the row of numbers lives. The split is worth it because the drawing is 1100 lines that only the picker and the gardens need and this is forty that everything needs.
- **The account if there is one, this browser if there is not, NEVER BOTH**, which is `GardenStore`'s rule exactly, debounced the same 400ms. Writing to both sounds safer and is not: a stale browser copy would then shadow a newer account one the next time somebody signed in on an old laptop. The local key is `gg_gardener`.
- **IT IS THE `profiles` ROW, NOT THE GARDEN ROW, and the shared garden is the reason.** That page has no garden row for anybody, since planting there needs no account. It does have profiles, and `garden-account.js` already selects them to build the friends list, so a friend's gardener arrives with the name it is drawn beside instead of costing a query each. **Step 9 of `SUPABASE-SETUP.md`** adds the column; there is no new policy because `auth.uid() = id` on update already covers it.
- **THE TWO FRIENDS QUERIES WENT TO `select("*")`, AND THAT IS A GUARD.** Supabase answers a query naming a column that does not exist with a 400 and an error OBJECT rather than a throw, so on any project where Step 9 has not been run, naming `look` would empty the result and take every friend's NAME down with it. A star selects whatever the table actually has. `loadProfile` has always done this.
- **A missing column and an empty one are different.** `look` undefined means Step 9 has not been run and the browser's copy should stand; `look` null means the account genuinely has no gardener yet, and it should also stand, or signing in would wipe one built here beforehand.
- **`touched` is what stops an account arriving mid-edit.** The session check is a network round trip, so somebody can have picked a flower before it resolves, and a gardener reverting under the hand choosing it would be the worst bug on the page. One capturing listener on `.av-left` sets it, rather than a line in each of the nine builders that would be forgotten in the tenth.
- **`AvatarDraw.paintAt(ctx, look, cx, footY, h)` stands somebody on ground somebody else painted**, and `paint` and it now share one `paintFigure` that neither scales nor clears. **The anchor is the SOLE**, because a figure hung by its top edge sinks or floats as the flower on its head changes height. `FOOT` is 316, the lowest pixel any shoe reaches, and it is a CONSTANT rather than a measured box: measuring means reading back 86,000 pixels and this runs inside a sixty frame draw loop. **`h` is the whole 360 box, not the painted height**, so every species comes out the same person; fitting what is painted to one height would give a tulip gardener, whose flower grows up on a stem, a smaller body than a daisy one.
- **The last page KEEPS the gardener.** It used to reset the whole look, so the only thing the final button did was undo the six pages that led to it. Start again is still there, as a text link at `.av-plain` weight, because it must never compete with Keep.

**IT IS A STUDIO NOW, NOT A SIX PAGE BOOK, and the book went because the gardener is SAVED.** Four files beside the project's other sub-pages: `avatar-index.html`, `avatar-style.css`, `avatar-draw.js` and `avatar-sketch.js`.

- **THREE SCREENS, THE SAME SHAPE AS THE BOUQUET**: a gallery to start from, one studio you live in, and a page that says the gardener is kept. `data-av` on `<html>` names which is showing, the way the bouquet's `CHROMELESS` does, and the page's own 44px title stands down on the studio: a heading and its line over a screen-tall studio is 150px of the one thing a studio needs, which is height.
- **THE BOOK WAS RIGHT UNTIL THE GARDENER COULD BE KEPT.** Six pages is a lovely way to meet something once, and the uncomfyworld reference IS a book; but the second visit is an EDIT, and an edit in a book means turning five pages to reach the shoes. It also leaves the project with ONE customiser pattern rather than two, which is the same argument that put `garden-music.js` at the root instead of in four copies. **The other direction was considered and refused**: the bouquet WAS a seven step wizard and was rebuilt into the studio on purpose, and every reason is written down above.
- **NOTHING WAS REWRITTEN TO DO IT.** `buildStudio` MOVES the controls out of `#avSource` into the panes, exactly as `buildStudio` does in `bouquet-sketch.js`, so every grid keeps its id and its listeners and a control cannot drift from the thing that built it. `#avSource` is emptied and removed at boot.
- **FIVE TABS, WHICH IS THE BOUQUET'S FIVE EXACTLY**: Skin, Hair, Flower, Clothes, Carrying. Skin is its own tab rather than sharing with hair, and that is not symmetry for its own sake: together they were 8 skins, 6 fringes, 6 backs and 12 hair colours, **32 tiles in one panel**, which on a phone is a long scroll before you reach what you came for.
- **THE NAME MOVED OFF ITS OWN SCREEN** and sits beside the figure. One field never needed a page.
- **`hidden` LOSES TO ANY AUTHOR RULE**, so `.av-studio[hidden] { display: none !important }` is load bearing: without it the studio's own `display: grid` keeps it on screen underneath the gallery however many times the code sets `hidden`, and reading the property back reports `true` while the thing is plainly visible. The bouquet's foot bar needed the identical line.
- **WHERE IT OPENS, and the order matters.** A `?t=` from the landing page wins, since somebody pressed that gardener on purpose; otherwise a gardener already kept opens the STUDIO wearing them, because coming back is an edit; only a first visit sees the gallery.
- **THE DONE PAGE CARRIES THE FIGURE.** It said "your gardener" over a card with no gardener on it, which is the one screen where the figure is the whole point.

**FIVE TEMPLATES, AND THEY LIVE IN `avatar-draw.js` RATHER THAN ON EITHER PAGE THAT SHOWS THEM.** The landing page draws them in a row under the three garden cards and the build page opens on the same five as a gallery, so a look written in two files would be two rows that drift; `avatar-draw.js` is the one file both pages already load. They are unlike each other in every slot rather than one gardener in five colours, and **a SPROUT species is among them**, twice over since the hibiscus joined them, because a flower on a stem looks unlike the five that ring a face and a gallery of rings alone would hide half the set. A blank sixth tile, "Build your own", is IN the grid rather than a link under it, which is the bouquet's rule: starting from nothing is one of the six choices rather than the thing you fall back to.

- **A GARDENER IS SOMEBODY, NOT AN OUTFIT: four questions and one free line, on a SIXTH tab.** Favourite thing to do, cosiest place, favourite snack, and the flower you would plant every day, then a line in your own words. It is the only step that changes nothing about the drawing.

- **PICKS RATHER THAN FOUR TEXT BOXES.** Four open fields is a form, every card in the guest book would come out a different length, and it is four things to moderate rather than one. The free line is LAST so the quick part is done first.
- **CHIPS, NOT DROPDOWNS.** A dropdown hides seven of the eight answers behind a press, and this is the one step meant to be quick. Tapping the chosen one clears it, which is the rule every other slot on this page follows.
- **THE FOURTH QUESTION IS THE PROJECT'S OWN.** A hobby, a place and a snack are the reference's three; which flower you would plant every day is the one that could only be asked here, and it is the eight species so the answer means something the rest of the site already knows.
- **IT RIDES INSIDE `look` AS `about`, SO IT NEEDS NO NEW COLUMN AND NO NEW QUERY.** The whole look already saves to `profiles.look`, which `garden-account.js` already selects to draw a friend's gardener, so somebody's answers arrive with the figure they belong to.
- **`tints` AND `about` ARE BOTH COPIED OUT OF `DEFAULT_LOOK`, NEVER SHARED.** `Object.assign` is shallow and `DEFAULT_LOOK` holds one object for each, so without that every gardener built in a session would be writing into the same two objects, and into the template everybody else starts from.
- **`font: inherit` ALONE IS NOT ENOUGH ON A TEXTAREA.** The shorthand is reset by the browser's own stylesheet for form controls, so the family has to be named or the note comes out in monospace beside eight chips that are not.
- Six tabs against the bouquet's five. Checked at 375: the rail scrolls, the last tab ends at 357 of 375, and the page has no sideways scroll.

**A LOOK IS DATA, and that is the whole design rather than an implementation detail.** `{name, skin, hair, hairCol, flower, top, shoulders, held}` is very nearly the shape `garden3d/avatar-kit.js` already builds a 3D avatar from, including its `SKINS` and `HAIRS`. So ONE saved row renders as a flat drawing on the web and as a figure in the 3D exploration. A row of numbers survives being saved against an account and read back next year; a picture does not. **Change one of those lists and change the other.**

**THE FLOWER IS WORN AS A HOOD, AND IT IS NOT A KEEPSAKE.** Four references were given and each answers a different question: a flat vector people set for the BODY, a sticker set of round characters for the FACE (two dots, two cheeks, a mouth, nothing else), a child's face inside a five petalled flower for the HOOD, and two soft 3D characters whose flower GROWS out of the head. Every gardener wears a flower and the species is part of the LOOK, chosen on its own step, which is what makes the figure part of the garden rather than a person standing in it.

- **THE HOOD IS THE SPECIES' OWN 2D DRAWING, SAT BEHIND THE FACE, and that is the third answer to this and the one that holds.** It was `drawSpeciesBloom` at a large radius first, then a set of STYLISED petals described by a count, a half width and a tip number. The stylised version read as **a ring of separate blobs** and it failed three ways at once, all measurable: the petal bases sat at radius 56 against a face of 44, so a bare twelve pixel ring of background showed between the flower and the head; at six to eight petals nothing touched its neighbour, so the gaps were as loud as the petals; and with only a count and a tip to tell them apart, a rose and a poppy were very nearly the same picture.

- **Drawing the real bloom fixes all three at once and cannot drift from the product.** The 2D blooms already overlap heavily (a daisy's sixteen petals span 43 degrees each on a 22.5 degree spacing) and they already hide their own bases, so both faults were the stylised drawing's own and not a property of flowers.
- **`R` per species is chosen so the petal TIPS land near 96 from the middle and everything the species keeps in its CENTRE falls inside the face's own 44.** Read off the 2D functions: daisy petals span 0.12R to 1.00R with a centre disc of 0.20R; sunflower 0.095R to 1.345R with a disc of **0.675R**; poppy tips at 1.00R with a 0.20R eye; peony 1.00R with a 0.135R centre; rose about 1.01R with 0.17R of concentric circles; lily 1.08Rl with a 0.39R throat.
- **THE SUNFLOWER IS THE ONE THAT HAS TO BE COMPROMISED, and it is why R is 70 there rather than 96.** Its disc is as wide as its petals are long, so at a radius that put its tips with the others the disc came out at 48 against a 44 face and ringed it in dark olive, which is the "dark collar" the first attempt was abandoned for. At 70 the disc leaves a **three pixel rim**, which reads as an outline rather than a collar, and the tips land at 94.
- **`dy` is the peony's alone.** Its painted box is deliberately asymmetric, 0.08R high, so it needs pushing down 8px to sit centred on the face. Everything else is 0.
- **`petal()`, the stylised petal routine, is DELETED.** Do not reintroduce it: the ring of blobs is what it produced both times.
- **THE ORCHID IS 70 WITH A `dy` OF 10 AND EVERY OTHER RING SPECIES IS 84, and it is the only one of the eight that needs both numbers.** Its painted box is both lopsided and WIDER THAN TALL, 1.21 R across against 1.10 down, so unlike every other ring species no single radius can land its tips at 84 on all three sides. The sides win, because the bonnet's width is what reads as a hood: sides 84.4, top and bottom about 77. (It was `R: 80, dy: 18` against the earlier 1.04 by 1.06 box, where all three did land within a pixel of 84.) (The retired peony was the earlier case: 92 and a `dy` of 7, for the 0.08 R its outer ring sits above its origin.)
- **RE-TUNE THE SIX `R` VALUES if any species' 2D drawing changes**, the same rule `BLOOM_BOX`, `HALO_BOX` and `BLOOM_METRICS` already carry.

- **THREE OF THE EIGHT GROW INSTEAD OF BEING WORN, and they do NOT all grow for the same reason.** A tulip is a closed cup and lavender is a spike, so neither has a ring of petals to put a face inside. The hibiscus has one and still sprouts: its stamen column reaches 1.13 R, past every petal, and as a hood that column came out from behind the head and lay across the shoulder. Each sprout entry in `HOOD` therefore carries its own `note`, which is the sentence the picker prints, because one line written for all three is wrong about whichever it was not written for. Worn on top they read as **a chef's hat and a spiky crown**; an inverted tulip and a fan of three spikes were both tried and both failed. They now get a plain cowl round the face and the flower on a short stem out of the crown, with two leaves on it, which is what makes it a sprout rather than a flower taped to a head. **Those two ARE `drawSpeciesBloom`**, since on a stem that is exactly what it draws.
- **THE HEAD SITS ON THE BODY, it does not hover over it.** With the body at `y: 188` the face's own bottom edge was 162 and the body began 26px below it, so the background showed between them and the figure read as a head balanced on a separate object. There is no neck at all, which is how every one of the references is built.
- **TWO SMALL HANDS AND NO ARMS.** That is what "arms behind the body" means here and what the sprout characters do: a rounded hand at each side with the limb hidden. It also removes the stick arms, which read as twigs.
- **THE LEGS ARE 25 APART, NOT 19, and that is the shoes' doing rather than the legs'.** At 19 the two shoes were 26 wide on centres 19 apart, so they overlapped by 6 and the feet read as one dark block. The leg spacing is set by whatever has to stand on it.
- **ACCESSORIES, NOT KEEPSAKES.** Nothing is earned, nothing is locked and nothing is tied to a species: the flower on the head already carries the garden, and eight locked tiles were a reward system bolted onto a dressing up screen. Eight accessories across four slots (`neck`, `body`, `feet`, `hold`), **one per slot**, so two choices can never fight over the same place on the figure. Four small rows rather than one grid of eight, because a grid says "pick some of these" where the truth is "pick one of each".
**ONE LAYER RULE: THE FLOWER FIRST, THEN THE BODY, THEN THE HEAD.** A hood is behind whoever is wearing it, so its lower petals go behind the shoulders, and everything worn on the torso is simply on the torso. Three arrangements were tried before this and each failed differently: the flower behind at the old proportions read as a fan propped up; the flower in FRONT made an apron look printed onto the petals; separating them left the two sprout species with their heads floating, and the neck grown to fix that was worse. **A RING FLOWER ALWAYS REACHES BELOW THE CHIN** and no proportion avoids it, since for petals to show around a face of radius 44 the bloom has to be bigger than 44.

**THE HEAD IS BUILT IN THREE RINGS, AND GETTING THIS WRONG BROKE FIVE ROUNDS OF HAIR.**

| | what it is |
|---|---|
| `HEAD` | the centre the bonnet and its opening are struck from |
| `CROWN` | the SOLID shape of the bonnet, 58 by 56, with the petals radiating off it |
| `OPEN` | the FACE OPENING cut in that bonnet, 55 by 53 |
| `FACE` | the skin, 44 by 45, sat LOW in the opening |

- **THE LAST LINE IS THE WHOLE TRICK.** In every hood reference the hair is a solid mass FILLING the opening and the face is a smaller oval sitting low inside it, so what is left over reads as a fringe across the brow and a piece down each cheek **without any of it having to be drawn as hair**. Ours had no opening at all, only a circle of skin on a ring of petals, so hair could only ever be painted onto the face or onto the flower. Five versions were tried that way and the verdict on the last was "boxy", which is exactly what drawing hair-shaped rectangles into a space with no edge of its own produces.
- **THE SOLID CROWN is what makes the flower a bonnet** rather than a ring of petals. It closes the gaps between the petal bases and the petals become the ears and trim on it.
- **THERE IS NO RIM ROUND THE OPENING.** A deeper ring was drawn there for a round, meant to say the face was inside the bonnet, and it read as **a hoop drawn on the head**. The hair's own edge does that job.
- **The crown came down from 66 by 63 to 58 by 56.** At the larger size it covered two thirds of a bloom whose tips reach 84, so the daisy and the sunflower read as bonnets rather than as those species.
- **A LENGTH GROWS OUT OF THE CROWN, it does not stand beside the head.** It was a shape struck at a fixed offset from the middle with a flat top, so however it was tapered it still read as a plank parked at the ear. `lengthPath` starts as a POINT up at the scalp, swings out past the jaw and tapers to a rounded tip, which is the line hair actually falls in. It is drawn in a right-hand frame around the head's own centre and mirrored, so the two sides cannot drift apart. Straight-sided bars with a flat top and a squared end are what **"boxy"** meant, and the braids escaped it only because a stack of discs cannot be square.
- **A PIGTAIL IS GATHERED AT THE TOP**, so its upper section is that same curve run only as far as the tie. Drawn as a rounded rectangle parked at the side it had a flat top and no root.
- **THE FRINGE IS SOFT WITH TWO GENTLE POINTS**, off the fruit-kid reference. Five hard scallops read as a cog.
- **ANYTHING LONGER THAN THE FACE GOES BEHIND THE FLOWER.** `drawHairLong` paints before the bonnet, so a plait or a length is hidden by the crown and the petals and emerges at the bonnet's LOWER CORNERS, which is what the bear, the chick, the penguin and the cat in the reference sheet all do.
- **The order on the head is therefore**: long hair, flower, body, then the mass clipped to the opening, the face oval, the fringe clipped to the face, the ears, the marks.
- **TWO SMALL EARS at the sides of the opening.** Every one of the hood references has them and they are most of why those heads read as heads rather than as discs.
- **THE FRINGE AND THE BACK ARE TWO SEPARATE CHOICES.** They were nine fixed styles, so a blunt fringe could only ever come with a bob and a side parting only ever with one long piece. Split, **twelve tiles buy thirty-six looks where nine used to buy nine**, and the two halves are drawn in different places anyway: a fringe is clipped to the face and a back falls out of the bonnet from the crown. `FRINGES` is Blunt, Parted, Side part, High, Curly, Choppy; `BACKS` is Tucked in, Bob, Long, Wavy, Braids, Buns.
- **A fringe tile shows its fringe on a tucked-in head and a back tile shows its back under a blunt fringe**, so each tile is only ever about the one thing it changes.
- **THE TWO LENGTHS MEET BEHIND**, which is what makes a head of hair look full rather than like two strips hung at the ears. The join paints before the flower and the body, so almost all of it is hidden and what shows is the hair in the gaps between the bonnet's edge and the shoulders, which is exactly where the back of somebody's hair is.
- **BUNS ARE BUNCHES LOW AT THE SIDES, not space buns on top.** A bun above the head is exactly where the flower is, so a true pair would be entirely behind the bonnet and never seen; at 81 from the middle against the petals' 84 they clear its edge, which is where the bear and the cat in the hood references wear theirs. A ponytail still cannot exist at all.
- **THE HAIR LEAVES THE HEAD AT THE HEAD'S WIDEST POINT, and the dip at the ear was ARITHMETIC rather than a badly drawn curve.** The length started at x 8 near the top of the scalp and only reached 52 by the jaw, while the crown is 58 wide from about y 100 to y 140. The silhouette is the MAXIMUM of the two shapes, and **the maximum of a narrowing curve and a widening one has a MINIMUM where they cross**, which is a notch about eight pixels deep at the ear. No amount of tapering the length could have removed it, and several rounds were spent trying. The first bezier in `lengthPath` is now a quarter of the crown's own ellipse, controls at 0.5523 of each radius, so the hair runs out along the head and falls from there.
- **`drawCrown` FILLS THE WHOLE CROWN IN HAIR COLOUR BEFORE ANYTHING ELSE**, so there is no seam where the top of the head stops being head and starts being hair: the lengths grow out of a solid mass rather than being hung either side of one. It paints before the flower, so on the six ring species the bonnet covers all of it and nothing changes; **on the tulip and the lavender, which wear their flower on a stem and have no bonnet, it IS the top of the head.** It runs for every back style including Tucked in.
- **A WAVE MAY ONLY HAPPEN BELOW y 176, which is the bottom of the crown.** Above that the crown is the wider of the two shapes, so an inward swing up there cuts back into the head and puts the notch straight back. **Wavy is therefore 112 where Long is 104**, longer than the style it is meant to differ from: at 98 there were only forty pixels of hair left under the crown to wave in and it came out as a second Long.
- **BLUNT AND WAVY WERE WITHIN A FEW PIXELS OF EACH OTHER**, so one had to become something else. The soft two-point shape kept the slot and the name Blunt; **Choppy**, four uneven points, replaced the other.
- **A CENTRE PARTING IS HIGH IN THE MIDDLE AND LOW AT THE TEMPLES.** Parted was drawn the other way up, so it read as a fringe with a notch cut out of it.
- **A PARTING'S APEX IS NOT ITS JUNCTION, which is why Side part read as sitting off the side of the head.** Its two curves met at `F.x - 2`, which looks central written down, but the second control at `F.x - 22` dragged the actual high point about ten pixels further left again. Both moved right by ten, so the high point is now where the junction always claimed it was. **This is the quadratic control trap for the third time in this project**, after the basket's handle and the wave's swing: the curve passes nowhere near the point that aims it.
- **THE DONE PAGE CARRIES NO ROW OF NUMBERS.** It printed "skin 1, Parted fringe and Wavy in 9, poppy at hue 205, top hue 210" at somebody who had just made a person, which is the inside of the thing rather than the thing. That a look IS a row of numbers is worth saying once, in words, and the quiet note under it already does.
- **THE MASS IN THE OPENING IS SMOOTH FOR EVERY STYLE.** Curly used to scallop it as well as the hairline, which made the whole top of the head lumpy under a bonnet that is already round. Curly is a fringe and nothing else.

**EVERY SLOT IS THREE ITEMS IN THREE COLOURS: nine tiles in three clean rows.** Every colour is its own tile, at three columns so an item's three land side by side: three Boots, then three Clogs, then three Wellies. A swatch row under the chosen item was tried first and it put the colours a step away from the choice and hid them until something was picked.

- **THERE ARE NO `None` TILES AND NO `plain`.** Tapping the item already chosen takes it off. An empty clothes slot IS the plain body, whose colour is the row of six directly above it, so a Plain tile was that same choice printed twice; `NO_NONE` is now empty and kept only so a slot could be made compulsory again.
- **WHAT IS HELD AND WHAT IS ON THE FACE CARRY NO COLOURS**, and they are one row each. Three watering cans in three greens is the same choice printed three times.
- **A Backpack and a Trug basket were built to even the rows out and both were cut. THE BASKET IS BACK, redrawn; the backpack is not.** The backpack read as a **letter H**, since from the front all a backpack is is two straps and a chest clip, and nothing fixes that. The trug was a shallow dark oval and read as a **hammock**, which is what a wide flat curve reads as whatever is drawn round it. What names the new one is DEPTH: a wall taller than the mouth is wide, three woven courses with uprights between them clipped inside it, a rim, and an arched handle whose feet disappear under that rim. The shoulder keeps two items and the hand now has three.
- **A QUADRATIC CURVE PASSES NOWHERE NEAR ITS CONTROL POINT, and the basket's handle was invisible because of it.** Its top sits at a quarter, a half and a quarter of the three points, so a control at `y - 22` drew an arch topping out at `y - 3`, which is inside a fist of radius 13: the handle was drawn, was correct, and could not be seen. The control is at `y - 70` to put the arch at `y - 21`. **This is a general Canvas fact and it will bite again** anywhere a curve is aimed by eye at a height it has to clear.
- **Freckles are SIX dots at radius 1.4, across the nose and the inner cheek only.** They were twelve at 2.1 reaching x plus or minus 28, which on a face of 44 is the whole width of it, and at that size a freckle reads as a spot. They sit BELOW the eye line, which reach `F.y + 11.5`, and CLEAR OF THE MOUTH, which runs from `F.y + 18` across x plus or minus 6, so the band is 13 to 19 and stays outside both. **The pair out at y 25 went in a second pass**: that is level with the corners of the mouth, and a freckle beside a mouth reads as something on the chin.

**THE PALETTE WAS OPENED UP, AND THE COMPLAINT THAT DROVE IT WAS "NO WHITE OR BLACK".** It was true in three separate places at once, which is why it took three separate fixes rather than one list getting longer.

| | was | is |
|---|---|---|
| `TINTS`, every garment and accessory | 6 hues, each item offering a curated **three** | **10**, and every item may take any of them |
| `TOPS`, the plain body | 6 bare hues at a FIXED saturation of 26 | **12** entries carrying their own `s` and `l`, four of them neutral |
| `HAIRS` | 12 | **16** |
| a flower's colour | hue only, sat and light pinned to the species | `flowerSat` and `flowerLight` ride alongside |

- **EVERY ONE OF THOSE LISTS IS APPENDED TO, NEVER REORDERED, and that is now permanent.** `skin`, `hairCol` and every entry in `look.tints` are INDICES, so slotting White in where it belongs tonally would repaint every gardener already saved. The four new tints and the four new hairs are on the END, out of tonal order, and that is correct rather than sloppy. `garden3d/avatar-kit.js` carries `SKINS` and `HAIRS` and moved with them.
- **`tintsFor(id)` RETURNS THE ITEM'S OWN THREE FIRST and then everything else.** The old note said six denims of a dungaree is a paint chart and three is a choice; that was right about the ROW and wrong about the WARDROBE. Ordering keeps the starting point without refusing anything. `suggestedFor(id)` is the old three, for anything that wants only them.
- **THE PICKER HAD TO BE RESTRUCTURED, because ten colours cannot be one tile each.** It was one tile per item PER COLOUR, three Boots then three Clogs then three Wellies, which at ten would have been **thirty tiles in the feet slot alone**. It is now one tile per item with a wrapping colour row underneath. A swatch row was tried once before and rejected for putting the colours a step away from the choice and hiding them until something was picked; both halves are answered by the row being ALWAYS on screen and saying "Pick one above to colour it" when the slot is empty. Measured at 375: ten swatches on two rows, furthest edge 348, no sideways scroll.
- **A TILE THAT IS NOT WORN SHOWS THE COLOUR IT WOULD ARRIVE IN**, not the slot's current tint. Without that line every tile in the row repainted itself in the worn garment's colour, which is the exact fault the per-tile tint was added to fix in the first place.
- **WHITE IS LIGHTNESS 93 AND BLACK IS 15, NOT 100 AND 0.** `tone` shades a garment by moving its lightness and clamps at 8 and 96, so at a true white every fold, hem and collar clamps to the same value and the garment comes out as one flat silhouette.
- **`look.top` STILL STORES A HUE**, because every gardener saved so far holds one. The saturation and lightness ride as OPTIONAL `topS` and `topL` defaulting to the old 26 and 56, so an old look reads back as exactly the colour it was. `bodyCol(L, dl, ds)` is the one place that resolves them; it replaced `hsl(L.top, 26, 56)` written out at **five** call sites, which is what made a neutral body impossible to add at all.
- **`TOPS` IS TWELVE FOR THE GRID, NOT THE PALETTE.** That row is three columns, so ten falls 3, 3, 3 and 1 and ends on an orphan tile.
- **A FLOWER COULD NOT BE WHITE, and no hue reaches it**: white is an absence of saturation. `flowerSat` is a second slider on the Flower tab, and **the lightness rides with it** rather than being a third control, because a bloom drained at the species' own lightness comes out GREY, which is not what anybody reaching for pale means. Picking a different species resets all three, or a daisy drained to white would hand its white to the poppy chosen after it.

**THE FIVE TEMPLATES ARE PEOPLE NOW, AND "BUILD YOUR OWN" IS FIRST.** Nares, Alice, Mary, Bean and Juno, drawn from references rather than assembled to be unlike each other. Build your own moved from the blank sixth tile to the first: last, it reads as what you fall back to when none of the five fit; first, it is simply the first of the six ways to start, which is what it is.

- **BEAN AND JUNO ARE NODS, NOT COPIES, AND THEY ARE NAMED FOR THEMSELVES.** Anybody who knows the beagle and the boy will see them; nothing on the page claims to be a character that is not this project's, which matters on a public site attached to a degree.
- **THEY ARE ALSO WHY THE PALETTE HAD TO OPEN.** Between them they need a white body, a black crop, a white hood, a black boot and a navy short, and before this round the figure could make **none** of those.
- **`startFrom` WAS WIPING EVERY TEMPLATE'S COLOURS.** `{ tints: {} }` came last in its `Object.assign`, so a template naming a black boot or a cream apron had all of it thrown away the instant it was chosen. It copies them now, and copies rather than shares the object, or editing a gardener would write into the template everybody else starts from.
- **BEAN'S BODY SITS A STEP UNDER THE HOOD**, 86 against 94. At the same white the ruff, the face and the torso measured within five values of each other and the whole figure came out as one white blob with a pair of boots under it.
- Every template was checked by RENDERING and reading the painted pixels back, not by eye: Mary's peony first came out `#bdab9e`, a greyed taupe rather than the reference's tan, and is `flowerHue 28, flowerSat 46, flowerLight 40` for that reason.

**EIGHT SKINS AND TWELVE HAIR COLOURS, AND A LOOK STORES THEM AS INDICES, which is the whole constraint.** `skin` and `hairCol` are positions in `SKINS` and `HAIRS`, so once a gardener can be kept against an account **neither list may ever be reordered again, only appended to**. They WERE reordered when they grew, and that was safe only because nothing was saved yet; `DEFAULT_LOOK` moved with them, to `skin: 1, hairCol: 1`, so the figure a first visitor sees is unchanged.

- **The skins are a RAMP, light to dark, and the four that were there are IN it rather than in front of it.** A swatch grid that is not a ramp reads as a random handful. The four new ones are interleaved: one above `#f6e3cd` at the light end and the rest between the old four.
- **The hairs are eight naturals, dark to light, then FOUR THAT NO HEAD GROWS** (rose, mint, lilac, sky), and the row break falls exactly where the kind changes. The unreal four go LAST because a picker that opens on pink says the gardener is a toy. They are worth having because this is the one choice on the figure with no bearing on anything else, so it is the one place somebody can simply please themselves.
- **Both grids are `av-grid-4`**, so eight and twelve fill two and three clean rows with no orphan tile, checked at 375 and at 1400. No CSS was needed.
- **`garden3d/avatar-kit.js` CARRIES BOTH LISTS AND ITS OWN `DEFAULT_LOOK`, and all three moved together.** The point of a look being data is that one row of numbers draws the flat gardener and the 3D figure, so the moment the two lists disagree one index means two different people. Do not sort, insert into or dedupe either copy on its own.

**THE FLOWER TAKES A CHOSEN HUE, on the project's own rainbow slider.** Both gardens' planter and the bouquet's sender already move a flower's hue that way, so the gardener's does too rather than inventing a third way of choosing a colour. The saturation and lightness stay the SPECIES', so a re-coloured daisy is still a pastel daisy rather than whatever the slider lands on, and picking a different species resets the hue to that flower's own.

**THE TROUSERS ARE THE ONE COLOUR ON THE FIGURE THAT FOLLOWS NOTHING.** They were `hsl(L.top, 16, 38)`, so the legs under any non-bare outfit took the chosen top's hue, and a blue top landed on the Denim tint almost exactly: with Denim wellies on, the figure was one colour from the hem to the sole. `TROUSER` is a fixed stone grey at `hsl(34, 5, 47)`, which is what work trousers are. **AT 5 SATURATION NOTHING IN `TINTS` CAN BE MISTAKEN FOR THEM**: the nearest is Clay at hue 18 and saturation 42. It was 9 for a pass and read faintly tan; measured on the canvas it now renders `rgb(126, 121, 114)` against Denim's `rgb(86, 110, 159)`. **The plain shoe fallback still derives from the top** (`hsl(L.top, 14, 26)`) and may stay there, since it is far darker than the stone and cannot merge with it.

**A BOOT'S SHAFT HALVES ON BARE LEGS.** With shorts on the leg is 52 pixels of skin and a welly's shaft is 54, so it swallowed the whole thing and the shorts appeared to sit straight on the boot. **THE SHOES ALSO GO ON BEFORE THE SHORTS**, so a shaft passes behind the hem rather than over it, which is how a trouser leg covers the top of a boot.

**THE TOP IS MUTED, 26 saturation against the 34 it was**, which puts the clothes just under the gardens' own flowers at 40 to 60 so the figure reads as a person IN a garden rather than a person made of the same stuff as the flowers. Every tone derived from it came down with it.

**NO POCKET UNDER A SKIRT.** `drawTrim` puts one at `b - 40`, which is inside the skirt's own panel, so it came out printed on the front of it.

**THREE COLOURS PER ITEM, not a single fixed one and not the whole palette.** Every garment and accessory carried a hard-coded colour, so a gardener was a figure in their own hue with a fixed blue dungaree and a fixed brown boot stuck on. `TINTS` holds six, each `WEAR` entry names the three that suit it and the one it starts in, and `look.tints` overrides per SLOT.

- **Six denims of a dungaree is a paint chart and three is a choice**, which is why each item names three rather than offering all six.
- **Picking a different item CLEARS the colour**, so a new garment always arrives in the one it was drawn for rather than inheriting whatever the last thing in that slot was changed to.
- **A TILE DRAWS THE ITEM AND THE COLOUR IT IS ASKED FOR.** The tint is stored per SLOT, so `loose` pins the slot to the tile's own id and the caller sets `tints[slot]` for the variant it wants. Without that, every tile in a row repainted itself in whatever the gardener was wearing.

**THE TORSO IS A BELL, not a rounded rectangle, and that is most of what made the figure read as boxy.** It narrows to 58 at the shoulders and flares to 80 at the hips. `bodyPath` draws it and `halfAt(y)` gives its half width at any height, so a hem, a waistband or a cardigan panel can follow the shape rather than being a rectangle laid across it.

- **EVERY GARMENT ON THE TORSO IS DRAWN THROUGH THE BELL'S OWN CLIP** (`inBody`), which keeps a bib or a panel inside the silhouette without any of them having to know the shape. **The skirt is the one exception**, since it flares past the hem on purpose, and it starts at the width the body already is where it begins: started at a fixed width it was a triangle stuck to a torso.
- **THE SHORTS HANG OUT FROM UNDER THE HEM**, two short legs with a turned cuff and bare shins below. Every version drawn ON the torso read as something else: a wide block across the hips is a **nappy**, and its lower third in another tone is a dress with a dark hem. A trouser is a thing that comes out from under a top, so that is where it goes.
- **A COLLAR ON EVERY OUTFIT, and buttons and a pocket on the ones that had no detail of their own.** Almost every garment in both clothing references has a collar and it is the cheapest thing there is for making a flat shape read as clothing. The skirt and the apron take a **frilled hem**, which is the pinafore's.
- **THE SHORTS ARE PAINTED BEFORE THE TORSO**, in `drawUnder`, which is what finally joins them to it: the body's own hem lies over their top. Drawn after the body they sat ON it, and however far up they started the join was a line across the hips.
- **SHORT STUB ARMS off the shoulders**, in the sleeve's own colour (the cardigan's when one is worn, the top's otherwise), ending in a round hand. Two hands alone at the body's edge read as beads stuck on the sides and gave a carried trowel nothing to belong to.

**CLOTHING IS ONE CHOICE, NOT A LAYER PLUS A LEG.** It was "over the clothes" and "on the legs" as two slots, which let somebody build a cardigan with a skirt and shorts under an apron, and most of those combinations looked like an accident rather than an outfit. Six entries, each dressing the whole figure: Plain, Dungarees, Apron, Cardigan, Skirt, Shorts. `bare` says whether the legs are skin below it.

- **Plain IS the none**, so `NO_NONE` covers the clothes slot: an empty clothes slot would draw a gardener with nothing on below the waist.
- **A clothing tile draws the whole lower figure**, body and legs and outfit, so Plain is a picture too. A body and a pair of trousers is what "no outfit" looks like; an empty tile is not.
- **A row is three columns when its count divides by three and four otherwise**, so no row ever ends in an orphan tile: six outfits fall 3 and 3, four feet fall 4, three fall 3.

**FIVE SLOTS: clothes, neck, feet, hold, face.** `STEP_SLOTS` is the one place the split between the two steps is written: Clothes takes the hue and the outfit, Carrying takes the other four. **There is no glove slot**, built and removed in one pass: at this size a glove is a hand in another colour, which is a choice nobody can see.

**WHAT IS CARRIED HANGS FROM THE FIST.** Its handle runs vertically THROUGH the middle of the hand and the object hangs below, which is how a can and a trowel are actually carried and what stops them floating beside the arm. The order is the other half of it: the object is painted, then the palm over its handle, then a thumb across the handle, so the grip is a thing you can see.

- **That reorder is what let the trowel be fixed.** It was a thin stick with a grey head off to one side, which is a **paintbrush**, because a narrow handle longer than its head reads as one whatever the head is. It has a fat short handle, a ferrule and a broad scoop with a crease down it.
- **A held item's TILE draws one hand, not two.** Fitted, a pair spans eighty pixels of empty space with a can in the middle, so the tile came out as a small object between two pale dots.

**THE SPROUT HAS NO COWL. A stem out of the crown and nothing else.** There was a cream cowl round the face as well, to keep all eight species in one silhouette family. Once the flower moved in front of the body that cowl covered the shoulders and the whole top of the torso came out cream, so the tulip and the lavender were the only two that did not leave the body intact. The reference characters have no cowl either.

**ACCESSORY REDRAWS, and every one was the same fault: a piece that leaned on the figure around it to be named turned into something else on its own tile.** The scarf was a mallet, then a hook, then a key before it became a band with a knot and two fringed tails hanging from the MIDDLE; every failure hung the ends off one edge, so the picture had a head and a handle. The satchel was a ladle until its strap curved and its bag gained a flap and a buckle, because a straight handle ending in a bowl is a spoon whatever colour it is. The dungarees were the apron again until they got a leg split and two buttoned braces. Two blocks are two blocks and not boots, so those got a shaft, a cuff, a foot and a sole. Two beige pills read as pebbles, so the clogs got a wooden sole and a rounded toe. A plain trapezoid is a shape rather than a garment, so the apron got two neck straps, a waist tie and a pocket. The cardigan is **open down the middle**, which is the whole of what a cardigan is. And the shorts were one band across the hips, which reads as underwear: they are two short legs with a hem and a split up the middle.

**EVERY PICKER TILE DRAWS THE REAL THING, through `AvatarDraw.icon`.** The steps were four rows reading Scarf, Satchel, None and Dungarees, Apron, None: eleven words and no pictures, on a page whose whole subject is how somebody looks.

- **EVERY ICON IS FITTED, NOT DRAWN TO A BOX.** The piece is painted alone at figure size into one scratch canvas, its painted pixels are measured, and exactly that box is scaled into the tile at 88 percent. That is the bouquet's `fitThumb` rule and it is what makes a trowel, a pair of boots and a whole lavender spike read at one weight; sized by their own boxes the trowel is a speck beside the dungarees. It is also what fixed the FLOWER tiles, which drew at a flat `px * 0.34` and so gave the lavender, which grows upward out of its origin, a quarter of the size the round blooms got.
- **It goes through the very routines that put the piece on the gardener**, so a tile can never show one thing and choosing it do another.
- **COLOURS STAY AS SWATCHES.** Skin and hair colour are squares of the colour, because a swatch already IS a picture of a colour and four faces in four skins say nothing a square of the skin does not. What gets a picture is anything told apart by its SHAPE: the hair styles, the clothes (the body's own silhouette in that hue rather than a square of it), the eight accessories, the eight flowers.
- **THREE ACCESSORIES HAD TO BE REDRAWN, because they leaned on the figure around them to be named.** On its own tile the scarf was a band with one tab hanging off it and read as a **mallet**; the satchel was a straight thin strap ending in a small box and read as a **ladle**, which is the shape of a spoon whatever colour it is; and the dungarees were one rounded panel with two short straps, which was the same picture as the apron in the tile beside it, and a picker may not show the same picture twice.
  - **The scarf took three goes and each failure was the same fault.** Both tails off one side read as a coat HOOK; an outlined ring with the tails off it read as a KEY. All three hung the ends off one edge, so the picture had a head and a handle. It is a band, a knot, and two fringed tails hanging from the MIDDLE now: symmetrical, and a symmetrical thing with fringe on the bottom is a scarf.
  - **The satchel's strap is a CURVE and its bag is large**, with a flap and a buckle. The buckle is what separates a satchel from a lunch box at this size.
  - **The dungarees got a leg split and two buttoned braces.** That is what tells them from an apron, not the colour.
- **`drawFace` was lifted out of `paint`** so a hair tile can draw a real head rather than a coloured shape nobody can name.
- **FOUR ROWS OF PICTURES IS A TALLER STEP THAN FOUR ROWS OF WORDS.** The Carrying step grew about 230px the moment the tiles gained art and ran its Back and Continue off the foot of a 1000px window. The pictures stay and the box around each one is tightened instead, `.av-grid-wear` at 38px icons with 7px padding, which is the cheaper of the two. Checked after at 375: no sideways scroll and tiles 98px.
- **THE FLOWER NOTE'S TEST IS `=== "sprout"`, and it used to be `!== "ring"`.** No species has ever been called `ring`, so the line fired on all eight and told somebody picking a rose that a rose has no ring of petals to sit inside.

- **With a hood on, hair is a FRINGE and little else**, clipped to the face so it can never spill over the petals behind it. The three that were there before are gone: "tucked" read as a headband and "long" as a helmet clamped over the face.
- **The earlier keepsake system is recorded here because the reasoning still holds if it comes back**: one keepsake per species, earned by planting, locked rather than hidden so a tile says which flower opens it, and read from `personal_gratitude_garden` in this browser.

- **Tapping the accessory already on takes it off**, so a slot is never a trap.
- **THE PHONE IS A FLEX COLUMN WITH `order`, NOT `display: block`, and the reason is that the figure and the tabs have to STICK.** In source order the rail comes first, which is right on a laptop where it is a left rail; on a phone the picture belongs on top, and only a flex column lets the two swap without moving them in the DOM. The stage sticks at `top: 54px`, below the corner icons, and the rail directly under it at `calc(54px + var(--av-stage-h))`. Left to scroll, choosing a shoe means scrolling the gardener off the top and back again for every tap, which is what the bouquet's phone layout was rebuilt three times to stop.
- **The Keep bar is fixed to the SCREEN, not to the studio**, which is why the studio may never carry a transform: a transformed ancestor becomes the containing block for `position: fixed` and the bar would land at the foot of the studio instead. Same trap the bouquet's Done bar already carries.
- **The nameplate under the figure is hidden on a phone.** On a laptop it is a caption with the field below it; in the phone's row layout the two sit side by side and it is the same word twice.
- **The house SVG has to be IN the markup.** `swapHomeIcon` in `garden-cursor.js` REPLACES an existing svg inside `#back-to-home` and returns if it finds none, so a text only Home becomes an empty 34px circle on a phone, where the shared rule shrinks the pill to a circle and the word has nowhere to go.
- The phone block is LAST in the stylesheet, like the project's other four, since a later rule beats an earlier one at equal specificity.

## The Guest Book (`guestbook/`)

**A FIFTH PAGE, and the only one on the site that genuinely cannot work without an account.** Everything else here keeps running with no database configured; this one says so in a line and stops, because a guest book with no way to tell one signer from another is not a guest book.

A card is somebody's gardener, the four things they said about themselves, one line in their own words, and the date. **Anybody can READ it. Signing needs an account**, which is what makes one entry belong to one person and lets them come back and change it.

- **THE TABLE HOLDS ALMOST NOTHING: the signer, their note and when.** The name, the gardener and the four answers come from `profiles`, which `garden-account.js` already selects in two places for the friends list. So a card UPDATES when somebody changes their gardener, rather than being a snapshot going quietly stale, and the whole feature costs one small table.
- **ONE PERSON, ONE ENTRY, ENFORCED BY A UNIQUE INDEX** rather than by the page, because anybody can edit the page in their own browser. It is also what the upsert conflicts against, so without it signing twice would leave two cards.
- **THREE WRITE POLICIES, NOT ONE `for all`.** Insert checks the row going IN and update and delete check the row already there, and a single policy cannot say both.
- **`select("*")`, NEVER A LIST OF COLUMNS.** Supabase answers a query naming a missing column with a 400 and an error OBJECT rather than throwing, so on a project where Step 10 has not been run, naming one would empty the result and take every entry down with it.
- **AN EMPTY LIST AND A FAILED QUERY MUST NOT SAY THE SAME SENTENCE, and they did.** `load` set the "not set up yet" message and then `draw` ran with no rows and replaced it with "Nobody has signed it yet", so a project missing the table looked exactly like a project nobody had signed. `draw(quiet)` is the fix. **Anything that reports a state after an error has to know an error happened.**
- **THE MESSAGE NAMES STEP 10 ONLY WHEN THE TABLE IS REALLY MISSING.** A permission refusal gets a different sentence, and the database's own message is always shown rather than a guess about it, which is the rule the comments panel learned the hard way: a message that tells somebody to go and run SQL has to be right, because they will go and run it.
- **PROFILES ARE A SECOND QUERY, not an embedded join.** A PostgREST join would need a foreign key from `guestbook` straight to `profiles`, and this schema points at `auth.users`, so asking for one would be a guess about somebody else's database.
- **A SIGNER WITH NO GARDENER GETS THEIR INITIAL, never a default figure**, which is `avatarFor`'s rule in the friends list: a stock gardener would make everybody who has not built one appear to have made the same person.
- **YOUR OWN ENTRY IS AT THE TOP, not the bottom.** Signing is what you came to do, and a page that grows would put it further away every week.
- **NO USERNAME, NO ENTRY.** A card with nothing under the picture is worse than no card, and the account module already owns the screen that claims a name.
- **THE GUEST BOOK'S LINE IS ITS OWN**, separate from the about-you note that travels with the gardener everywhere. This one was written for this page and the people reading it.
- Step 9 should be run first: without the `look` column every card falls back to an initial, which works and looks like nobody has built a gardener.

## `garden3d/`, a SEPARATE exploration, not part of the site

**Nothing in `garden3d/` is loaded by the four pages, and nothing in the four pages loads it.** It is a spike for a possible thesis direction: the same garden as a cosy low poly, avatar based, isometric 3D space, after Animal Crossing and Cozy Island. **The web version stays exactly as it is.** If that ever stops being true, this note is wrong.

- **It answers ONE question**: at the distance the game would be played at, does each species read as itself? Everything in it exists to test that and nothing else. There is no avatar system, no persistence, no interaction beyond the controls.
- **Three.js r169 is VENDORED** at `garden3d/lib/three.module.min.js`, 687KB, imported as a plain ES module. No build step, no CDN at runtime, which is the same rule the rest of the project follows.
- **No model files, ever.** `flower-kit.js` holds five primitives (petal, stem, spike, disc, and the merge helper) and a parameter row per species. That is what keeps the person's chosen HUE working, exactly as in 2D, and it reuses the hues and petal counts `SPECIES` already carries in `bouquet-sketch.js`.
- **PITCH is the one parameter the 2D version does not have**: how far a petal leans from vertical. Tulip 8 degrees stays a closed cup, daisy 78 is flat, lily 100 is swept back. Pitch does most of the work of telling them apart.
- **THE SILHOUETTE TEST EARNED ITS PLACE IMMEDIATELY.** With colour removed, the daisy and the sunflower were the same shape: a ring of petals with a centre, differing only in size. The same failure the chrysanthemum had in 2D. The fix was not petal count, it was HABIT: the daisy is a clump of three low heads, and the sunflower is one tall stem with a big disc that NODS forward 24 degrees. Nodding is also the hook for the behaviour idea, a head that follows the sun.
- **The growth timings are the web version's, unchanged**: `GROW_RISE` 3400ms, `GROW_OPEN` 1700ms, a cubic ease out on the rise and a smoothstep on the opening, the bloom scaling from 0.18. A flower grows at the same speed in both versions, which is continuity rather than coincidence.
- **All interface is HTML over the canvas**, and that is the architecture the real thing would use: never build a text field in WebGL, since the reflection writing has to stay accessible and keep the project's own type.
- Measured: 60fps at 1400 by 900 with all eight species, fourteen plants and a pond, 704KB on disk including three.js.

**ALL EIGHT ARE IN NOW, and the last three are the ones that taught the most.**

- **RINGS are the second assembly, and the rose and the lotus are one routine with different numbers.** `addRings` builds a bloom as concentric rings of petals whose pitch climbs from nearly closed at the middle to past flat at the outside, each ring turned half a step off the one inside it so petals fall into gaps rather than stacking into columns. That the two hardest blooms came out of one routine is the kit doing its job.
- **A ROSE PETAL IS ALMOST AS WIDE AS IT IS LONG, and getting that wrong is what made the first three attempts a hollyhock.** Narrow petals at climbing pitches spiral upward into a cone of frills. Wide ones overlap sideways and close into a ball. Each ring also sits a little LOWER than the one inside it; stacked at one height the climbing pitches read as a staircase.
- **The rose's outer ring is pushed PAST flat, to 94 degrees**, so the ball sits on a flange of splayed petals. In silhouette a plain ball of petals is a tulip bud drawn rounder, and the flange is what tells the two apart. It is also a spray of two heads, the same habit fix the daisy took.
- **(HISTORY) THE SAKURA WAS A TREE, THEN A STEM FLOWER, AND IS NOW GONE.** It is kept here because the NOTCHED PETAL it forced into the kit is still there and still useful: `petalGeometry` takes `tip: "notch"` alongside round and point. As one blossom on a stem with ordinary petals a sakura is a five petalled pink flower, which is a daisy in another colour, and the cleft tip is what rescued it. The poppy that replaced it needs no such rescue.
- **THE TREE IS GONE FROM BOTH SCENES.** `buildTree` and `TREE` are still in `flower-kit.js` and nothing calls them; they are kept because a canopy is reusable scenery, not because anything depends on them. **Neither scene imports `buildTree` any more**, so do not assume from the export that a tree is on screen.
- **A canopy is many small blobs, all at the SAME detail.** One sphere is a lollipop. Sixteen icosahedra at radius 0.1 to 0.17 give a bumpy edge that reads as blossom. Mixing a detail 0 with a detail 1 put three hard crystals in a canopy of soft ones, which reads as a fault rather than as variety; the depth comes from two tones instead.
- **(HISTORY) THE LOTUS GREW ON WATER, THEN ON A STEM, AND IS NOW GONE**, replaced by the peony. The pond went with it. What the episode proved is worth keeping: **a species that needs its own kind of ground is a rule every other part of the system then has to carry**, and eight species that all grow the same way is worth more than two that are botanically correct.
- **The pads are gone from the plantable path but the routine is worth remembering**: a green disc becomes a lily pad when a wedge is left out of it, a `CylinderGeometry` with a `thetaLength` of 1.83 PI.
- **BOTANICAL HONESTY IS NOT THE POINT, PLANTABILITY IS.** A lotus is aquatic and a cherry blossom grows on a branch, and both were modelled that way first because that is what they are. The cost landed somewhere else: every other part of the system had to learn about ground types, spacing per species, a sapling scale, a pool per slot. Eight species that all grow the same way is worth more than two that are correct.
- **Every petal material is registered with its own lightness offset** (`userData.tint`), so one hue slider moves a rose's five rings together and keeps the depth between them. A single `petalMat` could not have held a bloom built from rings.
- **The silhouette test passes at garden and wide distance with all eight**, and the two new plant types are the easiest of the lot to name: a tree is a tree, and pads are pads.

**THE LOOP IS IN: reflect, choose a spot, watch it grow.** The species test asks whether you can tell them apart; this asks the question that comes after it, whether PLANTING one feels calm. Three things make it a loop rather than a placement tool, and each earned its place.

- **The same three questions and the same weighted vote.** Rating 4, what shaped the day 3, two per keyword hit in the sentence, `chooseSpecies` in `spike.js`. **The sentence is not optional decoration: without it the rating always wins and the second question is a button that changes nothing**, since 4 beats 3 on its own. Verified in the page: Okay plus People alone gives a sakura, and adding "love my family" turns it into a rose.
- **WHERE a thing may grow is ONE RULE now, and that is the whole of what the special cases were worth.** `PLOT` held a row per species: the water for the lotus, open grass for the tree, the bed for the rest, each with its own spacing and its own distance for the avatar to stand back. With every species in the same soil it is one `BED` row. What survives is the part that was always doing the work: a flower needs ROOM, and a refusal says so in words, because a marker that simply will not turn green is a puzzle rather than an answer.
- **The spacing rule used to take the AVERAGE of the two gaps, never the larger**, and that is worth keeping in mind if a species ever needs its own footprint again. A tree asked 1.3 of another tree and a daisy 0.3 of another daisy; taking the larger made a tree demand its own 1.3 from every daisy in the bed beside it, which left the open grass unplantable for the one species that had to go there.
- **THE BED MUST NOT BE FULL.** The two specimen rows filled it exactly, so "pick a spot" became a hunt for the one legal pixel. The bed is deeper now and the rows sit back, leaving a free strip along the front. **A garden with no room in it cannot be planted in, which is obvious in hindsight and was not obvious while the bed was a test rig.**
- **The avatar WALKS there, and stops on the FAR side of the spot from the camera.** Stopping short along the walking line put it between the camera and the flower it had just planted, hiding the one thing the person was waiting to see. It takes the camera's current angle, so this holds at all four turns, and it is pushed out of the pond if the far side of a lotus is water.
- **The flower is created at the CLICK with its birth set in the FUTURE**, `now + travel`, so it waits in the ground until somebody is there to plant it. `growth()` already drew a flower whose moment had not come, so nothing needed to change for that.
- **A loop with no end just stops.** The closing line is timed to the frame the bloom finishes opening, at `born + GROW_RISE`, and says the species and its meaning.
- Measured: 60fps at 1400 by 900 with the plot, the pond, the tree and sixteen plants.
- **What the loop has NOT answered yet**: a tree grows to full height in the same 3.4 seconds as a daisy, which is the web version's timing used where it does not belong.

**THE AVATAR, AND CUSTOMISATION TIED TO REFLECTION (`avatar-kit.js`).** The capsule stand in is gone. The avatar is built the same way the flowers are, from primitives and a parameter row, so **a look is DATA**: a row of numbers survives being saved against an account, sent to a shared garden and read back next year, where a mesh does not.

- **THE WARDROBE IS FILLED BY PLANTING, NOT BY A SHOP.** Every keepsake belongs to one species: plant a daisy and you keep a daisy chain, plant a sunflower and you keep the sun hat. Nothing is bought, nothing is timed and nothing can be missed, which is the difference between a reward and a record. At the end of a month the avatar is wearing an account of what the person noticed. A locked tile says which flower unlocks it, so the wardrobe doubles as a reason to come back without ever nagging.
- **A keepsake is worn straight away ONLY if that slot is empty**, never over something already chosen. A gift that silently takes off what you were wearing is not a gift. Tapping a worn keepsake takes it off, so a slot is never a trap.
- **The keepsakes ARE the flowers.** `buildBloom` was extracted out of `buildFlower` so a daisy in the bed and a daisy on somebody's head are one piece of code. That is the kit paying for itself a second time: the 2D version pays for the same flower maths in seven places, and the obvious way to build a flower crown would have made an eighth.
- **What is worn is the FLOWER, never the HABIT**, and that rule paid for itself twice. While the sakura was a tree, `buildBloom` carried an override giving it a five petalled wearable row rather than putting a small tree on somebody's head; when the species went back to being a stem flower the override simply went. The lotus was carried on its own lily pad, which was the one keepsake that was not simply the flower, and it went with the species: `cupped` is deleted and the peony is carried as a posy through `held`, the routine the lily and the tulip already use.
- **Three slots, head, shoulders and held, so three can be worn at once** and no two keepsakes ever fight for the same place. Eight keepsakes across three slots is a wardrobe; eight in one slot is a list.
- **A BRIM IS MEASURED AGAINST THE HEAD.** The sun hat was drawn at 0.44 against a head of 0.23, which is what a sun hat is, and from the only angle this game has, above, it read as a mushroom and swallowed the shoulders. It is 0.33.
- **The arms exist for the keepsakes, not for the figure**, since three of the eight are carried and a held flower with no hand under it floats beside the body like a bug. They are a SLEEVE and a HAND, not one bare capsule: in the skin tone they read as two pale blocks stuck to a jumper.
- **The eyes are not decoration.** With a blank head there is no telling which way the avatar is facing, so turning to face the camera in the wardrobe, and turning toward a flower after planting, both said nothing at all. They also have to sit BELOW the hairline, or the hair cap swallows them.
- **The wardrobe brings the camera to the avatar AND DROPS ITS PITCH.** Choosing a hat while the wearer is thirty pixels tall across the garden is choosing blind, and the garden is read from above where a head is mostly hair. The angle round the scene never changes, only the target, the width and the height, so it is the same world seen closer rather than a second camera with its own rules.
- **"Unlock everything" is a TEST control and says so on the button.** The spike keeps nothing between reloads, so without it the wardrobe can only be seen by planting eight flowers again. It is not part of the design.
- **A measurement trap worth keeping**: the browser pane throttles `requestAnimationFrame` while it is not painting, so an fps sample taken straight after a tool call reported 12. Taken after a screenshot, which forces a paint, the same scene reports 60. Force a frame before measuring, the same way p5 needs `redraw()` before a pixel sample.

**THE SHARED GARDEN IS A SECOND SCENE, `shared.html` and `shared-scene.js`, AND IT HAS NO AVATARS.** The 2D page is one room a day, keyed on the date, that anybody can plant one flower in with a typed name and a sentence. `garden3d/index.html` is your own plot; this is the day everyone is in.

- **No avatars, and that is the design rather than a saving.** A private plot has one person in it who walks around. A shared day has twenty strangers who were each here for a minute, and twenty avatars standing about in a field is a lobby. What is left of somebody is their flower, which is what the 2D page already says.
- **ONE THING IN THE MIDDLE, AND EVERYONE PLANTS AROUND IT.** A field with no centre reads as a grid of strangers; a circle reads as people who turned up to the same place. It was a cherry tree while the sakura was a species, then briefly a cairn. It is a **WOODEN SIGN CARRYING THE DATE**, and that earns the middle rather than just filling it: **the middle of a shared garden should not be one person's flower**, and this garden IS one day, filling from morning to night and emptying at midnight. The page heading says "Today's garden"; the sign says which today. `buildCairn` is still exported and unused, like `buildTree`.
- **THE RINGS ARE THE DAY.** Slots fill outward in the order people arrived, so the first person of the morning stands nearest the tree and the last stands at the edge, and **the camera widens as the day fills** (`fitted()`): an empty morning is a small garden and a full evening is a wide one. The four rings hold 56 people.
- **EVERYBODY GETS THE SAME AMOUNT OF ROOM, and now nothing has to be bent to give it to them.** This carried two exceptions while the sakura was a tree and the lotus grew on water: a sakura in a ring slot swallowed its neighbours and the landmark in the middle, so it was shrunk to a sapling at 0.58, and a lotus brought a pool of water the size of its own slot. **One person's choice cannot be allowed to take three slots**, which is a rule a shared garden needs and a private plot does not, and with every species a stem flower it needs no code at all. The tree in the middle is `buildTree`, scenery rather than somebody's sakura.
- **The names are HTML tags positioned by projecting each bloom's own world point**, the same rule as every other piece of text here: the project's type, readable by a screen reader, crisp at any distance, and no font texture. **Only the hovered flower's name is shown, plus your own always**, because twenty names at once is a field of labels with a garden somewhere behind it.
- **The card sits BESIDE the flower, on the side away from the middle, and it took two wrong placements to get there.** Anchored above and clamped, it came to rest on the title card in the corner. Flipped below, it covered the very flower it was describing, which is worse. Beside it can do neither, and putting it on the outward side keeps the tree and the early rings visible while one flower's line is read.
- **`growth.js` is a module now, and that is the 2D lesson applied before it cost anything.** The web project carries the growth sequence twice, character for character, with a note saying to edit one and edit the other. There are two scenes here, so the same crack was about to open; `GROW_RISE`, `GROW_OPEN`, the two easings and `growFlower` live in one file that both import. **`growFlower` writes the whole scale**, so a sapling has to be told its size again each frame, which is the cost of that and is worth it.
- **One flower a day, and the button SAYS so rather than disappearing**: a control that vanishes reads as a fault.
- **NOTHING HERE IS NETWORKED.** The day is fourteen seeded entries, invented for the spike, so a shared garden can be looked at while there is nobody to share it with. The real thing keeps the split the 2D page already has: the living room in p5.party, and likes and comments in Supabase. The like button toggles locally only; one like per person stays a database rule, not a page rule.
- Measured: 60fps, and the two pages link to each other.

**THE POPPY AND THE PEONY REPLACE THE SAKURA AND THE LOTUS HERE TOO, AND THE ISLAND GAINED ITS OWN SCENERY.** The 3D spike now carries the web version's eight exactly: tulip, rose, sunflower, poppy, lily, daisy, peony, lavender.

- **THE POPPY IS THE SET'S ONLY OPEN BOWL, AND ITS BLACK EYE IS THE SPECIES.** Six petals where the daisy has twelve, each nearly as wide as it is long. It took two corrections that are worth recording. At pitch 48 those six wide petals overlapped into a continuous flat disc and the flower read as **a dinner plate on a stem**; at 38 they stand as walls, which is what a poppy does and what makes it the only cup in a set of flat rings and recurves. And the eye was a dot at 0.042 against petals of 0.16, invisible from the garden camera: it is 0.07, domed, and LIFTED clear of the cupped petals by a new `centre.y`, because at cup 0.68 the petals rose past a disc sitting on the origin and swallowed it. `stamenTone` is also new, since the kit's default gold stamens filled the black eye back in.
- **THE PEONY IS THE OTHER RINGED BLOOM, so it has to differ from the rose in HABIT as well as size.** The rose is a tight spray of TWO small heads; the peony is ONE big loose dome, five rings wider at every step with the outer two pushed past flat so it spreads into a flange rather than closing into a ball, and paler. It replaced the lotus, which was already the same `addRings` routine, so the kit needed nothing new for it.
- **Checked at the GARDEN's own angle, not a three-quarter view.** A species sheet rendered at the low angle read the poppy as a plate and was wrong about it; at about 42 degrees down, which is what the camera actually does, all eight separate.
- **The keepsakes follow the species**: a Poppy pin at the head and a Peony posy carried. `cupped` is deleted with the lotus.

**THE LIGHT WAS WASHED OUT, AND IT WAS THREE THINGS AT ONCE RATHER THAN A SHORTAGE OF LIGHT.** The hour has not moved; it is the same late afternoon, lit properly.

- **There was no TONE MAPPING at all**, so every value went to the screen raw and the bright half of the picture sat flat against its own ceiling. `setupRenderer` sets ACES at 1.18 exposure, in one place so the two scenes cannot drift.
- **The fill was drowning the key.** A hemisphere light at 1.05 against a sun of 1.55 is most of the light arriving from everywhere, and light from everywhere is exactly what removes form from flat shading, which has nothing but the angle between a face and the key to work with. The ratio went from about 1.5 to 1 up to about 12 to 1.
- **THE AMBIENT IS AN ENVIRONMENT NOW, NOT A HEMISPHERE LIGHT**, and that is what pays for moving every material from Lambert to Standard. A HemisphereLight is two colours blended by how far a normal points up; a real environment carries the sky down one side of a petal and the grass up the other, so a white bloom picks up green from the ground it stands on. `skyEnvironment` GENERATES it, a 32 by 64 gradient through `PMREMGenerator`, so no file is added.
- **The shadow side then went nearly black**, which is a night look rather than a late afternoon one. Hemisphere 0.3 against `environmentIntensity` 0.8 keeps the contrast and puts colour back in the dark half.
- **The fog began at 23 with the camera 16 out**, so the hills it was meant to soften were half dissolved. 30 to 62 leaves it on the rim.
- **Measured after, on the spike's own load** (sixteen plants, the props, the island): 139 draw calls, 18.3k triangles, 0.6ms of CPU per frame against a 16.7ms budget at 60fps. **fps itself cannot be read in the browser pane**, which throttles `requestAnimationFrame` to single figures when it is not painting; time explicit `render()` calls instead.
- **THE FIGURES IN THIS BLOCK WERE THEN SUPERSEDED** by the cute pass below, which lifted the light again and changed the tone mapper. The reasoning holds; the numbers do not.

**THE ISLAND HAS ITS OWN SCENERY, and none of it belongs to a species.** The tree and the pond were built because the sakura needed a canopy and the lotus needed water, so when the species went they were props with no part left to play. `world.js` exports `buildRock`, `buildShrub`, `buildBench`, `buildPath` and `buildCairn`, all from the same primitives the flowers use, all flat shaded, none tied to a flower. **Nothing here has to change the next time the eight do.** The bench is the one prop that is about the subject rather than the scene: a garden you reflect in should have somewhere to do it from.

**NO TWO PLANTS STAND THE SAME WAY, and the size has to go on an INNER group.** `buildFlower` seeded its generators 7 and 11, FIXED, so a row of eight daisies was one daisy drawn eight times and a bed read as a rack. It takes a `seed` now and every caller passes one, so a reload still gives the same garden. `vary()` turns each plant to face anywhere, leans it a few degrees and scales it about seven percent. **The scale cannot go on the returned group**: `growFlower` writes the whole of the outer scale every frame as `(1, up, 1)`, so a per plant scale there is wiped on the first frame of growth and the bed snaps back to uniform the moment anything grows. Rotation is safe, since growth never touches it.

**THE CUTE PASS: SMOOTH, BRIGHT, AND ROUND.** The reference was a storybook illustration of plants on little blocks of earth, and the brief was Animal Crossing rather than the outlined storybook look, so there are no outlines: it is smooth shading, saturated colour and chunky form.

- **"SQUARE" WAS NEVER THE POLYGON COUNT. It was `flatShading: true` on every material**, which draws one normal per triangle so every facet is a hard plane by definition. It is off everywhere now.
- **TURNING IT OFF ON ITS OWN DID ALMOST NOTHING, and that is the trap worth remembering.** Geometry built by hand here is a soup of loose triangles, so `computeVertexNormals` has nothing to average: each triangle owns its three vertices and gets one flat normal, which is what flat shading was doing anyway. `weldSmooth` in `flower-kit.js` welds by position first, at a 0.1mm tolerance, so a vertex gets its neighbours back and the normal becomes the average of every face meeting there. **Anything new that builds geometry from raw positions must go through `fromPositions`, which welds.**
- **THE PETAL WAS A FOLDED STRIP, three vertices across**, so its cup was a literal crease down the middle that no shading could round off. It is an 8 by 4 grid carrying a parabolic cup: 64 triangles a petal against 24. That is the cheapest place in the scene to spend geometry, since the petals are what anybody looks at.
- **`flatShading` IS SAFE TO REMOVE from three's own primitives** (Box, Cylinder, Plane, Sphere) because they already split their vertices per face where an edge should be hard. It is NOT safe on `IcosahedronGeometry`, which three builds non-indexed, so it stays faceted whatever the material says. The rocks, the shrub blobs and the cairn stones are low segment SPHERES now, jittered for the rocks, which is what turned them from broken shards into pebbles.
- **NEUTRAL TONE MAPPING, NOT ACES, and this is most of the palette.** ACES is a film curve that desaturates as it rolls off, which is right for photographic material and quietly greys out exactly the saturated greens and pinks this look is made of. `THREE.NeutralToneMapping` keeps hue and saturation and only compresses the top end, so what is in the palette is what appears. It is guarded with an ACES fallback, being a newer addition to three than the rest of the file.
- **THE ISLAND IS A BLOCK OF EARTH, NOT A DISC**, which is the single thing that makes the reference's little plots read as cute: you can see how thick the ground is. The wall FOLLOWS THE LAND'S OWN RIM rather than being a plain cylinder, because that rim undulates by up to a unit and a cylinder at a fixed height would stand proud on one side and leave a gap on the other. It reads those vertices back out of the geometry, which is why the y and z look swapped where it is built.
- **The light went up again**: exposure 1.15 under the neutral curve, sun 2.3 at a whiter `0xfff0cf`, hemisphere 0.5, `environmentIntensity` 1.05, fog 34 to 70, and the sky and grass pushed toward the reference's saturation. The hour is still afternoon; it is a bright one now.
- **A DUPLICATE `const tri` BLANKED THE WHOLE SCENE**, with a syntax error that my own probe missed because it attached its `error` listener after `await`ing the page load. **Read the console rather than trusting a listener you attached late**, and note that this pane's console buffer SURVIVES navigation, so a fixed error goes on being reported: confirm against a live `import()` instead.

**WEBXR LIGHTING ESTIMATION, `garden3d/xr-light.js`, asked for by the lecturer.** In an `immersive-ar` session the device reads the room through its camera and returns, per frame, nine spherical harmonic coefficients per channel (the ambient light of the room as a low frequency function of direction) and a primary light direction and intensity (the brightest source in it). So a flower on somebody's table picks up the colour of their curtains.

- **IT CANNOT BE THE ONLY LIGHTING, and that decides where it belongs.** It runs ONLY inside an active AR session on supporting hardware, today an ARCore Android phone or a passthrough headset. On a laptop `isSessionSupported` answers false, the button stays hidden and none of it runs. `world.js` still lights the garden for everybody else and the module restores every value on the way out.
- **THE SCENE IS SHRUNK AND PUSHED AWAY ON ENTRY.** The island is about fifteen units across and in AR one unit is one METRE, so entering without scaling drops a fifteen metre garden through the floor and around the user. It becomes a tabletop object a little over a metre wide, 1.5m in front, and the scale, position, sky, fog and environment are all saved and put back when the session ends.
- **The sky, the fog and the generated environment all go OFF in AR.** A painted sky and a fog fading to it would both draw over the room, and the point of the exercise is that the real room supplies the light.
- **The primary light's colour is normalised against its peak channel** and the magnitude handed to `intensity`, or a bright room blows every colour out to white.
- **`setAnimationLoop`, NOT `requestAnimationFrame`.** Inside an XR session the device drives the frames and a plain rAF loop simply stops being called; outside one three uses rAF for it anyway, so nothing changes for anybody else. It is also the only way to get the `XRFrame`, which is what a light estimate is read from.
- **I COULD NOT TEST THIS ON HARDWARE.** The browser pane reports no AR support, so what is verified is that the module loads, the page runs unchanged without it, and the button stays hidden. The estimation path itself needs a real device.

**EVERYTHING IS ROUND NOW, and the facets went both ways, so here is the history in one place so it is not flipped again.** Smooth first, then faceted for the low poly farm reference, and now smooth for good on the lecturer's note. `flatShading` is off everywhere.

- **An icosahedron cannot be smoothed.** three builds `IcosahedronGeometry` non-indexed, so it reads as flat planes whatever the material says. Rocks, shrubs and cairn stones are low segment SPHERES, jittered; that is the only reason they changed shape rather than just shading.
- **`roundedBox` is what every wooden thing uses.** A `BoxGeometry` is six planes meeting at right angles and a right angle catches a hard specular line down every edge. It is a rounded rectangle extruded with a bevel, so all twelve edges come off at once, using `THREE.Shape` and `ExtrudeGeometry`, both core. **It also gives the sign board its two material groups** (caps and rim) where a box needed six materials in a fixed order.
- **`discGeometry` IS A DOME, NOT A DRUM.** It was a cylinder, so a daisy's centre met its own side at a right angle and caught a hard line right in the middle of the picture. A squashed sphere has no edge anywhere. The lavender's buds and the stamen tips were octahedra, which read as crystals, and are spheres.
- **SHADOW QUALITY IS TEXEL DENSITY, not map size.** 2048 over a 14 by 14 box is 146 texels per unit, and most of that box was empty island. 4096 over 11 is 372, and an edge that is resolved can then be softened on purpose rather than by accident. `normalBias` is what keeps that softness off the object casting it, or it creeps up as a grey rind.
- **THREE WOODS, NOT TEN.** Every wooden thing had picked its own brown as it was built, all within a few degrees of each other: close enough to look like a mistake, far enough apart that the bed, fence and bench never matched. One board, one post, one dark trim.

**BORROWING FROM A REALISTIC PACK WITHOUT BECOMING ONE.** A Sketchfab low poly flower pack was offered as reference. It pulls the OPPOSITE way from the four rounds before it: naturalistic proportions, pointed tips, strappy foliage. The decision was to take details and keep the cute clay direction, and to build them rather than download the pack, for three reasons worth restating: no asset files anywhere, every flower generated from a parameter row, and **the planter's chosen hue flowing through all of it, which a model with baked colours cannot do.**

- **FOLIAGE FROM THE GROUND is what stopped them reading as lollipops.** Every flower in that reference has blades rising out of the earth, not just leaves clipped to a stem, and ours had none at all. Two to four long arching blades per plant, under the small stem leaves rather than instead of them. The single biggest gain of the pass.
- **THINNER STEMS THAT LEAN.** 0.012 was about a fifth of a daisy's bloom and read as a dowel with a flower on it, which is much of what "clunky" meant. It is 0.0085, and the per head bend runs wider so a spray crosses itself rather than standing as parallel rods.
- **VEINING, PAINTED IN CODE.** The richness of that reference is mostly texture. It is drawn to a canvas once, the way the wooden sign draws its date, so no file ships. **IT IS A MASK, NOT A COLOUR**: three multiplies `map` by `color`, so a white sheet with darker lines says only WHERE it is darker and lets the chosen hue supply what colour that is. A painted texture would have baked one flower's colour into every flower. It can only ever DARKEN, since white is as bright as a canvas goes, so the base is pure white and the veins are faint over it, averaging about 0.97.
- **THIS NEEDED UVs, which the hand built geometry had never had.** `petalGeometry` emits them with u across the petal and v along it, so vertical bands land as streaks running base to tip, and front and back share them so a marking reads through. `weldSmooth` and `mergeGeometries` both had to learn to carry them, the same lesson as the vertex colours before: **anything added to a vertex has to be taught to both of those or it silently vanishes.** The merge defaults missing UVs to 0,0, which the texture is painted plain at, so a part without its own UVs picks up no marking rather than a stripe.
- **A COLLAR ROUND EACH CENTRE**, which is the reference's trumpet read at our scale. A dome sitting straight on the petals has no join, so the middle of the flower was where the eye found nothing.

**MAKING THE FLOWERS ORGANIC: four things, and the petals were not the problem.** The note was that they still read as clunky. Diagnosed close up, almost none of it was the blooms.

- **THE LEAVES WERE THE LOUDEST FAULT.** Exactly two, exactly opposite, at exactly the same height and the same angle: a bracket, not foliage, and the most mechanical thing on the plant. It is three to five now, each at its own height up the stem, its own size, and turned to its own side, so no plant has a symmetry line through it. **They follow the stem's bend** (`bend * up * up`, since the curve is quadratic) or they hang in the air beside it.
- **A CALYX, the green cup a bloom sits in.** The stem simply vanished into the petals and the head read as pushed on rather than grown. It is part of the GREENS rather than of the bloom, so it stays put while the bloom opens out of it, which is what a real one does, and it is sized from the bloom or the sunflower wears a daisy's.
- **NO TWO PETALS IN A RING ARE THE SAME.** Every petal was one geometry stamped at even angles and the eye finds that repeat immediately. `jit()` varies length, width, curl, pitch and angle by **10 percent**, seeded per flower. Ten and not twenty five because the silhouette test is the question the spike exists to answer: checked after, all eight still read apart at garden distance.
- **A GRADIENT DOWN EACH PETAL, deeper at the base and lighter at the tip**, as a vertex colour rather than a second material, so it is a MULTIPLIER over whatever hue the planter chose and the hue slider still works. A flat petal has no throat.
- **THE PLUMBING THIS NEEDED IS THE PART THAT WILL BITE.** `weldSmooth` and `mergeGeometries` both dropped everything except position and normal, so a colour attribute did not survive either. Both carry it now, and **`mergeGeometries` always emits one**, filled white where a part has none: a stem has no gradient and the leaf merged beside it does, and white is the identity under the multiply. Without that the material could not declare `vertexColors` at all.
- **A NAME COLLISION worth remembering**: `vary()` already existed for whole plant variation, and the petal helper was almost called the same thing, which would have silently replaced it. It is `jit()`.
- **BIGGER HEADS ON SHORTER STEMS**, a fifth up and a tenth down, which is the standard cute caricature. **The scale goes on an INNER group**, because `growFlower` writes the whole of the outer scale every frame and a size put there is wiped on the first frame of growth. It also helps legibility, since the bloom carries the meaning and the stem does not.

**THE PETALS ARE PILLOWS, NOT SHEETS, and the leaves got out of the way.** The reference was clay: thick inflated petals with rounded ends, small tucked leaves, a soft sheen.

- **A thin surface catches light as a thin surface**, however softly it is shaded, so no material could have got there. A petal is a closed lens now, thickest down its middle, tapering to a rounded rim all the way round. Front and back meet exactly at the boundary where the thickness is zero, so it closes with no seam to build, and `weldSmooth` averages the normals across the join so the rim shades as a curve.
- **THE RIM IS ROUND BECAUSE OF THE PROFILE.** Thickness follows `sqrt(1 - (1 - e)^2)`, a semicircle in the distance from the edge, so it arrives at the boundary PERPENDICULAR. A linear taper meets it at an angle and reads as a knife edge, and rounding that properly would have meant a separate rim strip.
- **THICKNESS IS 0.2 OF THE WIDTH AND MUST NOT GO MUCH ABOVE IT.** It was 0.42, judged against the reference's fat single petals, and that forgot the ringed blooms: a peony is 43 petals about 0.05 apart, so inflating each by 0.04 filled every gap and the flower came out **a featureless ball**. What reads as puffy on one big petal welds a ring of them into a sphere.
- **EVERY TIP IS ROUND NOW.** The width profile is evaluated at 0.9 of the way along, so it still narrows toward the tip but stops before zero: the lily still recurves and the tulip is still a closed cup, they just end in a soft cap rather than a spike.
- **LEAVES ARE HALVED AND CAPPED.** They were built from the petal routine at 0.42 of the STEM, so a poppy leaf was longer than several blooms are wide, and the sunflower's stem of 1.02 gave it leaves of 0.27 that read as paddles. They are 0.26 of the stem capped at **0.17**, rounder, and deliberately thinner than a petal: soft clay rather than fully inflated.
- **Petals carry a sheen at roughness 0.55, the green stays matte at 0.78.** A broad highlight rolling across a curve is a large part of what says the thing is solid; a shiny stem just reads as plastic.

**THEN THE FLOWERS GOT WORSE, AND THE FIX WAS SUBTRACTION.** Two passes of trying to look more organic and then more like a low poly asset pack had between them added jitter on every petal, a painted vein texture, a collar round every centre, a calyx, small leaves up the stem AND long blades from the ground, and pillow thickness on all of it. Each was defensible on its own and together they made a bed nobody could look at: the verdict was "it is not better, it became worse". **The reference wins by SUBTRACTING. Its blooms are few large regular petals in flat colour, and everything that is not the flower is quiet.** What follows is what came out, and it should be read as a warning about the next round of additions rather than as a list of settled numbers.

- **`wid` IS A HALF WIDTH, AND MISREADING IT IS WHAT CRUMPLED THE ROSE AND THE PEONY.** `petalGeometry` runs `u` from -1 to 1 and multiplies by `wid`, so a petal is about **2 * wid** across. The ring rows were written to the note "a rose petal is almost as wide as it is long" with `wid` roughly equal to `len`, which made every petal more than twice as wide as it was long. Seven of those on a ring whose widest point sits at radius 0.057 came to nearly **five times** the circumference, so no single petal was ever visible and the bloom read as crumpled foil. At about 0.55 of the length a ring overlaps twice, which is a rose wrapping itself. **Check the overlap arithmetic before adding jitter to hide a problem the numbers are causing.**
- **THE JITTER IS 0.02, DOWN FROM 0.10.** Ten percent of variation on length, width, curl, pitch and angle was put in so a ring would not read as stamped out, and on a daisy's twelve petals it did that. On a bloom of thirty three overlapping petals it destroyed the layers instead. Two percent takes the machined edge off a silhouette and cannot hide a ring.
- **THE RINGED BLOOMS ARE FEWER AND BIGGER.** The rose was five rings and thirty three petals and is four rings and twenty one; the peony was five and forty three and is three and twenty two. **The rose needs FOUR rings and the peony three, and the reason is the PITCH STEP rather than the count.** At three rings the rose stepped 18, 54, 96, and a 36 degree jump leaves a gap the next ring out cannot fill, so it came out as three flat tiers with a star on top, which is a pagoda. A rose's signature is that no one petal is fully visible, and that needs the rings close enough in pitch to bury each other.
- **THE HEART OF A RINGED BLOOM IS A CONE, NOT A SMALL FLAT RING.** At cup 0.62 the rose's inner four lay open and the middle of the flower was a hole with a star round it. At 0.84 they wrap into each other and it has a centre you cannot see into. The peony's is 0.72, looser on purpose, since its paler knot is meant to be seen.
- **RING PETALS ARE THINNER THAN SINGLE RING ONES**, `thick: 0.1` against the 0.2 default. The pillow is what stops a daisy's twelve petals reading as paper, but a ring petal passes through two or three others and every crossing of a thick one is a hard crease.
- **THE VEIN TEXTURE IS GONE.** It was a white canvas with eleven faint darker bands used as a mask, so the planter's hue still came through, and close up it did look like a petal. At the distance this is played at, eleven lines on a petal a few dozen pixels across is noise, and eight species of it is a bed that will not sit still. What is left is the base to tip vertex shade in `petalGeometry`, which says where the throat is and nothing else. `petalGeometry` still emits UVs: they cost almost nothing and a future marking, one per species rather than one for all eight, would need them.
- **THE COLLAR TORUS ROUND EVERY CENTRE IS GONE, and it was the worst of the additions.** It was meant to give the disc a rim to sit in. At garden distance a ring a shade darker than the disc, drawn round its widest part, does not read as a rim: it reads as a **dark tyre** laid on the flower, and on the daisy and the sunflower it was the first thing the eye found. The disc is a squashed sphere and already meets the petals on a curve.
- **ONE KIND OF GREEN PER PLANT.** There were two sets, small round leaves clipped up the stem and long blades from the base, so a plant carried three greens at three sizes pointing in seven directions. The reference's carry one: a few long narrow blades out of the ground, tapering to a point, and nothing on the stem. The stem leaves are deleted.
- **A BLADE MAY NOT REACH THE BLOOM, and that is a rule rather than a taste.** They were first written at up to 1.04 of the stem leaning only 10 to 26 degrees off vertical, which on a tall plant looked right and on a short one was a disaster: the daisy's heads sit at 0.27 and its blades stood 0.28 straight up around them, so the flower was **inside a cage of its own foliage and rendered in its shadow**. They are 0.48 to 0.76 of the stem at 22 to 42 degrees, which is a skirt under the head. They are also fanned by index rather than turned at random, so a clump reads as one plant's foliage.
- **THE CALYX SITS UNDER THE BLOOM, NOT IN IT.** At 0.42 of the petal length centred at `h - 0.3R` its mouth finished ABOVE the bloom's origin, so on anything that opens flat it came through the middle of the flower as a green saucer: on the lily it was the largest thing in the close up. It is 0.3 of the petal length with its mouth a hair below the origin.
- **THE POPPY CLOSED INTO A BALL and it is what `cup` does, not what `pitch` does.** Opening it by pitch alone failed twice: `cup` bends a petal UPWARD along its length, and these are long enough to reach the middle once tilted, so at pitch 56 with cup 0.44 the walls still met over the top and the poppy became a third round pink bloom beside the rose and the peony, with its one naming feature hidden. 68 with cup 0.26 is the bowl.
- **The sunflower's rays reach PAST the disc**, 0.2 against a disc radius of 0.12. At 0.16 it was mostly brown plate with a fringe round it.

**`species.html` AND `species.js` ARE THE SHEET, and they exist because six changes had landed at once and were being judged from one screenshot of the whole bed.** All eight side by side, at the distance the garden is read at and close enough to see what a head is made of, against the scene's own light. `?ids=rose,peony` narrows it, since eight columns is the right view for judging the SET and far too small for judging one bloom. It is not part of either scene and nothing imports it.

- **ONE renderer tiled with the scissor test**, not one canvas per tile: sixteen canvases is sixteen WebGL contexts and browsers cap around there.
- **It had three bugs of its own before it could be trusted, and all three looked like flower bugs.** `setSize(w, h, false)` leaves the element with no CSS width, so it lays out at its backing store size and the whole sheet renders at twice the size it is measured at. A ground circle of radius 40 with the species spaced six apart left the last two standing on the clear colour with no ground and no shadow, which read as those species being differently lit. And **forcing `receiveShadow` on every mesh made every bloom read as though it were in shade**: a petal is a thin double sided sheet, so with receive on it shadows its own back face. The kit sets cast on and receive off for that reason and the garden was right all along. **A tool built to judge the thing can be the thing that is wrong.**

**EVERY COLOUR IN `garden3d/` WAS WRONG, AND IT IS ONE ARGUMENT.** `Color.setHex` and `Color.setStyle` default their input to sRGB; **`Color.setHSL` defaults to the WORKING space**, which three sets to `srgb-linear`. So every HSL in this folder was being read as a linear value and converted up on output: `setHSL(356/360, 0.58, 0.58)` produced **#ea9da4**, a pale washed pink, where the web version's own `hsl(356,58%,58%)` is **#d2565e**. Measured against the 2D's drawing of the same flower, the 3D poppy's petals came out **17 points of saturation low**. It is not only the flowers: the grass, the sky, the three woods, the stone and the avatar all go through the same helper, which is most of what "washed out" and "out of place" were.

- **THE LIGHTING HAD QUIETLY BEEN TUNED TO COMPENSATE, so correcting the colours made the scene dark and both had to move together.** With the colours right the same petals measured lightness 37 against the 2D's 50. Exposure went 1.15 to **1.42**, the sun 2.3 to **3.0**, the hemisphere 0.5 to **0.62**, the rim 0.5 to **0.62** and `environmentIntensity` 1.05 to **1.22**, swept against the 2D drawing rather than picked. Measured after: **hue 358, saturation 63, lightness 49** against the drawing's 356, 57, 50. Saturation sits a little high on purpose, since a lit surface carries highlights a flat fill does not.
- **The diagnosis took four wrong guesses first, and each was eliminated by measurement rather than by looking**: the environment, the hemisphere light, the exposure, the tone mapper, the material's roughness and its `envMapIntensity` were all tried and none of them moved saturation more than two points. What settled it was reading `material.color.getHexString()` back and comparing it to what `hsl()` means in a browser. **When a colour is wrong, check what the colour IS before touching the light on it.**
- **`offsetHSL` at `world.js:254` is left alone.** It shifts an existing colour rather than authoring one, so it operates in the working space by design.

**THE FLOWERS ARE BEING REBUILT FROM THE 2D DRAWING FUNCTIONS, SPECIES BY SPECIES.** The kit was built from botany and a silhouette test, and the eight it produced are not the eight the web version draws. Checked against `speciesPetalCount` and the `draw*Bloom` functions:

| | the 2D draws | the 3D built |
|---|---|---|
| daisy | 16 petals, ONE head, a fixed gold centre | 12 petals, a clump of THREE heads |
| poppy | **8**, two layers of four, on and off the axes | **6**, one ring |
| peony | 10 outer alternating two lengths and tones, 6 inner, a small warm centre | 3 rings of 5/8/9, no centre at all |
| tulip | ONE connected shape, a back silhouette and a front petal | 6 separate petals in a cup |
| sunflower | a disc of **1.35 R**, wider than the petals are long | a disc of 0.12 against petals of 0.2 |
| rose | bezier petals in a spiral, ONE head | 4 rings, 21 petals, a spray of TWO heads |

A daisy with twelve petals and three heads is a different flower wearing the same name, and at garden distance that reads as wrong without being nameable. **The invented habits are going**: one bloom on one stem, as the 2D has it.

- **`sp.R` IS THE 2D DRAWING'S OWN R.** When a species carries one, every length in its rows is a multiple of it, written exactly as the web version writes them (`R * 0.675`, `R * 1.05`), so the two can be read side by side and a ratio cannot be mistranscribed. A species without an `R` is in absolute units and is untouched, which is what lets this be done one species at a time.
- **`tip: "ellipse"` is the profile most of the 2D actually uses.** Those petals are a p5 `ellipse()`, and an ellipse's width profile is `sqrt(4t(1-t))`, not a sine: at a quarter of the way along it is 0.87 of full width where a sine is 0.71. It needs no `TIPCUT`, an ellipse already ending with a vertical tangent.
- **`wid` IS A HALF WIDTH and a p5 `ellipse()` takes DIAMETERS**, so a 2D full width of `R * 0.675` is written `wid: 0.3375`. This is the same trap that crumpled the rose and the peony a session ago, from the other direction.
- **A ring may carry its own `sat` as well as its own `light`**, because the 2D rows do: the poppy's deep four are drawn at `sat * 1.05` against the bright four's plain `sat`.
- **A VERTEX SHADE MAY ONLY DARKEN, NEVER LIGHTEN.** It ran 0.84 to **1.14**, and a multiplier above one pushes a colour toward white, which desaturates it. It is 0.80 to 1.00, so the species' declared colour IS the colour of the brightest part of the petal. Same rule the vein texture mask followed.
- **`COLS` is 6, not 4.** Five points across a petal renders an elliptical end as a blunt polygon, which is visible the moment the outline is put beside the drawing it copies.

**THE POPPY IS THE FIRST ONE DONE, transcribed rather than designed.** Eight petals in two layers of four, `addRings` supplying the 45 degree offset for free since it already turns an odd ring by half a step and half of four is 45. The near black eye is the 2D's `fill(hue, 34, 13)`, with its three ribs and its six dots.

- **PITCH AND CUP ARE THE ONLY THINGS NOT IN THE 2D**, and they cannot be avoided: a flat drawing says nothing about either, and at pitch 90 with no cup this is a dinner plate seen from a camera 42 degrees up. The deep four lie flatter and lower and the bright four stand over them, which is the 3D reading of the 2D's draw order.
- **A CENTRE IS MATTE, ROUGHNESS 0.95, against the petals' 0.55.** The eye came out mid brown and the cause was the sheen rather than the colour: a glossy dome rolls a broad highlight straight across the one feature that names the species.
- **`discGeometry`'s HALF HEIGHT IS `h`, NOT `h / 2`.** It builds a sphere of radius r and scales y by `h / r`, so its extent is plus and minus h. Reading it as half put all three ribs inside the eye, where they rendered perfectly and could not be seen.
- **The dots sit on the PETALS, not on the eye**, at 0.2875 against the eye's own 0.21, which is what the 2D draws, so their height has to clear the petal surface at that radius or they are buried in it.

**THE SHEET SHOWS THE 2D DRAWING IN A THIRD ROW, drawn by the web version's own code.** `species.html` loads `bouquet/bouquet-sketch.js` and calls its global `drawSpeciesBloom(ctx, species, R, hue, sat, light)`, which takes a raw Canvas 2D context and needs no p5. `boot()` returns immediately when `#bqBuilder` is absent, the same guard that lets the landing page load that file. So "is this a 3D version of our 2D flower" is a question the sheet ANSWERS rather than one anybody has to hold in their head, and it cannot drift from what the site draws.

- **`preserveDrawingBuffer: true` on the sheet's renderer**, so it can be measured and not only looked at. Without it the WebGL canvas reads back empty once the frame is composited and a pixel sample reports nothing, which looks exactly like a render that failed.
- **`window.__sheet` hands out the scene, the renderer and `draw`**, so a lighting or material change can be swept against the drawing beside it without a file edit per experiment. That is how the four wrong guesses above were eliminated in one pass.

**THE PIXEL EXPERIMENT, on a button rather than as a decision.** It is OFF by default now: `PIXEL_SCALE` is 1 in `world.js` and the spike calls `setPixelScale` at boot, because the module default and the button's starting index are two different things and letting them disagree left the canvas low resolution with the button claiming otherwise. The question was whether going pixel art like Stardew would be better and easier. It is on `PIXEL_SCALE`, cycled by the Pixels button in the spike, and it is forty lines that can be deleted in one.

- **THE PIXEL LOOK IS A SIZE, NOT A SHADER.** `sizeRenderer` sets the canvas's BACKING STORE to the real size divided by the scale and lets CSS stretch that small image over the full element with `image-rendering: pixelated`. So the scene is genuinely rendered at a low resolution and blown up, the way a pixel game is, rather than being a filter over a sharp render. At scale 4 a 888 by 987 element is drawn at 222 by 247.
- **A RENDER TARGET AND A BLIT SHADER IS THE OBVIOUS WAY AND IT IS WORSE HERE.** Tone mapping and the sRGB conversion are applied by three when it draws to the CANVAS, so rendering to a target and copying it across means doing that conversion twice or not at all, and both look wrong. Sizing the canvas changes nothing about how a frame is produced, only how big it is. It also costs LESS to run: a quarter scale frame is a sixteenth of the pixels.
- **THE FINDING: it flatters the world and costs the FLOWERS.** Close up the blooms read beautifully, crisp pixel edges on clean colour. At the garden camera a bloom is about 40 screen pixels, which at scale 4 is **ten pixels across**, and ten pixels is not enough for a generated bloom to keep its species. Stardew's flowers are that size too and they work because they are DRAWN for that grid; downsampling a 3D bloom gets the texture of pixel art without its legibility.
- **2 IS THE SETTLED SCALE, compared side by side at the garden camera** by running two live copies of the page stacked in iframes, which is the only way to judge it without remembering the other one. At 2 every bloom keeps its shape and the fence rails and path stones hold; at 3 the lavender spike and the daisy go mushy, the rails break up and neighbouring blooms begin merging. 4 and 6 stay on the button to see the look pushed, not to use.
- **Which is the honest answer to "easier".** A pixel garden needs art authored for the pixel grid, roughly a hundred sprites across eight species, three growth stages, tiles, props and an avatar, plus indexed palettes to keep the planter's chosen hue working. That is not easier, it is differently hard, and it trades a generative system for an illustration one.

**TWO SHADING LANGUAGES ON PURPOSE: FACETED SCENERY, SMOOTH FLOWERS.** The reference for this pass was a low poly farm scene, and the thing to notice about it is that it is NOT uniformly smooth: its trees and rocks are hard edged planes while its characters are soft blobs. That mix is deliberate here too.

- **`flatShading: true` is back on every material in `world.js`**, which is all scenery and terrain, and stays OFF in `flower-kit.js` and `avatar-kit.js`. So the crisp chunky scenery and the rounded petals from the previous pass both survive. **If a new material is added, the file it lives in decides which language it speaks.**
- **The rocks are faceted icosahedra again**, jittered so no two are the same lump, and TERRACOTTA rather than grey: grey stone reads as a quarry and pulls the whole palette cold. `stoneMat` takes a `warm` flag and the shrubs went back to icosahedra with it.
- **THE LAND IS NEARLY FLAT NOW, a tenth of its old amplitude.** The reference's field is one clean plane of lime with the scenery standing on it, and rolling ground fights that: every dip put a gradient across ground that wants to read as a single colour. The island and its soil edge stay, so there is still a horizon and still somewhere the garden ends.

**THE PLANTING IS A RAISED BED, NOT A PAINTED RECTANGLE.** It was a flat slab: a brown rectangle lying on grass with no thickness and no edge.

- **`buildRaisedBed` makes a box out of BOARDS, and being able to see the boards is the whole of it.** Every wall is two stacked planks with a gap between them rather than one tall panel, there is a post at each corner, and the soil is sunk 5cm below the rim so the boards contain it.
- **It returns its soil mesh and its top height**, because the sketch raycasts that mesh to decide where a flower may go and plants at that height. `bed` in `spike.js` is now that soil mesh, so every existing rule about the bed still reads correctly.
- **`buildFence` runs along the BACK only.** Fencing two sides, as the reference does, boxes the planting in from this camera and puts rails across the flowers.

**THE PUMP IS THE ONLY SATURATED ACCENT, and that is why the eye lands on the bed.** In a green and brown picture one red object does all the directing, so nothing else should take that job. `buildPump` and `buildBucket` stand at the near end of the bed; at the far end the bed hid everything but the handle.

**`buildConeTree` RINGS BOTH SCENES.** Three stacked cones on a short trunk, each narrower and a shade lighter, at seven radial segments so the facets are big enough to read as planes. **The tiers are what make it a tree rather than a bush**: one cone is a party hat, and the step between them is what says branches. They sit outside the planting circle in both scenes, so nothing anybody grows is ever behind one.

**THE LOOK: A COSY ISLAND, LATE AFTERNOON, AND A SLOWER FLOWER.** `world.js` holds the light, the sky, the ground and the life, and both scenes call `dressScene`, for the same reason `growth.js` exists: two copies of a look drift inside a session.

- **A FLOWER TAKES AS LONG AS ITS SIZE SAYS IT SHOULD.** `SPEED` is 2.6 against the web version's pace and `PACE` is each species against the others, multiplied rather than replaced so the SHAPE of the 2D sequence is kept and only its length changes. Measured: daisy 7.1s, lily 8.8s, sunflower 11.1s, sakura 16.8s. Watching a tree reach full height in the time a daisy takes was the single thing that most said "animation". **This deliberately breaks the match with the web version's 3400ms**, which only matters if the two are ever shown side by side.
- **THE COEFFICIENT IS NOT THE OVERSHOOT.** The bloom now settles rather than stopping dead, through a back-out ease. At 0.3 the peak measured **1.002**, two parts in a thousand and invisible; at 1.2 it is **1.053**, which reads as a bloom settling. Measure the peak, never read it off the constant.
- **AN ISLAND, NOT A PLAIN, and this was the fix for the whole look.** At this camera angle a ground plane that runs past the frame fills every pixel, so the graded sky was never once on screen and the hills read as slabs lying on a lawn. A finite island has an EDGE and past the edge is sky. It is also the reference the direction came from, which the first attempt had quietly dropped in favour of a field. The island is **1.7 times the plot**: at 2.1 it was 18 units across against a frame that sees about 15, and it still filled everything.
- **The hills sit ON THE RIM and they are small.** Mounds at two thirds of the island turned the whole thing into a crater with a garden at the bottom of it.
- **The camera pitch is 0.72, and it is a compromise measured both ways.** At the old 0.82 there is no horizon in frame at all. At 0.62 the sky and the far rim are both visible, but a daisy and a sunflower are flat faced blooms and at that angle they read as thin ellipses. 0.72 keeps the horizon and keeps the faces.
- **The fog starts BEYOND the garden.** The camera stands sixteen units out, so a near plane of 16 laid haze over the flowers themselves and washed the whole scene grey. It is 23 to 41, which leaves it on the rim and the hills where it belongs.
- **The land's displacement has to be SHALLOW.** Every facet it tilts turns away from a low sun, so a landscape that looks gentle from above goes muddy at this angle. Half the amplitude over twice the wavelength.
- **The plot's grass is the SAME tone as the land around it.** A lighter disc reads as pasted on; what marks the garden is what is planted on it.
- **Tufts are what stop the ground reading as painted lino**: three flat blades each, ninety of them, merged into one mesh so they cost one draw call.
- **The life follows `garden-life.js`'s rules rather than reinventing them**: motes drifting slowly upward, three butterflies on two sines of unrelated periods whose wings never shut completely, and one skein of birds that crosses for thirty seconds and then leaves the sky alone.
- **The music is the project's own engine**, `../garden-music.js` with `data-mood`, calm on the plot and bright on the shared day. It builds its own button at top right, so the legend card moved down to 70 to clear it.
- **A silent no-op worth remembering**: a scripted replace whose anchor no longer matches changes nothing and still reports success. The camera width edit did exactly that and the view stayed where it was through a whole round of looking. **Check the value in the file afterwards, not the script's exit.**

## Conventions

- Indentation is inconsistent (the shared sketch is largely unindented at top level). Match the surrounding block rather than reformatting; whole-file reformatting would bury real diffs.
- Colors are HSL throughout the sketches. Flowers carry `hue` (user-chosen), plus `sat`/`light` from `defaultSat(species)`/`defaultLight(species)`. Petal shape ratios live in `speciesShapeCfg()`.
- p5 sketches use `angleMode(DEGREES)` and `noiseSeed(9999)`; keep deterministic seeding when adding generative detail.
- The vendored `*-p5.min.js` and `*-p5.party.js` are minified third-party bundles, never edit them.
