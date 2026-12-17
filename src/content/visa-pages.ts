import type { LandingPage } from "@/content/types";
import { SOURCE } from "@/content/sources";

export const visaPages: LandingPage[] = [
  {
    slug: "australia-visa-photo",
    cluster: "visa",
    primaryKeyword: "australian visa photo",
    h1: "Australian Visa Photo",
    metaTitle: "Australian Visa Photo | Make a Photo for Your Visa Application",
    metaDescription:
      "Prepare an Australian visa photo for a visa application. Upload a portrait, let the AU engine crop to the live spec, and download the JPEG or print sheet.",
    ogKicker: "Australian visa photo",
    theme: {
      accent: "#8A3A1E",
      accent2: "#F5C08B",
      ink: "#2A160E",
      paper: "#FAF3EA",
      onAccent: "#FFFFFF",
    },
    motif: "sun",
    sections: ["specs", "useCase", "tool", "unique", "how", "trust", "faq", "related", "final"],
    hero: {
      variant: "stamp",
      eyebrow: "Visa applications",
      h1: "Australian Visa Photo",
      subheading:
        "Prepare the facial image for a visa application without a studio visit. Upload a portrait, get the live AU photo-spec crop and checks, and download the file.",
      ctaLabel: "Make my visa photo",
      photo: "man",
      chips: [
        { label: "Photo footprint", value: "{size}" },
        { label: "Background", value: "{background}" },
        { label: "Format", value: "{format}" },
      ],
    },
    tool: {
      variant: "editorial",
      heading: "Upload the photo for your visa application",
      subheading:
        "Use an unedited, recent portrait against a plain light background. Your document checklist is the final word on which format to attach.",
      ctaLabel: "Make my visa photo",
    },
    useCase: {
      variant: "editorial",
      eyebrow: "Who it is for",
      heading: "For a visa application that asks for a facial image",
      body:
        "This is for applicants who need a passport-style image for an Australian visa application, whether they are attaching a facial image in ImmiAccount or supplying photos with a paper form. It is a photo-preparation tool, not part of the visa application itself.",
      documentName: "Australian visa application",
      authority: "Department of Home Affairs",
      authorityUrl: SOURCE.visaListing.url,
      audience: [
        "Applicants preparing an ImmiAccount upload",
        "Families attaching a facial image for each applicant",
        "People completing a paper visa form that asks for photos",
      ],
      bullets: [
        {
          title: "Uses the live AU configuration",
          text: "The size, background, head height and pixel targets are read from the Countries API, so they stay consistent with the other tools on this site.",
        },
        {
          title: "Digital and print options",
          text: "You can download the JPEG for an online attachment or a 4 × 6 sheet if a paper form asks for passport-size prints.",
        },
        {
          title: "Subclass pages for the detail",
          text: "The student, visitor, Skills in Demand and Skilled Independent pages explain where to check the subclass-specific document list.",
        },
      ],
      caveat:
        "Home Affairs facial image guidance asks for a photo no more than six months old, full-face, in colour and against a plain light background. Some forms and streams still specify 45 × 35 mm prints, while online applications may only need a digital facial image. The engine uses the AU passport configuration; check your document checklist before submitting.",
    },
    specsVariant: "card",
    howVariant: "steps",
    how: [
      {
        title: "Read the document checklist first",
        text: "Confirm whether your application wants a facial image, a 45 × 35 mm print, or both, and whether it needs a photo for each applicant.",
      },
      {
        title: "Upload a recent, unedited portrait",
        text: "Use a plain light background and even light. The engine crops to the AU spec and reports its checks.",
      },
      {
        title: "Attach the right format",
        text: "Use the JPEG for an online upload. If the form asks for prints, use the 4 × 6 sheet or take the JPEG to a photo printer.",
      },
    ],
    trust: {
      variant: "band",
      eyebrow: "The visa-photo assurance",
      heading: "The checklist decides; the engine prepares the file",
      guaranteeTitle: "Technical faults reprocessed free",
      guaranteeText:
        "If our processing creates a broken or malformed file, we will rerun the photo free. The visa application itself is lodged with Home Affairs, not with us.",
      privacyText:
        "No account is needed. Nothing is uploaded until you choose a photo.",
      acceptanceText:
        "Home Affairs decides whether a visa is granted and whether the image meets its requirements. We report the photo engine's measured checks, not a visa outcome.",
    },
    faqVariant: "accordion",
    faqs: [
      {
        question: "What photo do I need for an Australian visa?",
        answer:
          "Home Affairs generally asks for a facial image no more than six months old, full-face, in colour and against a plain light background. Some visa forms and paper applications still ask for 45 × 35 mm prints. Check the document list for your subclass and lodgement method.",
      },
      {
        question: "Do I need a photo for every subclass?",
        answer:
          "Your ImmiAccount document checklist is the reliable answer. A facial image is commonly required for each applicant, including children, but the way it is attached and whether prints are needed can vary by application.",
      },
      {
        question: "Can I use an edited photo for a visa application?",
        answer:
          "Home Affairs guidance asks for unedited photographs. Do not remove or replace the background, smooth skin or change facial features. Start with a plain wall and use the tool for size and crop only.",
      },
      {
        question: "Can I use the same photo for a visa and a passport?",
        answer:
          "The same portrait can be reused if it still meets each application's requirements, including recency, expression and background. The output size and crop may differ, so use the relevant tool and check each document's instructions.",
      },
    ],
    unique: {
      kind: "visaDocs",
      eyebrow: "Pick your stream",
      heading: "Visa subclass pages with the right checks",
      intro:
        "The photo basics are shared, but the document checklist and lodgement route differ. Start with the subclass page for the visa you are applying for, then come back to this tool for the image.",
      items: [
        {
          title: "Subclass 500 Student visa",
          text: "For students preparing a photo or facial image for a student visa application, including family members included in the application.",
          meta: "Student",
          tone: "good",
          href: "/australia-visa-500-photo",
        },
        {
          title: "Subclass 600 Visitor visa",
          text: "For visitor visa applicants, including the tourist stream, who need a recent photo against a plain background.",
          meta: "Visitor",
          tone: "good",
          href: "/australia-visa-600-photo",
        },
        {
          title: "Subclass 482 Skills in Demand",
          text: "For sponsored workers preparing their visa application and checking the photo requirements for their stream.",
          meta: "Work",
          tone: "good",
          href: "/australia-visa-482-photo",
        },
        {
          title: "Subclass 189 Skilled Independent",
          text: "For points-tested applicants who need a recent passport-style photo with their visa application.",
          meta: "Skilled",
          tone: "good",
          href: "/australia-189-visa-photo",
        },
      ],
      aside: {
        title: "Facial images must be recent",
        text: "Home Affairs guidance says the image must be no more than six months old. The engine cannot check the date, so do not reuse a photo from an old application just because it looks similar.",
        bullets: [
          "Full-face view of head and shoulders",
          "Colour, good quality, plain light background",
          "Unedited — no background removal or retouching",
        ],
      },
    },
    final: {
      variant: "bold",
      eyebrow: "The photo, sorted",
      heading: "Make your Australian visa photo",
      body: "Upload a recent portrait and download the format your application checklist asks for.",
      ctaLabel: "Make my visa photo",
    },
    related: [
      "australia-visa-500-photo",
      "australia-visa-600-photo",
      "australia-visa-482-photo",
      "australia-189-visa-photo",
      "australian-citizenship-photo",
      "australian-passport-photo",
    ],
    sources: [SOURCE.visaListing, SOURCE.facialImage, SOURCE.homeAffairsAttach],
    evidence: [
      { query: "australian visa photo", impressions: 17, position: 7.4 },
      { query: "australian visa photo requirements", impressions: 18, position: 4.6 },
      { query: "australia visa photo", impressions: 19, position: 7.7 },
      { query: "australia visa photo size 2026", impressions: 18, position: 3.2 },
    ],
  },
  {
    slug: "australia-visa-500-photo",
    cluster: "visa",
    primaryKeyword: "subclass 500 student visa photo",
    h1: "Subclass 500 Student Visa Photo",
    metaTitle: "Subclass 500 Student Visa Photo | Australian Student Visa Tool",
    metaDescription:
      "Prepare a photo for a Subclass 500 student visa application. Upload a portrait, get the AU spec crop and checks, and download a JPEG or print sheet.",
    ogKicker: "Student visa 500",
    theme: {
      accent: "#8A5A00",
      accent2: "#F6D36B",
      ink: "#2A2008",
      paper: "#FBF7E8",
      onAccent: "#FFFFFF",
    },
    motif: "rings",
    sections: ["unique", "specs", "tool", "useCase", "how", "trust", "faq", "related", "final"],
    hero: {
      variant: "editorial",
      eyebrow: "Student visa",
      h1: "Subclass 500 Student Visa Photo",
      subheading:
        "One less thing to get wrong before you lodge. Upload a recent portrait for your Subclass 500 application and get the AU photo spec crop and checks.",
      ctaLabel: "Make my student visa photo",
      photo: "woman",
      chips: [
        { label: "Visa", value: "Subclass 500" },
        { label: "Photo", value: "{size}" },
        { label: "Format", value: "{format}" },
      ],
    },
    tool: {
      variant: "card",
      heading: "Upload your student visa photo",
      subheading:
        "Use a recent, unedited portrait against a plain light background. If your ImmiAccount checklist asks for a facial image, the JPEG is the file to use.",
      ctaLabel: "Make my student visa photo",
    },
    useCase: {
      variant: "cards",
      eyebrow: "Who it is for",
      heading: "For students preparing a Subclass 500 application",
      body:
        "This is for prospective students — and any family members included in the application — who need a recent facial image for a Subclass 500 Student visa application. The page prepares the image; it does not assess eligibility or lodge the visa.",
      documentName: "Subclass 500 Student visa",
      authority: "Department of Home Affairs",
      authorityUrl: SOURCE.student500.url,
      audience: [
        "Students lodging a Subclass 500 application",
        "Applicants adding a partner or child to the application",
        "Anyone asked to replace an unclear facial image",
      ],
      bullets: [
        {
          title: "Check your ImmiAccount checklist",
          text: "The document list for your application is the authority on whether a facial image is requested and where it must be attached.",
        },
        {
          title: "Unedited and recent",
          text: "Home Affairs guidance asks for a photo no more than six months old, in colour, on a plain light background and without editing.",
        },
        {
          title: "Digital JPEG ready",
          text: "The result is a JPEG in the live AU configuration, with its size and file checks displayed before download.",
        },
      ],
      caveat:
        "Subclass 500 applications are lodged with Home Affairs; this tool does not submit or assess a visa application. The engine uses the AU passport configuration. Check your ImmiAccount document checklist for the exact image or print requirement, and never use an edited background.",
    },
    specsVariant: "table",
    howVariant: "timeline",
    how: [
      {
        title: "Check the student visa checklist",
        text: "Open your ImmiAccount application and confirm the facial image requirement for you and any family members included.",
      },
      {
        title: "Upload a recent portrait",
        text: "Take a new photo if you do not have one from the last six months. Use a plain wall and even light.",
      },
      {
        title: "Download and attach",
        text: "Save the JPEG, attach it in the place the application asks for, and keep a copy with your other documents.",
      },
    ],
    trust: {
      variant: "statement",
      eyebrow: "The student-visa assurance",
      heading: "Your application stays with Home Affairs",
      guaranteeTitle: "Photo faults fixed free",
      guaranteeText:
        "If the generated file is broken, we will reprocess it free. We cannot fix a blurred source, an edited portrait or a document checklist mistake.",
      privacyText:
        "There is no account or document wallet. The photo is used for this processing request and the download; your visa application is never connected to this site.",
      acceptanceText:
        "The Department of Home Affairs decides whether the application and image meet its requirements. The tool reports the engine's measurable checks, not a visa outcome.",
    },
    faqVariant: "cards",
    faqs: [
      {
        question: "Does a Subclass 500 visa need a photo?",
        answer:
          "An online application commonly asks for a facial image for each applicant, including children. Your ImmiAccount document checklist is the reliable source for what you need to attach.",
      },
      {
        question: "What size should the photo be?",
        answer:
          "Home Affairs guidance for facial images focuses on recency, full-face framing, colour and a plain light background. Some paper forms ask for 45 × 35 mm prints. This tool's live AU configuration gives the pixel output; check the form if you are attaching a print.",
      },
      {
        question: "Can I use the same photo for my partner or child?",
        answer:
          "No. Each applicant needs their own facial image, including children included in the application. A group photo or a cropped family picture is not a substitute.",
      },
      {
        question: "Can I use a photo from my student ID?",
        answer:
          "Only if it is less than six months old, unedited, taken against a plain light background and meets the facial-image requirements. Student cards often have a blue or patterned background, so a purpose-taken photo is usually safer.",
      },
    ],
    unique: {
      kind: "visaDocs",
      eyebrow: "Before you upload",
      heading: "The four document-list checks for a student visa photo",
      intro:
        "The photo is a small part of a larger application. Check the document list first, so you do not attach the right image in the wrong place.",
      items: [
        {
          title: "One facial image per applicant",
          text: "If a partner or child is included, they need their own image. The same photo cannot be reused for different people.",
          meta: "Each person",
          tone: "good",
        },
        {
          title: "Check where it is attached",
          text: "ImmiAccount may ask for the image under a specific document type. Attach it once, in the right category.",
          meta: "Checklist",
          tone: "good",
        },
        {
          title: "Keep it unedited",
          text: "No background replacement, no smoothing and no filters. The photo should be a true likeness taken within the last six months.",
          meta: "Official rule",
          tone: "warning",
        },
        {
          title: "Keep a copy",
          text: "Download the JPEG and keep it with your application records in case the requested image changes or needs to be reattached.",
          meta: "Records",
          tone: "neutral",
        },
      ],
      aside: {
        title: "Student visa or visitor visa?",
        text: "The photo rules overlap but the document checklists differ. If you are also preparing a visitor visa for family, use the Subclass 600 page for that application.",
        bullets: [
          "Subclass 500 page for student applicants",
          "Subclass 600 page for visitor visa applicants",
          "Subclass 482 page for sponsored workers",
        ],
      },
    },
    final: {
      variant: "split",
      eyebrow: "Student visa photo",
      heading: "Get your Subclass 500 photo ready",
      body: "Upload a recent portrait and download a JPEG to attach to your application.",
      ctaLabel: "Make my student visa photo",
    },
    related: [
      "australia-visa-photo",
      "australia-visa-600-photo",
      "australia-visa-482-photo",
      "australia-189-visa-photo",
      "australian-citizenship-photo",
    ],
    sources: [SOURCE.student500, SOURCE.facialImage, SOURCE.visaListing],
    evidence: [
      { query: "australia visa photo", impressions: 19, position: 7.7 },
      { query: "australian visa photo requirements", impressions: 18, position: 4.6 },
      { query: "australia visa photo size 2026", impressions: 18, position: 3.2 },
    ],
    gapNote:
      "No direct Subclass 500 rows in the six-month query export. The page was requested in the brief and is built against the established Australian visa-photo cluster.",
  },
  {
    slug: "australia-visa-600-photo",
    cluster: "visa",
    primaryKeyword: "subclass 600 visitor visa photo",
    h1: "Subclass 600 Visitor Visa Photo",
    metaTitle: "Subclass 600 Visitor Visa Photo | Australian Visa Photo Tool",
    metaDescription:
      "Prepare a Subclass 600 visitor visa photo. Upload a portrait, let the AU engine produce the live-spec crop and checks, then download a JPEG or print sheet.",
    ogKicker: "Visitor visa 600",
    theme: {
      accent: "#A3322A",
      accent2: "#F8C3AE",
      ink: "#2C130F",
      paper: "#FFF4F0",
      onAccent: "#FFFFFF",
    },
    motif: "wave",
    sections: ["useCase", "unique", "specs", "tool", "how", "trust", "faq", "related", "final"],
    hero: {
      variant: "ticket",
      eyebrow: "Visitor visa",
      h1: "Subclass 600 Visitor Visa Photo",
      subheading:
        "For a holiday, family visit or short business trip: prepare a recent, unedited portrait for your visitor visa application and download the finished file.",
      ctaLabel: "Make my visitor visa photo",
      photo: "hijab",
      chips: [
        { label: "Visa", value: "Subclass 600" },
        { label: "Background", value: "{background}" },
        { label: "Output", value: "{size}" },
      ],
    },
    tool: {
      variant: "minimal",
      heading: "Upload your visitor visa photo",
      subheading:
        "Use a recent photo on a plain wall. If you are applying online, your checklist will tell you whether a facial image is requested.",
      ctaLabel: "Make my visitor visa photo",
    },
    useCase: {
      variant: "split",
      eyebrow: "Who it is for",
      heading: "For the tourist stream and other Subclass 600 applicants",
      body:
        "This is for people applying for a Subclass 600 Visitor visa who need a passport-style photo. It covers the tourist stream and other Subclass 600 streams, but the application's document checklist remains the final arbiter of what to attach.",
      documentName: "Subclass 600 Visitor visa",
      authority: "Department of Home Affairs",
      authorityUrl: SOURCE.visitor600.url,
      audience: [
        "Tourists applying to visit Australia",
        "People visiting family or friends",
        "Business visitors preparing a Subclass 600 application",
      ],
      bullets: [
        {
          title: "Recent and unedited",
          text: "The facial image should be no more than six months old, in colour, full-face and against a plain light background.",
        },
        {
          title: "Online or paper",
          text: "Online applications may request a digital facial image; paper forms can ask for passport-size prints. Prepare the version your checklist requires.",
        },
        {
          title: "Start from a plain wall",
          text: "A busy holiday snap is not a quick fix. Retake the portrait against a plain background instead of relying on editing.",
        },
      ],
      caveat:
        "Subclass 600 documents are lodged with Home Affairs; this tool does not submit or assess a visa application. Some visitor visa forms ask for 45 × 35 mm prints and some online applications ask for a digital facial image. The engine uses the AU passport configuration, so check the form and the current subclass guidance.",
    },
    specsVariant: "strip",
    howVariant: "steps",
    how: [
      {
        title: "Check your visitor visa checklist",
        text: "Confirm whether you need a digital facial image, printed photos or both, and whether each family member needs their own.",
      },
      {
        title: "Use a recent portrait on a plain wall",
        text: "Even light, no filters and no other people in the frame. A holiday photo usually has a background that cannot be used.",
      },
      {
        title: "Download and attach",
        text: "Use the JPEG for an online application. If a paper form asks for prints, use the 4 × 6 sheet or a photo printer.",
      },
    ],
    trust: {
      variant: "panels",
      eyebrow: "The visitor-visa assurance",
      heading: "A photo tool, not a visa shortcut",
      guaranteeTitle: "Photo faults fixed free",
      guaranteeText:
        "If the processing creates a malformed file or the download fails, rerun it free. We do not assess visa eligibility or document requirements.",
      privacyText:
        "No account, no photo gallery and no connection to your ImmiAccount. Nothing is uploaded until you choose a photo.",
      acceptanceText:
        "Home Affairs decides visa outcomes and image requirements. Our checks cover the measurable photo properties, not the strength of your application.",
    },
    faqVariant: "accordion",
    faqs: [
      {
        question: "What are the photo requirements for a Subclass 600 visitor visa?",
        answer:
          "Home Affairs facial image guidance asks for a photo no more than six months old, full-face, in colour, of good quality and against a plain light background. Your document checklist may ask for a digital image or a print, so check both the form and the guidance.",
      },
      {
        question: "Can I use a holiday photo for my visitor visa?",
        answer:
          "Usually not. Holiday photos tend to have busy backgrounds, other people, shadows or filters. A quick portrait against a plain wall is more likely to meet the requirements.",
      },
      {
        question: "Do I need printed photos for a Subclass 600 application?",
        answer:
          "Some paper forms request passport-size prints. Online applications may only ask for a digital facial image. Use the checklist for your lodgement route, and remember that prints may need specific paper or quality.",
      },
      {
        question: "Can I use one photo for my whole family?",
        answer:
          "No. Each applicant needs their own facial image, including children included in the application.",
      },
    ],
    unique: {
      kind: "visaDocs",
      eyebrow: "Visitor visa details",
      heading: "What to check before you attach the photo",
      intro:
        "The visitor visa covers several streams, but the photo task is the same in each: a recent, clear, unedited image that matches what the application asks you to attach.",
      items: [
        {
          title: "Tourist stream",
          text: "For a holiday or family visit, use the process for a Subclass 600 application and check the checklist in ImmiAccount.",
          meta: "Visitor",
          tone: "good",
        },
        {
          title: "Business visitor stream",
          text: "Short business visits sit under the visitor visa framework. The photo requirement follows the application instructions, not the purpose of the trip.",
          meta: "Business",
          tone: "neutral",
        },
        {
          title: "Family applications",
          text: "Give each person their own image. A group photo or a cropped family portrait is not a facial image for an individual.",
          meta: "Each person",
          tone: "warning",
        },
        {
          title: "Paper forms",
          text: "If your application uses a paper form that asks for a passport-size photograph, you may need prints. Check the form before you rely on a digital-only upload.",
          meta: "Print check",
          tone: "good",
        },
      ],
      aside: {
        title: "Why the holiday photo fails",
        text: "A background check is usually the first issue. A beach, street or restaurant background is not plain, and replacing it counts as editing. Take a new photo against a plain white or light grey wall.",
        bullets: [
          "No filters or beauty mode",
          "No other people in the image",
          "Use even light with no shadows",
        ],
      },
    },
    final: {
      variant: "compact",
      eyebrow: "Visitor visa 600",
      heading: "Make your visitor visa photo",
      body: "Upload a recent, unedited portrait and download the file your application asks for.",
      ctaLabel: "Make my visitor visa photo",
    },
    related: [
      "australia-visa-photo",
      "australia-visa-500-photo",
      "australia-visa-482-photo",
      "australia-189-visa-photo",
      "australian-citizenship-photo",
    ],
    sources: [SOURCE.visitor600, SOURCE.facialImage, SOURCE.visaListing],
    evidence: [
      { query: "australian tourist visa photo requirements", impressions: 8, position: 2.2 },
      { query: "australia visitor visa photo requirements", impressions: 3, position: 1.0 },
      { query: "australia tourist visa photo requirements", impressions: 1, position: 1.0 },
    ],
    gapNote:
      "The exact Subclass 600 phrasing has no direct rows, but the tourist and visitor visa photo requirement queries are strongly aligned and were used to choose the meta targets.",
  },
  {
    slug: "australia-visa-482-photo",
    cluster: "visa",
    primaryKeyword: "482 visa photo requirements",
    h1: "Subclass 482 Skills in Demand Visa Photo",
    metaTitle: "Subclass 482 Skills in Demand Visa Photo | AU Photo Tool",
    metaDescription:
      "Prepare a photo for a Subclass 482 Skills in Demand visa application. Upload a portrait and get the AU-engine crop, checks and downloadable JPEG.",
    ogKicker: "Skills in Demand 482",
    theme: {
      accent: "#102D5A",
      accent2: "#C5D7F4",
      ink: "#0A1730",
      paper: "#F3F6FC",
      onAccent: "#FFFFFF",
    },
    motif: "grid",
    sections: ["unique", "tool", "useCase", "specs", "how", "trust", "faq", "related", "final"],
    hero: {
      variant: "passport",
      eyebrow: "Skills in Demand visa",
      h1: "Subclass 482 Skills in Demand Visa Photo",
      subheading:
        "Preparing a Subclass 482 application? Add one clean, recent portrait and let the AU engine handle the crop, background check and JPEG.",
      ctaLabel: "Make my 482 visa photo",
      photo: "man",
      chips: [
        { label: "Visa", value: "Subclass 482" },
        { label: "Photo", value: "{size}" },
        { label: "Format", value: "{format}" },
      ],
    },
    tool: {
      variant: "studio",
      heading: "Upload your Skills in Demand photo",
      subheading:
        "Use a plain wall and an unedited recent portrait. The checkout is not part of the visa application; your ImmiAccount checklist is.",
      ctaLabel: "Make my 482 visa photo",
    },
    useCase: {
      variant: "cards",
      eyebrow: "Who it is for",
      heading: "For Subclass 482 applicants and their included family",
      body:
        "This is for workers applying for a Subclass 482 Skills in Demand visa — and for any partner or child included in the application — who need a recent facial image. It prepares the image but does not assess sponsorship, nomination or visa eligibility.",
      documentName: "Subclass 482 Skills in Demand visa",
      authority: "Department of Home Affairs",
      authorityUrl: SOURCE.skills482.url,
      audience: [
        "Sponsored workers preparing a 482 application",
        "Partners or children included in the application",
        "Applicants asked for a clearer photo",
      ],
      bullets: [
        {
          title: "Stream-neutral photo basics",
          text: "The photo rules are about recency, a clear face and a plain background. Check the document list for your stream and application.",
        },
        {
          title: "Clean JPEG",
          text: "The result is an unedited JPEG generated by the AU engine under the live spec. Keep it with your application records.",
        },
        {
          title: "A print sheet if needed",
          text: "If a form asks for prints, the 4 × 6 sheet gives four copies. Online applications will usually need the JPEG.",
        },
      ],
      caveat:
        "Subclass 482 applications are lodged with Home Affairs. The visa has multiple streams and the employer, nomination and stream affect the application, not the photo basics. The engine uses the AU passport configuration; check the Subclass 482 checklist before attaching or printing.",
    },
    specsVariant: "card",
    howVariant: "timeline",
    how: [
      {
        title: "Check the 482 checklist",
        text: "Confirm what is being asked for you and each included family member. Do not attach a photo where the application expects a different identity document.",
      },
      {
        title: "Take a recent portrait",
        text: "Use a plain light background and even light. No filters, no other people, no background replacement.",
      },
      {
        title: "Download and attach the JPEG",
        text: "Save the file and attach it in the requested category in ImmiAccount. Keep a copy for your records.",
      },
    ],
    trust: {
      variant: "statement",
      eyebrow: "The 482-photo assurance",
      heading: "Your sponsorship or nomination is not handled here",
      guaranteeTitle: "Free reprocessing for faults",
      guaranteeText:
        "If the photo output is malformed, rerun it free. We do not review nominations, employment evidence or visa eligibility.",
      privacyText:
        "No account, no retained photo library and no link to ImmiAccount. Nothing is uploaded until you choose a photo.",
      acceptanceText:
        "Home Affairs decides the visa and image requirements. The tool shows the engine's measured checks, not a guarantee that the application will be approved.",
    },
    faqVariant: "cards",
    faqs: [
      {
        question: "What photo is needed for a Subclass 482 visa?",
        answer:
          "Home Affairs facial-image guidance asks for a recent, full-face, colour photo against a plain light background, no more than six months old. Check your ImmiAccount checklist for what to attach and whether each included family member needs their own image.",
      },
      {
        question: "Is Subclass 482 the same as the old TSS visa?",
        answer:
          "Subclass 482 is now the Skills in Demand visa framework, with different streams. The visa name and streams can change, so use the current Home Affairs page for your application and this tool only for the photo.",
      },
      {
        question: "Can I use a photo from my passport?",
        answer:
          "Home Affairs generally asks for a recent facial image, not a scan of the photo page of your passport. The passport bio page is a separate identity document in the application. Use a new photo taken within the last six months.",
      },
      {
        question: "Do my partner and child need photos?",
        answer:
          "Each applicant included in the application generally needs their own facial image. Your document checklist will confirm the requirement for each person.",
      },
    ],
    unique: {
      kind: "visaDocs",
      eyebrow: "Skills in Demand details",
      heading: "What matters for the photo — and what does not",
      intro:
        "The stream, nomination and employer are central to a Subclass 482 application, but they do not change the basic photo setup. Keep the two separate.",
      items: [
        {
          title: "The stream does not change the face",
          text: "Core Skills, Specialist Skills and Labour Agreement streams may have different application requirements. The photo still needs a recent, clear full-face image on a plain background.",
          meta: "Photo basics",
          tone: "good",
        },
        {
          title: "A facial image is not a passport scan",
          text: "Do not use a photo of your passport bio page in place of a facial image. Each is a separate document type in the application.",
          meta: "Separate documents",
          tone: "warning",
        },
        {
          title: "Each person needs their own",
          text: "If your partner or child is included, they need their own photo, taken within the last six months and unedited.",
          meta: "Family",
          tone: "good",
        },
        {
          title: "Keep the JPEG clean",
          text: "Do not put text, signatures or stamps on the photo itself. Keep any name or reference details in the application form instead.",
          meta: "No edits",
          tone: "warning",
        },
      ],
      aside: {
        title: "Official rules beat internet shortcuts",
        text: "Visa requirements and names change. Check the current Home Affairs Subclass 482 page and your ImmiAccount checklist before you attach the image or pay for anything else.",
        bullets: [
          "Check the stream listed in your application",
          "Use a photo no more than six months old",
          "Do not replace the background or retouch the face",
        ],
      },
    },
    final: {
      variant: "split",
      eyebrow: "Subclass 482",
      heading: "Prepare your Skills in Demand visa photo",
      body: "Upload a recent portrait and download the JPEG or print sheet.",
      ctaLabel: "Make my 482 visa photo",
    },
    related: [
      "australia-visa-photo",
      "australia-visa-500-photo",
      "australia-visa-600-photo",
      "australia-189-visa-photo",
      "australian-citizenship-photo",
    ],
    sources: [SOURCE.skills482, SOURCE.facialImage, SOURCE.visaListing],
    evidence: [
      { query: "aus 482", impressions: 1, position: 1.0 },
      { query: "australia visa photo", impressions: 19, position: 7.7 },
    ],
    gapNote:
      "The only direct 482-related query in the export is a one-impression brand-less abbreviation. The page is required by the brief and uses the broader Australian visa-photo demand cluster.",
  },
  {
    slug: "australia-189-visa-photo",
    cluster: "visa",
    primaryKeyword: "189 visa photo requirements",
    h1: "Subclass 189 Skilled Independent Visa Photo",
    metaTitle: "189 Visa Photo Requirements | Skilled Independent Photo Tool",
    metaDescription:
      "Prepare the photo for a Subclass 189 Skilled Independent visa application. Upload a portrait and get the AU crop and checks before downloading.",
    ogKicker: "Skilled Independent 189",
    theme: {
      accent: "#0D5A64",
      accent2: "#C2EDF1",
      ink: "#08252A",
      paper: "#F1FAFB",
      onAccent: "#FFFFFF",
    },
    motif: "arc",
    sections: ["tool", "useCase", "unique", "how", "specs", "trust", "faq", "related", "final"],
    hero: {
      variant: "blueprint",
      eyebrow: "Points-tested, photo-ready",
      h1: "Subclass 189 Skilled Independent Visa Photo",
      subheading:
        "For a Subclass 189 application, get a recent portrait into the right shape without a studio booking: upload, check and download the JPEG.",
      ctaLabel: "Make my 189 photo",
      photo: "woman",
      chips: [
        { label: "Visa", value: "Subclass 189" },
        { label: "Photo", value: "{size}" },
        { label: "Format", value: "{format}" },
      ],
    },
    tool: {
      variant: "card",
      heading: "Upload your 189 visa photo",
      subheading:
        "Use a front-facing photo on a plain background, taken within the last six months. The engine will handle size, face position and the basic checks.",
      ctaLabel: "Make my 189 visa photo",
    },
    useCase: {
      variant: "editorial",
      eyebrow: "Who it is for",
      heading: "For Skilled Independent applicants and included family",
      body:
        "This is for people preparing a Subclass 189 Skilled Independent visa application who need a recent facial image. It is a photo tool, not a points calculator or a visa application service.",
      documentName: "Subclass 189 Skilled Independent visa",
      authority: "Department of Home Affairs",
      authorityUrl: SOURCE.skilled189.url,
      audience: [
        "Points-tested applicants preparing a 189 application",
        "Partners or children included in the application",
        "Applicants replacing a poor-quality photo",
      ],
      bullets: [
        {
          title: "Recent photo, plain background",
          text: "The official facial-image guidance asks for a colour photo no more than six months old, full-face, on a plain light background.",
        },
        {
          title: "Clean JPEG and optional print",
          text: "Download the JPEG for an online attachment or the 4 × 6 sheet if you also need physical copies.",
        },
        {
          title: "No application login",
          text: "This site is not connected to ImmiAccount and does not lodge, assess or store your visa application.",
        },
      ],
      caveat:
        "The Department of Home Affairs decides visa outcomes and image requirements. The engine uses the AU passport configuration. Check your 189 document checklist for the exact facial-image or print requirement, and do not edit the background or face.",
    },
    specsVariant: "strip",
    howVariant: "cards",
    how: [
      {
        title: "Use a current portrait",
        text: "If the photo is older than six months, take a new one. Use a plain wall and even light.",
      },
      {
        title: "Let the engine check and crop",
        text: "Face detection sets the crop and the result reports the measurable checks against the live AU configuration.",
      },
      {
        title: "Attach the JPEG in ImmiAccount",
        text: "Download the JPEG, attach it where the application requests it, and keep a copy with your records.",
      },
    ],
    trust: {
      variant: "band",
      eyebrow: "The 189-photo assurance",
      heading: "A clean file for a serious application",
      guaranteeTitle: "Faulty output? Reprocessed free",
      guaranteeText:
        "If a processing fault produces a broken or malformed file, we will run it again free. Eligibility and application decisions stay with Home Affairs.",
      privacyText:
        "No account, no retained photo library and no connection to your ImmiAccount. Nothing is uploaded until you choose a photo.",
      acceptanceText:
        "The 189 visa is points-tested and decided by Home Affairs. The photo tool cannot influence points or eligibility, and its checks are not a visa decision.",
    },
    faqVariant: "split",
    faqs: [
      {
        question: "What are the photo requirements for a 189 visa?",
        answer:
          "Home Affairs facial-image guidance asks for a photo no more than six months old, in colour, full-face, of good quality and against a plain light background. Check your 189 document checklist for the format and whether each included family member needs a separate image.",
      },
      {
        question: "Does the 189 visa require printed photos?",
        answer:
          "Most 189 applications are lodged online and use digital attachments. Some forms or circumstances may ask for prints; use the checklist and the form instructions. If prints are needed, prepare them with a professional printer.",
      },
      {
        question: "Can I edit the background of my 189 photo?",
        answer:
          "No. Home Affairs guidance asks for unedited photographs. A plain wall and even lighting are the correct way to handle the background.",
      },
      {
        question: "Can I use the same photo for my partner?",
        answer:
          "No. Each applicant included in the application needs their own facial image.",
      },
    ],
    unique: {
      kind: "visaDocs",
      eyebrow: "189 application notes",
      heading: "Keep the photo task small",
      intro:
        "The 189 application has enough moving parts. The photo should be the easy part: one recent unedited portrait, one clean JPEG, one correct attachment point.",
      items: [
        {
          title: "Expression and age",
          text: "The usual passport-style standards apply: face the camera, eyes open and a neutral expression. For children under three, an open mouth is acceptable.",
          meta: "Standard",
          tone: "good",
        },
        {
          title: "Six-month window",
          text: "Use a photo taken within the last six months. The engine cannot verify the capture date.",
          meta: "Recency",
          tone: "warning",
        },
        {
          title: "Family applicants",
          text: "Each included person needs their own image. Do not reuse the primary applicant's file.",
          meta: "Each person",
          tone: "good",
        },
        {
          title: "No visa advice here",
          text: "We are not migration agents and do not assess points, skills or eligibility. For application advice, use the Home Affairs website or a registered migration agent.",
          meta: "Scope",
          tone: "neutral",
        },
      ],
      aside: {
        title: "Where the photo fits",
        text: "In an online application, the photo is usually attached as a facial image or photograph document. Use the exact category the application requests and do not combine it with other documents.",
        bullets: [
          "One image per applicant",
          "JPEG for online use",
          "Keep a copy in your records",
        ],
      },
    },
    final: {
      variant: "bold",
      eyebrow: "Subclass 189",
      heading: "Get your 189 visa photo ready",
      body: "Upload a recent portrait and download the JPEG or print sheet.",
      ctaLabel: "Make my 189 visa photo",
    },
    related: [
      "australia-visa-photo",
      "australia-visa-482-photo",
      "australia-visa-500-photo",
      "australia-visa-600-photo",
      "australian-citizenship-photo",
    ],
    sources: [SOURCE.skilled189, SOURCE.facialImage, SOURCE.visaListing],
    evidence: [
      { query: "189 visa photo requirements", impressions: 6, position: 1.0 },
      { query: "australian visa photo", impressions: 17, position: 7.4 },
      { query: "australia immigration photo requirements", impressions: 6, position: 1.0 },
    ],
  },
  {
    slug: "australian-citizenship-photo",
    cluster: "citizenship",
    primaryKeyword: "australian citizenship photo requirements",
    h1: "Australian Citizenship Photo Requirements",
    metaTitle: "Australian Citizenship Photo Requirements | Form 1195 Tool",
    metaDescription:
      "Prepare a photo for an Australian citizenship application and Form 1195. Upload a portrait, check the AU spec and file rules, and download the JPEG you need.",
    ogKicker: "Citizenship photo + Form 1195",
    theme: {
      accent: "#2F3A4A",
      accent2: "#CAD7E6",
      ink: "#101720",
      paper: "#F4F6F9",
      onAccent: "#FFFFFF",
    },
    motif: "grid",
    sections: ["useCase", "unique", "tool", "how", "trust", "specs", "faq", "related", "final"],
    hero: {
      variant: "document",
      eyebrow: "Citizenship applications",
      h1: "Australian Citizenship Photo Requirements",
      subheading:
        "Form 1195 and the digital photo upload need a clear, recent, unedited portrait. Prepare the image here, then check the citizenship-specific file rules before you attach it.",
      ctaLabel: "Make my citizenship photo",
      photo: "hijab",
      chips: [
        { label: "Form", value: "1195" },
        { label: "Upload", value: "JPEG" },
        { label: "Engine", value: "{pixels}" },
      ],
    },
    tool: {
      variant: "card",
      heading: "Upload your citizenship photo",
      subheading:
        "Use a recent, unedited portrait against a plain light background. Read the resolution and file-size notes below before you upload the result to ImmiAccount.",
      ctaLabel: "Make my citizenship photo",
    },
    useCase: {
      variant: "split",
      eyebrow: "Who it is for",
      heading: "For a citizenship application and Form 1195",
      body:
        "This is for people preparing an Australian citizenship application who need a passport-style photo for Form 1195 and the separate digital upload. The page makes a correctly framed image; it does not complete the identity declaration or the application.",
      documentName: "Australian citizenship application (Form 1195)",
      authority: "Department of Home Affairs",
      authorityUrl: SOURCE.citizenshipPhotos.url,
      audience: [
        "Applicants completing Form 1195",
        "People uploading a digital version of the photo separately",
        "Parents preparing photos for children included in the application",
      ],
      bullets: [
        {
          title: "Form and digital photo",
          text: "Home Affairs asks for a passport-sized photo attached to Form 1195 and a digital version uploaded to the online application separately.",
        },
        {
          title: "Unedited and recent",
          text: "The citizenship guidance asks for a photo no more than six months old, in colour, against a neutral or light grey background and without editing.",
        },
        {
          title: "Check the preferred resolution",
          text: "Home Affairs prefers 1200 × 1600 px and a JPEG between 70 KB and 3.5 MB. The engine output is smaller, so check whether that meets the requirement for your application.",
        },
      ],
      caveat:
        "Home Affairs does not recommend online passport photo services for citizenship applications and prefers a 1200 × 1600 px image. This tool's AU engine output is 413 × 531 px. It may meet the format and size rules, but it is not the preferred resolution. For printed Form 1195 photos, the photo must be attached and endorsed as the form requires. Use a professional photographer if your application needs the higher resolution.",
    },
    specsVariant: "table",
    howVariant: "steps",
    how: [
      {
        title: "Read the citizenship photo page",
        text: "Check the current Form 1195 instructions and the online upload rules before you take the photo, especially the resolution requirement.",
      },
      {
        title: "Make the portrait",
        text: "Use a plain light background, even light and an unedited photo taken within the last six months.",
      },
      {
        title: "Attach and upload separately",
        text: "Attach a printed photo to Form 1195 as instructed, and upload the digital photo separately where the application asks for it.",
      },
    ],
    trust: {
      variant: "statement",
      eyebrow: "The citizenship-photo assurance",
      heading: "We will not hide the resolution gap",
      guaranteeTitle: "Technical faults fixed free",
      guaranteeText:
        "If a processing fault produces a broken file, rerun it free. We cannot change the engine's output resolution or promise that a 413 × 531 px JPEG will meet a 1200 × 1600 px preference.",
      privacyText:
        "Nothing is uploaded until you choose a photo. We do not store a photo gallery, and your citizenship application is not connected to this site.",
      acceptanceText:
        "Home Affairs decides. For citizenship, it recommends professional providers and may have requirements beyond the engine's returned metrics, such as preferred resolution and the signed Form 1195 photo.",
    },
    faqVariant: "cards",
    faqs: [
      {
        question: "What photo do I need for Australian citizenship?",
        answer:
          "Home Affairs asks for a recent, unedited colour photo against a neutral or light grey background. For online applications, it should be a digital JPEG between 70 KB and 3.5 MB; its preferred resolution is 1200 × 1600 px. Form 1195 also needs a passport-sized photograph attached and signed as instructed.",
      },
      {
        question: "Is the 413 × 531 px result acceptable for citizenship?",
        answer:
          "It meets the basic format and is within the file-size range, but Home Affairs prefers 1200 × 1600 px and does not recommend online photo services. Check the current requirement before using this smaller output; a professional photographer may be safer for the preferred resolution.",
      },
      {
        question: "Can I use this tool for Form 1195?",
        answer:
          "You can use it to prepare the portrait, but Form 1195 has its own instructions for attaching and signing the photo. Follow those instructions and have the authorised person sign the image, not this tool's output.",
      },
      {
        question: "Does the photo need to be less than six months old?",
        answer:
          "Yes. Home Affairs guidance for citizenship photos asks for a photo no more than six months old. The engine cannot check the capture date.",
      },
    ],
    unique: {
      kind: "formSteps",
      eyebrow: "Form 1195, explained",
      heading: "Three different things called “the citizenship photo”",
      intro:
        "A citizenship application can involve a printed photo attached to Form 1195 and a separate digital upload. Treat those as two outputs from one recent portrait and keep the file larger if you can.",
      items: [
        {
          title: "The Form 1195 photo",
          text: "A passport-sized print attached to the identity declaration as directed. The authorised signatory signs the photo, not a digital overlay.",
          meta: "Printed + signed",
          tone: "good",
        },
        {
          title: "The digital upload",
          text: "A separate JPEG uploaded to the online application. Home Affairs prefers 1200 × 1600 px and a file between 70 KB and 3.5 MB.",
          meta: "Separate JPEG",
          tone: "warning",
        },
        {
          title: "The portrait itself",
          text: "One recent, unedited photo against a neutral or light grey background. Avoid filters and do not replace the background.",
          meta: "Source",
          tone: "good",
        },
      ],
      aside: {
        title: "The resolution caveat",
        text: "This photo engine outputs 413 × 531 px to match the live AU configuration. That is not the 1200 × 1600 px preferred by Home Affairs. If you need the preferred resolution, take the portrait at full resolution and consider a professional photographer.",
        bullets: [
          "Home Affairs prefers 1200 × 1600 px",
          "JPEG, 70 KB–3.5 MB",
          "Do not scan a printed photo for the digital upload",
        ],
      },
    },
    final: {
      variant: "split",
      eyebrow: "Citizenship photo",
      heading: "Prepare your citizenship application photo",
      body: "Upload a recent portrait, review the format, then check the Form 1195 and upload rules.",
      ctaLabel: "Make my citizenship photo",
    },
    related: [
      "australia-189-visa-photo",
      "immicard-photo",
      "australia-visa-photo",
      "australian-passport-photo",
      "australian-passport-photo-checker",
    ],
    sources: [
      SOURCE.citizenshipPhotos,
      SOURCE.homeAffairsAttach,
      SOURCE.facialImage,
    ],
    evidence: [
      { query: "australian citizenship photo requirements", impressions: 14, position: 4.9 },
      { query: "australian citizenship application photo requirements", impressions: 13, position: 8.5 },
      { query: "australian citizenship photo size", impressions: 12, position: 8.9 },
      { query: "citizenship photo requirements", impressions: 75, position: 9.8 },
    ],
  },
];
