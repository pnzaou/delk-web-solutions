/**
 * Illustration 3D du hero : un bureau vu d'en haut, où deux mains tapent du code.
 *
 * Ce module (et three.js avec lui) n'est chargé que sur grand écran, après le
 * premier rendu : voir HeroIllustration.astro. La scène démarre exactement sur
 * l'image fixe `hero-bureau.webp`, qui est un rendu de l'instant POSTER_TIME.
 * Si la scène change, il faut donc régénérer cette image.
 *
 * Tous les matériaux sont en Lambert ou en Basic : aucun reflet, un rendu mat.
 */
import {
  BoxGeometry,
  BufferGeometry,
  CanvasTexture,
  CapsuleGeometry,
  CylinderGeometry,
  DirectionalLight,
  Group,
  HemisphereLight,
  InstancedMesh,
  Material,
  Matrix4,
  Mesh,
  MeshBasicMaterial,
  MeshLambertMaterial,
  Object3D,
  PerspectiveCamera,
  PlaneGeometry,
  Scene,
  ShadowMaterial,
  Shape,
  ShapeGeometry,
  SphereGeometry,
  SRGBColorSpace,
  TorusGeometry,
  Vector3,
  WebGLRenderer,
} from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";

type Vec3 = [number, number, number];

export const POSTER_TIME = 6.6;
const ASPECT = 600 / 520;

const CORAL = 0xeb6847;
const PEACH = 0xf4a083;
const NAVY = 0x1f3d6e;
const NIGHT = 0x101c33;
const DARK = 0x182a4a;
const CREAM = 0xfbf9f5;
const WHITE = 0xffffff;
const STEEL = 0xd5dae4;
const SKIN = 0x9a6242;
const EARTH = 0x5b3a2a;
const LEAVES = [0x2f6a4c, 0x3f7d5c];

const css = (color: number) => `#${color.toString(16).padStart(6, "0")}`;
const clamp = (v: number) => Math.min(1, Math.max(0, v));
const mix = (a: number, b: number, u: number) => a + (b - a) * u;
const smooth = (a: number, b: number, v: number) => {
  const u = clamp((v - a) / (b - a));
  return u * u * (3 - 2 * u);
};

/* ── Outils de construction ─────────────────────────────────────────── */

const palette = new Map<number, MeshLambertMaterial>();
function matte(color: number): MeshLambertMaterial {
  let material = palette.get(color);
  if (!material) palette.set(color, (material = new MeshLambertMaterial({ color })));
  return material;
}

function add(
  parent: Object3D,
  geometry: BufferGeometry,
  material: Material,
  [x, y, z]: Vec3 = [0, 0, 0],
  shadow = true,
): Mesh {
  const mesh = new Mesh(geometry, material);
  mesh.position.set(x, y, z);
  mesh.castShadow = shadow;
  mesh.receiveShadow = shadow;
  parent.add(mesh);
  return mesh;
}

function group(parent: Object3D, [x, y, z]: Vec3 = [0, 0, 0]): Group {
  const g = new Group();
  g.position.set(x, y, z);
  parent.add(g);
  return g;
}

const box = (w: number, h: number, d: number, radius: number, segments = 4): BoxGeometry =>
  new RoundedBoxGeometry(w, h, d, segments, radius);

/** Capsule tendue entre deux points : doigts, bras, crayon. */
function limb(parent: Object3D, from: Vec3, to: Vec3, radius: number, material: Material): Mesh {
  const a = new Vector3(...from);
  const b = new Vector3(...to);
  const direction = b.clone().sub(a);
  const middle = a.clone().add(b).multiplyScalar(0.5);
  const geometry = new CapsuleGeometry(radius, direction.length(), 6, 16);
  const mesh = add(parent, geometry, material, [middle.x, middle.y, middle.z]);
  mesh.quaternion.setFromUnitVectors(new Vector3(0, 1, 0), direction.normalize());
  return mesh;
}

