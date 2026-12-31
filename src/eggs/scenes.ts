// The easter eggs of every scene, called "wishes" in the app: the hints are what the player reads.
//
// Every scene has four, in this order (test/wishes.test.ts checks the rules):
//   1, 2  only stickers of the small scene (`stickers`, and the player's own)
//   3     only stickers of the extended scene (`extended`)
//   4     stickers of both
// Each wish needs at least one character (isCharacter), and a sticker takes part in at most one wish of its
// scene. My room is the exception: the player's own sticker is the only character there, so it is in all four
// and doesn't count as a sticker of the small scene.
// Pick characters whose pose suits the wish: a sleepy one for the tent, a seated one for the wheelbarrow.
//
// The ids are in the saved progress of players. A wish that takes the place of another one keeps its id,
// also when that no longer describes it, so nobody loses a place or a bonus sticker.

import { AVATAR_ID } from '../world';
import type { EggDef, Geo } from './engine';
import { facing, group, inside, near } from './engine';
import { ICON, around, beam, burst, confetti, drops, hearts, notes, rise, say, sparkles, steam, waterBubbles, zzz } from './fx';

const pick = (gs: Geo[], sid: string) => gs.find((g) => g.p.sid === sid);
/** The sticker that speaks for a group: a preferred one if present, else the one drawn on top. */
const speaker = (gs: Geo[], ...prefer: string[]) => prefer.map((s) => pick(gs, s)).find(Boolean) ?? gs[gs.length - 1];

