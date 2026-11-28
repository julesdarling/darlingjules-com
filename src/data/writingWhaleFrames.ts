// Registered source crops and destinations, in source-cell pixels.
// Keep fractional offsets: the original 8 × 4 sheet has 221.75px cells.
// Body-only crops exclude the separate hearts and rays; overlapping rays are
// cleared in the prepared frame using WHALE_ACCENT_CUTOUTS below.
export const WHALE_CELL_SIZE = 221.75;
export const WHALE_FRAMES: readonly (readonly [number, number, number, number, number, number])[] = [
  [16, 82, 210, 98, 5.875, 81.825],
  [240, 94, 207, 95, 7.375, 84.825],
  [459, 101, 209, 95, 6.375, 84.825],
  [680, 109, 207, 94, 7.375, 85.825],
  [898, 119, 208, 88, 6.875, 91.825],
  [1118, 120, 211, 90, 5.375, 89.825],
  [1340, 129, 210, 85, 5.875, 94.825],
  [1561, 140, 209, 79, 6.375, 100.825],
  [11, 359, 214, 78, 3.875, 101.825],
  [234, 348, 209, 89, 6.375, 90.825],
  [456, 340, 210, 88, 5.875, 91.825],
  [677, 331, 208, 94, 6.875, 85.825],
  [896, 325, 212, 91, 4.875, 88.825],
  [1119, 315, 210, 96, 5.875, 83.825],
  [1340, 310, 210, 97, 5.875, 82.825],
  [1559, 306, 211, 92, 5.375, 87.825],
  [15, 518, 211, 91, 5.375, 88.825],
  [239, 531, 207, 92, 7.375, 87.825],
  [459, 538, 209, 94, 6.375, 85.825],
  [680, 548, 208, 91, 6.875, 88.825],
  [899, 558, 209, 89, 6.375, 90.825],
  [1120, 564, 209, 88, 6.375, 91.825],
  [1340, 569, 210, 86, 5.875, 93.825],
  [1559, 571, 212, 86, 4.875, 93.825],
  [11, 764, 215, 89, 3.375, 90.825],
  [235, 753, 210, 91, 5.875, 88.825],
  [456, 743, 209, 94, 6.375, 85.825],
  [676, 737, 212, 95, 4.875, 84.825],
  [896, 731, 212, 98, 4.875, 81.825],
  [1117, 733, 212, 92, 4.875, 87.825],
  [1338, 732, 212, 92, 4.875, 87.825],
  [1558, 724, 212, 96, 4.875, 83.825],
];

type WhaleAccentCutout = readonly [number, number, number, number];

// Source-space rectangles, keyed by zero-based pose. These contain no whale
// outline or facial pixels, including antialias edges (RGB below 224).
export const WHALE_ACCENT_CUTOUTS: Readonly<Partial<Record<number, readonly WhaleAccentCutout[]>>> = {
  11: [[705, 319, 16, 15], [695, 331, 19, 14]],
  12: [[1004, 289, 43, 37]],
  15: [[1585, 290, 20, 19], [1576, 304, 19, 16]],
  21: [[1278, 545, 22, 21]],
  29: [[1151, 719, 17, 17], [1140, 732, 19, 15]],
  30: [[1376, 716, 18, 20], [1363, 730, 19, 16]],
};
