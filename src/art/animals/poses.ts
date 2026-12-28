// Activity poses for the 3/4 chibi rig (facing the viewer's left).
// Hands and feet are absolute canvas points (they already include any crouch/jump offset).
// `via` bends the limb (elbow / knee).
//
// Rig: torso pivots on (60,118); shoulders sit at (47,86) far and (73,86) near in torso space;
// hips at (54,112) far and (66,112) near, plus `dy`. Arms are short (~28 units), so hands
// can't reach above the head: "overhead" items are held up at the side instead.

export type Pt = [number, number];
export interface Limb {
  to: Pt;
  via?: Pt;
}
export interface PoseDef {
  /** torso lean in degrees; negative leans forward (toward the left) */
  lean?: number;
  /** head tilt in degrees; positive looks down */
  tilt?: number;
  /** vertical offset of the upper body: + crouch/sit, - jump */
  dy?: number;
  far: Limb;
  near: Limb;
  legs?: Legs;
  /** draw the far arm in front of the body/face (reaching forward) */
  farFront?: boolean;
  eyes?: 'dot' | 'happy' | 'closed' | 'wink' | 'big';
  mouth?: 'w' | 'open' | 'smile' | 'o';
}
export interface Legs {
  far: Limb;
  near: Limb;
  /** legs stick out toward the viewer: draw in front of the torso, show soles */
  front?: boolean;
  dy?: number;
}

export const LEGS: Record<string, Legs> = {
  stand: { far: { to: [51, 135] }, near: { to: [68, 135] } },
  walk: { far: { via: [48, 124], to: [42, 134] }, near: { via: [72, 124], to: [78, 132] } },
  stride: { far: { via: [44, 122], to: [36, 133] }, near: { via: [74, 124], to: [84, 133] } },
  run: { far: { via: [42, 110], to: [34, 120] }, near: { via: [78, 120], to: [90, 114] }, dy: -6 },
  sit: { far: { via: [44, 126], to: [32, 128] }, near: { via: [52, 130], to: [40, 132] }, front: true, dy: 10 },
  crouch: { far: { via: [38, 122], to: [44, 136] }, near: { via: [56, 128], to: [70, 136] }, dy: 10 },
  jump: { far: { via: [44, 106], to: [50, 118] }, near: { via: [76, 108], to: [72, 122] }, dy: -12 },
  ski: { far: { via: [44, 124], to: [46, 135] }, near: { via: [60, 126], to: [68, 135] }, dy: 6 },
  board: { far: { via: [44, 122], to: [40, 134] }, near: { via: [76, 122], to: [80, 134] }, dy: 4 },
  dance: { far: { to: [48, 135] }, near: { via: [78, 116], to: [70, 124] } },
};

const STAND_FAR: Limb = { via: [43, 98], to: [41, 108] };
const STAND_NEAR: Limb = { via: [80, 98], to: [83, 109] };
const HOLD: [Limb, Limb] = [{ via: [44, 98], to: [48, 101] }, { via: [72, 100], to: [66, 102] }];
const CHEER: [Limb, Limb] = [{ via: [36, 78], to: [30, 62] }, { via: [90, 78], to: [92, 60] }];