/** Plan à coins arrondis dont les UV couvrent toute la texture. */
function screen(w: number, h: number, r: number): ShapeGeometry {
  const x = -w / 2;
  const y = -h / 2;
  const shape = new Shape();
  shape.moveTo(x + r, y);
  shape.lineTo(x + w - r, y);
  shape.absarc(x + w - r, y + r, r, -Math.PI / 2, 0);
  shape.lineTo(x + w, y + h - r);
  shape.absarc(x + w - r, y + h - r, r, 0, Math.PI / 2);
  shape.lineTo(x + r, y + h);
  shape.absarc(x + r, y + h - r, r, Math.PI / 2, Math.PI);
  shape.lineTo(x, y + r);
  shape.absarc(x + r, y + r, r, Math.PI, 1.5 * Math.PI);
  const geometry = new ShapeGeometry(shape, 8);
  const position = geometry.attributes.position;
  const uv = geometry.attributes.uv;
  for (let i = 0; i < position.count; i++) {
    uv.setXY(i, (position.getX(i) - x) / w, (position.getY(i) - y) / h);
  }
  return geometry;
}

function painted(w: number, h: number, draw: (c: CanvasRenderingContext2D) => void) {
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const context = canvas.getContext("2d")!;
  draw(context);
  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  texture.anisotropy = 8;
  return { context, texture, material: new MeshBasicMaterial({ map: texture }) };
}

function pill(c: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number, fill: string) {
  c.beginPath();
  c.roundRect(x, y, w, h, r);
  c.fillStyle = fill;
  c.fill();
}

/* ── Éditeur de code qui s'écrit tout seul ──────────────────────────── */

/** Lignes de code : [colonne, longueur, couleur]. */
const CODE: [number, number, string][][] = [
  [[0, 5, "#c792ea"], [6, 8, "#ffcb6b"], [15, 6, "#8fd694"]],
  [[0, 4, "#7cc7ff"], [5, 9, "#ffcb6b"], [15, 12, "#8fd694"]],
  [],
  [[0, 6, "#c792ea"], [7, 11, "#ffcb6b"]],
  [[2, 6, "#c792ea"]],
  [[4, 9, "#eb6847"], [14, 13, "#8fd694"]],
  [[6, 5, "#eb6847"], [12, 16, "#e8e6e1"]],
  [[6, 8, "#7cc7ff"], [15, 7, "#e8e6e1"]],
  [[6, 11, "#eb6847"], [18, 8, "#8fd694"]],
  [[4, 6, "#eb6847"]],
  [[2, 1, "#ffcb6b"]],
  [[0, 1, "#ffcb6b"]],
];
const CODE_LENGTH = CODE.flat().reduce((total, [, length]) => total + length, 0);
const CODE_W = 1024;
const CODE_H = 620;

function drawCode(c: CanvasRenderingContext2D, characters: number) {
  const w = CODE_W;
  const h = CODE_H;
  const column = w * 0.0285;
  const line = h * 0.073;
  const top = h * 0.13;
  c.fillStyle = css(NIGHT);
  c.fillRect(0, 0, w, h);
  c.fillStyle = "#1c2c4b";
  c.fillRect(0, 0, w, h * 0.09);
  [css(CORAL), "#e8bd54", "#8fd694"].forEach((color, i) => {
    c.beginPath();
    c.arc(w * (0.03 + i * 0.03), h * 0.045, h * 0.016, 0, Math.PI * 2);
    c.fillStyle = color;
    c.fill();
  });

  let left = characters;
  let cursorX = 0;
  let cursorY = 0;
  CODE.forEach((tokens, i) => {
    pill(c, w * 0.03, top + i * line + line * 0.22, w * 0.02, line * 0.36, 3, "#33466b");
    for (const [x, length, color] of tokens) {
      const shown = Math.min(length, left);
      left -= shown;
      if (shown === 0) continue;
      pill(c, w * 0.09 + x * column, top + i * line, shown * column - 5, line * 0.62, 5, color);
      cursorX = x + shown;
      cursorY = i;
    }
  });
  c.fillStyle = "#fff";
  c.fillRect(w * 0.09 + cursorX * column + 3, top + cursorY * line - 2, 4, line * 0.72);
}

/* ── Éléments du bureau : chacun renvoie sa fonction d'animation ────── */

type Animate = (time: number, typing: number) => void;

