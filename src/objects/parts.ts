import * as T from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

export const ink = '#232427',
  coal = '#111316',
  orange = '#ff5817',
  sand = '#e5e2d8',
  grey = '#aaa9a3';
export type Paint = string | T.Material;
type Point = [number, number, number];

export function group(parent: T.Object3D, x = 0, y = 0, z = 0) {
  const child = new T.Group();
  parent.add(child);
  child.position.set(x, y, z);
  return child;
}

export function material(color: string, roughness = 0.52, metalness = 0.04) {
  return new T.MeshStandardMaterial({ color, roughness, metalness });
}

function mesh(
  parent: T.Object3D,
  geometry: T.BufferGeometry,
  color: Paint,
  x: number,
  y: number,
  z: number,
) {
  const object = new T.Mesh(geometry, typeof color === 'string' ? material(color) : color);
  parent.add(object);
  object.position.set(x, y, z);
  return object;
}

export function box(
  g: T.Object3D,
  c: Paint,
  x: number,
  y: number,
  z: number,
  w: number,
  h: number,
  d: number,
  r = 0.02,
) {
  const geom = r ? new RoundedBoxGeometry(w, h, d, r > 0.09 ? 4 : 2, r) : new T.BoxGeometry(w, h, d);
  return mesh(g, geom, c, x, y, z);
}

export function dial(
  g: T.Object3D,
  c: Paint,
  x: number,
  y: number,
  z: number,
  r: number,
  depth: number,
) {
  const part = mesh(g, new T.CylinderGeometry(r, r, depth, r > 0.3 ? 64 : 24), c, x, y, z);
  part.rotation.x = Math.PI / 2;
  return part;
}

export function ring(g: T.Object3D, c: Paint, x: number, y: number, z: number, r: number, tube: number) {
  return mesh(g, new T.TorusGeometry(r, tube, 10, 64), c, x, y, z);
}

export function cable(g: T.Object3D, c: Paint, points: Point[], radius: number) {
  const curve = new T.CatmullRomCurve3(points.map((p) => new T.Vector3(...p)));
  return mesh(g, new T.TubeGeometry(curve, 80, radius, 10, false), c, 0, 0, 0);
}

export function print(w: number, h: number, draw: (ctx: CanvasRenderingContext2D) => void) {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  draw(canvas.getContext('2d')!);
  const map = new T.CanvasTexture(canvas);
  map.colorSpace = T.SRGBColorSpace;
  map.anisotropy = 4;
  return new T.MeshBasicMaterial({ map, transparent: true, depthWrite: false });
}

export function panel(g: T.Object3D, c: Paint, x: number, y: number, z: number, w: number, h: number) {
  return mesh(g, new T.PlaneGeometry(w, h), c, x, y, z);
}

export function label(
  g: T.Object3D,
  text: string,
  x: number,
  y: number,
  z: number,
  w: number,
  h: number,
  color = '#26272a',
) {
  const width = Math.ceil((80 * w) / h);
  const type = print(width, 80, (ctx) => {
    ctx.fillStyle = color;
    ctx.textAlign = 'center';
    ctx.font = 'bold 64px Arial, sans-serif';
    ctx.fillText(text, width / 2, 63, width);
  });
  return panel(g, type, x, y, z, w, h);
}

export function shadow(
  g: T.Object3D,
  x: number,
  y: number,
  z: number,
  w: number,
  d: number,
  density: number,
) {
  const shade = print(256, 256, (ctx) => {
    const gradient = ctx.createRadialGradient(128, 128, 0, 128, 128, 128);
    gradient.addColorStop(0, 'rgba(37,26,17,' + density + ')');
    gradient.addColorStop(0.4, 'rgba(37,26,17,' + density * 0.56 + ')');
    gradient.addColorStop(0.8, 'rgba(37,26,17,' + density * 0.08 + ')');
    gradient.addColorStop(1, 'rgba(37,26,17,0)');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 256, 256);
  });
  const plane = panel(g, shade, x, y, z, w, d);
  plane.rotation.x = -Math.PI / 2;
  plane.renderOrder = -1;
}

export function screw(g: T.Object3D, x: number, y: number, z: number) {
  dial(g, '#676764', x, y, z, 0.043, 0.017);
  box(g, coal, x, y, z + 0.01, 0.056, 0.011, 0.005, 0).rotation.z = 0.66;
}
