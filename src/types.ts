export interface HeightData {
  height_raw: number;
  scale: number;
}

export type HeightResult =
  | { success: true; data: HeightData }
  | { success: false; error: string };