function createLaptop(root: Object3D): Animate {
  const laptop = group(root, [0, 0.05, 0.45]);
  add(laptop, box(3.1, 0.12, 2.05, 0.05), matte(STEEL), [0, 0.06, 0]);
  add(laptop, box(0.95, 0.02, 0.5, 0.008), matte(0xbcc3d0), [0, 0.125, 0.68], false);

  const keyboard = group(laptop, [0, 0.09, -0.3]);
  keyboard.scale.set(1.55, 1.55, 1.35);
  add(keyboard, box(1.7, 0.07, 0.52, 0.03), matte(0xaeb6c5), [0, 0.035, 0]);
  const count = 48;
  const keys = new InstancedMesh(box(0.105, 0.05, 0.09, 0.02, 1), matte(NIGHT), count);
  keys.position.y = 0.08;
  keys.receiveShadow = true;
  keys.frustumCulled = false;
  keyboard.add(keys);
  const matrix = new Matrix4();

  const lid = group(laptop, [0, 0.1, -1]);
  lid.rotation.x = -0.72;
  add(lid, box(3.1, 2, 0.09, 0.04), matte(STEEL), [0, 1, 0]);
  const code = painted(CODE_W, CODE_H, (c) => drawCode(c, CODE_LENGTH));
  add(lid, screen(2.94, 1.82, 0.05), code.material, [0, 1, 0.05], false);

  let written = -1;
  return (time, typing) => {
    const pressed = (Math.floor(time * 9) * 7) % count;
    for (let i = 0; i < count; i++) {
      const y = typing && pressed === i ? -0.025 : 0;
      keys.setMatrixAt(i, matrix.makeTranslation(((i % 12) - 5.5) * 0.132, y, (Math.floor(i / 12) - 1.5) * 0.115));
    }
    keys.instanceMatrix.needsUpdate = true;

    // La texture n'est renvoyée au GPU que lorsqu'un caractère s'ajoute.
    const characters = Math.floor(codeProgress(time) * CODE_LENGTH);
    if (characters !== written) {
      written = characters;
      drawCode(code.context, characters);
      code.texture.needsUpdate = true;
    }
  };
}

/** 6 s d'écriture, puis 3 s de pause sur le code terminé. */
const codeProgress = (time: number) => clamp((((time - 1) % 9) + 9) % 9 / 6);

function createHand(root: Object3D, side: -1 | 1): Animate {
  const skin = matte(SKIN);
  const hand = group(root);
  add(hand, new SphereGeometry(0.3, 24, 18).scale(0.95, 0.5, 1.1), skin, [0, 0, 0.28]);
  const fingers = [-0.2, -0.07, 0.07, 0.2].map((x, i) => {
    const finger = group(hand, [x, 0.02, 0.1]);
    limb(finger, [0, 0, 0], [x * 0.25, -0.07, -0.36 + Math.abs(i - 1.5) * 0.05], 0.066, skin);
    return finger;
  });
  limb(hand, [-side * 0.22, -0.03, 0.32], [-side * 0.42, -0.08, 0.02], 0.068, skin);
  limb(hand, [0, 0, 0.42], [side * 0.5, 0.05, 1.45], 0.17, skin);
  limb(hand, [side * 0.42, 0.05, 1.3], [side * 1.05, 0.12, 2.6], 0.3, matte(CORAL));

  const k = side === 1 ? 1 : 0;
  return (time, typing) => {
    hand.position.set(
      side * 0.72 + typing * Math.sin(time * 2.3 + k) * 0.08,
      0.33,
      0.72 + typing * Math.sin(time * 1.7 + k * 2) * 0.04,
    );
    fingers.forEach((finger, i) => {
      finger.rotation.x = typing * 0.24 * Math.max(0, Math.sin(time * 13 + i * 1.9 + k * 2.6));
    });
  };
}

function createPhone(root: Object3D): Animate {
  const phone = group(root, [2.75, 0.02, 0.85]);
  phone.rotation.y = -0.16;
  add(phone, box(0.95, 0.1, 1.85, 0.045), matte(NIGHT), [0, 0.05, 0]);
  const app = painted(252, 516, (c) => {
    c.fillStyle = "#fff";
    c.fillRect(0, 0, 252, 516);
    c.fillStyle = css(CORAL);
    c.fillRect(0, 0, 252, 150);
    // Le « T. » du logo, dans le repère 96×96 de technowle-icone.svg
    const k = 1.7;
    const at = (x: number, y: number): [number, number] => [126 + (x - 48) * k, 80 + (y - 49) * k];
    c.fillStyle = "#fff";
    c.beginPath();
    [[22, 25], [74, 25], [74, 39], [55, 39], [55, 73], [41, 73], [41, 39], [22, 39]].forEach(([x, y]) => c.lineTo(...at(x, y)));
    c.fill();
    c.beginPath();
    c.arc(...at(67, 66), 7 * k, 0, Math.PI * 2);
    c.fill();
    pill(c, 24, 178, 204, 110, 18, css(PEACH));
    pill(c, 24, 306, 95, 84, 14, "#dfe5ef");
    pill(c, 133, 306, 95, 84, 14, "#dfe5ef");
    pill(c, 24, 414, 204, 54, 27, css(NAVY));
  });
  add(phone, screen(0.84, 1.72, 0.08), app.material, [0, 0.104, 0], false).rotation.x = -Math.PI / 2;
  const notification = add(phone, box(0.8, 0.07, 0.34, 0.033), matte(WHITE), [0, 0.16, -0.6]);

  return (time) => {
    const t = time % 7;
    const arrive = smooth(2.5, 3, t);
    notification.position.x = mix(1.1, 0, arrive);
    notification.scale.setScalar(Math.max(0.001, arrive * (1 - smooth(6, 6.4, t))));
    const buzzing = t > 2.5 && t < 3.1;
    phone.position.y = 0.02 + (buzzing ? Math.abs(Math.sin(t * 40)) * 0.025 : 0);
  };
}

