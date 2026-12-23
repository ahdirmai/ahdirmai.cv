import * as T from 'three';
import {
  box,
  cable,
  dial,
  group,
  label,
  material,
  panel,
  print,
  shadow,
  ink,
  coal,
  orange,
  sand,
  grey,
} from './parts';

function phosphor() {
  return print(768, 576, (ctx) => {
    ctx.beginPath();
    ctx.roundRect(0, 0, 768, 576, 66);
    ctx.clip();
    const glass = ctx.createLinearGradient(240, 0, 500, 576);
    glass.addColorStop(0, '#3b4141');
    glass.addColorStop(0.41, '#191c1d');
    glass.addColorStop(1, '#101315');
    ctx.fillStyle = glass;
    ctx.fillRect(0, 0, 768, 576);
    const glow = ctx.createRadialGradient(384, 280, 20, 384, 280, 330);
    glow.addColorStop(0, '#fc642216');
    glow.addColorStop(1, '#fc642200');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, 768, 576);
    ctx.shadowColor = '#ff5700';
    ctx.shadowBlur = 22;
    ctx.fillStyle = '#ff7831';
    const face = [
      '  ##      ##  ',
      '  ##      ##  ',
      '  ##      ##  ',
      '  ##      ##  ',
      '              ',
      '##          ##',
      ' ##        ## ',
      '  ##      ##  ',
      '    ######    ',
    ];
    face.forEach((row, j) =>
      [...row].forEach((pixel, i) => {
        if (pixel === '#') ctx.fillRect(174 + i * 30, 156 + j * 30, 30, 30);
      }),
    );
    ctx.shadowBlur = 0;
    ctx.fillStyle = '#0003';
    for (let i = 0; i < 576; i += 5) ctx.fillRect(0, i, 768, 1.5);
    ctx.fillStyle = '#ffffff09';
    ctx.beginPath();
    ctx.ellipse(110, 39, 330, 70, -0.33, 0, Math.PI * 2);
    ctx.fill();
  });
}

