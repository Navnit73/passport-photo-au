import type { LandingPage } from "@/content/types";
import { SOURCE } from "@/content/sources";

export const familyPages: LandingPage[] = [
  {
    slug: "child-passport-photo-australia",
    cluster: "family",
    primaryKeyword: "child passport photo australia",
    h1: "Child Passport Photo Australia",
    metaTitle: "Child Passport Photo Australia | Toddler and Kids Photo Tool",
    metaDescription:
      "Make a child passport photo for Australia at home. Upload a clear portrait, check the crop and background, and download a digital JPEG or printable sheet.",
    ogKicker: "Child passport photo",
    motif: "stripes",
    sections: ["useCase", "specs", "tool", "how", "unique", "trust", "faq", "related", "final"],
    hero: {
      variant: "strip",
      eyebrow: "Toddlers, kids and teens",
      h1: "Child Passport Photo Australia",
      subheading:
        "Get a child's passport photo without the ticket machine. Upload a clear portrait, let the AU engine sort the crop and checks, and download the JPEG or print sheet.",
      ctaLabel: "Make my child's photo",
      photo: "child",
      photoSecondary: "teenBoy",
      chips: [
        { label: "Print size", value: "{size}" },
        { label: "Pixels", value: "{pixels}" },
        { label: "Age matters", value: "Under 3 vs 3+" },
      ],
    },
    tool: {
      variant: "editorial",
      heading: "Upload your child's photo",
      subheading:
        "Use a front-facing photo on a plain wall. For toddlers, take a few frames and choose one where the eyes are open and nobody else is in the shot.",
      ctaLabel: "Make my child's photo",
    },
    useCase: {
      variant: "split",
      eyebrow: "Who it is for",
      heading: "For a child's Australian passport application",
      body:
        "This is for parents and guardians preparing a photo for a child passport, whether the child is a toddler, at school or a teenager. The photo rules are the same as for an adult application, with a small allowance for children under three.",
      documentName: "Australian child passport",
      authority: "Australian Passport Office (DFAT)",
      authorityUrl: SOURCE.passportPhotos.url,
      audience: [
        "Parents applying for a child passport",
        "Families renewing a child's passport",
        "Teenagers who can take their own portrait",
      ],
      bullets: [
        {
          title: "Child-specific guidance",
          text: "The photo checks are the same, but the page explains where younger children get flexibility and where they do not.",
        },
        {
          title: "Front-on and face visible",
          text: "The engine looks for a face that is large enough and square to the camera. A turned head or hair across the face makes the crop unreliable.",
        },
        {
          title: "No other people",
          text: "Siblings, parents and hands at the edge are common reasons a child photo fails. Take a frame where the child is the only person visible.",
        },
      ],
      caveat:
        "For children under three, an open mouth is acceptable; for older children, the expression should be neutral with eyes open. The engine does not score expression, hair over the face or whether the photo is less than six months old. Do not edit the background or retouch the child's face.",
    },
    specsVariant: "card",
    howVariant: "steps",
    how: [
      {
        title: "Find a plain wall and even light",
        text: "Avoid busy backgrounds and flash. Let your child face a window or soft light and stand at the same height as the camera.",
      },
      {
        title: "Take a short burst",
        text: "Get the whole head and both shoulders in frame. Take several photos quickly; children often relax after the first one.",
      },
      {
        title: "Upload and check",
        text: "Choose a frame with clear eyes and no one else in it. The engine reports the crop and background result for you to review.",
      },
    ],
    trust: {
      variant: "panels",
      eyebrow: "The child-photo assurance",
      heading: "A child photo is still a passport photo",
      guaranteeTitle: "Reprocess technical faults free",
      guaranteeText:
        "If our processing returns the wrong file or a broken download, we will rerun it free. If the engine cannot detect a face, choose a clearer source.",
      privacyText:
        "We do not keep a gallery of children's photos. The preview is local to your browser, and the uploaded image is used only for the processing request you initiate.",
      acceptanceText:
        "The Australian Passport Office decides. We check the measurable parts and flag background correction, but expression, likeness and print quality are checks you need to make.",
    },
    faqVariant: "split",
    faqs: [
      {
        question: "Can my toddler smile in an Australian passport photo?",
        answer:
          "The Passport Office allows an open mouth for children under three. For children three and over, the photo should show a neutral expression with the mouth closed and eyes open. Check the current guidance if you are unsure.",
      },
      {
        question: "Does my child need to look straight at the camera?",
        answer:
          "Yes. The face should be square to the camera, with both eyes visible and the head not tilted. Hair must not cover the eyes or the edges of the face.",
      },
      {
        question: "Can I take my child's passport photo with a phone?",
        answer:
          "Yes, if the photo is sharp, evenly lit and taken against a plain background. A phone photo can be processed here; avoid portrait filters and do not let anyone else appear in the frame.",
      },
      {
        question: "What if my child's photo is rejected?",
        answer:
          "Check the reason given. The usual issues are expression, hair across the face, a busy background, editing or print quality. The engine's checklist can confirm size and background status, but it cannot see everything an officer will.",
      },
    ],
    unique: {
      kind: "family",
      eyebrow: "Age rules",
      heading: "The age rules that trip parents up",
      intro:
        "Most child passport photos fail for ordinary reasons: another person in the frame, hair across the eyes, a busy background or a photo that has been edited. Age changes only one small part of the rule.",
      items: [
        {
          title: "Under three",
          text: "An open mouth is acceptable. The face still needs to be clear, facing the camera, with eyes open and no other person or object in view.",
          meta: "Birth to 3",
          tone: "good",
        },
        {
          title: "Three and over",
          text: "The applicant should face the camera with eyes open and a neutral expression. A smile, laugh or frown is not the look the system is matching.",
          meta: "3+",
          tone: "warning",
        },
        {
          title: "No other person",
          text: "That includes a parent's hands, a sibling, a carrier strap and a favourite toy. The child should be the only person in the photo.",
          meta: "All ages",
          tone: "warning",
        },
        {
          title: "A recent photo",
          text: "The photo must be less than six months old. Children change quickly, so an older school photo is not a safe shortcut.",
          meta: "All ages",
          tone: "neutral",
        },
      ],
      aside: {
        title: "Printed child photos",
        text: "If you are submitting printed photos for a child, the same printing rules apply as for adults. Use professional dye-sublimation prints on heavy glossy paper for an Australian passport rather than a home inkjet print.",
        bullets: [
          "Check if the form asks for one or two photos",
          "Keep the digital JPEG as a backup",
          "Do not sign or attach the photo in a way the form does not instruct",
        ],
      },
    },
    final: {
      variant: "bold",
      eyebrow: "One less errand",
      heading: "Make your child's passport photo",
      body: "Upload a clear photo from home, read the checks and download the result.",
      ctaLabel: "Make my child's photo",
    },
    related: [
      "australian-passport-photo-checker",
    ],
    sources: [SOURCE.passportPhotos, SOURCE.passportGuidelines],
    evidence: [
      { query: "toddler passport photo", impressions: 11, position: 23.8 },
      { query: "kids passport photo", impressions: 7, position: 74.7 },
      { query: "child passport photo requirements", impressions: 5, position: 9.4 },
      { query: "children passport photo requirements", impressions: 2, position: 4.0 },
    ],
    gapNote:
      "No exact GSC rows for the head term in the six-month export; demand is represented by toddler, kids and child passport-photo queries, which this page is built to serve.",
  },
];
