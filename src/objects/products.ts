import * as T from 'three';
import {
  box,
  dial,
  ring,
  group,
  label,
  material,
  print,
  shadow,
  screw,
  ink,
  coal,
  orange,
  sand,
  grey,
} from './parts';

export function printer(g: T.Group) {
  box(g, coal, 0, 0.17, 0, 2.57, 0.27, 2.22, 0.13);
  box(g, '#e8e7e0', 0, 0.92, 0, 2.82, 1.54, 2.44, 0.2);
  box(g, '#63635e', 0, 1.44, 0, 2.825, 0.048, 2.442, 0.024);
  box(g, ink, 0, 1.698, 0.19, 2.49, 0.147, 0.294, 0.065);
  box(g, coal, 0, 1.76, 0.19, 2.28, 0.031, 0.104, 0.014);
  for (let i = 0; i < 20; i++) box(g, grey, 0, 1.69, -0.97 + i * 0.039, 1.83, 0.014, 0.016, 0.006);
  const feed = box(g, orange, 0.93, 1.69, 0.77, 0.42, 0.09, 0.32, 0.044);
  for (let i = 0; i < 3; i++)
    dial(g, [orange, ink, ink][i], -0.996 + i * 0.13, 1.09, 1.228, 0.034, 0.025);
  label(g, 'KassaPOS', -0.556, 0.636, 1.228, 1.09, 0.26);
  box(g, grey, 1.413, 1.13, -0.125, 0.013, 0.23, 1.3, 0);
  box(g, coal, 1.427, 1.13, -0.125, 0.017, 0.165, 1.17, 0);
  const receipt = group(g, 0, 1.73, 0.19);
  const sheet = print(512, 600, (c) => {
    c.fillStyle = '#fffef9';
    c.fillRect(0, 0, 512, 600);
    c.fillStyle = '#161714';
    c.font = 'bold 46px monospace';
    c.fillText('KassaPOS', 140, 68);
    c.font = '24px monospace';
    [
      'ORDER #041             08:24',
      '----------------------------',
      '2  Kopi Susu          44.000',
      '1  Roti Bakar         18.000',
      '----------------------------',
      'TOTAL                 62.000',
    ].forEach((s, i) => c.fillText(s, 49, 122 + i * 42));
    for (let i = 0; i < 90; i++) c.fillRect(73 + i * 4, 381, 1 + Math.sin(i * 2.7) * 1.8 + 1, 62);
    c.fillText('Terima kasih!', 157, 510);
  });
  sheet.side = T.FrontSide;
  sheet.depthWrite = true;
  const page = new T.PlaneGeometry(2, 2.38, 1, 36);
  const paper = new T.Mesh(page, sheet);
  const position = page.attributes.position;
  const reverse = new T.Mesh(page, new T.MeshStandardMaterial({ color: '#fffdf8', side: T.BackSide }));
  receipt.add(paper, reverse);
  shadow(g, 0, 0, 0, 4.8, 3.76, 0.65);
  return (t: number) => {
    // Reveal more of the receipt at a fixed print size as it bends out of the slot.
    const fraction = 0.62 + 0.38 * t;
    const radius = 2.75 - 0.52 * t;
    sheet.map!.repeat.y = fraction;
    sheet.map!.offset.y = 1 - fraction;
    for (let i = 0; i < position.count; i++) {
      const angle = (page.attributes.uv.getY(i) * fraction * 2.38) / radius;
      position.setY(i, radius * Math.sin(angle));
      position.setZ(i, radius * (Math.cos(angle) - 1));
    }
    position.needsUpdate = true;
    page.computeVertexNormals();
    page.computeBoundingSphere();
    feed.position.y = 1.69 - 0.034 * Math.sin(Math.PI * Math.min(1, t * 4));
  };
}

