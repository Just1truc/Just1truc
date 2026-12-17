/** The site's voxel colour ramp (sun → ember → magenta → violet → blue); mirrors --color-v1..v6. */
export const RAMP: readonly [number, number, number][] = [
  [255, 228, 92],
  [255, 172, 46],
  [255, 106, 44],
  [255, 46, 99],
  [162, 89, 255],
  [77, 124, 255],
];

/** Colour at t ∈ [0, 1] along the ramp, as an [r, g, b] triple. */
export function rampAt(t: number): [number, number, number] {
  const s = Math.min(0.999, Math.max(0, t)) * (RAMP.length - 1);
  const i = Math.floor(s);
  const f = s - i;
  const a = RAMP[i];
  const b = RAMP[i + 1];
  return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, a[2] + (b[2] - a[2]) * f];
}

export const rampCss = (t: number) => `rgb(${rampAt(t).map(Math.round).join(' ')})`;
