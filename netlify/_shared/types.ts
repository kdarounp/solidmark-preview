export type PreviewTarget = "cabinets" | "walls";

export type PreviewRequest = {
  target: PreviewTarget;
  imageBase64: string;   // data URL
  colorName: string;
  colorHex: string;      // #RRGGBB
  finish?: "matte" | "eggshell" | "satin" | "semi-gloss";
  strength?: number;
};

export type PreviewResponse = {
  outputBase64: string;  // data URL
};