export const EGGS: Record<string, EggDef[]> = {
  // the only character here is the player's own, so it takes part in every wish
  myroom: [
    near({
      id: 'hug', title: 'Best friends', hint: 'Your teddy would love a hug.',
      a: AVATAR_ID, b: 'room-teddy',
      fx: (me, teddy) => say(me, '', { icon: ICON.heart() }) + hearts(teddy),
    }),
    inside({
      id: 'bed', title: 'Sweet dreams', hint: 'Yawn… time to get cosy in bed.',
      inner: AVATAR_ID, box: 'room-bed', at: 'feet', zone: [0.05, 0, 0.95, 0.85],
      fx: (me) => zzz(me),
    }),
    facing({
      id: 'read', title: 'Stargazing', hint: 'What would the stars look like from up close?',
      who: AVATAR_ID, at: 'room-telescope',
      fx: (me, telescope) => say(me, 'Wow!') + sparkles(telescope),
    }),
    group({
      id: 'play', title: 'Playtime', hint: 'Play with the blocks, the toy chest and the toy rocket, all together.',
      members: [AVATAR_ID, 'room-blocks', 'room-toys', 'room-rocket'],
      fx: (gs) => confetti(gs) + say(speaker(gs, AVATAR_ID), 'Playtime!'),
    }),
  ],

  underwater: [
    near({
      id: 'tank', title: 'Window shopping', hint: 'A kitty with a fish wonders what else is swimming around.',
      a: 'sea-cat-fish', b: 'sea-tank',
      fx: (cat, tank) => say(tank, '!', { side: Math.sign(tank.x - cat.x) }) + say(cat, '', { icon: ICON.heart() }),
    }),
    facing({
      id: 'eureka', title: 'A new discovery', hint: 'The researcher with a magnifier wants to study someone with eight arms.',
      who: 'sea-raccoon-mag', at: 'sea-octopus',
      fx: (r, it) => say(r, 'Eureka!') + sparkles(it),
    }),
    group({
      id: 'lab', title: 'Counting sea life', hint: 'The lab chief writes down what lives on the reef: something colourful, and something wobbly.',
      members: ['sea-bear-clip', 'sea-coral', 'sea-jelly'], require: ['sea-bear-clip'],
      fx: (gs) => say(pick(gs, 'sea-bear-clip')!, '', { icon: ICON.check() }) + sparkles(around(gs), '#fff38a'),
    }),
    inside({
      id: 'dive', title: 'Submarine crew', hint: 'The duck is waving at the submarine. Can it come along?',
      inner: 'sea-duck-wave', box: 'sea-sub',
      fx: (_d, sub) => waterBubbles(sub) + say(sub, 'Dive, dive!', { dx: sub.hw * 0.4 }),
    }),
  ],

  bakery: [
    near({
      id: 'barista', title: 'Fresh brew', hint: 'The barista wants to get back to work.',
      a: 'bake-cat-coffee', b: 'bake-coffee',
      fx: (cat, machine) => steam(machine) + say(cat, 'Latte?'),
    }),
    facing({
      id: 'sweet-tooth', title: 'Eyes on the cake', hint: 'Someone eating a donut still has room for a bigger treat.',
      who: 'bake-dog-donut', at: 'bake-cake',
      fx: (dog, cake) => say(dog, 'Yum!') + sparkles(cake, '#ff9fc0'),
    }),
    inside({
      id: 'birthday', title: 'Rolling the dough', hint: 'The baker with the rolling pin needs a counter to work at.',
      inner: 'bake-bear-pin', box: 'bake-counter', zone: [0.05, -0.15, 0.95, 0.9],
      fx: (bear) => say(bear, 'Roll, roll!') + sparkles(bear, '#ffffff', 4),
    }),
    group({
      id: 'queue', title: 'Busy morning', hint: 'The mouse wants to pay for a croissant. Let it queue at the cash register with two more customers.',
      members: ['bake-register', 'bake-mouse-croissant', 'bake-bunny-cupcake', 'bake-fox-baguette', 'bake-panda-pie', 'bake-duck-tray', 'bake-hamster-candy'],
      require: ['bake-mouse-croissant', 'bake-register'], min: 4,
      fx: (gs) => {
        const till = pick(gs, 'bake-register')!;
        return say(till, 'Next, please!', { side: 1 }) + rise(till, [ICON.coin(), ICON.coin(), ICON.coin()]);
      },
    }),
  ],

  pirate: [
    near({
      id: 'parrot', title: "Captain's parrot", hint: 'The parrot misses its captain.',
      a: 'pir-parrot', b: 'pir-bear-captain',
      fx: (parrot, cap) => say(parrot, 'Squawk!') + hearts(cap, 2),
    }),
    inside({
      id: 'nest', title: "Crow's nest", hint: 'The mouse lookout wants the best view on the ship.',
      inner: 'pir-mouse-flag', box: 'pir-mast', at: 'feet', zone: [0.2, 0.25, 0.8, 0.6],
      fx: (mouse) => say(mouse, 'Land ho!') + sparkles(mouse, '#ffffff', 4),
    }),
    group({
      id: 'shanty', title: 'Plotting a course', hint: 'The navigator has a map. Bring a compass, and some light to read by.',
      members: ['pir-raccoon-map', 'pir-fox-compass', 'pir-lantern'], require: ['pir-raccoon-map'],
      fx: (gs) => say(pick(gs, 'pir-raccoon-map')!, 'That way!') + sparkles(pick(gs, 'pir-lantern')!),
    }),
    facing({
      id: 'loot', title: 'Safe and sound', hint: 'The cat has its paws full of gold, and looks for a place to keep it.',
      who: 'pir-cat-coins', at: 'pir-chest',
      fx: (cat, chest) => say(cat, 'All mine!') + sparkles(chest) + rise(cat, [ICON.coin(), ICON.coin(), ICON.coin()]),
    }),
  ],

  camp: [
    near({
      id: 'mallow', title: 'Golden marshmallow', hint: "The marshmallows won't toast by themselves.",
      a: 'camp-fox-mallow', b: 'camp-fire',
      fx: (fox) => say(fox, 'Perfect!') + sparkles(fox, '#ffb347', 4),
    }),
    inside({
      id: 'tent', title: 'Tucked in', hint: 'The sleepy sheep needs a proper bed for the night.',
      inner: 'camp-sheep-sleep', box: 'camp-tent', zone: [0.15, 0.2, 0.85, 0.95],
      fx: (_s, tent) => zzz(tent, tent.hw * 0.2),
    }),
    facing({
      id: 'birdwatch', title: 'Who lives here?', hint: 'The mouse shines its flashlight around the cave. Is that a red hat?',
      who: 'camp-mouse-torch', at: 'camp-mushroom',
      fx: (mouse, shroom) => beam(mouse, shroom) + say(mouse, 'Oh, hello!') + hearts(shroom, 2),
    }),
    group({
      id: 'story', title: 'Campfire stories', hint: 'The hedgehog reads a story by the log seat. Who else comes to listen? There is room for two.',
      members: ['camp-hedgehog-book', 'camp-log', 'camp-dog-cocoa', 'camp-bear-lantern', 'camp-beaver-basket', 'camp-raccoon-rod', 'camp-frog-bino'],
      require: ['camp-hedgehog-book', 'camp-log'], min: 4,
      fx: (gs) => say(pick(gs, 'camp-hedgehog-book')!, 'Once upon a time…') + sparkles(around(gs), '#ffb347'),
    }),
  ],

  museum: [
    near({
      id: 'bone', title: 'Missing piece', hint: 'The dinosaur skeleton seems to be missing a bone.',
      a: 'mus-mouse-bone', b: 'mus-skeleton', clue: 1,
      fx: (mouse, dino) => say(mouse, 'Found it!') + sparkles(dino),
    }),
    facing({
      id: 'snapshot', title: 'Say cheese!', hint: 'The panda tourist wants a photo of the ancient vase.',
      who: 'mus-panda-photo', at: 'mus-vase', range: 400,
      fx: (panda, it) => burst(it.x, it.y, it.k) + say(panda, 'Click!'),
    }),
    group({
      id: 'tour', title: 'Fossil dig', hint: 'The fossil hunter has a brush. Find the bucket, and something very old to clean.',
      members: ['mus-cat-brush', 'mus-ammonite', 'mus-bucket'], require: ['mus-cat-brush'],
      fx: (gs) => say(pick(gs, 'mus-cat-brush')!, 'So old!') + sparkles(pick(gs, 'mus-ammonite')!),
    }),
    inside({
      id: 'bench', title: 'A quiet spot', hint: 'The sheep would love to read its book on something comfortable.',
      inner: 'mus-sheep-book', box: 'mus-bench', at: 'feet', zone: [0.08, 0.05, 0.92, 0.75],
      fx: (sheep) => say(sheep, 'Ahh...') + hearts(sheep, 2),
    }),
  ],

  train: [
    near({
      id: 'welcome', title: 'Welcome home', hint: 'Someone with a gift is waiting for a traveller with a suitcase.',
      a: 'tr-pig-gift', b: 'tr-bunny-case',
      fx: (pig, bunny) => say(pig, 'Welcome back!') + hearts(bunny),
    }),
    facing({
      id: 'tickets', title: 'Ticket check', hint: 'The conductor and the cat with a ticket should look at each other.',
      who: 'tr-bear-conductor', at: 'tr-cat-ticket', mutual: true,
      fx: (bear, cat) => say(bear, 'Tickets, please!') + say(cat, '', { icon: ICON.check() }),
    }),
    group({
      id: 'depart', title: 'All aboard!', hint: 'A carriage is waiting for a newspaper reader, a tourist with a map and a mouse with an umbrella.',
      members: ['tr-carriage', 'tr-dog-paper', 'tr-panda-map', 'tr-mouse-umbrella'], require: ['tr-carriage'],
      fx: (gs) => say(pick(gs, 'tr-carriage')!, 'All aboard!') + confetti(gs),
    }),
    inside({
      id: 'window', title: 'Luggage ride', hint: 'The duck with the balloon wants a ride on something with wheels.',
      inner: 'tr-duck-balloon', box: 'tr-cart',
      fx: (p) => say(p, 'Wheee!') + hearts(p, 2),
    }),
  ],

  vet: [
    facing({
      id: 'xray', title: "Doctor's check", hint: 'The bear doctor wants a look at the X-ray.',
      who: 'vet-bear-doc', at: 'vet-xray',
      fx: (doc, box) => say(doc, 'All healthy!') + sparkles(box, '#bff3ff'),
    }),
    inside({
      id: 'bed', title: 'Sweet dreams', hint: 'The cat with a bump needs a rest in a cosy bed.',
      inner: 'vet-cat-patient', box: 'vet-bed', at: 'feet', zone: [0, -0.2, 1, 1.2],
      fx: (p) => zzz(p),
    }),
    group({
      id: 'team', title: 'Great teamwork', hint: 'The pig has to take its medicine at the exam table. The nurse and the helper come along.',
      members: ['vet-pig-bottle', 'vet-table', 'vet-raccoon-clip', 'vet-mouse-scrubs'], require: ['vet-pig-bottle'],
      fx: (gs) => confetti(gs) + say(pick(gs, 'vet-pig-bottle')!, 'Thank you!'),
    }),
    near({
      id: 'gift', title: 'Get well soon', hint: 'The koala has a gift for a patient with a cone.',
      a: 'vet-koala-gift', b: 'vet-dog-cone',
      fx: (koala, patient) => say(koala, 'Get well soon!') + hearts(patient),
    }),
  ],

  concert: [
    near({
      id: 'drums', title: 'Drum solo', hint: "The drummer can't play without a drum kit.",
      a: 'rock-bear-drums', b: 'rock-drums',
      fx: (bear, kit) => say(bear, 'Ba-dum tss!') + sparkles(kit),
    }),
    inside({
      id: 'amp', title: 'Standing on the amp', hint: 'A guitarist wants to climb up high for the big finale.',
      inner: ['rock-tiger-guitar', 'rock-fox-bass'], box: 'rock-amp', at: 'feet', layer: 'above', zone: [0.08, 0, 0.92, 0.55],
      fx: (g) => say(g, 'Rock on!') + sparkles(g, '#ffd23f', 6),
    }),
    group({
      id: 'band', title: 'Dance party', hint: 'Two fans with glow sticks and a sign want to dance under something glittery.',
      members: ['rock-disco', 'rock-panda-glow', 'rock-sheep-sign'], require: ['rock-disco'], clue: 1, gap: 140,
      fx: (gs) => say(pick(gs, 'rock-panda-glow')!, 'Encore!') + notes(around(gs)) + confetti(gs),
    }),
    facing({
      id: 'photo', title: 'Front row photo', hint: 'The photographer wants a picture of the winner of the award.',
      who: 'rock-duck-photo', at: 'rock-penguin-trophy', range: 400,
      fx: (duck, star) => burst(star.x, star.y, star.k) + say(duck, 'Click!'),
    }),
  ],

  garden: [
    facing({
      id: 'chase', title: 'Bug hunt', hint: 'The cat with a net is looking for something buzzy.',
      who: 'gar-cat-net', at: 'gar-bee',
      fx: (cat, bee) => say(cat, '!') + say(bee, 'Bzz?', { side: cat.dir }),
    }),
    group({
      id: 'watering', title: 'Watering team', hint: 'Both waterers should water a plant together.',
      members: ['gar-bear-water', 'gar-duck-water', 'gar-sunflower', 'gar-pot-blue', 'gar-plant'],
      require: ['gar-bear-water', 'gar-duck-water'], min: 3,
      fx: (gs) => gs.filter((g) => !g.p.sid.endsWith('-water')).map((p) => drops(p) + sparkles(p, '#bdf5a0', 3)).join(''),
    }),
    near({
      id: 'pollen', title: 'Green paws', hint: 'The squirrel is sowing seeds. Where will they grow into flowers?',
      a: 'gar-squirrel-seeds', b: ['gar-box', 'gar-pot-pink'],
      fx: (squirrel, box) => say(squirrel, 'Grow!') + sparkles(box, '#bdf5a0'),
    }),
    inside({
      id: 'barrow', title: 'Wheelbarrow ride', hint: 'The pig would rather sit than walk. Can something take it for a ride?',
      inner: 'gar-pig-mud', box: 'gar-barrow',
      zone: [0.1, 0.05, 0.9, 0.8],
      fx: (g) => say(g, 'Wheee!') + sparkles(g, '#ffffff', 4),
    }),
  ],

  haunted: [
    near({
      id: 'brew', title: 'Potion class', hint: "The frog's potion needs a cauldron.",
      a: 'hh-frog-potion', b: 'hh-cauldron',
      fx: (frog, pot) => say(frog, 'Bubble bubble!') +
        rise(pot, ['#7ff0b8', '#c9b3ff', '#7ff0b8'].map((c) => `<circle r="8" fill="${c}" stroke="#3b2f2f" stroke-width="2"/>`), { spread: 0.25 }),
    }),
    facing({
      id: 'boo', title: "Who's there?", hint: "Shine the explorer's flashlight at something spooky.",
      who: 'hh-raccoon-torch', at: 'hh-ghost', range: 380,
      fx: (r, ghost) => beam(r, ghost) + say(ghost, 'Boo!', { side: -r.dir }) + say(r, 'Eek!'),
    }),
    near({
      id: 'web', title: 'Lights on!', hint: 'The attic is so dark. The mouse with the lantern can light the candles.',
      a: 'hh-mouse-lantern', b: 'hh-candles',
      fx: (mouse, candles) => say(mouse, 'Much better!') + sparkles(candles),
    }),
    group({
      id: 'trick', title: 'Trick or treat!', hint: 'The mummy wants to go trick-or-treating with two friends in costume.',
      members: ['hh-panda-mummy', 'hh-bunny-pumpkin', 'hh-sheep-candy', 'hh-redpanda-space', 'hh-bear-vampire', 'hh-fox-wizard'],
      require: ['hh-panda-mummy'], min: 3,
      fx: (gs) => say(speaker(gs, 'hh-bunny-pumpkin', 'hh-sheep-candy'), 'Trick or treat!') + confetti(gs),
    }),
  ],

  newyear: [
    near({
      id: 'cheers', title: 'Cheers!', hint: 'Two friends with a drink want to clink their cups.',
      a: 'ny-penguin-toast', b: 'ny-bear-cocoa',
      fx: (p, b) => say(p, 'Cheers!') + sparkles(b),
    }),
    inside({
      id: 'cosy', title: 'Snuggled up', hint: 'It is a cold night. Would you like to sit on something soft?',
      inner: AVATAR_ID, box: 'ny-blanket', at: 'feet', layer: 'above', zone: [0.08, 0.05, 0.92, 0.95],
      fx: (me) => say(me, '', { icon: ICON.heart() }) + hearts(me, 2),
    }),
    facing({
      id: 'clock', title: 'Ready for take-off', hint: 'The mouse with a little rocket is looking for a big one.',
      who: 'ny-mouse-rocket', at: 'ny-rocket',
      fx: (mouse, rocket) => say(mouse, 'Whoosh!') + sparkles(rocket),
    }),
    group({
      id: 'countdown', title: 'Happy New Year!', hint: 'The dog with the megaphone counts down by the clock, with two friends.',
      members: ['ny-dog-countdown', 'ny-clock', 'ny-panda-star', 'ny-bunny-dance', 'ny-cat-sparkler', 'ny-fox-horn'],
      require: ['ny-dog-countdown', 'ny-clock'], min: 4,
      fx: (gs) => confetti(gs) + say(pick(gs, 'ny-dog-countdown')!, '3, 2, 1...'),
    }),
  ],
};
