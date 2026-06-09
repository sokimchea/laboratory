// Persistent Mineral Terrain Engine
// High-frequency pixel simulation - runs outside React render cycle

interface Palette {
  name: string;
  colors: [string, string, string, string, string]; // C_void, C_sparse, C_growth, C_accent, C_dense
}

const palettes: Record<string, Palette> = {
  blue: {
    name: 'blue',
    colors: ['#0f1923', '#152238', '#1e4d8c', '#3b7dd8', '#8ab4e8']
  },
  gold: {
    name: 'gold',
    colors: ['#151210', '#1a1a1a', '#c46a30', '#e8a317', '#f5d78e']
  },
  green: {
    name: 'green',
    colors: ['#0f1f15', '#152b1e', '#2d8a4e', '#4db86e', '#8ed4a3']
  },
  biotite: {
    name: 'biotite',
    colors: ['#151210', '#1a1a1a', '#5c544a', '#8a7e72', '#b5ada3']
  }
};

// Mutable state (module-level, outside React)
let DENSITY = 75;
let VEIN_SCALE = 150;
let GROWTH_SPEED = 20;
let activePalette: Palette = palettes.blue;

let ca: HTMLCanvasElement | null = null;
let cb: HTMLCanvasElement | null = null;
let animationId: number | null = null;
let isRunning = false;

function hash(x: number, y: number): number {
  return Math.sin(x * 12.9898 + y * 78.233) * 43758.5453 % 1;
}

function getNoise(x: number, y: number, seed = 0): number {
  const i = Math.floor(x);
  const j = Math.floor(y);
  const a = hash(i + seed, j);
  const b = hash(i + 1 + seed, j);
  const c = hash(i + seed, j + 1);
  const d = hash(i + 1 + seed, j + 1);
  let f = x - i;
  let g = y - j;
  f = f * f * (3 - 2 * f);
  g = g * g * (3 - 2 * g);
  return (a + (b - a) * f) + ((c - a) + (d - c - b + a) * f) * g;
}

function getTerrainValue(x: number, y: number, time: number): number {
  let val = 0;
  val += 0.5 * getNoise(x * 0.01, y * 0.01, 1);
  val += 0.25 * getNoise(x * 0.02, y * 0.02, 2);
  val += 0.125 * getNoise(x * 0.04, y * 0.04, 3);
  val += 0.06 * getNoise(x * 0.08, y * 0.08, 4);
  val += 0.03 * getNoise(x * 0.15, y * 0.15, 5);

  const growthNoise = getNoise(x * 0.003 + time * 0.00005, y * 0.003, 10);
  const growthMask = Math.pow(Math.max(0, growthNoise), 3);
  val *= (1 - growthMask * 1.5);

  const veins = Math.abs(getNoise(x * 0.015, y * 0.015, 20) + getNoise(x * 0.007, y * 0.007, 21) * 0.5);
  const veinMask = Math.pow(Math.max(0, 1 - veins * 3), 2);
  val *= (1 - veinMask * 0.4);

  const disturbance = getNoise(x * 0.02 + time * 0.0001, y * 0.02 + time * 0.00007, 30);
  val -= disturbance * disturbance * 0.4;

  return val;
}

function seedBrush(cx: number, cy: number, r: number) {
  if (!ca) return;
  const ctxA = ca.getContext('2d')!;
  const w = ca.width;
  const h = ca.height;
  const imgData = ctxA.getImageData(0, 0, w, h);
  const data = imgData.data;
  const rSq = r * r;
  const startX = Math.max(0, Math.floor(cx - r));
  const endX = Math.min(w, Math.ceil(cx + r));
  const startY = Math.max(0, Math.floor(cy - r));
  const endY = Math.min(h, Math.ceil(cy + r));

  for (let y = startY; y < endY; y++) {
    for (let x = startX; x < endX; x++) {
      const dx = x - cx;
      const dy = y - cy;
      if (dx * dx + dy * dy <= rSq) {
        const idx = (y * w + x) * 4;
        data[idx + 3] = Math.random() * 180 + 40;
      }
    }
  }
  ctxA.putImageData(imgData, 0, 0);
}

