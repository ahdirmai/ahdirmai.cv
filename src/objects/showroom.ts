import * as T from 'three';
import { box, cable, dial, group, label, material, ring, shadow } from './parts';

const trim = '#202529';
const graphite = '#111619';
const ivory = '#f4efe2';

function wheel(parent: T.Group, x: number, side: number) {
  const hub = group(parent, x, 0.443, side * 0.945);
  hub.rotation.y = side < 0 ? Math.PI : 0;
  const rotor = group(hub);
  dial(rotor, graphite, 0, 0, 0, 0.425, 0.288);
  ring(rotor, '#25282a', 0, 0, 0.106, 0.374, 0.069);
  ring(rotor, '#393c3f', 0, 0, 0.17, 0.36, 0.007);
  dial(rotor, '#505659', 0, 0, 0.138, 0.297, 0.039);
  ring(rotor, '#e1e2dc', 0, 0, 0.161, 0.286, 0.012);
  for (let spoke = 0; spoke < 6; spoke++) {
    const pin = group(rotor);
    pin.rotation.z = (spoke * Math.PI) / 3;
    box(pin, ivory, 0.018, 0.178, 0.166, 0.095, 0.199, 0.032, 0.016).rotation.z = -0.19;
  }
  dial(rotor, ivory, 0, 0, 0.166, 0.126, 0.055);
  dial(rotor, trim, 0, 0, 0.198, 0.079, 0.012);
  dial(rotor, '#cd5726', 0, 0, 0.206, 0.035, 0.013);
  return (distance: number) => {
    rotor.rotation.z = (side * distance) / 0.443;
  };
}

export function showroom(root: T.Group) {
  const paint = material('#ed702e', 0.36, 0.11);
  const glass = material('#304655', 0.22, 0.18);
  const headlight = new T.MeshBasicMaterial({ color: ivory });
  const car = group(root);
  const body = group(car);
  box(body, trim, 0, 0.426, 0, 4.02, 0.345, 1.95, 0.158);
  box(body, paint, 0, 0.897, 0, 4.11, 1.026, 1.996, 0.228);
  box(body, trim, 0.255, 1.401, 0, 3.296, 0.082, 1.938, 0.038);

  // Shape the cabin with a raked windshield, narrower roof and short rear overhang.
  const cabin = box(body, glass, 0, 0, 0, 3.26, 0.934, 1.924, 0.165);
  const positions = cabin.geometry.attributes.position;
  for (let i = 0; i < positions.count; i++) {
    const h = (positions.getY(i) + 0.467) / 0.934;
    positions.setXYZ(
      i,
      positions.getX(i) * (1 - 0.251 * h) + 0.255 + 0.196 * h,
      1.38 + 0.934 * h,
      positions.getZ(i) * (1 - 0.16 * h),
    );
  }
  cabin.geometry.computeVertexNormals();
  box(body, ivory, 0.435, 2.268, 0, 2.601, 0.147, 1.717, 0.073);
  box(body, trim, 0.427, 2.208, 0, 2.57, 0.056, 1.68, 0.027);
  const wheels: ReturnType<typeof wheel>[] = [];
  for (const side of [-1, 1]) {
    const z = side * 0.96;
    for (const x of [-1.311, 1.311]) {
      const arch = group(body, x, 0.443, side * 0.978);
      dial(arch, graphite, 0, 0, 0, 0.519, 0.106);
      const lip = new T.Mesh(new T.TorusGeometry(0.497, 0.054, 10, 42, Math.PI), material(trim));
      lip.position.z = side * 0.047;
      arch.add(lip);
      wheels.push(wheel(car, x, side));
      shadow(car, x, 0.006, z, 1.14, 0.84, 0.62);
    }
    for (const [base, top] of [
      [-1.256, -0.7],
      [0.15, 0.25],
      [1.69, 1.54],
    ]) {
      cable(
        body,
        trim,
        [
          [base, 1.416, z],
          [0.5 * (base + top), 1.82, side * 0.894],
          [top, 2.218, side * 0.813],
        ],
        0.05,
      );
    }
    box(body, trim, 0.062, 0.91, side * 0.999, 0.017, 0.91, 0.012, 0.005);
    box(body, trim, 0, 0.447, side * 1.002, 1.68, 0.107, 0.07, 0.031);
    box(body, trim, -0.208, 1.206, side * 1.004, 0.231, 0.047, 0.032, 0.014);
    box(body, trim, 1.09, 1.206, side * 1.004, 0.231, 0.047, 0.032, 0.014);
    box(body, trim, -1.004, 1.505, side * 1.016, 0.116, 0.122, 0.201, 0.048);
    box(body, ivory, -1.033, 1.581, side * 1.167, 0.215, 0.169, 0.272, 0.066);
    box(body, trim, -0.929, 1.581, side * 1.167, 0.031, 0.119, 0.188, 0.014);
    box(body, trim, 0.451, 2.357, side * 0.65, 1.798, 0.067, 0.071, 0.033);
  }
  const front = group(body, -2.036, 0.957, 0);
  front.rotation.y = -Math.PI / 2;
  box(front, graphite, 0, 0.039, 0, 1.817, 0.424, 0.113, 0.056);
  box(front, trim, 0, -0.396, 0.019, 1.942, 0.22, 0.205, 0.094);
  box(front, '#080a0b', 0, -0.396, 0.128, 1.414, 0.139, 0.045, 0.02);
  box(front, ivory, 0, -0.384, 0.155, 0.552, 0.144, 0.033, 0.015);
  label(front, 'EV   09', 0, -0.381, 0.176, 0.442, 0.126, trim);
  box(front, '#879299', 0, 0.041, 0.059, 0.726, 0.024, 0.023, 0.008);
  for (const side of [-1, 1]) {
    dial(front, '#5d6569', 0.637 * side, 0.041, 0.063, 0.176, 0.031);
    dial(front, graphite, 0.637 * side, 0.041, 0.086, 0.154, 0.028);
    ring(front, headlight, 0.637 * side, 0.041, 0.108, 0.119, 0.021);
    dial(front, headlight, 0.637 * side, 0.041, 0.106, 0.064, 0.009);
    box(front, '#fdb343', 0.828 * side, -0.386, 0.124, 0.131, 0.062, 0.023, 0.009);
  }
  const rear = group(body, 2.042, 0.95, 0);
  rear.rotation.y = Math.PI / 2;
  box(rear, trim, 0, 0.11, 0, 1.798, 0.183, 0.092, 0.046);
  box(rear, trim, 0, -0.395, 0.004, 1.914, 0.219, 0.2, 0.081);
  box(rear, ivory, 0, -0.165, 0.026, 0.52, 0.171, 0.04);
  label(rear, 'EV   09', 0, -0.16, 0.047, 0.398, 0.105, trim);
  for (const side of [-1, 1]) box(rear, '#f13b21', side * 0.634, 0.11, 0.056, 0.402, 0.09, 0.036, 0.017);
  shadow(car, 0, 0, 0, 5.61, 3.444, 0.55);
  return (t: number) => {
    // The virtual turntable rotates independently from the short drive.
    const distance = 0.675 * t;
    car.position.x = -distance;
    wheels.forEach((spin) => spin(distance));
    headlight.color.set(t > 0.3 ? '#ffdd8d' : ivory);
  };
}