export function player(root: T.Group) {
  const g = group(root, 0, 1.26, 0);
  g.rotation.z = -0.09;
  const alu = material('#dedcd7', 0.32, 0.32);
  box(g, coal, 0, 0, -0.14, 3.46, 2.32, 0.79, 0.18);
  box(g, orange, 0, 0, 0.12, 3.53, 2.34, 0.62, 0.16);
  box(g, '#bc400a', 0, 0, 0.35, 3.51, 2.31, 0.09, 0.041);
  box(g, orange, -0.18, 0, 0.43, 3.03, 2.32, 0.19, 0.093);
  box(g, ink, -0.17, 0.102, 0.53, 2.75, 1.46, 0.12, 0.06);
  box(g, coal, -0.17, 0.102, 0.58, 2.56, 1.31, 0.1, 0.049);
  box(g, '#444343', -0.17, 0.109, 0.63, 2.33, 1.14, 0.04, 0.019);
  const spools = [-0.76, 0.42].map((x, i) => {
    const rotor = group(g, x, 0.12, 0.672);
    dial(rotor, ink, 0, 0, 0, i ? 0.392 : 0.47, 0.046);
    ring(rotor, '#676561', 0, 0, 0.02, i ? 0.39 : 0.47, 0.012);
    dial(rotor, sand, 0, 0, 0.029, 0.249, 0.038);
    dial(rotor, coal, 0, 0, 0.06, 0.157, 0.03);
    for (let a = 0; a < 6; a++) {
      const tooth = group(rotor);
      tooth.rotation.z = (Math.PI * a) / 3;
      box(tooth, sand, 0, 0.148, 0.076, 0.052, 0.067, 0.022, 0.008);
    }
    return rotor;
  });
  box(g, '#111315', -0.17, 0.12, 0.661, 0.24, 0.71, 0.024, 0.009);
  for (let i = 0; i < 10; i++)
    box(g, i === 6 ? orange : sand, -0.17, 0.39 - i * 0.06, 0.679, i % 3 ? 0.08 : 0.16, 0.018, 0.012, 0);
  label(g, 'VoxQueue', -0.997, -0.876, 0.535, 1.11, 0.267);
  label(g, 'STEREO   /   01', 0.675, -0.875, 0.535, 0.86, 0.14);
  for (let i = 0; i < 4; i++)
    box(g, i === 2 ? orange : alu, -0.92 + i * 0.505, 1.201, -0.068, 0.439, 0.184, 0.42, 0.04);
  for (let i = 0; i < 21; i++)
    box(g, '#402818', 1.552, 0.91 - i * 0.091, 0.43, 0.215, 0.033, 0.023, 0.011);
  for (const x of [-1.425, 1.084]) for (const y of [-0.482, 0.68]) screw(g, x, y, 0.602);
  dial(g, coal, 1.758, 0.603, 0, 0.18, 0.103).rotation.z = Math.PI / 2;
  shadow(root, 0, -0.08, 0, 4.34, 2.17, 0.49);
  return (t: number) => {
    spools.forEach((s) => (s.rotation.z = -5 * t));
    g.rotation.z = -0.09 + 0.22 * t;
  };
}