function render(time: number) {
  if (!ca || !cb) return;
  const ctxA = ca.getContext('2d')!;
  const ctxB = cb.getContext('2d')!;
  const w = ca.width;
  const h = ca.height;

  // Growth simulation step on ca
  const imgData = ctxA.getImageData(0, 0, w, h);
  const data = imgData.data;
  const steps = GROWTH_SPEED;
  const scale = 300 / VEIN_SCALE;
  const dW = w * 4;

  for (let s = 0; s < steps; s++) {
    const cx = (Math.random() * w) | 0;
    const cy = (Math.random() * h) | 0;
    const idx = cy * dW + cx * 4;
    const t = getTerrainValue(cx * scale * 0.1, cy * scale * 0.1, time);
    const densityGate = t * (DENSITY / 50);
    const r2 = Math.random();
    const r3 = Math.random();
    const a = data[idx + 3];

    if (r2 < densityGate && a < 200 && r3 > 0.4) {
      data[idx + 3] = Math.min(255, a + 10 + (r2 * 40));
    }
  }

  // Render from ca to cb
  ctxA.putImageData(imgData, 0, 0);
  const outImg = ctxA.getImageData(0, 0, w, h);
  const outD = outImg.data;

  const C_VOID_R = parseInt(activePalette.colors[0].slice(1, 3), 16);
  const C_VOID_G = parseInt(activePalette.colors[0].slice(3, 5), 16);
  const C_VOID_B = parseInt(activePalette.colors[0].slice(5, 7), 16);
  const C_GROWTH = activePalette.colors[2];
  const C_GROWTH_R = parseInt(C_GROWTH.slice(1, 3), 16);
  const C_GROWTH_G = parseInt(C_GROWTH.slice(3, 5), 16);
  const C_GROWTH_B = parseInt(C_GROWTH.slice(5, 7), 16);
  const C_DENSE = activePalette.colors[4];
  const C_DENSE_R = parseInt(C_DENSE.slice(1, 3), 16);
  const C_DENSE_G = parseInt(C_DENSE.slice(3, 5), 16);
  const C_DENSE_B = parseInt(C_DENSE.slice(5, 7), 16);

  for (let i = 0; i < outD.length; i += 4) {
    const a = outD[i + 3];
    if (a === 0) {
      outD[i] = C_VOID_R;
      outD[i + 1] = C_VOID_G;
      outD[i + 2] = C_VOID_B;
    } else if (a < 100) {
      outD[i] = C_VOID_R;
      outD[i + 1] = C_VOID_G;
      outD[i + 2] = C_VOID_B;
    } else if (a > 230) {
      outD[i] = C_DENSE_R;
      outD[i + 1] = C_DENSE_G;
      outD[i + 2] = C_DENSE_B;
    } else {
      outD[i] = C_GROWTH_R;
      outD[i + 1] = C_GROWTH_G;
      outD[i + 2] = C_GROWTH_B;
    }
  }

  ctxB.putImageData(outImg, 0, 0);

  if (isRunning) {
    animationId = requestAnimationFrame(render);
  }
}

export function initTerrain(canvasA: HTMLCanvasElement, canvasB: HTMLCanvasElement) {
  ca = canvasA;
  cb = canvasB;
  resize();

  // Initial seed
  const w = ca.width;
  const h = ca.height;
  seedBrush(w / 2, h - h * 0.25, 250);

  isRunning = true;
  animationId = requestAnimationFrame(render);
}

export function resize() {
  if (!ca || !cb) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = window.innerWidth * dpr;
  const h = window.innerHeight * dpr;
  ca.width = w;
  ca.height = h;
  cb.width = w;
  cb.height = h;

  // Reset ca to fully transparent
  const ctxA = ca.getContext('2d')!;
  ctxA.clearRect(0, 0, w, h);
}

export function destroyTerrain() {
  isRunning = false;
  if (animationId !== null) {
    cancelAnimationFrame(animationId);
    animationId = null;
  }
  ca = null;
  cb = null;
}

export function handleCanvasClick(clientX: number, clientY: number) {
  if (!ca) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const cx = clientX * dpr;
  const cy = clientY * dpr;
  seedBrush(cx, cy, 80 + (VEIN_SCALE * 0.3));
}

export function setDensity(value: number) { DENSITY = value; }
export function getDensity() { return DENSITY; }

export function setVeinScale(value: number) { VEIN_SCALE = value; }
export function getVeinScale() { return VEIN_SCALE; }

export function setGrowthSpeed(value: number) { GROWTH_SPEED = value; }
export function getGrowthSpeed() { return GROWTH_SPEED; }

export function setPaletteByIndex(index: number) {
  const keys = ['blue', 'gold', 'green', 'biotite'];
  const key = keys[index];
  if (key && palettes[key]) {
    activePalette = palettes[key];
  }
}

export function getPaletteNames() {
  return Object.values(palettes).map(p => p.name);
}
