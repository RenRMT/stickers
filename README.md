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

## Deploy to GitHub Pages

1. Push this folder to a GitHub repository on the `main` branch.
2. In the repository, open **Settings → Pages** and set **Source** to **GitHub Actions**.
3. The workflow in `.github/workflows/deploy.yml` builds and publishes the site on every push to `main`.

`vite.config.ts` uses `base: './'`, so the site works under `https://<user>.github.io/<repo>/` without further configuration.

## Using the editor

| Action | Mouse / keyboard | Touch |
| --- | --- | --- |
| Add sticker | Drag from sheet, or click it | Drag up from sheet, or tap it |
| Move | Drag | Drag |
| Rotate + resize | Purple corner handle; wheel = resize, Shift+wheel = rotate | Corner handle or two-finger pinch/twist |
| Put back on sheet | Red × handle, trash button, or Delete | Red × handle or trash button |
| Flip / layer | F, `]`, `[` or toolbar | Toolbar |
| Undo / redo | Ctrl+Z / Ctrl+Y | Toolbar |

Each sticker can be used once, like on a real sheet. Scenes autosave to `localStorage`, and **Save picture** downloads a 2000×2000 PNG.

## Code map

- `src/art/iso.ts`: isometric room geometry. It exposes floor and wall coordinate systems, `isoBox`, `sprites` and `room()`.
- `src/art/animals/`: the chibi animal builder, drawn in a ¾ view facing left (Flip in the editor mirrors a sticker):
  - `species.ts`: head silhouettes (cranium plus snout or beak), ears, markings and faces.
  - `poses.ts`: the activity rig: elbows and knees, lean, head tilt, crouch/jump/sit.
  - `held.ts`: item drawings. `items.ts` maps each item to an activity (e.g. `camera` means filming with the camera at the eye).
  - `outfits.ts`: bodies, hats, face and neck accessories.
  - `base.ts`: puts it all together (`char()`, `obj()`).
- `src/art/objects/common.ts`: shared scenery such as palms, pines, plants, trusses, windows, tiles and planks.
- `src/art/scenes/*.ts`: one file per scene, containing the background and its sticker sheet. They are registered in `scenes/index.ts`.
- `src/editor/`: stage rendering, pointer gestures, the sticker tray and PNG export.
- `src/state.ts`: placed stickers, undo/redo and persistence.

### Adding a scene

Create `src/art/scenes/<name>.ts` that exports a `SceneDef`. Build the background with `room({...})` and the stickers with `char(id, name, { sp, body, hat, held, ... })` and `obj(...)`. Then add the scene to `SCENES` in `scenes/index.ts`.
