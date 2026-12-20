// EMBERLINE campaign data: sorties, aircraft, refits, medals, radio script.
export const AIRCRAFT = [
  { id:'kestrel', name:'KESTREL K-2 "EMBER"', role:'Twin-radial rescue boat', hull:100, speed:1.0, lift:1.0, tank:100, paint:'#e8542f', trim:'#ffd9a0' },
  { id:'albatross', name:'ALBATROSS A-7 "CINDER"', role:'Long-range medevac boat', hull:118, speed:0.92, lift:1.08, tank:132, paint:'#2f7f8f', trim:'#ffe9c4' },
  { id:'petrel', name:'PETREL P-1 "SPARK"', role:'Fast courier floatplane', hull:82, speed:1.16, lift:0.94, tank:78, paint:'#e8a13a', trim:'#5a2d16' },
  { id:'condor', name:'CONDOR C-9 "ASHFALL"', role:'Heavy water-bomber boat', hull:140, speed:0.85, lift:1.15, tank:150, paint:'#7a4a8f', trim:'#ffd9a0' },
];
export const SORTIES = [
  { n:1, name:'First Ash Over Tumbaga', goal:'Thread 3 smoke rings, land on Tumbaga lagoon strip', rings:3, wind:6, ash:18, reward:900 },
  { n:2, name:'Ferry of the Drowned Bell', goal:'Scoop water, douse the chapel roof fire', rings:2, wind:9, ash:24, reward:1200 },
  { n:3, name:'Bingo Fuel at Karang Api', goal:'Rescue 2 raft crews before the ash front lands', rings:4, wind:12, ash:30, reward:1600 },
  { n:4, name:'The Lighthouse Keeper', goal:'Drop medicine on Paku Rock, climb out of the caldera', rings:3, wind:14, ash:36, reward:2000 },
  { n:5, name:'Night Mail to Selat Panas', goal:'Fly the beacon chain in darkness, no landing lights', rings:5, wind:11, ash:40, reward:2400 },
  { n:6, name:'Two Engines, One Wing', goal:'Nurse a damaged flap home through ember rain', rings:3, wind:16, ash:48, reward:3000 },
  { n:7, name:'The Village That Moved', goal:'Ferry 6 families off Anak Krakatau beach', rings:4, wind:15, ash:55, reward:3600 },
  { n:8, name:'Ash Wednesday Regatta', goal:'Beat the rival boat through 6 gates, clean hull wins', rings:6, wind:18, ash:60, reward:4400 },
  { n:9, name:'Heart of the Front', goal:'Cross the ash wall, find the missing survey plane', rings:5, wind:22, ash:72, reward:5600 },
  { n:10, name:'EMBERLINE', goal:'Final evacuation: every island, one dawn, no second pass', rings:8, wind:26, ash:90, reward:9000 },
];
export const REFITS = [
  'Ash filters, twin-stack','Step-hull strakes +2','Cowl flaps, ceramic','Prop tips, ember-proof',
  'Fuel bladder, wing root','Raft pods x4','Winch, 40 m cable','Water scoop, wide mouth',
  'Bomb bay doors, sealed','Nav lights, strobe pair','Radio, crystal spare','Compass, gyro backup',
  'Flap hinges, stainless','Rudder trim tab','Oil cooler, armoured','Seats, folding x6',
  'Oxygen bottles x2','De-ice boots, leading edge','Anchor, lagoon pattern','Searchlight, belly mount',
  'Paint, ash-shed lacquer',
];
export const MEDALS = [
  'First Ash','Ring Runner','Lagoon Kiss','Bingo Brain','Flap Whisperer','Night Postman',
  'Raft Angel','Caldera Diver','Ember Dodger','Two-Engine Saint','Beach Ferry','Gate Ghost',
  'Front Crosser','Dawn Patrol','Clean Hull','Full Tanks','Last Litre','Wing Walker',
  'Bell Ringer','Lighthouse Friend','Regatta Rival','Survey Finder','Village Mover','EMBERLINE',
];
export const RADIO = [
  ['TUMBAGA TOWER','Emberline, ash wall bearing two-seven-zero, closing fast.'],
  ['KESTREL','Copy tower. Rafts in sight, holding bingo fuel plus six.'],
  ['TUMBAGA TOWER','Wind shear on final. Your flap call, captain.'],
  ['KESTREL','Coming in hot and flat. Keep the lagoon clear.'],
  ['KARANG API','We see your lights! The bell is still ringing!'],
  ['KESTREL','Hold on. One pass, then we climb together.'],
];
export const ISLANDS = [
  { name:'TUMBAGA', x:0.16, y:0.62, r:120, hue:'#3f7a4d' },
  { name:'KARANG API', x:0.52, y:0.40, r:150, hue:'#8a5a3a' },
  { name:'PAKU ROCK', x:0.78, y:0.58, r:86, hue:'#5d6e5a' },
  { name:'SELAT PANAS', x:0.34, y:0.80, r:96, hue:'#2f6e6a' },
  { name:'ANAK KRAKATAU', x:0.66, y:0.78, r:110, hue:'#6e4a3a' },
];
