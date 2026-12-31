// Export the stage as a PNG: clone the SVG, drop the selection UI, inline the shared defs,
// rasterise through an <img> onto a canvas. An SVG in an <img> can't load other files, so the
// picture behind the scene is drawn on the canvas first.

import { DEFS } from '../art/defs';
import { hexPts, viewBox, viewOf, type Picture } from '../art/iso';

const W = 2000;

/** The checked cloth around the room, like `.gingham` in styles.css. */
function gingham(ctx: CanvasRenderingContext2D, w: number, h: number, mat: string) {
  const step = w / 14;
  ctx.fillStyle = mat;
  ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = 'rgba(255, 255, 255, 0.22)';
  ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = 'rgba(255, 255, 255, 0.1)';
  for (let x = 0; x < w; x += step) ctx.fillRect(x, 0, step / 2, h);
  for (let y = 0; y < h; y += step) ctx.fillRect(0, y, w, step / 2);
}

/** The backdrop, cut off at the edge of the room. */
async function drawBackdrop(ctx: CanvasRenderingContext2D, image: SVGImageElement, picture: Picture) {
  const { x, y } = viewOf(picture), k = W / viewOf(picture).w;
  const at = (name: string) => Number(image.getAttribute(name));
  const img = new Image();
  img.src = image.getAttribute('href')!;
  await img.decode();
  ctx.save();
  ctx.setTransform(k, 0, 0, k, -x * k, -y * k);
  ctx.beginPath();
  for (const [px, py] of hexPts(picture)) ctx.lineTo(px, py);
  ctx.clip();
  ctx.drawImage(img, at('x'), at('y'), at('width'), at('height'));
  ctx.restore();
}

export async function exportPng(svg: SVGSVGElement, picture: Picture, mat: string, fileName: string) {
  const view = viewOf(picture), H = Math.round((W * view.h) / view.w);
  const clone = svg.cloneNode(true) as SVGSVGElement;
  clone.querySelector('#ui')?.remove();
  const backdrop = clone.querySelector<SVGImageElement>('#bg image')!;
  backdrop.remove();
  clone.removeAttribute('style'); // the camera may still be moving
  clone.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
  clone.setAttribute('viewBox', viewBox(view)); // the whole room, whatever the current zoom
  clone.setAttribute('width', String(W));
  clone.setAttribute('height', String(H));
  clone.insertAdjacentHTML('afterbegin', DEFS);

  const xml = new XMLSerializer().serializeToString(clone);
  const img = new Image();
  img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(xml);
  await img.decode();

  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d')!;
  gingham(ctx, W, H, mat);
  await drawBackdrop(ctx, backdrop, picture);
  ctx.drawImage(img, 0, 0, W, H);
  const blob = await new Promise<Blob | null>((res) => canvas.toBlob(res, 'image/png'));
  if (!blob) throw new Error('Could not create PNG');

  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = fileName;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 5000);
}
