// Byte-mode QR, version 5-L: one block, 108 data and 26 parity bytes.
// All operations run in the browser; no service generates these images.
export function qrImage(text) {
  const bytes = new TextEncoder().encode(text);
  if (bytes.length > 106) throw new RangeError('QR link exceeds 106 bytes. Use the reference ID.');
  const bits = [];
  const append = (value, length) => {
    for (let bit = length - 1; bit >= 0; bit--) bits.push((value >>> bit) & 1);
  };
  append(4, 4);
  append(bytes.length, 8);
  bytes.forEach(value => append(value, 8));
  append(0, Math.min(4, 864 - bits.length));
  while (bits.length % 8) bits.push(0);
  const data = Array.from({length: bits.length / 8}, (_, index) =>
    bits.slice(index * 8, index * 8 + 8).reduce((value, bit) => value * 2 + bit, 0));
  for (let pad = 0; data.length < 108; pad++) data.push(pad % 2 ? 17 : 236);

  const multiply = (left, right) => {
    let value = 0;
    while (right) {
      if (right & 1) value ^= left;
      left = (left << 1) ^ (left & 128 ? 285 : 0);
      right >>>= 1;
    }
    return value;
  };
  let generator = [1], power = 1;
  for (let degree = 0; degree < 26; degree++) {
    const next = Array(generator.length + 1).fill(0);
    generator.forEach((value, index) => {
      next[index] ^= value;
      next[index + 1] ^= multiply(value, power);
    });
    generator = next;
    power = multiply(power, 2);
  }
  const parity = Array(26).fill(0);
  for (const value of data) {
    const lead = value ^ parity.shift();
    parity.push(0);
    parity.forEach((_, index) => { parity[index] ^= multiply(generator[index + 1], lead); });
  }
  const payload = [...data, ...parity].flatMap(value =>
    Array.from({length: 8}, (_, bit) => (value >>> (7 - bit)) & 1));
  const size = 37;
  const cells = Array.from({length: size}, () => Array(size).fill(null));
  const mark = (x, y, value) => {
    if (x >= 0 && y >= 0 && x < size && y < size) cells[y][x] = value;
  };
  for (const [x, y] of [[0, 0], [size - 7, 0], [0, size - 7]]) {
    for (let dy = -1; dy < 8; dy++) for (let dx = -1; dx < 8; dx++) {
      const inside = dx >= 0 && dy >= 0 && dx <= 6 && dy <= 6;
      const edge = dx === 0 || dy === 0 || dx === 6 || dy === 6;
      const centre = dx >= 2 && dx <= 4 && dy >= 2 && dy <= 4;
      mark(x + dx, y + dy, Number(inside && (edge || centre)));
    }
  }
  for (let position = 8; position < size - 8; position++) {
    mark(position, 6, 1 - position % 2);
    mark(6, position, 1 - position % 2);
  }
  for (let y = -2; y <= 2; y++) for (let x = -2; x <= 2; x++) {
    mark(30 + x, 30 + y, Number(Math.max(Math.abs(x), Math.abs(y)) !== 1));
  }
  const first = [[8,0],[8,1],[8,2],[8,3],[8,4],[8,5],[8,7],[8,8],[7,8],[5,8],[4,8],[3,8],[2,8],[1,8],[0,8]];
  const second = Array.from({length:15}, (_, index) => index < 8 ? [size - 1 - index, 8] : [8, size - 15 + index]);
  let checksum = 8 << 10;
  for (let bit = 14; bit >= 10; bit--) if ((checksum >>> bit) & 1) checksum ^= 0x537 << (bit - 10);
  const format = ((8 << 10) | checksum) ^ 0x5412;
  first.forEach((position, index) => {
    mark(...position, (format >>> index) & 1);
    mark(...second[index], (format >>> index) & 1);
  });
  mark(8, size - 8, 1);
  let cursor = 0, upward = true;
  for (let right = size - 1; right > 0; right -= 2) {
    if (right === 6) right--;
    for (let step = 0; step < size; step++) {
      const y = upward ? size - 1 - step : step;
      for (let offset = 0; offset < 2; offset++) {
        const x = right - offset;
        if (cells[y][x] === null) cells[y][x] = (payload[cursor++] || 0) ^ Number((x + y) % 2 === 0);
      }
    }
    upward = !upward;
  }
  const path = cells.flatMap((row, y) => row.flatMap((value, x) =>
    value ? [`M${x + 4} ${y + 4}h1v1h-1z`] : [])).join('');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 45 45" shape-rendering="crispEdges"><rect width="45" height="45" fill="white"/><path d="${path}" fill="#102f2d"/></svg>`;
  return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
}
