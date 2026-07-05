// Piksel art cursor SVG'lerini üretir: node scripts/generate-cursors.mjs
// Her karakter 1 piksel; 16x16 harita 32x32 boyutunda render edilir (2x, keskin).
import { writeFileSync, mkdirSync } from 'node:fs';

const COLORS = {
  K: '#01230b', // koyu kontur
  G: '#00ff41', // fosfor yeşili
  S: '#b6ffc6', // açık vurgu
  A: '#ffb000' // amber (yasak/uyarı)
};

const cursors = {
  // Klasik ok — hotspot sol üst uç
  arrow: {
    hotspot: [0, 0],
    map: [
      'K...............',
      'KK..............',
      'KGK.............',
      'KGGK............',
      'KGGGK...........',
      'KGGGGK..........',
      'KGGGGGK.........',
      'KGGGGGGK........',
      'KGGGGGGGK.......',
      'KGGGGGGGGK......',
      'KGGGGGKKKKK.....',
      'KGGKGGK.........',
      'KGK.KGGK........',
      'KK...KGGK.......',
      '.....KGGK.......',
      '......KK........'
    ]
  },
  // İşaret eden el — hotspot parmak ucu
  pointer: {
    hotspot: [12, 0],
    map: [
      '.....KK.........',
      '....KGGK........',
      '....KGGK........',
      '....KGGK........',
      '....KGGKKK......',
      '....KGGKGGKK....',
      '....KGGKGGKGGK..',
      '.KK.KGGKGGKGGK..',
      'KGGKKGGGGGGGGK..',
      'KGGGKGGGGGGGGK..',
      '.KGGGGGGGGGGGK..',
      '..KGGGGGGGGGGK..',
      '..KGGGGGGGGGK...',
      '...KGGGGGGGGK...',
      '....KGGGGGGK....',
      '....KKKKKKKK....'
    ]
  },
  // I-beam (metin) — hotspot orta
  text: {
    hotspot: [15, 16],
    map: [
      '....KKK.KKK.....',
      '......KGK.......',
      '......KGK.......',
      '......KGK.......',
      '......KGK.......',
      '......KGK.......',
      '......KGK.......',
      '......KGK.......',
      '......KGK.......',
      '......KGK.......',
      '......KGK.......',
      '......KGK.......',
      '......KGK.......',
      '......KGK.......',
      '......KGK.......',
      '....KKK.KKK.....'
    ]
  },
  // Kum saati (bekleme) — hotspot orta
  wait: {
    hotspot: [16, 16],
    map: [
      '..KKKKKKKKKK....',
      '..KGGGGGGGGK....',
      '...KGGGGGGK.....',
      '...KGGGGGGK.....',
      '....KGGGGK......',
      '.....KGGK.......',
      '......KK........',
      '......KK........',
      '.....KGGK.......',
      '....KG..GK......',
      '...KG....GK.....',
      '...KG.GG.GK.....',
      '..KG.GGGG.GK....',
      '..KGGGGGGGGK....',
      '..KGGGGGGGGK....',
      '..KKKKKKKKKK....'
    ]
  },
  // Dört yönlü taşıma — hotspot orta
  move: {
    hotspot: [16, 16],
    map: [
      '.......KK.......',
      '......KGGK......',
      '.....KGGGGK.....',
      '.......GG.......',
      '...K...GG...K...',
      '..KG...GG...GK..',
      '.KGG.GGGGGG.GGK.',
      'KGGGGGGGGGGGGGGK',
      'KGGGGGGGGGGGGGGK',
      '.KGG.GGGGGG.GGK.',
      '..KG...GG...GK..',
      '...K...GG...K...',
      '.......GG.......',
      '.....KGGGGK.....',
      '......KGGK......',
      '.......KK.......'
    ]
  },
  // Artı nişangah — hotspot orta
  crosshair: {
    hotspot: [16, 16],
    map: [
      '.......GG.......',
      '.......GG.......',
      '.......GG.......',
      '.......GG.......',
      '.......GG.......',
      '.......GG.......',
      '................',
      'GGGGGG....GGGGGG',
      'GGGGGG....GGGGGG',
      '................',
      '.......GG.......',
      '.......GG.......',
      '.......GG.......',
      '.......GG.......',
      '.......GG.......',
      '.......GG.......'
    ]
  },
  // Yasak (amber halka + çizgi) — hotspot orta
  'not-allowed': {
    hotspot: [16, 16],
    map: [
      '.....AAAAAA.....',
      '...AAAAAAAAAA...',
      '..AAA......AAA..',
      '.AAA........AAA.',
      '.AA..........AA.',
      'AAA...AA......AA',
      'AA...AAAA.....AA',
      'AA..AAAA......AA',
      'AA.AAAA.......AA',
      'AA..AA........AA',
      '.AA..........AA.',
      '.AAA........AAA.',
      '..AAA......AAA..',
      '...AAAAAAAAAA...',
      '.....AAAAAA.....',
      '................'
    ]
  },
  // Açık el (tutma) — hotspot orta üst
  grab: {
    hotspot: [16, 8],
    map: [
      '................',
      '...KK.KK.KK.....',
      '..KGGKGGKGGK.K..',
      '..KGGKGGKGGKKGK.',
      '..KGGGGGGGGKGGK.',
      '.KKKGGGGGGGGGGK.',
      'KGGKGGGGGGGGGGK.',
      'KGGGGGGGGGGGGGK.',
      'KGGGGGGGGGGGGK..',
      '.KGGGGGGGGGGGK..',
      '.KGGGGGGGGGGK...',
      '..KGGGGGGGGGK...',
      '..KGGGGGGGGK....',
      '...KGGGGGGGK....',
      '...KKKKKKKKK....',
      '................'
    ]
  }
};

mkdirSync('public/cursors', { recursive: true });

for (const [name, { map }] of Object.entries(cursors)) {
  const rects = [];
  map.forEach((row, y) => {
    Array.from(row).forEach((ch, x) => {
      const fill = COLORS[ch];
      if (fill) rects.push(`<rect x="${x}" y="${y}" width="1" height="1" fill="${fill}"/>`);
    });
  });
  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 16 16" shape-rendering="crispEdges">` +
    rects.join('') +
    `</svg>\n`;
  writeFileSync(`public/cursors/${name}.svg`, svg);
  console.log(`public/cursors/${name}.svg yazildi (${rects.length} piksel)`);
}