export function computer(root: T.Group, banner?: HTMLImageElement) {
  const g = group(root, -0.1, 0, -0.38);
  const warm = '#d5d1c4',
    lip = '#b7b3a6';
  // The case has separate front and back shells, a recessed neck and a foot.
  box(g, '#918f85', 0, 0.09, 0, 2.47, 0.16, 1.78, 0.075);
  box(g, warm, 0, 0.22, 0, 2.63, 0.24, 1.94, 0.08);
  box(g, '#a19f96', 0, 0.34, 0, 2.48, 0.12, 1.77, 0.04);
  box(g, '#cdc9bd', 0, 1.6, -0.27, 2.85, 2.5, 1.83, 0.165);
  box(g, '#797973', 0, 1.6, 0.6, 2.84, 2.48, 0.085, 0.032);
  box(g, sand, 0, 1.6, 0.91, 2.91, 2.54, 0.57, 0.135);
  for (const side of [-1, 1]) {
    const vents = group(g, side * 1.425, 0, 0);
    vents.rotation.y = (side * Math.PI) / 2;
    for (let i = 0; i < 13; i++) {
      box(vents, '#797871', -0.35 + i * 0.093, 2.41, 0, 0.045, 0.5, 0.013, 0.006);
      box(vents, '#565650', -0.35 + i * 0.093, 2.42, 0.008, 0.026, 0.464, 0.005, 0);
      box(vents, '#767570', -0.35 + i * 0.093, 0.66, 0, 0.041, 0.28, 0.012, 0);
    }
    for (let i = 0; i < 14; i++)
      box(g, '#818179', side * (0.08 + i * 0.08), 2.851, -0.77, 0.037, 0.006, 0.52, 0);
  }
  box(g, lip, 0, 1.78, 1.172, 2.54, 1.88, 0.138, 0.066);
  box(g, '#78776e', 0, 1.78, 1.209, 2.45, 1.8, 0.102, 0.05);
  box(g, ink, 0, 1.78, 1.236, 2.38, 1.73, 0.135, 0.067);
  box(g, coal, 0, 1.78, 1.235, 2.31, 1.69, 0.18, 0.09);
  const smile = panel(g, phosphor(), 0, 1.78, 1.328, 2.285, 1.675);
  const identity =
    banner &&
    panel(
      g,
      print(768, 576, (ctx) => {
        ctx.beginPath();
        ctx.roundRect(0, 0, 768, 576, 66);
        ctx.clip();
        ctx.fillStyle = '#f1efe7';
        ctx.fillRect(0, 0, 768, 576);
        ctx.drawImage(banner, 24, 99, 720, 378);
      }),
      0,
      1.78,
      1.328,
      2.285,
      1.675,
    );
  // The brand is printed on the bezel, independent of the active screen.
  box(g, lip, 0.61, 0.64, 1.197, 1.19, 0.115, 0.018, 0.009);
  box(g, coal, 0.61, 0.64, 1.211, 1.13, 0.067, 0.016, 0.008);
  box(g, grey, 1.09, 0.526, 1.2, 0.18, 0.058, 0.04, 0.01);
  dial(g, ink, -0.13, 0.64, 1.2, 0.047, 0.019);
  dial(g, new T.MeshBasicMaterial({ color: '#ff762e' }), -0.13, 0.64, 1.215, 0.032, 0.018);
  if (banner) {
    const badge = print(1104, 398, (ctx) => ctx.drawImage(banner, -63, -97));
    badge.premultipliedAlpha = true;
    badge.blending = T.MultiplyBlending;
    panel(g, badge, -0.84, 0.63, 1.208, 0.74, 0.266);
  } else {
    label(g, 'ahdirmai.id', -0.84, 0.63, 1.208, 0.64, 0.14);
  }
  const rear = group(g, 0, 0, -1.186);
  rear.rotation.y = Math.PI;
  for (let i = 0; i < 10; i++) box(rear, '#686861', 0, 1.15 + i * 0.11, 0, 1.78, 0.04, 0.014, 0);
  box(rear, ink, 0, 0.65, 0, 1.05, 0.24, 0.02);
  label(rear, 'AHDIRMAI.ID   /   SINCE 2022', 0, 2.42, 0.01, 1.88, 0.16);
  // Mechanical keyboard with distinct key widths, inset switch plate and cable.
  const kb = group(g, -0.12, 0.15, 2.07);
  kb.rotation.x = 0.09;
  box(kb, lip, 0, -0.03, 0, 2.92, 0.16, 1.08, 0.064);
  box(kb, sand, 0, 0.02, 0, 2.96, 0.145, 1.12, 0.061);
  box(kb, '#696861', 0, 0.09, 0, 2.81, 0.026, 0.946, 0.012);
  const rows = [
    [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2],
    [1.5, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1.5],
    [1.75, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2.25],
    [2.25, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2.75],
    [1.3, 1.3, 1.3, 6.1, 1, 1, 1, 1, 1],
  ];
  rows.forEach((row, j) => {
    let x = -1.38;
    row.forEach((units, i) => {
      const w = units * 0.184,
        z = (j - 2) * 0.18;
      const key =
        (i === 0 && j === 0) || (j === 2 && i === row.length - 1)
          ? orange
          : units > 1 && units < 5
            ? '#aba89e'
            : sand;
      box(kb, key, x + w / 2, 0.163, z, w - 0.019, 0.127, 0.161, 0.023);
      if (units === 1 && j !== 4)
        box(kb, '#87877f', x + w / 2 - 0.023, 0.227, z - 0.023, 0.028, 0.002, 0.014, 0);
      x += w;
    });
  });
  cable(
    g,
    '#aca89c',
    [
      [-0.89, 0.3, 0.88],
      [-1.1, 0.12, 1.24],
      [-0.78, 0.102, 1.54],
    ],
    0.03,
  );
  cable(
    g,
    '#a6a398',
    [
      [1.32, 0.48, -0.63],
      [2.08, 0.07, -0.49],
      [2.38, 0.067, 0.04],
      [1.89, 0.064, 0.82],
      [1.78, 0.085, 1.56],
    ],
    0.029,
  );
  const mouse = group(g, 1.8, 0.132, 1.82);
  mouse.rotation.y = -0.1;
  box(mouse, lip, 0, -0.033, 0, 0.52, 0.18, 0.76, 0.089);
  box(mouse, sand, 0, 0.03, 0, 0.54, 0.235, 0.78, 0.115);
  box(mouse, material(warm), 0, 0.139, -0.131, 0.399, 0.045, 0.298, 0.022);
  box(mouse, '#9b9b94', 0, 0.16, -0.14, 0.012, 0.01, 0.242, 0);
  shadow(g, 0, 0.001, 0.06, 4.9, 3.87, 0.65);
  shadow(g, -0.1, 0.002, 2.12, 3.72, 1.55, 0.68);
  shadow(g, 1.8, 0.002, 1.88, 1.02, 1.31, 0.55);
  return (t: number, showBrand = false) => {
    if (identity) {
      smile.visible = !showBrand;
      identity.visible = showBrand;
    }
    kb.position.z = 2.07 + t * 0.08;
  };
}
