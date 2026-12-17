import type { LandingPage } from "@/content/types";
import { SOURCE } from "@/content/sources";

export const cardPages: LandingPage[] = [
  {
    slug: "proof-of-age-card-photo",
    cluster: "card",
    primaryKeyword: "proof of age card photo",
    h1: "Proof of Age Card Photo",
    metaTitle: "Proof of Age Card Photo | Can You Use a Photo at Home?",
    metaDescription:
      "Most Australian proof-of-age cards take the photo at the application centre. Check limited photo-kit routes and prepare a supplied photo only if a form asks.",
    ogKicker: "Proof of Age card photo",
    theme: {
      accent: "#4A2C63",
      accent2: "#E3CCF0",
      ink: "#1F0F2B",
      paper: "#F8F2FB",
      onAccent: "#FFFFFF",
    },
    motif: "confetti",
    sections: ["unique", "tool", "useCase", "how", "specs", "trust", "faq", "related", "final"],
    hero: {
      variant: "ticket",
      eyebrow: "Proof of Age and photo cards",
      h1: "Proof of Age Card Photo",
      subheading:
        "Most proof-of-age cards capture your photo at the application centre. If a kit or form asks you to supply one under a limited scheme, this tool prepares the passport-style image.",
      ctaLabel: "Prepare a supplied photo",
      photo: "teenGirl",
      stamp: "ID",
      chips: [
        { label: "Most states", value: "Photo taken in person" },
        { label: "WA photo card", value: "Limited photo kit" },
        { label: "Tool output", value: "{pixels}" },
      ],
    },
    tool: {
      variant: "minimal",
      heading: "Prepare a photo for a proof-of-age photo kit",
      subheading:
        "Do not upload a card photo here expecting it to go to a government agency. Use the tool only if a form accepts a supplied passport-style photo.",
      ctaLabel: "Prepare a supplied photo",
    },
    useCase: {
      variant: "cards",
      eyebrow: "Who it is for",
      heading: "For a proof-of-age card photo that a form asks you to supply",
      body:
        "This page is for people checking whether they can use a home photo for a proof-of-age card. Usually, the answer is no: the issuing agency takes the photo at a service centre or approved agency. Some limited photo-kit routes exist for people who cannot attend, and those may accept a supplied photo.",
      documentName: "Proof of Age / Photo Card",
      authority: "State and territory issuing agencies",
      authorityUrl: SOURCE.vicProofOfAge.url,
      audience: [
        "People checking whether a proof-of-age card accepts an upload",
        "Applicants approved for a limited photo kit",
        "Anyone preparing for a photo appointment",
      ],
      bullets: [
        {
          title: "Usually captured in person",
          text: "State and territory card agencies generally take the photo at a service centre or participating agency.",
          },
        {
          title: "Limited photo kits",
          text: "Some jurisdictions allow a postal photo kit for people who cannot attend. The kit's instructions decide whether a supplied photo is accepted.",
        },
        {
          title: "No card-issuer connection",
          text: "This site is not connected to any state or territory card agency and cannot apply for the card or upload to its systems.",
        },
      ],
      caveat:
        "The photo is captured in person for most proof-of-age cards. A limited photo-kit or postal route may be available in some states, and it may have its own size and background rules. The engine uses the AU passport configuration; check the issuing agency's current instructions before you use the photo.",
    },
    specsVariant: "strip",
    howVariant: "cards",
    how: [
      {
        title: "Confirm the card's photo route",
        text: "Read the issuing agency's page for your state or territory. Check whether you need to attend, or whether a photo kit is available.",
      },
      {
        title: "Prepare the photo only if allowed",
        text: "If a photo kit accepts a supplied image, use a recent, unedited portrait against a plain light background.",
      },
      {
        title: "Follow the kit's instructions",
        text: "Print or upload the photo exactly as the kit says. Keep a copy for your records.",
      },
    ],
    trust: {
      variant: "statement",
      eyebrow: "The proof-of-age assurance",
      heading: "We would rather you know the photo is captured in person",
      guaranteeTitle: "Technical photo faults reprocessed free",
      guaranteeText:
        "If a processing fault produces a broken file, rerun it free. We cannot provide the card or make you eligible for a photo-kit exception.",
      privacyText:
        "No account and no retained gallery. Nothing is uploaded until you choose a photo; the result is only used for your download.",
      acceptanceText:
        "The card-issuing agency decides what photo it accepts. Most proof-of-age cards will take the photo themselves.",
    },
    faqVariant: "cards",
    faqs: [
      {
        question: "Can I upload my own photo for a proof-of-age card?",
        answer:
          "For most Australian proof-of-age and photo cards, no. The photo is taken at the application centre or a participating agency. Some agencies offer a limited photo kit for people who cannot attend; check the current rules for your state or territory.",
      },
      {
        question: "Which states have a photo kit for a proof-of-age card?",
        answer:
          "Availability varies and can change. The WA Photo Card, for example, advertises a photo kit for limited circumstances such as a medical condition or temporary absence. Check the issuing agency for your state or territory.",
      },
      {
        question: "Can I reuse a passport photo for my proof-of-age card?",
        answer:
          "If the agency captures the photo in person, no. If a photo kit allows a supplied photo, check its size and recency requirements. A passport-style photo may be suitable, but the kit's instructions always take priority.",
      },
      {
        question: "Does this tool apply for the card?",
        answer:
          "No. It prepares a photo for a form that accepts one. It does not connect to any card agency and cannot make an application or check eligibility.",
      },
    ],
    unique: {
      kind: "cardFacts",
      eyebrow: "State of play",
      heading: "Where a proof-of-age photo comes from",
      intro:
        "Proof-of-age cards are issued by state and territory agencies, and their photo processes are not identical. The common theme is in-person capture, with limited exceptions.",
      items: [
        {
          title: "Victoria",
          text: "The Victorian Proof of Age card is lodged at a participating agency, and the agency takes the photo for the application.",
          meta: "In person",
          tone: "good",
        },
        {
          title: "New South Wales",
          text: "The NSW Photo Card is a Service NSW product, and Service NSW captures the photo as part of the application.",
          meta: "In person",
          tone: "good",
        },
        {
          title: "Western Australia",
          text: "Applications are generally made in person. WA also provides a photo kit route for limited situations such as a medical condition or temporary absence.",
          meta: "Limited kit",
          tone: "warning",
        },
        {
          title: "Everywhere else",
          text: "Check your state or territory agency directly. The photo route, including any photo kit, is set by the issuer, not by this site.",
          meta: "Check the issuer",
          tone: "neutral",
        },
      ],
      aside: {
        title: "What a proof-of-age photo should look like",
        text: "If a kit does accept a supplied photo, start with the same basics: an unedited, recent portrait, full face, neutral expression, plain light background and no other people.",
        bullets: [
          "A current photo of the person applying",
          "Plain, light-coloured background",
          "No filters, beauty mode or background replacement",
        ],
      },
    },
    final: {
      variant: "split",
      eyebrow: "If a kit asks",
      heading: "Prepare a proof-of-age photo for a supplied-photo form",
      body: "Check the issuer first, then upload a recent portrait if the form accepts one.",
      ctaLabel: "Prepare a supplied photo",
    },
    related: [
      "working-with-children-check-photo",
      "nsw-driver-licence-photo",
      "wa-driver-licence-photo",
      "australian-passport-photo",
      "australian-passport-photo-checker",
    ],
    sources: [SOURCE.vicProofOfAge, SOURCE.nswPhotoCard, SOURCE.waPhotoCard],
    evidence: [
      { query: "passport photo australia", impressions: 12, position: 33.2 },
    ],
    gapNote:
      "No proof-of-age or photo-card rows in the six-month query export. The page addresses a real user question (can I supply my own photo?) and avoids implying an upload route that most card agencies do not offer.",
  },
  {
    slug: "working-with-children-check-photo",
    cluster: "card",
    primaryKeyword: "working with children check photo",
    h1: "Working With Children Check Photo",
    metaTitle: "Working With Children Check Photo | WWCC Photo Requirements",
    metaDescription:
      "Victoria accepts a supplied photo for a Working with Children Check. Prepare a JPG that meets the pixel, background and lighting rules, and see state differences.",
    ogKicker: "WWCC photo",
    theme: {
      accent: "#0E4D3C",
      accent2: "#C8E8DA",
      ink: "#06211A",
      paper: "#F2FAF6",
      onAccent: "#FFFFFF",
    },
    motif: "grid",
    sections: ["useCase", "unique", "specs", "tool", "trust", "how", "faq", "related", "final"],
    hero: {
      variant: "split",
      eyebrow: "Working With Children Check",
      h1: "Working With Children Check Photo",
      subheading:
        "Victoria publishes specific rules for a WWCC photo uploaded online. Prepare a JPG that meets the pixel, background and expression requirements here, then check your state's process.",
      ctaLabel: "Prepare my WWCC photo",
      photo: "hijab",
      chips: [
        { label: "Victoria", value: "Photo upload possible" },
        { label: "Minimum", value: "406 × 521 px" },
        { label: "Format", value: "JPG" },
      ],
    },
    tool: {
      variant: "card",
      heading: "Prepare a WWCC photo upload",
      subheading:
        "Use a clear, neutral portrait against a plain light background. The result is a 413 × 531 px JPEG, which exceeds Victoria's published minimum of 406 × 521 px.",
      ctaLabel: "Prepare my WWCC photo",
    },
    useCase: {
      variant: "split",
      eyebrow: "Who it is for",
      heading: "For a Victorian Working with Children Check photo upload",
      body:
        "Use this if you are applying for a Working with Children Check in Victoria and the online form asks you to upload a new photo. The state publishes photo rules for the upload. Other states and territories run different processes, so check before you reuse the file.",
      documentName: "Working with Children Check (WWCC)",
      authority: "Victorian Government / Service Victoria",
      authorityUrl: SOURCE.vicWwccPhoto.url,
      audience: [
        "Victorian WWCC applicants uploading a new photo",
        "Volunteers and workers renewing a WWCC",
        "People checking whether their phone photo meets the upload rules",
      ],
      bullets: [
        {
          title: "Minimum pixels",
          text: "Victoria specifies a minimum of 406 × 521 px, JPG or JPEG, and under 5 MB. The engine's JPEG output is 413 × 531 px.",
        },
        {
          title: "Photo conditions",
          text: "The photo must be sharp, in colour, well lit with no shadows, against a plain light background, with a neutral expression and a strong face-to-background contrast.",
        },
        {
          title: "State differences",
          text: "NSW's WWCC process uses identity verification and can match against a licence or photo card. Do not assume the Victorian upload rules apply nationwide.",
        },
      ],
      caveat:
        "The Victorian rules also require the photo to be less than 12 months old and to show only the head and shoulders. The engine cannot verify the capture date or the full expression. NSW and other jurisdictions use different identity processes, so check the agency running your check.",
    },
    specsVariant: "table",
    howVariant: "timeline",
    how: [
      {
        title: "Check your application's photo step",
        text: "See whether your online WWCC form asks for a new photo, and confirm your state or territory's requirements.",
      },
      {
        title: "Upload a clear portrait",
        text: "Use a recent, unedited photo on a plain light wall. The engine crops and reports the measurable checks.",
      },
      {
        title: "Download the JPEG and upload it",
        text: "Use the downloaded 413 × 531 px JPEG in the photo field. Keep a copy in case the application needs it again.",
      },
    ],
    trust: {
      variant: "band",
      eyebrow: "The WWCC assurance",
      heading: "Useful for a real upload, honest about the limits",
      guaranteeTitle: "Reprocess technical faults free",
      guaranteeText:
        "If a processing fault corrupts the file, rerun it free. We cannot confirm your identity, WWCC eligibility or the outcome of a check.",
      privacyText:
        "No account and no retained photo library. Nothing is uploaded until you choose a photo; the provider result is used for your download.",
      acceptanceText:
        "The WWCC agency decides whether the photo is accepted. Victoria's published minimum is met by the engine's output, but the agency also checks image quality and identity.",
    },
    faqVariant: "accordion",
    faqs: [
      {
        question: "Does a Working with Children Check need a photo?",
        answer:
          "It depends on the state. Victoria publishes requirements for a WWCC photo upload and may ask for a new photo when you apply online. NSW uses identity verification and, for renewals, face verification against a photo on record. Check the instructions from the agency handling your check.",
      },
      {
        question: "Does the tool's 413 × 531 px photo meet Victoria's minimum?",
        answer:
          "Victoria's published minimum is 406 × 521 px. The engine outputs 413 × 531 px, so it exceeds the minimum. The file also needs to meet the agency's other requirements, including recency, expression, background and quality.",
      },
      {
        question: "Can I use a photo from my phone for a WWCC?",
        answer:
          "Yes, if it is sharp, evenly lit, against a plain light background and shows your head and shoulders. Avoid beauty filters and do not edit the background.",
      },
      {
        question: "Does this tool submit my WWCC application?",
        answer:
          "No. It prepares the image only. You upload it to the official application and complete the identity steps yourself.",
      },
    ],
    unique: {
      kind: "cardFacts",
      eyebrow: "State differences",
      heading: "One check, different photo processes",
      intro:
        "The Working with Children Check is administered by state and territory agencies. The photo step is not identical across them, so confirm which process applies before preparing a file.",
      items: [
        {
          title: "Victoria",
          text: "Publishes photo rules for a WWCC upload: sharp, colour, JPG, at least 406 × 521 px, under 5 MB, plain light background, neutral expression, head and shoulders only.",
          meta: "Upload rules",
          tone: "good",
        },
        {
          title: "New South Wales",
          text: "The online WWCC uses identity verification. Renewing online can involve face verification matched to the photo on a driver licence or photo card rather than a new photo upload.",
          meta: "Identity / face match",
          tone: "neutral",
        },
        {
          title: "Other jurisdictions",
          text: "Processes vary. Check your state or territory before you prepare a file; some will capture a photo as part of the application instead of asking for an upload.",
          meta: "Check the agency",
          tone: "warning",
        },
        {
          title: "The engine's output",
          text: "A 413 × 531 px JPEG, generated from a portrait and checked against the live AU configuration. It meets Victoria's pixel minimum but not every agency's process.",
          meta: "This tool",
          tone: "good",
        },
      ],
      aside: {
        title: "The expressions and lighting matter",
        text: "Victoria's list includes a neutral expression, eyes open, no shadows, strong face-to-background contrast and a sharp image. The engine can flag measurable face geometry and background, but it cannot confirm all of those.",
        bullets: [
          "Neutral expression",
          "Plain light background",
          "Photo less than 12 months old",
        ],
      },
    },
    final: {
      variant: "bold",
      eyebrow: "WWCC photo",
      heading: "Prepare a Working With Children Check photo",
      body: "Upload a clear portrait and download a JPEG for the official photo field.",
      ctaLabel: "Prepare my WWCC photo",
    },
    related: [
      "proof-of-age-card-photo",
      "immicard-photo",
      "australian-citizenship-photo",
      "australian-passport-photo",
      "australian-passport-photo-checker",
    ],
    sources: [SOURCE.vicWwccPhoto, SOURCE.nswWwcc],
    evidence: [
      { query: "passport photo australia", impressions: 12, position: 33.2 },
    ],
    gapNote:
      "No WWCC-specific rows in the six-month query export. The page targets a concrete Victorian upload requirement and distinguishes it from NSW's identity-based process.",
  },
  {
    slug: "immicard-photo",
    cluster: "card",
    primaryKeyword: "immicard photo",
    h1: "ImmiCard Photo",
    metaTitle: "ImmiCard Photo | Passport-Quality Photo for Your ImmiCard",
    metaDescription:
      "Prepare a passport-quality photo for an ImmiCard application. Upload a clear, unedited portrait, let the AU engine crop it, and download the JPEG you need.",
    ogKicker: "ImmiCard photo",
    theme: {
      accent: "#0D5A64",
      accent2: "#C4E4E9",
      ink: "#071D23",
      paper: "#F1F8FA",
      onAccent: "#FFFFFF",
    },
    motif: "arc",
    sections: ["tool", "useCase", "specs", "unique", "trust", "how", "faq", "related", "final"],
    hero: {
      variant: "passport",
      eyebrow: "ImmiCard",
      h1: "ImmiCard Photo",
      subheading:
        "Home Affairs asks for a passport-quality photograph — not a selfie. Upload a clear portrait, let the AU engine set the crop and checks, and download the JPEG.",
      ctaLabel: "Prepare my ImmiCard photo",
      photo: "hijab",
      stamp: "ImmiCard",
      chips: [
        { label: "Document", value: "ImmiCard" },
        { label: "Selfies", value: "Not accepted" },
        { label: "Engine", value: "{pixels}" },
      ],
    },
    tool: {
      variant: "studio",
      heading: "Prepare a passport-quality ImmiCard photo",
      subheading:
        "Use a clear, front-on portrait against a plain neutral background. No filters, no selfie angle and no editing; the result is a JPEG you can attach or print as instructed.",
      ctaLabel: "Prepare my ImmiCard photo",
    },
    useCase: {
      variant: "editorial",
      eyebrow: "Who it is for",
      heading: "For an ImmiCard application that asks for a photograph",
      body:
        "This is for a visa holder applying for an ImmiCard who has been asked to provide a passport-quality photograph of the head and shoulders. Home Affairs says not to send a selfie. The page prepares the image; it does not apply for the ImmiCard or assess eligibility.",
      documentName: "ImmiCard",
      authority: "Department of Home Affairs",
      authorityUrl: SOURCE.immicardStepByStep.url,
      audience: [
        "ImmiCard applicants preparing a passport-quality photo",
        "People whose first attempt was a selfie or a blurry photo",
        "Anyone asked to provide a new photograph",
      ],
      bullets: [
        {
          title: "Passport-quality, not a selfie",
          text: "Home Affairs guidance for ImmiCard says not to send selfies and to use a passport-quality photograph of the head and shoulders.",
        },
        {
          title: "Plain neutral background",
          text: "Use a neutral background with a smooth surface, such as an internal wall or a plain non-glossy white door.",
        },
        {
          title: "No Home Affairs link",
          text: "This tool prepares a photo. It is not an ImmiCard application, does not access your visa record and does not upload to ImmiAccount.",
        },
      ],
      caveat:
        "Home Affairs decides whether an ImmiCard is issued and what photo it accepts. Its step-by-step guidance says to scan a passport-quality photograph rather than send a selfie. Check your current ImmiCard instructions for how to attach the photo and whether a scan or digital image is required.",
    },
    specsVariant: "card",
    howVariant: "steps",
    how: [
      {
        title: "Read the ImmiCard photo request",
        text: "Check your ImmiCard application instructions for what to provide and how to attach it. Do not send a selfie.",
      },
      {
        title: "Take a clean passport-style portrait",
        text: "Stand against a plain smooth background, face the camera and use even light. Ask someone to take the photo from the front.",
      },
      {
        title: "Download and attach it",
        text: "Use the JPEG as your application instructs. If the application asks for a scan or print, use the photo accordingly.",
      },
    ],
    trust: {
      variant: "panels",
      eyebrow: "The ImmiCard assurance",
      heading: "No selfie, no shortcuts",
      guaranteeTitle: "Reprocess technical faults free",
      guaranteeText:
        "If a processing fault creates a malformed file, rerun it free. We cannot apply for the ImmiCard or confirm that your identity documents are sufficient.",
      privacyText:
        "No account and no photo library. Nothing is uploaded until you choose a photo; the provider result is used for your download.",
      acceptanceText:
        "The Department of Home Affairs decides ImmiCard eligibility and whether the photo meets its requirements. The tool is independent of the Department.",
    },
    faqVariant: "cards",
    faqs: [
      {
        question: "Can I use a selfie for an ImmiCard photo?",
        answer:
          "Home Affairs' ImmiCard guidance says not to send selfies and to use a passport-quality photograph of the head and shoulders. Use a front-facing photo taken by someone else or a timer at eye level.",
      },
      {
        question: "What does an ImmiCard photo need?",
        answer:
          "The photo should show the full head including hair, the face, nose and both eyes, facing the camera. Use a neutral background with a smooth surface and keep other people and objects out of the frame. Follow the current Home Affairs instructions for how to provide it.",
      },
      {
        question: "What size does the ImmiCard photo need to be?",
        answer:
          "Use the live AU spec for this site's output and check your ImmiCard instructions for any specific size or attachment requirement. The engine's JPEG is a passport-style image, but the Department may ask for a scan of a physical photo.",
      },
      {
        question: "Does this tool apply for an ImmiCard?",
        answer:
          "No. It only prepares an image. You lodge the ImmiCard application and provide the photo through the Department's process.",
      },
    ],
    unique: {
      kind: "cardFacts",
      eyebrow: "ImmiCard notes",
      heading: "What makes a photo look like an ImmiCard photo",
      intro:
        "The ImmiCard is an identity document issued to certain visa holders. Its photo guidance is focused on a clear, passport-quality image with no selfie styling.",
      items: [
        {
          title: "Not a selfie",
          text: "A selfie arm, a tilted angle or a stretched close-up is not the look. Use a front-on photo of the head and shoulders.",
          meta: "Official note",
          tone: "warning",
        },
        {
          title: "Neutral, smooth background",
          text: "Home Affairs mentions a neutral background with a smooth surface, such as an internal wall or a plain non-glossy white door.",
          meta: "Background",
          tone: "good",
        },
        {
          title: "Full head and face",
          text: "The full head, hair, face, nose and eyes should be visible. No other people, furniture, cups or objects in the background.",
          meta: "Framing",
          tone: "good",
        },
        {
          title: "No editing",
          text: "Do not remove or replace the background or retouch the face. Start with a plain background and let the tool handle size and crop.",
          meta: "Real likeness",
          tone: "warning",
        },
      ],
      aside: {
        title: "Not an application",
        text: "An ImmiCard has its own eligibility rules and application process. This page only handles the photo. Check the Department of Home Affairs for the application itself.",
        bullets: [
          "Prepare a passport-quality photo",
          "Use a neutral smooth background",
          "Follow the ImmiCard instructions",
        ],
      },
    },
    final: {
      variant: "split",
      eyebrow: "ImmiCard",
      heading: "Prepare your ImmiCard photo",
      body: "Upload a passport-style portrait and download the JPEG for your application.",
      ctaLabel: "Prepare my ImmiCard photo",
    },
    related: [
      "australian-passport-photo",
      "australian-citizenship-photo",
      "australia-visa-photo",
      "working-with-children-check-photo",
      "australian-passport-photo-checker",
    ],
    sources: [SOURCE.immicard, SOURCE.immicardStepByStep, SOURCE.facialImage],
    evidence: [
      { query: "australia immigration photo requirements", impressions: 6, position: 1.0 },
      { query: "immigration photo checker", clicks: 1, impressions: 2, position: 2.0 },
    ],
    gapNote:
      "No direct ImmiCard rows in the export. The page responds to the surrounding immigration-photo demand and the brief's ImmiCard requirement.",
  },
];
