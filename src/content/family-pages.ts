import type { LandingPage } from "@/content/types";
import { SOURCE } from "@/content/sources";

export const familyPages: LandingPage[] = [
  {
    slug: "baby-passport-photo-australia",
    cluster: "family",
    primaryKeyword: "baby passport photo australia",
    h1: "Baby Passport Photo Australia",
    metaTitle: "Baby Passport Photo Australia | Make a Passport Photo at Home",
    metaDescription:
      "Take a baby passport photo at home with less fuss. Upload a clear portrait, let the AU engine crop it to spec, and download a JPEG or 4 × 6 sheet.",
    ogKicker: "Baby passport photo",
    theme: {
      accent: "#8B3A28",
      accent2: "#F7C9AF",
      ink: "#2D140D",
      paper: "#FFF5EF",
      onAccent: "#FFFFFF",
    },
    motif: "confetti",
    sections: ["tool", "useCase", "unique", "specs", "how", "trust", "faq", "related", "final"],
    hero: {
      variant: "playful",
      eyebrow: "Baby passport photos",
      h1: "Baby Passport Photo Australia",
      subheading:
        "A calm way to get the photo done at home. Upload a clear, front-on photo of your baby, check the crop and background, and download the prepared file.",
      ctaLabel: "Make my baby's photo",
      photo: "baby",
      photoSecondary: "child",
      chips: [
        { label: "Print size", value: "{size}" },
        { label: "Pixels", value: "{pixels}" },
        { label: "Under 3", value: "Mouth may be open" },
      ],
    },
    tool: {
      variant: "playful",
      heading: "Upload your baby's photo",
      subheading:
        "Use a straight-on photo with the whole face visible. No other person, toy or hand should be in the frame. You will see the preview before upload.",
      ctaLabel: "Make my baby's photo",
    },
    useCase: {
      variant: "split",
      eyebrow: "Who it is for",
      heading: "For a baby's Australian passport application",
      body:
        "This is for parents and guardians preparing a photo for a child passport application. It works best with a photo taken specifically for the application, not a cropped family snap with a busy background.",
      documentName: "Australian child passport (baby or infant)",
      authority: "Australian Passport Office (DFAT)",
      authorityUrl: SOURCE.passportPhotos.url,
      audience: [
        "Parents applying for a baby's first passport",
        "Guardians helping with a child passport renewal",
        "Families who need a digital file and a printed copy",
      ],
      bullets: [
        {
          title: "One photo, two formats",
          text: "Download the JPEG for an online upload and the 4 × 6 sheet if the application asks for printed photos.",
        },
        {
          title: "Light background check",
          text: "The engine reports whether the background passed and whether it was corrected. For an Australian passport, start against a plain wall instead of relying on correction.",
        },
        {
          title: "No long studio appointment",
          text: "When the photo is clear enough, you can finish the photo at home and keep the rest of the day for the application.",
        },
      ],
      caveat:
        "For children under three, the Passport Office accepts an open mouth, but no other person or object can appear in the photo. Do not retouch the image or replace the background. A baby's expression and print quality are not measured by the engine, so check them yourself.",
    },
    specsVariant: "card",
    howVariant: "cards",
    how: [
      {
        title: "Set up a simple backdrop",
        text: "Use a plain white or light grey wall or sheet. Face your baby towards soft, even light so there are no shadows behind the head.",
      },
      {
        title: "Take a burst at face level",
        text: "Get the camera at your baby's eye level, keep a little space above the head and take several photos. Choose one with eyes open and the face unobstructed.",
      },
      {
        title: "Upload and review",
        text: "The engine finds the face and checks the crop. If it cannot find a face, choose another frame or retake with the face more central and better lit.",
      },
    ],
    trust: {
      variant: "panels",
      eyebrow: "The baby-photo assurance",
      heading: "Built for the realities of photographing a baby",
      guaranteeTitle: "Free reprocessing when the engine errs",
      guaranteeText:
        "If a technical fault on our side produces a broken file, reprocess the photo free. If the engine cannot detect a face, try a sharper frame first — we cannot process what we cannot see.",
      privacyText:
        "Photos of children deserve care. Nothing is uploaded until you choose a photo. There is no account, no public gallery and no image library; the provider hosts the result for your download.",
      acceptanceText:
        "The Australian Passport Office decides acceptance. We check size, head height, eye position, background and file format, and we do not pretend to judge your baby's expression or the photo's age.",
    },
    faqVariant: "cards",
    faqs: [
      {
        question: "Can my baby have their mouth open in an Australian passport photo?",
        answer:
          "The Passport Office accepts an open mouth for children under three. No other person or object can appear in the photo, and the face must still be clearly visible and facing the camera.",
      },
      {
        question: "Can I hold my baby while taking the photo?",
        answer:
          "Another person cannot be visible in the photo. Arms, hands, carriers and toys need to stay out of the frame. If your baby needs support, check the Passport Office's current guidance on infant photos before you shoot.",
      },
      {
        question: "Why did the tool say it could not detect a face?",
        answer:
          "That usually means the face is small, turned away, in shadow or partly covered. Try a frame where the face is larger, straight-on and evenly lit. A single-rail crop of a group photo is unlikely to work.",
      },
      {
        question: "Do I need printed photos for a baby's passport?",
        answer:
          "It depends on the application route. Download the 4 × 6 sheet if you need prints, but remember that Australian passport prints must use dye-sublimation on heavy glossy paper. A home inkjet print may not be accepted.",
      },
    ],
    unique: {
      kind: "family",
      eyebrow: "At home with a baby",
      heading: "Make the photo session easier than the application",
      intro:
        "Babies do not pose on request. The practical strategy is to control the light and background, then take enough frames to find one where the face is clear and unobstructed.",
      items: [
        {
          title: "Use soft window light",
          text: "Face your baby towards a window or a bright, even room. Avoid a lamp directly behind the head, which causes a shadow on the background.",
          meta: "Lighting",
          tone: "good",
        },
        {
          title: "Keep the backdrop plain",
          text: "A white or light grey wall is ideal. A patterned blanket, cot bumper or sofa introduces texture that the Passport Office does not want.",
          meta: "Background",
          tone: "good",
        },
        {
          title: "Take a burst, not one shot",
          text: "Hold the camera steady and take several frames at eye level. Eyes open and a clear face matter more than a posed expression.",
          meta: "Capture",
          tone: "good",
        },
        {
          title: "Review the edges",
          text: "Check that no hands, sleeves, toys or another person appear at the edge. Those are the most common reasons a baby photo has to be retaken.",
          meta: "Final check",
          tone: "warning",
        },
      ],
      aside: {
        title: "One rule that surprises parents",
        text: "For children under three, an open mouth is acceptable, but the rest of the photo still has to behave like a passport photo. A second person, a hand holding the baby or a toy near the face can make an otherwise lovely image unusable.",
        bullets: [
          "No other person in frame",
          "Eyes open and face visible",
          "Use a photo less than six months old",
        ],
      },
    },
    final: {
      variant: "split",
      eyebrow: "One less queue",
      heading: "Make your baby's passport photo at home",
      body: "Choose the clearest frame, let the AU engine crop it, and download the result.",
      ctaLabel: "Make my baby's photo",
    },
    related: [
      "newborn-passport-photo-australia",
      "child-passport-photo-australia",
      "australian-passport-photo",
      "passport-photo-from-phone-australia",
      "australian-passport-photo-checker",
    ],
    sources: [SOURCE.passportPhotos, SOURCE.passportGuidelines],
    evidence: [
      { query: "baby passport photo australia", impressions: 41, position: 18.0 },
      { query: "australian baby passport photo", impressions: 4, position: 3.2 },
      { query: "infant passport photo australia", impressions: 10, position: 44.3 },
      { query: "baby passport photos", impressions: 6, position: 66.0 },
    ],
  },
  {
    slug: "newborn-passport-photo-australia",
    cluster: "family",
    primaryKeyword: "newborn passport photo australia",
    h1: "Newborn Passport Photo Australia",
    metaTitle: "Newborn Passport Photo Australia | First Passport, Less Fuss",
    metaDescription:
      "Preparing a newborn passport photo? Use a clear, front-facing image on a plain background, let the AU engine crop it, and download the result from home.",
    ogKicker: "Newborn passport photo",
    theme: {
      accent: "#1C6A5B",
      accent2: "#B9E8D9",
      ink: "#0B251F",
      paper: "#F1F9F5",
      onAccent: "#FFFFFF",
    },
    motif: "arc",
    sections: ["useCase", "tool", "unique", "specs", "how", "trust", "faq", "related", "final"],
    hero: {
      variant: "minimal",
      eyebrow: "First passport",
      h1: "Newborn Passport Photo Australia",
      subheading:
        "A first passport photo, without a trip to a studio. Keep the setup safe and simple, upload the clearest frame, and let the engine handle the crop and checks.",
      ctaLabel: "Make my newborn's photo",
      photo: "baby",
      chips: [
        { label: "Print size", value: "{size}" },
        { label: "Background", value: "{background}" },
        { label: "Under 3", value: "Mouth may be open" },
      ],
    },
    tool: {
      variant: "minimal",
      heading: "Upload your newborn's photo",
      subheading:
        "Use a soft, front-on photo where the whole face is visible. Take a few frames and pick the one with the clearest face and no hands or objects in view.",
      ctaLabel: "Make my newborn's photo",
    },
    useCase: {
      variant: "editorial",
      eyebrow: "Who it is for",
      heading: "For a newborn's first Australian passport",
      body:
        "This is for parents organising a first passport for a new baby. The photo rules are the same as for other child passports, but the practical challenge is different: you need a safe, calm setup and a frame where the face is visible and unobstructed.",
      documentName: "Australian child passport (newborn)",
      authority: "Australian Passport Office (DFAT)",
      authorityUrl: SOURCE.passportPhotos.url,
      audience: [
        "Parents applying for a first passport",
        "Families preparing both a digital upload and a print",
        "Anyone who tried a studio photo and wants a simpler option",
      ],
      bullets: [
        {
          title: "Built around a real face",
          text: "The engine needs to find a face before it can crop. The clearer and more central the face, the better the chance of a usable result.",
        },
        {
          title: "Digital and print",
          text: "The result comes with a JPEG and a 4 × 6 sheet with four copies, so you can choose the format the application asks for.",
        },
        {
          title: "A checked preview",
          text: "Size, head position, eye line and background status are reported after processing. Expression and print quality remain manual checks.",
        },
      ],
      caveat:
        "The photo must be less than six months old and no other person or object can appear in the frame. Do not edit the background or retouch the image. Australian passport prints have their own dye-sublimation and paper requirements, so check how you intend to submit before relying on a home print.",
    },
    specsVariant: "strip",
    howVariant: "cards",
    how: [
      {
        title: "Prepare a safe, plain setup",
        text: "Use a plain white or light grey backdrop and soft, even light. Have a helper nearby and keep anything that could obscure the face out of the frame.",
      },
      {
        title: "Shoot from face level",
        text: "Take a few frames from directly in front of your baby, with the face straight to the camera and enough space above the head.",
      },
      {
        title: "Upload the clearest frame",
        text: "Choose a photo with eyes open and a visible face. Review the preview and let the engine crop it.",
      },
    ],
    trust: {
      variant: "statement",
      eyebrow: "The newborn-photo assurance",
      heading: "Careful by default",
      guaranteeTitle: "Reprocess if our side breaks",
      guaranteeText:
        "If the result file is malformed or the download fails, we will reprocess it free. If the engine cannot find a face, try a clearer frame first.",
      privacyText:
        "Nothing is uploaded until you choose a photo. We do not store a photo library, and we do not use images of children for anything other than the processing request you initiate.",
      acceptanceText:
        "Acceptance is decided by the Australian Passport Office. Its photo guidelines cover expression, image quality, editing and print method, and those are not fully represented by the processing metrics shown here.",
    },
    faqVariant: "accordion",
    faqs: [
      {
        question: "Can my newborn keep their mouth open in the photo?",
        answer:
          "For children under three, the Passport Office accepts a photo where the mouth is open. The face still needs to be clear, straight to the camera and unobstructed, with no other person or object in the frame.",
      },
      {
        question: "Do my newborn's eyes need to be open?",
        answer:
          "The official photo guidance asks for eyes open and clearly visible. Take several frames and choose one where both eyes are open and not shadowed by hair or hands.",
      },
      {
        question: "Can someone support my baby for the photo?",
        answer:
          "Another person cannot be visible in the photo, and hands or arms should be out of frame. If your baby needs support, check the Passport Office's current infant photo guidance for a setup that works.",
      },
      {
        question: "Can I use a photo from the birth suite?",
        answer:
          "Only if it meets every requirement: clear, unedited, well lit, against a plain light background, with no medical equipment, people or objects in the frame. A purpose-taken photo is usually easier to pass than a candid one.",
      },
    ],
    unique: {
      kind: "family",
      eyebrow: "Newborn, practically",
      heading: "What is different about a newborn photo",
      intro:
        "You do not need a professional studio. You do need a plain background, soft light, a face that is easy to detect, and the patience to take a few frames and choose the best one.",
      items: [
        {
          title: "Keep it safe and supervised",
          text: "Another adult should be nearby the whole time. Do not balance your baby on an unsafe surface or leave them unattended for a photo.",
          meta: "Safety",
          tone: "warning",
        },
        {
          title: "Use a smooth, light backdrop",
          text: "A white or light grey sheet or wall is ideal. Remove patterned blankets and anything that adds texture behind the head.",
          meta: "Background",
          tone: "good",
        },
        {
          title: "Take the camera above the face",
          text: "Hold the camera at your baby's face level or slightly above, straight on. Avoid a steep angle that distorts the face or hides the chin.",
          meta: "Angle",
          tone: "good",
        },
        {
          title: "Choose the frame with no hands",
          text: "A helper's fingers holding the head or a hand in the corner will make a frame unusable. Take enough photos to pick one that is clean at the edges.",
          meta: "Edges",
          tone: "warning",
        },
      ],
      aside: {
        title: "The six-month rule",
        text: "Passport photos must be less than six months old. For a newborn, that is plenty of time, but do not use a photo that was taken before a major change in appearance unless it still looks like your child today.",
        bullets: [
          "Photo must be recent",
          "No background editing or retouching",
          "Check print quality if you are submitting paper photos",
        ],
      },
    },
    final: {
      variant: "compact",
      eyebrow: "First passport",
      heading: "Make your newborn's passport photo",
      body: "Upload the frame with the clearest face and download the prepared result.",
      ctaLabel: "Make my newborn's photo",
    },
    related: [
      "baby-passport-photo-australia",
      "child-passport-photo-australia",
      "australian-passport-photo",
      "australian-passport-photo-checker",
      "passport-photo-from-phone-australia",
    ],
    sources: [SOURCE.passportPhotos, SOURCE.passportGuidelines],
    evidence: [
      { query: "newborn passport photo australia", impressions: 18, position: 18.8 },
      { query: "australian passport newborn photo", impressions: 5, position: 2.0 },
      { query: "newborn australian passport", impressions: 2, position: 11.0 },
      { query: "newborn passport photo", impressions: 5, position: 19.8 },
    ],
  },
  {
    slug: "child-passport-photo-australia",
    cluster: "family",
    primaryKeyword: "child passport photo australia",
    h1: "Child Passport Photo Australia",
    metaTitle: "Child Passport Photo Australia | Toddler and Kids Photo Tool",
    metaDescription:
      "Make a child passport photo for Australia at home. Upload a clear portrait, check the crop and background, and download a digital JPEG or printable sheet.",
    ogKicker: "Child passport photo",
    theme: {
      accent: "#73540A",
      accent2: "#F4DD92",
      ink: "#261D04",
      paper: "#FBF7E9",
      onAccent: "#FFFFFF",
    },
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
      "baby-passport-photo-australia",
      "newborn-passport-photo-australia",
      "australian-passport-photo",
      "australian-passport-photo-checker",
      "passport-photo-from-phone-australia",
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
