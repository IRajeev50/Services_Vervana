/**
 * Home scroll story: a ring of six procedural fruits, one per category
 * (apple, guava, orange, dragon fruit, bell pepper, pomegranate).
 * Scroll progress (0..1) turns the ring so each fruit comes to the front in turn.
 * No model files: every shape and skin is generated here.
 * Loaded only after first paint, ≥768px, with WebGL, without reduced motion.
 */
import {
  ACESFilmicToneMapping,
  CanvasTexture,
  CatmullRomCurve3,
  Color,
  ConeGeometry,
  DirectionalLight,
  DoubleSide,
  Group,
  HemisphereLight,
  LatheGeometry,
  Mesh,
  MeshBasicMaterial,
  MeshPhysicalMaterial,
  MeshStandardMaterial,
  PerspectiveCamera,
  PlaneGeometry,
  PMREMGenerator,
  Scene,
  Shape,
  ShapeGeometry,
  SphereGeometry,
  SRGBColorSpace,
  TubeGeometry,
  Vector2,
  Vector3,
  WebGLRenderer,
  type Texture,
} from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { appleGeometry, rand, shadowTexture, skinTexture } from "./hero-3d";

export type RingScene = { setProgress: (p: number) => void; dispose: () => void };

export const RING_COUNT = 6;

/* ---------- skins ---------- */

function canvasTex(w: number, h: number, paint: (g: CanvasRenderingContext2D, r: () => number) => void, seed = 3): Texture {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const g = c.getContext("2d")!;
  paint(g, rand(seed));
  const t = new CanvasTexture(c);
  t.colorSpace = SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

function dots(g: CanvasRenderingContext2D, r: () => number, w: number, h: number, n: number, color: (r: () => number) => string, size: [number, number]) {
  for (let i = 0; i < n; i++) {
    g.fillStyle = color(r);
    g.beginPath();
    g.arc(r() * w, r() * h, size[0] + r() * size[1], 0, Math.PI * 2);
    g.fill();
  }
}

const orangeSkin = () =>
  canvasTex(1024, 512, (g, r) => {
    const grd = g.createLinearGradient(0, 0, 0, 512);
    grd.addColorStop(0, "#d9701a");
    grd.addColorStop(0.5, "#e8861f");
    grd.addColorStop(1, "#cf6514");
    g.fillStyle = grd;
    g.fillRect(0, 0, 1024, 512);
    dots(g, r, 1024, 512, 9000, (r) => `rgba(150,60,10,${0.1 + r() * 0.15})`, [0.6, 1.2]);
    dots(g, r, 1024, 512, 3000, (r) => `rgba(255,200,120,${0.08 + r() * 0.1})`, [0.5, 1]);
  }, 11);

const guavaSkin = () =>
  canvasTex(1024, 512, (g, r) => {
    const grd = g.createLinearGradient(0, 0, 0, 512);
    grd.addColorStop(0, "#8fa63a");
    grd.addColorStop(0.55, "#a8b948");
    grd.addColorStop(1, "#c3c45c");
    g.fillStyle = grd;
    g.fillRect(0, 0, 1024, 512);
    dots(g, r, 1024, 512, 2600, (r) => `rgba(70,90,30,${0.15 + r() * 0.2})`, [0.6, 1.4]);
    dots(g, r, 1024, 512, 160, (r) => `rgba(120,110,40,${0.1 + r() * 0.15})`, [3, 8]);
  }, 5);

const pomegranateSkin = () =>
  canvasTex(1024, 512, (g, r) => {
    const grd = g.createLinearGradient(0, 0, 0, 512);
    grd.addColorStop(0, "#7c1a1c");
    grd.addColorStop(0.5, "#a3262a");
    grd.addColorStop(1, "#8a3a22");
    g.fillStyle = grd;
    g.fillRect(0, 0, 1024, 512);
    for (let i = 0; i < 260; i++) {
      g.fillStyle = `rgba(${r() < 0.5 ? "190,110,60" : "70,10,14"},${0.05 + r() * 0.1})`;
      g.beginPath();
      g.ellipse(r() * 1024, r() * 512, 10 + r() * 40, 6 + r() * 20, r() * 3, 0, Math.PI * 2);
      g.fill();
    }
  }, 9);

const dragonSkin = () =>
  canvasTex(1024, 512, (g, r) => {
    const grd = g.createLinearGradient(0, 0, 0, 512);
    grd.addColorStop(0, "#c2246b");
    grd.addColorStop(0.5, "#d9367c");
    grd.addColorStop(1, "#b81f61");
    g.fillStyle = grd;
    g.fillRect(0, 0, 1024, 512);
    dots(g, r, 1024, 512, 800, (r) => `rgba(255,170,200,${0.05 + r() * 0.08})`, [2, 6]);
  }, 13);

/* ---------- shapes ---------- */

function lathe(profile: (t: number) => [number, number], segs = 96, n = 64) {
  const pts: Vector2[] = [];
  for (let i = 0; i <= n; i++) {
    const [rad, y] = profile(i / n);
    pts.push(new Vector2(Math.max(rad, 0.0001), y));
  }
  return new LatheGeometry(pts, segs);
}

function bumpLobes(geo: LatheGeometry, lobes: number, amount: number) {
  const pos = geo.attributes.position;
  const v = new Vector3();
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);
    const a = Math.atan2(v.z, v.x);
    const k = 1 + amount * Math.cos(a * lobes);
    pos.setXYZ(i, v.x * k, v.y, v.z * k);
  }
  geo.computeVertexNormals();
  return geo;
}

