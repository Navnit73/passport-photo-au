import type { LandingPage } from "@/content/types";
import { SOURCE } from "@/content/sources";

/** One page for every state's licence photo route, plus Proof of Age cards and the WWCC photo. */
export const licencePages: LandingPage[] = [
  {
    slug: "au-driver-licence-photo",
    cluster: "licence",
    primaryKeyword: "au driver licence photo",
    h1: "AU Driver Licence Photo",
    metaTitle: "AU Driver Licence Photo | Photo Kit Rules for Every State",
    metaDescription:
      "Driver licence photo rules for NSW, VIC, QLD, WA, SA, TAS, ACT and NT, plus Proof of Age cards and the WWCC photo. Prepare a photo-kit photo online.",
    ogKicker: "Driver licence photo",
    motif: "diagonal",
    sections: ["tool", "unique", "useCase", "how", "specs", "trust", "faq", "related", "final"],
    hero: {
      variant: "tool",
      eyebrow: "Driver licence photo tool",
      h1: "AU Driver Licence Photo",
      subheading:
        "Most Australian licence photos are taken in person. If your state has sent you a photo kit, or a form asks you to supply a photo, prepare it here and check your state's route below.",
      ctaLabel: "Prepare my licence photo",
      photo: "man",
      chips: [
        { label: "States", value: "All 8" },
        { label: "Output", value: "{pixels}" },
        { label: "Print", value: "4 × 6 sheet" },
      ],
    },
    tool: {
      variant: "card",
      heading: "Prepare a photo-kit photo",
      subheading:
        "Choose a recent, unedited photo against a plain light wall. Check your state's form before you print",
      ctaLabel: "Prepare my licence photo",
    },
    unique: {
      kind: "stateReality",
      eyebrow: "State by state",
      heading: "How each state takes a licence photo",
      intro:
        "Every state and territory captures licence photos in person by default. A supplied photo only matters on a photo-kit or postal route, and each one has its own eligibility and form. Find yours before you take or print a photo.",
      items: [
        {
          title: "NSW",
          text: "Service NSW captures the photo and signature at a centre for most new, replacement and in-person transactions. A standard online renewal reuses the photo on file. Eligible people temporarily interstate or overseas can renew with a photo-kit form, which asks for a colour passport-size photo as detailed on the form.",
          meta: "Photo-kit if interstate or overseas",
          tone: "good",
          href: SOURCE.nswPhotoKit.url,
        },
        {
          title: "VIC",
          text: "VicRoads takes the photo at a customer service centre or Photo Point. A Photo Kit is available only in specific circumstances, such as being overseas, interstate or temporarily incarcerated. It includes a declaration by a witness, who must be in the jurisdiction where you are temporarily located and certify the photo is a true likeness.",
          meta: "Photo Kit with witness",
          tone: "warning",
          href: SOURCE.vicPhotoKit.url,
        },
        {
          title: "QLD",
          text: "Most photos are captured at a TMR customer service centre. An eligible applicant may receive a renewal kit or remote-area kit, which asks for two identical colour photos with a neutral expression, mouth closed, face centred and both edges of the face visible. Process once and print two copies so the photos match.",
          meta: "Renewal or remote-area kit, two photos",
          tone: "good",
          href: SOURCE.qldRenewalKit.url,
        },
        {
          title: "WA",
          text: "The photo is captured at a DoT centre, regional agent or PhotoPoint. If you cannot attend because of a medical condition, remote residence or travel interstate or overseas, a postal photo kit (Form E13) may be available. Glasses and facial coverings must be removed, except head coverings worn for medical, religious or cultural reasons.",
          meta: "Form E13 postal kit",
          tone: "warning",
          href: SOURCE.waPhotoKit.url,
        },
        {
          title: "SA",
          text: "A new photo is normally taken at a Service SA centre, including when your last photo is more than 10 years old. If you genuinely cannot attend, you may be able to request a photo kit or photo extension in writing. Apply first, then follow the kit's photo, packaging and posting instructions.",
          meta: "Photo kit on written request",
          tone: "warning",
          href: SOURCE.saPhotoKit.url,
        },
        {
          title: "TAS",
          text: "Service Tasmania takes photos at service centres. If you renew or replace from interstate or overseas, the application uses a current colour passport photo showing a full front view of the head on a white background. The photo is used to verify your identity and may not appear on the new card.",
          meta: "Out-of-state kit, white background",
          tone: "good",
          href: SOURCE.tasPhotoKit.url,
        },
        {
          title: "ACT",
          text: "Access Canberra takes the photo at a service centre, and an online renewal uses the most recent photo on record. A 10-year renewal needs a photo taken within the last 12 months. There is no self-upload. In branch, remove glasses, keep hair off your face, keep a neutral expression and adjust head coverings to avoid shadows.",
          meta: "In person only",
          tone: "neutral",
          href: SOURCE.actPhoto.url,
        },
        {
          title: "NT",
          text: "New photos are taken at Motor Vehicle Registry offices or participating Australia Post outlets. If you do not need a new photo, you may be able to renew online with the transaction number on your renewal notice. There is no self-upload route for a standard licence.",
          meta: "MVR or Australia Post only",
          tone: "neutral",
          href: SOURCE.ntLicence.url,
        },
      ],
      aside: {
        title: "A photo kit is a process, not an upload",
        text: "No state accepts a phone photo uploaded through a website for a standard licence. Where a kit exists, the form decides the size, number of copies, paper and witness rules, and those override anything on this page.",
        bullets: [
          "Confirm you are eligible for the kit first",
          "Read the form's photo size and print rules",
          "Keep a copy of the photo and form before posting",
        ],
      },
    },
    useCase: {
      variant: "cards",
      eyebrow: "Who it is for",
      heading: "Licences, Proof of Age cards and the WWCC photo",
      body:
        "Use this if a state agency has approved a photo kit for your licence, or a card or check application asks you to supply a passport-style photo. The page prepares a correctly framed image. It does not check eligibility, complete the form or lodge anything with a government agency.",
      documentName: "Australian driver licence, photo card or WWCC",
      authority: "State and territory transport and card agencies",
      authorityUrl: SOURCE.vicPhotoRequirements.url,
      audience: [
        "Licence holders renewing from interstate or overseas with a photo kit",
        "Proof of Age or photo card applicants on a limited photo-kit route",
        "Victorian Working with Children Check applicants uploading a photo",
      ],
      bullets: [
        {
          title: "Proof of Age and photo cards",
          text: "Card agencies usually take the photo in person. Victoria's Proof of Age card is lodged at a participating agency that takes the photo, and Service NSW captures the NSW Photo Card photo. WA offers a photo kit for limited situations such as a medical condition or temporary absence.",
        },
        {
          title: "Working with Children Check",
          text: "Victoria publishes upload rules: a sharp colour JPG of at least 406 × 521 px, under 5 MB, less than 12 months old, head and shoulders only, plain light background and neutral expression. Our 413 × 531 px JPEG exceeds the pixel minimum. NSW uses identity verification and face matching instead of an upload.",
        },
        {
          title: "No government connection",
          text: "This site is not connected to any transport, card or screening agency. It cannot request a kit, access your licence record or submit a photo for you.",
        },
      ],
      caveat:
        "The engine uses the AU passport configuration, 35 × 45 mm at 413 × 531 px. Each photo kit and card form sets its own size, background, copies and witness rules, so compare the output with your form before you print or post it.",
    },
    specsVariant: "card",
    howVariant: "steps",
    how: [
      {
        title: "Check your state's route",
        text: "Find your state above and read the official page. Confirm a photo kit or supplied photo applies to you and note the photo instructions on the form.",
      },
      {
        title: "Upload a recent portrait",
        text: "Use an unedited photo against a plain light wall with a neutral expression. The engine crops it, checks the face and background, and returns a JPEG.",
      },
      {
        title: "Print or attach it as the form says",
        text: "Use the 4 × 6 sheet or take the JPEG to a photo printer, print the number of copies asked for, and post or upload it exactly as instructed.",
      },
    ],
    trust: {
      variant: "panels",
      eyebrow: "The licence-photo assurance",
      heading: "Clear about what this page can and cannot do",
      guaranteeTitle: "Reprocess technical faults free",
      guaranteeText:
        "If our processing produces the wrong file or a broken download, we will rerun it free. We cannot submit a photo kit, card or WWCC application, or decide whether your circumstances qualify.",
      privacyText:
        "No account and no photo gallery. Nothing is uploaded until you choose a photo, and the provider result is used for the download rather than kept by us.",
      acceptanceText:
        "Each state or territory agency decides whether a supplied photo is accepted. The tool prepares a photo, but it is not an official government service.",
    },
    faqVariant: "accordion",
    faqs: [
      {
        question: "Can I upload my own photo for an Australian driver licence?",
        answer:
          "Not for a standard licence. Every state and territory captures the photo in person, and online renewals reuse the photo on file. NSW, VIC, QLD, WA, SA and TAS have photo-kit or postal routes for eligible people, usually those interstate, overseas, remote or unable to attend. The ACT and NT have no self-upload route.",
      },
      {
        question: "What photo does a licence photo kit need?",
        answer:
          "Usually a recent, unedited colour passport-style photo of your head and shoulders, with a neutral expression and a plain light or white background. Queensland asks for two identical photos and Tasmania asks for a white background. The kit's own form sets the exact size and print rules.",
      },
      {
        question: "Who can use a photo kit?",
        answer:
          "It depends on the state. NSW and Tasmania offer it when you are temporarily interstate or overseas. VIC also lists temporary incarceration. WA covers medical conditions, remote residence and travel. In SA you request a kit in writing if you genuinely cannot attend. QLD sends renewal and remote-area kits to eligible applicants.",
      },
      {
        question: "When do I need a new licence photo?",
        answer:
          "Your renewal notice will tell you. In SA you need a new photo if your last one is more than 10 years old. In the ACT, a 10-year renewal needs a photo taken within the last 12 months. In the NT, online renewal is only available if you do not need a new photo.",
      },
      {
        question: "Can I wear glasses or a head covering in a licence photo?",
        answer:
          "WA and the ACT ask you to remove glasses and sunglasses. Head coverings worn for medical, religious or cultural reasons are allowed if your face is fully visible, and the ACT asks you to adjust them to avoid shadows.",
      },
      {
        question: "Can I upload my own photo for a Proof of Age card?",
        answer:
          "For most proof-of-age and photo cards, no. The photo is taken at the application centre or a participating agency. Some agencies offer a limited photo kit. The WA Photo Card, for example, has one for situations such as a medical condition or temporary absence.",
      },
      {
        question: "Does a Working with Children Check need a photo?",
        answer:
          "It depends on the state. Victoria may ask you to upload a new photo when you apply online: a sharp colour JPG of at least 406 × 521 px and under 5 MB, less than 12 months old, showing your head and shoulders on a plain light background. NSW uses identity verification and, for renewals, face matching against a licence or photo card.",
      },
      {
        question: "Does this tool submit my photo kit or application?",
        answer:
          "No. It prepares and checks a photo. You complete the form, arrange any witness declaration and send it as your state agency instructs.",
      },
    ],
    final: {
      variant: "split",
      eyebrow: "Photo kit ready",
      heading: "Prepare your driver licence photo",
      body: "Upload a recent portrait, check the result and use the file with your state's photo-kit form.",
      ctaLabel: "Prepare my licence photo",
    },
    related: ["australian-passport-photo-checker", "australian-citizenship-photo", "australia-visa-photo"],
    sources: [
      SOURCE.nswPhotoKit,
      SOURCE.vicPhotoKit,
      SOURCE.vicPhotoRequirements,
      SOURCE.qldRenewalKit,
      SOURCE.qldRenewals,
      SOURCE.waPhotoKit,
      SOURCE.saPhotoKit,
      SOURCE.saPhoto,
      SOURCE.tasPhotoKit,
      SOURCE.tasReplace,
      SOURCE.actPhoto,
      SOURCE.ntLicence,
      SOURCE.vicProofOfAge,
      SOURCE.nswPhotoCard,
      SOURCE.waPhotoCard,
      SOURCE.vicWwccPhoto,
      SOURCE.nswWwcc,
    ],
    evidence: [{ query: "passport photo australia", impressions: 12, position: 33.2 }],
    gapNote:
      "Consolidates the eight state licence pages, the Proof of Age card page and the WWCC page into one page so they do not compete with each other.",
  },
];
