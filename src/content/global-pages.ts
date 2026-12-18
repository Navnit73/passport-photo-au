import { SOURCE } from "@/content/sources";
import type { LandingPage } from "@/content/types";

/**
 * Pages built from Search Console demand that sits outside the Australian
 * document set: ICAO, a multi-country checker and the passports Australians
 * most often renew from here. Each page owns one query cluster; see
 * `primaryKeyword` and `evidence`. Slugs reuse the domain's earlier URLs.
 *
 * Heading map (same JSON shape, no new fields):
 *   H1 = h1 / hero.h1        one per page; ranking phrase first, tool modifier after
 *   H2 = tool.heading, useCase.heading, unique.heading, trust.heading, final.heading
 *   H3 = bullets[].title, how[].title, unique.items[].title, faqs[].question
 *
 * Compact Keyword rule: one page = one ready-to-use query (country + tool + modifier).
 * Pages already ranking 4-6 on a requirements/size phrase keep that phrase in the
 * H1 and metaTitle, and take a tool-intent compact keyword as primaryKeyword so the
 * page converts the traffic it already earns.
 *
 *   icao-standard-photograph            -> "icao standard photo converter online"
 *   passport-photo-checker              -> "passport photo checker online"
 *   uk-passport-photo-requirements-tool -> "uk passport photo requirements checker"
 */

const GLOBAL_SOURCE = {
  icao: { label: "International Civil Aviation Organization (ICAO) — Doc 9303", url: "https://www.icao.int/" },
  ukPhotos: { label: "GOV.UK — Photos for passports", url: "https://www.gov.uk/photos-for-passports" },
  nzPassports: { label: "Te Tari Taiwhenua — New Zealand Passports", url: "https://www.passports.govt.nz/" },
  inz: { label: "Immigration New Zealand", url: "https://www.immigration.govt.nz/" },
  indiaPassport: { label: "Passport Seva — Ministry of External Affairs, India", url: "https://www.passportindia.gov.in/" },
  sriLankaImmigration: { label: "Department of Immigration and Emigration, Sri Lanka", url: "https://www.immigration.gov.lk/" },
  nepalPassport: { label: "Department of Passports, Nepal", url: "https://nepalpassport.gov.np/" },
} as const;

const sharedPrivacy =
  "Nothing is uploaded until you choose a photo. Processing runs on our server through the photo provider, and we do not keep an account or photo library.";

const priceAnswer =
  "The price for your country, in your local currency, is shown on the preview page after your photo is processed and before you download. There is no account or subscription.";

