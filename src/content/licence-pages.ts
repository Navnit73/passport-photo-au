import type { LandingPage } from "@/content/types";
import { SOURCE } from "@/content/sources";

const adjacentEvidence = [
  { query: "passport photo australia", impressions: 12, position: 33.2 },
];

export const licencePages: LandingPage[] = [
  {
    slug: "nsw-driver-licence-photo",
    cluster: "licence",
    primaryKeyword: "nsw driver licence photo",
    h1: "NSW Driver Licence Photo",
    metaTitle: "NSW Driver Licence Photo | Photo-Kit & In-Branch Rules",
    metaDescription:
      "Need a photo for an NSW driver licence? See when a photo-kit photo can be supplied, when Service NSW takes it in branch, and how to prepare the file.",
    ogKicker: "NSW licence photo",
    theme: {
      accent: "#7D2A22",
      accent2: "#F4B3A3",
      ink: "#2A100D",
      paper: "#FCF0EC",
      onAccent: "#FFFFFF",
    },
    motif: "diagonal",
    sections: ["useCase", "unique", "tool", "how", "specs", "trust", "faq", "related", "final"],
    hero: {
      variant: "document",
      eyebrow: "New South Wales",
      h1: "NSW Driver Licence Photo",
      subheading:
        "Most NSW licence photos are captured at a Service NSW centre. If you are eligible for a photo-kit renewal, prepare the supplied photo here first.",
      ctaLabel: "Prepare my NSW photo",
      photo: "man",
      stamp: "NSW",
      chips: [
        { label: "State", value: "New South Wales" },
        { label: "Road authority", value: "Transport for NSW" },
        { label: "Photo route", value: "Photo-kit or branch" },
      ],
    },
    tool: {
      variant: "card",
      heading: "Prepare a photo for an NSW photo-kit",
      subheading:
        "Use a recent, unedited portrait on a plain light background. The result is a passport-style JPEG and print sheet for the photo-kit form — not an upload to Service NSW.",
      ctaLabel: "Prepare my NSW photo",
    },
    useCase: {
      variant: "cards",
      eyebrow: "Who it is for",
      heading: "For an eligible NSW photo-kit renewal",
      body:
        "Use this if you are temporarily interstate or overseas and eligible to renew an NSW driver licence using a photo-kit form. Most other NSW licence photos are taken at a Service NSW centre, and a standard online renewal reuses the photo already on file.",
      documentName: "NSW driver licence",
      authority: "Transport for NSW / Service NSW",
      authorityUrl: SOURCE.nswPhotoKit.url,
      audience: [
        "Eligible NSW licence holders renewing from interstate or overseas",
        "People who need to check the passport-style photo setup",
        "Applicants who have been asked to supply a photo on a form",
      ],
      bullets: [
        {
          title: "Photo-kit only",
          text: "A photo-kit form asks for a colour passport-size photo. Use the JPEG or print sheet here if the form accepts a supplied photo.",
        },
        {
          title: "Standard renewals",
          text: "For ordinary online renewals, Service NSW uses the existing photo on file. A new self-supplied photo is not needed for that route.",
        },
        {
          title: "No Service NSW connection",
          text: "This tool does not log in to Service NSW, check eligibility or lodge the photo-kit form. You post or submit the form and photo yourself.",
        },
      ],
      caveat:
        "Service NSW normally captures the licence photo and signature itself. A photo-kit is a specific eligibility route, not a general upload. Read the photo-kit form for its exact photo requirements. The engine uses the AU passport configuration, so confirm the size and format against the form.",
    },
    specsVariant: "card",
    howVariant: "steps",
    how: [
      {
        title: "Check the photo-kit eligibility",
        text: "Read the Service NSW photo-kit page and form. Confirm that your circumstances qualify and note the photo instructions.",
      },
      {
        title: "Upload a recent portrait",
        text: "Use an unedited photo against a plain light wall. The engine will crop, check the face and background, and return a JPEG.",
      },
      {
        title: "Print or attach it to the form",
        text: "If the form asks for a print, use the 4 × 6 sheet or take the JPEG to a photo printer. Do not upload this file to Service NSW unless the form says so.",
      },
    ],
    trust: {
      variant: "panels",
      eyebrow: "The NSW assurance",
      heading: "Clear about what this page can and cannot do",
      guaranteeTitle: "Reprocess technical faults free",
      guaranteeText:
        "If our processing produces the wrong file or a broken download, we will rerun it free. We cannot submit the photo-kit form or decide whether your circumstances qualify.",
      privacyText:
        "No account and no photo gallery. Nothing is uploaded until you choose a photo; the provider result is used for the download rather than kept by us.",
      acceptanceText:
        "Service NSW and Transport for NSW decide whether a photo-kit is accepted. The tool prepares a photo, but it is not an official NSW Government service.",
    },
    faqVariant: "accordion",
    faqs: [
      {
        question: "Can I upload my own photo for an NSW driver licence?",
        answer:
          "For a standard licence renewal, no. Service NSW normally uses a photo already on file or captures a new one in branch. An eligible photo-kit renewal can allow a supplied photo — check the photo-kit form.",
      },
      {
        question: "Who can use an NSW photo-kit form?",
        answer:
          "Service NSW lists the photo-kit route for eligible people temporarily interstate or overseas. Check the current Service NSW page for eligibility and the form's instructions.",
      },
      {
        question: "What photo does the NSW photo-kit need?",
        answer:
          "The form asks for a colour passport-size photo as detailed in its instructions. Use a recent, unedited photo on a plain light background and check the size against the form before printing.",
      },
      {
        question: "Does this tool submit anything to Service NSW?",
        answer:
          "No. It prepares and checks a photo. You complete, sign and post the photo-kit form as Service NSW instructs.",
      },
    ],
    unique: {
      kind: "stateReality",
      eyebrow: "The NSW photo route",
      heading: "Three ways an NSW licence photo happens",
      intro:
        "It is worth checking which route applies before you take a photo. Most NSW licence photos are captured in branch, while a photo-kit is a narrow exception.",
      items: [
        {
          title: "Standard online renewal",
          text: "If you are eligible, Service NSW renews online using the photo already on file. No new photo upload is involved.",
          meta: "Existing photo",
          tone: "good",
        },
        {
          title: "Photo-kit renewal",
          text: "Eligible people temporarily interstate or overseas can use a photo-kit form, which asks for a colour passport-size photo as detailed on the form.",
          meta: "Supplied photo",
          tone: "good",
        },
        {
          title: "In-branch capture",
          text: "For most new, replacement and in-person transactions, Service NSW captures the photo and signature at a centre.",
          meta: "Captured in branch",
          tone: "warning",
        },
        {
          title: "What to prepare",
          text: "If a photo-kit applies, use a recent, unedited portrait on a plain white or light grey background. Let the form's instructions override any general advice.",
          meta: "This tool",
          tone: "good",
        },
      ],
      aside: {
        title: "Do not rely on an online photo for a normal renewal",
        text: "The usual online renewal does not ask for a new image. If you have been told to supply a photo, confirm which form and which route first.",
        bullets: [
          "A photo-kit is not a general upload",
          "A self-supplied photo is not an automatic route",
          "Use the current Service NSW form",
        ],
      },
    },
    final: {
      variant: "split",
      eyebrow: "NSW photo-kit",
      heading: "Prepare your NSW driver licence photo",
      body: "Upload a recent portrait, check the result and use the file with your photo-kit form.",
      ctaLabel: "Prepare my NSW photo",
    },
    related: [
      "vic-driver-licence-photo",
      "qld-driver-licence-photo",
      "sa-driver-licence-photo",
      "australian-passport-photo",
      "australian-passport-photo-checker",
    ],
    sources: [SOURCE.nswPhotoKit],
    evidence: adjacentEvidence,
    gapNote:
      "No driver-licence rows appear in the six-month Australia query export. Built as a required document-gap page around the supplied-photo photo-kit use case.",
  },
  {
    slug: "vic-driver-licence-photo",
    cluster: "licence",
    primaryKeyword: "vic driver licence photo",
    h1: "VIC Driver Licence Photo",
    metaTitle: "VIC Driver Licence Photo | Photo Kit & VicRoads Rules",
    metaDescription:
      "VicRoads normally takes your licence photo in branch. If you are eligible for a photo kit, prepare the supplied photo to the passport-style standard here.",
    ogKicker: "VIC licence photo",
    theme: {
      accent: "#243B6B",
      accent2: "#CBD8F5",
      ink: "#0C1730",
      paper: "#F3F6FD",
      onAccent: "#FFFFFF",
    },
    motif: "grid",
    sections: ["useCase", "tool", "specs", "how", "unique", "trust", "faq", "related", "final"],
    hero: {
      variant: "split",
      eyebrow: "Victoria",
      h1: "VIC Driver Licence Photo",
      subheading:
        "VicRoads takes licence photos at its service centres and Photo Points. If you are eligible for a Photo Kit while overseas or interstate, prepare the supplied portrait here.",
      ctaLabel: "Prepare my VIC photo",
      photo: "woman",
      stamp: "VIC",
      chips: [
        { label: "State", value: "Victoria" },
        { label: "Road authority", value: "VicRoads" },
        { label: "Photo route", value: "Photo Kit or branch" },
      ],
    },
    tool: {
      variant: "editorial",
      heading: "Prepare a photo for a VicRoads Photo Kit",
      subheading:
        "A recent, unedited portrait on a plain light background is the place to start. Check the Photo Kit form for the exact photo size and witness instructions.",
      ctaLabel: "Prepare my VIC photo",
    },
    useCase: {
      variant: "split",
      eyebrow: "Who it is for",
      heading: "For a Victorian Photo Kit or in-branch visit",
      body:
        "Use this if VicRoads has approved a Photo Kit because you cannot visit a customer service centre or Photo Point — for example, while overseas, interstate or temporarily incarcerated. Otherwise, VicRoads takes the photo at a centre.",
      documentName: "VIC driver licence",
      authority: "VicRoads",
      authorityUrl: SOURCE.vicPhotoKit.url,
      audience: [
        "Victorian licence holders temporarily overseas or interstate",
        "Eligible Photo Kit applicants with a witness",
        "People checking what a compliant licence photo looks like",
      ],
      bullets: [
        {
          title: "Photo Kit limits",
          text: "VicRoads lists specific Photo Kit eligibility. Check the current page and form before you take or print a photo.",
        },
        {
          title: "Witness declaration",
          text: "The Photo Kit includes a declaration by a witness. The witness must be in the jurisdiction where you are temporarily located.",
        },
        {
          title: "No connection to VicRoads",
          text: "This tool does not access your myVicRoads account, check eligibility or lodge the Photo Kit. You complete and post it as instructed.",
        },
      ],
      caveat:
        "VicRoads normally captures the licence photo in branch. The Photo Kit is a limited exception with its own witness, payment and deadline rules. The engine uses the AU passport configuration; check the Photo Kit form for the exact photo requirement before printing.",
    },
    specsVariant: "table",
    howVariant: "timeline",
    how: [
      {
        title: "Confirm the Photo Kit applies",
        text: "Read the VicRoads renewal page and Photo Kit form. Confirm that your circumstances qualify and check the deadline.",
      },
      {
        title: "Prepare the photo",
        text: "Use a clear, unedited portrait on a plain light background. The engine crops and checks it against the live AU configuration.",
      },
      {
        title: "Complete the declaration and post it",
        text: "Follow the Photo Kit instructions for the witness and payment. Keep a copy of the photo and the form.",
      },
    ],
    trust: {
      variant: "band",
      eyebrow: "The VIC assurance",
      heading: "A photo tool, not a VicRoads service",
      guaranteeTitle: "Faulty photo output? Reprocessed free",
      guaranteeText:
        "If a processing fault produces a broken or malformed file, we will rerun it free. We cannot decide Photo Kit eligibility or sign the witness declaration.",
      privacyText:
        "No account and no retained gallery. Nothing is uploaded until you choose a photo.",
      acceptanceText:
        "VicRoads decides whether the Photo Kit and the photo are accepted. The output is a prepared photo, not an official Victorian Government document.",
    },
    faqVariant: "cards",
    faqs: [
      {
        question: "Can I use my own photo for a VIC driver licence?",
        answer:
          "The usual route is to have your photo taken at a VicRoads customer service centre or Photo Point. VicRoads offers a Photo Kit only in specific circumstances, such as being overseas, interstate or temporarily incarcerated. Check current eligibility.",
      },
      {
        question: "What is a VicRoads Photo Kit?",
        answer:
          "It is a form-based route for eligible people who cannot attend a Photo Point. It includes a declaration by a witness and instructions for the supplied photo and payment. Read the current form and renewal page.",
      },
      {
        question: "What photo does the Photo Kit need?",
        answer:
          "A passport-style photo that shows a full front view of the head and shoulders, with a neutral expression and eyes open, on a plain light background. Check the Photo Kit form for the exact size and printing instructions.",
      },
      {
        question: "Does this tool submit my VIC Photo Kit?",
        answer:
          "No. It only prepares the photo. You complete the form, arrange the witness declaration and send it as VicRoads instructs.",
      },
    ],
    unique: {
      kind: "stateReality",
      eyebrow: "The Victorian photo route",
      heading: "Where a VicRoads photo actually happens",
      intro:
        "VicRoads uses a mix of in-branch capture and a limited Photo Kit route. The Photo Kit is the only situation where a supplied photo is typically relevant.",
      items: [
        {
          title: "Customer service centre or Photo Point",
          text: "If a new photo is required, the usual path is to have it taken at a VicRoads location within the required period.",
          meta: "In person",
          tone: "good",
        },
        {
          title: "Photo Kit",
          text: "VicRoads lists eligibility such as being overseas, interstate or temporarily incarcerated. A witness must complete a declaration.",
          meta: "Limited eligibility",
          tone: "warning",
        },
        {
          title: "Witness requirements",
          text: "The witness must be from the jurisdiction where you are temporarily located and must certify the photo is a true likeness.",
          meta: "Witness",
          tone: "warning",
        },
        {
          title: "What to prepare",
          text: "A recent, unedited portrait on a plain light background. The form's photo instructions are the final check.",
          meta: "This tool",
          tone: "good",
        },
      ],
      aside: {
        title: "The declaration matters",
        text: "A Photo Kit is not just a photo upload. The witness statement is part of the application, and an incorrectly completed declaration can hold it up even if the photo is fine.",
        bullets: [
          "Read the form before you photograph",
          "Check the witness eligibility",
          "Keep copies of everything you post",
        ],
      },
    },
    final: {
      variant: "bold",
      eyebrow: "VIC Photo Kit",
      heading: "Prepare your VIC driver licence photo",
      body: "Upload a recent portrait, review the crop and use the result with your Photo Kit form.",
      ctaLabel: "Prepare my VIC photo",
    },
    related: [
      "nsw-driver-licence-photo",
      "qld-driver-licence-photo",
      "sa-driver-licence-photo",
      "tas-driver-licence-photo",
      "australian-passport-photo",
    ],
    sources: [SOURCE.vicPhotoKit, SOURCE.vicPhotoRequirements],
    evidence: adjacentEvidence,
    gapNote:
      "No driver-licence rows in the export. The page targets the VicRoads Photo Kit use case, where a supplied photo can genuinely be relevant.",
  },
  {
    slug: "qld-driver-licence-photo",
    cluster: "licence",
    primaryKeyword: "qld driver licence photo",
    h1: "QLD Driver Licence Photo",
    metaTitle: "QLD Driver Licence Photo | Renewal Kit & TMR Rules",
    metaDescription:
      "Queensland usually takes your licence photo at a TMR centre. If a renewal kit applies, prepare the two supplied photos to the passport-style standard here.",
    ogKicker: "QLD licence photo",
    theme: {
      accent: "#6F1D35",
      accent2: "#F0B9C5",
      ink: "#2A0D15",
      paper: "#FBF1F4",
      onAccent: "#FFFFFF",
    },
    motif: "wave",
    sections: ["specs", "unique", "tool", "useCase", "how", "trust", "faq", "related", "final"],
    hero: {
      variant: "editorial",
      eyebrow: "Queensland",
      h1: "QLD Driver Licence Photo",
      subheading:
        "Queensland usually captures licence photos at a TMR centre. If TMR has sent you a renewal or remote-area kit, prepare the two supplied photos here first.",
      ctaLabel: "Prepare my QLD photo",
      photo: "senior",
      stamp: "QLD",
      chips: [
        { label: "State", value: "Queensland" },
        { label: "Road authority", value: "TMR" },
        { label: "Photo route", value: "Renewal kit or centre" },
      ],
    },
    tool: {
      variant: "minimal",
      heading: "Prepare photos for a Queensland renewal kit",
      subheading:
        "The kit may require two identical prints. Process one carefully, then print the 4 × 6 sheet at 100% and cut two copies, or print both from the digital file.",
      ctaLabel: "Prepare my QLD photo",
    },
    useCase: {
      variant: "editorial",
      eyebrow: "Who it is for",
      heading: "For a Queensland driver licence renewal kit",
      body:
        "Use this if TMR has sent you a driver licence renewal kit or remote-area kit and asked for supplied photographs. Most Queensland licence photos are taken at a TMR customer service centre, so check that the kit route applies before you print anything.",
      documentName: "QLD driver licence",
      authority: "Department of Transport and Main Roads (TMR)",
      authorityUrl: SOURCE.qldRenewals.url,
      audience: [
        "Eligible Queensland licence holders using a renewal kit",
        "Remote-area applicants with a kit",
        "People checking the photo setup before attending a centre",
      ],
      bullets: [
        {
          title: "Two identical photos",
          text: "The Queensland renewal kit asks for two identical colour photographs that meet its list of requirements.",
        },
        {
          title: "Neutral expression",
          text: "The kit guidance calls for a neutral expression, mouth closed, face centred and both edges of the face clearly visible.",
        },
        {
          title: "No TMR connection",
          text: "This tool prepares the image. It does not check kit eligibility, complete the kit or lodge it with TMR.",
        },
      ],
      caveat:
        "The renewal kit and remote-area kit are specific routes with their own eligibility and instructions. The kit asks for two identical photos and sets its own size and print requirements. The engine uses the AU passport configuration, so compare the result with the kit before printing.",
    },
    specsVariant: "strip",
    howVariant: "cards",
    how: [
      {
        title: "Read the renewal kit instructions",
        text: "Check that the kit route applies and note the photo size, quantity and paper requirements. They override general advice.",
      },
      {
        title: "Process a clear portrait",
        text: "Use a recent, unedited photo on a plain light background with a neutral expression. Download the JPEG and print sheet.",
      },
      {
        title: "Print two identical copies",
        text: "Print at 100% and cut two copies that match. Post the completed kit with the photos as TMR instructs.",
      },
    ],
    trust: {
      variant: "statement",
      eyebrow: "The QLD assurance",
      heading: "Clarity before you print two copies",
      guaranteeTitle: "Reprocess a faulty file free",
      guaranteeText:
        "If a processing fault produces a malformed file, we will rerun it free. We cannot confirm your kit eligibility or accept the kit on TMR's behalf.",
      privacyText:
        "No account and no retained photo library. Nothing is uploaded until you choose a photo; the provider result is used for the download.",
      acceptanceText:
        "TMR decides whether the kit and photos are acceptable. Our checks report the engine's measurements, not a Queensland Government approval.",
    },
    faqVariant: "split",
    faqs: [
      {
        question: "Can I supply my own QLD driver licence photo?",
        answer:
          "Most Queensland applicants have their photo taken at a TMR centre. A renewal kit or remote-area kit can ask for supplied photos if you are eligible. Confirm the route with TMR before you print.",
      },
      {
        question: "What does the Queensland renewal kit ask for?",
        answer:
          "The kit requires two identical colour photographs and sets out photo requirements such as a neutral expression, a plain background, the face centred and both edges of the face visible. Check the current kit for its exact size and print instructions.",
      },
      {
        question: "Can I use the tool's result for the QLD kit?",
        answer:
          "Yes, if the kit accepts a supplied photo and the output matches its size and quality rules. Use the JPEG for a photo printer, or the 4 × 6 sheet if you are printing at home; check the kit's printing requirements.",
      },
      {
        question: "Does the tool lodge the QLD renewal kit?",
        answer:
          "No. You complete the kit, attach the photos and send it as TMR instructs.",
      },
    ],
    unique: {
      kind: "stateReality",
      eyebrow: "The Queensland photo route",
      heading: "When TMR asks you to send photos",
      intro:
        "Queensland has a standard photo capture at a TMR customer service centre and a limited kit-based route. The two are not interchangeable, so identify which one applies first.",
      items: [
        {
          title: "TMR customer service centre",
          text: "Most new, replacement and renewal photos are captured at a TMR centre. You do not need to supply a photo.",
          meta: "In person",
          tone: "good",
        },
        {
          title: "Renewal kit",
          text: "An eligible applicant may receive a kit that asks for two identical colour photos and includes specific instructions.",
          meta: "Supplied photos",
          tone: "good",
        },
        {
          title: "Remote-area kit",
          text: "The remote-area kit has its own instructions and photo standards. Read the copy TMR sent you, not a generic checklist.",
          meta: "Remote",
          tone: "warning",
        },
        {
          title: "Photo consistency",
          text: "The two photos must be identical. Process once, then print two copies rather than processing twice and mixing slight variations.",
          meta: "This tool",
          tone: "warning",
        },
      ],
      aside: {
        title: "A neutral expression is specified",
        text: "Queensland kit guidance calls for a neutral expression with the mouth closed. That is stricter than the under-three allowance for Australian passports, so do not assume the rules are identical.",
        bullets: [
          "Face centred and straight to the camera",
          "No hair across the eyes or face",
          "Both edges of the face visible",
        ],
      },
    },
    final: {
      variant: "compact",
      eyebrow: "QLD renewal kit",
      heading: "Prepare your Queensland licence photos",
      body: "Upload a recent portrait, print two identical copies and complete the kit.",
      ctaLabel: "Prepare my QLD photo",
    },
    related: [
      "nsw-driver-licence-photo",
      "vic-driver-licence-photo",
      "wa-driver-licence-photo",
      "sa-driver-licence-photo",
      "australian-passport-photo",
    ],
    sources: [SOURCE.qldRenewalKit, SOURCE.qldRenewals],
    evidence: adjacentEvidence,
    gapNote:
      "No driver-licence rows in the export. Queensland's renewal-kit and remote-area routes provide a real supplied-photo use case for this required page.",
  },
  {
    slug: "wa-driver-licence-photo",
    cluster: "licence",
    primaryKeyword: "wa driver licence photo",
    h1: "WA Driver Licence Photo",
    metaTitle: "WA Driver Licence Photo | Photo Kit & DoT Rules",
    metaDescription:
      "WA licence photos are taken at a DoT centre or agent. If you are eligible for a postal photo kit, prepare the supplied photo here and check the form.",
    ogKicker: "WA licence photo",
    theme: {
      accent: "#0B4C63",
      accent2: "#C7E8F1",
      ink: "#09212B",
      paper: "#F1F9FC",
      onAccent: "#FFFFFF",
    },
    motif: "rings",
    sections: ["specs", "useCase", "tool", "how", "unique", "trust", "faq", "related", "final"],
    hero: {
      variant: "blueprint",
      eyebrow: "Western Australia",
      h1: "WA Driver Licence Photo",
      subheading:
        "WA usually captures your photo at a DoT centre or agent. If a medical, remote or travel situation makes you eligible for a postal photo kit, prepare that photo here.",
      ctaLabel: "Prepare my WA photo",
      photo: "hijab",
      stamp: "WA",
      chips: [
        { label: "State", value: "Western Australia" },
        { label: "Road authority", value: "WA Department of Transport" },
        { label: "Photo route", value: "Photo kit or centre" },
      ],
    },
    tool: {
      variant: "card",
      heading: "Prepare a photo for a WA photo kit",
      subheading:
        "Use a recent, unedited portrait on a plain light background. Compare it with Form E13 before you post it; the form sets the final photo and mailing requirements.",
      ctaLabel: "Prepare my WA photo",
    },
    useCase: {
      variant: "stack",
      eyebrow: "Who it is for",
      heading: "For a WA postal photo kit or an in-person capture",
      body:
        "Use this if you cannot get to a DoT centre, regional agent or PhotoPoint because of a medical condition, remote location, or travel interstate or overseas, and the Department has made a postal photo kit available. Otherwise, the photo is captured in person.",
      documentName: "WA driver licence",
      authority: "WA Department of Transport",
      authorityUrl: SOURCE.waPhotoKit.url,
      audience: [
        "WA licence holders eligible for the postal photo kit",
        "People in remote areas or travelling at renewal time",
        "Applicants checking what a compliant photo looks like",
      ],
      bullets: [
        {
          title: "Form E13",
          text: "The WA photo kit is Form E13. It includes the photo instructions and the mailing address.",
        },
        {
          title: "Limited eligibility",
          text: "The postal kit is for people who cannot attend a licensing centre, regional agent or PhotoPoint for specified reasons.",
        },
        {
          title: "No DoT connection",
          text: "This tool does not request the kit, check eligibility or submit anything to the Department of Transport.",
        },
      ],
      caveat:
        "Most WA licence photos are captured at a DoT centre, regional agent or PhotoPoint. Form E13 is a specific postal route for eligible applicants. The engine uses the AU passport configuration; compare its output with the form before posting.",
    },
    specsVariant: "card",
    howVariant: "steps",
    how: [
      {
        title: "Check if Form E13 applies",
        text: "Read the Department of Transport page. Confirm you meet a postal photo-kit reason and download the form.",
      },
      {
        title: "Prepare the photo",
        text: "Use a recent, unedited portrait on a plain light background. The engine checks the live AU dimensions and face position.",
      },
      {
        title: "Post the form and photo",
        text: "Follow Form E13's packing and mailing instructions. Keep a copy of the photo in case you are asked for another.",
      },
    ],
    trust: {
      variant: "panels",
      eyebrow: "The WA assurance",
      heading: "The postal kit is the exception, not the default",
      guaranteeTitle: "Refund or reprocess? Reprocess technical faults",
      guaranteeText:
        "If a processing fault creates a broken file, rerun the same photo free. We cannot make you eligible for the postal kit or post the form for you.",
      privacyText:
        "No account and no stored gallery. Nothing is uploaded until you choose a photo.",
      acceptanceText:
        "The WA Department of Transport decides whether the photo and form are accepted. The tool is independent of the Department.",
    },
    faqVariant: "accordion",
    faqs: [
      {
        question: "Can I upload my own photo for a WA driver licence?",
        answer:
          "For a standard licence transaction, the photo is captured at a DoT centre, regional agent or PhotoPoint. A postal photo kit (Form E13) is available only for eligible situations such as medical conditions, remote residence or travel.",
      },
      {
        question: "What is the WA photo kit Form E13?",
        answer:
          "It is the Department of Transport's postal photo-kit form, with instructions for the photo and where to send it. It applies to specific eligibility situations, so read the current DoT guidance first.",
      },
      {
        question: "Can I wear glasses or a head covering in a WA licence photo?",
        answer:
          "WA guidance says glasses and facial coverings must be removed for the photo, with exceptions for head coverings worn for medical, religious or cultural purposes. Follow the current DoT guidance for your circumstances.",
      },
      {
        question: "Does this tool send my photo to the WA Department of Transport?",
        answer:
          "No. It only produces a file. You must use the official Form E13 route and follow the Department's instructions.",
      },
    ],
    unique: {
      kind: "stateReality",
      eyebrow: "The WA photo route",
      heading: "When a supplied photo can be posted",
      intro:
        "Western Australia's default is in-person capture, with a postal photo kit for specific circumstances. Knowing which route you are on avoids a wasted print.",
      items: [
        {
          title: "DoT centre, agent or PhotoPoint",
          text: "When a new photo is required, it is captured at a centre, regional agent or PhotoPoint location.",
          meta: "In person",
          tone: "good",
        },
        {
          title: "Postal photo kit",
          text: "Available if you cannot attend because of a medical condition, remote residence or travel interstate or overseas — subject to eligibility.",
          meta: "Form E13",
          tone: "warning",
        },
        {
          title: "Not a phone upload",
          text: "A standard WA licence does not use a self-supplied phone photo. The approved kit route is the only supplied-photo path described by the Department.",
          meta: "No general upload",
          tone: "warning",
        },
        {
          title: "What to prepare",
          text: "A recent, unedited portrait on a plain light background. Use Form E13 for the exact photo and mailing requirements.",
          meta: "This tool",
          tone: "good",
        },
      ],
      aside: {
        title: "Glasses and coverings",
        text: "The WA guidance asks for glasses and facial coverings to be removed, with an exception for head coverings worn for medical, religious or cultural purposes as long as the face is visible.",
        bullets: [
          "Remove sunglasses and tinted glasses",
          "Face must be fully visible",
          "Follow the current DoT instructions",
        ],
      },
    },
    final: {
      variant: "split",
      eyebrow: "WA photo kit",
      heading: "Prepare your WA driver licence photo",
      body: "Upload a recent portrait, check the crop and send it with Form E13 if you are eligible.",
      ctaLabel: "Prepare my WA photo",
    },
    related: [
      "nsw-driver-licence-photo",
      "vic-driver-licence-photo",
      "qld-driver-licence-photo",
      "sa-driver-licence-photo",
      "australian-passport-photo",
    ],
    sources: [SOURCE.waPhotoKit],
    evidence: adjacentEvidence,
    gapNote:
      "No driver-licence rows in the export. The page is built around WA's Form E13 postal photo kit, one of the few genuine supplied-photo routes.",
  },
  {
    slug: "sa-driver-licence-photo",
    cluster: "licence",
    primaryKeyword: "sa driver licence photo",
    h1: "SA Driver Licence Photo",
    metaTitle: "SA Driver Licence Photo | Photo Kit & Service SA Rules",
    metaDescription:
      "SA driver licence photos are usually taken at a Service SA centre. If you are approved for a photo kit, prepare the supplied photo here before posting it.",
    ogKicker: "SA licence photo",
    theme: {
      accent: "#5F4420",
      accent2: "#EAD1A3",
      ink: "#251A0A",
      paper: "#FBF6EA",
      onAccent: "#FFFFFF",
    },
    motif: "arc",
    sections: ["useCase", "specs", "unique", "tool", "how", "trust", "faq", "related", "final"],
    hero: {
      variant: "ticket",
      eyebrow: "South Australia",
      h1: "SA Driver Licence Photo",
      subheading:
        "South Australia usually takes a new licence photo at a Service SA centre. If you genuinely cannot attend and a photo kit is approved, prepare the supplied portrait here.",
      ctaLabel: "Prepare my SA photo",
      photo: "teenBoy",
      stamp: "SA",
      chips: [
        { label: "State", value: "South Australia" },
        { label: "Road authority", value: "Service SA / DIT" },
        { label: "Photo route", value: "Photo kit or in person" },
      ],
    },
    tool: {
      variant: "studio",
      heading: "Prepare a photo for a South Australian photo kit",
      subheading:
        "Use a recent, unedited portrait on a plain light background. The photo kit comes with its own instructions, so compare the result with the form before posting.",
      ctaLabel: "Prepare my SA photo",
    },
    useCase: {
      variant: "cards",
      eyebrow: "Who it is for",
      heading: "For a South Australian photo kit or in-person renewal",
      body:
        "Use this if you cannot attend a Service SA centre or selected Australia Post outlet and you have been approved for a photo kit or photo extension. Most new photos for a South Australian licence are taken in person.",
      documentName: "SA driver licence",
      authority: "Service SA / Department for Infrastructure and Transport",
      authorityUrl: SOURCE.saPhotoKit.url,
      audience: [
        "Eligible SA licence holders using a postal photo kit",
        "People who cannot attend a Service SA centre",
        "Applicants checking the supplied-photo route",
      ],
      bullets: [
        {
          title: "In-person default",
          text: "If your photo is being renewed or replaced, Service SA usually takes the photo when you attend.",
        },
        {
          title: "Photo kit exception",
          text: "If you genuinely cannot attend, you may be able to request a photo kit in writing. Approval and instructions come from the Department.",
        },
        {
          title: "No Service SA connection",
          text: "This tool does not request a kit, check your eligibility or lodge anything with Service SA.",
        },
      ],
      caveat:
        "A photo kit is only available in specific circumstances and must be requested in writing. The kit's instructions govern the photo, printing and posting. The engine uses the AU passport configuration; confirm its output against the kit before you send it.",
    },
    specsVariant: "strip",
    howVariant: "timeline",
    how: [
      {
        title: "Ask about the photo kit",
        text: "If you cannot attend, contact Service SA or check the official page. Confirm whether a photo extension or photo kit applies.",
      },
      {
        title: "Prepare the photo",
        text: "Use a recent, unedited portrait against a plain light wall. The engine crops to the live AU configuration and checks the measurable parts.",
      },
      {
        title: "Return it as instructed",
        text: "Complete the photo-kit paperwork, attach or print the photo as requested, and return it by the method in the kit.",
      },
    ],
    trust: {
      variant: "band",
      eyebrow: "The SA assurance",
      heading: "The kit is official; this tool is not",
      guaranteeTitle: "Reprocess technical faults free",
      guaranteeText:
        "If our processing produces a malformed file, we will rerun it free. We cannot approve a photo extension or decide who is eligible for a photo kit.",
      privacyText:
        "No account and no retained gallery. Nothing is uploaded until you choose a photo.",
      acceptanceText:
        "The Department for Infrastructure and Transport decides whether the photo kit and photo are acceptable. The tool is independent of Service SA.",
    },
    faqVariant: "cards",
    faqs: [
      {
        question: "Can I supply my own photo for a South Australian licence?",
        answer:
          "The usual route is to attend a Service SA centre and have a new photo taken. If you genuinely cannot attend, you may be able to apply for a photo kit or extension. Contact Service SA first.",
      },
      {
        question: "What is a Service SA photo kit?",
        answer:
          "It is a kit for eligible people who cannot attend a centre. You request it in writing, and it has instructions for the supplied photo and how to return it.",
      },
      {
        question: "What if my licence photo is older than 10 years?",
        answer:
          "South Australia says you need a new photo if your last photo was taken more than 10 years ago or you are renewing beyond your current photo's validity. A new photo is taken in person unless you are approved for another route.",
      },
      {
        question: "Does this tool submit my SA photo kit?",
        answer:
          "No. It prepares the photo. You request the kit from Service SA and return it using the official instructions.",
      },
    ],
    unique: {
      kind: "stateReality",
      eyebrow: "The SA photo route",
      heading: "In person first, photo kit if you truly cannot attend",
      intro:
        "South Australia's renewal page is clear that a new photo normally means attending in person. The kit route exists for people who cannot, and it starts with a request — not an upload.",
      items: [
        {
          title: "New photo in person",
          text: "If your last photo is over 10 years old or your renewal requires a new one, the standard route is to attend a Service SA centre.",
          meta: "Default route",
          tone: "good",
        },
        {
          title: "Photo kit",
          text: "If you genuinely cannot attend, you may be able to apply for a photo kit. The request is made in writing and is subject to approval.",
          meta: "Apply first",
          tone: "warning",
        },
        {
          title: "Photo extension",
          text: "South Australia also has a photo-extension route for some people who cannot attend. Check which option fits before you take a photo.",
          meta: "Check options",
          tone: "neutral",
        },
        {
          title: "What to prepare",
          text: "A recent, unedited portrait on a plain light background, ready to use if the kit asks for a supplied photo.",
          meta: "This tool",
          tone: "good",
        },
      ],
      aside: {
        title: "Do not post a random photo",
        text: "A photo kit is a process, not a self-upload. Apply first, read the kit, and use its exact photo, packaging and posting instructions.",
        bullets: [
          "Request the kit in writing",
          "Follow the kit's photo size and print rules",
          "Keep a copy before posting",
        ],
      },
    },
    final: {
      variant: "bold",
      eyebrow: "SA photo kit",
      heading: "Prepare your South Australian licence photo",
      body: "Upload a recent portrait, review the result and use it with your approved kit.",
      ctaLabel: "Prepare my SA photo",
    },
    related: [
      "nsw-driver-licence-photo",
      "vic-driver-licence-photo",
      "wa-driver-licence-photo",
      "tas-driver-licence-photo",
      "australian-passport-photo",
    ],
    sources: [SOURCE.saPhotoKit, SOURCE.saPhoto],
    evidence: adjacentEvidence,
    gapNote:
      "No driver-licence rows in the export. The page targets South Australia's official photo-kit and photo-extension routes.",
  },
  {
    slug: "tas-driver-licence-photo",
    cluster: "licence",
    primaryKeyword: "tas driver licence photo",
    h1: "TAS Driver Licence Photo",
    metaTitle: "TAS Driver Licence Photo | Photo Kit & Service Tasmania",
    metaDescription:
      "Tasmania takes licence photos at service centres. If you renew from interstate or overseas with a photo kit, prepare the supplied photo here.",
    ogKicker: "TAS licence photo",
    theme: {
      accent: "#1D4030",
      accent2: "#CBE6C9",
      ink: "#0C1F16",
      paper: "#F4F8F3",
      onAccent: "#FFFFFF",
    },
    motif: "dots",
    sections: ["unique", "useCase", "specs", "tool", "how", "trust", "faq", "related", "final"],
    hero: {
      variant: "minimal",
      eyebrow: "Tasmania",
      h1: "TAS Driver Licence Photo",
      subheading:
        "Tasmania takes licence photos at service centres. If you are renewing or replacing from interstate or overseas and Service Tasmania has sent a photo kit, prepare that portrait here.",
      ctaLabel: "Prepare my TAS photo",
      photo: "outdoor",
      stamp: "TAS",
      chips: [
        { label: "State", value: "Tasmania" },
        { label: "Road authority", value: "Service Tasmania" },
        { label: "Photo route", value: "Photo kit or service centre" },
      ],
    },
    tool: {
      variant: "minimal",
      heading: "Prepare a photo for a Tasmanian photo kit",
      subheading:
        "Use a recent, unedited portrait on a plain white background. The out-of-state renewal photo kit asks for a current passport-style photo; check its exact size against the form.",
      ctaLabel: "Prepare my TAS photo",
    },
    useCase: {
      variant: "split",
      eyebrow: "Who it is for",
      heading: "For a Tasmanian out-of-state renewal photo kit",
      body:
        "Use this if you are interstate or overseas and Service Tasmania has accepted a renewal or replacement application using a photo kit. Most in-state licence photos are taken at a service centre.",
      documentName: "TAS driver licence",
      authority: "Service Tasmania",
      authorityUrl: SOURCE.tasPhotoKit.url,
      audience: [
        "Tasmanian licence holders renewing from interstate or overseas",
        "People asked to supply a passport-quality photo for a kit",
        "Applicants checking the white-background requirement",
      ],
      bullets: [
        {
          title: "Passport-quality photo",
          text: "The out-of-state kit asks for a current colour passport photo showing a full front view of the head on a white background.",
        },
        {
          title: "Verification use",
          text: "The supplied photo is used to verify your identity and may not appear on the new licence card.",
        },
        {
          title: "No Service Tasmania connection",
          text: "This tool does not access your Tasmanian licence record or submit the photo-kit application.",
        },
      ],
      caveat:
        "Most Tasmanian licence photos are captured at a service centre. The interstate or overseas photo kit is a specific route; check its photo size and rules. The engine uses the AU passport configuration, so confirm the output against the current form before posting.",
    },
    specsVariant: "table",
    howVariant: "cards",
    how: [
      {
        title: "Get the out-of-state application form",
        text: "Service Tasmania's interstate or overseas page lists what to include. Download the current form and read the photo requirements.",
      },
      {
        title: "Process a plain-background portrait",
        text: "Use a recent, unedited photo against a white or light background. The engine crops and reports the checks.",
      },
      {
        title: "Post the form and photo",
        text: "Complete the application and send the photo as instructed. Keep a copy of everything.",
      },
    ],
    trust: {
      variant: "statement",
      eyebrow: "The TAS assurance",
      heading: "Know which Tasmanian route you are on",
      guaranteeTitle: "Photo output faults fixed free",
      guaranteeText:
        "If the processing corrupts the file, rerun it free. We cannot submit your out-of-state application or confirm that Service Tasmania will accept a supplied photo.",
      privacyText:
        "No account and no image gallery. Nothing is uploaded until you choose a photo.",
      acceptanceText:
        "Service Tasmania decides whether the photo kit and photo meet its requirements. The tool is independent of the Tasmanian Government.",
    },
    faqVariant: "accordion",
    faqs: [
      {
        question: "Can I use my own photo for a Tasmanian driver licence?",
        answer:
          "If you attend a service centre, your photo is taken there. If you are renewing or replacing from interstate or overseas, Service Tasmania has an application route that uses a photo kit and a passport-quality photo. Check the current requirements.",
      },
      {
        question: "What photo does the TAS out-of-state kit need?",
        answer:
          "The photo kit application asks for a current colour passport photo showing a full front view of the head on a white background. Check the form for the current size and any other requirements.",
      },
      {
        question: "Will my supplied photo appear on the new licence?",
        answer:
          "The out-of-state photo kit information says the photo is used for verification and may not appear on the new licence card. Follow the current form and Service Tasmania's instructions.",
      },
      {
        question: "Does this tool submit my TAS photo kit?",
        answer:
          "No. It only prepares and checks the image. You complete and send the application yourself.",
      },
    ],
    unique: {
      kind: "stateReality",
      eyebrow: "The Tasmanian photo route",
      heading: "In-state capture versus an out-of-state kit",
      intro:
        "Service Tasmania takes photos in person for most transactions. The out-of-state route is different: it uses a supplied photo, and the photo is for verification.",
      items: [
        {
          title: "Service centre capture",
          text: "Most replacements and renewals are completed at a service centre with a new photo taken there.",
          meta: "In person",
          tone: "good",
        },
        {
          title: "Out-of-state renewal",
          text: "If you are interstate or overseas, the application can use a photo kit with a passport-quality photo, as listed on the current form.",
          meta: "Supplied photo",
          tone: "good",
        },
        {
          title: "White background",
          text: "The photo-kit information asks for a white background. Do not substitute a busy scene or rely on background editing.",
          meta: "Photo rule",
          tone: "warning",
        },
        {
          title: "Verification purpose",
          text: "The supplied photo may not appear on the new card; it is used to verify you against the photo on record.",
          meta: "Know why",
          tone: "neutral",
        },
      ],
      aside: {
        title: "One photo or two?",
        text: "Check the current form for the number of photos and whether it asks for a photo with the head and shoulders fully visible. Do not print extra copies until you have read it.",
        bullets: [
          "Current colour passport photo",
          "Full front view of the head",
          "White background",
        ],
      },
    },
    final: {
      variant: "compact",
      eyebrow: "TAS photo kit",
      heading: "Prepare your Tasmanian licence photo",
      body: "Upload a recent portrait and use the JPEG with your out-of-state application.",
      ctaLabel: "Prepare my TAS photo",
    },
    related: [
      "nsw-driver-licence-photo",
      "vic-driver-licence-photo",
      "sa-driver-licence-photo",
      "wa-driver-licence-photo",
      "australian-passport-photo",
    ],
    sources: [SOURCE.tasPhotoKit, SOURCE.tasReplace],
    evidence: adjacentEvidence,
    gapNote:
      "No driver-licence rows in the export. The page uses Tasmania's official out-of-state renewal photo-kit route as the supplied-photo use case.",
  },
  {
    slug: "act-driver-licence-photo",
    cluster: "licence",
    primaryKeyword: "act driver licence photo",
    h1: "ACT Driver Licence Photo",
    metaTitle: "ACT Driver Licence Photo | Access Canberra Photo Rules",
    metaDescription:
      "Access Canberra takes licence photos at service centres. Online renewals usually reuse the photo on file. See when a new photo is needed and what to prepare.",
    ogKicker: "ACT licence photo",
    theme: {
      accent: "#3B1855",
      accent2: "#DCC6F0",
      ink: "#180A24",
      paper: "#F7F2FB",
      onAccent: "#FFFFFF",
    },
    motif: "diagonal",
    sections: ["tool", "useCase", "specs", "unique", "how", "trust", "faq", "related", "final"],
    hero: {
      variant: "frame",
      eyebrow: "Australian Capital Territory",
      h1: "ACT Driver Licence Photo",
      subheading:
        "Access Canberra captures licence photos at service centres. If you need a new photo, this page shows what to expect — and what the tool can prepare for other forms.",
      ctaLabel: "Prepare a photo",
      photo: "teenGirl",
      stamp: "ACT",
      chips: [
        { label: "State", value: "ACT" },
        { label: "Road authority", value: "Access Canberra" },
        { label: "Photo route", value: "Service centre" },
      ],
    },
    tool: {
      variant: "studio",
      heading: "Prepare a supplied photo — not an Access Canberra upload",
      subheading:
        "A standard ACT licence photo is taken at a service centre. Use this tool only if another form or application asks you to supply a passport-style photo.",
      ctaLabel: "Prepare a photo",
    },
    useCase: {
      variant: "editorial",
      eyebrow: "Who it is for",
      heading: "For an ACT licence photo at a service centre",
      body:
        "Use this page to understand the ACT licence photo route. Access Canberra normally takes the photo at a service centre, and an online renewal uses the photo already recorded. This tool cannot upload or approve a licence photo for you.",
      documentName: "ACT driver licence",
      authority: "Access Canberra",
      authorityUrl: SOURCE.actPhoto.url,
      audience: [
        "ACT licence applicants checking the photo route",
        "People who need to know when a new photo is required",
        "Applicants preparing a photo for an unrelated form that accepts one",
      ],
      bullets: [
        {
          title: "Service centre capture",
          text: "Access Canberra takes the photo at a service centre for a new licence and when a new photo is required.",
        },
        {
          title: "Online renewal",
          text: "If you renew online, the photo already recorded on the system is used.",
        },
        {
          title: "No ACT upload",
          text: "There is no general self-upload for a standard ACT licence photo. The tool is not connected to Access Canberra.",
        },
      ],
      caveat:
        "Access Canberra decides when a new photo is required and captures it itself. This tool is not an ACT Government service and cannot submit, replace or approve a licence photo. Use it only for a separate form that accepts a supplied image.",
    },
    specsVariant: "card",
    howVariant: "steps",
    how: [
      {
        title: "Check whether a new photo is needed",
        text: "Read the Access Canberra renewal or replacement guidance. If your photo is still current, the online route may reuse it.",
      },
      {
        title: "Visit a service centre if required",
        text: "Access Canberra takes the photo and signature. Follow the published guidelines for expression, hair, glasses and head coverings.",
      },
      {
        title: "Use this tool only for another form",
        text: "If a different application asks you to supply a passport-style photo, upload it here and check the output against that form's rules.",
      },
    ],
    trust: {
      variant: "panels",
      eyebrow: "The ACT assurance",
      heading: "We will not pretend this is an Access Canberra upload",
      guaranteeTitle: "Faulty file rerun free",
      guaranteeText:
        "If our processing produces a broken file, we will rerun it free. We cannot capture your ACT licence photo or change the photo on file.",
      privacyText:
        "No account and no photo library. Nothing is uploaded until you choose a photo.",
      acceptanceText:
        "Access Canberra decides licence photo requirements and acceptance. The tool is independent and is not a substitute for visiting a service centre.",
    },
    faqVariant: "split",
    faqs: [
      {
        question: "Can I upload my own photo for an ACT driver licence?",
        answer:
          "No. Access Canberra takes licence photos at a service centre when a new photo is needed, and online renewals use the photo already on file. There is no general self-upload for a standard ACT licence photo.",
      },
      {
        question: "When do I need a new ACT licence photo?",
        answer:
          "Access Canberra's guidance says the photo on the licence is the most recent one recorded. A 10-year renewal requires a photo taken within the last 12 months; otherwise you need to visit a service centre.",
      },
      {
        question: "What does Access Canberra ask for in the photo?",
        answer:
          "Its service-centre guidance asks you to remove glasses and sunglasses, keep hair out of your face, use a neutral expression and adjust head coverings so there are no shadows. Follow the current page and staff instructions.",
      },
      {
        question: "Can I use this tool for a passport photo instead?",
        answer:
          "You can use the Australian passport photo tool for a passport-style photo, but it is still the Passport Office that decides acceptance. This ACT page is about the licence route, not a passport application.",
      },
    ],
    unique: {
      kind: "stateReality",
      eyebrow: "The ACT photo route",
      heading: "When the photo is taken for you",
      intro:
        "The ACT is an in-person photo jurisdiction for licences. That makes the photo route simple, but it also means a supplied photo is not part of a standard licence application.",
      items: [
        {
          title: "New licence",
          text: "A new photo is captured at an Access Canberra service centre as part of the licence process.",
          meta: "In person",
          tone: "good",
        },
        {
          title: "Online renewal",
          text: "The licence uses the most recent photo recorded on the system, so an online renewal does not need a new upload.",
          meta: "Existing photo",
          tone: "good",
        },
        {
          title: "10-year renewal",
          text: "A photo taken within the last 12 months is required if you want to renew for 10 years. Otherwise, visit a service centre.",
          meta: "Check date",
          tone: "warning",
        },
        {
          title: "Tool scope",
          text: "The tool can prepare a passport-style image for another form that accepts one. It is not an Access Canberra channel.",
          meta: "Not an upload",
          tone: "neutral",
        },
      ],
      aside: {
        title: "Follow the in-branch rules",
        text: "Access Canberra's photo guidelines include removing glasses, keeping hair off the face, not smiling and adjusting head coverings to avoid shadows. Those are capture rules, not something an online tool can do for you.",
        bullets: [
          "Remove glasses and sunglasses",
          "Hair off the face and eyebrows",
          "Neutral expression, mouth closed",
        ],
      },
    },
    final: {
      variant: "split",
      eyebrow: "ACT licence photo",
      heading: "Understand the ACT photo route",
      body: "Use a service centre for the licence photo. Use this tool only when another form asks you to supply one.",
      ctaLabel: "Prepare a photo",
    },
    related: [
      "nsw-driver-licence-photo",
      "vic-driver-licence-photo",
      "tas-driver-licence-photo",
      "australian-passport-photo",
      "australian-passport-photo-checker",
    ],
    sources: [SOURCE.actPhoto],
    evidence: adjacentEvidence,
    gapNote:
      "No driver-licence rows in the export. The ACT has no general supplied-photo upload, so this page is intentionally explicit about that limit.",
  },
  {
    slug: "nt-driver-licence-photo",
    cluster: "licence",
    primaryKeyword: "nt driver licence photo",
    h1: "NT Driver Licence Photo",
    metaTitle: "NT Driver Licence Photo | MVR & Australia Post Rules",
    metaDescription:
      "NT licence photos are taken at MVR offices or participating Australia Post outlets. See when a new photo is needed and prepare for a supplied-photo form.",
    ogKicker: "NT licence photo",
    theme: {
      accent: "#8A4418",
      accent2: "#F2C39A",
      ink: "#2A170C",
      paper: "#FCF3EA",
      onAccent: "#FFFFFF",
    },
    motif: "sun",
    sections: ["useCase", "unique", "specs", "how", "tool", "trust", "faq", "related", "final"],
    hero: {
      variant: "split",
      eyebrow: "Northern Territory",
      h1: "NT Driver Licence Photo",
      subheading:
        "New NT licence photos are taken at MVR offices or participating Australia Post outlets. If you do not need a new photo, you may be able to renew online. This tool is not an NT upload route.",
      ctaLabel: "Prepare a photo",
      photo: "studio",
      stamp: "NT",
      chips: [
        { label: "State", value: "Northern Territory" },
        { label: "Road authority", value: "MVR" },
        { label: "Photo route", value: "MVR or Australia Post" },
      ],
    },
    tool: {
      variant: "editorial",
      heading: "Prepare a supplied photo — not an MVR upload",
      subheading:
        "A standard NT licence photo is captured in person. Use this tool only if a separate form or application asks you to provide a passport-style photo.",
      ctaLabel: "Prepare a photo",
    },
    useCase: {
      variant: "stack",
      eyebrow: "Who it is for",
      heading: "For an NT licence photo at MVR or Australia Post",
      body:
        "Use this page to understand how the NT handles licence photos. New photos are taken at Motor Vehicle Registry offices or participating Australia Post outlets. If you do not need a new photo, you may be able to renew online.",
      documentName: "NT driver licence",
      authority: "NT Motor Vehicle Registry (MVR)",
      authorityUrl: SOURCE.ntLicence.url,
      audience: [
        "NT licence holders checking whether a new photo is needed",
        "People preparing for an MVR or Australia Post visit",
        "Applicants needing a photo for a separate form",
      ],
      bullets: [
        {
          title: "New photo in person",
          text: "MVR offices and participating Australia Post outlets take the photo and signature when a new one is required.",
        },
        {
          title: "Online renewal when eligible",
          text: "NT residents who do not need a new licence photo may be able to renew online.",
        },
        {
          title: "No MVR connection",
          text: "This tool cannot access your NT licence record, capture a photo for MVR or upload on your behalf.",
        },
      ],
      caveat:
        "The NT MVR captures licence photos itself. This tool is not an NT Government service and is not a self-upload route for a standard licence. Use it only for a separate application that accepts a supplied photo, and check that application's requirements.",
    },
    specsVariant: "strip",
    howVariant: "cards",
    how: [
      {
        title: "Check if you need a new photo",
        text: "Look at your renewal notice or the NT Government guidance. If a new photo is required, you will need to visit an MVR office or participating Australia Post outlet.",
      },
      {
        title: "Attend for capture",
        text: "MVR or Australia Post will take the photo and signature. Follow the published ID and photo rules.",
      },
      {
        title: "Use this tool only for other forms",
        text: "If a separate application asks you to supply a passport-style photo, upload it here and check the size and format against that application.",
      },
    ],
    trust: {
      variant: "statement",
      eyebrow: "The NT assurance",
      heading: "An honest page about an in-person photo",
      guaranteeTitle: "Faulty photo output? Rerun free",
      guaranteeText:
        "If a processing fault produces a malformed file, we will rerun it free. We cannot take the photo for MVR or lodge a renewal.",
      privacyText:
        "No account and no gallery. Nothing is uploaded until you choose a photo.",
      acceptanceText:
        "The NT MVR decides licence photo requirements and acceptance. This tool is independent and is not a substitute for attending an MVR office or Australia Post.",
    },
    faqVariant: "cards",
    faqs: [
      {
        question: "Can I upload my own photo for an NT driver licence?",
        answer:
          "No. New NT licence photos are taken at MVR offices or participating Australia Post outlets. If you do not need a new photo, you may be able to renew online.",
      },
      {
        question: "When do I need a new NT licence photo?",
        answer:
          "Your renewal notice or the NT Government guidance will tell you. A new photo is taken at an MVR office or participating Australia Post outlet; if you do not need one, online renewal may be available.",
      },
      {
        question: "Can I renew my NT licence online?",
        answer:
          "NT residents who do not need a new licence photo may be able to renew online using the MVR transaction number on the renewal notice. Check the current NT Government page for eligibility.",
      },
      {
        question: "Can I use this tool for another NT form that asks for a photo?",
        answer:
          "Yes, if the form accepts a supplied photo and the output meets its size and format rules. It is not an MVR upload.",
      },
    ],
    unique: {
      kind: "stateReality",
      eyebrow: "The NT photo route",
      heading: "MVR or Australia Post, not a web upload",
      intro:
        "The Northern Territory is another in-person photo jurisdiction. That is useful to know before you spend time preparing a photo that MVR will not accept through an upload.",
      items: [
        {
          title: "MVR offices",
          text: "New licence photos are taken at MVR offices, with the photo and signature captured there.",
          meta: "In person",
          tone: "good",
        },
        {
          title: "Participating Australia Post outlets",
          text: "Some transactions allow a new photo to be taken at a participating Australia Post outlet instead.",
          meta: "In person",
          tone: "good",
        },
        {
          title: "Online renewal",
          text: "If no new photo is needed, eligible residents can renew online. The photo already on record is used.",
          meta: "No new photo",
          tone: "good",
        },
        {
          title: "Tool scope",
          text: "This tool prepares a photo for forms that accept one. It is not an MVR channel or an NT Government service.",
          meta: "Not an upload",
          tone: "neutral",
        },
      ],
      aside: {
        title: "Check before you travel",
        text: "MVR offices and participating Australia Post outlets have different hours and service availability. Confirm where you can get your photo taken before you go.",
        bullets: [
          "Bring your renewal notice and ID",
          "Check the outlet's photo service",
          "A new photo may be needed before a 10-year renewal",
        ],
      },
    },
    final: {
      variant: "compact",
      eyebrow: "NT licence photo",
      heading: "Know where the NT photo is taken",
      body: "Use MVR or a participating Australia Post outlet for a new licence photo. Use this tool only for a separate supplied-photo form.",
      ctaLabel: "Prepare a photo",
    },
    related: [
      "nsw-driver-licence-photo",
      "wa-driver-licence-photo",
      "sa-driver-licence-photo",
      "australian-passport-photo",
      "australian-passport-photo-checker",
    ],
    sources: [SOURCE.ntLicence],
    evidence: adjacentEvidence,
    gapNote:
      "No driver-licence rows in the export. The NT captures licence photos in person, so the page is built to be accurate about that limit rather than implying an upload exists.",
  },
];
