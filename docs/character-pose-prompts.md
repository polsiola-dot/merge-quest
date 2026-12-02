# Character pose prompts (Gemini image generation)

Pose variants for the four home-screen characters, matching the personalities
and moves already in the game: 2 is **curious**, 4 is **sleepy**, purple is
**cheerful**, and 8 is **determined**. The base character prompts are in
`art-prompts.md` (section 3); the background prompts are in `background-prompts.md`.

## How to keep the character identical across poses
This matters most: every pose has to line up with the others, or the character
jumps when the game swaps images.

1. **One chat per character.** Generate the base pose first and regenerate until you love it.
2. **Make every other pose as an edit of that base image.** Gemini is strongest at "same image, change one thing". Always start with the **Lock line**:
   > Lock line: Edit the previous image. Keep exactly the same character, colours, outline, size, position in the frame, camera angle, lighting and background. Change only this:
3. **Change one thing per request** (eyes, then mouth, then body). Big changes in one go make Gemini redraw the whole character.
4. **If a pose drifts** (different shade, thinner outline, moved), go back to the base image and edit from it again, instead of editing an edit.
5. **Background key colour:** Gemini can't make see-through images, so use a flat colour and remove it afterwards (remove.bg, Photopea, Canva).
   - 2, 4 and 8: **magenta #FF00FF**
   - Purple character: **lime green #00FF00**, because magenta is too close to purple
6. **Framing:** square 1:1, character centred and filling about 70% of the height, with the same empty space around it in every pose. Leave extra room above for the jump poses.
7. Check the commercial-use terms (and any visible watermark) before the store release.

## Style block (include in every base prompt)
> Bright, glossy 3D casual mobile-game art like a polished merge or match-3 game: a soft rounded-square jelly block character, clean darker-shade outline, strong soft highlight from the top left, gentle shadow underneath, saturated candy colours, big expressive cartoon eyes with white highlights, rosy cheeks. Clean edges, no grain, no text other than the number on the block, no other characters, no scenery.

---

## 🔵 "2": Curious (the youngest)

