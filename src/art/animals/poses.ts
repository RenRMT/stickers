// Activity poses for the 3/4 chibi rig (facing the viewer's left).
// Hands and feet are absolute canvas points (they already include any crouch/jump offset).
// `via` bends the limb (elbow / knee).
//
// Rig: torso pivots on (60,118); shoulders sit at (47,86) far and (73,86) near in torso space;
// hips at (53,113) far and (67,113) near, plus `dy`. Arms are short, so paws rise to cheek
// height at most: "overhead" items are held up at the side instead.

export type Pt = [number, number];
export interface Limb {
  to: Pt;
  via?: Pt;
  /**
   * far arm only: bend sharply here. The upper arm stays behind the body and the forearm comes
   * back in front of it, for paws held before the chest or face
   */
  elbow?: Pt;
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
  /** draw the far paw in front of the body and the held item (the arm itself starts behind) */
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
  walk: { far: { via: [48, 124], to: [43, 134] }, near: { via: [74, 124], to: [77, 133] } },
  stride: { far: { via: [44, 122], to: [36, 133] }, near: { via: [74, 124], to: [84, 133] } },
  run: { far: { via: [42, 110], to: [34, 120] }, near: { via: [78, 120], to: [90, 114] }, dy: -6 },
  sit: { far: { to: [34, 131] }, near: { to: [51, 134.5] }, front: true, dy: 10 },
  crouch: { far: { via: [38, 122], to: [44, 136] }, near: { via: [56, 128], to: [70, 136] }, dy: 10 },
  jump: { far: { via: [44, 106], to: [50, 118] }, near: { via: [76, 108], to: [72, 122] }, dy: -12 },
  ski: { far: { via: [44, 124], to: [46, 135] }, near: { via: [60, 126], to: [68, 135] }, dy: 6 },
  board: { far: { via: [44, 122], to: [40, 134] }, near: { via: [76, 122], to: [80, 134] }, dy: 4 },
  dance: { far: { to: [48, 135] }, near: { via: [78, 116], to: [70, 124] } },
};

const STAND_FAR: Limb = { via: [37, 97], to: [35, 107] };
const STAND_NEAR: Limb = { via: [84, 97], to: [86, 107] };
const HOLD: [Limb, Limb] = [{ elbow: [33.5, 98], to: [48, 101] }, { via: [72, 100], to: [66, 102] }];
/** Arms for paws beside the body. Every two of them make a pose, called after the far and the near paw: 'low-up'. */
const FAR_ARMS: Record<string, Limb> = {
  down: STAND_FAR, low: { via: [29, 97], to: [28, 110] }, out: { via: [33, 99], to: [21, 97] }, up: { via: [29, 95], to: [19, 82] },
};
const NEAR_ARMS: Record<string, Limb> = { down: STAND_NEAR, out: { via: [87, 99], to: [99, 97] }, up: { via: [91, 95], to: [101, 82] } };
const CHEER: [Limb, Limb] = [{ via: [26, 92], to: [16, 74] }, { via: [96, 92], to: [106, 72] }];

