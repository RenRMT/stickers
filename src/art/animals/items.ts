// How each held item is used: the activity pose it implies and where its parts go.
//   grip 'far' | 'near' -> drawn at that paw;  'both' -> midway between the paws;
//   'abs' -> drawn in canvas coordinates (skis under the feet, a hoop round the waist).
// Layers: 'back' = behind the whole figure, 'front' (default) = over body/arms, under the paws.

import { C, E, L, P, R, sparkle, tube, OUT } from './pen';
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
const pencil = R(-1.6, -12, 3.2, 14, 1, '#fbd677', { sw: 1.2 }) + P('M-1.6 -12 L0 -16 L1.6 -12 Z', '#f6d4ac', { sw: 1 });
const skis =
  P('M24 136 L98 136 L98 141 L22 141 Q14 141 14 134 Q18 136 24 136 Z', '#ee7773', { sw: 2 }) +
  P('M30 131 L104 131 L104 135 L28 135 Q20 135 20 129 Q24 131 30 131 Z', '#f79693', { sw: 2 });
const board = R(18, 133, 86, 9, 4.5, '#848fe8') + L('M30 137.5 H92', '#ffffff', 2) + C(61, 137.5, 2.5, '#fde17f', { s: false });
const pole = (dx: number, dy: number) => L(`M0 0 L${dx} ${dy}`, '#8f9bb3', 3) + C(dx * 0.86, dy * 0.86, 3, '#ee7773', { sw: 1.3 });
const boomPole = L('M86 56 L8 -6', '#9aa6b2', 4.5) + E(4, -10, 12, 7, '#c9ccd6', { t: 'rotate(38 4 -10)' }) + L('M-2 -12 l8 6 M2 -16 l8 6', '#9aa6b2', 1.4);
const hoopBack = P('M24 106 Q60 88 96 100', 'none', { sw: 7 }) + P('M24 106 Q60 88 96 100', 'none', { s: '#f489b2', sw: 3.5 });
const hoopFront = P('M24 106 Q58 124 96 100', 'none', { sw: 7 }) + P('M24 106 Q58 124 96 100', 'none', { s: '#f489b2', sw: 3.5 });
const balls = C(18, 34, 6.5, '#ee7773') + C(52, -24, 6.5, '#fde17f') + C(100, 30, 6.5, '#6bc5a5') + L('M20 22 Q26 -10 44 -22 M60 -24 Q90 -16 98 18', OUT, 1.4, { op: 0.35 });
const water = L('M-26 -18 Q-34 -6 -34 6 M-30 -18 Q-40 -4 -42 8', '#8bd1df', 2, { op: 0.9 }) + C(-36, 12, 1.8, '#8bd1df', { s: false }) + C(-42, 14, 1.6, '#8bd1df', { s: false });
const seedsFall = C(-6, 10, 1.4, '#8a5b3e', { s: false }) + C(-2, 16, 1.4, '#8a5b3e', { s: false }) + C(-8, 20, 1.4, '#8a5b3e', { s: false });
const dough = E(0, 6, 18, 5, '#fff3d7') + C(-6, 4, 1, '#e8c494', { s: false });
const crumbs = sparkle(-10, -6, 3, '#fde17f');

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
  balloon: item('carry', at('near', ART.balloon, undefined, 'back')),
  popcorn: item('eat', at('near', ART.popcorn, 'scale(0.9)'), at('far', C(0, 0, 3.6, '#fff6cb', { sw: 1.3 }))),
  ticket: item('offer', at('far', ART.ticket, 'rotate(-10) scale(0.9)')),
  cottoncandy: item('carry', at('near', ART.cottoncandy, 'translate(0 4)')),
  // new year
  sparkler: item('sparkle', at('far', ART.sparkler, 'rotate(-35)')),
  toast: item('offer', at('far', ART.toast, 'translate(0 -2) rotate(-8) scale(1.1)')),
  partyhorn: item('shout', at('both', ART.partyhorn, 'translate(-6 -6) rotate(6)')),
  rocket: item('hug', at('both', ART.rocket, 'translate(-3 9) rotate(-10) scale(0.8)')),
  // water / lab
  fish: item('present', at('both', ART.fish, 'scale(1.1)')),
  shell: item('offer', at('far', ART.shell, 'translate(-1 -6)')),
  starfish: item('cheer', at('near', ART.starfish, 'translate(2 -6) scale(0.9)')),
  flask: item('inspect', at('far', ART.flask, 'translate(0 -4) scale(0.85)')),
  clipboard: item('write', at('far', ART.clipboard, 'translate(4 0)'), at('near', pencil, 'rotate(-30)')),
  magnifier: item('inspect', at('far', ART.magnifier, 'rotate(-10)')),
  // food
  cake: item('present', at('both', ART.cake, 'translate(0 -2)')),
  cupcake: item('offer', at('far', ART.cupcake, 'translate(0 -6) scale(0.9)')),
  pie: item('present', at('both', ART.pie)),
  coffee: item('sip', at('both', ART.coffee, 'scale(0.8)')),
  croissant: item('eat', at('far', ART.croissant, 'translate(-2 -5) scale(0.95)'), at('far', crumbs)),
  baguette: item('shoulder', at('near', ART.baguette, 'rotate(20) translate(0 6)', 'back')),
  rollingpin: item('roll', at('both', dough, 'translate(0 8)'), at('both', ART.rollingpin)),
  donut: item('eat', at('far', ART.donut, 'scale(0.95)')),
  tray: item('serve', at('near', ART.tray, 'translate(-2 -10)')),
  carrot: item('eat', at('far', ART.carrot, 'scale(0.8)')),
  pizza: item('eat', at('far', ART.pizza, 'rotate(30) scale(0.75)')),
  // adventure
  binoculars: item('peer', at('both', ART.binoculars, 'translate(-4 0) scale(0.9)')),
  map: item('read', at('both', ART.map, 'scale(1.1)')),
  telescope: item('peer', at('both', ART.telescope, 'translate(-10 -6) scale(-1 1) rotate(-10)')),
  compass: item('offer', at('far', ART.compass, 'scale(0.9)')),
  coins: item('present', at('both', ART.coins)),
  sword: item('lunge', at('far', ART.sword, 'rotate(-34) scale(1.05)')),
  lantern: item('lead', at('far', ART.lantern, 'translate(-1 19) scale(1.12)')),
  stick: item('roast', at('far', ART.stick, 'rotate(-10)')),
  rod: item('fish', at('both', ART.rod, 'rotate(-30)')),
  flashlight: item('lead', at('far', ART.flashlight, 'rotate(-51)')),
  // music
  guitar: item('strum', at('abs', ART.guitar)),
  drumsticks: item('drum', at('far', stick('#e8c494')), at('near', stick('#e8c494'))),
  glowsticks: item('cheer', at('far', stick('#8eebb9', 5)), at('near', stick('#f489b2', 5), 'scale(-1 1)')),
  sign: item('protest', at('abs', ART.sign, undefined, 'back')),
  trophy: item('cheer', at('near', ART.trophy, 'translate(2 4) scale(1.05)')),
  // reading / travel
  book: item('read', at('both', ART.book)),
  newspaper: item('read', at('both', ART.newspaper)),
  suitcase: item('carry', at('near', ART.suitcase)),
  umbrella: item('walk', at('near', ART.umbrella, 'rotate(8) scale(1.14)', 'back')),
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
  flower: item('offer', at('far', ART.flower, 'translate(-2 -10) rotate(-10) scale(1.15)')),
  sunflower: item('side', at('near', ART.sunflower, 'rotate(7)')),
  basket: item('walkHold', at('both', ART.basket)),
  trowel: item('garden', at('far', ART.trowel, 'rotate(-140)')),
  net: item('run', at('near', ART.net, 'rotate(10)')),
  seeds: item('garden', at('far', ART.seeds, 'scale(0.7) rotate(-20)'), at('far', seedsFall)),
  // spooky
  broom: item('sweep', at('both', ART.broom, 'translate(3 5) rotate(60)')),
  wand: item('cast', at('near', ART.wand)),
  candy: item('carry', at('near', ART.candy, 'translate(0 14)')),
  potion: item('offer', at('far', ART.potion, 'translate(0 -4)')),
  skull: item('offer', at('far', ART.skull, 'translate(0 -4) scale(0.9)')),
  gift: item('present', at('both', ART.gift)),
  // library
  bookpile: item('front', at('both', ART.bookpile, 'translate(0 -4)')),
  pillow: item('front', at('both', ART.pillow, 'translate(0 -4) scale(1.15)')),
  // park
  icecream: item('side', at('near', ART.icecream)),
  bucket: item('low-out', at('far', ART.bucket, 'translate(0 1)', 'back'), at('near', ART.trowel)),
  kite: item('down-up', at('near', ART.kite)),
  beachball: item('front', at('both', ART.beachball, 'scale(1.1)')),
  // theater
  theatermask: item('side', at('near', ART.theatermask)),
  baton: item('up-up', at('far', ART.baton, undefined, 'back')),
  paintbrush: item('side', at('near', ART.paintbrush)),
  bouquet: item('out-out', at('near', ART.bouquet)),
  // beach
  surfboard: item('out-down', at('far', ART.surfboard, undefined, 'back')),
  rescueboard: item('out-down', at('far', ART.rescueboard, undefined, 'back')),
  swimring: item('up-up', at('abs', ART.swimring, 'translate(60 106)')),
  shavedice: item('side', at('near', ART.shavedice)),
  coconut: item('front', at('both', ART.coconut, 'translate(0 -4)')),
  // grocery store
  groceries: item('front', at('both', ART.groceries, 'translate(0 -5) scale(1.05)')),
  cheese: item('front', at('both', ART.cheese, 'translate(0 -5) scale(1.4)')),
  milk: item('side', at('near', ART.milk)),
  watermelon: item('front', at('both', ART.watermelon, 'translate(0 -1)')),
  icepop: item('side', at('near', ART.icepop)),
  shoppinglist: item('side', at('near', ART.shoppinglist)),
  eggs: item('front', at('both', ART.eggs, 'translate(0 -1)')),
  cereal: item('down-up', at('near', ART.cereal)),
  // school
  pointer: item('up-down', at('far', ART.pointer, undefined, 'back')),
  basketball: item('side', at('near', ART.basketball, 'translate(3 -2)')),
  phone: item('side', at('near', ART.phone)),
  skateboard: item('out-down', at('far', ART.skateboard, undefined, 'back')),
  schoolbooks: item('front', at('both', ART.schoolbooks)),
  waterbottle: item('side', at('near', ART.waterbottle)),
  diploma: item('down-up', at('near', ART.diploma)),
  // second-hand shop
  pricetag: item('down-up', at('near', ART.pricetag)),
  handmirror: item('down-up', at('near', ART.handmirror)),
  record: item('down-out', at('near', ART.record)),
  lamp: item('down-out', at('near', ART.lamp)),
  boots: item('down-out', at('near', ART.boots)),
  teapot: item('front', at('both', ART.teapot, 'translate(0 -3)')),
  rabbit: item('front', at('both', ART.rabbit, 'translate(0 -3)')),
  alarmclock: item('front', at('both', ART.alarmclock, 'translate(0 -3)')),
  knitting: item('front', at('both', ART.knitting, 'translate(0 -3)')),
  snowglobe: item('front', at('both', ART.snowglobe, 'translate(0 -3)')),
  // airport
  toyplane: item('down-up', at('near', ART.toyplane)),
  passport: item('down-up', at('near', ART.passport)),
};