function stem(color: string, pts: [number, number, number][], radius = 0.035) {
  return new Mesh(
    new TubeGeometry(new CatmullRomCurve3(pts.map((p) => new Vector3(...p))), 16, radius, 8, false),
    new MeshStandardMaterial({ color: new Color(color), roughness: 0.8 }),
  );
}

function leaf(color = "#4f6a2a", scale = 0.85) {
  const s = new Shape();
  s.moveTo(0, 0);
  s.bezierCurveTo(0.18, 0.12, 0.5, 0.14, 0.72, 0);
  s.bezierCurveTo(0.5, -0.14, 0.18, -0.12, 0, 0);
  const m = new Mesh(new ShapeGeometry(s, 20), new MeshStandardMaterial({ color: new Color(color), roughness: 0.55, side: DoubleSide }));
  m.scale.setScalar(scale);
  return m;
}

function makeApple() {
  const g = new Group();
  g.add(new Mesh(appleGeometry(), new MeshPhysicalMaterial({ map: skinTexture(), roughness: 0.5, clearcoat: 0.4, clearcoatRoughness: 0.4 })));
  g.add(stem("#5a3d22", [[0, 0.6, 0], [0.02, 0.82, 0], [0.07, 1.0, 0.02], [0.13, 1.1, 0.04]]));
  const l = leaf();
  l.position.set(0.06, 0.93, 0.08);
  l.rotation.set(-0.35, 0.2, 0.42);
  g.add(l);
  return g;
}

function makeGuava() {
  const g = new Group();
  const geo = lathe((t) => {
    const phi = t * Math.PI;
    const rad = 0.86 * Math.sin(phi) * (1 - 0.22 * Math.max(0, t - 0.55));
    return [rad, -Math.cos(phi) * 1.05 + 0.08 * Math.exp(-(t * t) / 0.01)];
  });
  g.add(new Mesh(geo, new MeshStandardMaterial({ map: guavaSkin(), roughness: 0.75 })));
  const l = leaf("#5d7a2c", 1);
  l.position.set(0.02, 1.0, 0.02);
  l.rotation.set(-0.6, 0.4, 0.6);
  g.add(l);
  g.add(stem("#5f5a2a", [[0, 0.95, 0], [0.02, 1.08, 0]], 0.03));
  return g;
}

function makeOrange() {
  const g = new Group();
  const geo = new SphereGeometry(0.92, 96, 64);
  geo.scale(1, 0.94, 1);
  g.add(new Mesh(geo, new MeshPhysicalMaterial({ map: orangeSkin(), roughness: 0.62, clearcoat: 0.25, clearcoatRoughness: 0.6 })));
  const cap = new Mesh(new SphereGeometry(0.09, 16, 8), new MeshStandardMaterial({ color: new Color("#5d6a2a"), roughness: 0.7 }));
  cap.position.y = 0.85;
  cap.scale.y = 0.4;
  g.add(cap);
  const l = leaf("#3f5a22", 0.9);
  l.position.set(0.02, 0.88, 0.02);
  l.rotation.set(-0.3, -0.5, 0.25);
  g.add(l);
  return g;
}