export const POSES: Record<string, PoseDef> = {
  stand: { far: STAND_FAR, near: STAND_NEAR },
  hold: { far: HOLD[0], near: HOLD[1], farFront: true },
  /** both paws at the sides of something big */
  front: { far: { elbow: [36.5, 101], to: [44, 107] }, near: { via: [92, 97], to: [76, 107] }, farFront: true },
  walkHold: { far: HOLD[0], near: HOLD[1], farFront: true, legs: LEGS.walk, lean: -3 },
  present: { far: { elbow: [33.5, 98], to: [39, 95] }, near: { via: [76, 106], to: [62, 97] }, farFront: true, eyes: 'happy' },
  hug: { far: { elbow: [33.5, 98], to: [48, 95] }, near: { via: [70, 100], to: [64, 96] }, farFront: true, tilt: -6, eyes: 'happy' },
  peer: { far: { elbow: [31.5, 88], to: [36, 63] }, near: { via: [72, 84], to: [62, 65] }, farFront: true, lean: -3 },
  sip: { far: { elbow: [32, 94], to: [40, 81] }, near: { via: [74, 102], to: [59, 82] }, farFront: true, tilt: -5, eyes: 'happy' },
  eat: { far: { elbow: [32, 91], to: [37, 74] }, near: { via: [72, 100], to: [66, 102] }, farFront: true, eyes: 'happy' },
  type: { far: { elbow: [33.5, 99], to: [46, 104] }, near: { via: [70, 104], to: [62, 106] }, farFront: true, tilt: 10 },
  read: { far: { elbow: [33.5, 98], to: [40, 94] }, near: { via: [70, 102], to: [62, 97] }, farFront: true, tilt: 10 },
  write: { far: { elbow: [33.5, 98], to: [44, 98] }, near: { via: [68, 100], to: [58, 92] }, farFront: true, tilt: 10 },
  wave: { far: STAND_FAR, near: { via: [97, 93], to: [107, 74.5] }, mouth: 'open' },
  cheer: { far: CHEER[0], near: CHEER[1], farFront: true, legs: LEGS.jump, mouth: 'open', eyes: 'happy' },
  raise: { far: CHEER[0], near: CHEER[1], mouth: 'open' },
  point: { far: { via: [34, 98], to: [17, 86] }, near: STAND_NEAR, farFront: true, lean: -4, mouth: 'open' },
  side: { far: STAND_FAR, near: { via: [92, 98], to: [99, 97] } },
  march: { far: { via: [34, 98], to: [32, 105] }, near: { via: [92, 98], to: [101, 92] }, legs: LEGS.walk, lean: -3 },
  carry: { far: { via: [34, 98], to: [32, 105] }, near: { via: [82, 104], to: [84, 113] }, legs: LEGS.walk, lean: -3 },
  shoulder: { far: STAND_FAR, near: { via: [94, 98], to: [97, 86] }, legs: LEGS.walk, lean: -3 },
  lead: { far: { via: [36, 100], to: [23, 93] }, near: { via: [82, 102], to: [84, 110] }, farFront: true, legs: LEGS.walk, lean: -5 },
  /** arm stretched out, to keep a sparkler away from the face */
  sparkle: { far: { via: [30, 103], to: [11, 86] }, near: { via: [82, 102], to: [84, 110] }, farFront: true, legs: LEGS.walk, lean: -5 },
  throw: { far: { via: [36, 98], to: [26, 92] }, near: { via: [96, 92], to: [106, 72] }, farFront: true, legs: LEGS.stride, lean: 6, mouth: 'open' },
  juggle: { far: { via: [30, 96], to: [22, 82] }, near: { via: [94, 96], to: [102, 80] }, eyes: 'happy', mouth: 'open' },
  hula: { far: CHEER[0], near: CHEER[1], legs: LEGS.dance, lean: 6, eyes: 'happy', mouth: 'open' },
  boom: { far: STAND_FAR, near: { via: [94, 92], to: [98, 76] }, tilt: -6 },
  sing: { far: { via: [32, 90], to: [16, 83] }, near: { via: [80, 106], to: [64, 85] }, lean: 6, tilt: -6, eyes: 'happy', mouth: 'open' },
  strum: { far: { via: [34, 102], to: [26, 90] }, near: { via: [72, 100], to: [62, 106] }, farFront: true, lean: 4, eyes: 'happy', mouth: 'open' },
  drum: { far: { via: [30, 96], to: [20, 86] }, near: { via: [92, 96], to: [103, 80] }, farFront: true, mouth: 'open' },
  shout: { far: { elbow: [31, 91], to: [36, 74] }, near: { via: [74, 100], to: [54, 80] }, farFront: true, lean: 4, mouth: 'open' },
  pour: { far: { via: [38, 98], to: [32, 96] }, near: { via: [62, 98], to: [48, 92] }, farFront: true, lean: -10, tilt: 6 },
  sweep: { far: { via: [40, 100], to: [38, 104] }, near: { via: [66, 98], to: [56, 96] }, farFront: true, lean: -8, legs: LEGS.walk },
  fish: { far: { elbow: [33.5, 98], to: [40, 96] }, near: { via: [68, 100], to: [52, 98] }, farFront: true },
  inspect: { far: { via: [36, 102], to: [18, 85] }, near: STAND_NEAR, farFront: true, lean: -8, tilt: 6, mouth: 'o' },
  offer: { far: { via: [36, 98], to: [24, 91] }, near: STAND_NEAR, farFront: true, lean: -6, eyes: 'happy' },
  roll: { far: { via: [36, 102], to: [30, 104] }, near: { via: [64, 104], to: [50, 106] }, farFront: true, lean: -12, tilt: 6 },
  lunge: { far: { via: [34, 100], to: [20, 90] }, near: { via: [86, 96], to: [88, 100] }, farFront: true, lean: -8, legs: LEGS.stride, mouth: 'open' },
  garden: { far: { via: [32, 112], to: [27, 120] }, near: { via: [66, 116], to: [50, 122] }, farFront: true, lean: -14, tilt: 8, legs: LEGS.crouch },
  sit: { far: { elbow: [33.5, 107], to: [46, 110] }, near: { via: [70, 108], to: [60, 112] }, farFront: true, legs: LEGS.sit },
  /** sitting with nothing to hold: paws on the knees */
  rest: { far: { to: [36, 119] }, near: { via: [68, 112], to: [50, 122] }, farFront: true, legs: LEGS.sit },
  roast: { far: { elbow: [33.5, 107], to: [34, 104] }, near: { via: [66, 108], to: [48, 106] }, farFront: true, legs: LEGS.sit, eyes: 'happy' },
  sleep: { far: { to: [36, 119] }, near: { via: [68, 112], to: [50, 122] }, farFront: true, legs: LEGS.sit, tilt: 14, eyes: 'closed' },
  ski: { far: { via: [40, 100], to: [38, 104] }, near: { via: [72, 104], to: [64, 108] }, farFront: true, legs: LEGS.ski, lean: -10 },
  board: { far: { via: [32, 92], to: [18, 86] }, near: { via: [92, 94], to: [104, 86] }, legs: LEGS.board, lean: 4, mouth: 'open' },
  dance: { far: CHEER[0], near: { via: [94, 96], to: [102, 98] }, legs: LEGS.dance, lean: 8, tilt: -8, eyes: 'happy', mouth: 'open' },
  run: { far: { via: [38, 104], to: [32, 94] }, near: { via: [86, 106], to: [92, 96] }, legs: LEGS.run, lean: -12, mouth: 'open' },
  walk: { far: { via: [38, 98], to: [32, 105] }, near: { via: [92, 98], to: [102, 97] }, legs: LEGS.walk, lean: -3 },
  serve: { far: STAND_FAR, near: { via: [94, 98], to: [106, 84.5] }, legs: LEGS.walk, lean: -2 },
  cast: { far: { via: [38, 98], to: [30, 94] }, near: { via: [96, 92], to: [106, 76] }, farFront: true, lean: 4, mouth: 'open' },
  protest: { far: CHEER[0], near: { via: [94, 92], to: [105, 78] }, mouth: 'open' },
  ...Object.fromEntries(Object.entries(FAR_ARMS).flatMap(([f, far]) => Object.entries(NEAR_ARMS).map(([n, near]) => [`${f}-${n}`, { far, near }]))),
};

export type Pose = keyof typeof POSES;
