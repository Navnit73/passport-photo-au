import type { LandingPage } from "@/content/types";
import { SOURCE } from "@/content/sources";

export const utilityPages: LandingPage[] = [
  {
    slug: "passport-photo-background-remover-australia",
    cluster: "tool",
    primaryKeyword: "passport photo background remover australia",
    h1: "Passport Photo Background Remover Australia",
    metaTitle: "Passport Photo Background Remover Australia | Check the Rules",
    metaDescription:
      "Clean up a portrait for an identity photo, and see when a background change is allowed. Australian passport and visa photos generally must stay unedited.",
    ogKicker: "Background remover + rules",
    motif: "halftone",
    sections: ["tool", "unique", "specs", "useCase", "how", "trust", "faq", "related", "final"],
    hero: {
      variant: "split",
      eyebrow: "Background clean-up, with a warning",
      h1: "Passport Photo Background Remover Australia",
      subheading:
        "See what background clean-up does to a portrait — and why Australian passport guidance says the background must not be removed or replaced.",
      ctaLabel: "Check my background",
      photo: "outdoor",
      photoSecondary: "studio",
      chips: [
        { label: "Australian passport", value: "No editing" },
        { label: "Visa photos", value: "Use a plain wall" },
        { label: "Engine", value: "Corrects + flags" },
      ],
    },
    tool: {
      variant: "editorial",
      heading: "Test the photo you have",
      subheading:
        "The engine may correct a background automatically. We report that clearly so you can decide whether it is safe for the document you are submitting.",
      ctaLabel: "Process and check background",
    },
    useCase: {
      variant: "cards",
      eyebrow: "Who it is for",
      heading: "For anyone tempted to fix a busy background",
      body:
        "Most people land here because a portrait has a busy or uneven background and they want to fix it. That is a sensible instinct for a private form. For an Australian passport or visa photo, it is usually the wrong fix: the guidance requires a plain background and no editing, so a retake is the safer route.",
      documentName: "Australian passport",
      authority: "Australian Passport Office (DFAT)",
      authorityUrl: SOURCE.passportGuidelines.url,
      audience: [
        "People with a portrait that has a busy background",
        "Applicants checking the editing rule before lodging",
        "Anyone preparing a photo for a private form that allows edits",
      ],
      bullets: [
        {
          title: "Passport rule",
          text: "The Australian Passport Office says photos must not have the background removed or replaced. Start against a plain white or light grey wall.",
        },
        {
          title: "Visa rule",
          text: "Home Affairs visa guidance generally asks for an unedited photo against a neutral or light grey background that contrasts with the face.",
        },
        {
          title: "When it may be acceptable",
          text: "Some private or non-government forms allow a clean-up. Check the instructions from the organisation asking for the photo before you rely on editing.",
        },
      ],
      caveat:
        "This page is deliberately honest: if the engine returns a background-corrected photo, do not assume it is acceptable for an Australian passport or visa application. Retake against a plain wall and use the tool for size, crop and checks instead.",
    },
    specsVariant: "card",
    howVariant: "timeline",
    how: [
      {
        title: "Upload the portrait as it was taken",
        text: "Do not pre-edit the source. The engine will report whether it considers the background valid or in need of correction.",
      },
      {
        title: "Read the background status",
        text: "A background-corrected result is flagged in the checklist. That is useful information, not a green light for an edited passport photo.",
      },
      {
        title: "Choose the safe route",
        text: "For a passport or visa application, retake against a plain wall and process the unedited version. For a private form, follow its own rules.",
      },
    ],
    trust: {
      variant: "statement",
      eyebrow: "Why we warn you",
      heading: "A clean download is not worth a rejected application",
      guaranteeTitle: "No acceptance claim for edited backgrounds",
      guaranteeText:
        "We will not tell you a background-corrected image is passport-ready. The tool reports what the engine did, flags it, and points you to the official rule.",
      privacyText:
        "Nothing is uploaded until you choose a photo. There is no account or retained gallery.",
      acceptanceText:
        "Australian passport guidance is explicit: no retouching and no background removal or replacement. The engine's correction is not a loophole around that rule.",
    },
    faqVariant: "cards",
    faqs: [
      {
        question: "Can I remove the background for an Australian passport photo?",
        answer:
          "No. The Australian Passport Office guidance says photos must not have their background removed or replaced, and it lists edited backgrounds as unacceptable. Use a plain white or light grey wall and retake the portrait.",
      },
      {
        question: "Does this tool remove or replace my background?",
        answer:
          "The photo engine may correct a background when it does not pass its check, and it reports that in the result. This page is designed to make that flag visible so you do not use an edited image where editing is prohibited.",
      },
      {
        question: "Is a plain wall enough for a passport photo?",
        answer:
          "A plain white or light grey wall with even lighting and no shadows is what the official guidance asks for. Avoid doorways, plants, posters and anything that creates a shadow behind your head.",
      },
      {
        question: "Are Australian visa photos allowed to have the background edited?",
        answer:
          "Home Affairs visa information generally requires an unedited photo with a neutral or light grey background. Check the document checklist for your subclass, but the safe approach is to shoot against a plain wall and leave the background alone.",
      },
    ],
    unique: {
      kind: "background",
      eyebrow: "The rule versus the edit",
      heading: "What the official guidance says about backgrounds",
      intro:
        "Background checks exist to make sure the face stands out clearly and the image has not been altered. That is why so many passport and visa programs treat background replacement as an edit, not a cosmetic fix.",
      items: [
        {
          title: "Australian passport",
          text: "No removal or replacement of the background, no retouching and no filters. A plain white or light grey wall is required.",
          meta: "Do not edit",
          tone: "warning",
        },
        {
          title: "Australian visa",
          text: "Check your subclass instructions. Home Affairs guidance commonly asks for an unedited, colour image against a neutral or light grey background.",
          meta: "Check first",
          tone: "warning",
        },
        {
          title: "Private forms",
          text: "Some non-government forms allow background clean-up. Read the instructions from the organisation receiving the image.",
          meta: "May be allowed",
          tone: "good",
        },
        {
          title: "Photo engine",
          text: "If the engine auto-corrects, the result will show a background-corrected status. Treat that as a prompt to retake for any document that forbids editing.",
          meta: "Flagged",
          tone: "warning",
        },
      ],
      aside: {
        title: "The practical fix",
        text: "Retaking against a plain wall is usually faster than trying to repair a bad background. Stand a full step away from the wall, avoid shadows, and use even front light.",
        bullets: [
          "Choose a white, off-white or light grey wall",
          "Move furniture and people out of the background",
          "Check the image before upload for shadows and colour casts",
        ],
      },
    },
    final: {
      variant: "split",
      eyebrow: "Check before you edit",
      heading: "See what the engine flags in your photo",
      body:
        "Upload the unedited portrait, read the background status and decide with the official rule in front of you.",
      ctaLabel: "Check my background",
    },
    related: [
      "australian-passport-photo-checker",
      "australian-passport-photo-size",
      "australia-visa-photo",
    ],
    sources: [SOURCE.passportGuidelines, SOURCE.passportPhotos],
    evidence: [
      { query: "visa photo background", impressions: 2, position: 1.0 },
      { query: "australian passport photo checker", clicks: 18, impressions: 132, position: 11.23 },
    ],
    gapNote:
      "No exact background-remover rows in the export; the page responds to the recurring background question in the wider AU passport and visa cluster.",
  },
  {
    slug: "passport-photo-print-4x6-australia",
    cluster: "tool",
    primaryKeyword: "passport photo 4x6 template",
    h1: "Passport Photo Print Sheet (4 × 6)",
    metaTitle: "4x6 Passport Photo Print Sheet Australia | Print Eight Copies",
    metaDescription:
      "Download a 4 × 6 inch sheet with eight Australian passport-size photos at 300 DPI. Includes cut lines and a print-quality check for passport applications.",
    ogKicker: "4 × 6 print sheet",
    motif: "diagonal",
    sections: ["specs", "tool", "unique", "useCase", "how", "trust", "faq", "related", "final"],
    hero: {
      variant: "print",
      eyebrow: "Print at home, carefully",
      h1: "Passport Photo Print Sheet (4 × 6)",
      subheading:
        "Get eight Australian passport-size copies on one 4 × 6 inch sheet at 300 DPI, with cut lines. Then check the print rule for the document you are lodging.",
      ctaLabel: "Make my print sheet",
      photo: "studio",
      chips: [
        { label: "Sheet", value: "4 × 6 in" },
        { label: "Copies", value: "8" },
        { label: "Resolution", value: "300 DPI" },
      ],
    },
    tool: {
      variant: "print",
      heading: "Make the photo and download the sheet",
      subheading:
        "Process a portrait first. The result screen includes a 4 × 6 sheet with eight copies and cut lines, generated at print resolution.",
      ctaLabel: "Make my print sheet",
    },
    useCase: {
      variant: "editorial",
      eyebrow: "Who it is for",
      heading: "For paper forms, spare copies and test prints",
      body:
        "Use the sheet when you need physical copies of a passport-size photo for a paper form, a supporting document or a backup. For an Australian passport print, the Passport Office has specific paper and printing requirements that a home printer may not meet.",
      documentName: "Printed passport-size photos (check the receiving document)",
      authority: "Australian Passport Office (DFAT) for passport print rules",
      authorityUrl: SOURCE.passportCameraGuide.url,
      audience: [
        "Applicants lodging a paper form",
        "People who want a spare copy before an appointment",
        "Anyone comparing a print against the digital file",
      ],
      bullets: [
        {
          title: "Eight copies",
          text: "One 4 × 6 inch sheet holds eight 35 × 45 mm copies with a dashed cut line on every edge, so a mistake with the scissors does not ruin the whole sheet.",
        },
        {
          title: "300 DPI",
          text: "The sheet is generated at 300 dots per inch. Print at 100% and turn off fit-to-page or borderless scaling.",
        },
        {
          title: "Digital file included",
          text: "The same result screen gives you the JPEG. Keep it as the master copy and print from that if you need more.",
        },
      ],
      caveat:
        "Australian passport printed photos must be produced using dye sublimation on heavy-weight glossy paper (minimum 200 gsm), not an inkjet printer. A home 4 × 6 print is useful for other forms and for checking, but do not assume it will pass for a passport. Visa and citizenship documents have their own print or upload rules.",
    },
    specsVariant: "table",
    howVariant: "steps",
    how: [
      {
        title: "Process one good portrait",
        text: "Use the tool to create the AU-compliant JPEG first. The print sheet is built from that result, not from the original.",
      },
      {
        title: "Download the 4 × 6 sheet",
        text: "The sheet contains eight copies with cut lines. Print at 100% on 4 × 6 photo paper if your form accepts a home print.",
      },
      {
        title: "Cut and check the scale",
        text: "Measure one photo. It should match the live print size in the spec section. If it is smaller, your printer scaled the page.",
      },
    ],
    trust: {
      variant: "band",
      eyebrow: "The print assurance",
      heading: "A sheet that tells you how to use it",
      guaranteeTitle: "Reprocess or regenerate free",
      guaranteeText:
        "If the sheet is cut off or the file fails to generate, regenerate it free. We do not charge for a reprint of the digital sheet.",
      privacyText:
        "The JPEG is fetched from the provider only when you request the sheet. We do not store the photo in a gallery or an account.",
      acceptanceText:
        "A home-printed sheet is not automatically acceptable for an Australian passport. The Passport Office sets paper and printing rules, and the final decision is its to make.",
    },
    faqVariant: "accordion",
    faqs: [
      {
        question: "Can I print Australian passport photos at home?",
        answer:
          "The Passport Office requires dye-sublimation prints on heavy glossy paper, minimum 200 gsm, and does not accept inkjet prints. Many home printers are inkjet, so for passport prints use a professional photo printer. The 4 × 6 sheet is suitable for forms that accept an ordinary photo print.",
      },
      {
        question: "How many passport photos fit on a 4 × 6 sheet?",
        answer:
          "This sheet holds eight 35 × 45 mm photos, edge to edge with dashed cut lines; a cutting mistake does not ruin all the copies.",
      },
      {
        question: "What paper should I use?",
        answer:
          "For a general photo print, use 4 × 6 inch photo paper. For an Australian passport, the requirement is heavy glossy paper of at least 200 gsm and a dye-sublimation process, which is why a professional print shop is the safer choice.",
      },
      {
        question: "Does the sheet work for a visa or citizenship photo?",
        answer:
          "It can if the application accepts printed photos and does not require an upload. Check the specific Home Affairs instructions. Citizenship applications may require a digital upload rather than a print of a digital photo.",
      },
    ],
    unique: {
      kind: "printSheet",
      eyebrow: "Inside the sheet",
      heading: "What you get on one 4 × 6 inch page",
      intro:
        "The sheet is designed to be boring in the best way: eight identical photos, dashed cut lines on every edge, a scale reminder and a resolution that matches the spec.",
      items: [
        {
          title: "Four identical copies",
          text: "Each copy uses the processed JPEG resized to the live print dimensions. The fourth copy is a spare.",
          meta: "8 copies",
          tone: "good",
        },
        {
          title: "Cut lines",
          text: "A dashed line runs along every photo edge, so one straight cut separates two copies.",
          meta: "Ready to trim",
          tone: "good",
        },
        {
          title: "300 DPI",
          text: "The sheet is 1200 × 1800 pixels, which is 4 × 6 inches at 300 DPI. Print at actual size, not fit-to-page.",
          meta: "Print at 100%",
          tone: "good",
        },
        {
          title: "A print-rule warning",
          text: "The sheet is not a substitute for dye-sublimation printing if the document requires it. Use a photo printer for passport prints.",
          meta: "Check before lodging",
          tone: "warning",
        },
      ],
      aside: {
        title: "What “print at 100%” means",
        text: "Your print dialog may offer “fit to page” or scaling. Turn that off. If the printer scales the page, the photo will be smaller than the millimetre size on the spec.",
        bullets: [
          "Choose actual size or 100%",
          "Do not select borderless scaling",
          "Measure one photo after printing",
        ],
      },
    },
    final: {
      variant: "bold",
      eyebrow: "Print with a plan",
      heading: "Make your 4 × 6 passport photo sheet",
      body:
        "Process the portrait, download the four-up sheet and print it at 100% — or take the digital file to a professional printer.",
      ctaLabel: "Make my print sheet",
    },
    related: [
      "australian-passport-photo-size",
      "australian-passport-photo-checker",
    ],
    sources: [SOURCE.passportCameraGuide, SOURCE.passportPhotos],
    evidence: [
      { query: "passport photo 4x6 template", clicks: 2, impressions: 10, position: 7.6 },
      { query: "4x6 passport photo template", impressions: 6, position: 8.2 },
      { query: "passport photo template 4x6", impressions: 10, position: 7.6 },
    ],
    gapNote:
      "No Australia-qualified 4 × 6 rows; the page attaches local document intent to an established 4 × 6 passport-template query.",
  },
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
      "passport-photo-print-4x6-australia",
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
