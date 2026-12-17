import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Plus } from "lucide-react";

import { TrustPageShell } from "@/components/TrustPageShell";
import { JsonLd } from "@/components/seo/JsonLd";
import { getAustraliaSpec } from "@/lib/photo-api";
import { siteUrl } from "@/lib/site";
import { resolveSpecText } from "@/lib/spec-format";
import { trustMetadata } from "@/lib/trust-seo";

export const revalidate = 43_200;

export const metadata: Metadata = trustMetadata({
  title: "Australian photo FAQ hub",
  description:
    "Answers to common Australian passport, visa, citizenship, licence and ID photo questions, including size, background, children, photo kits and privacy.",
  path: "/faq",
  kicker: "FAQ hub",
});

type Faq = { question: string; answer: string };
type FaqGroup = {
  id: string;
  label: string;
  intro: string;
  links: { href: string; label: string }[];
  faqs: Faq[];
};

function buildGroups(spec: Awaited<ReturnType<typeof getAustraliaSpec>>): FaqGroup[] {
  const size = resolveSpecText("{size}", spec);
  const pixels = resolveSpecText("{pixels}", spec);

  return [
    {
      id: "passport",
      label: "Passport photos",
      intro: "The Australian Passport Office rules, the background trap and when the engine cannot help.",
      links: [
        { href: "/australian-passport-photo", label: "Australian passport photo" },
        { href: "/australian-passport-photo-checker", label: "Passport photo checker" },
        { href: "/passport-photo-print-4x6-australia", label: "4 × 6 print sheet" },
      ],
      faqs: [
        {
          question: "What size is an Australian passport photo?",
          answer:
            "The Passport Office publishes a range of 35–40 mm wide by 45–50 mm high, with the face 32–36 mm from chin to crown. The photo engine outputs " +
            size +
            " at " +
            pixels +
            ". The live spec on each tool page shows the current API values; the official page is the final word.",
        },
        {
          question: "Can I take my Australian passport photo at home?",
          answer:
            "Yes, if the application accepts a photo you supply. Use a plain white or light grey wall, soft even light and no filters. The Passport Office recommends professional providers, but home photos can meet the guidelines if everything is right.",
        },
        {
          question: "Can I wear glasses in an Australian passport photo?",
          answer:
            "The current Passport Office guidance says no glasses unless they cannot be removed for medical reasons. Vision impairment alone is not an acceptable reason. If glasses must be worn, the frames cannot cover the eyes and the lenses must have no reflection.",
        },
        {
          question: "What about a head covering?",
          answer:
            "A head covering worn for religious reasons can be worn, provided your full face is visible from the bottom of the chin to the top of the forehead and there is no shadow across the face.",
        },
        {
          question: "Why does the tool say my background was corrected?",
          answer:
            "The engine detected a background that did not meet its check and normalised it. The Australian Passport Office does not allow removal or replacement of the background, so this is not a safe passport result. Retake against a plain white or light grey wall.",
        },
        {
          question: "Can I print my passport photo on a home printer?",
          answer:
            "For an Australian passport, printed photos must be dye-sublimation prints on heavy glossy paper of at least 200 gsm; inkjet prints are not accepted. A home 4 × 6 sheet is useful for forms that accept ordinary prints, but use a professional photo printer for passport prints.",
        },
      ],
    },
    {
      id: "children",
      label: "Babies and children",
      intro: "The under-three allowance, no other people in frame, and why a clean backdrop matters.",
      links: [
        { href: "/baby-passport-photo-australia", label: "Baby passport photo" },
        { href: "/newborn-passport-photo-australia", label: "Newborn passport photo" },
        { href: "/child-passport-photo-australia", label: "Child passport photo" },
      ],
      faqs: [
        {
          question: "Can my baby's mouth be open in a passport photo?",
          answer:
            "For children under three, the Passport Office accepts an open mouth. The face must still be clear and facing the camera, and no other person or object can appear in the photo.",
        },
        {
          question: "Can I hold my baby while someone takes the photo?",
          answer:
            "No other person can be visible in the photo, and hands or arms should be out of frame. If your baby needs support, check the Passport Office's current guidance on infant photos for a safe setup.",
        },
        {
          question: "Do a child's eyes need to be open?",
          answer:
            "The guidance asks for eyes open and clearly visible. Take several frames and choose one with both eyes open and no hair obscuring the face.",
        },
        {
          question: "What is different for children over three?",
          answer:
            "From age three, the standard expression rules apply: face the camera, eyes open and a neutral expression. The open-mouth allowance is for children under three.",
        },
      ],
    },
    {
      id: "visa",
      label: "Visa and citizenship",
      intro: "Facial images, per-applicant photos, and the citizenship resolution caveat.",
      links: [
        { href: "/australia-visa-photo", label: "Australian visa photo" },
        { href: "/australian-citizenship-photo", label: "Citizenship photo" },
        { href: "/immicard-photo", label: "ImmiCard photo" },
      ],
      faqs: [
        {
          question: "What photo do I need for an Australian visa?",
          answer:
            "Home Affairs generally asks for a recent, full-face, colour facial image against a plain light background, no more than six months old. Some visa forms still ask for 45 × 35 mm prints. Check the document list for your subclass and lodgement method.",
        },
        {
          question: "Does each applicant need their own visa photo?",
          answer:
            "Yes. Each applicant included in the application, including children, needs their own facial image. A group photo or a cropped family picture is not a substitute.",
        },
        {
          question: "Is the engine's photo good enough for a citizenship application?",
          answer:
            "Home Affairs prefers a 1200 × 1600 px JPEG for online citizenship photographs and says it does not recommend online photo services. The engine outputs a smaller file, so check the current requirement before using it. The higher-resolution route may be safer.",
        },
        {
          question: "Can I send a selfie for an ImmiCard?",
          answer:
            "No. Home Affairs' ImmiCard guidance says not to send selfies and to use a passport-quality photograph of the head and shoulders against a neutral, smooth background.",
        },
      ],
    },
    {
      id: "licence",
      label: "Licence and card photos",
      intro: "In-person capture, limited photo kits and the WWCC upload difference.",
      links: [
        { href: "/nsw-driver-licence-photo", label: "NSW driver licence photo" },
        { href: "/working-with-children-check-photo", label: "WWCC photo" },
        { href: "/proof-of-age-card-photo", label: "Proof of Age card photo" },
      ],
      faqs: [
        {
          question: "Can I upload my own photo for a state driver licence?",
          answer:
            "Usually the road authority captures the photo in person. Some states offer a photo kit for specific situations, such as being interstate or overseas, a medical condition or remote residence. Check the current eligibility and the photo-kit form before using a supplied photo.",
        },
        {
          question: "What is a driver licence photo kit?",
          answer:
            "It is a form-based route for eligible people who cannot attend a service centre. It sets its own photo size, printing and mailing instructions. A photo kit is not a general online upload.",
        },
        {
          question: "Does Victoria accept a photo upload for a Working with Children Check?",
          answer:
            "Victoria publishes photo requirements for a WWCC, including JPG format, a minimum of 406 × 521 px, a plain light background and a neutral expression. The online form tells you when a new photo is needed. NSW uses a different identity-verification process.",
        },
        {
          question: "Can I use my own photo for a proof-of-age card?",
          answer:
            "Most proof-of-age and photo cards take the photo at the application centre. Some states offer a limited photo kit route for people who cannot attend. The issuing agency's instructions decide whether a supplied photo is accepted.",
        },
      ],
    },
    {
      id: "tool",
      label: "The tool and privacy",
      intro: "What gets uploaded, what gets kept and what the engine cannot see.",
      links: [
        { href: "/how-it-works", label: "How it works" },
        { href: "/photo-requirements", label: "Photo requirements" },
        { href: "/privacy-policy", label: "Privacy policy" },
      ],
      faqs: [
        {
          question: "Is Passport Photo AU free?",
          answer:
            "Yes. Upload, process and download are free during launch, with no watermark and no account. The site uses the live Australian configuration from the Countries API.",
        },
        {
          question: "Do you store my photo?",
          answer:
            "We do not have a database, photo gallery or account system. The photo is held in memory for the request and sent to the processing provider. The provider may store the original and result for download, and we do not control that retention. See the privacy policy for the full position.",
        },
        {
          question: "Can I delete my photo after processing?",
          answer:
            "We do not hold the photo ourselves, so there is nothing for us to delete in our system. We can forward a deletion request to the processing provider if you send the approximate time and the result ID. We cannot guarantee the provider's timeframe.",
        },
        {
          question: "Does the tool check my expression or whether my eyes are open?",
          answer:
            "No. The returned metrics cover dimensions, head height, eye line, top margin, background and file properties. Expression, eyes, glasses, hair, head coverings, likeness and recency are manual checks.",
        },
        {
          question: "How long does photo processing take?",
          answer:
            "It usually takes around 8–20 seconds, depending on the image and the provider. Keep the tab open. If the service times out, try a smaller or sharper image.",
        },
      ],
    },
  ];
}

