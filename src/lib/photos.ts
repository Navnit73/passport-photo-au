export type PhotoKey =
  | "woman"
  | "man"
  | "senior"
  | "hijab"
  | "studio"
  | "teenBoy"
  | "teenGirl"
  | "outdoor"
  | "baby"
  | "child";

export type DemoPhoto = {
  src: string;
  width: number;
  height: number;
  alt: string;
};

/**
 * Demo portraits used in illustrations and before/after mock-ups only.
 * They are not customer photos. Credits are listed in README.md.
 */
export const demoPhotos: Record<PhotoKey, DemoPhoto> = {
  woman: {
    src: "/photos/portrait-woman.webp",
    width: 900,
    height: 900,
    alt: "Demo portrait of an adult woman used to illustrate an Australian passport photo crop",
  },
  man: {
    src: "/photos/portrait-man.webp",
    width: 900,
    height: 900,
    alt: "Demo portrait of an adult man used to illustrate an Australian passport photo crop",
  },
  senior: {
    src: "/photos/portrait-senior.webp",
    width: 900,
    height: 900,
    alt: "Demo portrait of an older adult used to illustrate an Australian passport photo crop",
  },
  hijab: {
    src: "/photos/portrait-hijab.webp",
    width: 900,
    height: 900,
    alt: "Demo portrait of a woman wearing a head covering used to illustrate an Australian passport photo",
  },
  studio: {
    src: "/photos/portrait-studio.webp",
    width: 900,
    height: 900,
    alt: "Demo studio portrait used to illustrate an Australian passport photo result",
  },
  teenBoy: {
    src: "/photos/portrait-teen-boy.webp",
    width: 900,
    height: 900,
    alt: "Demo portrait of a teenager used to illustrate a child passport photo",
  },
  teenGirl: {
    src: "/photos/portrait-teen-girl.webp",
    width: 900,
    height: 900,
    alt: "Demo portrait of a teenager used to illustrate a child passport photo",
  },
  outdoor: {
    src: "/photos/portrait-outdoor.webp",
    width: 900,
    height: 900,
    alt: "Demo casual portrait used to show what a non-compliant background looks like",
  },
  baby: {
    src: "/photos/portrait-baby.webp",
    width: 840,
    height: 1050,
    alt: "Demo photo of a baby used to illustrate an infant passport photo",
  },
  child: {
    src: "/photos/portrait-child.webp",
    width: 840,
    height: 1050,
    alt: "Demo photo of a young child used to illustrate a child passport photo",
  },
};

export const sampleBefore = {
  src: "/photos/sample-before.webp",
  width: 1024,
  height: 1024,
  alt: "Original demo portrait before processing",
} as const;

export const sampleAfter = {
  src: "/photos/sample-after.webp",
  width: 413,
  height: 531,
  alt: "Processed demo passport photo with a plain light background and 35 by 45 millimetre crop",
} as const;
