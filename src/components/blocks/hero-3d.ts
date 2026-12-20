/**
 * 3D hero: one procedural apple on cream, studio lighting, contact shadow.
 * Loaded only after first paint, only ≥768px, only with WebGL and without
 * reduced motion (see hero-visual.tsx). No model files: geometry and textures
 * are generated here, so the 3D chunk is just three.js plus this file.
 */
import {
  ACESFilmicToneMapping,
  CanvasTexture,
  CatmullRomCurve3,
  Color,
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
  ShapeGeometry,
  Shape,
  SRGBColorSpace,
  TubeGeometry,
  Vector2,
  Vector3,
  WebGLRenderer,
} from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

export type HeroScene = { dispose: () => void };

export function rand(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

/** Apple skin: deep red with yellow-green shoulders and fine vertical streaks. */
export function skinTexture() {
  const w = 1024;
  const h = 512;
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const g = c.getContext("2d")!;
  const base = g.createLinearGradient(0, 0, 0, h);
  // v runs bottom (0) to top (1) on the lathe; canvas y is flipped by three.
  base.addColorStop(0, "#8a2412");
  base.addColorStop(0.1, "#931a12");
  base.addColorStop(0.5, "#7a0f0e");
  base.addColorStop(0.82, "#8c1c10");
  base.addColorStop(0.95, "#a8611f");
  base.addColorStop(1, "#b98a35");
  g.fillStyle = base;
  g.fillRect(0, 0, w, h);
  const r = rand(7);
  for (let i = 0; i < 520; i++) {
    const x = r() * w;
    const len = h * (0.25 + r() * 0.6);
    const y = r() * (h - len);
    const width = 1 + r() * 4;
    const yellow = r() < 0.35;
    g.strokeStyle = yellow ? `rgba(200,120,40,${0.04 + r() * 0.08})` : `rgba(60,6,8,${0.06 + r() * 0.12})`;
    g.lineWidth = width;
    g.beginPath();
    g.moveTo(x, y);
    g.bezierCurveTo(x + (r() - 0.5) * 20, y + len * 0.33, x + (r() - 0.5) * 20, y + len * 0.66, x + (r() - 0.5) * 10, y + len);
    g.stroke();
  }
  // lenticels
  for (let i = 0; i < 1400; i++) {
    g.fillStyle = `rgba(230,190,130,${0.08 + r() * 0.16})`;
    g.beginPath();
    g.arc(r() * w, r() * h, 0.6 + r() * 1.1, 0, Math.PI * 2);
    g.fill();
  }
  const t = new CanvasTexture(c);
  t.colorSpace = SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

export function shadowTexture() {
  const c = document.createElement("canvas");
  c.width = c.height = 256;
  const g = c.getContext("2d")!;
  const grd = g.createRadialGradient(128, 128, 0, 128, 128, 128);
  grd.addColorStop(0, "rgba(48,38,25,0.55)");
  grd.addColorStop(0.45, "rgba(48,38,25,0.22)");
  grd.addColorStop(1, "rgba(48,38,25,0)");
  g.fillStyle = grd;
  g.fillRect(0, 0, 256, 256);
  return new CanvasTexture(c);
}

export function appleGeometry() {
  const pts: Vector2[] = [];
  const n = 96;
  for (let i = 0; i <= n; i++) {
    const phi = (i / n) * Math.PI; // 0 bottom → π top
    let rad = 0.93 * Math.sin(phi) * (1 + 0.12 * Math.sin(phi * 1.6 - 1.4));
    let y = -Math.cos(phi) * 1.0;
    // calyx (bottom) and stem cavity (top) dimples
    y += 0.2 * Math.exp(-((phi - 0) ** 2) / 0.09);
    y -= 0.3 * Math.exp(-((phi - Math.PI) ** 2) / 0.12);
    rad *= 1 - 0.1 * Math.exp(-((phi - 0.45) ** 2) / 0.08); // slight taper at the base
    pts.push(new Vector2(Math.max(rad, 0.0001), y));
  }
  const geo = new LatheGeometry(pts, 128);
  // gentle five-lobe bumps, like a real apple's shoulders
  const pos = geo.attributes.position;
  const v = new Vector3();
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);
    const a = Math.atan2(v.z, v.x);
    const k = 1 + 0.025 * Math.cos(a * 5) * Math.max(0, v.y + 0.2);
    pos.setXYZ(i, v.x * k, v.y, v.z * k);
  }
  geo.computeVertexNormals();
  return geo;
}

