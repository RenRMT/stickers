// Labels and fixed choices of the "My sticker" maker. Which animals, clothes and items can be
// chosen is decided in unlocks.ts.

import type { AnimalSpec } from '../art/animals/base';
import { BODIES } from '../art/animals/outfits';
import type { Pose } from '../art/animals/poses';

/** Only for keys that don't read well by themselves; see label(). */
const LABELS: Record<string, Record<string, string>> = {
  sp: { brownbear: 'Brown bear', polar: 'Polar bear', greycat: 'Grey cat', blackcat: 'Black cat', redpanda: 'Red panda' },
  body: {
    tee: 'T-shirt', safari: 'Safari shirt', space: 'Space suit', puffer: 'Puffer jacket', clown: 'Clown suit', chef: 'Chef jacket',
    stripes: 'Striped shirt', flannel: 'Flannel shirt', labcoat: 'Lab coat', leather: 'Leather jacket', scout: 'Scout uniform',
    pumpkin: 'Pumpkin costume', mummy: 'Mummy costume', bandage: 'Bandage',
    jumper: 'Stripy jumper', stars: 'Star top', starcape: 'Star cape', knight: 'Knight costume', ballet: 'Ballet dress', jersey: 'Team shirt',
    graduation: 'Graduation gown', backpack: 'Jumper and backpack', polkadot: 'Polka-dot dress', flightjacket: 'Flight jacket',
  },
  hat: {
    safari: 'Safari hat', beanie: 'Green beanie', beanieRed: 'Red beanie', tophat: 'Top hat', party: 'Party hat', chef: 'Chef hat',
    tricorn: 'Pirate hat', captain: 'Captain hat', conductor: 'Conductor cap', straw: 'Straw hat', witch: 'Witch hat', scout: 'Scout hat',
    nurse: 'Nurse cap', mirror: 'Doctor mirror', spiky: 'Spiky hair', ears: 'Cat ears', helmetHard: 'Hard hat',
    starcap: 'Blue star cap', starcapRed: 'Red star cap', feather: 'Feather cap', grocer: 'Shop cap', bobble: 'Blue bobble hat', bobbleOrange: 'Orange bobble hat',
    sunhat: 'Sun hat', sunhatTeal: 'Beach hat', headphonesBlue: 'Blue headphones', labgoggles: 'Lab goggles', mortarboard: 'Graduation cap',
    starband: 'Yellow star band', starbandOrange: 'Orange star band', starbandRed: 'Red star band', cloche: 'Flower hat', aviator: 'Aviator hat',
  },
  face: { mask: 'Diving mask', bandage: 'Plaster', stars: 'Star glasses', glassesBrown: 'Brown glasses', glassesBlue: 'Blue glasses' },
  neck: { scarf: 'Red scarf', scarfBlue: 'Blue scarf', scarfPink: 'Pink scarf', scarfYellow: 'Yellow scarf', bowtie: 'Bow tie', cone: 'Pet cone', lei: 'Flower garland', tapemeasure: 'Tape measure', travelpillow: 'Travel pillow' },
  held: {
    photo: 'Photo camera', camera: 'Film camera', boom: 'Boom mic', mic: 'Microphone', poles: 'Ski poles', cottoncandy: 'Cotton candy',
    rollingpin: 'Rolling pin', stick: 'Marshmallow', rod: 'Fishing rod', glowsticks: 'Glow sticks', medkit: 'First aid kit',
    watering: 'Watering can', net: 'Butterfly net', candy: 'Candy bucket', egg: 'Dino egg', bottle: 'Medicine', tray: 'Cookie tray', toast: 'Sparkling juice', partyhorn: 'Party horn',
    bookpile: 'Pile of books', pillow: 'Star pillow', icecream: 'Ice cream', bucket: 'Bucket and trowel', beachball: 'Beach ball', theatermask: 'Theater mask',
    rescueboard: 'Rescue board', swimring: 'Swim ring', shavedice: 'Shaved ice', coconut: 'Coconut drink', icepop: 'Ice pop', shoppinglist: 'Shopping list',
    schoolbooks: 'School books', waterbottle: 'Water bottle', pricetag: 'Price tag', handmirror: 'Hand mirror', boots: 'Red boots', rabbit: 'Mended rabbit',
    alarmclock: 'Alarm clock', snowglobe: 'Snow globe', toyplane: 'Toy airplane',
  },
};

export const label = (kind: string, key: string) => {
  const words = LABELS[kind]?.[key] ?? key.replace(/([A-Z])/g, ' $1').toLowerCase();
  return words[0].toUpperCase() + words.slice(1);
};

export const COLOURS: Array<[name: string, hex: string]> = [
  ['Red', '#cb5d56'], ['Pink', '#fba4b2'], ['Orange', '#f9b886'], ['Yellow', '#fbd677'], ['Green', '#9ccf8a'], ['Mint', '#6bc5a5'],
  ['Light blue', '#86b7d7'], ['Blue', '#668fc8'], ['Navy', '#435b91'], ['Purple', '#848fe8'], ['Lilac', '#cab4fd'], ['Brown', '#c6935f'],
  ['Grey', '#5b6b7a'], ['White', '#f2f5f8'],
];

/** Does this outfit come in other colours? */
export const hasColour = (body: string) => JSON.stringify(BODIES[body]()) !== JSON.stringify(BODIES[body]('#123456'));

/** The first one leaves the face to the pose. */
export const EXPRESSIONS: Array<{ label: string; eyes?: AnimalSpec['eyes']; mouth?: AnimalSpec['mouth'] }> = [
  { label: 'Automatic' },
  { label: 'Calm', eyes: 'dot', mouth: 'w' },
  { label: 'Cheerful', eyes: 'dot', mouth: 'open' },
  { label: 'Happy', eyes: 'happy', mouth: 'w' },
  { label: 'Laughing', eyes: 'happy', mouth: 'open' },
  { label: 'Excited', eyes: 'big', mouth: 'open' },
  { label: 'Surprised', eyes: 'big', mouth: 'o' },
  { label: 'Winking', eyes: 'wink', mouth: 'w' },
  { label: 'Sleepy', eyes: 'closed', mouth: 'w' },
];

export const SITTING: Pose = 'sit';

/** Poses for empty paws. */
export const POSE_CHOICES: Array<{ label: string; pose?: Pose }> = [
  { label: 'Standing' },
  { label: 'Waving', pose: 'wave' },
  { label: 'Cheering', pose: 'cheer' },
  { label: 'Pointing', pose: 'point' },
  { label: 'Walking', pose: 'walk' },
  { label: 'Running', pose: 'run' },
  { label: 'Dancing', pose: 'dance' },
  { label: 'Sitting', pose: SITTING },
  { label: 'Sleeping', pose: 'sleep' },
];