export const globalPages: LandingPage[] = [
  /* ------------------------------------------------------------------ */
 {
    slug: "icao-standard-photograph",
    cluster: "tool",
    primaryKeyword: "icao standards photo online",
    h1: "ICAO Standards Photo Maker & Checker: Convert Your Photo Online",
    metaTitle: "ICAO Standards Photo Checker & Maker Online | AusiPix",
    metaDescription:
      "Check or convert your photo to ICAO standards online. Pick your country and get a measured crop with head height, eye line and background checks.",
    ogKicker: "ICAO photo tool",
    motif: "grid",
    sections: ["tool", "specs", "visuals", "how", "useCase", "unique", "trust", "faq", "related", "final"],
    hero: {
      variant: "split",
      eyebrow: "ICAO Doc 9303 photo",
      h1: "ICAO Standards Photo Maker & Checker: Convert Your Photo Online",
      subheading:
        "Photo rejected as not valid per ICAO standards? Upload one portrait, choose the country on your form, and get a crop measured against that country's live spec.",
      ctaLabel: "Check & make my ICAO photo",
      photo: "man",
      chips: [
        { label: "Size", value: "{size}" },
        { label: "Head height", value: "{head}" },
        { label: "Eye line", value: "{eye}" },
      ],
    },
    tool: {
      variant: "studio",
      heading: "Check and convert your photo to ICAO standards",
      subheading:
        "Pick the issuing country first. ICAO sets the face rules; each country sets its own size, pixels and background on top.",
      ctaLabel: "Convert my photo",
    },
    useCase: {
      variant: "split",
      eyebrow: "When you need it",
      heading: "Use it when a form or portal asks for an ICAO compliant photo",
      body:
        "ICAO Doc 9303 is the international specification for machine-readable travel documents. It sets the face rules (pose, expression, lighting, focus and frame fill) but not one universal print size, so a photo can be ICAO compliant and still the wrong size for your form. This tool applies the face rules and your country's size together.",
      documentName: "ICAO compliant passport or visa photo",
      authority: "ICAO, applied by each issuing country",
      authorityUrl: GLOBAL_SOURCE.icao.url,
      audience: [
        "Passport, visa or travel document forms that ask for photos to ICAO standards",
        "Applicants told their photo is not valid as per ICAO standards, or who see an ICAO compliance issue on an upload portal",
        "Anyone who needs to check a photo before paying a studio or lodging an application",
      ],
      bullets: [
        { title: "Face geometry measured", text: "Head height, eye position and top margin are measured from the detected face, not guessed from the file." },
        { title: "Country size applied", text: "The final size, pixels and background come from the country you select." },
        { title: "Manual checks listed", text: "Expression, glasses glare and image age appear as manual checks, because the engine does not score them." },
      ],
      caveat:
        "ICAO compliance is a technical baseline. The issuing authority decides whether a photo is accepted, and some countries add rules such as no glasses or a specific background colour.",
    },
    specsVariant: "card",
    visuals: {
      eyebrow: "ICAO photo reference",
      heading: "What an ICAO Doc 9303 check looks like",
      intro:
        "Four reference diagrams showing how AusiPix measures face geometry, pose and lighting, background rules, and the 4 × 6 print output.",
      items: [
        {
          src: "/photos/icao-standard-photograph/icao-biometric-spec.webp",
          width: 1240,
          height: 1268,
          alt: "AusiPix ICAO Doc 9303 biometric specification diagram of an adult woman cropped to 35 by 45 mm with 31.5 to 36 mm head height and 22.5 to 29.2 mm eye line",
          title: "1. Biometric crop & eye-line measurements",
          caption: "Crown-to-chin head height (75.0%), eye height from bottom (50.2%), and 8.0% top margin checked against 35 × 45 mm.",
        },
        {
          src: "/photos/icao-standard-photograph/icao-pose-lighting-check.webp",
          width: 1536,
          height: 1024,
          alt: "AusiPix comparison of a compliant front-on ICAO passport photo against four rejected examples: head tilt, glasses glare, smile and side wall shadows",
          title: "2. Pose, expression & lighting comparison",
          caption: "Compares common rejection causes — head tilt, glasses glare, smile, and side wall shadows — against a compliant front-on portrait.",
        },
        {
          src: "/photos/icao-standard-photograph/icao-background-framing.webp",
          width: 1536,
          height: 1024,
          alt: "AusiPix ICAO background and head-frame fill diagram showing accepted plain white and light grey walls versus busy or AI-edited backdrops",
          title: "3. Plain background & frame fill rules",
          caption: "Illustrates 75% head-to-frame fill and shows why natural plain light walls pass while patterned or AI-replaced backdrops fail.",
        },
        {
          src: "/photos/icao-standard-photograph/icao-print-sheet-4x6.webp",
          width: 1536,
          height: 1024,
          alt: "AusiPix single 35 by 45 mm digital JPEG passport photo beside a 4 by 6 inch 300 DPI print sheet holding eight 35 by 45 mm ICAO photos",
          title: "4. Digital JPEG & 4 × 6 print sheet",
          caption: "Outputs both a single country-sized JPEG (413 × 531 px for 35 × 45 mm) and an 8-copy 4 × 6 inch 300 DPI sheet with cut guides.",
        },
      ],
    },
    howVariant: "steps",
    how: [
      { title: "Choose the country", text: "Select the country whose passport or visa you are applying for. Australia is selected by default. Size and background follow your choice." },
      { title: "Upload one portrait", text: "Use a front-facing photo with the whole head, a plain light background and even light. Skip filters and beauty modes." },
      { title: "Read the checks and download", text: "See the measured head height, eye line and background, then save the JPEG or the 4 × 6 print sheet. If a value is out of range, retake the photo and upload again." },
    ],
    trust: {
      variant: "band",
      eyebrow: "What the check covers",
      heading: "ICAO checks reported as measurements, not a score",
      guaranteeTitle: "Real metrics",
      guaranteeText:
        "Each result lists the values the engine returns for the selected country. We do not show an invented ICAO score.",
      privacyText: sharedPrivacy,
      acceptanceText:
        "Passing the measurable ICAO checks does not guarantee acceptance. The issuing office or upload portal reviews likeness, expression and image quality.",
    },
    faqVariant: "accordion",
    faqs: [
      {
        question: "What is an ICAO standard photo?",
        answer:
          "A portrait that meets the face-image requirements in ICAO Doc 9303: front-on and neutral, eyes open and visible, even lighting with no shadows, sharp focus and a plain background, with the head filling a set share of the frame. Countries build their passport photo rules on it.",
      },
      {
        question: "Is there a free ICAO photo checker?",
        answer: priceAnswer,
      },
      {
        question: "How do I make a photo ICAO compliant?",
        answer:
          "Start with a good source photo: face the camera, keep a neutral expression, use soft even light and stand in front of a plain light wall. Then upload it here, pick your country and let the tool crop it to that country's size and head-height range. Check the measured values before you download.",
      },
      {
        question: "What size is an ICAO standard photo?",
        answer:
          "ICAO does not fix one print size. Many countries use 35 × 45 mm, others use 2 × 2 in or a different pixel size. Choose your country in the tool and the spec section shows the exact live values.",
      },
      {
        question: "Why is my photo not valid as per ICAO standards?",
        answer:
          "Usual causes are a head too small or too large in the frame, shadows on the face or background, a tilted head, glare on glasses, a busy background or a filtered selfie. Upload it here to see which measured value is out of range.",
      },
      {
        question: "What does an \"ICAO compliance issue\" message mean on an upload portal?",
        answer:
          "It means the portal's automatic check found something it could not accept. Messages that mention light usually point to shadows, glare or uneven exposure. Retake the photo in soft, even light facing a window, then run it through this tool to see the head height, eye line and background measurements before you upload again.",
      },
      {
        question: "My form asks for 2 photos to ICAO standards. Do I need a special pair?",
        answer:
          "ICAO sets how the face must look, while your form sets how many photos you need and at what size. Choose the country on your form, then download a single JPEG or use the 4 × 6 print sheet, which fits eight 35 × 45 mm copies, if your form uses that size.",
      },
      {
        question: "Can I use a phone selfie for an ICAO photo?",
        answer:
          "You can use a phone photo if it is front-on, evenly lit, in focus and taken against a plain light background. Selfies shot from close up distort the face, and filters or retouching can make a photo invalid, so ask someone to take it from a little further away.",
      },
      {
        question: "Does an ICAO compliant photo guarantee my application is accepted?",
        answer:
          "No. Passing the measurable checks removes the most common technical problems, but the issuing authority makes the final decision and may apply extra rules such as no glasses or a specific background colour.",
      },
    ],
    unique: {
      kind: "rules",
      eyebrow: "What the converter checks",
      heading: "Six ICAO portrait rules the converter works to",
      intro: "Country specs differ on size and background colour, but these face-image rules appear almost everywhere.",
      items: [
        { title: "Front-on and level", text: "Face the camera straight on, head not tilted or turned.", tone: "good" },
        { title: "Neutral expression", text: "Mouth closed, no smile, eyes open and clearly visible.", tone: "good" },
        { title: "Even lighting", text: "No shadows across the face or behind the head, and no flash glare.", tone: "good" },
        { title: "Head fills the frame", text: "Chin to crown must sit inside the country's head-height range.", tone: "good" },
        { title: "Plain background", text: "A single light colour with no pattern, objects or other people.", tone: "good" },
        { title: "No editing", text: "Beauty filters, retouching and replaced backgrounds can make a photo invalid.", tone: "warning" },
      ],
      aside: {
        title: "ICAO is the floor, not the ceiling",
        text: "Some countries go further than ICAO. Check your country's own rules before you lodge.",
        bullets: ["Glasses may be banned outright", "Background colour may be white, not grey", "Printed photos may need a studio"],
      },
    },
    final: {
      variant: "bold",
      eyebrow: "ICAO photo in a minute",
      heading: "Upload a portrait and get a measured ICAO standards photo",
      body: "Choose the country, check the face geometry and download a JPEG or print sheet.",
      ctaLabel: "Check & make my ICAO photo",
    },
    related: ["passport-photo-checker", "australian-passport-photo-checker", "uk-passport-photo-requirements-tool"],
    sources: [GLOBAL_SOURCE.icao, SOURCE.passportPhotos],
    evidence: [
      { query: "icao standard photo", clicks: 6, impressions: 477, position: 4.38 },
      { query: "icao standards photo", clicks: 1, impressions: 315, position: 5.28 },
      { query: "icao photo standards", clicks: 2, impressions: 154, position: 5.7 },
      { query: "icao standard facial photo", impressions: 122, position: 5.17 },
      { query: "icao standards photo online free", clicks: 14, impressions: 84, position: 5.17 },
    ],
    gapNote:
      "Latest Search Console data: 'icao standards photo online free' is the top query (159 clicks, 1,150 impressions). The page answers it honestly in the FAQ (price shown before download) instead of claiming 'free'. Other demand clusters now covered: checker intent ('icao photo checker', 30 clicks), maker/converter intent, 'photo is not valid as per icao standards', portal 'compliance issue' messages and '2 photos to icao standards'. Refresh the evidence block with positions when you next export.",
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "passport-photo-checker",
    cluster: "tool",
    primaryKeyword: "passport photo checker online",
    h1: "Passport Photo Checker Online: 60+ Countries, Check and Fix in One Step",
    metaTitle: "Passport Photo Checker Online | 60+ Countries",
    metaDescription:
      "Passport photo checker for 60+ countries. Pick the country, upload a photo and see size, head height, eye line and background results in seconds.",
    ogKicker: "Multi-country checker",
    motif: "dots",
    sections: ["tool", "specs", "how", "useCase", "unique", "trust", "faq", "related", "final"],
    hero: {
      variant: "split",
      eyebrow: "Online photo checker",
      h1: "Passport Photo Checker Online: 60+ Countries, Check and Fix in One Step",
      subheading:
        "Choose the country, upload the photo you already have and see every measured check against that country's live spec. Fix it in the same step if something is off.",
      ctaLabel: "Check my photo",
      photo: "studio",
      chips: [
        { label: "Countries", value: "60+" },
        { label: "Checks", value: "7 measured" },
        { label: "Account", value: "Not needed" },
      ],
    },
    tool: {
      variant: "studio",
      heading: "Check a passport or visa photo for any country",
      subheading: "Select the issuing country, then upload the photo you want to test.",
      ctaLabel: "Check my photo",
    },
    useCase: {
      variant: "split",
      eyebrow: "When to use it",
      heading: "Test the photo before the government form rejects it",
      body:
        "Online passport and visa forms often reject a photo after you have filled in everything else. Run it through the checker first: the report shows which measured value is out of range for your country, so you know whether to retake or just re-crop.",
      documentName: "Passport or visa photo, any supported country",
      authority: "The issuing country's passport or immigration office",
      authorityUrl: GLOBAL_SOURCE.icao.url,
      audience: ["People renewing a foreign passport from Australia", "Visa applicants checking a digital photo", "Anyone whose upload was rejected"],
      bullets: [
        { title: "Country-specific results", text: "Size, pixels, background, head height and eye line come from the selected country's configuration." },
        { title: "Check and fix together", text: "If the source photo is usable, the corrected JPEG and print sheet are ready straight away." },
        { title: "Australian photo?", text: "For an Australian passport, use the dedicated Australian checker, which covers the Passport Office's extra rules." },
      ],
      caveat:
        "A clean check covers measurable properties only. Expression, likeness, glasses and photo age remain your responsibility, and the issuing office decides acceptance.",
    },
    specsVariant: "card",
    howVariant: "steps",
    how: [
      { title: "Pick the country", text: "Choose from the supported list; each has its own spec." },
      { title: "Upload your photo", text: "JPG, PNG and HEIC from a phone all work." },
      { title: "Read the report", text: "See pass, review or fail on each measured check, plus the corrected file." },
    ],
    trust: {
      variant: "band",
      eyebrow: "Why trust the result",
      heading: "The engine that makes the photo is the one that checks it",
      guaranteeTitle: "No fake scores",
      guaranteeText: "Every line in the report is a value returned by the processing engine for your chosen country.",
      privacyText: sharedPrivacy,
      acceptanceText: "No checker can promise acceptance. We show what was measured and what you still need to check by eye.",
    },
    faqVariant: "accordion",
    faqs: [
      {
        question: "Is the passport photo checker free?",
        answer: priceAnswer,
      },
      {
        question: "Which countries does the passport photo checker support?",
        answer:
          "More than 60, including Australia, the UK, New Zealand, India, Sri Lanka, Nepal, the US, Canada, China and the Schengen Area. The full list is in the country menu inside the tool.",
      },
      {
        question: "What does the passport photo checker test?",
        answer:
          "Output size and pixels, head height, eye-line position, top margin, background, file size and file format, each against the selected country's live spec.",
      },
      {
        question: "Can it check a visa photo too?",
        answer:
          "Yes, where the visa uses the same photo spec as that country's passport. If the visa form lists different dimensions, follow the form.",
      },
    ],
    unique: {
      kind: "checklist",
      eyebrow: "Read your report",
      heading: "What each passport photo check result means and how to fix it",
      intro: "The checker returns one line per measured property. Here is how to act on each.",
      items: [
        { title: "Size and pixels", text: "Fixed automatically in the corrected file. No retake needed.", tone: "good" },
        { title: "Head height", text: "Too small usually means the photo was taken too far away. Retake closer.", tone: "neutral" },
        { title: "Eye line and top margin", text: "Leave space above the head in the original so the crop can centre you.", tone: "neutral" },
        { title: "Background", text: "Shadows or patterns behind you are the most common failure. Use a plain wall.", tone: "warning" },
      ],
    },
    final: {
      variant: "bold",
      eyebrow: "Check it now",
      heading: "Check your passport photo before you upload it to the form",
      body: "Pick the country, check the photo and fix it in under a minute.",
      ctaLabel: "Check my photo",
    },
    related: ["australian-passport-photo-checker", "icao-standard-photograph", "uk-passport-photo-requirements-tool"],
    sources: [GLOBAL_SOURCE.icao],
    evidence: [
      { query: "passport photo checker", clicks: 13, impressions: 143, position: 10.68 },
      { query: "photo checker", clicks: 1, impressions: 33, position: 11.12 },
      { query: "passport photo check", clicks: 7, impressions: 28, position: 3.0 },
      { query: "check passport photo", clicks: 3, impressions: 12, position: 5.75 },
    ],
  },

  /* ------------------------------------------------------------------ */
 {
    slug: "uk-passport-photo-requirements-tool",
    cluster: "international",
    countryCode: "GB",
    primaryKeyword: "uk passport photo checker online",
    h1: "UK Passport Photo Checker: Check Requirements and Make a British Passport Photo Online",
    metaTitle: "UK Passport Photo Checker & Requirements | Make a UK Photo",
    metaDescription:
      "UK passport photo checker for {size} photos on a {background} background. Upload a portrait, check head height and eye line, then make your British photo.",
    ogKicker: "UK passport photo",
    motif: "stripes",
    sections: ["tool", "specs", "how", "useCase", "unique", "trust", "faq", "related", "final"],
    hero: {
      variant: "split",
      eyebrow: "British passport photo",
      h1: "UK Passport Photo Checker: Check Requirements and Make a British Passport Photo Online",
      subheading:
        "Not sure your photo will pass? Upload a portrait and get it checked against the live UK spec for size, head height, eye line and background.",
      ctaLabel: "Check my UK photo",
      photo: "senior",
      stamp: "GB",
      chips: [
        { label: "Size", value: "{size}" },
        { label: "Pixels", value: "{pixels}" },
        { label: "Background", value: "{background}" },
      ],
    },
    tool: {
      variant: "studio",
      heading: "Check and make a UK passport photo",
      subheading: "United Kingdom is already selected. Use a photo taken in the last month against a plain light wall.",
      ctaLabel: "Check my photo",
    },
    useCase: {
      variant: "split",
      eyebrow: "For British passport applicants, including those abroad",
      heading: "Check your photo before the GOV.UK passport application",
      body:
        "British citizens, including those living in Australia, apply or renew through GOV.UK and upload a digital photo. The tool crops your portrait to the UK configuration and checks the measurable requirements, so the online photo check is less likely to send you back.",
      documentName: "UK (British) passport",
      authority: "HM Passport Office, GOV.UK",
      authorityUrl: GLOBAL_SOURCE.ukPhotos.url,
      audience: [
        "Anyone renewing or applying for a British passport who wants to check the photo first",
        "Parents applying for a child's first British passport",
        "Applicants whose GOV.UK photo check failed",
        "British citizens abroad, including in Australia, without a nearby UK photo booth",
      ],
      bullets: [
        { title: "UK-sized digital JPEG", text: "The JPEG is sized to the UK configuration for the online application." },
        { title: "Measured UK checks", text: "Head height, eye line and background are reported against the UK spec." },
        { title: "Manual GOV.UK rules listed", text: "Rules on glasses, expression and photo age are listed for you to confirm." },
      ],
      caveat:
        "HM Passport Office runs its own photo check during the application and makes the final decision. Read the GOV.UK photo rules before you submit.",
    },
    specsVariant: "card",
    howVariant: "steps",
    how: [
      { title: "Take a fresh photo", text: "GOV.UK wants a recent photo: plain light background, no glasses, neutral expression, nothing covering your face." },
      { title: "Upload and check", text: "The UK spec is applied and each measured requirement is reported, including head height, eye line and background." },
      { title: "Use it on GOV.UK", text: "Upload the JPEG to the online application, or print the sheet if asked for paper photos." },
    ],
    trust: {
      variant: "band",
      eyebrow: "UK requirements",
      heading: "Checked against the UK spec, caveats included",
      guaranteeTitle: "What we measure",
      guaranteeText: "Size, pixels, head height, eye line, background and file details for the UK configuration.",
      privacyText: sharedPrivacy,
      acceptanceText: "GOV.UK's own photo check and HM Passport Office have the final say.",
    },
    faqVariant: "accordion",
    faqs: [
      {
        question: "What are the UK passport photo requirements?",
        answer:
          "GOV.UK asks for a recent colour photo with a plain light background, no shadows, a neutral expression with mouth closed, eyes open and no glasses, and nothing covering the face. The live size and pixel values are in the spec table on this page.",
      },
      {
        question: "Is there a free UK passport photo checker online?",
        answer: priceAnswer,
      },
      {
        question: "How do I check my photo against UK passport photo requirements?",
        answer:
          "Upload your portrait here with United Kingdom selected. The tool reports head height, eye line and background against the UK spec, and lists the rules it cannot see, such as glasses, expression and photo age, for you to confirm yourself.",
      },
      {
        question: "What size is a UK passport photo?",
        answer:
          "The UK size and digital pixel values are shown live in the hero and spec table, pulled from the Countries API. If you need inches, divide the millimetre values by 25.4.",
      },
      {
        question: "Can I use this for a UK visa photo or eVisa?",
        answer:
          "This page is built around the UK passport configuration. Visa and eVisa photo instructions come from UK Visas and Immigration and can differ, so check the guidance for your application before you reuse a passport photo.",
      },
      {
        question: "Can I wear glasses in a UK passport photo?",
        answer: "No. GOV.UK says not to wear glasses unless you have a medical reason, so take them off before the photo.",
      },
      {
        question: "Are the rules different for a baby's UK passport photo?",
        answer:
          "Yes. GOV.UK relaxes the expression and eyes-open rules for young children, but the baby must be alone in the photo with no hands or toys visible.",
      },
      {
        question: "Why was my UK passport photo rejected?",
        answer:
          "Common reasons are shadows on the face or wall, a background that is not plain and light, glasses or glare, a head that is tilted or too small in the frame, and a photo that is not recent. Upload it here to see which measured value is out of range, then retake it if needed.",
      },
      {
        question: "Does passing this check guarantee my UK passport photo is accepted?",
        answer:
          "No. Passing the measurable checks removes the most common technical problems, but GOV.UK's own photo check and HM Passport Office make the final decision.",
      },
    ],
    unique: {
      kind: "rules",
      eyebrow: "GOV.UK photo rules",
      heading: "Four UK passport photo rules the tool cannot see, so you check them",
      intro: "The engine measures geometry and background. These GOV.UK rules are yours to confirm.",
      items: [
        { title: "No glasses", text: "Remove glasses unless you have a medical reason.", tone: "warning" },
        { title: "Recent photo", text: "Taken within the last month, showing how you look now.", tone: "neutral" },
        { title: "Neutral expression", text: "Mouth closed, eyes open, looking straight at the camera.", tone: "good" },
        { title: "No head covering", text: "Unless for religious or medical reasons.", tone: "neutral" },
      ],
    },
    final: {
      variant: "bold",
      eyebrow: "UK passport photo",
      heading: "Check your UK passport photo before you start the GOV.UK form",
      body: "Private, no account and ready in under a minute.",
      ctaLabel: "Check my UK photo",
    },
    related: ["passport-photo-checker", "icao-standard-photograph", "australian-passport-photo-checker"],
    sources: [GLOBAL_SOURCE.ukPhotos],
    evidence: [
      { query: "uk passport photo requirements", impressions: 162, position: 5.69 },
      { query: "british passport photo requirements", impressions: 118, position: 5.01 },
      { query: "british passport photo size", impressions: 73, position: 7.03 },
      { query: "uk passport photo size", impressions: 44, position: 6.64 },
    ],
    gapNote:
      "Latest Search Console data: 'uk passport photo checker online free' is the top query (361 clicks, 2,899 impressions), followed by 'passport photo checker uk' (34 clicks) and 'passport photo checker uk free' (39 clicks). The page answers 'free' through the shared price FAQ instead of claiming it. 'uk passport photo requirements' has 2,274 impressions but only 5 clicks, so the title and H2s now lead with requirements as well as the checker. Visa, eVisa and driving licence queries are acknowledged in one FAQ only; they need their own pages if the tool supports those specs.",
  },
];