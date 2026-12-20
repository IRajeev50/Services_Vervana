/**
 * Home scroll story: a ring of six photoscanned fruits, one per category slot
 * (apple, mango, orange, dragon fruit, bell pepper, pomegranate).
 * Scroll progress (0..1) turns the ring so each fruit comes to the front in turn.
 * Models: public/models/fruit/*.glb (sources and licences in SOURCES.md there).
 * Loaded only after first paint, with WebGL, without reduced motion or data saver.
 * On phones (`auto`), the ring turns by itself instead of following scroll.
 */
import {
  ACESFilmicToneMapping,
  Box3,
  Color,
  DirectionalLight,
  Group,
  HemisphereLight,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  PerspectiveCamera,
  PlaneGeometry,
  PMREMGenerator,
  Scene,
  SRGBColorSpace,
  Vector3,
  WebGLRenderer,
  type Material,
  type Object3D,
  type Texture,
} from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { MeshoptDecoder } from "three/examples/jsm/libs/meshopt_decoder.module.js";
import { shadowTexture } from "./hero-3d";
import { addDrops, dropGeometry, dropMaterial } from "./water-drops";

export type RingScene = { setProgress: (p: number) => void; dispose: () => void };

export const RING_COUNT = 6;

const MODELS = ["apple", "mango", "orange", "dragonfruit-fresh", "pepper", "pomegranate"];
/** Longest side each fruit is scaled to, in scene units. */
const SIZE: Record<string, number> = { apple: 1.8, mango: 2.05, orange: 1.7, "dragonfruit-fresh": 2.25, pepper: 1.85, pomegranate: 1.8 };
const FLOOR = -0.8;

/** Scale a loaded model to `size`, centre it on x/z, and seat its base on the floor. */
function fit(obj: Object3D, size: number) {
  const box = new Box3().setFromObject(obj, true); // precise: rotated scans have loose quick bounds
  const dim = box.getSize(new Vector3());
  const k = size / Math.max(dim.x, dim.y, dim.z);
  obj.scale.multiplyScalar(k);
  box.setFromObject(obj, true);
  const c = box.getCenter(new Vector3());
  obj.position.x -= c.x;
  obj.position.z -= c.z;
  obj.position.y += FLOOR - box.min.y;
}

/* ---------- scene ---------- */

export function mountRing(
  container: HTMLElement,
  opts: { still?: boolean; auto?: boolean; onReady?: () => void; onFail?: () => void } = {},
): RingScene {
  let renderer: WebGLRenderer;
  try {
    renderer = new WebGLRenderer({ antialias: true, alpha: true, powerPreference: "low-power" });
  } catch (e) {
    // Some phones report WebGL but can't create a context: keep the still image.
    opts.onFail?.();
    throw e;
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, opts.auto ? 1.5 : 1.75));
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
  scene.environmentIntensity = 0.8;

  const camera = new PerspectiveCamera(28, 1, 0.1, 80);
  camera.position.set(0, 2.5, 12.6);
  camera.lookAt(0, 0.1, 0);

  scene.add(new HemisphereLight(new Color("#fdf3e4"), new Color("#5e6e3c"), 0.25));
  const key = new DirectionalLight(new Color("#fff1dc"), 1.6);
  key.position.set(-5, 3, 3);
  scene.add(key);
  const fill = new DirectionalLight(new Color("#f6ede0"), 0.35);
  fill.position.set(4, 1, 3);
  scene.add(fill);

  const ring = new Group();
  scene.add(ring);
  const R = 2.55;
  const shadowTex = shadowTexture();
  // Each slot holds a spinner group; the scanned model is added to it once loaded.
  const fruits = MODELS.map((_, i) => {
    const holder = new Group();
    const a = (i / RING_COUNT) * Math.PI * 2;
    holder.position.set(Math.sin(a) * R, 0, Math.cos(a) * R);
    const f = new Group();
    f.rotation.set(0.04, -0.5 + i, 0);
    holder.add(f);
    const sh = new Mesh(new PlaneGeometry(2.6, 2.6), new MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false }));
    sh.rotation.x = -Math.PI / 2;
    sh.position.y = FLOOR + 0.01;
    sh.scale.set(1, 0.6, 1);
    holder.add(sh);
    ring.add(holder);
    return f;
  });

  let disposed = false;
  let settled = 0;
  const settle = () => {
    settled += 1;
    if (settled === MODELS.length && !disposed) opts.onReady?.();
  };
  const dropGeo = dropGeometry();
  const dropMat = dropMaterial(key.position);
  const loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
  MODELS.forEach((name, i) => {
    loader.load(
      `/models/fruit/${name}.glb`,
      (gltf) => {
        if (disposed) return;
        const model = gltf.scene;
        fit(model, SIZE[name]);
        fruits[i].add(model);
        // Only the dragon fruit gets water drops; the rest keep their natural skin.
        if (name === "dragonfruit-fresh") addDrops(fruits[i], dropGeo, dropMat, 64, 11 + i * 97);
        frame(0);
        settle();
      },
      undefined,
      () => settle(), // a missing model leaves its slot empty

    );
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
    if (opts.auto) target += dt * 0.32; // about one fruit to the front every 3 seconds
    angle += (target - angle) * Math.min(1, dt * 6);
    spin += dt * 0.35;
    ring.rotation.y = -angle;
    fruits.forEach((f, i) => {
      // The dragon fruit lies on its side: it keeps its fresh side to the viewer and sways.
      f.rotation.y = MODELS[i] === "dragonfruit-fresh" ? angle + 0.25 + Math.sin(spin * 1.4) * 0.35 : -0.5 + i + spin;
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
      disposed = true;
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      scene.traverse((o) => {
        const mesh = o as Mesh;
        if (mesh.geometry) mesh.geometry.dispose();
        const mats = ([] as (Material | undefined)[]).concat(mesh.material as Material | Material[] | undefined);
        mats.forEach((mat) => {
          if (!mat) return;
          const m = mat as MeshStandardMaterial;
          ([m.map, m.normalMap, m.roughnessMap, m.metalnessMap, m.aoMap] as (Texture | null)[]).forEach((t) => t?.dispose());
          mat.dispose();
        });
      });
      env.dispose();
      pmrem.dispose();
      renderer.dispose();
      canvas.remove();
    },
  };
}
