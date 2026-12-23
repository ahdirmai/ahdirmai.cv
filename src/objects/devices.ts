import * as T from 'three';
import { box, cable, dial, group, label, material, panel, print, ring, screw, shadow } from './parts';

export function kiosk(root: T.Group) {
  const navy = '#19223a',
    edge = '#36435a',
    lime = '#bcf85a';
  const metal = material('#aeb5bd', 0.3, 0.36);
  const light = new T.MeshBasicMaterial({ color: lime });
  box(root, navy, 0, 0.1, 0.02, 2.28, 0.17, 1.53, 0.083);
  box(root, metal, 0, 0.19, 0, 2.19, 0.13, 1.47, 0.064);
  box(root, edge, 0, 0.78, -0.23, 0.74, 1.25, 0.47, 0.15);
  box(root, metal, 0, 1.14, -0.46, 1.42, 0.39, 0.43, 0.15);
  const g = group(root, 0, 2.14, 0);
  g.rotation.x = -0.105;
  box(g, navy, 0, 0, 0, 2.39, 3.12, 0.75, 0.26);
  box(g, edge, 0, 0.02, 0.194, 2.37, 3.046, 0.439, 0.197);
  box(g, '#080e1b', 0, 0.048, 0.295, 2.286, 2.93, 0.315, 0.151);
  box(g, '#121d2e', 0, 0.099, 0.427, 2.04, 2.083, 0.117, 0.055);
  const display = print(512, 512, (ctx) => {
    const grad = ctx.createRadialGradient(256, 256, 10, 256, 256, 322);
    grad.addColorStop(0, '#253452');
    grad.addColorStop(1, '#10192e');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 512);
    ctx.fillStyle = '#ffffff18';
    for (let i = 17; i < 512; i += 24) for (let j = 17; j < 512; j += 24) ctx.fillRect(i, j, 2, 2);
    ctx.lineWidth = 13;
    ctx.strokeStyle = lime;
    ctx.lineCap = 'round';
    for (let i = 0; i < 4; i++) {
      ctx.save();
      ctx.translate(256, 256);
      ctx.rotate((i * Math.PI) / 2);
      ctx.beginPath();
      ctx.moveTo(-95, -160);
      ctx.lineTo(-126, -160);
      ctx.quadraticCurveTo(-160, -160, -160, -128);
      ctx.lineTo(-160, -96);
      ctx.stroke();
      ctx.restore();
    }
    ctx.strokeStyle = '#ebf0f9';
    ctx.lineWidth = 16;
    ctx.beginPath();
    ctx.moveTo(195, 196);
    ctx.lineTo(195, 223);
    ctx.moveTo(317, 196);
    ctx.lineTo(317, 223);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(256, 247, 86, 0.22 * Math.PI, 0.78 * Math.PI);
    ctx.stroke();
  });
  panel(g, display, 0, 0.1, 0.491, 1.986, 1.986);
  const scan = group(g, 0, 0.1, 0.507);
  const glow = print(512, 100, (ctx) => {
    const grad = ctx.createLinearGradient(0, 0, 0, 100);
    grad.addColorStop(0, '#beff5200');
    grad.addColorStop(0.5, '#beff525e');
    grad.addColorStop(1, '#beff5200');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 100);
  });
  panel(scan, glow, 0, 0, 0, 1.84, 0.27);
  box(scan, light, 0, 0, 0.009, 1.86, 0.021, 0.009, 0);
  const check = group(g, 0, 0.1, 0.555);
  dial(check, light, 0, 0, 0, 0.48, 0.036);
  box(check, navy, -0.124, -0.063, 0.035, 0.296, 0.083, 0.04).rotation.z = -0.76;
  box(check, navy, 0.091, 0.01, 0.035, 0.484, 0.083, 0.04).rotation.z = 0.84;
  dial(g, edge, 0, 1.3, 0.472, 0.119, 0.04);
  dial(g, '#08090f', 0, 1.3, 0.5, 0.087, 0.03);
  ring(g, metal, 0, 1.3, 0.516, 0.079, 0.007);
  dial(g, '#7796ba', -0.026, 1.33, 0.523, 0.018, 0.009);
  dial(g, light, 0.869, 1.293, 0.462, 0.036, 0.025);
  label(g, 'TATAP', -0.49, -1.162, 0.464, 0.876, 0.25, '#f0f4f6');
  for (let j = 0; j < 8; j++)
    box(g, '#475267', 0.313 + j * 0.081, -1.16, 0.46, 0.032, 0.165, 0.014, 0.006);
  for (const side of [-1, 1]) {
    for (let j = 0; j < 9; j++)
      box(g, '#0b0f16', side * 1.193, 0.22 + j * 0.086, -0.023, 0.015, 0.036, 0.185, 0.006);
    for (const y of [-1.23, 1.23]) {
      const seat = group(g, side * 0.874, y, -0.389);
      seat.rotation.y = Math.PI;
      screw(seat, 0, 0, 0);
    }
  }
  shadow(root, 0, 0, 0, 4.22, 3.17, 0.63);
  return (t: number) => {
    const success = Math.min(1, Math.max(0, (t - 0.74) / 0.18));
    scan.position.y = 0.69 - 1.29 * Math.min(1, t / 0.74);
    scan.visible = t < 0.745;
    check.visible = success > 0;
    check.scale.setScalar(Math.max(0.001, success * (2 - success)));
    g.rotation.x = -0.105 + 0.08 * t;
  };
}