export function washer(g: T.Group) {
  const green = '#94bdac';
  box(g, '#506e64', 0, 0.13, 0, 2.53, 0.21, 1.97, 0.08);
  box(g, green, 0, 1.68, 0, 2.78, 3.15, 2.23, 0.15);
  box(g, '#b7d2c7', 0, 3.24, 0, 2.8, 0.14, 2.24, 0.067);
  box(g, '#e8ece7', 0, 2.83, 1.106, 2.61, 0.57, 0.145, 0.068);
  label(g, 'Tumpu', -0.864, 2.865, 1.184, 0.61, 0.159);
  box(g, '#838e88', -0.839, 2.699, 1.181, 0.69, 0.04, 0.028);
  dial(g, grey, 0, 2.84, 1.21, 0.222, 0.145);
  dial(g, sand, 0, 2.84, 1.289, 0.191, 0.043);
  box(g, ink, 0, 2.944, 1.314, 0.023, 0.123, 0.012);
  box(g, ink, 0.813, 2.834, 1.18, 0.73, 0.328, 0.049);
  label(g, '00:24', 0.814, 2.84, 1.214, 0.586, 0.244, '#b7efcf');
  const tub = group(g, 0, 1.37, 1.131);
  dial(tub, '#dce2dd', 0, 0, 0, 1.035, 0.119);
  ring(tub, ink, 0, 0, 0.061, 0.854, 0.105);
  dial(tub, '#253638', 0, 0, 0.103, 0.828, 0.06);
  ring(tub, '#547171', 0, 0, 0.145, 0.668, 0.039);
  for (let i = 0; i < 12; i++) {
    const line = group(tub);
    line.rotation.z = (i * Math.PI) / 6;
    box(line, '#425052', 0, 0.537, 0.153, 0.046, 0.139, 0.021);
  }
  for (let i = 0; i < 3; i++)
    box(
      tub,
      [sand, '#85b5ce', orange][i],
      -0.3 + i * 0.31,
      -0.273 + i * 0.135,
      0.172,
      0.536,
      0.28,
      0.11,
      0.052,
    ).rotation.z = i * 0.56;
  ring(g, '#e9e6df', 0, 1.37, 1.282, 0.959, 0.078);
  box(g, sand, 0.932, 1.37, 1.339, 0.134, 0.41, 0.097, 0.045);
  shadow(g, 0, 0, 0, 4.7, 3.9, 0.62);
  return (t: number) => {
    tub.rotation.z = -5 * t;
  };
}

export function cards(g: T.Group) {
  const layers = ['#2c2927', '#f5c050', '#4c56d9'].map((c, i) => {
    const card = group(g, 0, 1.48, i * 0.097);
    box(card, c, 0, 0, 0, 3.48, 2.16, 0.095, 0.047);
    label(card, 'FoundMe', -0.828, 0.68, 0.056, 1.25, 0.318, '#fff');
    label(card, 'RF', 1.189, -0.628, 0.056, 0.569, 0.46, '#fff');
    for (let j = 0; j < 3; j++) {
      box(
        card,
        '#dadbff',
        -0.962 - j * 0.12,
        -0.265 - j * 0.164,
        0.048,
        0.992 - j * 0.241,
        0.067,
        0.008,
        0,
      );
    }
    for (let j = 1; j < 5; j++) {
      const arc = new T.Mesh(new T.TorusGeometry(0.08 * j, 0.017, 6, 24, 1.6), material(sand));
      arc.position.set(1.051, 0.627, 0.066);
      arc.rotation.z = -0.8;
      card.add(arc);
    }
    return card;
  });
  shadow(g, 0, 0, 0, 4.46, 1.38, 0.39);
  return (t: number) => {
    layers.forEach((c, i) => {
      c.rotation.z = 0.35 - i * 0.218 + (1 - i) * t * 0.29;
      c.position.x = (i - 1) * (0.1 + t * 0.23);
    });
  };
}

export function board(g: T.Group) {
  box(g, '#393b3a', 0, 1.48, 0, 3.96, 2.73, 0.32, 0.156);
  box(g, '#ecebe5', 0, 1.48, 0.094, 3.85, 2.62, 0.239, 0.119);
  label(g, 'Kanso', -1.299, 2.479, 0.216, 0.732, 0.235);
  const cards: T.Group[] = [];
  for (let i = 0; i < 3; i++) {
    const x = (i - 1) * 1.192;
    box(g, '#c8c8be', x, 1.292, 0.219, 1.099, 1.837, 0.073, 0.036);
    box(g, ink, x - 0.157, 2.036, 0.257, 0.56, 0.084, 0.011, 0.004);
    for (let j = 0; j < [2, 1, 3][i]; j++) {
      const card = group(g, x, 1.675 - j * 0.49, 0.32);
      box(card, j === 1 && i === 0 ? orange : '#fffef5', 0, 0, 0, 0.949, 0.411, 0.109, 0.049);
      box(card, ink, -0.072, 0.069, 0.056, 0.606, 0.055, 0.01, 0);
      box(card, '#a6a59d', -0.151, -0.063, 0.056, 0.469, 0.04, 0.01, 0);
      dial(card, ['#6175ba', '#f8b83f', '#669990'][i], 0.308, -0.061, 0.064, 0.071, 0.018);
      cards.push(card);
    }
  }
  for (let i = 0; i < 3; i++)
    dial(g, [grey, grey, orange][i], 1.28 + 0.162 * i, 2.49, 0.22, 0.055, 0.012);
  shadow(g, 0, 0, 0, 4.63, 1.69, 0.46);
  return (t: number) => {
    const c = cards[1];
    c.position.x = -1.192 * (1 - t);
    c.position.z = 0.32 + Math.sin(t * Math.PI) * 0.67;
    c.rotation.z = Math.sin(t * Math.PI) * 0.16;
  };
}

