// Single source of truth for the catalog: the home page, the game pages,
// the JSON-LD and every counter are generated from this list.
// Newest first. Long store descriptions live in game-descriptions.json.

export type Lang = 'es' | 'en';
export type Category = 'puzzle' | 'board' | 'arcade' | 'idle';

export interface Screenshot {
  src: string;
  width: number;
  height: number;
}

export interface Game {
  slug: string;
  packageId: string;
  category: Category;
  /** First release (YYYY-MM-DD): on Google Play, or on the App Store for a game that is not on Android yet; for a game on
   *  neither store yet (`upcoming`), the planned launch day. */
  released: string;
  /** Install bucket shown on Google Play. */
  downloads: string;
  /** Google Play rating snapshot, only where it is shown on the page. */
  rating?: { value: number; count: number };
  /** App Store id (apps.apple.com/app/id<…>), only once the iOS app is live: the page then links it too. */
  appStoreId?: string;
  /** On its way to the App Store (sent to Apple, not live yet): the page says "coming soon" without a link. */
  iosSoon?: boolean;
  /** Not on Google Play yet (iPhone first): the page says "coming soon to Google Play" without a link. */
  androidSoon?: boolean;
  /** With `androidSoon`: Google Play pre-registration is open, so the "coming soon" button links to the Play page. */
  preregister?: boolean;
  title: Record<Lang, string>;
  short: Record<Lang, string>;
  shots: Screenshot[];
  /** Spanish screenshots, when the game's captions are localized; the English ones otherwise. */
  shotsEs?: Screenshot[];
}

