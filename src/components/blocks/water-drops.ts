import { Box3, BufferGeometry, Color, InstancedMesh, Matrix4, Mesh, Quaternion, ShaderMaterial, SphereGeometry, Vector3, type Group } from "three";
import { MeshSurfaceSampler } from "three/examples/jsm/math/MeshSurfaceSampler.js";
import { rand } from "./hero-3d";

/** A shallow dome, base at the origin, pointing up +y. Shared by every drop. */
export function dropGeometry(): BufferGeometry {
  return new SphereGeometry(1, 16, 7, 0, Math.PI * 2, 0, Math.PI / 2);
}

/**
 * Water without a refraction pass: a drop is clear in the middle, shaded on the side
 * facing the light, bright where the light gathers on the far side, with one sharp glint.
 */
export function dropMaterial(light: Vector3): ShaderMaterial {
  return new ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: { uLight: { value: light.clone().normalize() }, uDark: { value: new Color("#8a0f4c") } },
    vertexShader: /* glsl */ `
      varying vec3 vN;
      varying vec3 vAxis;
      varying vec3 vView;
      varying vec3 vL;
      varying float vH;
      uniform vec3 uLight;
      void main() {
        mat4 mv = modelViewMatrix * instanceMatrix;
        vec3 sc = vec3(length(instanceMatrix[0].xyz), length(instanceMatrix[1].xyz), length(instanceMatrix[2].xyz));
        vN = normalize(mat3(mv) * (normal / (sc * sc)));
        vAxis = normalize(mat3(mv) * vec3(0.0, 1.0, 0.0));
        vL = normalize(mat3(viewMatrix) * uLight);
        vH = position.y;
        vec4 p = mv * vec4(position, 1.0);
        vView = normalize(-p.xyz);
        gl_Position = projectionMatrix * p;
      }`,
    fragmentShader: /* glsl */ `
      varying vec3 vN;
      varying vec3 vAxis;
      varying vec3 vView;
      varying vec3 vL;
      varying float vH;
      uniform vec3 uDark;
      void main() {
        vec3 n = normalize(vN);
        vec3 v = normalize(vView);
        vec3 l = normalize(vL);
        float side = dot(n - vAxis * dot(n, vAxis), l);
        float shade = smoothstep(0.1, 0.9, side) * 0.2;
        float glow = smoothstep(0.0, 0.75, -side) * 0.62;
        float rim = smoothstep(0.3, 0.0, vH) * 0.42;
        float glint = smoothstep(0.972, 0.99, dot(n, normalize(l + v))) * 0.9;
        float a = max(shade, rim) * (1.0 - glow);
        vec3 c = uDark * a + vec3(1.0, 0.86, 0.93) * glow;
        a = a + glow * 0.75;
        c = mix(c, vec3(1.0), glint);
        a = mix(a, 1.0, glint);
        gl_FragColor = vec4(c / max(a, 0.001), a);
      }`,
  });
}

/** Scatter drops over a loaded fruit: clear, well-spaced beads of mixed size, no fine specks. */
export function addDrops(fruit: Group, geo: BufferGeometry, mat: ShaderMaterial, count: number, seed: number) {
  const rnd = rand(seed);
  fruit.updateWorldMatrix(true, true);
  const toFruit = fruit.matrixWorld.clone().invert();
  const meshes: Mesh[] = [];
  fruit.traverse((o) => {
    if ((o as Mesh).isMesh) meshes.push(o as Mesh);
  });
  if (!meshes.length) return;
  const box = new Box3().setFromObject(fruit, true).applyMatrix4(toFruit);
  const centre = box.getCenter(new Vector3());
  const size = box.getSize(new Vector3());
  const p = new Vector3();
  const n = new Vector3();
  const out = new Vector3();
  const q = new Quaternion();
  const turn = new Quaternion();
  const up = new Vector3(0, 1, 0);
  const placed: { p: Vector3; r: number }[] = [];
  const mats: Matrix4[] = [];
  // setRandomGenerator exists in three but is missing from its type definitions.
  const seeded = (m: Mesh) => {
    const s = new MeshSurfaceSampler(m) as MeshSurfaceSampler & { setRandomGenerator(f: () => number): unknown };
    s.setRandomGenerator(rnd);
    return s.build();
  };
  const samplers = meshes.map((m) => ({
    s: seeded(m),
    m: new Matrix4().multiplyMatrices(toFruit, m.matrixWorld),
  }));
  for (let tries = 0; mats.length < count && tries < count * 12; tries++) {
    const { s, m } = samplers[tries % samplers.length];
    s.sample(p, n);
    p.applyMatrix4(m);
    n.transformDirection(m);
    out.copy(p).sub(centre).divide(size).normalize();
    // Skip undersides, and stems or leaf tips (skin that does not face outward).
    if (n.y < -0.45 || n.dot(out) < 0.6) continue;
    const big = mats.length < count * 0.16;
    const r = big ? 0.058 + rnd() * 0.03 : 0.028 + rnd() * 0.022;
    if (placed.some((d) => d.p.distanceToSquared(p) < (d.r + r) ** 2 * 1.9)) continue;
    q.setFromUnitVectors(up, n);
    turn.setFromAxisAngle(up, rnd() * Math.PI * 2);
    mats.push(new Matrix4().compose(p.clone(), q.clone().multiply(turn), new Vector3(r, r * 0.62, r * (1 + rnd() * 0.22))));
    placed.push({ p: p.clone(), r });
  }
  const drops = new InstancedMesh(geo, mat, mats.length);
  mats.forEach((m, i) => drops.setMatrixAt(i, m));
  drops.renderOrder = 2;
  fruit.add(drops);
}
