import type { LandingPage } from "@/content/types";
import { SOURCE } from "@/content/sources";

/**
 * Heading map (same JSON shape as before, no new fields):
 *   H1 = h1 / hero.h1            one per page, compact keyword first
 *   H2 = tool.heading, useCase.heading, unique.heading, trust.heading,
 *        final.heading, "how" + "faq" section titles (rendered by the section components)
 *   H3 = bullets[].title, how[].title, unique.items[].title, faqs[].question
 *
 * Compact Keyword rule used on every page:
 *   one page = one specific, ready-to-use query (tool + modifier + country),
 *   with the tool above the fold and every section pushing toward "upload".
 *
 * Page ownership (no two pages target the same query):
 *   australian-passport-photo-checker  -> "australian passport photo checker"
 */
export const passportPages: LandingPage[] = [
  /* ------------------------------------------------------------------ */
  {
    slug: "australian-passport-photo-checker",
    cluster: "passport",
    primaryKeyword: "australian passport photo checker",
    h1: "Australian Passport Photo Checker: Upload, Test and Fix",
    metaTitle: "Australian Passport Photo Checker | Upload, Test & Fix",
    metaDescription:
      "Upload your Australian passport photo and see measured size, head height, eye line and background results. Get a corrected 35 × 45 mm crop if it passes.",
    ogKicker: "Passport photo checker",
    motif: "halftone",
    sections: ["tool", "unique", "specs", "how", "useCase", "trust", "faq", "related", "final"],
    hero: {
      variant: "blueprint",
      eyebrow: "Checker + fixer",
      h1: "Australian Passport Photo Checker: Upload, Test and Fix",
      subheading:
        "Upload the photo you already have. See how the AU engine measures its size, head height, eye line and background, then download a corrected crop if it passes.",
      ctaLabel: "Check my photo",
      photo: "man",
      chips: [
        { label: "Output", value: "{pixels}" },
        { label: "Head height", value: "{head}" },
        { label: "Checks", value: "7 automatic" },
      ],
    },
    tool: {
      variant: "editorial",
      heading: "Check your Australian passport photo now",
      subheading:
        "This checker runs the same engine that builds the compliant crop, so the report uses real processing metrics rather than a mock score.",
      ctaLabel: "Check and fix my photo",
    },
    useCase: {
      variant: "cards",
      eyebrow: "Who uses this checker",
      heading: "Use it on the photo already in your camera roll",
      body:
        "Run it when you have a photo and want to know whether its dimensions, head placement and background are close enough before you start an application. It also helps you pick the stronger of two portraits.",
      documentName: "Australian passport",
      authority: "Australian Passport Office (DFAT)",
      authorityUrl: SOURCE.passportPhotos.url,
      audience: [
        "Applicants reusing an existing portrait",
        "Parents comparing several photos of a child",
        "Anyone whose previous upload was queried",
      ],
      bullets: [
        {
          title: "Real metrics, not a star rating",
          text: "The report uses the head-height, eye-position, top-margin and background fields the AU engine returns.",
        },
        {
          title: "Corrected file if it passes",
          text: "If the engine succeeds you get the 413 × 531 px JPEG and the 4 × 6 sheet in the same flow.",
        },
        {
          title: "Manual checks are listed, not faked",
          text: "Expression, glasses, lighting quality and photo age are outside the returned metrics, so they appear as manual checks.",
        },
      ],
      caveat:
        "A successful check is not an acceptance decision. Do not use background editing or retouching for an Australian passport photo; the Passport Office requires a plain background and no editing. Check the photo's age and image quality yourself.",
    },
    specsVariant: "table",
    howVariant: "timeline",
    how: [
      {
        title: "Upload your current photo",
        text: "Pick a photo from your device. If the face is tiny or turned away, choose a stronger source first.",
      },
      {
        title: "Read the measured checks",
        text: "Head height, eye line, top margin, size and format are compared with the live AU spec. Background correction is flagged clearly.",
      },
      {
        title: "Fix the source or download the result",
        text: "If a check is off, retake with more headroom or a flatter background. If it passes, download the corrected JPEG or print sheet.",
      },
    ],
    trust: {
      variant: "statement",
      eyebrow: "How we report",
      heading: "A checker that says what it cannot measure",
      guaranteeTitle: "Transparent results",
      guaranteeText:
        "We report the values the engine returns. We do not invent a pass percentage or turn an unmeasured facial check into a green tick. Anything outside target is shown as something to review.",
      privacyText:
        "Nothing is uploaded until you choose a photo. Processing is server-side, there is no account, and the provider holds the result link for the download only.",
      acceptanceText:
        "The checker finds technical problems early. It cannot guarantee that an officer will accept the expression, lighting, print or likeness, so those stay manual checks.",
    },
    faqVariant: "cards",
    faqs: [
      {
        question: "Is the Australian passport photo checker free?",
        answer:
          "The price for your country, in your local currency, is shown on the preview page after your photo is processed, before you download anything. There is no account or subscription.",
      },
      {
        question: "What does the passport photo checker measure?",
        answer:
          "Output dimensions, head height as a percentage of the image, eye-line position, top margin, background status, file size and file format, all from the live AU spec and the engine's result.",
      },
      {
        question: "Why does the checker mark my background as corrected?",
        answer:
          "When the engine does not detect a plain background it normalises it. The Passport Office does not permit background removal or replacement, so retake against a plain wall rather than relying on the corrected result.",
      },
      {
        question: "Can I check a baby or child passport photo?",
        answer:
          "Yes, if the face is visible and front-on. For children under three the Passport Office accepts an open mouth, but no other person or object can appear in the photo.",
      },
    ],
    unique: {
      kind: "checklist",
      eyebrow: "Before you press check",
      heading: "Four things your photo needs for an accurate check",
      intro:
        "Processing is automatic, but its accuracy depends on the source photo. A quick pass over these points saves a wasted attempt.",
      items: [
        {
          title: "The whole face in frame",
          text: "Include the full head, both edges of the face and the chin, plus space above the crown. Do not crop a selfie at the forehead.",
          tone: "good",
        },
        {
          title: "A plain, light background",
          text: "A wall is ideal. Doorways, plants, shadows and other people all work against the check.",
          tone: "good",
        },
        {
          title: "Even light, no flash",
          text: "Face a window or use soft front lighting. Turn off flash so there is no shine on the forehead or glasses.",
          tone: "good",
        },
        {
          title: "No beauty filters",
          text: "Skin smoothing and face reshaping can fail a biometric likeness check and are not compliant for an Australian passport photo.",
          tone: "warning",
        },
      ],
      aside: {
        title: "What the checker will not tell you",
        text: "The result does not grade your expression, whether your eyes are open, glasses, the photo's age or final print quality. Confirm these against the official guide before you lodge.",
        bullets: [
          "Eyes open and mouth closed for applicants over three",
          "No retouching, including background replacement",
          "Photo taken within the last six months",
        ],
      },
    },
    final: {
      variant: "split",
      eyebrow: "Check before you lodge",
      heading: "See what the AU engine measures in your photo",
      body:
        "Upload a current portrait, read the actual checks and fix the source before you send it with a passport application.",
      ctaLabel: "Check my photo",
    },
    related: [
      "australian-passport-photo-size",
      "passport-photo-background-remover-australia",
      "passport-photo-checker",
    ],
    sources: [SOURCE.passportPhotos, SOURCE.passportGuidelines],
    evidence: [
      { query: "australian passport photo checker", clicks: 18, impressions: 132, position: 11.23 },
      { query: "passport photo checker australia", clicks: 11, impressions: 49, position: 6.53 },
      { query: "australia passport photo checker", clicks: 4, impressions: 24, position: 15.7 },
    ],
  },
];