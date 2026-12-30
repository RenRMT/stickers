# My sticker world

A web version of sticker activity sheets. Make your own character, explore a little town that opens up place by place, and build scenes with every sticker you unlock. The characters, props and scenes are hand-coded SVG; only the map uses image files.

## Run locally

```sh
npm install
npm run dev        # http://localhost:5173
npm run build      # static site in dist/
npm run preview
```

For reviewing, these URL parameters open every place and save no progress (stickers you move are still saved):

- `?demo` (for example `http://localhost:5173/?demo#/world/camp`) fills an empty scene with every sticker, in its extended version.
- `?egg=<id>` (for example `http://localhost:5173/?egg=mallow#/world/camp`) sets up just the stickers that make one wish come true in an empty scene. With the id of a secret wish you see the scene extend.
- `?all` only opens everything, extended versions included.
- `?small` opens every place in its small version, without any wishes. `?demo&small` fills the small version.

## Deploy to GitHub Pages

1. Push this folder to a GitHub repository on the `main` branch.
2. In the repository, open **Settings → Pages** and set **Source** to **GitHub Actions**.
3. The workflow in `.github/workflows/deploy.yml` builds and publishes the site on every push to `main`.

`vite.config.ts` uses `base: './'`, so the site works under `https://<user>.github.io/<repo>/` without further configuration.

## Three ways to play

- **My sticker** (`#/my-sticker`): the player's own character.
- **My world** (`#/world`): a map of an island. Tap a place to see its wishes and go there. Closed places hide under a cloud. Each place has its own sticker sheet, with one of each sticker, and four wishes. Only My room is open at first.
- **My creations** (`#/creative`): any open scene, with every unlocked sticker, as many copies as you like. Scenes are saved separately from the world.

## Using the editor

| Action | Mouse / keyboard | Touch |
| --- | --- | --- |
| Add sticker | Drag from sheet, or click it | Drag up from sheet, or tap it |
| Move | Drag | Drag (small stickers: anywhere in the frame) |
| Rotate + resize | Drag the round handle, or wheel = resize, Shift+wheel = rotate | Drag the round handle |
| Zoom scene | `+`, `-`, `0`, zoom buttons, Ctrl+wheel, or wheel with nothing selected | Two-finger pinch, or zoom buttons |
| Pan when zoomed in | Drag an empty spot | Drag an empty spot, or two fingers |
| Put back on sheet | Trash button or Delete | Select, then trash button |
| Flip / layer | F, `]`, `[` or toolbar | Toolbar |
| Undo / redo | Ctrl+Z / Ctrl+Y | Toolbar |

### My sticker

There is one. Choose an animal, clothes and colour, a hat, extras, something to hold and a mood, then tap **Done** to name and save it. It is on the sticker sheet of every scene, and changing it also changes it where it is already placed. There are two of everything to begin with. Each place that opens adds the parts of its stickers, and so does each bonus sticker.

### Stickers

In the world each sticker can be used once, like on a real sheet. In My creations the sheet never runs out. Scenes autosave to `localStorage`, and **Save picture** downloads a 2000-pixel-wide PNG of the whole scene.

### My wishes

Every place has four wishes that come true when stickers are arranged a certain way: two stickers close together, a character looking at something (use Flip to turn them), a sticker in or on another one, and a group standing together. The gift button in the toolbar shows them. Three wishes open the next place, so nobody gets stuck on one. The last one is a secret until the other three came true. All four unlock a bonus sticker. Undo and starting again don't take wishes away. The effects are drawn on top of the stickers, never block placement, and are included in the saved picture.

### Extended scenes

Every place has a small and an extended version. The secret wish opens the extended one: the picture grows with a new area (a bakehouse, an attic, a crystal cave...) and the sheet gets the rest of the stickers. Placed stickers stay where they are. The extended version and its stickers are then also used in My creations, and their parts in the sticker maker.

In the code, wishes are called easter eggs.

## Code map