function createNotebook(root: Object3D) {
  const book = group(root, [-2.75, 0, 0.75]);
  book.rotation.y = 0.14;
  add(book, box(1.35, 0.12, 1.85, 0.04), matte(CREAM), [0, 0.06, 0]);
  const sketch = painted(360, 510, (c) => {
    c.fillStyle = "#fdfbf7";
    c.fillRect(0, 0, 360, 510);
    c.lineWidth = 6;
    c.lineCap = "round";
    c.strokeStyle = css(NAVY);
    c.strokeRect(35, 40, 290, 180);
    c.strokeRect(35, 250, 135, 105);
    c.strokeRect(190, 250, 135, 105);
    c.beginPath();
    c.moveTo(35, 40);
    c.lineTo(325, 220);
    c.moveTo(325, 40);
    c.lineTo(35, 220);
    c.stroke();
    c.strokeStyle = css(CORAL);
    c.beginPath();
    c.moveTo(40, 400);
    c.lineTo(300, 400);
    c.moveTo(40, 440);
    c.lineTo(230, 440);
    c.stroke();
  });
  add(book, new PlaneGeometry(1.2, 1.7), sketch.material, [0, 0.124, 0], false).rotation.x = -Math.PI / 2;
  const ring = new TorusGeometry(0.05, 0.014, 8, 16);
  for (let i = 0; i < 9; i++) add(book, ring, matte(DARK), [-0.68, 0.1, -0.76 + i * 0.19], false);
  limb(root, [-2, 0.1, 0.1], [-1.75, 0.1, 1.15], 0.05, matte(CORAL));
}

function createCoffee(root: Object3D): Animate {
  const saucer = group(root, [2.75, 0, -1.45]);
  add(saucer, new CylinderGeometry(0.6, 0.55, 0.07, 40), matte(CORAL), [0, 0.035, 0]);
  const cup = group(saucer);
  cup.scale.setScalar(1.9);
  add(cup, new CylinderGeometry(0.19, 0.16, 0.42, 32), matte(CREAM), [0, 0.21, 0]);
  add(cup, new TorusGeometry(0.11, 0.035, 12, 24), matte(CREAM), [-0.2, 0.22, 0]);
  add(cup, new CylinderGeometry(0.16, 0.16, 0.01, 32), matte(EARTH), [0, 0.418, 0], false);
  const puffs = [0, 1, 2].map(() => {
    const material = new MeshBasicMaterial({ color: WHITE, transparent: true, depthWrite: false });
    return { material, mesh: add(cup, new SphereGeometry(0.09, 16, 12), material, [0, 0.5, 0], false) };
  });
  return (time) =>
    puffs.forEach(({ mesh, material }, i) => {
      const u = (time * 0.4 + i / 3) % 1;
      mesh.position.set(Math.sin(u * 6 + i) * 0.06, 0.5 + u * 0.7, 0);
      mesh.scale.setScalar(0.35 + u * 0.55);
      material.opacity = 0.5 * Math.sin(u * Math.PI);
    });
}

