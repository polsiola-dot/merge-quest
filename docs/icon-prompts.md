# Icon prompts (Gemini image generation)

Every icon in the game, as **icon sheets**: one image holds 9 icons in a 3×3 grid.
Generating a set together keeps the style, outline and lighting consistent, and
`tools/cut-art.py` already splits sheets into separate icons automatically.
Character prompts are in `character-pose-prompts.md`, backgrounds in
`background-prompts.md`.

## How to use these with Gemini
1. **Start the chat with references:** attach a screenshot of the home screen and one character image, then send the **Style block**. Send the sheets one at a time in the same chat.
2. **One sheet per message**, square 1:1. If one icon comes out wrong, reply: "Same sheet, keep everything else identical, redraw only the [top-middle] icon as …".
3. **Background key colour:** each sheet names one. Use **magenta #FF00FF** unless the sheet contains pink, purple or magenta icons; those sheets use **lime green #00FF00**.
4. **Spacing matters:** the icons must not touch each other or the edges, or the cutter can't separate them.
5. **No text inside any icon** (numbers like "+3" are the one exception, and only where the prompt asks).
6. Check the commercial-use terms (and any visible watermark) before the store release.

## Style block (send first, and paste into a prompt if results drift)
> Style for every icon in this chat: glossy 3D casual mobile-game icons that match the attached game art. Chunky, rounded, simple shapes that stay readable when shown tiny (32 pixels). A thick dark outline in a deeper shade of each icon's own colour, a strong soft highlight from the top left, a small soft shadow inside the shape at the bottom, saturated candy colours, cheerful and friendly. Front view or a slight 3/4 view, each icon centred in its own cell and roughly the same size. No text, no letters, no labels, no drop shadow onto the background, no scenery.

## Sheet layout (included in every prompt)
> Layout: a square 1:1 sheet with a solid flat [KEY] background, 9 separate icons in a 3×3 grid, each in its own cell with generous empty space around it, none touching each other or the image edges.

---