export function calculator(root: T.Group) {
  const g = group(root, 0, 1.65, 0);
  g.rotation.z = 0.105;
  box(g, '#353b51', 0, 0, 0, 2.479, 3.31, 0.481, 0.184);
  box(g, '#575f7b', 0, 0, 0.118, 2.478, 3.299, 0.331, 0.159);
  box(g, ink, 0, 1.05, 0.291, 2.131, 0.749, 0.111, 0.052);
  box(g, '#bec7ac', 0, 1.05, 0.353, 1.95, 0.594, 0.045);
  const sequence = [15, 9, 8, 5, 13, 14]; // + 2 1 5 00 =
  const screens = ['128.500', '128.500 +', '2', '21', '215', '21.500', '150.000'].map((text) =>
    label(g, text, 0.054, 1.046, 0.386, 1.673, 0.49),
  );
  const buttons = ['7', '8', '9', '÷', '4', '5', '6', '×', '1', '2', '3', '−', '0', '00', '=', '+'].map(
    (s, i) => {
      const button = group(g, -0.775 + (i % 4) * 0.515, 0.341 - Math.floor(i / 4) * 0.508, 0.316);
      box(
        button,
        i === 14 ? orange : i % 4 === 3 ? '#a0a7bd' : sand,
        0,
        0,
        0,
        0.449,
        0.434,
        0.206,
        0.06,
      );
      label(button, s, 0, 0, 0.109, 0.331, 0.26);
      return button;
    },
  );
  shadow(root, 0, -0.097, 0, 4.18, 1.9, 0.5);
  return (t: number) => {
    const frame = t * sequence.length;
    const pressed = sequence[Math.floor(frame)];
    const depth = Math.sin(Math.PI * (frame % 1)) ** 2;
    buttons.forEach((b, i) => (b.position.z = 0.316 - (i === pressed ? 0.11 * depth : 0)));
    screens.forEach((s, i) => (s.visible = i === Math.round(frame)));
  };
}

export function books(g: T.Group) {
  const stack = ['#345b4a', '#ddd0b9', '#f17942'].map((color, i) => {
    const book = group(g, 0, 0.415 + i * 0.777, 0);
    box(book, '#f1eee5', 0.06, 0, 0, 3.01, 0.615, 2.236, 0.04);
    for (let j = 0; j < 9; j++)
      box(book, '#c6bfab', 1.565, -0.237 + j * 0.06, 0, 0.013, 0.012, 2.187, 0);
    box(book, color, 0, 0, 1.13, 3.308, 0.769, 0.218, 0.097);
    for (const y of [-0.346, 0.346]) box(book, color, 0, y, 0, 3.289, 0.084, 2.39, 0.037);
    label(
      book,
      ['DML     Fundamentals', 'DML     Practice', 'DML     Assessment'][i],
      -0.218,
      0,
      1.247,
      2.293,
      0.267,
      i === 1 ? ink : '#fff2db',
    );
    label(book, '0' + (i + 1), 1.289, 0, 1.247, 0.297, 0.236, i === 1 ? ink : '#fff2db');
    return book;
  });
  shadow(g, 0, 0, 0, 5.47, 4.18, 0.66);
  return (t: number) => {
    stack.forEach((b, i) => {
      b.rotation.y = [0.08, -0.24, 0.17][i] + t * (i - 1) * 0.51;
      b.position.y = 0.415 + i * (0.777 + t * 0.312);
    });
  };
}
