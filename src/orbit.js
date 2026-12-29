import {
  Curve,
  Vector3,
  TubeGeometry,
  Float32BufferAttribute,
  Mesh,
  WebGLRenderer,
  OrthographicCamera,
  Scene,
  ShaderMaterial,
} from "three";

// A closed trefoil with extra clearance between the three crossings.
class Orbit extends Curve {
  getPoint(u, target = new Vector3()) {
    const t = u * Math.PI * 2;
    const r = 2.1 + Math.cos(3 * t);
    return target.set(
      r * Math.cos(2 * t + 0.44),
      -r * Math.sin(2 * t + 0.44),
      1.35 * Math.sin(3 * t),
    );
  }
}
function createKnot() {
  const path = new Orbit();
  const geo = new TubeGeometry(path, 288, 0.85, 64, true);
  const { position, normal } = geo.attributes;
  const points = path.getPoints(84);
  const occlusion = new Float32Array(position.count);
  const p = new Vector3(),
    n = new Vector3(),
    dir = new Vector3();
  // Bake proximity shadows once. They follow the geometry through every rotation.
  for (let i = 0; i < position.count; i++) {
    p.fromBufferAttribute(position, i);
    n.fromBufferAttribute(normal, i);
    let shade = 0;
    for (const point of points) {
      dir.subVectors(point, p);
      const d = dir.length();
      shade = Math.max(shade, ((dir.dot(n) / d + 0.32) * 0.72) / (d * d));
    }
    occlusion[i] = shade;
  }
  geo.setAttribute("shade", new Float32BufferAttribute(occlusion, 1));
  return geo;
}

const materialOptions = {
  vertexShader: `
attribute float shade;
varying vec3 N;
varying float cavity;
void main(){
N=normalMatrix*normal;
cavity=shade;
gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
}`,
  fragmentShader: `
varying vec3 N;
varying float cavity;
float strip(float d,float width){return exp(-d*d/(width*width));}
void main(){
vec3 n=normalize(N);
vec3 r=reflect(vec3(0.,0.,-1.),n);
float s=r.y-.3*r.x+.24*sin(4.*r.x+r.z*2.)+.1*sin(5.*r.z);
float edge=pow(1.-max(n.z,0.),3.);
// Broad silver panels and narrow softbox reflections in view space.
float light=.59+.08*n.y+.08*n.z-.07*n.x;
light+=.24*strip(s-.65,.35)-.44*strip(s+.23,.27)+.19*strip(s+.73,.22);
light+=.12*strip(s-.09,.095)-.22*strip(r.x+.76,.22)+.14*strip(r.x-.65,.21);
vec3 pearl=vec3(light)+vec3(.05+.09*r.x,-.012,.15-.065*r.x);
pearl+=vec3(.92,.96,1.)*(.29*strip(s-.47,.036)+.26*strip(s+.62,.024));
pearl+=vec3(.37,.30,.45)*strip(r.x+.81,.035);
pearl*=1.-min(.82,cavity*1.1);
pearl+=edge*vec3(.37,.35,.41);
gl_FragColor=vec4(pearl,1.);
}`,
};

export function mountSculpture(canvas) {
  const context = canvas.getContext("webgl2", { alpha: true, antialias: true });
  if (!context) return;
  const renderer = new WebGLRenderer({
    canvas,
    context,
    alpha: true,
    antialias: true,
  });
  const camera = new OrthographicCamera(-4.24, 4.24, 4.24, -4.24, 0.1, 30);
  camera.position.z = 12;
  const scene = new Scene();
  const knot = new Mesh(createKnot(), new ShaderMaterial(materialOptions));
  scene.add(knot);
  const section = canvas.closest(".hero");
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  let frame = 0,
    active = false,
    lost = false,
    x = 0,
    y = 0,
    angle = 0,
    tilt = 0,
    turn = 0,
    last = 0,
    time = 0;
  function draw(now) {
    frame = 0;
    if (!active || lost || document.hidden) return;
    const dt = Math.min(0.06, (now - last) / 1000);
    last = now;
    const still = motion.matches;
    const ease = still ? 1 : 1 - Math.exp(-dt * 6);
    time += still ? 0 : dt;
    angle += ((still ? 0 : x) - angle) * ease;
    tilt += ((still ? 0 : y) - tilt) * ease;
    turn +=
      ((still ? 0 : Math.min(1, scrollY / section.offsetHeight)) - turn) * ease;
    const t = still ? 0 : time;
    knot.rotation.set(
      -0.32 + tilt * 0.6 + 0.12 * Math.sin(0.58 * t),
      0.32 + angle * 0.85 + 0.14 * Math.sin(0.46 * t) + turn * 0.66,
      -0.27 + turn * 0.37 + 0.09 * Math.sin(0.7 * t),
    );
    renderer.render(scene, camera);
    if (!canvas.dataset.ready) canvas.dataset.ready = "true";
    if (!still) request();
  }
  function request() {
    if (!frame && active && !lost && !document.hidden)
      frame = requestAnimationFrame(draw);
  }
  function resize() {
    const size = Math.min(
      1400,
      Math.round(canvas.clientWidth * Math.min(2, devicePixelRatio)),
    );
    if (size > 0) renderer.setSize(size, size, false);
    request();
  }
  function pointer(e) {
    const rect = section.getBoundingClientRect();
    x = (e.clientX - rect.left) / rect.width - 0.5;
    y = (e.clientY - rect.top) / rect.height - 0.5;
  }
  function reset() {
    x = y = 0;
  }
  function loss(e) {
    e.preventDefault();
    lost = true;
    delete canvas.dataset.ready;
  }
  function restore() {
    lost = false;
    request();
  }
  const visibility = new IntersectionObserver(([entry]) => {
    active = entry.isIntersecting;
    request();
  });
  const sizeObserver = new ResizeObserver(resize);
  visibility.observe(canvas);
  sizeObserver.observe(canvas);
  const events = [
    [document, "visibilitychange", request],
    [motion, "change", request],
    [section, "pointermove", pointer],
    [section, "pointerleave", reset],
    [section, "pointercancel", reset],
    [canvas, "webglcontextlost", loss],
    [canvas, "webglcontextrestored", restore],
  ];
  events.forEach(([el, name, fn]) => el.addEventListener(name, fn));
  resize();
  return () => {
    cancelAnimationFrame(frame);
    visibility.disconnect();
    sizeObserver.disconnect();
    events.forEach(([el, name, fn]) => el.removeEventListener(name, fn));
    knot.geometry.dispose();
    knot.material.dispose();
    renderer.dispose();
  };
}