function makeDragon() {
  const g = new Group();
  const geo = lathe((t) => {
    const phi = t * Math.PI;
    return [0.8 * Math.sin(phi), -Math.cos(phi) * 1.12];
  });
  g.add(new Mesh(geo, new MeshPhysicalMaterial({ map: dragonSkin(), roughness: 0.45, clearcoat: 0.3 })));
  // scales: curled bracts, pink with green tips
  const r = rand(21);
  const bractMat = new MeshStandardMaterial({ color: new Color("#d23a7c"), roughness: 0.5, side: DoubleSide });
  const tipMat = new MeshStandardMaterial({ color: new Color("#8fae3e"), roughness: 0.5 });
  for (let i = 0; i < 16; i++) {
    const t = 0.18 + (i / 16) * 0.75;
    const phi = t * Math.PI;
    const a = i * 2.4 + r() * 0.3;
    const y = -Math.cos(phi) * 1.12;
    const rad = 0.8 * Math.sin(phi);
    const b = new Mesh(new ConeGeometry(0.11, 0.42, 6, 1, true), bractMat);
    b.position.set(Math.cos(a) * rad, y, Math.sin(a) * rad);
    b.lookAt(new Vector3(Math.cos(a) * 3, y + 1.6, Math.sin(a) * 3));
    b.rotateX(Math.PI / 2);
    const tip = new Mesh(new ConeGeometry(0.04, 0.12, 6), tipMat);
    tip.position.y = 0.24;
    b.add(tip);
    g.add(b);
  }
  return g;
}

function makePepper() {
  const g = new Group();
  const geo = bumpLobes(
    lathe((t) => {
      const phi = t * Math.PI;
      const rad = 0.82 * Math.pow(Math.sin(phi), 0.7) * (0.82 + 0.18 * t);
      let y = -Math.cos(phi) * 1.0;
      y -= 0.22 * Math.exp(-((t - 1) ** 2) / 0.01);
      y += 0.12 * Math.exp(-(t * t) / 0.01);
      return [rad, y];
    }),
    4,
    0.07,
  );
  g.add(new Mesh(geo, new MeshPhysicalMaterial({ color: new Color("#b3170f"), roughness: 0.25, clearcoat: 0.8, clearcoatRoughness: 0.15 })));
  g.add(stem("#3f6a22", [[0, 0.72, 0], [0.02, 0.9, 0], [0.1, 1.05, 0.03], [0.2, 1.1, 0.05]], 0.07));
  return g;
}

function makePomegranate() {
  const g = new Group();
  const geo = lathe((t) => {
    const phi = t * Math.PI;
    return [0.94 * Math.sin(phi) * (1 + 0.05 * Math.sin(phi * 2)), -Math.cos(phi) * 0.9];
  });
  g.add(new Mesh(bumpLobes(geo, 6, 0.02), new MeshPhysicalMaterial({ map: pomegranateSkin(), roughness: 0.55, clearcoat: 0.2 })));
  const crownMat = new MeshStandardMaterial({ color: new Color("#7a2a1c"), roughness: 0.8, side: DoubleSide });
  const neck = new Mesh(lathe((t) => [0.16 + 0.04 * t, 0.82 + t * 0.14], 24, 8), crownMat);
  g.add(neck);
  for (let i = 0; i < 6; i++) {
    const p = new Mesh(new ConeGeometry(0.06, 0.2, 4), crownMat);
    const a = (i / 6) * Math.PI * 2;
    p.position.set(Math.cos(a) * 0.17, 1.02, Math.sin(a) * 0.17);
    p.rotation.set(Math.sin(a) * 0.5, 0, -Math.cos(a) * 0.5);
    g.add(p);
  }
  return g;
}

/* ---------- scene ---------- */