export function mountHero(container: HTMLElement, opts: { still?: boolean } = {}): HeroScene {
  const renderer = new WebGLRenderer({ antialias: true, alpha: true, powerPreference: "low-power" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
  renderer.outputColorSpace = SRGBColorSpace;
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.92;
  renderer.setClearColor(0x000000, 0);
  const canvas = renderer.domElement;
  canvas.setAttribute("aria-hidden", "true");
  canvas.style.width = "100%";
  canvas.style.height = "100%";
  canvas.style.display = "block";
  container.appendChild(canvas);

  const scene = new Scene();
  const pmrem = new PMREMGenerator(renderer);
  const env = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = env;
  scene.environmentIntensity = 0.45;

  // 35mm framing (vertical fov for a 24mm sensor height)
  const camera = new PerspectiveCamera(37.8, 1, 0.1, 50);
  camera.position.set(0, 0.75, 5.9);
  camera.lookAt(0, -0.05, 0);

  scene.add(new HemisphereLight(new Color("#fdf3e4"), new Color("#5e6e3c"), 0.35));
  const key = new DirectionalLight(new Color("#fff1dc"), 3.2);
  key.position.set(-5, 2.6, 1.8); // hard side light from the left, ~45°
  scene.add(key);
  const fill = new DirectionalLight(new Color("#f6ede0"), 0.22);
  fill.position.set(4, 1, 2);
  scene.add(fill);

  const fruit = new Group();
  const skin = skinTexture();
  const body = new Mesh(
    appleGeometry(),
    new MeshPhysicalMaterial({
      map: skin,
      roughness: 0.5,
      clearcoat: 0.4,
      clearcoatRoughness: 0.4,
    }),
  );
  fruit.add(body);

  const stemCurve = new CatmullRomCurve3([
    new Vector3(0, 0.6, 0),
    new Vector3(0.02, 0.82, 0),
    new Vector3(0.07, 1.0, 0.02),
    new Vector3(0.13, 1.1, 0.04),
  ]);
  const stem = new Mesh(
    new TubeGeometry(stemCurve, 24, 0.035, 8, false),
    new MeshStandardMaterial({ color: new Color("#5a3d22"), roughness: 0.85 }),
  );
  fruit.add(stem);

  const leafShape = new Shape();
  leafShape.moveTo(0, 0);
  leafShape.bezierCurveTo(0.18, 0.12, 0.5, 0.14, 0.72, 0);
  leafShape.bezierCurveTo(0.5, -0.14, 0.18, -0.12, 0, 0);
  const leaf = new Mesh(
    new ShapeGeometry(leafShape, 24),
    new MeshStandardMaterial({ color: new Color("#4f6a2a"), roughness: 0.55, side: DoubleSide }),
  );
  leaf.position.set(0.06, 0.93, 0.08);
  leaf.rotation.set(-0.35, 0.2, 0.42);
  leaf.scale.setScalar(0.85);
  fruit.add(leaf);

  fruit.rotation.set(0.08, -0.6, -0.06);
  fruit.position.y = 0.05;
  scene.add(fruit);

  const shadow = new Mesh(
    new PlaneGeometry(3.2, 3.2),
    new MeshBasicMaterial({ map: shadowTexture(), transparent: true, depthWrite: false }),
  );
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = -0.83;
  shadow.scale.set(1, 0.55, 1);
  scene.add(shadow);

  const resize = () => {
    const w = container.clientWidth || 1;
    const h = container.clientHeight || 1;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  };
  resize();
  const ro = new ResizeObserver(resize);
  ro.observe(container);

  // Idle rotation 0.05 rad/s, plus up to 0.6 rad as the hero scrolls away.
  let visible = true;
  let raf = 0;
  let last = performance.now();
  let idle = 0;
  const io = new IntersectionObserver((e) => {
    visible = e.some((x) => x.isIntersecting);
    if (visible && !raf && !opts.still) {
      last = performance.now();
      raf = requestAnimationFrame(tick);
    }
  });
  io.observe(container);

  function scrollRot() {
    const r = container.getBoundingClientRect();
    const p = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height)));
    return p * 0.6;
  }

  function tick(t: number) {
    const dt = Math.min(0.05, (t - last) / 1000);
    last = t;
    idle += dt * 0.05;
    fruit.rotation.y = -0.6 + idle + scrollRot();
    renderer.render(scene, camera);
    raf = visible && !document.hidden ? requestAnimationFrame(tick) : 0;
  }

  const onVis = () => {
    if (!document.hidden && visible && !raf && !opts.still) {
      last = performance.now();
      raf = requestAnimationFrame(tick);
    }
  };
  document.addEventListener("visibilitychange", onVis);

  renderer.render(scene, camera);
  if (!opts.still) raf = requestAnimationFrame(tick);

  return {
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
