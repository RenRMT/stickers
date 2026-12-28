// How each held item is used: the activity pose it implies and where its parts go.
//   grip 'far' | 'near' -> drawn at that paw;  'both' -> midway between the paws;
//   'abs' -> drawn in canvas coordinates (skis under the feet, a hoop round the waist).
// Layers: 'back' = behind the whole figure, 'front' (default) = over body/arms, under the paws.

import { C, E, L, P, R, sparkle, tube, OUT } from '../svg';
import { ART } from './held';
import type { Pose } from './poses';

export interface Part {
  grip: 'far' | 'near' | 'both' | 'abs';
  svg: string;
  /** extra transform after moving to the grip point, e.g. 'rotate(-30) scale(0.8)' */
  t?: string;
  layer?: 'back' | 'front';
}
export interface Item {
  pose: Pose;
  parts: Part[];
}

const at = (grip: Part['grip'], svg: string, t?: string, layer?: Part['layer']): Part => ({ grip, svg, t, layer });
const item = (pose: Pose, ...parts: Part[]): Item => ({ pose, parts });

const stick = (c: string, w = 3.5) => tube('M0 2 L-8 -24', c, w);
const pencil = R(-1.6, -12, 3.2, 14, 1, '#ffd45c', { sw: 1.2 }) + P('M-1.6 -12 L0 -16 L1.6 -12 Z', '#f6d3a8', { sw: 1 });
const skis =
  P('M24 136 L98 136 L98 141 L22 141 Q14 141 14 134 Q18 136 24 136 Z', '#ff6b6b', { sw: 2 }) +
  P('M30 131 L104 131 L104 135 L28 135 Q20 135 20 129 Q24 131 30 131 Z', '#ff8f8f', { sw: 2 });
const board = R(18, 133, 86, 9, 4.5, '#7a8cff') + L('M30 137.5 H92', '#ffffff', 2) + C(61, 137.5, 2.5, '#ffe066', { s: false });
const pole = (dx: number, dy: number) => L(`M0 0 L${dx} ${dy}`, '#5b6b7a', 3) + C(dx * 0.86, dy * 0.86, 3, '#ff6b6b', { sw: 1.3 });
const boomPole = L('M86 56 L8 -6', '#9aa6b2', 4.5) + E(4, -10, 12, 7, '#c9ccd6', { t: 'rotate(38 4 -10)' }) + L('M-2 -12 l8 6 M2 -16 l8 6', '#9aa6b2', 1.4);
const guitar =
  tube('M62 100 L20 80', '#8b5a3c', 5) + R(10, 73, 12, 9, 2, '#4a2c22', { t: 'rotate(25 16 77)' }) +
  E(70, 106, 16, 12, '#e86b4e', { t: 'rotate(25 70 106)' }) + E(58, 99, 11, 9, '#e86b4e', { t: 'rotate(25 58 99)' }) +
  C(62, 102, 4, '#4a2c22', { s: false }) + L('M20 79 L68 104 M21 81 L67 106', '#fff2d6', 0.8) + R(72, 104, 8, 4, 1, '#4a2c22', { s: false, t: 'rotate(25 76 106)' });
const hoopBack = P('M24 106 Q60 88 96 100', 'none', { sw: 7 }) + P('M24 106 Q60 88 96 100', 'none', { s: '#ff7eb6', sw: 3.5 });
const hoopFront = P('M24 106 Q58 124 96 100', 'none', { sw: 7 }) + P('M24 106 Q58 124 96 100', 'none', { s: '#ff7eb6', sw: 3.5 });
const balls = C(18, 34, 6.5, '#ff6b6b') + C(52, -24, 6.5, '#ffe066') + C(100, 30, 6.5, '#5cc9a7') + L('M20 22 Q26 -10 44 -22 M60 -24 Q90 -16 98 18', OUT, 1.4, { op: 0.35 });
const sign = L('M88 72 V0', '#8b5a3c', 3) + R(64, -24, 48, 28, 4, '#ffffff') + P('M88 -2 Q76 -12 78 -17 Q80 -22 88 -15 Q96 -22 98 -17 Q100 -12 88 -2 Z', '#ff6b8b', { s: false });
const water = L('M-26 -18 Q-34 -6 -34 6 M-30 -18 Q-40 -4 -42 8', '#7fd3e6', 2, { op: 0.9 }) + C(-36, 12, 1.8, '#7fd3e6', { s: false }) + C(-42, 14, 1.6, '#7fd3e6', { s: false });
const seedsFall = C(-6, 10, 1.4, '#8b5a3c', { s: false }) + C(-2, 16, 1.4, '#8b5a3c', { s: false }) + C(-8, 20, 1.4, '#8b5a3c', { s: false });
const dough = E(0, 6, 18, 5, '#fff3d6') + C(-6, 4, 1, '#e9c28f', { s: false });
const crumbs = sparkle(-10, -6, 3, '#ffe066');

