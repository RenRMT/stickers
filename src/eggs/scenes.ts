// The easter eggs of every scene, called "wishes" in the app: the hints are what the player reads. Each scene has one of each kind: two stickers close together
// (near), a character looking at something (facing), a sticker in or on another (inside), and
// a group standing together (group). The last one is kept secret until the others came true, and opens the
// extended scene. So every wish must be possible with the stickers of the small scene (`stickers`, not `extended`).

import { AVATAR_ID } from '../world';
import type { EggDef, Geo } from './engine';
import { facing, group, inside, near } from './engine';
import { ICON, around, beam, burst, confetti, drops, flightPath, hearts, icon, notes, rise, say, sparkles, steam, waterBubbles, zzz } from './fx';

const pick = (gs: Geo[], sid: string) => gs.find((g) => g.p.sid === sid);
/** The sticker that speaks for a group: a preferred one if present, else the one drawn on top. */
const speaker = (gs: Geo[], ...prefer: string[]) => prefer.map((s) => pick(gs, s)).find(Boolean) ?? gs[gs.length - 1];

export const EGGS: Record<string, EggDef[]> = {
  myroom: [
    near({
      id: 'hug', title: 'Best friends', hint: 'Your teddy would love a hug.',
      a: AVATAR_ID, b: 'room-teddy',
      fx: (me, teddy) => say(me, '', { icon: ICON.heart() }) + hearts(teddy),
    }),
    facing({
      id: 'read', title: 'Story time', hint: 'Look for a good story on the bookshelf.',
      who: AVATAR_ID, at: 'room-shelf', range: 400,
      fx: (me, shelf) => say(me, 'This one!') + sparkles(shelf),
    }),
    inside({
      id: 'bed', title: 'Sweet dreams', hint: 'Yawn… time to get cosy in bed.',
      inner: AVATAR_ID, box: 'room-bed', at: 'feet', zone: [0.05, 0, 0.95, 0.85],
      fx: (me) => zzz(me),
    }),
    group({
      id: 'play', title: 'Playtime', hint: 'Play with the teddy, the blocks and the toy chest, all together.',
      members: [AVATAR_ID, 'room-teddy', 'room-blocks', 'room-toys'],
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
      id: 'eureka', title: 'A new discovery', hint: 'The researcher with a magnifier needs a sea creature to study.',
      who: 'sea-raccoon-mag', at: ['sea-octopus', 'sea-jelly', 'sea-coral'],
      fx: (r, it) => say(r, 'Eureka!') + sparkles(it),
    }),
    inside({
      id: 'dive', title: 'Submarine crew', hint: 'A diver would love a ride in the submarine.',
      inner: ['sea-frog-diver', 'sea-turtle-torch', 'sea-dog-star', 'sea-duck-wave'], box: 'sea-sub',
      fx: (_d, sub) => waterBubbles(sub) + say(sub, 'Dive, dive!', { dx: sub.hw * 0.4 }),
    }),
    group({
      id: 'lab', title: 'Big idea!', hint: 'Three lab workers put their heads together.',
      members: ['sea-penguin-flask', 'sea-raccoon-mag', 'sea-mouse-tablet', 'sea-robot', 'sea-bear-clip'], min: 3,
      fx: (gs) => say(speaker(gs, 'sea-penguin-flask'), '', { icon: ICON.bulb() }) + sparkles(around(gs), '#fff38a'),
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
      id: 'birthday', title: 'Party time', hint: 'The party cake belongs on top of a table.',
      inner: 'bake-cake', box: 'bake-table', at: 'feet', layer: 'above', zone: [0.08, 0, 0.92, 0.6],
      fx: (cake) => confetti([cake]) + say(cake, 'Happy birthday!', { side: 1 }),
    }),
    group({
      id: 'queue', title: 'Busy morning', hint: 'The cash register needs a queue of three customers.',
      members: ['bake-register', 'bake-bunny-cupcake', 'bake-fox-baguette', 'bake-panda-pie', 'bake-duck-tray', 'bake-dog-donut', 'bake-hamster-candy', 'bake-sheep-cake', 'bake-mouse-croissant', 'bake-hedgehog-cocoa'],
      require: ['bake-register'], min: 4,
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
    facing({
      id: 'loot', title: 'Spotted the loot', hint: 'The dog on watch should keep an eye out for treasure.',
      who: 'pir-dog-bino', at: 'pir-chest', range: 420,
      fx: (dog, chest) => say(dog, 'Treasure!') + sparkles(chest),
    }),
    inside({
      id: 'nest', title: "Crow's nest", hint: 'The mouse lookout wants the best view on the ship.',
      inner: 'pir-mouse-flag', box: 'pir-mast', at: 'feet', zone: [0.2, 0.25, 0.8, 0.6],
      fx: (mouse) => say(mouse, 'Land ho!') + sparkles(mouse, '#ffffff', 4),
    }),
    group({
      id: 'shanty', title: 'Sea shanty', hint: 'Gather four of the crew for a song.',
      members: ['pir-bear-captain', 'pir-tiger-sword', 'pir-penguin-wave', 'pir-mouse-flag', 'pir-bunny-rod', 'pir-dog-bino', 'pir-monkey-dance', 'pir-raccoon-map', 'pir-cat-coins', 'pir-fox-compass', 'pir-otter-fish'],
      min: 4,
      fx: (gs) => say(speaker(gs, 'pir-bear-captain'), 'Yo ho ho!') + gs.filter((_, i) => i % 2).map((g) => notes(g)).join(''),
    }),
  ],

  camp: [
    near({
      id: 'mallow', title: 'Golden marshmallow', hint: "The marshmallows won't toast by themselves.",
      a: 'camp-fox-mallow', b: 'camp-fire',
      fx: (fox) => say(fox, 'Perfect!') + sparkles(fox, '#ffb347', 4),
    }),
    facing({
      id: 'birdwatch', title: 'Birdwatching', hint: 'The birdwatcher should look over at the trees.',
      who: 'camp-frog-bino', at: 'camp-pine', range: 400,
      fx: (frog, pine) => icon(pine.x + pine.hw * 0.15, pine.top + pine.hh * 0.45, pine.k, ICON.bird()) +
        say(pine, 'Tweet!', { side: -frog.dir, dy: pine.hh * 0.2 }) + say(frog, 'Spotted!'),
    }),
    inside({
      id: 'tent', title: 'Tucked in', hint: 'The sleepy sheep needs a proper bed for the night.',
      inner: 'camp-sheep-sleep', box: 'camp-tent', zone: [0.15, 0.2, 0.85, 0.95],
      fx: (_s, tent) => zzz(tent, tent.hw * 0.2),
    }),
    group({
      id: 'story', title: 'Campfire stories', hint: 'Gather three campers around the fire.',
      members: ['camp-fire', 'camp-bear-lantern', 'camp-fox-mallow', 'camp-raccoon-rod', 'camp-sheep-sleep', 'camp-frog-bino', 'camp-dog-cocoa', 'camp-beaver-basket', 'camp-bunny-guitar', 'camp-panda-map', 'camp-mouse-torch', 'camp-hedgehog-book', 'camp-sloth-rest'],
      require: ['camp-fire'], min: 4,
      fx: (gs) => {
        const fire = pick(gs, 'camp-fire')!;
        const teller = speaker(gs.filter((g) => g !== fire), 'camp-hedgehog-book');
        return say(teller, 'Once upon a time…') + rise(fire, [ICON.sparkle('#ffb347', 6), ICON.sparkle('#ffe066', 5), ICON.sparkle('#ff7a3d', 6)]);
      },
    }),
  ],

  museum: [
    near({
      id: 'bone', title: 'Missing piece', hint: 'The dinosaur skeleton seems to be missing a bone.',
      a: 'mus-mouse-bone', b: 'mus-skeleton', clue: 1,
      fx: (mouse, dino) => say(mouse, 'Found it!') + sparkles(dino),
    }),
    facing({
      id: 'snapshot', title: 'Say cheese!', hint: 'The panda tourist wants a photo of an exhibit.',
      who: 'mus-panda-photo', at: ['mus-skeleton', 'mus-vase', 'mus-eggdome', 'mus-ammonite', 'mus-case'], range: 400,
      fx: (panda, it) => burst(it.x, it.y, it.k) + say(panda, 'Click!'),
    }),
    inside({
      id: 'bench', title: 'Sore paws', hint: 'After all that walking, a visitor needs to sit on something.',
      inner: ['mus-bunny-ticket', 'mus-panda-photo', 'mus-bear-mag', 'mus-mouse-bone', 'mus-owl-map', 'mus-sheep-book', 'mus-cat-brush', 'mus-koala-crystal', 'mus-raccoon-egg'],
      box: 'mus-bench', at: 'feet', zone: [0.08, 0.05, 0.92, 0.75],
      fx: (v) => say(v, 'Phew!') + hearts(v, 2),
    }),
    group({
      id: 'tour', title: 'Guided tour', hint: 'The tour guide is waiting for a group of three visitors.',
      members: ['mus-tiger-guide', 'mus-bear-mag', 'mus-bunny-ticket', 'mus-mouse-bone', 'mus-panda-photo', 'mus-owl-map', 'mus-cat-brush', 'mus-sheep-book', 'mus-raccoon-egg', 'mus-koala-crystal'],
      require: ['mus-tiger-guide'], min: 4,
      fx: (gs) => say(pick(gs, 'mus-tiger-guide')!, 'This way!') + sparkles(around(gs), '#ffe066', 6),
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
    inside({
      id: 'window', title: 'Luggage ride', hint: 'Someone is too tired to walk and wants a ride on the luggage cart.',
      inner: ['tr-bunny-case', 'tr-cat-ticket', 'tr-sheep-coffee', 'tr-tiger-wave', 'tr-pig-gift', 'tr-giraffe-book', 'tr-dog-paper', 'tr-duck-balloon', 'tr-panda-map', 'tr-mouse-umbrella'],
      box: 'tr-cart',
      fx: (p) => say(p, 'Wheee!') + hearts(p, 2),
    }),
    group({
      id: 'depart', title: 'All aboard!', hint: 'Three travellers are ready to go. Gather them around the conductor.',
      members: ['tr-bear-conductor', 'tr-bunny-case', 'tr-cat-ticket', 'tr-sheep-coffee', 'tr-tiger-wave', 'tr-pig-gift', 'tr-giraffe-book', 'tr-dog-paper', 'tr-duck-balloon', 'tr-panda-map', 'tr-mouse-umbrella'],
      require: ['tr-bear-conductor'], min: 4,
      fx: (gs) => say(pick(gs, 'tr-bear-conductor')!, 'All aboard!') + confetti(gs),
    }),
  ],

  vet: [
    near({
      id: 'gift', title: 'Get well soon', hint: 'The get-well gift should go to a patient.',
      a: 'vet-koala-gift', b: ['vet-cat-patient', 'vet-deer-balloon', 'vet-dog-cone'],
      fx: (koala, patient) => say(koala, 'Get well soon!') + hearts(patient),
    }),
    facing({
      id: 'xray', title: "Doctor's check", hint: 'The bear doctor wants a look at the X-ray.',
      who: 'vet-bear-doc', at: 'vet-xray',
      fx: (doc, box) => say(doc, 'All healthy!') + sparkles(box, '#bff3ff'),
    }),
    inside({
      id: 'bed', title: 'Sweet dreams', hint: 'A patient needs a rest in a cosy bed.',
      inner: ['vet-cat-patient', 'vet-panda-puppy', 'vet-deer-balloon', 'vet-dog-cone'], box: 'vet-bed', at: 'feet', zone: [0, -0.2, 1, 1.2],
      fx: (p) => zzz(p),
    }),
    group({
      id: 'team', title: 'Great teamwork', hint: 'The doctor and the nurse should visit the cat with a bump together.',
      members: ['vet-bear-doc', 'vet-bunny-nurse', 'vet-cat-patient'],
      fx: (gs) => confetti(gs) + say(pick(gs, 'vet-cat-patient')!, 'Thank you!'),
    }),
  ],

  concert: [
    near({
      id: 'drums', title: 'Drum solo', hint: "The drummer can't play without a drum kit.",
      a: 'rock-bear-drums', b: 'rock-drums',
      fx: (bear, kit) => say(bear, 'Ba-dum tss!') + sparkles(kit),
    }),
    facing({
      id: 'photo', title: 'Front row photo', hint: 'The photographer is looking for a star to snap.',
      who: 'rock-duck-photo', at: ['rock-tiger-guitar', 'rock-bunny-mic', 'rock-bear-drums', 'rock-fox-bass', 'rock-mouse-dj'], range: 400,
      fx: (duck, star) => burst(star.x, star.y, star.k) + say(duck, 'Click!'),
    }),
    inside({
      id: 'amp', title: 'Standing on the amp', hint: 'A guitarist wants to climb up high for the big finale.',
      inner: ['rock-tiger-guitar', 'rock-fox-bass'], box: 'rock-amp', at: 'feet', layer: 'above', zone: [0.08, 0, 0.92, 0.55],
      fx: (g) => say(g, 'Rock on!') + sparkles(g, '#ffd23f', 6),
    }),
    group({
      id: 'band', title: 'Full band', hint: 'Get the singer, guitarist, bassist and drummer together.',
      members: ['rock-tiger-guitar', 'rock-bunny-mic', 'rock-bear-drums', 'rock-fox-bass'],
      fx: (gs) => say(pick(gs, 'rock-bunny-mic')!, 'Encore!') + notes(around(gs)) + confetti(gs),
    }),
  ],

  garden: [
    near({
      id: 'pollen', title: 'Busy bee', hint: 'The bumblebee is looking for a flower.',
      a: 'gar-bee', b: ['gar-sunflower', 'gar-box', 'gar-hedgehog-sun', 'gar-frog-flower'],
      fx: (bee, flower) => flightPath(bee) + say(bee, '', { icon: ICON.heart(), side: Math.sign(flower.x - bee.x) }) + sparkles(flower, '#ffe066', 4),
    }),
    facing({
      id: 'chase', title: 'Bug hunt', hint: 'The cat with a net is looking for something buzzy.',
      who: 'gar-cat-net', at: 'gar-bee',
      fx: (cat, bee) => say(cat, '!') + say(bee, 'Bzz?', { side: cat.dir }),
    }),
    inside({
      id: 'barrow', title: 'Wheelbarrow ride', hint: 'Someone would like a ride in the wheelbarrow.',
      inner: ['gar-mouse-seeds', 'gar-hedgehog-sun', 'gar-cow-plant', 'gar-pig-mud', 'gar-bunny-carrot', 'gar-frog-flower', 'gar-squirrel-seeds'], box: 'gar-barrow',
      zone: [0.1, 0.05, 0.9, 0.8],
      fx: (g) => say(g, 'Wheee!') + sparkles(g, '#ffffff', 4),
    }),
    group({
      id: 'watering', title: 'Watering team', hint: 'Both waterers should water a plant together.',
      members: ['gar-bear-water', 'gar-duck-water', 'gar-sunflower', 'gar-box', 'gar-pot-blue', 'gar-plant', 'gar-pot-pink'],
      require: ['gar-bear-water', 'gar-duck-water'], min: 3,
      fx: (gs) => gs.filter((g) => !g.p.sid.endsWith('-water')).map((p) => drops(p) + sparkles(p, '#bdf5a0', 3)).join(''),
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
    inside({
      id: 'web', title: 'Hanging out', hint: 'The bat is looking for a place to hang.',
      inner: 'hh-bat', box: 'hh-web', zone: [0.1, 0.1, 0.9, 0.9],
      fx: (bat, web) => say(bat, 'Hi, spider!', { side: Math.sign(web.x - bat.x) || 1 }) + hearts(web, 2),
    }),
    group({
      id: 'trick', title: 'Trick or treat!', hint: 'Three costumed friends go trick-or-treating together.',
      members: ['hh-bunny-pumpkin', 'hh-sheep-candy', 'hh-bear-vampire', 'hh-fox-wizard', 'hh-frog-potion', 'hh-raccoon-torch', 'hh-redpanda-space', 'hh-dog-skull', 'hh-panda-mummy', 'hh-cat-witch', 'hh-mouse-lantern'],
      min: 3,
      fx: (gs) => say(speaker(gs, 'hh-bunny-pumpkin', 'hh-sheep-candy'), 'Trick or treat!') + confetti(gs),
    }),
  ],

  newyear: [
    near({
      id: 'cheers', title: 'Cheers!', hint: 'Two friends with a drink want to clink their cups.',
      a: 'ny-penguin-toast', b: 'ny-bear-cocoa',
      fx: (p, b) => say(p, 'Cheers!') + sparkles(b),
    }),
    facing({
      id: 'clock', title: 'Almost midnight', hint: 'The fox with the party horn keeps an eye on the clock.',
      who: 'ny-fox-horn', at: 'ny-clock', range: 400,
      fx: (fox, clock) => say(fox, 'Almost!') + sparkles(clock),
    }),
    inside({
      id: 'cosy', title: 'Snuggled up', hint: 'It is a cold night. Who wants to sit on the blanket?',
      inner: ['ny-cat-sparkler', 'ny-bear-cocoa', 'ny-fox-horn', 'ny-penguin-toast', 'ny-bunny-dance', 'ny-panda-star', AVATAR_ID],
      box: 'ny-blanket', at: 'feet', layer: 'above', zone: [0.08, 0.05, 0.92, 0.95],
      fx: (who) => say(who, '', { icon: ICON.heart() }) + hearts(who, 2),
    }),
    group({
      id: 'countdown', title: 'Happy New Year!', hint: 'Count down with three friends around the clock.',
      members: ['ny-clock', 'ny-panda-star', 'ny-bunny-dance', 'ny-cat-sparkler', 'ny-bear-cocoa', 'ny-fox-horn', 'ny-penguin-toast', AVATAR_ID],
      require: ['ny-clock'], min: 4,
      fx: (gs) => confetti(gs) + say(pick(gs, 'ny-clock')!, '3, 2, 1...'),
    }),
  ],
};