**Base pose**
> [Style block] One character on a solid flat magenta (#FF00FF) background: a glossy sky-blue rounded-square block with a white number "2" with a thick dark-blue outline near the top, big round wide-open curious eyes, rosy cheeks and a small round "o" mouth. Front view, body tilted very slightly to the left, standing on a soft shadow. Square 1:1, centred, filling about 70% of the height.

**Variants** (start each with the Lock line):
1. **Blink:** both eyes closed as quick happy curved lines.
2. **Look left:** both pupils moved to the far left of the eyes.
3. **Look right:** both pupils moved to the far right of the eyes.
4. **Look up:** both pupils moved up toward the top of the eyes, eyebrows slightly raised.
5. **Head tilt:** the whole block tilted further, about 12 degrees to the left, eyes looking up-left with a questioning expression.
6. **Hop:** the block is in the air, about 15% of the frame higher, slightly stretched tall, with the shadow below smaller and lighter.
7. **Squish (tap reaction):** the block squashed wider and shorter like jelly being pressed, eyes squeezed shut in a giggle.

## 🟢 "4": Sleepy and laid-back

**Base pose**
> [Style block] One character on a solid flat magenta (#FF00FF) background: a glossy lime-green rounded-square block with a white number "4" with a thick dark-green outline near the top, sleepy half-closed eyes (the top half of each eye covered by a heavy green eyelid), rosy cheeks and a small content closed-mouth smile. Front view, body tilted very slightly to the left, relaxed. Square 1:1, centred, filling about 70% of the height.

**Variants** (start each with the Lock line):
1. **Slow blink:** eyes fully closed, eyelids heavy and relaxed.
2. **Yawn:** a big open oval yawning mouth with a pink tongue, eyes squeezed nearly shut, the block stretched slightly taller.
3. **Dozing:** eyes fully closed, head drooped slightly to one side, a tiny peaceful smile, a little drool bubble at the corner of the mouth.
4. **Startled awake:** eyes wide open and round with tiny pupils, eyebrows up, a small surprised "o" mouth, the block slightly lifted off the ground.
5. **Squish (tap reaction):** the block squashed wider and shorter, eyes closed, a lazy grin.

**Extra: the floating z** (separate image)
> [Style block] A single cartoon letter "z" on a solid flat magenta (#FF00FF) background, white with a thick green outline, slightly tilted, glossy, like a sleep symbol. Square 1:1, centred, filling about 40% of the frame.

## 🟣 Purple: Cheerful (the leader of the gang)

**Base pose**
> [Style block] One character on a solid flat lime-green (#00FF00) background: a glossy violet-purple rounded-square block with NO number, two short rounded arms raised up in celebration, big happy eyes, rosy cheeks and a wide open smile with a pink tongue. Front view, standing straight. Square 1:1, centred, filling about 65% of the height, with room above the arms.

**Variants** (start each with the Lock line):
1. **Blink:** both eyes closed as happy upside-down U curves.
2. **Wink:** only the right eye closed in a cheeky wink, the left eye open, a slightly bigger grin.
3. **Arms down:** both arms lowered and relaxed at its sides, still smiling.
4. **Jump:** the block in the air, about 18% of the frame higher, arms pumped high, mouth wide open in a cheer, the shadow below smaller and lighter.
5. **Landing:** the block squashed a little wider and shorter on the ground, arms out to the sides.
6. **Sparkles:** add 3 small yellow four-pointed sparkle stars around the top of the character.
7. **Squish (tap reaction):** squashed like pressed jelly, eyes squeezed shut, laughing.

## 🟠 "8": Determined (wants to become 2048)

**Base pose**
> [Style block] One character on a solid flat magenta (#FF00FF) background: a glossy orange rounded-square block with a white number "8" with a thick dark-orange outline near the top, focused determined eyes with the upper inner corners slanted down like confident eyebrows, rosy cheeks and a small confident lopsided half-smile. Front view, body tilted very slightly to the right, standing firmly. Square 1:1, centred, filling about 70% of the height.

**Variants** (start each with the Lock line):
1. **Blink:** both eyes shut in a firm, quick straight line.
2. **Squint:** eyes narrowed to focused slits, brows lowered further, mouth a tight determined line.
3. **Charge (squash):** the block squashed wider and shorter as if bracing, eyes squinting, fists of effort implied by a strained expression.
4. **Power-up (stretch):** the block stretched taller and slightly lifted, eyes bright and fierce, a confident grin.
5. **Glow:** the same as the base, surrounded by a soft warm orange-yellow glowing aura.
6. **Squish (tap reaction):** squashed wider and shorter, one eye open, a smug smile.

---

## Optional: parts sheets for Rive or smoother animation

Whole poses swap frame to frame. For smoother motion in code or Rive, you can
generate **separate parts** instead and animate them. Generate the body first,
then the parts as edits so they match.

**Faceless body** (one per character, edit from its base pose)
> Lock line … Change only this: remove the eyes, cheeks and mouth completely, leaving the plain glossy block (keep the number on 2, 4 and 8, and the arms on purple).

**Face parts sheet** (one per character)
> [Style block] On a solid flat magenta (#FF00FF) background (lime green #00FF00 for purple), a sheet of separate face parts for the [blue "2" / green "4" / orange "8" / purple] character, matching its exact style and size, spaced apart and none touching: one open eye, one closed eye, one half-closed eye, one eye looking left, one eye looking up, and the character's mouths: closed smile, open smile, small "o", and big yawn. Square 1:1.

**Purple arms** (separate pieces)
> [Style block] On a solid flat lime-green (#00FF00) background, the purple character's two short rounded arms as separate pieces, each drawn straight with the shoulder end at the bottom, glossy violet with a darker outline and a highlight. Spaced apart. Square 1:1.

## What to send me
- Every pose as **square PNG or JPG**, either with the key colour still on (I'll cut it out) or already cut out.
- **Name them** like `two-blink.png`, `four-yawn.png`, `purple-wink.png`, `eight-squint.png`.
- Keep all poses of one character the **same size**.

I'll then wire them into the home screen: the code already knows when each
character blinks, looks around, hops, yawns, dozes, winks, jumps and powers up,
so the poses simply replace the drawn ones.
