# Background art prompts (Gemini image generation)

Prompts for every background image in the game, written for Gemini image
generation (the Gemini app or Google AI Studio). The character, logo, icon and
button prompts are in `art-prompts.md`.

## How to use these with Gemini
1. **Start each session with a reference image.** Attach a screenshot of the current home screen (or your mockup) and send the **Style block** below, then send the asset prompts one at a time in the same chat.
2. **Paste the style block into every prompt** if results start drifting. Gemini follows a style more reliably when it's restated than when it has to remember it.
3. **Aspect ratio:** say it in the prompt ("portrait 9:16"). 9:16 is the tallest Gemini offers; the game stretches the sky and grass to fit taller phones.
4. **No real transparency.** Gemini can't make see-through backgrounds, so separate pieces use a flat **key colour** that you remove afterwards (remove.bg, Photopea's Magic Wand, or Canva's background remover). Each prompt names a key colour that doesn't appear in that object.
5. **Fixing one detail:** Gemini is good at edits. Reply with things like "same image, but make the castle flag red" instead of regenerating.
6. **Watermarks and rights:** I believe images from the Gemini app carry a small visible sparkle mark on most plans, while Google AI Studio doesn't add a visible one. Check which applies to you, and check the commercial-use terms before the store release.
7. Save finals as **PNG** (pieces) or **WebP/JPG** (full backgrounds), and keep the originals.

## Style block
> Style reference: the attached image. Bright, glossy 3D casual mobile-game art like a polished merge or match-3 game: soft rounded shapes, clean darker-shade outlines, strong soft highlight from the top left, gentle bottom shadows, saturated candy colours, sunny and cheerful, storybook fantasy kingdom. Clean edges, no noise or grain, no text, no letters, no logos, no characters, no UI.

---

## 1. Home screen

### 1A. Full background (one image)
Use this if you want one painted image instead of layers.

> [Style block] Full-screen mobile game background, portrait 9:16. A bright sunny sky, deep blue at the top fading to pale blue near the horizon, with a few soft rounded white clouds. A soft glow of sunlight behind the centre. Floating grassy islands with brown rocky undersides: on the left, a small island with a slim stone tower with a blue cone roof and two little pine trees; on the right, a larger island with a cream castle with three purple cone roofs and a small red flag; a tiny third island with a cloud far behind in the middle. The bottom half is rolling bright-green hills with a light sandy path winding toward the viewer, a few rounded pine trees at the sides and tiny pink and white flowers. Composition: keep the top 30% mostly open sky (a logo goes there), the middle 25% open around the centre (characters stand there), and the bottom 40% calm, simple grass (buttons go there). Nothing important near the left and right edges.

### 1B. Layered version (recommended)
Generate each piece separately on its key colour, then remove the key colour. The game layers them from back to front in this order.

**1. Sky** (no key colour needed)
> [Style block] Portrait 9:16 sky only: smooth gradient from deep sky blue at the top to pale warm blue near the bottom, with a very soft sunlit glow in the centre. No clouds, no land, nothing else. Very smooth, no banding.

