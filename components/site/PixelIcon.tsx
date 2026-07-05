/* El yapımı piksel ikonlar. Her karakter bir piksel; SVG rect grid'i olarak
   çizilir (shape-rendering: crispEdges → keskin pikseller). DB'deki eski
   lucide ikon adları LUCIDE_MAP ile piksel karşılıklarına çevrilir. */

const PIXEL_COLORS: Record<string, string> = {
  G: '#00ff41',
  B: '#7dffa0',
  M: '#3fcf62',
  D: '#1e7a34',
  K: '#0b3d1c',
  S: '#b6ffc6',
  A: '#ffb000'
};

const ICONS: Record<string, string[]> = {
  terminal: [
    'GGGGGGGGGG',
    'G........G',
    'G.GG.....G',
    'G..GG....G',
    'G.GG.....G',
    'G....GGGG',
    'G........G',
    'GGGGGGGGGG'
  ],
  phone: [
    '..GGGGGG..',
    '..G....G..',
    '..G.SS.G..',
    '..G....G..',
    '..G.G.G.G.',
    '..G.G.G.G.',
    '..G.G.G.G.',
    '..GGGGGG..'
  ],
  antenna: [
    '....G.....',
    '...GGG....',
    '..G.G.G...',
    '.G..G..G..',
    '....G.....',
    '....G.....',
    '...GGG....',
    '..GG.GG...',
    '.GG...GG..'
  ],
  pill: [
    '..GGGGGG..',
    '.GSSSDDDG.',
    '.GSSSDDDG.',
    '..GGGGGG..'
  ],
  chip: [
    '.D.D.D.D..',
    'DKKKKKKKKD',
    '.KMMMMMMK.',
    'DKMGGGGMKD',
    '.KMGGGGMK.',
    'DKMMMMMMKD',
    '.KKKKKKKK.',
    '.D.D.D.D..'
  ],
  robot: [
    '....GG....',
    '..GGGGGG..',
    '.G.G..G.G.',
    '.GGGGGGGG.',
    '.G.GGGG.G.',
    '..GGGGGG..',
    '...G..G...'
  ],
  crt: [
    'GGGGGGGGGG',
    'GDDDDDDDDG',
    'GDMMSMMMDG',
    'GDMSMMMMDG',
    'GDDDDDDDDG',
    'GGGGGGGGGG',
    '...GGGG...',
    '..GGGGGG..'
  ],
  eye: [
    '...GGGG...',
    '..G....G..',
    '.G..GG..G.',
    '.G.GSSG.G.',
    '..G.GG.G..',
    '...GGGG...'
  ],
  lock: [
    '...GGGG...',
    '..G....G..',
    '..G....G..',
    '.GGGGGGGG.',
    '.GGGDDGGG.',
    '.GGGDDGGG.',
    '.GGGGGGGG.'
  ],
  shield: [
    '.GGGGGGGG.',
    '.G......G.',
    '.G..GG..G.',
    '.G..GG..G.',
    '..G....G..',
    '...G..G...',
    '....GG....'
  ],
  pin: [
    '...GGGG...',
    '..G....G..',
    '..G.SS.G..',
    '..G....G..',
    '...G..G...',
    '....GG....',
    '....GG....',
    '.....G....'
  ],
  cursor: [
    '.G........',
    '.GG.......',
    '.GSG......',
    '.GSSG.....',
    '.GSSSG....',
    '.GSSSSG...',
    '.GSSGGG...',
    '.GGG.GG...',
    '.....GG...'
  ],
  mug: [
    '.GGGGGG...',
    '.GDDDDGGG.',
    '.GDDDDG.G.',
    '.GDDDDGGG.',
    '.GDDDDG...',
    '.GGGGGG...'
  ],
  floppy: [
    'GGGGGGGG..',
    'GDDSSDDGG.',
    'GDDSSDDDG.',
    'GDDDDDDDG.',
    'GDSSSSSDG.',
    'GDSMMMSDG.',
    'GDSSSSSDG.',
    'GGGGGGGGG.'
  ],
  key: [
    '...GG.....',
    '..G..G....',
    '..G..G....',
    '...GG.....',
    '...G......',
    '...GG.....',
    '...G......',
    '...GG.....'
  ],
  globe: [
    '...GGGG...',
    '..G.GG.G..',
    '.G..GG..G.',
    '.GGGGGGGG.',
    '.G..GG..G.',
    '..G.GG.G..',
    '...GGGG...'
  ],
  mail: [
    'GGGGGGGGGG',
    'GG......GG',
    'G.G....G.G',
    'G..G..G..G',
    'G...GG...G',
    'G........G',
    'GGGGGGGGGG'
  ],
  star: [
    '....A.....',
    '...AAA....',
    'AAAAAAAAA.',
    '..AAAAA...',
    '...A.A....',
    '..A...A...'
  ],
  keyboard: [
    'GGGGGGGGGG',
    'GDMDMDMDMG',
    'GMDMDMDMDG',
    'GDMMMMMMDG',
    'GGGGGGGGGG'
  ],
  mouse: [
    '..GGGGG...',
    '.GDDGDDG..',
    '.GDDSDDG..',
    '.GGGGGGG..',
    '.GDDDDDG..',
    '.GDDDDDG..',
    '..GDDDG...',
    '...GGG....'
  ],
  menu: [
    'GGGGGGGGGG',
    '..........',
    'GGGGGGGGGG',
    '..........',
    'GGGGGGGGGG'
  ],
  close: [
    'GG......GG',
    '.GG....GG.',
    '..GG..GG..',
    '...GGGG...',
    '....GG....',
    '...GGGG...',
    '..GG..GG..',
    '.GG....GG.',
    'GG......GG'
  ]
};

// DB'de tutulan eski lucide adları → piksel ikon anahtarı
const LUCIDE_MAP: Record<string, string> = {
  Smartphone: 'phone',
  Radio: 'antenna',
  Bluetooth: 'antenna',
  Pill: 'pill',
  Brain: 'chip',
  Cpu: 'chip',
  Bot: 'robot',
  Video: 'crt',
  Eye: 'eye',
  Shield: 'shield',
  Lock: 'lock',
  KeyRound: 'key',
  MapPin: 'pin',
  Hand: 'cursor',
  PenTool: 'cursor',
  Coffee: 'mug',
  FileText: 'floppy',
  Binary: 'terminal',
  Code2: 'terminal',
  Code: 'terminal'
};

export default function PixelIcon({
  name,
  size = 40,
  className
}: {
  name?: string | null;
  size?: number;
  className?: string;
}) {
  const key =
    (name && LUCIDE_MAP[name]) || (name && ICONS[name] ? name : 'terminal');
  const rows = ICONS[key] ?? ICONS.terminal;
  const w = rows[0].length;
  const h = rows.length;

  return (
    <svg
      viewBox={`0 0 ${w} ${h}`}
      width={size}
      height={Math.round((size * h) / w)}
      shapeRendering="crispEdges"
      className={className}
      aria-hidden="true"
    >
      {rows.flatMap((row, y) =>
        Array.from(row).map((ch, x) => {
          const fill = PIXEL_COLORS[ch];
          if (!fill) return null;
          return <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill={fill} />;
        })
      )}
    </svg>
  );
}
