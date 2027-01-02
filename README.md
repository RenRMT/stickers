# My sticker world

A web version of sticker activity sheets. Make your own character, explore a world of islands where you choose which place opens next, and build scenes with every sticker you unlock. The characters and props are hand-coded SVG; the backgrounds of the scenes and a few objects of the interface are image files.

## Run locally

```sh
npm install
npm run dev        # http://localhost:5173
npm test           # what saves the player's work
npm run build      # static site in dist/
npm run preview
```

For reviewing, these URL parameters open every place and save no progress (stickers you move are still saved):

- `?demo` (for example `http://localhost:5173/?demo#/world/camp`) fills an empty scene with every sticker, in its extended version.
- `?egg=<id>` (for example `http://localhost:5173/?egg=mallow#/world/camp`) sets up just the stickers that make one wish come true in an empty scene. You also see the scene extend, as with every first wish.
- `?all` only opens everything, extended versions included.
- `?small` opens every place in its small version, without any wishes. `?demo&small` fills the small version.

A place without a sticker for the map only shows up with these parameters.

`?date=2026-12-31` pretends it is that day, to see an [event](#adding-an-event-scene). It opens nothing else, and progress is saved as usual.

## Deploy to GitHub Pages

1. Push this folder to a GitHub repository on the `main` branch.
2. In the repository, open **Settings → Pages** and set **Source** to **GitHub Actions**.
3. The workflow in `.github/workflows/deploy.yml` builds and publishes the site on every push to `main`.

`vite.config.ts` uses `base: './'`, so the site works under `https://<user>.github.io/<repo>/` without further configuration.

## Three ways to play

The game opens on a start menu, with a button to the map and one for the settings (still empty). The shelf at the bottom leads to all three: the mirror, the map and the easel.

- **My sticker** (`#/my-sticker`): the player's own character, made during the [tutorial](#the-tutorial).
- **My world** (`#/world`): a map of islands. Tap a place to go in; the buttons under it count its wishes. Closed places hide under a cloud, which can't be tapped. Each place has its own sticker sheet, with one of each sticker, and four wishes. Only My room is open at first. When the newest place has three wishes, a card shows the stickers of three other places: drag one to the empty spot on the map, or tap it, and that place opens. The others go back, and may be on a later card. Which places are on the card is random, but stays the same until the player has chosen.
  A hot air balloon floats by the newest place, to show where the player is. Tap it to go into its basket, where for now there is only the player's own sticker.
  A small island at the bottom has event scenes, which are only there on certain days and need no wishes to open. My New Year is there from December 28 through January 5, and My haunted house from October 27 through November 2. The rest of the year the island is under a cloud. Whoever visits an event keeps its stickers, their parts and its picture in My creations, and finds the scene as they left it the next time.
- **My creations** (`#/creative`): photos of the unlocked scenes on a washing line. Decorate them with every unlocked sticker, as many copies as you like. Scenes are saved separately from the world.

### The tutorial

A new game opens in My room, and a felt hand shows what to do: put the mirror in the room, which opens My sticker, make a sticker, and make three wishes come true. The first one shows the bigger room, and the third one lets the player choose the next place. Then the balloon appears behind the glass roof, and flies the player to the map. There the hand drags each sticker on the card to the empty spot in turn, starting with any of them, so it doesn't suggest which one to take. The tutorial ends when the player has chosen. The button to My world is there too. Until then, the other features can't be opened. The fast-forward button skips the rest, after asking, and goes to the map.

The hand never blocks anything and waits while the player is busy. What it shows follows from what is in the room, so players can do things in another order, or come back later. Saves from before the tutorial, and the reviewing parameters, skip it. To see it again, clear the site data of the browser.

## The interface

Real objects take you somewhere, felt buttons change a sticker, and pictures do the explaining, so players who can't read can play too. Every button still has a name for screen readers and as a tooltip. The font is Nunito (`src/assets/fonts/`, with its license).

## Using the editor

The stickers are in a drawer: at the bottom, or on the right of a wide screen. The heart opens and closes it. At the bottom it has one row, with buttons for the characters and the things, and it lies over the lower tip of the scene. While a sticker is selected, the drawer shows the buttons to change it.

| Action | Mouse / keyboard | Touch |
| --- | --- | --- |
| Add sticker | Drag it from the drawer, or click it | Drag it out of the drawer, or tap it |
| Move | Drag | Drag (small stickers: anywhere in the frame) |
| Rotate + resize | Drag the round handle, or wheel = resize, Shift+wheel = rotate | Drag the round handle |
| Zoom scene | `+`, `-`, `0`, zoom buttons, Ctrl+wheel, or wheel with nothing selected | Two-finger pinch, or zoom buttons |
| Pan when zoomed in | Drag an empty spot | Drag an empty spot, or two fingers |
| Put back | Drag it to the drawer, pink button, or Delete | Drag it to the drawer, or pink button |
| Turn around | F or purple button | Purple button |
| Bring to front / put behind | Blue buttons; `]` and `[` move one step | Blue buttons |
| Undo / redo | Ctrl+Z / Ctrl+Y, or arrow buttons | Arrow buttons |
| Start again (asks first; undo brings everything back) | Round arrow next to the heart | Round arrow next to the heart |

### My sticker

There is one. Choose an animal, clothes and colour, a hat, extras, something to hold and a mood, then tap the green check mark to name and save it. After that, leaving the page also saves changes. Without a name yet, the look is kept for the next visit. It has a fixed place in the drawer of every scene, and changing it also changes it where it is already placed. There are two of everything to begin with. Each place that opens adds the parts of its stickers, and so does each bonus sticker.

### Stickers

In the world each sticker can be used once, like on a real sheet. In My creations the sheet never runs out. Scenes autosave to `localStorage`, and the camera downloads a 2000-pixel-wide PNG of the whole scene.

### My wishes

Every place has four wishes that come true when stickers are arranged a certain way: two stickers close together, a character looking at something (turn them around if needed), a sticker in or on another one, and a group standing together. The ribbon at the top counts them, and tapping it shows them in pictures, with a riddle for each wish that can come true right now.

- Two wishes use only stickers of the small scene, one only stickers that come with the extended scene, and one uses both.
- The first wish opens the extended scene. Until then, the other two are a mystery.
- Three wishes let the player choose the next place, so nobody gets stuck on one.
- All four unlock a bonus sticker.
- Every wish needs at least one character: an animal that acts like a person. The bee, the bat, the robots and the like are things.
- A sticker takes part in at most one wish of its place. Only in My room, the player's own sticker is in all four, because there are no other characters.

Undo and starting again don't take wishes away. The effects are drawn on top of the stickers, never block placement, and are included in the saved picture.

### Extended scenes

Every place has a small and an extended version. The first wish that comes true opens the extended one: the picture grows with a new area (a bakehouse, an attic, a crystal cave...) and the sheet gets the rest of the stickers. Placed stickers stay where they are. The extended version and its stickers are then also used in My creations, and their parts in the sticker maker.

In the code, wishes are called easter eggs.

## Code map

- `src/main.ts`: the router. `src/pages/`: the start menu, the map, the card to choose the next place (`choose.ts`) and My creations.
- `src/ui.ts`: the icons, felt buttons and sewn buttons. `src/shelf.ts`: the shelf and the objects on it. The pictures are in `src/assets/ui/`.
- `src/sfx.ts`: the sounds for taking and placing a sticker, picked at random from `src/assets/sfx/`. For another variation, add `take-4.mp3` or `place-4.mp3` (mono, 64 kbps, no silence at the start).
- `src/progress.ts`: wishes that came true, which places the player chose (`route`) and can choose from (`offer()`), and which are extended (`lookOf()` gives a place's current picture and stickers).
- `src/tutorial.ts`: when the tutorial is on, and what comes next in it (`LESSONS` has the wishes it teaches). `src/guide.ts`: the hand that shows it. `src/flight.ts`: the balloon at the end, and on the map.
- `src/events.ts`: which event scene is on the event island today.
- `src/art/iso.ts`: isometric room geometry: the sizes of the pictures (`SMALL`, `BIG_UP`, `BIG_DOWN`, `ROOM`) and their frame. The first room's floor is at the same coordinates in every picture.
- `src/art/animals/`: the chibi animal builder, drawn in a ¾ view facing left (Flip in the editor mirrors a sticker):
  - `pen.ts`: the character palette and drawing helpers. Characters use a softer brown outline than the scenery.
  - `features.ts`: the parts faces are made of: eyes, ears, muzzles, noses, mouths and bills.
  - `species.ts`: head shapes, and what each species is made of: features, markings, tail and colours.
  - `poses.ts`: the activity rig: elbows and knees, lean, head tilt, crouch/jump/sit. Poses named `<far>-<near>` (`up-down`, `low-out`...) only place the two arms; a sticker uses them through `hold` to carry its item in another way.
  - `held.ts`: item drawings. `items.ts` maps each item to an activity (e.g. `camera` means filming with the camera at the eye).
  - `outfits.ts`: bodies, hats, face and neck accessories.
  - `base.ts`: puts it all together (`char()`, `obj()`).
- `src/art/objects/props/`: the prop stickers, one file per scene. `parts.ts` has the shared pen.
- `src/art/scenes/*.ts`: one file per scene, with its stickers for the small and the extended version. `backdrop.ts` draws the backgrounds, which are in `src/assets/scenes/`: `<id>-small.avif` and `<id>-big.avif`. The scenes are registered in `scenes/index.ts`. My room is the first; the order of the others only matters for reviewing.
- `src/art/islands.ts`: how many places fit on each island of the map (`SLOTS`), which places lie in the water (`WATER`), and the layout that follows from it and from the places the player chose. `ground.ts` draws the islands and the sea, and has their themes. `map.ts` puts it together (`mapFor()`) with the pictures in `src/assets/map/`: the clouds, and a sticker (`place-<id>.svg`) for each place. The trees, houses and boats are in `scenery/`, with the spot where they stand at (0, 0); `ground.ts` draws them into the islands. `balloon.svg` is the exception: it is put in the page itself, so `styles.css` can move its parts. Its scene is `BALLOON` in `scenes/index.ts`, which isn't one of the places: it is always open, and has no wishes.
- `src/studio/`: "My sticker". `index.ts` is the maker and `options.ts` holds labels, colours, expressions and poses. `tiles.ts` draws the pictures on the tiles, a few at a time.
- `src/unlocks.ts`: which character parts and stickers can be used.
- `src/avatar.ts`: the saved "My sticker".
- `src/editor/`: stage rendering, pointer gestures, the sticker drawer and PNG export.
- `src/state.ts`: placed stickers, undo/redo and persistence, for both modes (My creations is called `creative` in the code).
- `src/eggs/`: easter eggs. `engine.ts` has the rule builders (`near`, `facing`, `inside`, `group`), `fx.ts` the overlay effects (speech bubbles, hearts, sparkles...), and `scenes.ts` the eggs of every scene. `src/art/bonus.ts` holds the bonus stickers, and `src/editor/eggs.ts` evaluates the eggs, draws the effects, and announces what they unlock. `ways` in an egg lists the sets of stickers that can make it come true. `cast` and `clue` are the two stickers that show it in pictures, and which of them is shown before it is found.

### Adding a scene

Create `src/art/scenes/<name>.ts` that exports a `SceneDef`. Add its backgrounds to `src/assets/scenes/`: `<id>-small.avif` (1320×1570) and `<id>-big.avif` (1320×2210), with the top corner of the room in the middle, 95 pixels from the top. In the big one the first room is at the bottom (`BIG_UP`) or at the top (`BIG_DOWN`); `backdrop(id, picture)` frames them. They are empty rooms: furniture is a sticker. `extended` holds the second picture, its name and the stickers it adds. Stickers belong to the version that shows their surroundings: divers and coral come with the reef, scientists and lab furniture with the lab. Make the stickers with `char(id, name, { sp, body, hat, held, ... })` and `obj(...)`. Then add it to `scenes` in `scenes/index.ts`, and add an entry with the same key to:

- `EGGS` in `src/eggs/scenes.ts`: four, in the order and by the rules at the top of that file. `npm test` checks them. Each wish needs a character of its own, so make enough of them.
- `BONUS` in `src/art/bonus.ts`: the bonus sticker.
- `src/assets/map/`: its sticker for the map, `place-<id>.svg` (480×480, the middle of the floor at 240, 320). Until it has one, players don't see the place anywhere; it is only there for reviewing, see [Run locally](#run-locally).
- `WATER` in `src/art/islands.ts`, only if it lies in the water. The map makes room for the scene by itself, see below.

### The map

The map is made from `SLOTS`, a list of islands from the bottom up, and the places that the player chose. Nothing on it is placed by hand.

```ts
{ size: 6, theme: 'snow' }
```

- An island has room for `size` places: two in a row, and an odd last one in the middle. Everything above it moves up. For a new island, add a line.
- Scenes that don't fit in `SLOTS` get new meadow islands at the top, with up to `EXTRA_SIZE` places each. To decide yourself where the room is, change `SLOTS`. It can't have more spots than there are scenes; `npm test` checks this.
- The player's places fill the spots in the order in which they were chosen, from My room up. The other spots are under a cloud.
- Places in `WATER` lie off the coast, at the end of a pier, on whichever spot they end up. The coast of the island follows when the place is chosen.
- `theme` is a key of `THEMES` in `src/art/ground.ts`: the colours of the island, and what grows on it, by file name in `src/assets/map/scenery/`. There are `meadow`, `snow`, `autumn`, `desert`, `blossom`, `candy` and `dusk`; the last five aren't on the map yet. Without one it is a meadow.
- The event island always lies below the others and isn't in the list.

### Adding an event scene

Make it like any other scene, with these differences:

- Add it to `events` in `scenes/index.ts` instead of `scenes`, and its days to `PERIODS`: `{ from: '12-28', until: '01-05', theme: 'snow' }`, every year, both days included, in the player's own time zone. One event is on the island at a time; if periods overlap, the first in the list wins.
- It has no spot in `SLOTS`: all events share the event island at the bottom of the map. Only add `place-<id>.svg`. `theme` in its period is how the island looks on those days, one of `THEMES` in `ground.ts`. Between events it has the theme of `EVENT_ISLAND` in `src/art/islands.ts`.
- While an event is on, a sign at the bottom of the map shows its `place-<id>.svg` until the island is in view. Tapping it scrolls there.
- Leave past events in the list. Without the scene, players lose its stickers and wishes.

### Adding an unlock

An open place unlocks its own stickers and their parts, an event once it is visited, and an extended one the rest. For anything else, append a rule to `RULES` in `src/unlocks.ts`. `met()` can check anything, and `options` lists the parts it grants (keys of `SPECIES`, `BODIES`, `HATS`, `FACE`, `NECK` and `HELD`):

```ts
{ id: 'royal', met: () => isComplete(someScene), options: { sp: ['polar'], hat: ['crown'] } }
```

New artwork stays out of the maker until a sticker of an open place uses it or a rule grants it. Give it a readable name in `src/studio/options.ts` if its key isn't one.