**2. Cloud set** (key colour: flat magenta #FF00FF)
> [Style block] A sheet of 6 separate fluffy cartoon clouds on a solid flat magenta (#FF00FF) background, well spaced in a 3×2 grid, none touching: 3 large wide clouds, 2 medium, 1 small. Pure white with soft pale-blue shading underneath and a gentle highlight on top. Square 1:1.

**3. Left island with tower** (key colour: flat magenta #FF00FF)
> [Style block] One floating island on a solid flat magenta (#FF00FF) background: a small round grassy top with a brown rocky underside that tapers to a point, a slim cream stone tower with a blue cone roof and a tiny window, and two small rounded pine trees beside it. Side view, slightly from above. Centred with empty space around it. Square 1:1.

**4. Right island with castle** (key colour: flat lime green #00FF00, because the castle has purple roofs)
> [Style block] One larger floating island on a solid flat lime-green (#00FF00) background: grassy top, brown rocky underside tapering to a point, and a cream storybook castle with three purple cone roofs, a dark arched door, small windows and a little red flag on the tallest tower. A couple of rounded pine trees. Side view, slightly from above. Centred with empty space around it. Square 1:1.
>
> If Gemini tints the grass toward the key colour, ask: "same island, but on a solid flat magenta background".

**5. Small far island** (key colour: flat magenta #FF00FF)
> [Style block] One tiny floating island far in the distance on a solid flat magenta (#FF00FF) background: a little grassy top, a brown rocky underside, a small white cloud drifting in front of it. Softer, lighter colours, as if far away. Centred. Square 1:1.

**6. Hills** (key colour: flat magenta #FF00FF above the hills)
> [Style block] Wide foreground of rolling bright-green cartoon hills, portrait 9:16. The hills fill the bottom 55% of the image; everything above the hills is solid flat magenta (#FF00FF). Two or three overlapping hill layers, lighter at the back and richer green at the front, with a smooth glossy highlight on each hilltop. A light sandy path winds from the bottom centre up toward the middle hill. No trees, no flowers.

**7. Trees** (key colour: flat magenta #FF00FF)
> [Style block] A sheet of 6 separate cartoon pine trees on a solid flat magenta (#FF00FF) background, spaced in a 3×2 grid, none touching: rounded, slightly chubby cone shapes in two greens with a soft highlight, short brown trunks. Two large, two medium, two small. Square 1:1.

**8. Flowers and sparkles** (key colour: flat magenta #FF00FF)
> [Style block] A sheet of small decorations on a solid flat magenta (#FF00FF) background, spaced apart, none touching: 6 tiny flowers (pink, white and yellow, simple five-petal shapes on short stems), 3 little grass tufts, and 4 four-pointed white sparkle stars of different sizes. Square 1:1.

The rotating sun rays behind the characters stay in code, because they spin.

---

## 2. World backgrounds (game screen and level map)

Today the game screen behind the board is a plain dark purple. These give each world its own scene. They're **darker and calmer** than the home screen because the numbered blocks need to stand out on top, and the board covers the middle.

Composition for all three:
> Portrait 9:16. Keep the centre 70% of the width simple and low-detail with dark, muted colours (a puzzle board covers it). Put the scenery interest at the top edge and down the far left and right sides. Low contrast overall, slightly darkened like dusk, so bright game pieces stand out.

**Basics (levels 1–24)**
> [Style block] [Composition above] A gentle evening meadow kingdom: deep blue-purple dusk sky with a few soft stars and pale clouds at the top, distant floating islands and a faraway castle silhouette with warm lit windows near the top, rounded pine trees and soft hills down both sides. Dark, cosy and calm.

**Stone Quarry (levels 25–36)**
> [Style block] [Composition above] A cosy cartoon stone quarry at dusk: warm brown and grey layered rock cliffs down both sides, wooden scaffolding and a little mine-cart track near the top, a few hanging lanterns giving warm light, scattered rounded boulders at the bottom corners. Dark warm browns, calm.

**Frost Peaks (levels 37–48)**
> [Style block] [Composition above] Snowy mountain peaks at twilight: deep navy-blue sky with faint aurora ribbons at the top, rounded snow-capped mountains and snowy pine trees down both sides, soft drifting snowflakes, icy blue highlights. Dark, cool and calm.

**Level map headers** (one per world, wide)
> [Style block] Wide banner 16:9, a bright, cheerful daytime view of [Basics: the floating-island meadow kingdom with the castle / Stone Quarry: the cartoon quarry with cliffs, mine carts and lanterns / Frost Peaks: the snowy mountain peaks with pine trees]. Keep the lower-left third simple (the world name goes there). No text.

---

## 3. Board skin textures (optional, later)

Each Shop skin currently colours the board with flat stripes. These subtle textures would sit underneath. Make them **very dark and low contrast**, because blocks sit on top.

> [Style block] A seamless tileable square texture, 1:1, very dark and low contrast, for the background of a puzzle board: [skin]. Subtle, no strong shapes, nothing that looks like a game piece.

Fill in [skin] with:
- **Classic:** soft deep indigo with faint rounded diamond pattern
- **Candy:** dark plum with faint candy-stripe swirls
- **Ocean:** deep navy with faint gentle wave ripples
- **Neon:** near-black with faint glowing grid lines
- **Royal:** deep purple velvet with a faint gold damask pattern
- **Sunset:** dark maroon with faint soft sun-ray stripes
- **Forest:** deep green with faint leaf silhouettes
- **Quarry:** dark warm grey stone with faint cracks
- **Frost:** deep icy blue with faint frost crystals

---

## 4. Sizes to send me
- **Full backgrounds:** at least 1080×1920 (Gemini's 9:16 output is fine, and I can upscale it if needed).
- **Pieces on a key colour:** as generated. Send them with the key colour still on and I'll cut them out, or remove it yourself and send PNGs.
- **Textures:** 512×512 or larger.

When you send them, I'll swap them into the game (replacing the code-drawn versions), keep the characters standing between the layers, and check that everything stays readable on narrow phones.