export function padlock(root: T.Group) {
  const black = '#17171a',
    yellow = '#e2fa45';
  const steel = material('#d6d5cc', 0.25, 0.49);
  const g = group(root, 0, 0.085, 0);
  box(g, black, 0, 1.018, 0, 2.86, 2.095, 1.036, 0.237);
  box(g, '#39393b', 0, 1.018, 0.342, 2.811, 2.039, 0.416, 0.204);
  box(g, yellow, 0, 1.018, 0.421, 2.764, 2.005, 0.39, 0.184);
  // Bend the shackle through a semicircle about its retained leg.
  const shackle = group(g, -0.807, 2.046, 0);
  const points: [number, number, number][] = [
    [0, -0.824, 0],
    [0, 0.18, 0],
  ];
  for (let i = 0; i <= 20; i++) {
    const a = (Math.PI * i) / 20;
    points.push([0.807 * (1 - Math.cos(a)), 0.593 + 0.807 * Math.sin(a), 0]);
  }
  points.push([1.614, 0.23, 0], [1.614, -0.121, 0]);
  cable(shackle, steel, points, 0.183);
  dial(shackle, '#969694', 1.614, -0.121, 0, 0.183, 0.006).rotation.x = 0;
  for (const x of [-0.807, 0.807]) {
    dial(g, '#070708', x, 2.076, 0, 0.249, 0.045).rotation.x = 0;
    ring(g, '#575650', x, 2.097, 0, 0.22, 0.032).rotation.x = Math.PI / 2;
  }
  const medallion = group(g, 0, 1.216, 0.616);
  dial(medallion, black, 0, 0, 0, 0.498, 0.046);
  const arrow = group(medallion, 0, 0, 0.037);
  const accent = new T.MeshBasicMaterial({ color: yellow });
  box(arrow, accent, 0, 0.043, 0, 0.114, 0.45, 0.038, 0.016);
  for (const side of [-1, 1])
    box(arrow, accent, 0.103 * side, -0.139, 0, 0.115, 0.369, 0.038, 0.014).rotation.z = -side * 0.788;
  label(g, 'UGC LOCK', 0, 0.359, 0.623, 1.23, 0.235, '#0e0e10');
  for (const side of [-1, 1]) {
    for (let i = 0; i < 11; i++)
      box(g, '#424244', 1.43 * side, 0.505 + i * 0.103, -0.128, 0.014, 0.039, 0.305, 0.006);
  }
  const back = group(g, 0, 0.978, -0.522);
  back.rotation.y = Math.PI;
  label(back, 'UGC LOCK', 0, 0.08, 0.008, 1.59, 0.338, '#edff70');
  label(back, 'DROP  /  01', 0, -0.205, 0.008, 0.884, 0.146, '#e2e1d7');
  shadow(root, 0, 0, 0, 4.69, 2.99, 0.56);
  return (t: number) => {
    const rise = Math.min(t / 0.43, 1);
    const open = Math.max(0, (t - 0.43) / 0.57);
    shackle.position.y = 2.046 + 0.484 * rise * (2 - rise);
    shackle.rotation.y = -open * 1.26;
    arrow.position.y = -0.075 * Math.sin(t * Math.PI * 2);
  };
}
