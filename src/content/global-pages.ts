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
 *   indian-passport-size-photograph     -> "indian passport size photo maker australia"
 *   sri-lanka-passport-photo-editor     -> "sri lankan passport size photo maker online"
 *   uk-passport-photo-requirements-tool -> "uk passport photo requirements checker"
 *   new-zealand-passport-photo-checker  -> "nz passport photo checker"
 *   new-zealand-visa-photo-editor       -> "new zealand visa photo maker"
 *   nepal-passport-photo-editor         -> "nepali passport size photo maker online"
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
    primaryKeyword: "icao standard photo converter online",
    h1: "ICAO Standard Photo Converter: Make and Check an ICAO Photo Online",
    metaTitle: "ICAO Standard Photo Converter | Make & Check Online",
    metaDescription:
      "Convert any portrait to an ICAO standard photo online. Pick the country, then get a measured crop with head height, eye line and background checks.",
    ogKicker: "ICAO photo tool",
    motif: "grid",
    sections: ["tool", "specs", "visuals", "how", "useCase", "unique", "trust", "faq", "related", "final"],
    hero: {
      variant: "split",
      eyebrow: "ICAO Doc 9303 photo",
      h1: "ICAO Standard Photo Converter: Make and Check an ICAO Photo Online",
      subheading:
        "Upload one portrait, choose the country that asked for an ICAO photo, and download a crop measured against that country's live spec.",
      ctaLabel: "Make my ICAO photo",
      photo: "man",
      chips: [
        { label: "Size", value: "{size}" },
        { label: "Head height", value: "{head}" },
        { label: "Eye line", value: "{eye}" },
      ],
    },
    tool: {
      variant: "studio",
      heading: "Convert your photo to an ICAO standard photo",
      subheading:
        "Pick the issuing country first. ICAO sets the face rules; each country sets its own size, pixels and background on top.",
      ctaLabel: "Convert my photo",
    },
    useCase: {
      variant: "split",
      eyebrow: "When you need it",
      heading: "Use it when a form asks for an ICAO compliant photo",
      body:
        "ICAO Doc 9303 is the international specification for machine-readable travel documents. It sets the face rules (pose, expression, lighting, focus and frame fill) but not one universal print size, so a photo can be ICAO compliant and still the wrong size for your form. This tool applies the face rules and the country's size together.",
      documentName: "ICAO compliant passport or visa photo",
      authority: "ICAO, applied by each issuing country",
      authorityUrl: GLOBAL_SOURCE.icao.url,
      audience: [
        "Forms that ask for photos to ICAO standards",
        "Anyone told their photo is not valid as per ICAO standards",
        "Applicants for a passport, visa or travel document",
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
          width: 1040,
          height: 1040,
          alt: "AusiPix ICAO Doc 9303 biometric specification diagram of an adult man cropped to 35 by 45 mm with 31.5 to 36 mm head height and 22.5 to 29.2 mm eye line",
          title: "1. Biometric crop & eye-line measurements",
          caption: "Crown-to-chin head height (75.0%), eye height from bottom (52.3%), and 8.0% top margin checked against 35 × 45 mm.",
        },
        {
          src: "/photos/icao-standard-photograph/icao-pose-lighting-check.webp",
          width: 1040,
          height: 1040,
          alt: "AusiPix side-by-side comparison showing a non-compliant tilted indoor photo with glasses glare versus a compliant front-on ICAO studio portrait",
          title: "2. Pose, expression & lighting comparison",
          caption: "Compares common rejection causes — head tilt, glasses glare, smile, and side wall shadows — against a compliant front-on portrait.",
        },
        {
          src: "/photos/icao-standard-photograph/icao-background-framing.webp",
          width: 1040,
          height: 1040,
          alt: "AusiPix ICAO background and head-frame fill diagram showing accepted plain white and light grey walls versus busy or AI-edited backdrops",
          title: "3. Plain background & frame fill rules",
          caption: "Illustrates 75% head-to-frame fill and shows why natural plain light walls pass while patterned or AI-replaced backdrops fail.",
        },
        {
          src: "/photos/icao-standard-photograph/icao-print-sheet-4x6.webp",
          width: 1040,
          height: 1040,
          alt: "AusiPix 4 by 6 inch 300 DPI print sheet with eight 35 by 45 mm ICAO passport photos and precision cut lines alongside single JPEG specs",
          title: "4. Digital JPEG & 4 × 6 print sheet",
          caption: "Outputs both a single country-sized JPEG (413 × 531 px for 35 × 45 mm) and an 8-copy 4 × 6 inch 300 DPI sheet with cut guides.",
        },
      ],
    },
    howVariant: "steps",
    how: [
      { title: "Choose the country", text: "Select the country whose passport or visa you are applying for. Australia is selected by default." },
      { title: "Upload one portrait", text: "Use a front-facing photo with the whole head, a plain light background and even light." },
      { title: "Read the checks and download", text: "See the measured head height, eye line and background, then save the JPEG or the 4 × 6 print sheet." },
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
        "Passing the measurable ICAO checks does not guarantee acceptance. The issuing office reviews likeness, expression and image quality.",
    },
    faqVariant: "accordion",
    faqs: [
      {
        question: "What is an ICAO standard photo?",
        answer:
          "A portrait that meets the face-image requirements in ICAO Doc 9303: front-on and neutral, eyes open and visible, even lighting with no shadows, sharp focus and a plain background, with the head filling a set share of the frame. Countries build their passport photo rules on it.",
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
        question: "Is there a free ICAO photo checker?",
        answer: priceAnswer,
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
      heading: "Upload a portrait and get a measured ICAO standard photo",
      body: "Choose the country, check the face geometry and download a JPEG or print sheet.",
      ctaLabel: "Make my ICAO photo",
    },
    related: ["passport-photo-checker", "australian-passport-photo-checker", "uk-passport-photo-requirements-tool", "indian-passport-size-photograph"],
    sources: [GLOBAL_SOURCE.icao, SOURCE.passportPhotos],
    evidence: [
      { query: "icao standard photo", clicks: 6, impressions: 477, position: 4.38 },
      { query: "icao standards photo", clicks: 1, impressions: 315, position: 5.28 },
      { query: "icao photo standards", clicks: 2, impressions: 154, position: 5.7 },
      { query: "icao standard facial photo", impressions: 122, position: 5.17 },
      { query: "icao standards photo online free", clicks: 14, impressions: 84, position: 5.17 },
    ],
    gapNote:
      "Highest-click query is 'icao standards photo online free'. The page answers it honestly in the FAQ (price shown before download) instead of claiming 'free'.",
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
    related: ["australian-passport-photo-checker", "icao-standard-photograph", "new-zealand-passport-photo-checker", "uk-passport-photo-requirements-tool"],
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
    slug: "indian-passport-size-photograph",
    cluster: "international",
    countryCode: "IN",
    primaryKeyword: "indian passport size photo maker australia",
    h1: "Indian Passport Size Photo Maker for Australia: Size, Crop and Print Sheet",
    metaTitle: "Indian Passport Size Photo Maker | Photo Size & Print Sheet",
    metaDescription:
      "Indian passport photo size: {size}, {pixels}, {background} background. Make an Indian passport size photo in Australia and download a JPEG or print sheet.",
    ogKicker: "India passport photo",
    motif: "sun",
    sections: ["tool", "specs", "how", "useCase", "unique", "trust", "faq", "related", "final"],
    hero: {
      variant: "split",
      eyebrow: "Indian passport photo",
      h1: "Indian Passport Size Photo Maker for Australia: Size, Crop and Print Sheet",
      subheading:
        "Renewing an Indian passport from Australia? Upload a portrait and get a photo cropped to the live India spec, ready to upload or print.",
      ctaLabel: "Make my Indian photo",
      photo: "man",
      stamp: "IN",
      chips: [
        { label: "Size", value: "{size}" },
        { label: "Pixels", value: "{pixels}" },
        { label: "Background", value: "{background}" },
      ],
    },
    tool: {
      variant: "studio",
      heading: "Make an Indian passport size photo from your portrait",
      subheading: "India is already selected. Upload a front-facing photo against a plain light wall.",
      ctaLabel: "Make my photo",
    },
    useCase: {
      variant: "split",
      eyebrow: "For Indians in Australia",
      heading: "Get an Indian passport size photo without a studio trip",
      body:
        "Indian passport services for people living in Australia run through the High Commission, consulates and their outsourced service partner, and every route asks for passport size photos. This tool crops your portrait to the India configuration so you can upload the digital file or print copies at home or at a photo kiosk.",
      documentName: "Indian passport (renewal or reissue from abroad)",
      authority: "Passport Seva, Ministry of External Affairs",
      authorityUrl: GLOBAL_SOURCE.indiaPassport.url,
      audience: ["Indian citizens renewing a passport in Australia", "Parents applying for a child's Indian passport", "Applicants needing a printed photo for a form"],
      bullets: [
        { title: "Live India spec", text: "Size, pixels and background come from the India configuration in the Countries API." },
        { title: "Digital file and print sheet", text: "Download the JPEG for an online form, or a 4 × 6 sheet with several copies to print." },
        { title: "Your checklist has the final word", text: "Your service centre's checklist decides how many photos you need and at what size." },
      ],
      caveat:
        "Indian application routes do not all use the same photo size. Check the current checklist from the High Commission or its service partner before you print.",
    },
    specsVariant: "card",
    howVariant: "steps",
    how: [
      { title: "Upload a clear portrait", text: "Front-on, eyes open, mouth closed, plain light background, no glasses glare." },
      { title: "The India spec is applied", text: "The engine crops to the India size and checks head height and background." },
      { title: "Download or print", text: "Save the JPEG, or print the 4 × 6 sheet on photo paper at 100%." },
    ],
    trust: {
      variant: "band",
      eyebrow: "Accuracy",
      heading: "Built on the live India photo configuration",
      guaranteeTitle: "Measured output",
      guaranteeText: "The size and checks shown come from the processing result, not a static table on this page.",
      privacyText: sharedPrivacy,
      acceptanceText: "The issuing office decides acceptance. Follow its checklist for photo count, size and attestation.",
    },
    faqVariant: "accordion",
    faqs: [
      {
        question: "What is the Indian passport photo size?",
        answer:
          "The India size is shown at the top of this page and in the spec table, pulled live from the Countries API. Some Indian application routes ask for a different size, so match the checklist you were given.",
      },
      {
        question: "What background does an Indian passport photo need?",
        answer: "A plain, light background with no shadows or pattern. The tool reports if the background is not plain.",
      },
      {
        question: "Can I print an Indian passport size photo at home?",
        answer:
          "Yes. Download the 4 × 6 sheet and print it at actual size on glossy photo paper, or order a 4 × 6 print at a kiosk. Do not let the printer scale the image.",
      },
      {
        question: "Can I use this for an Indian visa or OCI photo?",
        answer:
          "Visa and OCI applications can list their own photo dimensions. If the form's size matches the spec on this page you can use it; otherwise follow the form.",
      },
    ],
    unique: {
      kind: "measurements",
      eyebrow: "India photo at a glance",
      heading: "Four details to get right in your Indian passport size photo",
      intro: "The drawing uses the live India values. These are the points applicants most often get wrong.",
      items: [
        { title: "Face fully visible", text: "Both ears and the full face from hairline to chin, nothing covering the eyes.", tone: "good" },
        { title: "Light, plain background", text: "No patterns, doors or shadows behind the head.", tone: "good" },
        { title: "Recent photo", text: "Use a photo that reflects how you look now.", tone: "neutral" },
        { title: "Print at 100%", text: "Scaling the sheet in the print dialog changes the photo size.", tone: "warning" },
      ],
    },
    final: {
      variant: "bold",
      eyebrow: "Indian passport photo",
      heading: "Upload once and download an Indian passport size photo",
      body: "No account, and ready in under a minute.",
      ctaLabel: "Make my Indian photo",
    },
    related: ["sri-lanka-passport-photo-editor", "nepal-passport-photo-editor", "passport-photo-checker", "passport-photo-print-4x6-australia"],
    sources: [GLOBAL_SOURCE.indiaPassport],
    evidence: [
      { query: "indian passport photo size", impressions: 299, position: 5.43 },
      { query: "indian passport size photo", impressions: 267, position: 5.67 },
      { query: "india passport photo size", impressions: 38, position: 6.76 },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "sri-lanka-passport-photo-editor",
    cluster: "international",
    countryCode: "LK",
    primaryKeyword: "sri lankan passport size photo maker online",
    h1: "Sri Lankan Passport Size Photo Maker: Make the Right Size Online",
    metaTitle: "Sri Lankan Passport Size Photo Maker | Size & Print Sheet",
    metaDescription:
      "Sri Lankan passport photo size: {size}, {pixels}, {background} background. Make a Sri Lanka passport size photo online and download a JPEG or print sheet.",
    ogKicker: "Sri Lanka passport photo",
    motif: "wave",
    sections: ["tool", "specs", "how", "useCase", "unique", "trust", "faq", "related", "final"],
    hero: {
      variant: "split",
      eyebrow: "Sri Lanka passport photo",
      h1: "Sri Lankan Passport Size Photo Maker: Make the Right Size Online",
      subheading:
        "Upload one portrait and get a photo cropped to the live Sri Lanka spec, with head height and background checked before you download.",
      ctaLabel: "Make my Sri Lankan photo",
      photo: "woman",
      stamp: "LK",
      chips: [
        { label: "Size", value: "{size}" },
        { label: "Pixels", value: "{pixels}" },
        { label: "Background", value: "{background}" },
      ],
    },
    tool: {
      variant: "studio",
      heading: "Make a Sri Lankan passport size photo from your phone",
      subheading: "Sri Lanka is already selected. Use a front-facing photo against a plain light wall.",
      ctaLabel: "Make my photo",
    },
    useCase: {
      variant: "split",
      eyebrow: "For Sri Lankans in Australia",
      heading: "Use it for renewals, dual citizenship papers and forms that ask for a photo",
      body:
        "Sri Lankan citizens in Australia deal with passport renewals, dual citizenship papers and other forms that ask for passport size photos. The tool crops a phone photo to the Sri Lanka configuration so you have a correctly sized file and print sheet.",
      documentName: "Sri Lankan passport photo",
      authority: "Department of Immigration and Emigration, Sri Lanka",
      authorityUrl: GLOBAL_SOURCE.sriLankaImmigration.url,
      audience: ["Sri Lankan citizens renewing from Australia", "Dual citizenship applicants", "Families preparing photos for children"],
      bullets: [
        { title: "Live Sri Lanka spec", text: "Size, pixels and background come from the Sri Lanka configuration." },
        { title: "Print-ready 4 × 6 sheet", text: "Several copies on one sheet for forms that ask for printed photos." },
        { title: "Approved-studio routes", text: "Some Sri Lankan passport routes need a photo taken and uploaded by an approved studio." },
      ],
      caveat:
        "Sri Lankan passport applications can require photos from an approved studio with a reference number. Confirm with the High Commission or the Department of Immigration and Emigration before relying on a home photo.",
    },
    specsVariant: "card",
    howVariant: "steps",
    how: [
      { title: "Upload your portrait", text: "Front-on, neutral expression, plain light wall behind you." },
      { title: "Sri Lanka spec applied", text: "The crop, head height and background are checked against the live values." },
      { title: "Save the result", text: "Download the JPEG or the 4 × 6 print sheet." },
    ],
    trust: {
      variant: "band",
      eyebrow: "Know the limits",
      heading: "Correct Sri Lanka photo size, with honest caveats",
      guaranteeTitle: "Measured, not guessed",
      guaranteeText: "The output size and checks come from the processing engine for Sri Lanka.",
      privacyText: sharedPrivacy,
      acceptanceText: "If your application route requires an approved studio, a home photo will not be accepted however well it is cropped.",
    },
    faqVariant: "accordion",
    faqs: [
      {
        question: "What is the Sri Lankan passport photo size?",
        answer:
          "The live Sri Lanka size is shown in the hero and spec table, pulled from the Countries API, so it stays current if the configuration changes.",
      },
      {
        question: "What background is needed for a Sri Lankan passport photo?",
        answer: "A plain, light background with no shadows. The tool flags a background that is not plain.",
      },
      {
        question: "Can I take a Sri Lankan passport photo at home?",
        answer:
          "For forms that accept your own photo, yes. Some passport applications require a photo from an approved studio, so check your route first.",
      },
      {
        question: "Does the Sri Lankan passport photo maker cost anything?",
        answer: priceAnswer,
      },
    ],
    unique: {
      kind: "measurements",
      eyebrow: "Sri Lanka photo at a glance",
      heading: "Four details to get right in a Sri Lankan passport size photo",
      intro: "The drawing uses the live Sri Lanka values. Get these right in the original photo.",
      items: [
        { title: "Neutral face", text: "Eyes open, mouth closed, looking straight at the camera.", tone: "good" },
        { title: "Plain light background", text: "Stand a short distance from a plain wall to avoid shadows.", tone: "good" },
        { title: "No filters", text: "Beauty modes and retouching can make the photo invalid.", tone: "warning" },
        { title: "Approved-studio routes", text: "If your form asks for a studio reference number, use an approved studio.", tone: "warning" },
      ],
    },
    final: {
      variant: "bold",
      eyebrow: "Sri Lankan passport photo",
      heading: "Make a Sri Lankan passport size photo in a minute",
      body: "Upload, check and download in under a minute.",
      ctaLabel: "Make my Sri Lankan photo",
    },
    related: ["indian-passport-size-photograph", "nepal-passport-photo-editor", "passport-photo-checker", "icao-standard-photograph"],
    sources: [GLOBAL_SOURCE.sriLankaImmigration],
    evidence: [
      { query: "sri lankan passport photo size", impressions: 317, position: 5.86 },
      { query: "sri lanka passport photo size", impressions: 94, position: 5.44 },
      { query: "sri lankan passport size photo", impressions: 53, position: 3.36 },
      { query: "sri lankan passport photo requirements", impressions: 32, position: 9.38 },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "uk-passport-photo-requirements-tool",
    cluster: "international",
    countryCode: "GB",
    primaryKeyword: "uk passport photo requirements checker",
    h1: "UK Passport Photo Requirements Checker: Make a British Passport Photo from Australia",
    metaTitle: "UK Passport Photo Requirements Checker | Make a UK Photo",
    metaDescription:
      "Check a photo against UK passport photo requirements: {size}, {background} background. Make a British passport photo online from Australia.",
    ogKicker: "UK passport photo",
    motif: "stripes",
    sections: ["tool", "specs", "how", "useCase", "unique", "trust", "faq", "related", "final"],
    hero: {
      variant: "split",
      eyebrow: "British passport photo",
      h1: "UK Passport Photo Requirements Checker: Make a British Passport Photo from Australia",
      subheading:
        "Renewing a British passport from Australia? Upload a portrait and get a photo checked against the live UK spec for size, head height and background.",
      ctaLabel: "Make my UK photo",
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
      ctaLabel: "Make my photo",
    },
    useCase: {
      variant: "split",
      eyebrow: "For British citizens in Australia",
      heading: "Prepare the digital photo for your GOV.UK passport renewal",
      body:
        "British citizens living in Australia renew online through GOV.UK and upload a digital photo. The tool crops your portrait to the UK configuration and checks the measurable requirements, so the online photo check is less likely to send you back.",
      documentName: "UK (British) passport",
      authority: "HM Passport Office, GOV.UK",
      authorityUrl: GLOBAL_SOURCE.ukPhotos.url,
      audience: ["British citizens renewing from Australia", "Parents applying for a child's first British passport", "Anyone whose GOV.UK photo check failed"],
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
      { title: "Take a fresh photo", text: "GOV.UK wants a recent photo: plain light background, no glasses, neutral expression." },
      { title: "Upload and check", text: "The UK spec is applied and each measured requirement is reported." },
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
        question: "What size is a UK passport photo?",
        answer: "The UK size and digital pixel values are shown live in the hero and spec table, pulled from the Countries API.",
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
      heading: "Make a UK passport photo before you start the GOV.UK form",
      body: "Private, no account and ready in under a minute.",
      ctaLabel: "Make my UK photo",
    },
    related: ["passport-photo-checker", "icao-standard-photograph", "new-zealand-passport-photo-checker", "australian-passport-photo-checker"],
    sources: [GLOBAL_SOURCE.ukPhotos],
    evidence: [
      { query: "uk passport photo requirements", impressions: 162, position: 5.69 },
      { query: "british passport photo requirements", impressions: 118, position: 5.01 },
      { query: "british passport photo size", impressions: 73, position: 7.03 },
      { query: "uk passport photo size", impressions: 44, position: 6.64 },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "new-zealand-passport-photo-checker",
    cluster: "international",
    countryCode: "NZ",
    primaryKeyword: "nz passport photo checker",
    h1: "NZ Passport Photo Checker: Test and Fix Your Photo Before You Renew",
    metaTitle: "NZ Passport Photo Checker | Test & Fix Your Photo",
    metaDescription:
      "NZ passport photo checker. Upload a photo to check size, head height and background against the live New Zealand spec, then download a fixed copy.",
    ogKicker: "NZ passport checker",
    motif: "rings",
    sections: ["tool", "specs", "how", "useCase", "unique", "trust", "faq", "related", "final"],
    hero: {
      variant: "split",
      eyebrow: "New Zealand passport photo",
      h1: "NZ Passport Photo Checker: Test and Fix Your Photo Before You Renew",
      subheading:
        "Kiwis in Australia renew online with a digital photo. Check yours against the live New Zealand spec before you submit, and download a corrected copy if it needs one.",
      ctaLabel: "Check my NZ photo",
      photo: "teenGirl",
      stamp: "NZ",
      chips: [
        { label: "Pixels", value: "{pixels}" },
        { label: "Head height", value: "{head}" },
        { label: "Background", value: "{background}" },
      ],
    },
    tool: {
      variant: "studio",
      heading: "Check your New Zealand passport photo",
      subheading: "New Zealand is already selected. Upload the photo you plan to use.",
      ctaLabel: "Check my photo",
    },
    useCase: {
      variant: "split",
      eyebrow: "For New Zealanders in Australia",
      heading: "Catch photo problems before the online renewal does",
      body:
        "New Zealand passport renewals from Australia are online, with a digital photo upload. The checker measures your photo against the New Zealand configuration so you can fix the source photo first instead of after a rejection.",
      documentName: "New Zealand passport",
      authority: "Te Tari Taiwhenua, Department of Internal Affairs",
      authorityUrl: GLOBAL_SOURCE.nzPassports.url,
      audience: ["New Zealand citizens living in Australia", "Parents renewing a child's NZ passport", "Anyone whose NZ photo upload was rejected"],
      bullets: [
        { title: "Live NZ spec", text: "Pixels, head height, eye line and background come from the New Zealand configuration." },
        { title: "Corrected copy", text: "If the photo is usable, download a re-cropped JPEG straight away." },
        { title: "Visa photo instead?", text: "Applying for a New Zealand visa rather than a passport? Use the NZ visa photo maker." },
      ],
      caveat:
        "The Department of Internal Affairs reviews every photo and makes the final decision. Check its photo rules on glasses, expression and background before you submit.",
    },
    specsVariant: "card",
    howVariant: "steps",
    how: [
      { title: "Upload your photo", text: "A recent, front-on photo against a plain light wall." },
      { title: "See the NZ checks", text: "Each measured value is compared with the New Zealand spec." },
      { title: "Fix or download", text: "Retake if the background or head size is off, or download the corrected file." },
    ],
    trust: {
      variant: "band",
      eyebrow: "How the check works",
      heading: "Real measurements against the NZ passport photo spec",
      guaranteeTitle: "No invented score",
      guaranteeText: "The report lists the values the engine measured for New Zealand and nothing else.",
      privacyText: sharedPrivacy,
      acceptanceText: "Passing the checker does not guarantee DIA acceptance; likeness and expression are reviewed by a person.",
    },
    faqVariant: "accordion",
    faqs: [
      {
        question: "Is the NZ passport photo checker free?",
        answer: priceAnswer,
      },
      {
        question: "What does the NZ passport photo checker measure?",
        answer: "Pixel size, head height, eye line, top margin, background, file size and format against the live New Zealand spec.",
      },
      {
        question: "Can I renew my NZ passport from Australia with my own photo?",
        answer: "Yes. Online renewals accept a digital photo you take yourself, as long as it meets the DIA photo rules.",
      },
      {
        question: "Is a NZ visa photo the same as a NZ passport photo?",
        answer: "The rules are similar but separate. For a visa application use the New Zealand visa photo maker and follow the Immigration New Zealand form.",
      },
    ],
    unique: {
      kind: "checklist",
      eyebrow: "Common NZ rejections",
      heading: "Four reasons NZ passport photos get sent back, and the fix for each",
      intro: "Most rejections come from a handful of fixable problems in the original photo.",
      items: [
        { title: "Shadows behind the head", text: "Stand away from the wall and face a window.", tone: "warning" },
        { title: "Head too small", text: "Take the photo closer; the head must fill the required range.", tone: "warning" },
        { title: "Glasses or glare", text: "Remove glasses to avoid reflections over the eyes.", tone: "neutral" },
        { title: "Filters or edits", text: "Use the camera's normal mode with no beauty effects.", tone: "neutral" },
      ],
    },
    final: {
      variant: "bold",
      eyebrow: "NZ passport photo",
      heading: "Check your NZ passport photo now",
      body: "Upload, check and download the fixed file.",
      ctaLabel: "Check my NZ photo",
    },
    related: ["new-zealand-visa-photo-editor", "passport-photo-checker", "australian-passport-photo-checker", "uk-passport-photo-requirements-tool"],
    sources: [GLOBAL_SOURCE.nzPassports],
    evidence: [
      { query: "nz passport photo checker", impressions: 101, position: 8.5 },
      { query: "new zealand passport photo checker", impressions: 16, position: 7.25 },
      { query: "nz photo checker", impressions: 10, position: 5.2 },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "new-zealand-visa-photo-editor",
    cluster: "international",
    countryCode: "NZ",
    primaryKeyword: "new zealand visa photo maker",
    h1: "New Zealand Visa Photo Maker: Size, Crop and Check for INZ",
    metaTitle: "New Zealand Visa Photo Maker | NZ Visa Photo Size",
    metaDescription:
      "Make a New Zealand visa photo online. Upload a portrait, get it cropped to the NZ spec ({pixels}) and download a JPEG for your Immigration New Zealand application.",
    ogKicker: "NZ visa photo",
    motif: "arc",
    sections: ["tool", "specs", "how", "useCase", "unique", "trust", "faq", "related", "final"],
    hero: {
      variant: "split",
      eyebrow: "NZ visa photo",
      h1: "New Zealand Visa Photo Maker: Size, Crop and Check for INZ",
      subheading:
        "Visiting, studying or working in New Zealand? Upload a portrait and get a digital photo cropped and checked for your Immigration New Zealand application.",
      ctaLabel: "Make my NZ visa photo",
      photo: "outdoor",
      stamp: "NZ",
      chips: [
        { label: "Pixels", value: "{pixels}" },
        { label: "Format", value: "{format}" },
        { label: "Max file", value: "{maxFile}" },
      ],
    },
    tool: {
      variant: "studio",
      heading: "Make your New Zealand visa photo",
      subheading: "New Zealand is already selected. Use a recent, front-facing photo against a plain wall.",
      ctaLabel: "Make my photo",
    },
    useCase: {
      variant: "split",
      eyebrow: "Who needs one",
      heading: "Prepare the digital photo for your INZ application",
      body:
        "Immigration New Zealand applications, including visitor, student and work visas and the NZeTA, ask for a digital photo of the applicant. This tool crops your portrait to the New Zealand configuration and checks head height and background so the upload is less likely to be queried.",
      documentName: "New Zealand visa or NZeTA",
      authority: "Immigration New Zealand",
      authorityUrl: GLOBAL_SOURCE.inz.url,
      audience: ["Visitor visa and NZeTA applicants", "Student and work visa applicants", "Families applying together"],
      bullets: [
        { title: "Digital-first JPEG", text: "A JPEG sized for upload, with file size and format checked." },
        { title: "Same face rules as NZ passports", text: "INZ photos follow the same face-image rules as NZ passports." },
        { title: "Passport instead?", text: "For a New Zealand passport, use the NZ passport photo checker." },
      ],
      caveat:
        "Immigration New Zealand can update its photo requirements and decides whether a photo is accepted. Follow the requirements shown in your application.",
    },
    specsVariant: "card",
    howVariant: "steps",
    how: [
      { title: "Upload a portrait", text: "Front-on, neutral expression, plain light background." },
      { title: "NZ spec applied", text: "Crop, head height and background are checked against the NZ values." },
      { title: "Attach it to your application", text: "Download the JPEG and upload it to the INZ form." },
    ],
    trust: {
      variant: "band",
      eyebrow: "Before you upload",
      heading: "Sized for INZ, honest about the rest",
      guaranteeTitle: "Measured output",
      guaranteeText: "File size, format, pixels and face geometry are reported from the processing result.",
      privacyText: sharedPrivacy,
      acceptanceText: "Immigration New Zealand decides acceptance; check the photo guidance in your application.",
    },
    faqVariant: "accordion",
    faqs: [
      {
        question: "What size is a New Zealand visa photo?",
        answer: "The live New Zealand pixel size, file limit and format are shown at the top of this page and in the spec section.",
      },
      {
        question: "Can I use the same photo for an NZeTA?",
        answer: "The NZeTA also needs a photo of your face. Use a recent photo that meets the same face rules and the requirements shown in the app or form.",
      },
      {
        question: "Can I wear glasses in a New Zealand visa photo?",
        answer: "It is safest to remove them so there is no glare or frame over the eyes.",
      },
      {
        question: "Does the NZ visa photo maker cost anything?",
        answer: priceAnswer,
      },
    ],
    unique: {
      kind: "digital",
      eyebrow: "Digital photo checklist",
      heading: "Four things an INZ photo upload needs",
      intro: "Visa photos are judged as files, so the digital details matter as much as the face.",
      items: [
        { title: "Right pixel size", text: "The crop matches the New Zealand configuration.", tone: "good" },
        { title: "Under the file limit", text: "The JPEG is checked against the maximum file size.", tone: "good" },
        { title: "Unedited", text: "No filters, retouching or replaced backgrounds.", tone: "warning" },
        { title: "Recent", text: "A photo that shows how you look now.", tone: "neutral" },
      ],
    },
    final: {
      variant: "bold",
      eyebrow: "NZ visa photo",
      heading: "Make your New Zealand visa photo now",
      body: "Upload, check and download in under a minute.",
      ctaLabel: "Make my NZ visa photo",
    },
    related: ["new-zealand-passport-photo-checker", "australia-visa-photo", "passport-photo-checker", "icao-standard-photograph"],
    sources: [GLOBAL_SOURCE.inz],
    evidence: [
      { query: "new zealand visa photo", impressions: 50, position: 4.22 },
      { query: "nz visa photo", impressions: 33, position: 4.76 },
      { query: "new zealand visa photo size", impressions: 17, position: 4.35 },
      { query: "inz photo", impressions: 15, position: 3.93 },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "nepal-passport-photo-editor",
    cluster: "international",
    countryCode: "NP",
    primaryKeyword: "nepali passport size photo maker online",
    h1: "Nepali Passport Size Photo Maker: Make the Right Size Online",
    metaTitle: "Nepali Passport Size Photo Maker | Size & Print Sheet",
    metaDescription:
      "Nepal passport photo size: {size}, {pixels}, {background} background. Make a Nepali passport size photo online and download a JPEG or print sheet.",
    ogKicker: "Nepal passport photo",
    motif: "confetti",
    sections: ["tool", "specs", "how", "useCase", "unique", "trust", "faq", "related", "final"],
    hero: {
      variant: "split",
      eyebrow: "Nepal passport photo",
      h1: "Nepali Passport Size Photo Maker: Make the Right Size Online",
      subheading:
        "Need a Nepali passport size photo in Australia? Upload a portrait and get it cropped to the live Nepal spec, ready to upload or print.",
      ctaLabel: "Make my Nepali photo",
      photo: "teenBoy",
      stamp: "NP",
      chips: [
        { label: "Size", value: "{size}" },
        { label: "Pixels", value: "{pixels}" },
        { label: "Background", value: "{background}" },
      ],
    },
    tool: {
      variant: "studio",
      heading: "Make a Nepali passport size photo from your portrait",
      subheading: "Nepal is already selected. Upload a front-facing photo against a plain light wall.",
      ctaLabel: "Make my photo",
    },
    useCase: {
      variant: "split",
      eyebrow: "For Nepalis in Australia",
      heading: "Make passport size photos for Nepali documents at home",
      body:
        "Students and workers from Nepal in Australia regularly need passport size photos for embassy forms, renewals and supporting documents. The tool crops your portrait to the Nepal configuration and gives you a JPEG plus a print sheet.",
      documentName: "Nepali passport size photo",
      authority: "Department of Passports, Nepal",
      authorityUrl: GLOBAL_SOURCE.nepalPassport.url,
      audience: ["Nepali students and workers in Australia", "Families preparing documents for children", "Applicants for Nepal embassy services"],
      bullets: [
        { title: "Live Nepal spec", text: "Size, pixels and background come from the Nepal configuration." },
        { title: "Print-ready 4 × 6 sheet", text: "Several copies on one sheet for paper forms." },
        { title: "E-passport enrolment is separate", text: "Some e-passport steps capture your photo in person; this file is for forms that ask you to supply one." },
      ],
      caveat:
        "Requirements can differ between a passport application, a visa and other embassy services. Check the Embassy of Nepal's current checklist before you print.",
    },
    specsVariant: "card",
    howVariant: "steps",
    how: [
      { title: "Upload a portrait", text: "Front-on, eyes open, mouth closed, plain light background." },
      { title: "Nepal spec applied", text: "The crop, head height and background are checked against the Nepal values." },
      { title: "Download or print", text: "Save the JPEG, or print the 4 × 6 sheet at actual size." },
    ],
    trust: {
      variant: "band",
      eyebrow: "Accuracy",
      heading: "Built on the live Nepal photo configuration",
      guaranteeTitle: "Measured output",
      guaranteeText: "Sizes and checks come from the processing result for Nepal, not a fixed table.",
      privacyText: sharedPrivacy,
      acceptanceText: "The embassy or Department of Passports decides acceptance; follow its checklist.",
    },
    faqVariant: "accordion",
    faqs: [
      {
        question: "What is the Nepal passport photo size?",
        answer: "The live Nepal size is shown in the hero and spec table, pulled from the Countries API.",
      },
      {
        question: "Can I use this for a Nepal visa photo?",
        answer: "Visa forms can list their own size. If it matches the spec on this page, yes; otherwise follow the visa form's dimensions.",
      },
      {
        question: "How do I print a Nepali passport size photo?",
        answer: "Download the 4 × 6 sheet and print it at 100% on glossy photo paper, or order a 4 × 6 print at a kiosk.",
      },
      {
        question: "Does the Nepali passport photo maker cost anything?",
        answer: priceAnswer,
      },
    ],
    unique: {
      kind: "measurements",
      eyebrow: "Nepal photo at a glance",
      heading: "Four details to get right in a Nepali passport size photo",
      intro: "The drawing uses the live Nepal values. These are the details to get right before you upload.",
      items: [
        { title: "Face centred", text: "Look straight at the camera with your head level.", tone: "good" },
        { title: "Plain background", text: "A light, single-colour wall with no shadows.", tone: "good" },
        { title: "No caps or sunglasses", text: "Nothing covering the face or eyes.", tone: "warning" },
        { title: "Print at 100%", text: "Do not let the printer resize the sheet.", tone: "warning" },
      ],
    },
    final: {
      variant: "bold",
      eyebrow: "Nepali passport photo",
      heading: "Upload once and download a Nepali passport size photo",
      body: "No account, and ready in under a minute.",
      ctaLabel: "Make my Nepali photo",
    },
    related: ["indian-passport-size-photograph", "sri-lanka-passport-photo-editor", "passport-photo-checker", "passport-photo-print-4x6-australia"],
    sources: [GLOBAL_SOURCE.nepalPassport],
    evidence: [
      { query: "nepal passport photo size", impressions: 39, position: 10.95 },
      { query: "nepal passport size photo", impressions: 24, position: 14.96 },
      { query: "nepali passport size photo", impressions: 20, position: 14.95 },
      { query: "passport size photo nepal", impressions: 17, position: 13.65 },
    ],
  },
];