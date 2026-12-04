# Story art prompts (Gemini): Rebuild the Kingdom

Phase 4's story uses one scene per chapter. Each scene needs **two matching
pictures**: the **restored** scene and the **wrecked** version of the same scene
(after the Great Scramble storm). The game shows the wrecked picture and brings
the restored one back, area by area, as stars are spent. Until these exist, the
world banners stand in (drained of colour).

The three friends who join the crew also need their own character art.

## How to make a matching pair
1. Attach a home-screen screenshot and one character image, then send the **Style block** from `background-prompts.md`.
2. Generate the **restored** scene first. Regenerate until you love it.
3. Make the **wrecked** version **as an edit of that image**, starting with:
   > Edit the previous image. Keep exactly the same composition, camera angle, framing, every object's position and size. Change only this: …
   Gemini keeps edits aligned, which is what makes the restore effect line up.
4. Wide **16:9**, about 1376×768. Save as PNG.
5. Name them `story-kingdom.png` and `story-kingdom-wrecked.png`, `story-quarry…`, `story-valley…`.

Each prompt lists the parts the restore steps reveal. Keep them roughly where they're described, so the areas defined in the game still match. (I'll fine-tune the areas to the final art anyway.)

## Chapter 1: The Floating Kingdom (8 steps)
**Restored**
> [Style block] Wide 16:9 storybook scene, bright sunny day: a cluster of floating grassy islands above soft clouds. Left: a big flowery meadow on the nearest island with a leafy tree. Centre: a winding stone path with flower gardens and round bushes. A cream storybook castle with purple and brown cone roofs and a red royal flag on the right-centre island, its towers reaching the top of the picture. Two little wooden bridges link the islands. Three waterfalls pour off the island edges into the clouds below. A small island with a tree floats top-left. No characters, no text.

**Wrecked** (edit of the restored image)
> … Change only this: the Great Scramble storm has passed through. Everything is faded and dull grey-blue, under a gloomy overcast sky with dark storm clouds. The meadow is flattened and covered in scattered rubble and fallen branches; the stone path is broken into scattered stones; the waterfalls have dried up; the gardens are bare and wilted; both bridges are broken in the middle; the castle walls have cracked gaps, the towers lean and the flag is torn and fallen. Keep every island, the castle and the bridges in exactly the same places.

Restore steps (top to bottom of the list): meadow, path, waterfalls, gardens and the top-left tree island, bridges, castle walls, towers, flag (everything).

## Chapter 2: The Old Quarry (6 steps)
**Restored**
> [Style block] Wide 16:9 storybook scene: a cosy cartoon stone quarry carved into warm orange and grey cliffs, sunny sky top-left with a distant castle. Hanging lanterns glowing warmly on wooden posts. Wooden ladders and scaffolding up the cliff faces. A curving mine-cart track sweeping across the bottom right with carts full of glowing colourful crystals. A small waterfall in the middle of the cliffs. A sandy path and green grass in the bottom left. Cave entrances with wooden frames. No characters, no text.

**Wrecked**
> … Change only this: after a huge storm the quarry is dark and dusty grey, all the lanterns are out and broken, the mine-cart track is twisted and bent, a big rockfall of boulders blocks the sandy path, the ladders and scaffolding are snapped and fallen, the crystal carts are tipped over with dull grey crystals, the waterfall is dry, and boards are nailed across the main workshop cave. Same composition and positions.

Restore steps: lanterns, mine-cart track, rockfall (path), ladders and cliffs, crystal carts and waterfall, workshop (everything).

## Chapter 3: The Snowy Valley (6 steps)
**Restored**
> [Style block] Wide 16:9 storybook scene: a bright winter valley under a clear blue sky. Snowy mountain peaks sparkling top-right, a soft rainbow over the valley, a winding cleared path through the snow, a little river with a wooden bridge flowing through the middle, snow-dusted pine trees on the left, the middle and the right, smooth sledging slopes at the bottom left. Cosy and cheerful. No characters, no text.

**Wrecked**
> … Change only this: the valley is buried in a blizzard. Dull grey-blue light and heavy grey clouds, no rainbow, the path is buried under deep drifts, the river is frozen solid with a block of ice stuck in it, the pine trees are bent under heaps of snow, the slopes are lumpy with jagged ice, and the mountain peaks are hidden in grey mist. Same composition and positions.

Restore steps: path, river, pines, slopes, peaks, rainbow (everything).

## The new friends
Make each with the same method as `character-pose-prompts.md` (one chat each, base pose first, then edits). Solid **magenta #FF00FF** background, except Sixteen (use **lime green #00FF00**, because Sixteen is pink).

- **Sixteen** (joins after Chapter 1): a glossy bubblegum-pink rounded-square block with a white "16" outlined in deep pink near the top. Personality: **dreamy and floaty**. Big starry eyes, a soft open smile, a tiny cloud wisp stuck on one corner (it was blown up into the clouds).
- **Thirty-Two** (joins after Chapter 2): a glossy teal block with a white "32" outlined in dark teal. Personality: **handy fixer**. Bright confident eyes, a big grin, a small yellow hard hat tilted on top, a spanner held in a little arm.
- **Sixty-Four** (joins after Chapter 3): a glossy golden-yellow block with a white "64" outlined in amber. Personality: **shivery but sunny**. Wide friendly eyes, a happy chattering smile, a red knitted scarf, a few snowflakes on top.

Poses for each: **base, blink, happy (cheering), squish** (the tap reaction).

## What to send me
Scene pairs as PNG (named as above) and friend poses named like `sixteen-base.png`, `sixteen-blink.png`. I'll cut out the friends, line up the scene areas with the real art, and swap them in.