export const games: Game[] = [
  {
    slug: 'black-hole-cascade',
    packageId: 'com.devapplications.blackholecascade',
    iosSoon: true,
    androidSoon: true,
    preregister: true,
    category: 'idle',
    released: '2027-01-15',
    downloads: '0+',
    title: { es: 'Black Hole Cascade', en: 'Black Hole Cascade' },
    short: {
      es: 'Un agujero negro incremental: traga lo que cabe, rompe lo demás y colapsa el universo.',
      en: 'An incremental black hole: swallow what fits, smash what doesn\'t and collapse the universe.',
    },
    shots: [
      { src: '/images/games/black-hole-cascade/shot-1.webp', width: 405, height: 720 },
      { src: '/images/games/black-hole-cascade/shot-2.webp', width: 405, height: 720 },
      { src: '/images/games/black-hole-cascade/shot-3.webp', width: 405, height: 720 },
      { src: '/images/games/black-hole-cascade/shot-4.webp', width: 405, height: 720 },
    ],
    shotsEs: [
      { src: '/images/games/black-hole-cascade/shot-es-1.webp', width: 405, height: 720 },
      { src: '/images/games/black-hole-cascade/shot-es-2.webp', width: 405, height: 720 },
      { src: '/images/games/black-hole-cascade/shot-es-3.webp', width: 405, height: 720 },
      { src: '/images/games/black-hole-cascade/shot-es-4.webp', width: 405, height: 720 },
    ],
  },
  {
    slug: 'garden-cascade',
    packageId: 'com.devapplications.gardencascade',
    appStoreId: '6839657235',
    category: 'idle',
    released: '2026-12-11',
    downloads: '0+',
    title: { es: 'Garden Cascade: Farm Days', en: 'Garden Cascade: Farm Days' },
    short: {
      es: 'Un huerto incremental y tranquilo por jornadas cortas: cava, riega y cosecha en cadena.',
      en: 'A slow incremental vegetable garden played in short days: dig, water and harvest in chains.',
    },
    shots: [
      { src: '/images/games/garden-cascade/shot-1.webp', width: 405, height: 880 },
      { src: '/images/games/garden-cascade/shot-2.webp', width: 405, height: 880 },
      { src: '/images/games/garden-cascade/shot-3.webp', width: 405, height: 880 },
      { src: '/images/games/garden-cascade/shot-4.webp', width: 405, height: 880 },
    ],
    shotsEs: [
      { src: '/images/games/garden-cascade/shot-es-1.webp', width: 405, height: 880 },
      { src: '/images/games/garden-cascade/shot-es-2.webp', width: 405, height: 880 },
      { src: '/images/games/garden-cascade/shot-es-3.webp', width: 405, height: 880 },
      { src: '/images/games/garden-cascade/shot-es-4.webp', width: 405, height: 880 },
    ],
  },
  {
    slug: 'pixel-cascade',
    packageId: 'com.devapplications.pixelcascade',
    appStoreId: '6845110067',
    category: 'idle',
    released: '2026-12-10',
    downloads: '0+',
    title: { es: 'Pixel Cascade', en: 'Pixel Cascade' },
    short: {
      es: 'Excava con bolas que rebotan: rompe bloques de píxeles y encuentra el tesoro enterrado.',
      en: 'Dig with bouncing balls: break pixel blocks and find the buried treasure.',
    },
    shots: [
      { src: '/images/games/pixel-cascade/shot-1.webp', width: 405, height: 878 },
      { src: '/images/games/pixel-cascade/shot-2.webp', width: 405, height: 878 },
      { src: '/images/games/pixel-cascade/shot-3.webp', width: 405, height: 878 },
      { src: '/images/games/pixel-cascade/shot-4.webp', width: 405, height: 878 },
    ],
    shotsEs: [
      { src: '/images/games/pixel-cascade/shot-es-1.webp', width: 405, height: 878 },
      { src: '/images/games/pixel-cascade/shot-es-2.webp', width: 405, height: 878 },
      { src: '/images/games/pixel-cascade/shot-es-3.webp', width: 405, height: 878 },
      { src: '/images/games/pixel-cascade/shot-es-4.webp', width: 405, height: 878 },
    ],
  },
  {
    slug: 'popcorn-cascade',
    iosSoon: true,
    packageId: 'com.devapplications.popcorncascade',
    category: 'idle',
    released: '2026-11-22',
    downloads: '0+',
    title: { es: 'Popcorn Cascade: Incremental', en: 'Popcorn Cascade: Incremental' },
    short: {
      es: 'Toca un grano y desata una cadena de palomitas: un incremental de partidas cortas que acaba en las estrellas.',
      en: 'Tap one kernel and set off a popcorn chain: a short-run incremental that ends among the stars.',
    },
    shots: [
      { src: '/images/games/popcorn-cascade/shot-en-1.webp', width: 405, height: 720 },
      { src: '/images/games/popcorn-cascade/shot-en-2.webp', width: 405, height: 720 },
      { src: '/images/games/popcorn-cascade/shot-en-3.webp', width: 405, height: 720 },
      { src: '/images/games/popcorn-cascade/shot-en-4.webp', width: 405, height: 720 },
    ],
    shotsEs: [
      { src: '/images/games/popcorn-cascade/shot-es-1.webp', width: 405, height: 720 },
      { src: '/images/games/popcorn-cascade/shot-es-2.webp', width: 405, height: 720 },
      { src: '/images/games/popcorn-cascade/shot-es-3.webp', width: 405, height: 720 },
      { src: '/images/games/popcorn-cascade/shot-es-4.webp', width: 405, height: 720 },
    ],
  },
  {
    slug: 'firework-cascade',
    packageId: 'com.devapplications.fireworkcascade',
    appStoreId: '6838242951',
    category: 'idle',
    released: '2026-11-06',
    downloads: '50+',
    title: { es: 'Firework Cascade: Incremental', en: 'Firework Cascade: Incremental' },
    short: {
      es: 'Lanza cohetes, encadena sus chispas y crece partida a partida hasta romper el cielo.',
      en: 'Launch rockets, chain their sparks and grow run after run until the sky breaks.',
    },
    shots: [
      { src: '/images/games/firework-cascade/shot-en-1.webp', width: 405, height: 720 },
      { src: '/images/games/firework-cascade/shot-en-2.webp', width: 405, height: 720 },
      { src: '/images/games/firework-cascade/shot-en-3.webp', width: 405, height: 720 },
      { src: '/images/games/firework-cascade/shot-en-4.webp', width: 405, height: 720 },
    ],
    shotsEs: [
      { src: '/images/games/firework-cascade/shot-es-1.webp', width: 405, height: 720 },
      { src: '/images/games/firework-cascade/shot-es-2.webp', width: 405, height: 720 },
      { src: '/images/games/firework-cascade/shot-es-3.webp', width: 405, height: 720 },
      { src: '/images/games/firework-cascade/shot-es-4.webp', width: 405, height: 720 },
    ],
  },
  {
    slug: 'farkle',
    packageId: 'com.devapplications.farkle',
    appStoreId: '6838375369',
    category: 'board',
    released: '2026-10-16',
    downloads: '100+',
    title: { es: '10.000: Juego de Dados', en: 'Farkle: Dice Game 10000' },
    short: {
      es: 'El 10.000 de toda la vida: tira, arriesga o plántate. Seis rivales y ningún anuncio a mitad de partida.',
      en: 'The classic 10,000 dice game: roll, risk it or bank it. Six rivals and no ads mid-game.',
    },
    shots: [
      { src: '/images/games/farkle/shot-1.webp', width: 405, height: 720 },
      { src: '/images/games/farkle/shot-2.webp', width: 405, height: 720 },
      { src: '/images/games/farkle/shot-3.webp', width: 405, height: 720 },
      { src: '/images/games/farkle/shot-4.webp', width: 405, height: 720 },
    ],
    shotsEs: [
      { src: '/images/games/farkle/shot-es-1.webp', width: 405, height: 720 },
      { src: '/images/games/farkle/shot-es-2.webp', width: 405, height: 720 },
      { src: '/images/games/farkle/shot-es-3.webp', width: 405, height: 720 },
      { src: '/images/games/farkle/shot-es-4.webp', width: 405, height: 720 },
    ],
  },
  {
    slug: 'bridges',
    packageId: 'com.devapplications.puenteslogicos',
    appStoreId: '6838362811',
    category: 'puzzle',
    released: '2026-10-16',
    downloads: '10+',
    title: { es: 'Puentes Lógicos: Puzle', en: 'Bridges: Logic Puzzle' },
    short: {
      es: 'Une las islas numeradas con puentes. Del 7×7 al 25×25, todo abierto y sin suscripción.',
      en: 'Join the numbered islands with bridges. From 7×7 to 25×25, all open, no subscription.',
    },
    shots: [
      { src: '/images/games/bridges/shot-1.webp', width: 405, height: 720 },
      { src: '/images/games/bridges/shot-2.webp', width: 405, height: 720 },
      { src: '/images/games/bridges/shot-3.webp', width: 405, height: 720 },
      { src: '/images/games/bridges/shot-4.webp', width: 405, height: 720 },
    ],
    shotsEs: [
      { src: '/images/games/bridges/shot-es-1.webp', width: 405, height: 720 },
      { src: '/images/games/bridges/shot-es-2.webp', width: 405, height: 720 },
      { src: '/images/games/bridges/shot-es-3.webp', width: 405, height: 720 },
      { src: '/images/games/bridges/shot-es-4.webp', width: 405, height: 720 },
    ],
  },
  {
    slug: '15-puzzle',
    iosSoon: true,
    packageId: 'com.devapplications.puzzle15',
    category: 'puzzle',
    released: '2026-10-16',
    downloads: '5+',
    title: { es: '15 Puzzle - Juego de Números', en: '15 Puzzle - Slide Number Game' },
    short: {
      es: 'El juego del quince de siempre, y cada tablero te enseña su mínimo de movimientos.',
      en: 'The classic sliding fifteen, and every board shows you its minimum number of moves.',
    },
    shots: [
      { src: '/images/games/15-puzzle/shot-1.webp', width: 405, height: 720 },
      { src: '/images/games/15-puzzle/shot-2.webp', width: 405, height: 720 },
      { src: '/images/games/15-puzzle/shot-3.webp', width: 405, height: 720 },
      { src: '/images/games/15-puzzle/shot-4.webp', width: 405, height: 720 },
    ],
    shotsEs: [
      { src: '/images/games/15-puzzle/shot-es-1.webp', width: 405, height: 720 },
      { src: '/images/games/15-puzzle/shot-es-2.webp', width: 405, height: 720 },
      { src: '/images/games/15-puzzle/shot-es-3.webp', width: 405, height: 720 },
      { src: '/images/games/15-puzzle/shot-es-4.webp', width: 405, height: 720 },
    ],
  },
  {
    slug: 'marble-solitaire',
    packageId: 'com.devapplications.senku',
    appStoreId: '6840296034',
    category: 'puzzle',
    released: '2026-10-16',
    downloads: '5+',
    title: { es: 'Senku - Solitario de canicas', en: 'Marble Solitaire: Peg Puzzle' },
    short: {
      es: 'Siete tableros clásicos de senku, y todos con solución garantizada.',
      en: 'Seven classic peg solitaire boards, every one guaranteed solvable.',
    },
    shots: [
      { src: '/images/games/marble-solitaire/shot-1.webp', width: 405, height: 720 },
      { src: '/images/games/marble-solitaire/shot-2.webp', width: 405, height: 720 },
      { src: '/images/games/marble-solitaire/shot-3.webp', width: 405, height: 720 },
      { src: '/images/games/marble-solitaire/shot-4.webp', width: 405, height: 720 },
    ],    shotsEs: [
      { src: '/images/games/marble-solitaire/shot-es-1.webp', width: 405, height: 720 },
      { src: '/images/games/marble-solitaire/shot-es-2.webp', width: 405, height: 720 },
      { src: '/images/games/marble-solitaire/shot-es-3.webp', width: 405, height: 720 },
      { src: '/images/games/marble-solitaire/shot-es-4.webp', width: 405, height: 720 },
    ],
  },
  {
    slug: 'dice-cascade',
    packageId: 'com.devapplications.dicecascade',
    iosSoon: true,
    category: 'idle',
    released: '2026-10-15',
    downloads: '500+',
    title: { es: 'Dice Cascade: Incremental', en: 'Dice Cascade: Incremental Dice' },
    short: {
      es: 'Tira dados que explotan, encadena manos de póker y mejora entre partidas cortas que no paran de crecer.',
      en: 'Roll exploding dice, chain poker hands and upgrade between short runs that keep growing.',
    },
    shots: [
      { src: '/images/games/dice-cascade/shot-en-1.webp', width: 405, height: 720 },
      { src: '/images/games/dice-cascade/shot-en-2.webp', width: 405, height: 720 },
      { src: '/images/games/dice-cascade/shot-en-3.webp', width: 405, height: 720 },
      { src: '/images/games/dice-cascade/shot-en-4.webp', width: 405, height: 720 },
    ],
    shotsEs: [
      { src: '/images/games/dice-cascade/shot-es-1.webp', width: 405, height: 720 },
      { src: '/images/games/dice-cascade/shot-es-2.webp', width: 405, height: 720 },
      { src: '/images/games/dice-cascade/shot-es-3.webp', width: 405, height: 720 },
      { src: '/images/games/dice-cascade/shot-es-4.webp', width: 405, height: 720 },
    ],
  },
  {
    slug: 'tents-and-trees',
    packageId: 'com.devapplications.tentsandtrees',
    appStoreId: '6840295877',
    category: 'puzzle',
    released: '2026-10-06',
    downloads: '1+',
    title: { es: 'Tiendas y Árboles sin Monedas', en: 'Tents and Trees: No Coins' },
    short: {
      es: 'Una tienda junto a cada árbol: el clásico puzle de lógica, con todos los tableros gratis.',
      en: 'One tent next to each tree: the classic logic puzzle, with every board free.',
    },
    shots: [
      { src: '/images/games/tents-and-trees/shot-1.webp', width: 405, height: 720 },
      { src: '/images/games/tents-and-trees/shot-2.webp', width: 405, height: 720 },
      { src: '/images/games/tents-and-trees/shot-3.webp', width: 405, height: 720 },
      { src: '/images/games/tents-and-trees/shot-4.webp', width: 405, height: 720 },
    ],
    shotsEs: [
      { src: '/images/games/tents-and-trees/shot-es-1.webp', width: 405, height: 720 },
      { src: '/images/games/tents-and-trees/shot-es-2.webp', width: 405, height: 720 },
      { src: '/images/games/tents-and-trees/shot-es-3.webp', width: 405, height: 720 },
      { src: '/images/games/tents-and-trees/shot-es-4.webp', width: 405, height: 720 },
    ],
  },
  {
    slug: 'killer-sudoku',
    packageId: 'com.devapplications.killersudoku',
    appStoreId: '6840295740',
    category: 'puzzle',
    released: '2026-10-06',
    downloads: '1+',
    title: { es: 'Sudoku Asesino sin Monedas', en: 'Killer Sudoku: No Coins' },
    short: {
      es: 'Sudoku con jaulas que suman. 12 tableros abiertos desde el primer día y sin monedas.',
      en: 'Sudoku with cages that add up. 12 boards open from day one, no coins.',
    },
    shots: [
      { src: '/images/games/killer-sudoku/shot-1.webp', width: 405, height: 720 },
      { src: '/images/games/killer-sudoku/shot-2.webp', width: 405, height: 720 },
      { src: '/images/games/killer-sudoku/shot-3.webp', width: 405, height: 720 },
      { src: '/images/games/killer-sudoku/shot-4.webp', width: 405, height: 720 },
    ],
    shotsEs: [
      { src: '/images/games/killer-sudoku/shot-es-1.webp', width: 405, height: 720 },
      { src: '/images/games/killer-sudoku/shot-es-2.webp', width: 405, height: 720 },
      { src: '/images/games/killer-sudoku/shot-es-3.webp', width: 405, height: 720 },
      { src: '/images/games/killer-sudoku/shot-es-4.webp', width: 405, height: 720 },
    ],
  },
  {
    slug: 'hanoi-tower',
    iosSoon: true,
    packageId: 'com.devapplications.hanoi',
    category: 'puzzle',
    released: '2026-09-25',
    downloads: '50+',
    title: { es: 'Hanoi Torres Clásico Puzle', en: 'Hanoi Tower: Disc Puzzle' },
    short: {
      es: 'La Torre de Hanói de siempre y un cuarto poste que la convierte en un puzle de verdad.',
      en: 'The classic Tower of Hanoi, and a fourth peg that turns it into a real puzzle.',
    },
    shots: [
      { src: '/images/games/hanoi-tower/shot-1.webp', width: 405, height: 720 },
      { src: '/images/games/hanoi-tower/shot-2.webp', width: 405, height: 720 },
      { src: '/images/games/hanoi-tower/shot-3.webp', width: 405, height: 720 },
      { src: '/images/games/hanoi-tower/shot-4.webp', width: 405, height: 720 },
    ],
    shotsEs: [
      { src: '/images/games/hanoi-tower/shot-es-1.webp', width: 405, height: 720 },
      { src: '/images/games/hanoi-tower/shot-es-2.webp', width: 405, height: 720 },
      { src: '/images/games/hanoi-tower/shot-es-3.webp', width: 405, height: 720 },
      { src: '/images/games/hanoi-tower/shot-es-4.webp', width: 405, height: 720 },
    ],
  },
  {
    slug: 'shut-the-box',
    packageId: 'com.devapplications.shutthebox',
    appStoreId: '6838255963',
    category: 'board',
    released: '2026-09-22',
    downloads: '10+',
    title: { es: 'Cierra la Caja Clásico', en: 'Shut the Box Classic' },
    short: {
      es: 'El juego de dados de taberna: tira, suma y cierra la caja. Partidas de dos minutos.',
      en: 'The old pub dice game: roll, add up and shut the box. Two-minute rounds.',
    },
    shots: [
      { src: '/images/games/shut-the-box/shot-1.webp', width: 405, height: 720 },
      { src: '/images/games/shut-the-box/shot-2.webp', width: 405, height: 720 },
      { src: '/images/games/shut-the-box/shot-3.webp', width: 405, height: 720 },
      { src: '/images/games/shut-the-box/shot-4.webp', width: 405, height: 720 },
    ],
    shotsEs: [
      { src: '/images/games/shut-the-box/shot-es-1.webp', width: 405, height: 720 },
      { src: '/images/games/shut-the-box/shot-es-2.webp', width: 405, height: 720 },
      { src: '/images/games/shut-the-box/shot-es-3.webp', width: 405, height: 720 },
      { src: '/images/games/shut-the-box/shot-es-4.webp', width: 405, height: 720 },
    ],
  },
  {
    slug: 'bagh-chal',
    iosSoon: true,
    packageId: 'com.devapplications.baghchal',
    category: 'board',
    released: '2026-09-22',
    downloads: '10+',
    title: { es: 'Bagh Chal: Tigres y Cabras', en: 'Bagh Chal - Tigers & Goats' },
    short: {
      es: 'Cuatro tigres contra veinte cabras: el juego de mesa nacional de Nepal.',
      en: 'Four tigers against twenty goats: the national board game of Nepal.',
    },
    shots: [
      { src: '/images/games/bagh-chal/shot-1.webp', width: 405, height: 720 },
      { src: '/images/games/bagh-chal/shot-2.webp', width: 405, height: 720 },
      { src: '/images/games/bagh-chal/shot-3.webp', width: 405, height: 720 },
      { src: '/images/games/bagh-chal/shot-4.webp', width: 405, height: 720 },
    ],
    shotsEs: [
      { src: '/images/games/bagh-chal/shot-es-1.webp', width: 405, height: 720 },
      { src: '/images/games/bagh-chal/shot-es-2.webp', width: 405, height: 720 },
      { src: '/images/games/bagh-chal/shot-es-3.webp', width: 405, height: 720 },
      { src: '/images/games/bagh-chal/shot-es-4.webp', width: 405, height: 720 },
    ],
  },
  {
    slug: 'vexillology',
    iosSoon: true,
    packageId: 'com.devapplications.vexilologia',
    category: 'puzzle',
    released: '2026-09-10',
    downloads: '10+',
    title: { es: 'Vexilología: Quiz de Banderas', en: 'Vexillology: Flag Color Quiz' },
    short: {
      es: 'Un quiz de banderas en el que nunca ves la bandera: solo sus colores, un recorte o una pista.',
      en: 'A flag quiz where you never see the flag: only its colours, a crop or a clue.',
    },
    shots: [
      { src: '/images/games/vexillology/shot-1.webp', width: 405, height: 720 },
      { src: '/images/games/vexillology/shot-2.webp', width: 405, height: 720 },
      { src: '/images/games/vexillology/shot-3.webp', width: 405, height: 720 },
      { src: '/images/games/vexillology/shot-4.webp', width: 405, height: 720 },
    ],
    shotsEs: [
      { src: '/images/games/vexillology/shot-es-1.webp', width: 405, height: 720 },
      { src: '/images/games/vexillology/shot-es-2.webp', width: 405, height: 720 },
      { src: '/images/games/vexillology/shot-es-3.webp', width: 405, height: 720 },
      { src: '/images/games/vexillology/shot-es-4.webp', width: 405, height: 720 },
    ],
  },
  {
    slug: 'hitori',
    iosSoon: true,
    packageId: 'com.devapplications.hitori',
    category: 'puzzle',
    released: '2026-09-08',
    downloads: '10+',
    title: { es: 'Hitori - Puzzle de Lógica', en: 'Hitori - Logic Puzzle' },
    short: {
      es: 'Sombrea casillas hasta que ningún número se repita. Una sola solución, y pistas que explican cada paso.',
      en: 'Shade cells until no number repeats. One solution, and hints that explain each step.',
    },
    shots: [
      { src: '/images/games/hitori/shot-1.webp', width: 405, height: 720 },
      { src: '/images/games/hitori/shot-2.webp', width: 405, height: 720 },
      { src: '/images/games/hitori/shot-3.webp', width: 405, height: 720 },
      { src: '/images/games/hitori/shot-4.webp', width: 405, height: 720 },
    ],
    shotsEs: [
      { src: '/images/games/hitori/shot-es-1.webp', width: 405, height: 720 },
      { src: '/images/games/hitori/shot-es-2.webp', width: 405, height: 720 },
      { src: '/images/games/hitori/shot-es-3.webp', width: 405, height: 720 },
      { src: '/images/games/hitori/shot-es-4.webp', width: 405, height: 720 },
    ],
  },
  {
    slug: 'mancala',
    packageId: 'com.devapplications.mancala',
    appStoreId: '6838362860',
    category: 'board',
    released: '2026-09-06',
    downloads: '50+',
    title: { es: 'Mancala - Juego de Mesa', en: 'Mancala Kalah: Congklak' },
    short: {
      es: 'Kalah, Oware, Congklak y Sungka sobre madera: se aprende jugando, contra la máquina o a dos.',
      en: 'Kalah, Oware, Congklak and Sungka on wood: learn as you play, against the computer or a friend.',
    },
    shots: [
      { src: '/images/games/mancala/shot-en-1.webp', width: 405, height: 720 },
      { src: '/images/games/mancala/shot-en-2.webp', width: 405, height: 720 },
      { src: '/images/games/mancala/shot-en-3.webp', width: 405, height: 720 },
      { src: '/images/games/mancala/shot-en-4.webp', width: 405, height: 720 },
    ],
    shotsEs: [
      { src: '/images/games/mancala/shot-es-1.webp', width: 405, height: 720 },
      { src: '/images/games/mancala/shot-es-2.webp', width: 405, height: 720 },
      { src: '/images/games/mancala/shot-es-3.webp', width: 405, height: 720 },
      { src: '/images/games/mancala/shot-es-4.webp', width: 405, height: 720 },
    ],
  },
  {
    slug: 'chinese-checkers',
    packageId: 'com.devapplications.damaschinas',
    appStoreId: '6840295889',
    category: 'board',
    released: '2026-09-03',
    downloads: '100+',
    title: { es: 'Damas Chinas Clásico Offline', en: 'Chinese Checkers Classic Halma' },
    short: {
      es: 'Canicas de cristal sobre una estrella de madera: el clásico de 1892, hasta 6 jugadores en un mismo móvil.',
      en: 'Glass marbles on a wooden star: the 1892 classic, up to 6 players on one phone.',
    },
    shots: [
      { src: '/images/games/chinese-checkers/shot-en-1.webp', width: 405, height: 720 },
      { src: '/images/games/chinese-checkers/shot-en-2.webp', width: 405, height: 720 },
      { src: '/images/games/chinese-checkers/shot-en-3.webp', width: 405, height: 720 },
      { src: '/images/games/chinese-checkers/shot-en-4.webp', width: 405, height: 720 },
    ],
    shotsEs: [
      { src: '/images/games/chinese-checkers/shot-es-1.webp', width: 405, height: 720 },
      { src: '/images/games/chinese-checkers/shot-es-2.webp', width: 405, height: 720 },
      { src: '/images/games/chinese-checkers/shot-es-3.webp', width: 405, height: 720 },
      { src: '/images/games/chinese-checkers/shot-es-4.webp', width: 405, height: 720 },
    ],
  },
  {
    slug: 'air-hockey',
    packageId: 'com.devapplications.airhockeyclassic',
    appStoreId: '6838363206',
    category: 'arcade',
    released: '2026-08-05',
    downloads: '100+',
    title: { es: 'Air Hockey: Rivales y Penales', en: 'Air Hockey: Rivals & Shootout' },
    short: {
      es: 'Air hockey con 8 rivales de torneo, tandas de penales, esquinas que valen doble y modo 2 jugadores.',
      en: 'Air hockey with 8 tournament rivals, penalty shootouts, corners worth double and 2-player mode.',
    },
    shots: [
      { src: '/images/games/air-hockey/shot-en-1.webp', width: 405, height: 720 },
      { src: '/images/games/air-hockey/shot-en-2.webp', width: 405, height: 720 },
      { src: '/images/games/air-hockey/shot-en-3.webp', width: 405, height: 720 },
      { src: '/images/games/air-hockey/shot-en-4.webp', width: 405, height: 720 },
    ],
    shotsEs: [
      { src: '/images/games/air-hockey/shot-es-1.webp', width: 405, height: 720 },
      { src: '/images/games/air-hockey/shot-es-2.webp', width: 405, height: 720 },
      { src: '/images/games/air-hockey/shot-es-3.webp', width: 405, height: 720 },
      { src: '/images/games/air-hockey/shot-es-4.webp', width: 405, height: 720 },
    ],
  },
  {
    slug: 'minesweeper',
    packageId: 'com.devapplications.buscaminasclasico',
    appStoreId: '6840295924',
    category: 'puzzle',
    released: '2026-07-23',
    downloads: '10+',
    title: { es: 'Buscaminas Clásico Offline', en: 'Minesweeper Classic Offline' },
    short: {
      es: 'El buscaminas de siempre: lógica pura y un primer toque que nunca es mina.',
      en: "Minesweeper the way you remember it: pure logic and a first tap that's never a mine.",
    },
    shots: [
      { src: '/images/games/minesweeper/shot-1.webp', width: 405, height: 720 },
      { src: '/images/games/minesweeper/shot-2.webp', width: 405, height: 720 },
      { src: '/images/games/minesweeper/shot-3.webp', width: 405, height: 720 },
      { src: '/images/games/minesweeper/shot-4.webp', width: 405, height: 720 },
    ],
    shotsEs: [
      { src: '/images/games/minesweeper/shot-es-1.webp', width: 405, height: 720 },
      { src: '/images/games/minesweeper/shot-es-2.webp', width: 405, height: 720 },
      { src: '/images/games/minesweeper/shot-es-3.webp', width: 405, height: 720 },
      { src: '/images/games/minesweeper/shot-es-4.webp', width: 405, height: 720 },
    ],
  },
  {
    slug: 'bullet-hell-starhail',
    iosSoon: true,
    packageId: 'com.devApplications.starhail',
    category: 'arcade',
    released: '2026-06-22',
    downloads: '50+',
    title: { es: 'Matamarcianos: Starhail', en: 'Bullet Hell: Starhail' },
    short: {
      es: 'Shooter vertical de neón para una mano: 9 naves, 6 jefes y oleadas infinitas.',
      en: 'One-handed neon vertical shooter: 9 ships, 6 bosses, endless waves.',
    },
    shots: [
      { src: '/images/games/bullet-hell-starhail/shot-1.webp', width: 405, height: 720 },
      { src: '/images/games/bullet-hell-starhail/shot-2.webp', width: 405, height: 720 },
      { src: '/images/games/bullet-hell-starhail/shot-3.webp', width: 405, height: 720 },
      { src: '/images/games/bullet-hell-starhail/shot-4.webp', width: 405, height: 720 },
    ],
  },
  {
    slug: 'idle-brick-breaker',
    iosSoon: true,
    packageId: 'com.devapplications.idlebrickbreaker',
    category: 'idle',
    released: '2026-06-16',
    downloads: '100+',
    title: { es: 'Idle Brick Breaker: Fusión', en: 'Idle Brick Breaker' },
    short: {
      es: 'El rompeladrillos convertido en idle: las bolas juegan solas y tú fusionas y mejoras.',
      en: 'Brick breaker turned idle: the balls play themselves while you merge and upgrade.',
    },
    shots: [
      { src: '/images/games/idle-brick-breaker/shot-1.webp', width: 406, height: 720 },
      { src: '/images/games/idle-brick-breaker/shot-2.webp', width: 405, height: 720 },
      { src: '/images/games/idle-brick-breaker/shot-3.webp', width: 406, height: 720 },
      { src: '/images/games/idle-brick-breaker/shot-4.webp', width: 409, height: 720 },
    ],
  },
  {
    slug: 'x2-number-merge',
    packageId: 'com.devApplications.xtwonumbermerge',
    category: 'puzzle',
    released: '2026-05-23',
    downloads: '10+',
    title: { es: 'X2 Number Merge', en: 'X2 Number Merge' },
    short: {
      es: 'Junta bloques iguales para multiplicar su valor: un puzle de fusión al estilo 2048.',
      en: 'Bring equal blocks together to multiply their value: a 2048-style merge puzzle.',
    },
    shots: [
      { src: '/images/games/x2-number-merge/shot-1.webp', width: 327, height: 720 },
      { src: '/images/games/x2-number-merge/shot-2.webp', width: 326, height: 720 },
      { src: '/images/games/x2-number-merge/shot-3.webp', width: 327, height: 720 },
      { src: '/images/games/x2-number-merge/shot-4.webp', width: 325, height: 720 },
    ],
  },
  {
    slug: 'geometry-smash',
    iosSoon: true,
    packageId: 'com.DevApplications.GeometrySmash',
    category: 'arcade',
    released: '2026-05-07',
    downloads: '100+',
    title: { es: 'Geometry Smash', en: 'Geometry Smash' },
    short: {
      es: 'Apunta, lanza una ráfaga de bolas y pulveriza un muro de bloques de neón con número.',
      en: 'Aim, fire a burst of balls and smash a wall of numbered neon blocks.',
    },
    shots: [
      { src: '/images/games/geometry-smash/shot-1.webp', width: 405, height: 720 },
      { src: '/images/games/geometry-smash/shot-2.webp', width: 405, height: 720 },
      { src: '/images/games/geometry-smash/shot-3.webp', width: 405, height: 720 },
      { src: '/images/games/geometry-smash/shot-4.webp', width: 405, height: 720 },
    ],
  },
  {
    slug: 'idle-backpack-survivor',
    packageId: 'com.devApplications.IdleBackpackSurvivor',
    appStoreId: '6853224810',
    category: 'idle',
    released: '2026-04-30',
    downloads: '100+',
    title: { es: 'Questpack: Idle Backpack RPG', en: 'Questpack: Idle Backpack RPG' },
    short: {
      es: 'RPG idle de mochila: coloca y funde objetos, y tu héroe lucha solo a través de 5 mundos.',
      en: 'Backpack idle RPG: place and merge items while your hero auto-battles across 5 worlds.',
    },
    shots: [
      { src: '/images/games/idle-backpack-survivor/shot-en-1.webp', width: 1280, height: 720 },
      { src: '/images/games/idle-backpack-survivor/shot-en-2.webp', width: 1280, height: 720 },
      { src: '/images/games/idle-backpack-survivor/shot-en-3.webp', width: 1280, height: 720 },
      { src: '/images/games/idle-backpack-survivor/shot-en-4.webp', width: 1280, height: 720 },
    ],
    shotsEs: [
      { src: '/images/games/idle-backpack-survivor/shot-es-1.webp', width: 1280, height: 720 },
      { src: '/images/games/idle-backpack-survivor/shot-es-2.webp', width: 1280, height: 720 },
      { src: '/images/games/idle-backpack-survivor/shot-es-3.webp', width: 1280, height: 720 },
      { src: '/images/games/idle-backpack-survivor/shot-es-4.webp', width: 1280, height: 720 },
    ],
  },
  {
    slug: 'arkanoid-classic',
    packageId: 'com.devApplications.Arkanoidclasicfree',
    appStoreId: '6838642312',
    category: 'arcade',
    released: '2014-01-27',
    downloads: '500,000+',
    rating: { value: 4.4, count: 2360 },
    title: { es: 'Arkanoid Clásico Gratis', en: 'Arkanoid Classic Brick Breaker' },
    short: {
      es: 'El rompeladrillos de siempre, con 400 niveles y más de medio millón de descargas.',
      en: 'The classic brick breaker, with 400 levels and over half a million downloads.',
    },
    shots: [
      { src: '/images/games/arkanoid-classic/shot-en-1.webp', width: 405, height: 720 },
      { src: '/images/games/arkanoid-classic/shot-en-2.webp', width: 405, height: 720 },
      { src: '/images/games/arkanoid-classic/shot-en-3.webp', width: 405, height: 720 },
      { src: '/images/games/arkanoid-classic/shot-en-4.webp', width: 405, height: 720 },
    ],
    shotsEs: [
      { src: '/images/games/arkanoid-classic/shot-es-1.webp', width: 405, height: 720 },
      { src: '/images/games/arkanoid-classic/shot-es-2.webp', width: 405, height: 720 },
      { src: '/images/games/arkanoid-classic/shot-es-3.webp', width: 405, height: 720 },
      { src: '/images/games/arkanoid-classic/shot-es-4.webp', width: 405, height: 720 },
    ],
  },
  {
    slug: 'infinite-dark',
    packageId: 'com.devapplications.infiniteDark',
    appStoreId: '6853225068',
    category: 'arcade',
    released: '2026-03-02',
    downloads: '50+',
    title: { es: 'Lone Nova: Bullet Heaven', en: 'Lone Nova: Bullet Heaven' },
    short: {
      es: 'Bullet heaven espacial: tus armas disparan solas mientras tú esquivas, combinas y evolucionas.',
      en: 'Space bullet heaven: your weapons fire on their own while you dodge, combine and evolve them.',
    },
    shots: [
      { src: '/images/games/infinite-dark/shot-en-1.webp', width: 405, height: 720 },
      { src: '/images/games/infinite-dark/shot-en-2.webp', width: 405, height: 720 },
      { src: '/images/games/infinite-dark/shot-en-3.webp', width: 405, height: 720 },
      { src: '/images/games/infinite-dark/shot-en-4.webp', width: 405, height: 720 },
    ],
    shotsEs: [
      { src: '/images/games/infinite-dark/shot-es-1.webp', width: 405, height: 720 },
      { src: '/images/games/infinite-dark/shot-es-2.webp', width: 405, height: 720 },
      { src: '/images/games/infinite-dark/shot-es-3.webp', width: 405, height: 720 },
      { src: '/images/games/infinite-dark/shot-es-4.webp', width: 405, height: 720 },
    ],
  },
];

export const playUrl = (g: Game) => `https://play.google.com/store/apps/details?id=${g.packageId}`;
export const appStoreUrl = (g: Game) => (g.appStoreId ? `https://apps.apple.com/app/id${g.appStoreId}` : undefined);
export const hasIos = (g: Game) => Boolean(g.appStoreId);
export const iosSoon = (g: Game) => !g.appStoreId && Boolean(g.iosSoon);
export const hasAndroid = (g: Game) => !g.androidSoon;
export const androidSoon = (g: Game) => Boolean(g.androidSoon);
/** Announced but on neither store yet: the page shows the launch day and no store link. */
export const upcoming = (g: Game) => androidSoon(g) && iosSoon(g);
export const shotsFor = (g: Game, lang: Lang) => (lang === 'es' && g.shotsEs ? g.shotsEs : g.shots);
export const iconUrl = (g: Game) => `/images/games/${g.slug}/icon.webp`;

/** Number of most recent releases flagged as new. */
export const NEW_COUNT = 2;
export const isNew = (g: Game) => games.indexOf(g) < NEW_COUNT;