- `src/main.ts`: the router. `src/pages/`: home, town map and My creations.
- `src/progress.ts`: wishes that came true, and which places are open or extended (`lookOf()` gives a place's current picture and stickers).
- `src/art/iso.ts`: isometric room geometry: floor and wall coordinate systems, the sizes of the pictures (`SMALL`, `BIG_UP`, `BIG_DOWN`, `ROOM`) and their frame. The first room's floor is at the same coordinates in every picture.
- `src/art/scenery.ts`: the building kit of the scene backgrounds: walls, openings, slabs, steps, floors, trims, lights and landscape.
- `src/art/animals/`: the chibi animal builder, drawn in a ¾ view facing left (Flip in the editor mirrors a sticker):
  - `pen.ts`: the character palette and drawing helpers. Characters use a softer brown outline than the scenery.
  - `species.ts`: head shapes, ears, markings and faces. Twelve animals (beaver, cow, deer, giraffe, hamster, lion, monkey, owl, red panda, sloth, squirrel and turtle) aren't used by a sticker yet, so they stay out of the maker.
  - `poses.ts`: the activity rig: elbows and knees, lean, head tilt, crouch/jump/sit.
  - `held.ts`: item drawings. `items.ts` maps each item to an activity (e.g. `camera` means filming with the camera at the eye).
  - `outfits.ts`: bodies, hats, face and neck accessories.
  - `base.ts`: puts it all together (`char()`, `obj()`).
- `src/art/objects/props/`: the prop stickers, one file per scene. `parts.ts` has the shared pen.
- `src/art/scenes/*.ts`: one file per scene, containing the background and its stickers, for the small and the extended version. They are registered in `scenes/index.ts`, in the order in which they open.
- `src/art/map.ts`: where everything is on the map. The pictures are in `src/assets/map/`: the island, the clouds, and a sticker (`place-<id>.svg`) and a friend (`friend-<id>.svg`) for each place.
- `src/studio/`: "My sticker". `index.ts` is the maker and `options.ts` holds labels, colours, expressions and poses.
- `src/unlocks.ts`: which character parts and stickers can be used.
- `src/avatar.ts`: the saved "My sticker".
- `src/editor/`: stage rendering, pointer gestures, the sticker tray and PNG export.
- `src/state.ts`: placed stickers, undo/redo and persistence, for both modes (My creations is called `creative` in the code).
- `src/eggs/`: easter eggs. `engine.ts` has the rule builders (`near`, `facing`, `inside`, `group`), `fx.ts` the overlay effects (speech bubbles, hearts, sparkles...), and `scenes.ts` the eggs of every scene. `src/art/bonus.ts` holds the bonus stickers, and `src/editor/eggs.ts` evaluates the eggs, draws the effects, and announces what they unlock.

### Adding a scene

Create `src/art/scenes/<name>.ts` that exports a `SceneDef`. Draw the background with `src/art/scenery.ts` inside `framed(picture, ...)`: `background(open)` returns the small or the extended version. `extended` holds the second picture, its name and the stickers it adds; leave it out if there is no bigger version. Make the stickers with `char(id, name, { sp, body, hat, held, ... })` and `obj(...)`. Then add it to `scenes` in `scenes/index.ts`, at the point where it should open, and add an entry with the same key to:

- `EGGS` in `src/eggs/scenes.ts`: at least three, or the next place can't open. The last one is the secret and opens the extended version, so all of them must be possible with the stickers of the small version.
- `BONUS` in `src/art/bonus.ts`: the bonus sticker.
- `SPOTS` in `src/art/map.ts`: its place on the map. Also add `place-<id>.svg` and `friend-<id>.svg` to `src/assets/map/`, and paint the building on `island.webp`.

### Adding an unlock

An open place unlocks its own stickers and their parts, and an extended one the rest. For anything else, append a rule to `RULES` in `src/unlocks.ts`. `met()` can check anything, and `options` lists the parts it grants (keys of `SPECIES`, `BODIES`, `HATS`, `FACE`, `NECK` and `HELD`):

```ts
{ id: 'royal', met: () => isComplete(someScene), options: { sp: ['polar'], hat: ['crown'] } }
```

New artwork stays out of the maker until a sticker of an open place uses it or a rule grants it. Give it a readable name in `src/studio/options.ts` if its key isn't one.
