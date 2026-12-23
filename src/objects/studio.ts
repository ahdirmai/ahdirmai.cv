import * as T from 'three';
import { computer } from './computer';
import { board, books, cards, player, printer, washer } from './products';
import { kiosk, padlock } from './devices';
import { showroom } from './showroom';
import { shadow } from './parts';

const models = { computer, printer, player, washer, cards, board, showroom, books, kiosk, padlock };
export type Model = keyof typeof models;

export function studio(canvas: HTMLCanvasElement, model: Model, banner?: HTMLImageElement) {
  // Present completed frames atomically. The last bitmap stays visible between
  // inputs, including when the browser repaints without another render.
  const output = typeof OffscreenCanvas !== 'undefined' && canvas.getContext('bitmaprenderer');
  const target = output ? new OffscreenCanvas(1, 1) : canvas;
  const context = target.getContext('webgl2', {
    alpha: true,
    antialias: true,
    preserveDrawingBuffer: !output,
    powerPreference: 'low-power',
  });
  if (!context) return;
  const renderer = new T.WebGLRenderer({ canvas: target, context, alpha: true });
  const subject = createSubject(model, banner);
  function frame(progress = 0, turn = 0, showBrand = false) {
    subject.pose(progress, turn, showBrand);
    renderer.render(subject.scene, subject.camera);
    if (output && target instanceof OffscreenCanvas)
      output.transferFromImageBitmap(target.transferToImageBitmap());
  }
  function resize(width: number) {
    renderer.setSize(width, Math.round(width / 1.2), false);
    if (output) {
      canvas.width = target.width;
      canvas.height = target.height;
    }
  }
  function dispose() {
    subject.dispose();
    renderer.dispose();
    renderer.forceContextLoss();
  }
  return { resize, frame, dispose, target, hit: subject.hit };
}

// The gallery and the large interactive viewer use the same geometry and lighting.
export function createSubject(model: Model, banner?: HTMLImageElement) {
  const scene = new T.Scene();
  // Fixed studio framing keeps the poster and live view aligned at every viewport size.
  const camera = new T.OrthographicCamera(-3, 3, 2.5, -2.5, 0.01, 60);
  camera.position.z = 16;
  const ambient = new T.HemisphereLight(0xfffaff, 0xe7dfd2, 1.26);
  const key = new T.DirectionalLight(0xfffaf0, 2.05);
  key.position.set(-4, 7, 4);
  const rim = new T.DirectionalLight(0xe3f0ff, 1.29);
  rim.position.set(3, 5, -5);
  scene.add(ambient, key, rim);

  const pivot = new T.Group();
  const item = new T.Group();
  scene.add(pivot);
  pivot.add(item);
  const animate = models[model](item, banner);
  const desktop = model === 'computer';
  const yaw = {
    computer: -0.49,
    kiosk: -0.52,
    padlock: -0.47,
    printer: -0.53,
    player: 0.45,
    washer: -0.49,
    board: -0.43,
    cards: 0.45,
    showroom: 0.697,
    books: -0.54,
  }[model];
  const pitch = desktop ? 0.29 : model === 'books' ? 0.43 : 0.29;
  animate(0);
  const center = new T.Box3();
  // Ignore soft shadow planes when measuring the physical silhouette.
  function bounds() {
    center.makeEmpty();
    item.updateWorldMatrix(true, true);
    const v = new T.Vector3();
    item.traverse((child) => {
      if (!(child instanceof T.Mesh) || child.renderOrder < 0) return;
      const positions = child.geometry.attributes.position;
      for (let i = 0; i < positions.count; i++)
        center.expandByPoint(v.fromBufferAttribute(positions, i).applyMatrix4(child.matrixWorld));
    });
  }
  bounds();
  item.position.copy(center.getCenter(new T.Vector3())).negate();
  if (!desktop) shadow(item, 0.28, -0.16, -0.28, 4.38, 3.08, 0.14);
  pivot.rotation.set(pitch, yaw, 0, 'XYZ');
  bounds();
  const size = center.getSize(new T.Vector3());
  const scale = Math.min((desktop ? 5.47 : 4.84) / size.x, (desktop ? 4.48 : 3.87) / size.y);
  pivot.scale.setScalar(scale);
  const origin = center.getCenter(new T.Vector3()).multiplyScalar(-scale);
  const lift = {
    computer: 0,
    kiosk: 0,
    padlock: 0.185,
    printer: 0.46,
    player: 0,
    washer: 0,
    board: 0,
    cards: 0,
    showroom: 0,
    books: 0.36,
  }[model];
  const zoomOut = {
    computer: 0.065,
    kiosk: 0.035,
    padlock: 0.11,
    printer: 0.18,
    player: 0.02,
    washer: 0.03,
    board: 0.02,
    cards: 0.12,
    showroom: 0.018,
    books: 0.18,
  }[model];

  function pose(progress = 0, turn = 0, showBrand = false) {
    animate(progress, showBrand);
    pivot.rotation.y = yaw + turn + progress * (desktop ? 0.69 : -yaw * 1.85);
    pivot.rotation.x = pitch + progress * (desktop ? 0.12 : 0.18);
    // Leave room for moving parts and the wider silhouette during a manual turn.
    const turning = Math.min(1, (1 - Math.cos(turn)) * 3);
    pivot.scale.setScalar(scale * (1 - progress * zoomOut) * (1 - turning * (desktop ? 0.18 : 0.06)));
    pivot.position.copy(origin).multiplyScalar(1 - turning);
    if (model === 'showroom') {
      // Track the car partway as it rolls, leaving room to orbit it.
      pivot.position.x += Math.cos(pivot.rotation.y) * 0.5 * progress * pivot.scale.x;
      pivot.position.y -=
        Math.sin(pivot.rotation.y) * Math.sin(pivot.rotation.x) * 0.5 * progress * pivot.scale.x;
    }
    pivot.position.y += 0.075 - progress * lift;
  }
  const ray = new T.Raycaster();
  function hit(x: number, y: number) {
    ray.setFromCamera(new T.Vector2(x * 2 - 1, 1 - y * 2), camera);
    return ray
      .intersectObject(item, true)
      .some(({ object }) => object.visible && object.renderOrder >= 0);
  }
  function dispose() {
    item.traverse((child) => {
      if (!(child instanceof T.Mesh)) return;
      child.geometry.dispose();
      child.material.map?.dispose();
      child.material.dispose();
    });
  }
  return { camera, scene, pose, hit, dispose };
}