export default async function FaqHubPage() {
  const spec = await getAustraliaSpec();
  const groups = buildGroups(spec);
  const allFaqs = groups.flatMap((group) => group.faqs);

  return (
    <TrustPageShell
      current="/faq"
      title="Australian Photo & ID Questions, Answered"
      intro="A hub for the questions people ask before uploading: size, backgrounds, children, visa photos, licence photo kits, privacy and the limits of an online check."
      wide
      prose={false}
    >
      <nav aria-label="FAQ categories" className="flex flex-wrap gap-2">
        {groups.map((group) => (
          <a
            key={group.id}
            href={`#${group.id}`}
            className="rounded-full border border-[#14261f]/10 bg-[#F8F5EC] px-3.5 py-2 text-xs font-bold text-[#14261F] transition-colors hover:border-[#0F5D46]/40 hover:text-[#0F5D46]"
          >
            {group.label}
          </a>
        ))}
      </nav>

      <div className="mt-8 space-y-10">
        {groups.map((group) => (
          <section key={group.id} id={group.id} className="scroll-mt-24">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="eyebrow">{group.label}</p>
                <h2 className="mt-2 text-2xl font-semibold tracking-[-0.03em] text-[#14261F]">
                  {group.label}
                </h2>
                <p className="mt-2 max-w-2xl text-sm leading-6 text-[#5C6B63]">{group.intro}</p>
              </div>
            </div>
            <div className="mt-4 divide-y divide-[#14261f]/10 rounded-2xl border border-[#14261f]/10 bg-white px-4 sm:px-5">
              {group.faqs.map((faq) => (
                <details key={faq.question} className="faq-item">
                  <summary className="faq-summary">
                    <span className="text-left text-sm font-bold leading-6 text-[#14261F]">
                      {faq.question}
                    </span>
                    <Plus className="faq-plus h-5 w-5 shrink-0 text-[#0F5D46]" aria-hidden="true" />
                  </summary>
                  <div className="pb-5 pr-8 text-sm leading-7 text-[#5C6B63]">{faq.answer}</div>
                </details>
              ))}
            </div>
            <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
              {group.links.map((link) => (
                <Link key={link.href} href={link.href} className="text-xs font-bold text-[#0F5D46] underline decoration-[#0F5D46]/30 underline-offset-4 hover:decoration-[#0F5D46]">
                  {link.label}
                </Link>
              ))}
            </div>
          </section>
        ))}
      </div>

      <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-[#0B2E25] p-5 text-[#F4EFE3] sm:p-6">
        <div>
          <p className="text-sm font-semibold">Still need a photo?</p>
          <p className="mt-1 text-xs leading-5 text-white/60">
            The live tool is on the home page. The spec and checks are the same on every document page.
          </p>
        </div>
        <Link href="/#photo-tool" className="btn-light">
          Make my photo
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>

      <JsonLd
        data={{
          "@type": "FAQPage",
          "@id": `${siteUrl}/faq#faq`,
          mainEntity: allFaqs.map((faq) => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: { "@type": "Answer", text: faq.answer },
          })),
        }}
      />
    </TrustPageShell>
  );
}