export const HELD: Record<string, Item> = {
  // film / media
  camera: item('peer', at('both', ART.camera, 'translate(-3 2) scale(0.9)')),
  photo: item('peer', at('both', ART.photo, 'translate(-3 1) scale(0.9)')),
  clapper: item('present', at('both', ART.clapper, 'rotate(-14) translate(0 -4)')),
  reel: item('walkHold', at('both', ART.reel)),
  laptop: item('type', at('both', ART.laptop, 'translate(0 -2)')),
  tablet: item('read', at('both', ART.tablet, 'scale(0.9)')),
  megaphone: item('shout', at('both', ART.megaphone, 'translate(-8 -2) scale(-1 1)')),
  mic: item('sing', at('near', ART.mic, 'rotate(-40) scale(0.8)')),
  boom: item('boom', at('abs', boomPole, undefined, 'back')),
  // space / tools
  wrench: item('inspect', at('far', ART.wrench, 'rotate(-70) scale(0.9)')),
  plant: item('present', at('both', ART.plant, 'translate(0 -4)')),
  flag: item('march', at('near', ART.flag)),
  burger: item('eat', at('far', ART.burger, 'scale(0.7)')),
  // snow
  snowball: item('throw', at('near', ART.snowball, 'translate(0 -4) scale(0.8)')),
  cocoa: item('sip', at('both', ART.cocoa, 'scale(0.8)')),
  poles: item('ski', at('abs', skis, undefined, 'back'), at('far', pole(22, 34)), at('near', pole(24, 30))),
  snowboard: item('board', at('abs', board, undefined, 'back')),
  skis: item('shoulder', at('near', ART.skis, 'rotate(-20) translate(0 10) scale(0.8)', 'back')),
  // circus
  juggle: item('juggle', at('abs', balls)),
  hoop: item('hula', at('abs', hoopBack, undefined, 'back'), at('abs', hoopFront)),
  balloon: item('carry', at('near', ART.balloon, 'translate(2 4)')),
  popcorn: item('eat', at('near', ART.popcorn, 'scale(0.9)'), at('far', C(0, 0, 3.6, '#fff6c9', { sw: 1.3 }))),
  ticket: item('offer', at('far', ART.ticket, 'rotate(-10) scale(0.9)')),
  cottoncandy: item('carry', at('near', ART.cottoncandy, 'translate(0 4)')),
  // water / lab
  fish: item('present', at('both', ART.fish, 'scale(1.1)')),
  shell: item('offer', at('far', ART.shell, 'scale(0.9)')),
  starfish: item('cheer', at('near', ART.starfish, 'translate(2 -6) scale(0.9)')),
  flask: item('inspect', at('far', ART.flask, 'translate(0 -4) scale(0.85)')),
  clipboard: item('write', at('far', ART.clipboard, 'translate(4 0)'), at('near', pencil, 'rotate(-30)')),
  magnifier: item('inspect', at('far', ART.magnifier, 'rotate(-10)')),
  // food
  cake: item('present', at('both', ART.cake, 'translate(0 -2)')),
  cupcake: item('offer', at('far', ART.cupcake, 'translate(0 -6) scale(0.9)')),
  pie: item('present', at('both', ART.pie)),
  coffee: item('sip', at('both', ART.coffee, 'scale(0.8)')),
  croissant: item('eat', at('far', ART.croissant, 'scale(0.7)'), at('far', crumbs)),
  baguette: item('shoulder', at('near', ART.baguette, 'rotate(20) translate(0 6)', 'back')),
  rollingpin: item('roll', at('both', dough, 'translate(0 8)'), at('both', ART.rollingpin)),
  donut: item('eat', at('far', ART.donut, 'scale(0.7)')),
  tray: item('serve', at('near', ART.tray, 'translate(-2 -10)')),
  carrot: item('eat', at('far', ART.carrot, 'scale(0.8)')),
  pizza: item('eat', at('far', ART.pizza, 'rotate(30) scale(0.75)')),
  // adventure
  binoculars: item('peer', at('both', ART.binoculars, 'translate(-4 0) scale(0.9)')),
  map: item('read', at('both', ART.map, 'scale(1.1)')),
  telescope: item('peer', at('both', ART.telescope, 'translate(-10 -6) scale(-1 1) rotate(-10)')),
  compass: item('offer', at('far', ART.compass, 'scale(0.9)')),
  coins: item('present', at('both', ART.coins)),
  sword: item('lunge', at('far', ART.sword, 'rotate(-50)')),
  lantern: item('lead', at('far', ART.lantern, 'translate(0 16)')),
  stick: item('roast', at('far', ART.stick, 'rotate(-10)')),
  rod: item('fish', at('both', ART.rod, 'rotate(-30)')),
  flashlight: item('lead', at('far', ART.flashlight, 'scale(-1 1) rotate(30)')),
  // music
  guitar: item('strum', at('abs', guitar)),
  drumsticks: item('drum', at('far', stick('#e9c28f')), at('near', stick('#e9c28f'))),
  glowsticks: item('cheer', at('far', stick('#7ff0b8', 5)), at('near', stick('#ff7eb6', 5), 'scale(-1 1)')),
  sign: item('protest', at('abs', sign, undefined, 'back')),
  trophy: item('cheer', at('near', ART.trophy, 'translate(0 8)')),
  // reading / travel
  book: item('read', at('both', ART.book)),
  newspaper: item('read', at('both', ART.newspaper)),
  suitcase: item('carry', at('near', ART.suitcase)),
  umbrella: item('walk', at('near', ART.umbrella, 'translate(0 2)')),
  // museum
  bone: item('present', at('both', ART.bone, 'rotate(-10) scale(1.1)')),
  brush: item('garden', at('far', ART.brush, 'rotate(-60)')),
  egg: item('hug', at('both', ART.egg)),
  crystal: item('present', at('both', ART.crystal)),
  // vet
  kitten: item('hug', at('both', ART.kitten, 'translate(0 -2)')),
  puppy: item('hug', at('both', ART.puppy, 'translate(0 -2)')),
  medkit: item('carry', at('near', ART.medkit, 'translate(0 12)')),
  bottle: item('offer', at('far', ART.bottle, 'scale(0.9)')),
  // garden
  watering: item('pour', at('both', ART.watering, 'scale(-1 1) translate(-4 0)'), at('both', water)),
  flower: item('offer', at('far', ART.flower, 'translate(0 -6) scale(0.9)')),
  sunflower: item('side', at('near', ART.sunflower, 'translate(0 2)')),
  basket: item('walkHold', at('both', ART.basket)),
  trowel: item('garden', at('far', ART.trowel, 'rotate(-140)')),
  net: item('run', at('near', ART.net, 'rotate(10)')),
  seeds: item('garden', at('far', ART.seeds, 'scale(0.7) rotate(-20)'), at('far', seedsFall)),
  // spooky
  broom: item('sweep', at('both', ART.broom, 'rotate(35)')),
  wand: item('cast', at('near', ART.wand)),
  candy: item('carry', at('near', ART.candy, 'translate(0 14)')),
  potion: item('offer', at('far', ART.potion, 'translate(0 -4)')),
  skull: item('offer', at('far', ART.skull, 'translate(0 -4) scale(0.9)')),
  gift: item('present', at('both', ART.gift)),
};

export { OUT };
