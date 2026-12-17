import type { LandingPage } from "@/content/types";
import { SOURCE } from "@/content/sources";

export const passportPages: LandingPage[] = [
  {
    slug: "australian-passport-photo",
    cluster: "passport",
    primaryKeyword: "australian passport photo",
    h1: "Australian Passport Photo, Made to the Current Spec",
    metaTitle: "Australian Passport Photo | Make a Compliant Photo Online",
    metaDescription:
      "Make an Australian passport photo online: upload a portrait, get the right 35 × 45 mm crop, check the background, then download a JPEG or 4 × 6 print sheet.",
    ogKicker: "Australian passport photo",
    theme: {
      accent: "#0F5D46",
      accent2: "#D9F0B0",
      ink: "#10251E",
      paper: "#F5F1E6",
      onAccent: "#FFFFFF",
    },
    motif: "grid",
    sections: ["tool", "specs", "useCase", "how", "unique", "trust", "faq", "related", "final"],
    hero: {
      variant: "split",
      eyebrow: "Australian passport photos",
      h1: "Australian Passport Photo, Made to the Current Spec",
      subheading:
        "Upload one clear portrait. The AU photo engine crops it, checks the face and background, and gives you a JPEG and a 4 × 6 print sheet in minutes.",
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
      heading: "Upload your passport portrait",
      subheading:
        "Use a sharp, front-facing photo against a plain light wall. It is sent to the engine as soon as you choose it.",
      ctaLabel: "Make my passport photo",
    },
    useCase: {
      variant: "split",
      eyebrow: "Who it is for",
      heading: "For an Australian passport application you are about to lodge",
      body:
        "This is for adults renewing or applying for a passport, parents organising a child's application, and anyone replacing a lost, stolen or damaged passport. It prepares the photo; you still complete the application with the Australian Passport Office.",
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
          title: "Digital or printed",
          text: "Download a JPEG for an online upload, or a 4 × 6 sheet with four passport-size copies for a paper form.",
        },
        {
          title: "Same engine checks either way",
          text: "The photo is checked for the live AU size, head position, eye line and background before you download it.",
        },
        {
          title: "No account to manage",
          text: "There is no sign-up and no photo library. The preview lives in your browser tab and the download is immediate.",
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
        text: "The AU engine finds the face, sets the head and eye position, checks the background and exports the compliant crop.",
      },
      {
        title: "Download what you need",
        text: "Save the 413 × 531 px JPEG for an online form, or the 4 × 6 sheet if the application asks for printed photos.",
      },
    ],
    trust: {
      variant: "panels",
      eyebrow: "The assurance",
      heading: "Checked before you download",
      guaranteeTitle: "Technical-error reprocessing promise",
      guaranteeText:
        "If a technical fault in our processing produces the wrong file or a broken download, we will reprocess the photo free. This does not cover a rejection that comes from the photo itself, such as editing, expression or print quality.",
      privacyText:
        "There is no account and no database. Your photo is held in memory while it is processed, and the original is not kept by us. The provider hosts the result so you can download it; see the privacy policy for the full retention position.",
      acceptanceText:
        "The Australian Passport Office makes the final decision. We show the engine's measured checks so you can spot the obvious issues before you lodge, and we tell you when a background has been auto-corrected because that matters for this document.",
    },
    faqVariant: "accordion",
    faqs: [
      {
        question: "How big is an Australian passport photo?",
        answer:
          "The Passport Office accepts photos 35–40 mm wide and 45–50 mm high, with the face 32–36 mm from chin to crown. This tool's live spec sets the engine's output; you can see the exact millimetre and pixel values in the spec section above.",
      },
      {
        question: "Can I take my Australian passport photo at home?",
        answer:
          "Yes, if the application accepts a photo you supply. Use a plain white or light grey wall, even lighting and no filters. If you need printed photos, the Passport Office requires professional-quality dye-sublimation prints on heavy glossy paper, so a digital file and a photo printer are the practical route.",
      },
      {
        question: "Will my photo be accepted by the Passport Office?",
        answer:
          "We check the measurable parts: size, head height, eye line, top margin, background and file format. The Passport Office also assesses expression, lighting, image quality, recency and whether the photo was edited. Its decision is final, and its current guidance should always be checked before you lodge.",
      },
      {
        question: "What if the tool says the background was corrected?",
        answer:
          "The engine detected that the original background did not meet its check and normalised it. Australian passport guidance does not permit background removal or replacement, so retake the photo against a plain wall if you are applying for a passport, then upload it again.",
      },
    ],
    unique: {
      kind: "rules",
      eyebrow: "The rules that matter",
      heading: "What the Australian passport photo actually requires",
      intro:
        "A good photo is less about the camera and more about the things systems check: head size, position, background and a true likeness. Use the live spec for the numbers and this page for the practical guardrails.",
      items: [
        {
          title: "Right head size",
          text: "The face must fill most of the frame, from chin to crown. The engine measures this as a percentage of image height and reports the result after processing.",
          meta: "Checked automatically",
          tone: "good",
        },
        {
          title: "Eyes on the right line",
          text: "The eye line has a target band measured from the bottom of the image. A photo taken from below or above often lands outside it.",
          meta: "Checked automatically",
          tone: "good",
        },
        {
          title: "Plain background, no editing",
          text: "Use a white or light grey wall with no shadows. Do not remove the background, smooth skin or change facial features.",
          meta: "Official rule",
          tone: "warning",
        },
        {
          title: "Less than six months old",
          text: "The application asks for a recent photo. Processing cannot verify when the photo was taken, so this is one check you have to make yourself.",
          meta: "You check",
          tone: "neutral",
        },
      ],
      aside: {
        title: "Print quality is separate",
        text: "If you are submitting printed passport photos, the Passport Office requires dye-sublimation prints on heavy glossy paper. A home inkjet 4 × 6 sheet may be fine for other forms, but not for an Australian passport.",
        bullets: [
          "Use a professional photo printer for passport prints",
          "Print at 100% and cut to the finished size",
          "Take the digital JPEG as well as the sheet",
        ],
      },
    },
    final: {
      variant: "bold",
      eyebrow: "Ready when you are",
      heading: "Make your Australian passport photo now",
      body:
        "Upload a clear portrait, review the measured checks, and download the digital JPEG or print sheet. No account, no watermark.",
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
      "Modest direct demand for the head term; the wider Australian passport cluster carries the category through checker, online, app, maker, size and template queries.",
  },
  {
    slug: "australian-passport-photo-checker",
    cluster: "passport",
    primaryKeyword: "australian passport photo checker",
    h1: "Australian Passport Photo Checker",
    metaTitle: "Australian Passport Photo Checker | Size, Head & Background",
    metaDescription:
      "Check an Australian passport photo against the live AU spec. Upload a portrait to see size, head height, eye line and background results, then fix it.",
    ogKicker: "Passport photo checker",
    theme: {
      accent: "#0B3B66",
      accent2: "#BFE3F2",
      ink: "#0B1D2A",
      paper: "#F2F7FA",
      onAccent: "#FFFFFF",
    },
    motif: "halftone",
    sections: ["unique", "tool", "specs", "useCase", "how", "trust", "faq", "related", "final"],
    hero: {
      variant: "blueprint",
      eyebrow: "Checker + fixer",
      h1: "Australian Passport Photo Checker",
      subheading:
        "Upload the photo you already have. See how the AU engine measures its size, head height, eye line and background — and download a corrected crop if you want one.",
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
      heading: "Check the photo you already have",
      subheading:
        "This checker runs the same engine that builds the compliant crop, so the report you see uses real processing metrics rather than a mock score.",
      ctaLabel: "Check and fix my photo",
    },
    useCase: {
      variant: "cards",
      eyebrow: "Who it is for",
      heading: "For the photo sitting in your camera roll",
      body:
        "Use it when you already took a photo and want to know whether its dimensions, head placement and background are close enough before you spend time on an application. It is also useful for comparing two portraits and choosing the stronger one.",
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
          text: "The report uses the head-height, eye-position, top-margin and background fields returned by the AU engine.",
        },
        {
          title: "A corrected file if it passes",
          text: "If the engine succeeds, you get the 413 × 531 px JPEG and the 4 × 6 sheet in the same flow.",
        },
        {
          title: "A clear list of what it cannot tell",
          text: "Expression, glasses, lighting quality and photo age are outside the returned metrics. We flag those as manual checks rather than pretending to score them.",
        },
      ],
      caveat:
        "A successful check is not an acceptance decision. Do not use background editing or retouching for an Australian passport photo; the Passport Office explicitly requires a plain background and no editing. Check the source photo's age and image quality yourself.",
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
        title: "Fix the source or use the result",
        text: "If a check is off, retake with more headroom or a flatter background. If it passes, download the corrected JPEG or print sheet.",
      },
    ],
    trust: {
      variant: "statement",
      eyebrow: "How we report",
      heading: "A checker that admits what it does not know",
      guaranteeTitle: "Transparent results",
      guaranteeText:
        "We report the values the engine actually returns. We do not invent a pass percentage or turn an uncounted facial check into a green tick. If a metric is outside the target, it is shown as something to review.",
      privacyText:
        "Nothing is uploaded until you choose a photo. Processing is server-side, and we do not keep the photo in an account. The provider holds the result link for the download.",
      acceptanceText:
        "The checker helps you find technical problems early. It cannot guarantee that an officer will accept the expression, lighting, print or likeness, so those remain manual checks.",
    },
    faqVariant: "cards",
    faqs: [
      {
        question: "Is the Australian passport photo checker free?",
        answer:
          "Yes. There is no charge to upload, check and download the processed result during launch. You do not need an account or a card.",
      },
      {
        question: "What does the checker measure?",
        answer:
          "It reports the output dimensions, head height as a percentage of the image, eye-line position, top margin, background status, file size and file format. Those values come from the live AU spec and the engine's processing result.",
      },
      {
        question: "Why does it mark the background as corrected?",
        answer:
          "When the engine does not detect a plain background, it can normalise the background. For an Australian passport, the Passport Office requires a plain background and does not permit background removal or replacement. If this happens, retake against a plain wall rather than relying on the corrected result.",
      },
      {
        question: "Can I check a baby's or child's passport photo?",
        answer:
          "Yes. The tool can process a clear photo of a baby or child, but the face-detection step needs a visible, front-on face. For children under three, the Passport Office accepts an open mouth; no other person or object can appear in the photo.",
      },
    ],
    unique: {
      kind: "checklist",
      eyebrow: "Before you press check",
      heading: "Four things the engine needs to see",
      intro:
        "The processing step is automatic, but its accuracy depends on what is in the source photo. A quick pass over these four points will save a wasted attempt.",
      items: [
        {
          title: "The whole face in frame",
          text: "Include the full head, both edges of the face and the chin, plus space above the crown. Do not crop a selfie at the forehead.",
          tone: "good",
        },
        {
          title: "A plain, light background",
          text: "A wall is ideal. Doorways, plants, shadows and other people in the background are all working against the check.",
          tone: "good",
        },
        {
          title: "Even light with no flash",
          text: "Face a window or use soft front lighting. Turn off flash so there is no shine on the forehead or glasses.",
          tone: "good",
        },
        {
          title: "No styling filters",
          text: "Beauty modes, skin smoothing and face reshaping can make the image fail a biometric likeness check, and they are not compliant for an Australian passport photo.",
          tone: "warning",
        },
      ],
      aside: {
        title: "What it will not tell you",
        text: "The result data does not grade your expression, whether your eyes are open, whether you are wearing glasses, the photo's age, or the final print quality. Check these against the official guide before you lodge.",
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
        "Upload a current portrait, read the actual checks, and fix the source before you send it with a passport application.",
      ctaLabel: "Check my photo",
    },
    related: [
      "australian-passport-photo",
      "australian-passport-photo-size",
      "passport-photo-background-remover-australia",
      "australian-passport-photo-maker",
      "australian-passport-photo-online",
    ],
    sources: [SOURCE.passportPhotos, SOURCE.passportGuidelines],
    evidence: [
      { query: "australian passport photo checker", clicks: 18, impressions: 132, position: 11.23 },
      { query: "passport photo checker australia", clicks: 11, impressions: 49, position: 6.53 },
      { query: "australia passport photo checker", clicks: 4, impressions: 24, position: 15.7 },
    ],
  },
  {
    slug: "australian-passport-photo-online",
    cluster: "passport",
    primaryKeyword: "australian passport photo online",
    h1: "Australian Passport Photo Online",
    metaTitle: "Australian Passport Photo Online | No App or Kiosk Needed",
    metaDescription:
      "Make an Australian passport photo online in your browser. Upload from your phone or computer, preview the crop, and download a JPEG or 4 × 6 print sheet.",
    ogKicker: "Online passport photo",
    theme: {
      accent: "#075A77",
      accent2: "#BDE9F3",
      ink: "#0A2430",
      paper: "#F0FAFC",
      onAccent: "#FFFFFF",
    },
    motif: "rings",
    sections: ["specs", "tool", "useCase", "how", "unique", "trust", "faq", "related", "final"],
    hero: {
      variant: "frame",
      eyebrow: "Browser-based",
      h1: "Australian Passport Photo Online",
      subheading:
        "No app store, no kiosk and no trip to town. Open this page on your phone or laptop, upload a portrait, and download a properly sized Australian photo.",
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
      heading: "Make your passport photo online",
      subheading:
        "There is nothing to install. Choose a photo, review it, and use the same AU engine that powers our other Australian document tools.",
      ctaLabel: "Make my photo online",
    },
    useCase: {
      variant: "editorial",
      eyebrow: "Who it is for",
      heading: "For an online application while the photo is the only thing left",
      body:
        "This is for people who have a good portrait and want to turn it into the right file without installing software. It suits online passport applications, supporting forms that ask for a passport-style JPEG, and anyone who needs a print sheet for a paper form.",
      documentName: "Australian passport",
      authority: "Australian Passport Office (DFAT)",
      authorityUrl: SOURCE.passportPhotos.url,
      audience: [
        "Applicants working from a laptop or phone",
        "People without a printer or local photo shop nearby",
        "Anyone who needs both a digital file and a printed copy",
      ],
      bullets: [
        {
          title: "One page, one job",
          text: "Upload, review seven measured checks, and download. There are no dashboards, libraries or accounts between you and the file.",
        },
        {
          title: "Preview before upload",
          text: "You see your selected photo before the processing request is sent, so a wrong file does not become a wasted attempt.",
        },
        {
          title: "The same standards as the other tools",
          text: "The Australian configuration is shared across this site and shown live in the spec strip.",
        },
      ],
      caveat:
        "Australian passport guidance requires an unedited photo, so background change, retouching and facial edits are off the table. Some passport transactions still require printed photos or an in-person application; check which route you are using. Our output is a prepared photo, not an application lodgement.",
    },
    specsVariant: "strip",
    howVariant: "steps",
    how: [
      {
        title: "Choose a portrait from your device",
        text: "Phone photo, camera download or a scan of an existing print all work, as long as the face is clear and the background is plain.",
      },
      {
        title: "Let the browser prepare the upload",
        text: "As soon as you choose a photo, it is sent to the engine for face, background and crop checks. There is no extra button to press.",
      },
      {
        title: "Download the right version",
        text: "Use the JPEG for an online form or the 4 × 6 sheet when you need physical copies. The sheet has four copies and cut marks.",
      },
    ],
    trust: {
      variant: "band",
      eyebrow: "What online means here",
      heading: "A real tool, not an email-and-wait service",
      guaranteeTitle: "No queue, no account",
      guaranteeText:
        "Your photo is processed in the request you press, not placed in a queue for a human to come back to. If the engine returns a technical fault, reprocess it free.",
      privacyText:
        "The site has no login and no photo history. The preview is local to your browser; the processing request goes server-side to the provider and the result is downloaded through this site.",
      acceptanceText:
        "Online convenience does not change the rules. The Passport Office still decides acceptance and does not allow an edited background. We surface the data so you can act before lodging.",
    },
    faqVariant: "split",
    faqs: [
      {
        question: "Do I need to download an app?",
        answer:
          "No. The tool runs in a modern desktop or mobile browser. On a phone, the upload control can open your camera so you can take a photo and use it straight away.",
      },
      {
        question: "When is my photo uploaded?",
        answer:
          "Only when you choose it. Nothing is sent while the page is open, and the photo you pick is sent to the server straight away so the result is ready in one step.",
      },
      {
        question: "Does it work with iPhone HEIC photos?",
        answer:
          "Yes. A HEIC or HEIF photo is converted to JPEG in your browser for preview and upload. If that conversion is not supported, the page will tell you and you can export the photo as JPG from Photos.",
      },
      {
        question: "Can I get printed photos through the post?",
        answer:
          "We do not offer a postal printing service. You can download the 4 × 6 sheet, but the Passport Office's printed-photo rules require dye-sublimation on heavy glossy paper, so use a professional photo printer for those prints.",
      },
    ],
    unique: {
      kind: "digital",
      eyebrow: "The browser workflow",
      heading: "What a no-install passport photo tool should do",
      intro:
        "Online does not have to mean vague. This workflow uploads nothing until you choose a photo and gives you the file immediately after the check.",
      items: [
        {
          title: "Local preview first",
          text: "Your selected image is shown in the browser before upload. No server-side thumbnail is created while you are still deciding.",
          meta: "Local",
          tone: "good",
        },
        {
          title: "Server-side key",
          text: "The photo service key never appears in the page source or your browser. All processing calls go through a route handler.",
          meta: "Server route",
          tone: "good",
        },
        {
          title: "Immediate result",
          text: "The result and its measured checks come back in the same request. There is no email, no waiting room and no account.",
          meta: "Immediate",
          tone: "good",
        },
        {
          title: "Both formats",
          text: "The digital JPEG and a print-ready 4 × 6 sheet are available from the result screen so you can choose what the form needs.",
          meta: "JPEG + sheet",
          tone: "good",
        },
      ],
      aside: {
        title: "Best browser experience",
        text: "Use a current version of Chrome, Safari, Firefox or Edge. If you are on a phone, place it on a stable surface for the portrait and avoid digital zoom.",
        bullets: [
          "Allow enough time for the 8–20 second processing step",
          "Keep the tab open until your download appears",
          "Turn off any beauty or portrait filters in the camera app",
        ],
      },
    },
    final: {
      variant: "compact",
      eyebrow: "No install needed",
      heading: "Make your Australian passport photo online",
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
  {
    slug: "australian-passport-photo-app",
    cluster: "passport",
    primaryKeyword: "passport photo app australia",
    h1: "Passport Photo App Australia",
    metaTitle: "Passport Photo App Australia | Works in Your Browser",
    metaDescription:
      "Use an app-style passport photo tool for Australia without the download: shoot on your phone, upload, preview and save a correctly sized JPEG or print sheet.",
    ogKicker: "Passport photo app",
    theme: {
      accent: "#4B1F4D",
      accent2: "#E6C0E8",
      ink: "#200C21",
      paper: "#FAF3FA",
      onAccent: "#FFFFFF",
    },
    motif: "dots",
    sections: ["useCase", "specs", "tool", "unique", "how", "trust", "faq", "related", "final"],
    hero: {
      variant: "phone",
      eyebrow: "App-style, no install",
      h1: "Passport Photo App Australia",
      subheading:
        "The convenience of a passport photo app, without the download or the account. Take a photo on your phone, upload it here, and save the prepared file.",
      ctaLabel: "Open the photo tool",
      photo: "hijab",
      chips: [
        { label: "On mobile", value: "Camera capture" },
        { label: "HEIC", value: "Converted" },
        { label: "Price", value: "Free" },
      ],
    },
    tool: {
      variant: "studio",
      heading: "Use the photo tool on your phone",
      subheading:
        "If you are reading this on your phone, pick a photo from your camera roll or take one now. The preview and processing work the same way as on a desktop.",
      ctaLabel: "Make my passport photo",
    },
    useCase: {
      variant: "split",
      eyebrow: "Who it is for",
      heading: "For people who want the app experience without another install",
      body:
        "Use this if you are applying from your phone and do not want to hand a photo to an app with its own account and photo library. The web tool works in the browser, uploads only the photo you choose, and gives you the file directly.",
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
          title: "No app store",
          text: "Nothing is installed, nothing needs updating, and there is no app permission to review before you start.",
        },
        {
          title: "Camera capture on mobile",
          text: "The upload area includes a camera option on small screens so you can take a new portrait rather than hunt through old photos.",
        },
        {
          title: "Same result engine",
          text: "The browser app calls the same server-side AU engine and shows the same live specification as the desktop tools.",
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
        text: "Tap the upload button or the camera option if you are on a small screen. Select a clear, front-on portrait.",
      },
      {
        title: "Review the preview",
        text: "The selected image is prepared in your browser. HEIC photos from an iPhone are converted to JPEG before upload.",
      },
      {
        title: "Download the prepared photo",
        text: "The engine reports its checks and returns the JPEG. The print sheet is there too if you need paper copies.",
      },
    ],
    trust: {
      variant: "panels",
      eyebrow: "The app you do not install",
      heading: "Convenience with fewer loose ends",
      guaranteeTitle: "No account to forget",
      guaranteeText:
        "There is no profile, password or photo library to manage. If a technical fault on our side breaks the result, reprocess free with the same photo.",
      privacyText:
        "Nothing is uploaded until you choose a photo. We do not store the original in a database, and the processed result is hosted by the provider for download.",
      acceptanceText:
        "The tool checks the measurable parts and tells you what it cannot verify. The Passport Office's requirements on expression, editing, recency and print quality still apply.",
    },
    faqVariant: "cards",
    faqs: [
      {
        question: "Is there an Australian passport photo app for iPhone or Android?",
        answer:
          "This tool is a browser app: it works on iPhone, Android, tablet and desktop without an app-store download. If you are on a phone, the upload area includes a camera option for taking a new photo.",
      },
      {
        question: "Can I take the photo with the same phone I am using?",
        answer:
          "Yes. Use the camera option or your normal camera app, then choose the photo from your camera roll. For a steadier result, ask someone to hold the phone at eye level or rest it on a stable surface.",
      },
      {
        question: "Do I need to create an account?",
        answer:
          "No. There is no sign-up, no login and no stored history. The processing request is tied to the upload, not a profile.",
      },
      {
        question: "Why does the app not let me choose my own crop?",
        answer:
          "The crop is based on face detection so the head size and eye line land within the AU spec. If the framing is wrong, upload a photo with more space above the head or more of the shoulders visible rather than dragging a crop box.",
      },
    ],
    unique: {
      kind: "workflow",
      eyebrow: "App behaviour",
      heading: "An app-style experience, without the app-store baggage",
      intro:
        "The useful parts of a passport photo app are speed, camera access and a file you can use immediately. We kept those and left out the account, subscription and gallery.",
      items: [
        {
          title: "Open and go",
          text: "There is no onboarding. The upload control and privacy note are on the same screen as the tool.",
          meta: "One page",
          tone: "good",
        },
        {
          title: "Camera or camera roll",
          text: "On mobile you can open the camera directly, or pick an existing photo. HEIC files are supported through browser conversion.",
          meta: "Mobile",
          tone: "good",
        },
        {
          title: "Private by default",
          text: "Nothing is uploaded until you choose a photo. We do not ask for contacts, location or photo-library access.",
          meta: "Minimal data",
          tone: "good",
        },
        {
          title: "Use it on any device",
          text: "The layout adapts to a phone, and the result downloads the same way on a laptop if you started the process there.",
          meta: "Responsive",
          tone: "good",
        },
      ],
      aside: {
        title: "One caveat",
        text: "A web app can take a good portrait, but it cannot replace a proper camera setup if your phone's front camera is soft or cracked. Check the preview at full size before submitting.",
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
      heading: "Use the passport photo app in your browser",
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
  {
    slug: "australian-passport-photo-maker",
    cluster: "passport",
    primaryKeyword: "australian passport size photo maker free",
    h1: "Australian Passport Photo Maker",
    metaTitle: "Australian Passport Photo Maker | Free and No Watermark",
    metaDescription:
      "Make an Australian passport photo in minutes. Upload a portrait, let the AU engine crop and check it, then download a watermark-free JPEG and 4 × 6 sheet.",
    ogKicker: "Passport photo maker",
    theme: {
      accent: "#23281F",
      accent2: "#D7F171",
      ink: "#12150E",
      paper: "#F5F5EF",
      onAccent: "#FFFFFF",
    },
    motif: "diagonal",
    sections: ["tool", "unique", "useCase", "specs", "how", "trust", "faq", "related", "final"],
    hero: {
      variant: "camera",
      eyebrow: "Studio-dark, no studio prices",
      h1: "Australian Passport Photo Maker",
      subheading:
        "Upload a portrait. The engine sets the crop, checks the face and background, and gives you a clean JPEG and print sheet without a watermark.",
      ctaLabel: "Make my photo free",
      photo: "senior",
      chips: [
        { label: "Cost", value: "Free" },
        { label: "Watermark", value: "None" },
        { label: "Output", value: "{size} · {pixels}" },
      ],
    },
    tool: {
      variant: "dark",
      heading: "Make your photo in the darkroom",
      subheading:
        "Same live AU spec, same checks. The dark studio layout is just for focus — nothing is uploaded until you choose a photo.",
      ctaLabel: "Make my photo free",
    },
    useCase: {
      variant: "cards",
      eyebrow: "Who it is for",
      heading: "For anyone who wants the photo sorted without a studio booking",
      body:
        "Use the maker when you have a reasonable portrait and need the correct file. It is aimed at applicants who want to avoid a trip to a photo shop, not at professional photographers producing studio work.",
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
          title: "Free to use",
          text: "There is no charge, no trial limit and no watermark to remove after download.",
        },
        {
          title: "Automatic crop",
          text: "The engine finds the face and applies the AU crop. It is built for consistency, not for artistic framing.",
        },
        {
          title: "Prints and pixels",
          text: "You get the digital JPEG plus a 4 × 6 sheet, so one session covers an online form and a paper form.",
        },
      ],
      caveat:
        "The maker cannot turn a photo into an unedited one. Australian passport guidance does not allow retouching or background replacement, and printed photos must meet separate paper and printing requirements. Check the official photo guide before you use the file.",
    },
    specsVariant: "card",
    howVariant: "timeline",
    how: [
      {
        title: "Choose your best source portrait",
        text: "Sharp, straight-on, evenly lit and taken against a plain wall. The better the source, the less you have to redo.",
      },
      {
        title: "Let the maker do the setup",
        text: "Face detection drives the crop. Background status, head height, eye line and file size are reported from the engine.",
      },
      {
        title: "Download and keep the sheet",
        text: "Use the JPEG for online applications. The 4 × 6 sheet is handy for forms that accept a physical copy of the photo.",
      },
    ],
    trust: {
      variant: "band",
      eyebrow: "The maker promise",
      heading: "Free does not mean a watermark or a catch",
      guaranteeTitle: "No watermark, no upsell",
      guaranteeText:
        "The downloaded JPEG and print sheet are clean files. There is no paywall between the check and the download, and no subscription to cancel.",
      privacyText:
        "No account or gallery. The preview is local, the original is not stored by us, and the provider holds the result only for the download flow.",
      acceptanceText:
        "The maker checks technical measurements, not whether the Passport Office will approve your expression, likeness or print method. Those rules are still yours to check.",
    },
    faqVariant: "accordion",
    faqs: [
      {
        question: "Is this Australian passport photo maker free?",
        answer:
          "Yes. Upload, process and download are free during launch, and there is no watermark on the JPEG or print sheet.",
      },
      {
        question: "Can I make a passport photo for my baby or child?",
        answer:
          "Yes, as long as the face is clear and facing the camera. For children under three, the Passport Office accepts an open mouth, but no other person or object can be in the photo.",
      },
      {
        question: "What happens if the crop is not what I expected?",
        answer:
          "The engine chooses the crop from face detection, so there is no manual drag handle. Try a source with more headroom, both shoulders in frame and the face centred, then process it again.",
      },
      {
        question: "Is the output accepted for an Australian passport?",
        answer:
          "It gives you the right size, format and checks, but the Passport Office decides acceptance. It does not allow edited backgrounds or retouching, so use an unedited photo taken against a plain wall. Printed photos must be dye-sublimation on heavy glossy paper.",
      },
    ],
    unique: {
      kind: "workflow",
      eyebrow: "What the maker does",
      heading: "A quiet pipeline from portrait to usable file",
      intro:
        "The maker is deliberately small: it does the crop and the checks, then gets out of the way. There is no design canvas, brush tool or face editor, because those would work against passport rules.",
      items: [
        {
          title: "Face detection",
          text: "The engine looks for a likely face and builds the crop around head height and eye position rather than a generic centre crop.",
          meta: "Automatic",
          tone: "good",
        },
        {
          title: "Background check",
          text: "It reports whether the original background passed, and flags when it has been corrected. For documents that forbid editing, that flag matters.",
          meta: "Flagged",
          tone: "warning",
        },
        {
          title: "Measured output",
          text: "Size, file size, format, head height and eye line come from the result, not from a decorative progress bar.",
          meta: "Reported",
          tone: "good",
        },
        {
          title: "Two downloads",
          text: "A full-resolution JPEG for upload and a 4 × 6 print sheet with four copies for paper forms.",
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
      heading: "Use the free Australian passport photo maker",
      body: "Upload a clear portrait and get a clean, sized JPEG and print sheet.",
      ctaLabel: "Make my photo free",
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
