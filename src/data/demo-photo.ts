import type { PhotoData } from "@/types/resume";

const publicBasePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const DEMO_PHOTO: PhotoData = {
  dataUrl: `${publicBasePath}/images/demo-professional-headshot.png`,
  fileName: "demo-professional-headshot.png",
  mimeType: "image/png",
  size: 1_781_193,
  positionX: 50,
  positionY: 42,
  zoom: 1,
};