export const POSES: Record<string, PoseDef> = {
  stand: { far: STAND_FAR, near: STAND_NEAR },
  hold: { far: HOLD[0], near: HOLD[1], farFront: true },
  walkHold: { far: HOLD[0], near: HOLD[1], farFront: true, legs: LEGS.walk, lean: -3 },
  present: { far: { via: [40, 100], to: [37, 89] }, near: { via: [66, 100], to: [54, 92] }, farFront: true, eyes: 'happy' },
  hug: { far: { via: [42, 100], to: [48, 95] }, near: { via: [70, 100], to: [64, 96] }, farFront: true, tilt: -6, eyes: 'happy' },
  peer: { far: { via: [34, 80], to: [34, 60] }, near: { via: [62, 86], to: [50, 64] }, farFront: true, lean: -3 },
  sip: { far: { via: [38, 90], to: [37, 72] }, near: { via: [62, 92], to: [49, 76] }, farFront: true, tilt: -5, eyes: 'happy' },
  eat: { far: { via: [36, 88], to: [32, 70] }, near: { via: [72, 100], to: [66, 102] }, farFront: true, eyes: 'happy' },
  type: { far: { via: [42, 100], to: [46, 104] }, near: { via: [70, 104], to: [62, 106] }, farFront: true, tilt: 10 },
  read: { far: { via: [40, 100], to: [40, 94] }, near: { via: [70, 100], to: [60, 96] }, farFront: true, tilt: 10 },
  write: { far: { via: [42, 100], to: [44, 98] }, near: { via: [68, 100], to: [58, 92] }, farFront: true, tilt: 10 },
  wave: { far: STAND_FAR, near: { via: [92, 80], to: [92, 60] }, mouth: 'open' },
  cheer: { far: CHEER[0], near: CHEER[1], legs: LEGS.jump, mouth: 'open', eyes: 'happy' },
  raise: { far: CHEER[0], near: CHEER[1], mouth: 'open' },
  point: { far: { via: [36, 84], to: [24, 80] }, near: STAND_NEAR, farFront: true, lean: -4, mouth: 'open' },
  side: { far: STAND_FAR, near: { via: [86, 96], to: [88, 100] } },
  march: { far: { via: [42, 96], to: [38, 100] }, near: { via: [86, 94], to: [84, 96] }, farFront: true, legs: LEGS.walk, lean: -3 },
  carry: { far: { via: [42, 96], to: [38, 102] }, near: { via: [82, 104], to: [84, 113] }, farFront: true, legs: LEGS.walk, lean: -3 },
  shoulder: { far: STAND_FAR, near: { via: [90, 90], to: [80, 80] }, legs: LEGS.walk, lean: -3 },
  lead: { far: { via: [38, 92], to: [28, 88] }, near: { via: [82, 102], to: [84, 110] }, farFront: true, legs: LEGS.walk, lean: -5 },
  throw: { far: { via: [38, 88], to: [30, 90] }, near: { via: [94, 78], to: [92, 60] }, farFront: true, legs: LEGS.stride, lean: 6, mouth: 'open' },
  juggle: { far: { via: [38, 92], to: [34, 76] }, near: { via: [88, 90], to: [88, 74] }, eyes: 'happy', mouth: 'open' },
  hula: { far: CHEER[0], near: CHEER[1], legs: LEGS.dance, lean: 6, eyes: 'happy', mouth: 'open' },
  boom: { far: STAND_FAR, near: { via: [90, 76], to: [86, 56] }, tilt: -6 },
  sing: { far: { via: [36, 80], to: [26, 70] }, near: { via: [66, 92], to: [52, 76] }, lean: 6, tilt: -6, eyes: 'happy', mouth: 'open' },
  strum: { far: { via: [38, 98], to: [30, 88] }, near: { via: [72, 100], to: [62, 106] }, farFront: true, lean: 4, eyes: 'happy', mouth: 'open' },
  drum: { far: { via: [38, 90], to: [40, 72] }, near: { via: [88, 82], to: [84, 64] }, mouth: 'open' },
  shout: { far: { via: [38, 88], to: [36, 70] }, near: { via: [62, 90], to: [48, 74] }, farFront: true, lean: 4, mouth: 'open' },
  pour: { far: { via: [38, 98], to: [32, 96] }, near: { via: [62, 98], to: [48, 92] }, farFront: true, lean: -10, tilt: 6 },
  sweep: { far: { via: [40, 100], to: [38, 104] }, near: { via: [66, 98], to: [56, 96] }, farFront: true, lean: -8, legs: LEGS.walk },
  fish: { far: { via: [40, 100], to: [40, 96] }, near: { via: [68, 100], to: [52, 98] }, farFront: true },
  inspect: { far: { via: [36, 86], to: [28, 72] }, near: STAND_NEAR, farFront: true, lean: -8, tilt: 6, mouth: 'o' },
  offer: { far: { via: [38, 90], to: [28, 84] }, near: STAND_NEAR, farFront: true, lean: -6, eyes: 'happy' },
  roll: { far: { via: [36, 102], to: [30, 104] }, near: { via: [64, 104], to: [50, 106] }, farFront: true, lean: -12, tilt: 6 },
  lunge: { far: { via: [38, 92], to: [30, 80] }, near: { via: [86, 96], to: [88, 100] }, farFront: true, lean: -8, legs: LEGS.stride, mouth: 'open' },
  garden: { far: { via: [34, 108], to: [30, 120] }, near: { via: [62, 116], to: [50, 124] }, farFront: true, lean: -14, tilt: 8, legs: LEGS.crouch },
  sit: { far: { via: [42, 106], to: [46, 110] }, near: { via: [70, 108], to: [60, 112] }, farFront: true, legs: LEGS.sit },
  roast: { far: { via: [38, 106], to: [34, 104] }, near: { via: [66, 108], to: [48, 106] }, farFront: true, legs: LEGS.sit, eyes: 'happy' },
  sleep: { far: { via: [42, 108], to: [48, 112] }, near: { via: [70, 110], to: [62, 114] }, farFront: true, legs: LEGS.sit, tilt: 14, eyes: 'closed' },
  ski: { far: { via: [40, 100], to: [38, 104] }, near: { via: [72, 104], to: [64, 108] }, farFront: true, legs: LEGS.ski, lean: -10 },
  board: { far: { via: [34, 90], to: [22, 88] }, near: { via: [86, 90], to: [98, 84] }, legs: LEGS.board, lean: 4, mouth: 'open' },
  dance: { far: CHEER[0], near: { via: [88, 92], to: [92, 100] }, legs: LEGS.dance, lean: 8, tilt: -8, eyes: 'happy', mouth: 'open' },
  run: { far: { via: [38, 104], to: [32, 94] }, near: { via: [86, 106], to: [92, 96] }, legs: LEGS.run, lean: -12, mouth: 'open' },
  walk: { far: { via: [40, 98], to: [38, 104] }, near: { via: [82, 100], to: [84, 106] }, legs: LEGS.walk, lean: -3 },
  serve: { far: STAND_FAR, near: { via: [92, 82], to: [86, 66] }, legs: LEGS.walk, lean: -2 },
  cast: { far: { via: [38, 92], to: [32, 88] }, near: { via: [92, 80], to: [92, 60] }, farFront: true, lean: 4, mouth: 'open' },
  protest: { far: CHEER[0], near: { via: [92, 82], to: [88, 66] }, mouth: 'open' },
};

export type Pose = keyof typeof POSES;
