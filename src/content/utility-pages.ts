import type { LandingPage } from "@/content/types";
import { SOURCE } from "@/content/sources";

export const utilityPages: LandingPage[] = [
  {
    slug: "australian-passport-photo-size",
    cluster: "tool",
    primaryKeyword: "australian passport photo size",
    h1: "Australian Passport Photo Size",
    metaTitle: "Australian Passport Photo Size | Fix the Photo Size Online",
    metaDescription:
      "Get the right Australian passport photo size. Upload a portrait and the AU engine crops it to the live millimetre, centimetre and pixel spec for print or online.",
    ogKicker: "Passport photo size",
    motif: "grid",
    sections: ["specs", "tool", "useCase", "unique", "how", "trust", "faq", "related", "final"],
    hero: {
      variant: "blueprint",
      eyebrow: "Millimetres, pixels and DPI",
      h1: "Australian Passport Photo Size",
      subheading:
        "Stop guessing the dimensions. The engine reads the live AU spec, crops the face to size, and returns the exact pixel file you need.",
      ctaLabel: "Fix my photo size",
      photo: "man",
      chips: [
        { label: "Print", value: "{size}" },
        { label: "Pixels", value: "{pixels}" },
        { label: "DPI", value: "{dpi}" },
      ],
    },
    tool: {
      variant: "minimal",
      heading: "Upload a photo and let the engine size it",
      subheading:
        "If you already have a portrait, the tool will find the face and produce the live-spec crop. If you need a different print size for another document, check that document's rules.",
      ctaLabel: "Resize my passport photo",
    },
    useCase: {
      variant: "cards",
      eyebrow: "Who it is for",
      heading: "For photos that are the wrong size, ratio or crop",
      body:
        "Use this if your original photo is too large, the wrong ratio or badly framed for a passport form and you want the engine to produce the size the API's AU configuration expects. It is also a quick way to see the millimetre, pixel and DPI values that apply.",
      documentName: "Australian passport",
      authority: "Australian Passport Office (DFAT)",
      authorityUrl: SOURCE.passportPhotos.url,
      audience: [
        "Applicants whose photo upload was rejected for size",
        "People converting a portrait to the AU aspect ratio",
        "Anyone checking the millimetre and pixel values",
      ],
      bullets: [
        {
          title: "Live values, not folklore",
          text: "The spec section above is fetched from the Countries API. The conversion and crop use that configuration.",
        },
        {
          title: "Print and pixel versions",
          text: "The engine outputs the digital file; the 4 × 6 sheet handles the print layout at 300 DPI.",
        },
        {
          title: "Head size included",
          text: "Resizing alone is not enough. The head must also fill the frame within the target range, which the engine computes from face detection.",
        },
      ],
      caveat:
        "The Passport Office's published print range is wider than the engine's single output size, and some online forms ask for different pixel dimensions. Check the form's instructions. Do not scale a small image up before upload to fake resolution; the detail will not improve.",
    },
    specsVariant: "strip",
    howVariant: "timeline",
    how: [
      {
        title: "Upload the highest-quality source",
        text: "Use the original JPEG or HEIC from the camera, not a screenshot or a compressed chat image.",
      },
      {
        title: "Let the engine set the crop",
        text: "It finds the face, then places the head and eye line inside the AU configuration before exporting.",
      },
      {
        title: "Check the units and download",
        text: "The spec section shows millimetres, pixels, DPI and the head-height target. The result gives you the JPEG and print sheet.",
      },
    ],
    trust: {
      variant: "panels",
      eyebrow: "The size assurance",
      heading: "The numbers come from the live configuration",
      guaranteeTitle: "Wrong-size technical fault? Reprocessed free",
      guaranteeText:
        "If a processing fault produces an obviously wrong dimension or a corrupt file, we will rerun it free. If your chosen original is under-resolved, the engine cannot add detail.",
      privacyText:
        "The preview and upload are separated. The original is not retained by us, and the processed file is hosted by the provider only for download.",
      acceptanceText:
        "Matching size is necessary but not sufficient for passport acceptance. Expression, editing, print quality and recency are separate official checks.",
    },
    faqVariant: "split",
    faqs: [
      {
        question: "What size is an Australian passport photo in cm?",
        answer:
          "The live spec section above gives the engine's millimetre size, which converts directly to centimetres. The Passport Office's published guidance accepts 3.5–4.0 cm wide by 4.5–5.0 cm high, with a 3.2–3.6 cm face height. The engine output sits within that range.",
      },
      {
        question: "What is the pixel size of an Australian passport photo?",
        answer:
          "This tool's AU configuration outputs 413 × 531 pixels. Some online forms or overseas posts may ask for different pixel dimensions, so always check the receiving form as well as the physical size.",
      },
      {
        question: "Why is 300 DPI important?",
        answer:
          "DPI describes how the pixels map to print size. At 300 DPI, the pixel dimensions produce the required millimetres on paper. If your printer scales the image, the physical size changes even though the pixel count does not.",
      },
      {
        question: "Can I use a 35 × 45 mm photo for an Australian visa?",
        answer:
          "Home Affairs visa pages commonly list 45 mm × 35 mm, which is the same footprint in a different order. Check the specific subclass's document instructions, because upload requirements differ between visa streams.",
      },
    ],
    unique: {
      kind: "measurements",
      eyebrow: "Units, without the confusion",
      heading: "Millimetres, pixels and DPI are three different questions",
      intro:
        "A photo can have the right pixel count and still print at the wrong size if the DPI or printer scaling is wrong. Here is how the three measurements relate — and which ones the engine controls.",
      items: [
        {
          title: "Millimetres",
          text: "This is the printed footprint. The live spec section above gives the engine's output. The Passport Office's accepted print range is 35–40 mm wide × 45–50 mm high.",
          meta: "Print size",
          tone: "good",
        },
        {
          title: "Pixels",
          text: "This is the digital file. The API configuration outputs a fixed pixel size; an online form may have its own requirement, so check both.",
          meta: "Digital size",
          tone: "good",
        },
        {
          title: "DPI",
          text: "This controls the print mapping. The photo engine and the 4 × 6 sheet target 300 DPI, which matches the print size at the configured pixel dimensions.",
          meta: "Print density",
          tone: "good",
        },
        {
          title: "Head height",
          text: "Even at the right size, the face must occupy the expected share of the frame. The engine crops around the face and reports the result.",
          meta: "Composition",
          tone: "good",
        },
      ],
      aside: {
        title: "Do not upscale to fake it",
        text: "Resizing a 300 px image up to 1200 px does not create detail. Use a larger original, or take a new photo with the phone or camera at full resolution. Upscaling may also add artefacts that fail an image-quality review.",
        bullets: [
          "Use the original camera file",
          "Avoid screenshots and chat-app copies",
          "Check the image at 100% before submitting",
        ],
      },
    },
    final: {
      variant: "compact",
      eyebrow: "Right size, first time",
      heading: "Get your Australian passport photo size right",
      body: "Upload a portrait and download the engine-sized JPEG or 4 × 6 print sheet.",
      ctaLabel: "Fix my photo size",
    },
    related: [
      "australian-passport-photo-checker",
    ],
    sources: [SOURCE.passportPhotos, SOURCE.passportCameraGuide],
    evidence: [
      { query: "australian passport photo size", impressions: 2, position: 46.5 },
      { query: "australian passport photo size in pixels", impressions: 6, position: 17.7 },
      { query: "australian passport photo size in cm", impressions: 5, position: 13.0 },
      { query: "australian passport size in cm", impressions: 4, position: 14.0 },
    ],
  },
];
