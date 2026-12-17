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
 *   australian-passport-photo          -> "australian passport photo tool 35x45mm"
 *   australian-passport-photo-checker  -> "australian passport photo checker"
 *   australian-passport-photo-online   -> "australian passport photo online from home"
 *   australian-passport-photo-app      -> "passport photo app australia no download"
 *   australian-passport-photo-maker    -> "australian passport photo maker no watermark"
 */
export const passportPages: LandingPage[] = [
  /* ------------------------------------------------------------------ */
  {
    slug: "australian-passport-photo",
    cluster: "passport",
    primaryKeyword: "australian passport photo tool 35x45mm",
    h1: "Australian Passport Photo Tool: 35 × 45 mm JPEG and Print Sheet",
    metaTitle: "Australian Passport Photo Tool 35×45 mm | JPEG + Print Sheet",
    metaDescription:
      "Upload a portrait and get an Australian passport photo cropped to 35 × 45 mm with measured checks. Download a JPEG or 4 × 6 print sheet. No account.",
    ogKicker: "Australian passport photo tool",
    motif: "grid",
    sections: ["tool", "specs", "how", "useCase", "unique", "trust", "faq", "related", "final"],
    hero: {
      variant: "tool",
      eyebrow: "Australian passport photo tool",
      h1: "Australian Passport Photo Tool: 35 × 45 mm JPEG and Print Sheet",
      subheading:
        "Upload one clear portrait. The AU engine crops it to the live spec, measures the head, eye line and background, and hands you a JPEG and a 4 × 6 sheet.",
      ctaLabel: "Make my passport photo",
      photo: "studio",
      chips: [
        { label: "Print size", value: "{size}" },
        { label: "Pixels", value: "{pixels}" },
        { label: "Background", value: "{background}" },
      ],
    },
    tool: {
      variant: "card",
      heading: "Upload your portrait and get a 35 × 45 mm passport photo",
      subheading:
        "Use a sharp, front-facing photo against a plain light wall. It is sent to the engine the moment you choose it.",
      ctaLabel: "Make my passport photo",
    },
    useCase: {
      variant: "split",
      eyebrow: "Who uses this tool",
      heading: "Use it before you lodge a passport application",
      body:
        "Built for adults renewing or applying, parents preparing a child's photo, and anyone replacing a lost, stolen or damaged passport. It prepares the photo file; you still complete the application with the Australian Passport Office.",
      documentName: "Australian passport",
      authority: "Australian Passport Office (DFAT)",
      authorityUrl: SOURCE.passportPhotos.url,
      audience: [
        "Adults applying for or renewing a passport",
        "Parents or guardians applying for a child",
        "People replacing a lost or damaged passport",
      ],
      bullets: [
        {
          title: "JPEG for online upload",
          text: "Download a {pixels} JPEG sized for an online application form.",
        },
        {
          title: "4 × 6 sheet for paper forms",
          text: "Get eight passport-size copies with cut lines, ready for a photo printer.",
        },
        {
          title: "Measured checks before download",
          text: "Size, head position, eye line and background are reported from the engine, not estimated.",
        },
      ],
      caveat:
        "The Australian Passport Office does not allow retouching or background replacement. If the result says the background was auto-corrected, retake the photo against a plain white or light grey wall. Printed passport photos must use dye-sublimation on heavy glossy paper, not an inkjet printer. Check the official guidance before you lodge.",
    },
    specsVariant: "card",
    howVariant: "steps",
    how: [
      {
        title: "Take one clear portrait",
        text: "Stand in front of a plain light wall, look straight at the camera, keep your face evenly lit and leave a little space above your head.",
      },
      {
        title: "Upload and let the engine crop",
        text: "The AU engine finds the face, sets head and eye position, checks the background and exports the crop.",
      },
      {
        title: "Download the JPEG or print sheet",
        text: "Save the 413 × 531 px JPEG for an online form, or the 4 × 6 sheet if the application asks for printed photos.",
      },
    ],
    trust: {
      variant: "panels",
      eyebrow: "The assurance",
      heading: "What is checked before you download",
      guaranteeTitle: "Technical-error reprocessing promise",
      guaranteeText:
        "If a technical fault in our processing produces the wrong file or a broken download, we reprocess the photo free. This does not cover a rejection that comes from the photo itself, such as editing, expression or print quality.",
      privacyText:
        "There is no account and no database. Your photo is held in memory while it is processed and we do not keep the original. The provider hosts the result so you can download it; see the privacy policy for the full retention position.",
      acceptanceText:
        "The Australian Passport Office makes the final decision. We show measured checks so you can catch obvious problems, and we flag when a background was auto-corrected because that matters for this document.",
    },
    faqVariant: "accordion",
    faqs: [
      {
        question: "What size is an Australian passport photo?",
        answer:
          "The Passport Office accepts photos 35–40 mm wide and 45–50 mm high, with the face 32–36 mm from chin to crown. The tool outputs 35 × 45 mm at {pixels}; the live values are in the spec section above.",
      },
      {
        question: "Can I make an Australian passport photo at home?",
        answer:
          "Yes, if the application accepts a photo you supply. Use a plain white or light grey wall, even lighting and no filters. If you need printed photos, the Passport Office requires dye-sublimation prints on heavy glossy paper.",
      },
      {
        question: "Will the Passport Office accept my photo?",
        answer:
          "We check size, head height, eye line, top margin, background and file format. The Passport Office also assesses expression, lighting, image quality, recency and editing, and its decision is final. Check its current guidance before you lodge.",
      },
      {
        question: "What if the tool says the background was corrected?",
        answer:
          "The engine found the original background did not pass and normalised it. Passport guidance does not permit background removal or replacement, so retake the photo against a plain wall and upload it again.",
      },
    ],
    unique: {
      kind: "rules",
      eyebrow: "What the tool measures",
      heading: "Four checks the tool runs on your Australian passport photo",
      intro:
        "These are the points a passport photo is most often queried on. The engine measures the first two and flags the third; the fourth is yours to confirm.",
      items: [
        {
          title: "Head size from chin to crown",
          text: "The face must fill most of the frame. The engine reports head height as a percentage of image height.",
          meta: "Checked automatically",
          tone: "good",
        },
        {
          title: "Eye line position",
          text: "The eye line has a target band measured from the bottom of the image. A photo taken from below or above often lands outside it.",
          meta: "Checked automatically",
          tone: "good",
        },
        {
          title: "Plain background, no editing",
          text: "Use a white or light grey wall with no shadows. Do not remove the background, smooth skin or change facial features.",
          meta: "Flagged if corrected",
          tone: "warning",
        },
        {
          title: "Photo less than six months old",
          text: "The tool cannot verify when a photo was taken, so confirm the date yourself before you upload.",
          meta: "You check",
          tone: "neutral",
        },
      ],
      aside: {
        title: "Printing is a separate step",
        text: "For printed passport photos the Passport Office requires dye-sublimation prints on heavy glossy paper. A home inkjet sheet may work for other forms, but not for an Australian passport.",
        bullets: [
          "Use a professional photo printer for passport prints",
          "Print at 100% and cut to the finished size",
          "Keep the digital JPEG as well as the sheet",
        ],
      },
    },
    final: {
      variant: "bold",
      eyebrow: "Ready when you are",
      heading: "Make your 35 × 45 mm Australian passport photo now",
      body:
        "Upload a clear portrait, review the measured checks and download the JPEG or print sheet. No account, no watermark.",
      ctaLabel: "Make my passport photo",
    },
    related: [
      "australian-passport-photo-checker",
      "australian-passport-photo-online",
      "passport-photo-from-phone-australia",
      "australian-passport-photo-size",
      "baby-passport-photo-australia",
    ],
    sources: [SOURCE.passportPhotos, SOURCE.passportGuidelines, SOURCE.passportCameraGuide],
    evidence: [
      { query: "australian passport photo", impressions: 9, position: 18 },
      { query: "passport photo australia", impressions: 12, position: 33.2 },
      { query: "australian passport photo requirements", impressions: 2, position: 39.5 },
    ],
    gapNote:
      "Head term is competitive and mostly informational. This page targets the tool-intent modifier (35x45mm, JPEG, print sheet) and leaves requirements-style queries to the size page.",
  },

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
      "australian-passport-photo",
      "australian-passport-photo-size",
      "passport-photo-background-remover-australia",
      "australian-passport-photo-maker",
      "australian-passport-photo-online",
      "passport-photo-checker",
    ],
    sources: [SOURCE.passportPhotos, SOURCE.passportGuidelines],
    evidence: [
      { query: "australian passport photo checker", clicks: 18, impressions: 132, position: 11.23 },
      { query: "passport photo checker australia", clicks: 11, impressions: 49, position: 6.53 },
      { query: "australia passport photo checker", clicks: 4, impressions: 24, position: 15.7 },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "australian-passport-photo-online",
    cluster: "passport",
    primaryKeyword: "australian passport photo online from home",
    h1: "Australian Passport Photo Online From Home: No Kiosk, No Studio",
    metaTitle: "Australian Passport Photo Online From Home | No Kiosk",
    metaDescription:
      "Make an Australian passport photo online from home. Upload from your phone or laptop, preview the crop and download a 35 × 45 mm JPEG or 4 × 6 sheet.",
    ogKicker: "Online passport photo",
    motif: "rings",
    sections: ["tool", "specs", "how", "useCase", "unique", "trust", "faq", "related", "final"],
    hero: {
      variant: "frame",
      eyebrow: "Browser-based",
      h1: "Australian Passport Photo Online From Home: No Kiosk, No Studio",
      subheading:
        "Open this page on your phone or laptop, upload a portrait and download a correctly sized Australian passport photo. No app, no booth, no trip to town.",
      ctaLabel: "Start online",
      photo: "woman",
      chips: [
        { label: "Works on", value: "Phone + desktop" },
        { label: "Format", value: "{format}" },
        { label: "Download", value: "JPEG + 4 × 6 sheet" },
      ],
    },
    tool: {
      variant: "minimal",
      heading: "Make your Australian passport photo online in one tab",
      subheading:
        "There is nothing to install. Choose a photo, review it and download the result from the same AU engine that powers our other Australian document tools.",
      ctaLabel: "Make my photo online",
    },
    useCase: {
      variant: "editorial",
      eyebrow: "Who uses this online tool",
      heading: "Use it when the photo is the last thing left on your application",
      body:
        "For people who already have a good portrait and want the right file without installing software. It suits online passport applications, forms that ask for a passport-style JPEG, and paper forms that need a print sheet.",
      documentName: "Australian passport",
      authority: "Australian Passport Office (DFAT)",
      authorityUrl: SOURCE.passportPhotos.url,
      audience: [
        "Applicants working from a laptop or phone",
        "People without a printer or photo shop nearby",
        "Anyone who needs both a digital file and a print sheet",
      ],
      bullets: [
        {
          title: "Upload, review, download",
          text: "Seven measured checks sit between your upload and the file. No dashboards, libraries or accounts.",
        },
        {
          title: "Preview before processing",
          text: "You see your selected photo in the browser first, so a wrong file does not cost an attempt.",
        },
        {
          title: "Live Australian spec",
          text: "The size, pixel and background targets come from one shared AU configuration shown in the spec strip.",
        },
      ],
      caveat:
        "Australian passport guidance requires an unedited photo, so background change, retouching and facial edits are off the table. Some transactions still require printed photos or an in-person application; check your route. The output is a prepared photo, not an application lodgement.",
    },
    specsVariant: "strip",
    howVariant: "steps",
    how: [
      {
        title: "Choose a portrait from your device",
        text: "A phone photo, camera download or scan of an existing print all work, as long as the face is clear and the background is plain.",
      },
      {
        title: "Let the engine check and crop it",
        text: "Once you choose a photo it is sent for face, background and crop checks. There is no extra button to press.",
      },
      {
        title: "Download the version you need",
        text: "Use the JPEG for an online form or the 4 × 6 sheet for physical copies. The sheet has eight copies and cut lines.",
      },
    ],
    trust: {
      variant: "band",
      eyebrow: "What online means here",
      heading: "Processed on request, with no queue and no account",
      guaranteeTitle: "No queue, no account",
      guaranteeText:
        "Your photo is processed when you press, not placed in a queue for a person to return to. If the engine returns a technical fault, reprocess it free.",
      privacyText:
        "The site has no login and no photo history. The preview stays in your browser; the processing request goes server-side to the provider and the result downloads through this site.",
      acceptanceText:
        "Online convenience does not change the rules. The Passport Office still decides acceptance and does not allow an edited background. We surface the data so you can act before lodging.",
    },
    faqVariant: "split",
    faqs: [
      {
        question: "Do I need an app to make an Australian passport photo online?",
        answer:
          "No. The tool runs in a modern desktop or mobile browser. On a phone, the upload control can open your camera so you can take a photo and use it straight away.",
      },
      {
        question: "When is my passport photo uploaded?",
        answer:
          "Only when you choose it. Nothing is sent while the page is open, and the photo you pick is sent immediately so the result is ready in one step.",
      },
      {
        question: "Does it work with iPhone HEIC photos?",
        answer:
          "Yes. HEIC or HEIF photos are converted to JPEG in your browser for preview and upload. If conversion is not supported, the page tells you and you can export the photo as JPG from Photos.",
      },
      {
        question: "Can I get my passport photos printed and posted?",
        answer:
          "We do not offer postal printing. You can download the 4 × 6 sheet, but the Passport Office's printed-photo rules require dye-sublimation on heavy glossy paper, so use a professional photo printer.",
      },
    ],
    unique: {
      kind: "digital",
      eyebrow: "The browser workflow",
      heading: "How the online passport photo process works step by step",
      intro:
        "Nothing is uploaded until you choose a photo, and the file is ready as soon as the check finishes.",
      items: [
        {
          title: "Local preview first",
          text: "Your selected image shows in the browser before upload. No server-side thumbnail is created while you decide.",
          meta: "Local",
          tone: "good",
        },
        {
          title: "Server-side processing key",
          text: "The photo service key never appears in the page source or your browser. Processing calls go through a route handler.",
          meta: "Server route",
          tone: "good",
        },
        {
          title: "Result in the same request",
          text: "The photo and its measured checks come back together. There is no email, waiting room or account.",
          meta: "Immediate",
          tone: "good",
        },
        {
          title: "JPEG and print sheet",
          text: "Both the digital JPEG and a 4 × 6 sheet are on the result screen so you can choose what your form needs.",
          meta: "JPEG + sheet",
          tone: "good",
        },
      ],
      aside: {
        title: "Best results in your browser",
        text: "Use a current Chrome, Safari, Firefox or Edge. On a phone, rest it on a stable surface for the portrait and avoid digital zoom.",
        bullets: [
          "Allow 8–20 seconds for processing",
          "Keep the tab open until the download appears",
          "Turn off beauty or portrait filters in the camera app",
        ],
      },
    },
    final: {
      variant: "compact",
      eyebrow: "No install needed",
      heading: "Make your Australian passport photo online from home",
      body: "Upload, check and download in one browser tab.",
      ctaLabel: "Make my photo online",
    },
    related: [
      "australian-passport-photo",
      "australian-passport-photo-app",
      "passport-photo-from-phone-australia",
      "australian-passport-photo-maker",
      "australian-passport-photo-checker",
    ],
    sources: [SOURCE.passportPhotos, SOURCE.passportGuidelines],
    evidence: [
      { query: "australian passport photo online", impressions: 17, position: 46.6 },
      { query: "passport photos online australia", impressions: 17, position: 66.8 },
      { query: "passport photo online australia", impressions: 11, position: 59.4 },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "australian-passport-photo-app",
    cluster: "passport",
    primaryKeyword: "passport photo app australia no download",
    h1: "Passport Photo App Australia: No Download, No Account",
    metaTitle: "Passport Photo App Australia | No Download, No Account",
    metaDescription:
      "A passport photo app for Australia that runs in your browser. Shoot on your phone, upload, preview and save a 35 × 45 mm JPEG or 4 × 6 print sheet.",
    ogKicker: "Passport photo app",
    motif: "dots",
    sections: ["tool", "specs", "how", "useCase", "unique", "trust", "faq", "related", "final"],
    hero: {
      variant: "phone",
      eyebrow: "App-style, no install",
      h1: "Passport Photo App Australia: No Download, No Account",
      subheading:
        "App-style passport photos without the app store. Take a photo on your phone, upload it here and save the prepared Australian file.",
      ctaLabel: "Open the photo tool",
      photo: "hijab",
      chips: [
        { label: "On mobile", value: "Camera capture" },
        { label: "HEIC", value: "Converted" },
        { label: "Account", value: "Not needed" },
      ],
    },
    tool: {
      variant: "studio",
      heading: "Use the passport photo app on your phone",
      subheading:
        "Pick a photo from your camera roll or take one now. Preview and processing work the same way on a phone as on a desktop.",
      ctaLabel: "Make my passport photo",
    },
    useCase: {
      variant: "split",
      eyebrow: "Who uses the app",
      heading: "Use it if you want an app's speed without another install",
      body:
        "For phone-first applicants who do not want to hand a photo to an app with its own account and photo library. It runs in the browser, uploads only the photo you choose and gives you the file directly.",
      documentName: "Australian passport",
      authority: "Australian Passport Office (DFAT)",
      authorityUrl: SOURCE.passportPhotos.url,
      audience: [
        "Phone-first applicants who want a quick crop",
        "Parents taking a child's photo at home",
        "Anyone who needs a JPEG to upload to a form",
      ],
      bullets: [
        {
          title: "No app store, no updates",
          text: "Nothing is installed and there are no app permissions to review before you start.",
        },
        {
          title: "Camera capture on mobile",
          text: "On small screens the upload area includes a camera option so you can take a new portrait instead of searching old photos.",
        },
        {
          title: "Same engine as desktop",
          text: "The browser app calls the same server-side AU engine and shows the same live specification.",
        },
      ],
      caveat:
        "This is a browser-based web app, not a native iPhone or Android app. The Australian Passport Office still requires an unedited photo with a plain background and decides acceptance; an app-style interface does not change those rules.",
    },
    specsVariant: "strip",
    howVariant: "cards",
    how: [
      {
        title: "Open on your phone",
        text: "Tap the upload button or the camera option and select a clear, front-on portrait.",
      },
      {
        title: "Review the preview",
        text: "The image is prepared in your browser. iPhone HEIC photos are converted to JPEG before upload.",
      },
      {
        title: "Download the prepared photo",
        text: "The engine reports its checks and returns the JPEG. The print sheet is there too if you need paper copies.",
      },
    ],
    trust: {
      variant: "panels",
      eyebrow: "The app you do not install",
      heading: "Fewer loose ends than a passport photo app",
      guaranteeTitle: "No account to forget",
      guaranteeText:
        "There is no profile, password or photo library to manage. If a technical fault on our side breaks the result, reprocess free with the same photo.",
      privacyText:
        "Nothing is uploaded until you choose a photo. We do not store the original in a database, and the processed result is hosted by the provider for download.",
      acceptanceText:
        "The tool checks the measurable parts and tells you what it cannot verify. Passport Office requirements on expression, editing, recency and print quality still apply.",
    },
    faqVariant: "cards",
    faqs: [
      {
        question: "Is there an Australian passport photo app for iPhone or Android?",
        answer:
          "This tool is a browser app: it works on iPhone, Android, tablet and desktop without an app-store download. On a phone, the upload area includes a camera option.",
      },
      {
        question: "Can I take the passport photo with the phone I am using?",
        answer:
          "Yes. Use the camera option or your camera app, then choose the photo. For a steadier result, ask someone to hold the phone at eye level or rest it on a stable surface.",
      },
      {
        question: "Do I need an account to use the passport photo app?",
        answer:
          "No. There is no sign-up, login or stored history. The processing request is tied to the upload, not a profile.",
      },
      {
        question: "Why can't I choose my own crop?",
        answer:
          "The crop comes from face detection so head size and eye line land inside the AU spec. If framing is wrong, upload a photo with more space above the head and both shoulders visible.",
      },
    ],
    unique: {
      kind: "workflow",
      eyebrow: "App behaviour",
      heading: "What you get from the app experience, minus the app store",
      intro:
        "The useful parts of a passport photo app are speed, camera access and a file you can use at once. We kept those and left out the account, subscription and gallery.",
      items: [
        {
          title: "Open and go",
          text: "There is no onboarding. The upload control and privacy note sit on the same screen as the tool.",
          meta: "One page",
          tone: "good",
        },
        {
          title: "Camera or camera roll",
          text: "On mobile, open the camera directly or pick an existing photo. HEIC files are converted in the browser.",
          meta: "Mobile",
          tone: "good",
        },
        {
          title: "Minimal data",
          text: "Nothing is uploaded until you choose a photo. We do not ask for contacts, location or photo-library access.",
          meta: "Private by default",
          tone: "good",
        },
        {
          title: "Works across devices",
          text: "The layout adapts to a phone, and the result downloads the same way on a laptop.",
          meta: "Responsive",
          tone: "good",
        },
      ],
      aside: {
        title: "One caveat",
        text: "A web app can take a good portrait, but it cannot fix a soft or cracked front camera. Check the preview at full size before you download.",
        bullets: [
          "Wipe the lens before you start",
          "Stand at least an arm's length away",
          "Avoid digital zoom and beauty mode",
        ],
      },
    },
    final: {
      variant: "split",
      eyebrow: "No download needed",
      heading: "Use the Australian passport photo app in your browser",
      body: "Take the photo, upload it and download the prepared JPEG or print sheet.",
      ctaLabel: "Open the photo tool",
    },
    related: [
      "australian-passport-photo-online",
      "passport-photo-from-phone-australia",
      "australian-passport-photo-maker",
      "australian-passport-photo",
      "australian-passport-photo-checker",
    ],
    sources: [SOURCE.passportPhotos, SOURCE.passportGuidelines],
    evidence: [
      { query: "passport photo app australia", impressions: 10, position: 50.4 },
      { query: "australian passport photo app", impressions: 5, position: 38.2 },
      { query: "passport photo using iphone", impressions: 2, position: 20.0 },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "australian-passport-photo-maker",
    cluster: "passport",
    primaryKeyword: "australian passport photo maker no watermark",
    h1: "Australian Passport Photo Maker: No Watermark, No Sign-Up",
    metaTitle: "Australian Passport Photo Maker | No Watermark, No Sign-Up",
    metaDescription:
      "Australian passport photo maker with no watermark and no account. Upload a portrait, get a checked 35 × 45 mm JPEG and 4 × 6 sheet in minutes.",
    ogKicker: "Passport photo maker",
    motif: "diagonal",
    sections: ["tool", "specs", "how", "useCase", "unique", "trust", "faq", "related", "final"],
    hero: {
      variant: "camera",
      eyebrow: "Studio-dark, no studio prices",
      h1: "Australian Passport Photo Maker: No Watermark, No Sign-Up",
      subheading:
        "Upload a portrait. The engine sets the crop, checks the face and background, and returns a clean JPEG and print sheet with no watermark.",
      ctaLabel: "Make my photo",
      photo: "senior",
      chips: [
        { label: "Account", value: "Not needed" },
        { label: "Watermark", value: "None" },
        { label: "Output", value: "{size} · {pixels}" },
      ],
    },
    tool: {
      variant: "dark",
      heading: "Make your passport photo with no watermark",
      subheading:
        "Same live AU spec, same checks. The dark layout is for focus; nothing is uploaded until you choose a photo.",
      ctaLabel: "Make my photo",
    },
    useCase: {
      variant: "cards",
      eyebrow: "Who uses the maker",
      heading: "Use it to skip the studio booking and keep the file clean",
      body:
        "For applicants with a reasonable portrait who need the correct file without a trip to a photo shop. It is built for consistent passport output, not for studio retouching.",
      documentName: "Australian passport",
      authority: "Australian Passport Office (DFAT)",
      authorityUrl: SOURCE.passportPhotos.url,
      audience: [
        "Applicants with a clear home portrait",
        "People who need a quick digital file",
        "Parents who would rather retake at home than queue",
      ],
      bullets: [
        {
          title: "No watermark on the download",
          text: "There is nothing to remove after download and no subscription to cancel.",
        },
        {
          title: "Automatic AU crop",
          text: "The engine finds the face and applies the AU crop from head height and eye position.",
        },
        {
          title: "JPEG and 4 × 6 print sheet",
          text: "One session covers an online form and a paper form.",
        },
      ],
      caveat:
        "Australian passport guidance does not allow retouching or background replacement, and printed photos have separate paper and printing requirements. Unlike makers that swap your background automatically, this one flags a corrected background so you can retake it. Check the official photo guide before you use the file.",
    },
    specsVariant: "card",
    howVariant: "timeline",
    how: [
      {
        title: "Choose your best source portrait",
        text: "Sharp, straight-on, evenly lit and taken against a plain wall. A better source means fewer retries.",
      },
      {
        title: "Let the maker set the crop",
        text: "Face detection drives the crop. Background status, head height, eye line and file size are reported from the engine.",
      },
      {
        title: "Download the JPEG and the sheet",
        text: "Use the JPEG for online applications. The 4 × 6 sheet suits forms that accept a physical photo.",
      },
    ],
    trust: {
      variant: "band",
      eyebrow: "The maker promise",
      heading: "No watermark, no subscription, price shown first",
      guaranteeTitle: "Clean files, one price",
      guaranteeText:
        "The JPEG and print sheet are clean files. The price appears on the preview page before you download, and there is no subscription to cancel.",
      privacyText:
        "No account or gallery. The preview is local, we do not store the original, and the provider holds the result only for the download flow.",
      acceptanceText:
        "We do not promise 100% acceptance. The maker checks technical measurements, not whether the Passport Office will approve your expression, likeness or print method.",
    },
    faqVariant: "accordion",
    faqs: [
      {
        question: "Is this Australian passport photo maker free?",
        answer:
          "The price for your country, in your local currency, is shown on the preview page after your photo is processed and before you download. There is no account or subscription.",
      },
      {
        question: "Does the maker add a watermark?",
        answer:
          "No. The downloaded JPEG and the 4 × 6 sheet are clean files.",
      },
      {
        question: "Can I make a baby or child passport photo?",
        answer:
          "Yes, as long as the face is clear and facing the camera. For children under three the Passport Office accepts an open mouth, but no other person or object can be in the photo.",
      },
      {
        question: "What if the crop is not what I expected?",
        answer:
          "The crop is chosen by face detection, so there is no drag handle. Use a source with more headroom, both shoulders in frame and the face centred, then process it again.",
      },
      {
        question: "Is the output accepted for an Australian passport?",
        answer:
          "It gives you the right size, format and checks, but the Passport Office decides acceptance. It does not allow edited backgrounds or retouching. Printed photos must be dye-sublimation on heavy glossy paper.",
      },
    ],
    unique: {
      kind: "workflow",
      eyebrow: "What the maker does",
      heading: "From portrait to usable passport photo in four steps",
      intro:
        "The maker does the crop and the checks, then gets out of the way. There is no brush, filter or face editor, because those work against passport rules.",
      items: [
        {
          title: "Face detection",
          text: "The engine builds the crop around head height and eye position rather than a generic centre crop.",
          meta: "Automatic",
          tone: "good",
        },
        {
          title: "Background check",
          text: "It reports whether the original background passed and flags when it was corrected. For documents that forbid editing, that flag matters.",
          meta: "Flagged",
          tone: "warning",
        },
        {
          title: "Measured output",
          text: "Size, file size, format, head height and eye line come from the result, not a decorative progress bar.",
          meta: "Reported",
          tone: "good",
        },
        {
          title: "Two downloads",
          text: "A full-resolution JPEG for upload and a 4 × 6 sheet with eight copies for paper forms.",
          meta: "Ready",
          tone: "good",
        },
      ],
      aside: {
        title: "Do not use the maker to beautify",
        text: "Retouching, smoothing, face reshaping, filters and background replacement are not acceptable for Australian passport photos. Start with a clean camera image and let the tool handle only size and crop.",
        bullets: [
          "No beauty filters before upload",
          "No editing of facial features",
          "Use a photo less than six months old",
        ],
      },
    },
    final: {
      variant: "bold",
      eyebrow: "Make the photo",
      heading: "Make your Australian passport photo with no watermark",
      body: "Upload a clear portrait and get a clean, sized JPEG and print sheet.",
      ctaLabel: "Make my photo",
    },
    related: [
      "australian-passport-photo",
      "australian-passport-photo-online",
      "australian-passport-photo-template",
      "australian-passport-photo-size",
      "australian-passport-photo-checker",
    ],
    sources: [SOURCE.passportPhotos, SOURCE.passportGuidelines, SOURCE.passportCameraGuide],
    evidence: [
      { query: "australian passport size photo maker free", impressions: 27, position: 17.6 },
      { query: "australian passport size photo maker", impressions: 2, position: 32.5 },
      { query: "australian passport generator", impressions: 2, position: 13.0 },
      { query: "convert photo to australian passport size free", impressions: 2, position: 8.5 },
    ],
  },
];