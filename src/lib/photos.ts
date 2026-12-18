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
  | "child"
  | "icao"
  | "uk";

export type DemoPhoto = {
  src: string;
  width: number;
  height: number;
  alt: string;
  /** Labelled diagram: show whole instead of cropping to fill. */
  contain?: boolean;
};

/**
 * Demo portraits used in illustrations and before/after mock-ups only.
 * They are not customer photos. Credits are listed in README.md.
 */
export const demoPhotos: Record<PhotoKey, DemoPhoto> = {
  icao: {
    src: "/photos/icao-standard-photograph/icao-standard-photograph-hero-image.webp",
    width: 1240,
    height: 1268,
    alt: "ICAO 35 by 45 mm passport photo diagram showing 31.5 to 36 mm head height and 22.5 to 29.2 mm eye line, marked as meeting requirements",
    contain: true,
  },
  uk: {
    src: "/photos/uk-passport-photo-requirements-tool/uk-passport-photo-checker-hero.webp",
    width: 1254,
    height: 1254,
    alt: "UK 35 by 45 mm passport photo diagram showing 28.8 to 34.2 mm head height and 22.5 to 29.2 mm eye line, marked as meeting requirements",
    contain: true,
  },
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
  src: "/photos/au-passport-photo-before.webp",
  width: 1254,
  height: 1254,
  alt: "Original demo portrait on a white background before processing",
} as const;

export const sampleAfter = {
  src: "/photos/au-passport-photo-after.webp",
  width: 1026,
  height: 1040,
  alt: "Processed Australian passport photo cropped to 35 by 45 mm, annotated with a 31.5 to 36 mm head height and 22.5 to 29.2 mm eye line, marked as meeting requirements",
} as const;
