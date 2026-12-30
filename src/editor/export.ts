// Export the stage as a PNG: clone the SVG, drop the selection UI, inline the shared defs,
// rasterise through an <img> onto a canvas.

import { DEFS } from '../art/defs';
import { VIEW, VIEW_BOX } from '../art/iso';

const W = 2000, H = Math.round((W * VIEW.h) / VIEW.w);
const PAPER = '#fdf6ec';

export async function exportPng(svg: SVGSVGElement, fileName: string) {
  const clone = svg.cloneNode(true) as SVGSVGElement;
  clone.querySelector('#ui')?.remove();
  clone.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
  clone.setAttribute('viewBox', VIEW_BOX); // the whole room, whatever the current zoom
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
  ctx.fillStyle = PAPER;
  ctx.fillRect(0, 0, W, H);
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
