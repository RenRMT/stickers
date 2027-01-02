import { char, obj } from '../animals/base';
import { SMALL, BIG_DOWN } from '../iso';
import * as prop from '../objects/props/airport';
import type { SceneDef } from '../types';
import { backdrop } from './backdrop';

export const airport: SceneDef = {
  id: 'airport',
  name: 'My airport',
  mat: '#d3a6cf',
  picture: SMALL,
  background: backdrop('airport', BIG_DOWN),
  stickers: [
    char('airport-dog-ticket', 'Dog at the check-in desk', { sp: 'dog', body: ['waistcoat', '#688fc6'], neck: 'bowtie', held: 'ticket', pose: 'down-up', hold: { grip: 'near', t: 'translate(5 -13) rotate(-68) scale(.92)' }, eyes: 'happy', mouth: 'open' }),
    char('airport-sloth-pillow', 'Sloth between two flights', { sp: 'sloth', body: ['hoodie', '#b9a2dd'], neck: 'travelpillow', held: 'cocoa', pose: 'front', hold: { t: 'translate(0 -3)' }, legs: 'sit', tilt: -7, eyes: 'closed', mouth: 'smile' }),
    char('airport-bunny-suitcase', 'Bunny with a suitcase', { sp: 'bunny', body: ['coat', '#f19aa5'], held: 'suitcase', pose: 'down-out', eyes: 'happy', mouth: 'open' }),
    char('airport-hamster-passport', 'Hamster with a passport', { sp: 'hamster', body: ['backpack', '#8fcf9f'], held: 'passport', eyes: 'happy', mouth: 'w' }),
    char('airport-giraffe-map', 'Giraffe with a map', { sp: 'giraffe', body: ['stripes', '#6bb9c5'], held: 'map', pose: 'front', hold: { t: 'translate(0 -1)' }, eyes: 'dot', mouth: 'w' }),
    char('airport-owl-newspaper', 'Owl with the newspaper', { sp: 'owl', body: ['cardigan', '#d27a70'], held: 'newspaper', pose: 'front', hold: { t: 'translate(1 1) scale(.95)' }, eyes: 'dot' }),
    obj('airport-checkin', 'Check-in desk', prop.checkinDesk(), [-92, -96, 290, 253], 1),
    obj('airport-cloudsofa', 'Cloud sofa', prop.cloudSofa(), [-127, -109, 295, 262], 1),
    obj('airport-carousel', 'Baggage carousel', prop.baggageCarousel(), [-132, -132, 264, 209], 1),
    obj('airport-signpost', 'Signpost', prop.signpost(), [-64, -256, 128, 281], 1),
    obj('airport-kiosk', 'Ticket machine', prop.ticketMachine(), [-77, -176, 151, 220], 1),
  ],
  extended: {
    place: 'the runway',
    picture: BIG_DOWN,
    stickers: [
      char('airport-penguin-toyplane', 'Penguin who wants to fly', { sp: 'penguin', body: ['flightjacket', '#c58f62'], barefoot: true, hat: 'aviator', held: 'toyplane', eyes: 'happy' }),
      char('airport-cow-glowsticks', 'Cow who waves planes in', { sp: 'cow', body: ['overalls', '#eaa159'], hat: 'headphonesBlue', held: 'glowsticks', pose: 'up-up', eyes: 'dot' }),
      char('airport-beaver-wrench', 'Beaver the mechanic', { sp: 'beaver', body: ['flannel', '#7ba3d4'], hat: 'starcapRed', held: 'wrench', pose: 'down-out', hold: { grip: 'near' }, eyes: 'dot' }),
      char('airport-panda-bouquet', 'Panda with a welcome bouquet', { sp: 'panda', body: ['cardigan', '#f2bd62'], held: 'bouquet', pose: 'down-out', eyes: 'happy', mouth: 'w' }),
      obj('airport-airplane', 'Airplane', prop.airplane(), [-177, -216, 430, 377], 1),
      obj('airport-stairs', 'Boarding stairs', prop.boardingStairs(), [-139, -178, 239, 291], 1),
      obj('airport-baggagecart', 'Baggage cart', prop.baggageCart(), [-198, -121, 308, 264], 1),
      obj('airport-windsock', 'Windsock', prop.windsock(), [-116, -224, 156, 248], 1),
      obj('airport-tireseat', 'Tire seat', prop.tireSeat(), [-88, -87, 173, 134], 1),
    ],
  },
};
