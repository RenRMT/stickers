# Sticker Scenes

A web version of sticker activity sheets. Pick one of 10 isometric scenes, then peel cute animal stickers off the sheet and place them anywhere. Every piece of art is hand-coded SVG, so there are no image files.

## Run locally

```sh
npm install
npm run dev        # http://localhost:5173
npm run build      # static site in dist/
npm run preview
```

Add `?demo` to the URL (for example `http://localhost:5173/?demo#/s/film`) to fill an empty scene with every sticker. This is useful when reviewing artwork.

Add `?egg=<id>` (for example `http://localhost:5173/?egg=mallow#/s/camp`) to an empty scene to set up just the stickers that trigger one easter egg. Neither mode saves discoveries.

## Deploy to GitHub Pages

1. Push this folder to a GitHub repository on the `main` branch.
2. In the repository, open **Settings → Pages** and set **Source** to **GitHub Actions**.
3. The workflow in `.github/workflows/deploy.yml` builds and publishes the site on every push to `main`.

`vite.config.ts` uses `base: './'`, so the site works under `https://<user>.github.io/<repo>/` without further configuration.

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

**My sticker** on the home page is the player's own character; there is one. Choose an animal, clothes and colour, a hat, extras, something to hold and a mood, then tap **Done** to name and save it. It appears on the sticker sheet of every scene, and changing it also changes it where it is already placed. Every part seen on a regular sticker can be used from the start. Earning a scene's bonus character unlocks its parts too.

### Stickers

Each sticker can be used once, like on a real sheet. Scenes autosave to `localStorage`, and **Save picture** downloads a 2000-pixel-wide PNG of the whole room.

### Hidden surprises

Every scene hides four easter eggs that appear when stickers are arranged a certain way: two stickers close together, a character looking at something (use Flip to turn them), a sticker in or on another one, and a group standing together. The gift button in the toolbar shows progress and hints. Finding all four unlocks a bonus sticker on the sheet. Discoveries are stored separately from the scene, so Undo and Reset don't take them away. The effects are drawn on top of the stickers, never block placement, and are included in the saved picture.

## Code map

- `src/art/iso.ts`: isometric room geometry. It exposes floor and wall coordinate systems, `isoBox`, `sprites` and `room()`.
- `src/art/animals/`: the chibi animal builder, drawn in a ¾ view facing left (Flip in the editor mirrors a sticker):
  - `pen.ts`: the character palette and drawing helpers. Characters use a softer brown outline than the scenery.
  - `species.ts`: head shapes, ears, markings and faces. Twelve animals (beaver, cow, deer, giraffe, hamster, lion, monkey, owl, red panda, sloth, squirrel and turtle) aren't used by a sticker yet, so they stay out of the maker.
  - `poses.ts`: the activity rig: elbows and knees, lean, head tilt, crouch/jump/sit.
  - `held.ts`: item drawings. `items.ts` maps each item to an activity (e.g. `camera` means filming with the camera at the eye).
  - `outfits.ts`: bodies, hats, face and neck accessories.
  - `base.ts`: puts it all together (`char()`, `obj()`).
- `src/art/objects/common.ts`: shared scenery such as palms, pines, plants, trusses, windows, tiles and planks.
- `src/art/objects/props/`: the prop stickers, one file per scene. `parts.ts` has the shared pen.
- `src/art/scenes/*.ts`: one file per scene, containing the background and its sticker sheet. They are registered in `scenes/index.ts`.
- `src/studio/`: "My sticker". `index.ts` is the maker and `options.ts` holds labels, colours, expressions and poses.
- `src/unlocks.ts`: which character parts can be used in the maker.
- `src/avatar.ts`: the saved "My sticker".
- `src/editor/`: stage rendering, pointer gestures, the sticker tray and PNG export.
- `src/state.ts`: placed stickers, undo/redo and persistence.
- `src/eggs/`: easter eggs. `engine.ts` has the rule builders (`near`, `facing`, `inside`, `group`), `fx.ts` the overlay effects (speech bubbles, hearts, sparkles...), and `scenes.ts` the eggs of every scene. `src/art/bonus.ts` holds the bonus stickers, and `src/editor/eggs.ts` evaluates the eggs, draws the effects, and tracks discoveries.

### Adding a scene

Create `src/art/scenes/<name>.ts` that exports a `SceneDef`. Build the background with `room({...})` and the stickers with `char(id, name, { sp, body, hat, held, ... })` and `obj(...)`. Then add the scene to `SCENES` in `scenes/index.ts`. To give it easter eggs, add an entry with the same key to `EGGS` in `src/eggs/scenes.ts` and a bonus sticker to `BONUS` in `src/art/bonus.ts`.

### Adding an unlock

Append a rule to `RULES` in `src/unlocks.ts`. `met()` can check anything, and `options` lists the parts it grants (keys of `SPECIES`, `BODIES`, `HATS`, `FACE`, `NECK` and `HELD`):

```ts
{ id: 'royal', met: () => foundEggs(someScene).size > 0, options: { sp: ['polar'], hat: ['crown'] } }
```

New artwork stays out of the maker until a regular sticker uses it or a rule grants it. Give it a readable name in `src/studio/options.ts` if its key isn't one.
