# Store art prompts (Gemini): app icon, splash, store graphics

For the Phase 5 store release. Same method as the other prompt files: attach a
home-screen screenshot and one character image, then send the **Style block**
from `background-prompts.md` first. One asset per message.

Store sizes change now and then, so check the current numbers in App Store
Connect and Play Console before the final export. The sizes below are what both
stores asked for at the time of writing.

## 1. App icon (the most important picture in the whole release)
Rules: **square 1:1, no transparency, no rounded corners** (the phone rounds
them), no text except maybe the number on the tile, nothing important within
10% of the edges. It has to read at 48 px on a phone's home screen.
Apple wants 1024×1024 PNG. Google wants 512×512 PNG; send 1024 and I'll shrink it.

> [Style block] Square 1:1 mobile game app icon, full bleed, no rounded corners, no border. Centre: one big glossy purple jelly block, front view, with a thick white "2048"-style number "8" on it in warm orange with a dark outline, a cute smiling face, a soft glow behind it. Behind it, bright sky blue fading to warm gold at the bottom with a few soft clouds and tiny sparkles. Two smaller blocks (blue "2" and green "4") peek in from the bottom corners. Very simple, bold, high contrast, readable at tiny size. No other text.

Make 3 or 4 versions and shrink each to 48 px to compare; the clearest wins. Variants to try:
- **A:** the character (the 8) alone, big, filling about 65% of the icon.
- **B:** three blocks merging: 2 + 2 flying together into a glowing 4.
- **C:** the castle on its floating island with a small block character in front.

Also ask for an **Android adaptive icon** version: the same picture with the block character only, on a plain solid sky-blue background (I'll build the two layers).

## 2. Splash screen
> [Style block] Portrait 9:16 loading screen: the same sky-blue to warm-gold sky as the icon, soft clouds, the floating castle island small and far away in the upper middle, lots of calm empty space. Nothing in the centre third (the logo goes there). No characters, no text.

## 3. Logo (title lettering)
Gemini lettering is unreliable, so ask for several and tell me the best. Magenta #FF00FF background, wide 3:1.
> [Style block] Game logo lettering that says "Merge Quest": chunky rounded 3D letters in glossy gold with a thick deep-purple outline, a small crown on the Q, tiny sparkles, on a flat solid magenta #FF00FF background. Only these two words, spelled exactly "Merge Quest".

If a spelling comes out wrong I'll set the title in the game's own font instead.

## 4. Google Play feature graphic (1024×500, wide)
> [Style block] Wide banner, 1024×500 (about 2:1). Left: a floating castle island in a bright sky. Right: the four block characters (2, 4, 8 and the purple one) cheering together, in front of colourful stacked number blocks. Keep the middle-left empty for the game logo. No text.

## 5. Store screenshots
**Best approach: real screenshots from the game with a short caption on a painted backdrop.** Stores reject mock-ups that don't show the real game, so the game screenshots must be real. I can capture clean ones from the live game at the right phone sizes whenever you want; you only need the backdrops and captions below.

Phone screenshot sizes: Apple 6.9 inch (about 1320×2868) is the one required size; Google takes 9:16 phone shots (about 1080×1920). Make 5 or 6.

Backdrop (one image, reused behind every shot):
> [Style block] Portrait 9:16 soft backdrop: pale sky-blue to cream gradient with a few faint white clouds, tiny gold sparkles, calm empty centre. No characters, no text.

| # | Caption (top of the shot) | What the real screenshot shows |
| --- | --- | --- |
| 1 | Merge. Chain. Conquer! | A mid-game Endless board with a big combo going |
| 2 | 48 levels in 3 worlds | The level map |
| 3 | Rebuild the Kingdom | The story scene with some areas restored |
| 4 | Fresh daily challenge | The daily challenge card |
| 5 | Cute blocks, your style | The shop with skins and merge effects |
| 6 | No lives. No timers. | The home screen |

Caption look (for me to apply): big white rounded text with a deep-purple outline, two lines at most, at the top.

## 6. Other store assets to prepare (I'll write these, not Gemini)
Short description (80 characters), long description, keywords, age rating answers, privacy policy page, support email page.

## What to send me
- Icon variants (PNG, 1024×1024) and the adaptive-icon version
- Splash, logo options, feature graphic, backdrop
Tell me which icon you picked and I'll cut every size both stores and the app need, wire the splash and icon into the Capacitor project, and capture the real screenshots.
