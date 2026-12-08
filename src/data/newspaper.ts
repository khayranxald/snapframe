// 📍 src/data/newspaper.ts

export interface NewspaperCaption {
  afterSlot: number;
  variant: "banner" | "label";
  title: string;
  text?: string;
}

export interface NewspaperSheetConfig {
  slots: number;
  left: number;
  top: number;
  rotation: number;
  volume: string;
  captions: NewspaperCaption[];
  closingText: string;
}

export interface NewspaperConfig {
  canvas: { width: number; height: number };
  masthead: string;
  edition: string;
  headlineTop: string;
  headlineMain: string;
  footer: string;
  photoAspect: string;
  photoObjectPosition: string;
  sheets: NewspaperSheetConfig[];
}

export const MOMENTS_NEWSPAPER: NewspaperConfig = {
  canvas: { width: 1080, height: 1920 },
  masthead: "Moments Group",
  edition: "Special Edition",
  headlineTop: "Capture your",
  headlineMain: "Story Today",
  footer: "Photobooth ✱ Moments Studio ✱ Newspaper",
  photoAspect: "4 / 3",
  photoObjectPosition: "center 35%",
  sheets: [
    {
      slots: 2,
      left: 36,
      top: 120,
      rotation: -2.2,
      volume: "Vol. 19, No. 4",
      captions: [
        {
          afterSlot: 1,
          variant: "banner",
          title: "Capture your story today, and let every moment become a memory worth keeping.",
        },
      ],
      closingText: "Capturing a photo is not just about taking a picture. It is about preserving a story, a story of connection, happiness, and life itself. Each photo becomes a chapter that you can revisit whenever you want.",
    },
    {
      slots: 2,
      left: 524,
      top: 400,
      rotation: 3.2,
      volume: "Vol. 19, No. 5",
      captions: [
        {
          afterSlot: 1,
          variant: "label",
          title: "Write your own story",
          text: "Every day holds moments that will never happen the same way again. When you capture a photo, you are saving a piece of your story.",
        },
      ],
      closingText: "Time moves quickly. What feels ordinary today can become something deeply meaningful tomorrow. A photo has the power to pause time, to hold emotions, and to remind us of who we were.",
    },
  ],
};

export function getNewspaperPhotoCount(config: NewspaperConfig = MOMENTS_NEWSPAPER): number {
  return config.sheets.reduce((sum, sheet) => sum + sheet.slots, 0);
}