export function mountRing(container: HTMLElement, opts: { still?: boolean } = {}): RingScene {
  const renderer = new WebGLRenderer({ antialias: true, alpha: true, powerPreference: "low-power" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
  renderer.outputColorSpace = SRGBColorSpace;
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.95;
  renderer.setClearColor(0x000000, 0);
  const canvas = renderer.domElement;
  canvas.setAttribute("aria-hidden", "true");
  Object.assign(canvas.style, { width: "100%", height: "100%", display: "block" });
  container.appendChild(canvas);

  const scene = new Scene();
  const pmrem = new PMREMGenerator(renderer);
  const env = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = env;
  scene.environmentIntensity = 0.5;

  const camera = new PerspectiveCamera(28, 1, 0.1, 80);
  camera.position.set(0, 2.5, 12.6);
  camera.lookAt(0, 0.1, 0);

  scene.add(new HemisphereLight(new Color("#fdf3e4"), new Color("#5e6e3c"), 0.4));
  const key = new DirectionalLight(new Color("#fff1dc"), 3);
  key.position.set(-5, 3, 3);
  scene.add(key);
  const fill = new DirectionalLight(new Color("#f6ede0"), 0.35);
  fill.position.set(4, 1, 3);
  scene.add(fill);

  const ring = new Group();
  scene.add(ring);
  const R = 2.55;
  const builders = [makeApple, makeGuava, makeOrange, makeDragon, makePepper, makePomegranate];
  const shadowTex = shadowTexture();
  const fruits = builders.map((make, i) => {
    const holder = new Group();
    const a = (i / RING_COUNT) * Math.PI * 2;
    holder.position.set(Math.sin(a) * R, 0, Math.cos(a) * R);
    const f = make();
    f.scale.setScalar(0.82);
    f.rotation.set(0.06, -0.5 + i, -0.05);
    holder.add(f);
    const sh = new Mesh(new PlaneGeometry(2.6, 2.6), new MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false }));
    sh.rotation.x = -Math.PI / 2;
    sh.position.y = -0.8;
    sh.scale.set(1, 0.6, 1);
    holder.add(sh);
    ring.add(holder);
    return f;
  });

  const resize = () => {
    const w = container.clientWidth || 1;
    const h = container.clientHeight || 1;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    // Fit the whole ring (about 7 units wide) inside the canvas at any aspect.
    const halfTan = Math.tan(((camera.fov / 2) * Math.PI) / 180);
    const dist = Math.max(12.6, 7.4 / (2 * halfTan * camera.aspect));
    camera.position.set(0, 2.5 * (dist / 12.6), dist);
    camera.lookAt(0, 0.1, 0);
    camera.updateProjectionMatrix();
  };
  resize();
  const ro = new ResizeObserver(resize);
  ro.observe(container);

  // target angle from scroll; eased toward it every frame for a weighted feel
  let target = 0;
  let angle = 0;
  let spin = 0;
  let raf = 0;
  let last = performance.now();
  let visible = true;

  const io = new IntersectionObserver((e) => {
    visible = e.some((x) => x.isIntersecting);
    start();
  });
  io.observe(container);

  function frame(dt: number) {
    angle += (target - angle) * Math.min(1, dt * 6);
    spin += dt * 0.35;
    ring.rotation.y = -angle;
    fruits.forEach((f, i) => {
      f.rotation.y = -0.5 + i + spin;
    });
    renderer.render(scene, camera);
  }

  function tick(t: number) {
    const dt = Math.min(0.05, (t - last) / 1000);
    last = t;
    frame(dt);
    raf = visible && !document.hidden ? requestAnimationFrame(tick) : 0;
  }
  function start() {
    if (visible && !raf && !document.hidden && !opts.still) {
      last = performance.now();
      raf = requestAnimationFrame(tick);
    }
  }
  const onVis = () => start();
  document.addEventListener("visibilitychange", onVis);

  frame(0);
  start();

  return {
    setProgress(p: number) {
      target = Math.max(0, Math.min(1, p)) * ((RING_COUNT - 1) / RING_COUNT) * Math.PI * 2;
      if (opts.still) {
        angle = target;
        frame(0);
      }
    },
    dispose() {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      scene.traverse((o) => {
        const mesh = o as Mesh;
        if (mesh.geometry) mesh.geometry.dispose();
        const mat = mesh.material as MeshStandardMaterial | undefined;
        if (mat) {
          mat.map?.dispose();
          mat.dispose();
        }
      });
      env.dispose();
      pmrem.dispose();
      renderer.dispose();
      canvas.remove();
    },
  };
}