## Sheet 1: HUD and currency (key: magenta #FF00FF)
> [Style block] [Layout, KEY = magenta #FF00FF] Icons, left to right, top to bottom:
> 1. a shiny gold coin, slightly tilted, with an embossed rim and a simple star pressed into the middle;
> 2. a plump gold star with rounded points;
> 3. an empty star slot: the same star shape as a dark navy hollow with a soft inner shadow (for a star not yet earned);
> 4. an orange-red flame with a yellow core, lively and friendly (the win-streak fire);
> 5. a thick golden infinity symbol, like a twisted ribbon;
> 6. a gold trophy cup with two handles on a small base;
> 7. a purple settings cog with a white highlight;
> 8. a little cottage with a red roof, a door and a round window (the home button);
> 9. a small round gold "plus" button with a raised white plus sign.

Files: `coin`, `star`, `star-empty`, `streak`, `infinity`, `trophy`, `gear`, `home`, `plus`

## Sheet 2: Menus and rewards (key: lime green #00FF00, because of the purple book)
> [Style block] [Layout, KEY = lime green #00FF00] Icons, left to right, top to bottom:
> 1. a rolled-out treasure map with a dotted path and a red X;
> 2. a desk calendar page with red binding rings on top and a big green tick on the page;
> 3. a gold medal on a blue and red ribbon;
> 4. a bar chart of three rounded bars in orange, gold and sky blue;
> 5. a cheerful shop: a small market stall with a striped pink-and-white awning;
> 6. a purple storybook with a white question mark on the cover (help);
> 7. a closed wooden treasure chest with gold bands and a keyhole;
> 8. an open treasure chest overflowing with gold coins and sparkles;
> 9. a navy graduation cap with a gold tassel.

Files: `map`, `daily`, `medal`, `scores`, `shop`, `help`, `chest`, `chest-open`, `grad`

## Sheet 3: Power-ups and boosters (key: magenta #FF00FF)
> [Style block] [Layout, KEY = magenta #FF00FF] Icons, left to right, top to bottom:
> 1. a chunky cartoon wooden mallet with a steel head (Hammer);
> 2. two curved arrows, blue and orange, swapping places in a circle (Swap);
> 3. a thick turquoise arrow curving back to the left (Undo);
> 4. a bright green round badge with a white "+3" on it (Extra shots: the only text allowed);
> 5. a rounded square tile with a rainbow gradient and a white star in the middle (Wild Tile);
> 6. a small cute cast-iron heater with a warm glowing orange flame window and little heat waves (Heater, melts ice);
> 7. two vertical arrows, one up and one down, side by side, purple and gold (Switch the next tile);
> 8. a round circular arrow, teal, going clockwise (Restart);
> 9. a red-and-white archery target with a small arrow in the bullseye (Goal).

Files: `hammer`, `swap`, `undo`, `shots`, `wild`, `heater`, `switch`, `restart`, `goal`

## Sheet 4: Board, difficulty and status (key: magenta #FF00FF)
> [Style block] [Layout, KEY = magenta #FF00FF] Icons, left to right, top to bottom:
> 1. a fierce red-orange flame badge in a rounded shield, with angry eyebrow shapes in the flame (Hard level);
> 2. a cute cartoon skull, white with big dark eye holes, in a small dark-purple shield (Super Hard level), friendly rather than scary;
> 3. a rounded grey stone block with a couple of cracks (stone blockers);
> 4. a pale-blue ice cube with frost and a snowflake inside (frozen blocks);
> 5. a six-armed snowflake, icy blue and white (snowfall);
> 6. a yellow-orange comic "pow" burst star (combos);
> 7. a gold padlock, closed;
> 8. a round green badge with a white check mark;
> 9. a round red "no entry" badge with a white bar (helpers off).

Files: `hard`, `super-hard`, `stone`, `ice`, `snow`, `combo`, `lock`, `check`, `no`

## Sheet 5: Settings and buttons (key: magenta #FF00FF)
> [Style block] [Layout, KEY = magenta #FF00FF] Icons, left to right, top to bottom:
> 1. a pair of joined music notes in gold (Music);
> 2. a white speaker with blue sound waves (Sound on);
> 3. the same speaker with a small red cross instead of waves (Sound off);
> 4. three gold four-pointed sparkles of different sizes (Motion / animations);
> 5. a round red button with a white X (Close);
> 6. a round purple button with a white left-pointing arrow (Back);
> 7. a round blue button with a white question mark (How to play);
> 8. a cartoon pointing finger tapping, with two small tap lines (tap here hint);
> 9. a round orange button with a white play triangle (Play).

Files: `music`, `sound`, `sound-off`, `motion`, `close`, `back`, `question`, `tap`, `play`

## Sheet 6: Shop cosmetics (key: lime green #00FF00, because of the hearts and confetti)
> [Style block] [Layout, KEY = lime green #00FF00] Icons, left to right, top to bottom:
> 1. a small blue jelly block with a cute smiling face (Tile Buddies faces);
> 2. a cluster of three glossy soap bubbles (Bubbles merge effect);
> 3. a burst of small gold stars (Stars merge effect);
> 4. two glossy pink hearts (Hearts merge effect);
> 5. a party popper shooting colourful confetti (Confetti merge effect);
> 6. a short sparkling trail of white and gold glitter (Sparkle trail);
> 7. a small comet with a glowing orange-yellow tail (Comet trail);
> 8. a short curved rainbow ribbon (Rainbow trail);
> 9. an artist's paint palette with five colour blobs (Board skins).

Files: `faces`, `fx-bubbles`, `fx-stars`, `fx-hearts`, `fx-confetti`, `trail-sparkle`, `trail-comet`, `trail-rainbow`, `skins`

## Sheet 7: Store items for later (key: magenta #FF00FF)
For in-app purchases and rewarded ads when we get to the store release.
> [Style block] [Layout, KEY = magenta #FF00FF] Icons, left to right, top to bottom:
> 1. a small stack of 3 gold coins;
> 2. a tall stack of gold coins;
> 3. a pile of gold coins;
> 4. a brown sack overflowing with gold coins;
> 5. a big open treasure chest piled high with gold coins and gems;
> 6. a gift box with a purple ribbon (daily gift / bonus);
> 7. a small play-button screen with a gold coin beside it (watch an ad for coins);
> 8. a crossed-out TV screen badge (remove ads);
> 9. a gold crown with a red gem (premium / VIP).

Files: `coins-1` … `coins-5`, `gift`, `ad-reward`, `no-ads`, `vip`

---

## Where each icon goes
| Sheet | Replaces |
| --- | --- |
| 1 | coin and star counters, streak, ∞ counter, best score, settings, home button, "+" earn-coins button |
| 2 | Levels map, Daily Challenge, Milestones, Scores, Shop, Help, level-map chests and graduation level |
| 3 | Hammer, Swap, Undo, pre-level boosters (+3 shots, Wild Tile, Heater), Switch, Restart, Goal button |
| 4 | Hard / Super Hard badges, goal icons for stones, ice and snow, combos, locks, ticks, "helpers off" |
| 5 | Settings switches, close / back / help buttons, tap hints, Play |
| 6 | Shop's Style tab and the Skins tab |
| 7 | future coin packs, gifts, ads and premium |

## What to send me
- The sheets as they come out (PNG or JPG), named `sheet1.png` … `sheet7.png`. I'll cut them into separate icons, check the edges and wire them in.
- The icons are read **left to right, top to bottom**, so keep that order. If Gemini shuffles them, tell me which is which.
- Square sheets around 1024×1024 are plenty: each icon ends up about 256 px, which is sharp at every size the game uses.