function createPlant(root: Object3D): Animate {
  const plant = group(root, [-2.75, 0, -1.6]);
  add(plant, new CylinderGeometry(0.42, 0.32, 0.66, 32), matte(CORAL), [0, 0.33, 0]);
  add(plant, new CylinderGeometry(0.38, 0.38, 0.02, 32), matte(EARTH), [0, 0.655, 0], false);
  const blade = new SphereGeometry(0.5, 20, 14).scale(0.24, 1.15, 0.07);
  const leaves = Array.from({ length: 12 }, (_, i) => {
    const leaf = group(plant, [0, 0.6, 0]);
    leaf.rotation.y = i * 2.4;
    leaf.rotation.z = 0.18 + (i % 4) * 0.2;
    add(leaf, blade, matte(LEAVES[i % 2]), [0, 0.52, 0]);
    return leaf;
  });
  return (time) => leaves.forEach((leaf, i) => (leaf.rotation.x = Math.sin(time * 0.9 + i) * 0.04));
}

function createDesk() {
  const scene = new Scene();
  const camera = new PerspectiveCamera(28, ASPECT, 0.5, 60);
  camera.position.set(0, 13.6, 8.2);
  camera.lookAt(0, 0, 0.12);

  scene.add(new HemisphereLight(0xffffff, 0xf6e3d9, 1.95));
  const sun = new DirectionalLight(0xfff3ea, 1.1);
  sun.position.set(-4.5, 11, -2.5);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.radius = 6;
  sun.shadow.normalBias = 0.03;
  Object.assign(sun.shadow.camera, { left: -7, right: 7, top: 8, bottom: -7, near: 1, far: 30 });
  scene.add(sun);
  const fill = new DirectionalLight(0xffffff, 0.95);
  fill.position.copy(camera.position);
  scene.add(fill);

  // Sol invisible qui ne reçoit que l'ombre du plateau.
  const floor = add(scene, new PlaneGeometry(40, 40), new ShadowMaterial({ color: NAVY, opacity: 0.1 }), [0, -0.9, 0]);
  floor.rotation.x = -Math.PI / 2;
  floor.castShadow = false;

  const root = group(scene);
  add(root, box(7.3, 0.3, 5.4, 0.14), matte(PEACH), [0, -0.15, 0]);
  add(root, box(4.3, 0.05, 2.9, 0.02), matte(NAVY), [0, 0.03, 0.75]);
  createNotebook(root);
  const animations = [
    createLaptop(root),
    createHand(root, -1),
    createHand(root, 1),
    createPhone(root),
    createCoffee(root),
    createPlant(root),
  ];

  return {
    scene,
    camera,
    /** `pointer` : position lissée de la souris, de -1 à 1 sur chaque axe. */
    update(time: number, pointer: { x: number; y: number }) {
      const typing = codeProgress(time) < 1 ? 1 : 0;
      for (const animate of animations) animate(time, typing);
      root.rotation.set(pointer.y * 0.05, pointer.x * 0.1, pointer.x * -0.04);
    },
  };
}

/* ── Montage dans la page ───────────────────────────────────────────── */

/**
 * Dessine la scène dans `canvas` et l'anime tant qu'elle est visible.
 * `onReady` est appelé après la première image, pour effacer l'image fixe.
 */
export async function mountHeroScene(canvas: HTMLCanvasElement, onReady: () => void) {
  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.shadowMap.enabled = true;
  const { scene, camera, update } = createDesk();

  const target = { x: 0, y: 0 };
  const pointer = { x: 0, y: 0 };
  let time = POSTER_TIME;
  let last = 0;
  let visible = true;

  const draw = () => {
    update(time, pointer);
    renderer.render(scene, camera);
  };
  const resize = () => {
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(canvas.clientWidth, canvas.clientHeight, false);
  };
  const frame = (now: number) => {
    // Pas de saut dans l'animation au retour sur la page.
    time += last ? Math.min((now - last) / 1000, 0.1) : 0;
    last = now;
    pointer.x += (target.x - pointer.x) * 0.06;
    pointer.y += (target.y - pointer.y) * 0.06;
    draw();
  };
  const toggle = () => {
    last = 0;
    renderer.setAnimationLoop(visible && !document.hidden ? frame : null);
  };

  resize();
  await renderer.compileAsync(scene, camera);
  draw();
  onReady();

  new ResizeObserver(() => {
    // Largeur nulle : l'illustration est masquée (fenêtre réduite sous 1024 px).
    if (canvas.clientWidth === 0) return;
    resize();
    draw();
  }).observe(canvas);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    toggle();
  }).observe(canvas);
  document.addEventListener("visibilitychange", toggle);
  window.addEventListener(
    "pointermove",
    (event) => {
      target.x = (event.clientX / window.innerWidth) * 2 - 1;
      target.y = (event.clientY / window.innerHeight) * 2 - 1;
    },
    { passive: true },
  );
}
