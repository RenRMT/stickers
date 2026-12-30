import { BODY_PATH } from './animals/outfits';
import { HEADS } from './animals/species';
import { HEX } from './iso';

// Shared <defs>: mounted once in the page and copied into exported PNGs.
// `stk` gives a sticker its white die-cut border + soft drop shadow.
export const DEFS = `
<defs>
<style>.flat *{vector-effect:non-scaling-stroke}</style>
<filter id="stk" x="-20%" y="-20%" width="140%" height="140%" color-interpolation-filters="sRGB">
  <feMorphology in="SourceAlpha" operator="dilate" radius="4.5" result="grow"/>
  <feFlood flood-color="#ffffff" result="white"/>
  <feComposite in="white" in2="grow" operator="in" result="border"/>
  <feGaussianBlur in="grow" stdDeviation="2.5" result="blur"/>
  <feOffset in="blur" dx="1" dy="3" result="off"/>
  <feFlood flood-color="#2a1d1d" flood-opacity="0.28"/>
  <feComposite in2="off" operator="in" result="shadow"/>
  <feMerge><feMergeNode in="shadow"/><feMergeNode in="border"/><feMergeNode in="SourceGraphic"/></feMerge>
</filter>
<filter id="stk-flat" x="-20%" y="-20%" width="140%" height="140%" color-interpolation-filters="sRGB">
  <feGaussianBlur in="SourceAlpha" stdDeviation="2" result="blur"/>
  <feOffset in="blur" dx="1" dy="2.5" result="off"/>
  <feFlood flood-color="#2a1d1d" flood-opacity="0.25"/>
  <feComposite in2="off" operator="in" result="shadow"/>
  <feMerge><feMergeNode in="shadow"/><feMergeNode in="SourceGraphic"/></feMerge>
</filter>
<clipPath id="bodyclip"><path d="${BODY_PATH}"/></clipPath>
${Object.entries(HEADS).map(([id, d]) => `<clipPath id="head-${id}"><path d="${d}"/></clipPath>`).join('')}
<clipPath id="hexclip"><polygon points="${HEX}"/></clipPath>
</defs>`;
