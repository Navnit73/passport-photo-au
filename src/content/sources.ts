import type { Source } from "@/content/types";

export const SOURCE = {
  passportPhotos: {
    label: "Australian Passport Office — Passport photos",
    url: "https://www.passports.gov.au/help/passport-photos",
  },
  passportGuidelines: {
    label: "Australian Passport Office — Understanding passport photo guidelines",
    url: "https://www.passports.gov.au/news/understanding-passport-photo-guidelines",
  },
  passportCameraGuide: {
    label: "Australian Passport Office — Camera operator guidelines (PDF)",
    url: "https://www.passports.gov.au/sites/default/files/documents/2026-06/Camera%20operator%20guidelines_0.pdf",
  },
  homeAffairsAttach: {
    label: "Department of Home Affairs — Attach documents",
    url: "https://immi.homeaffairs.gov.au/help-text/eplus/Pages/elp-h1075.aspx",
  },
  citizenshipPhotos: {
    label: "Department of Home Affairs — Photo requirements for citizenship applications",
    url: "https://immi.homeaffairs.gov.au/citizenship/photo-requirements-for-citizenship-applications",
  },
  facialImage: {
    label: "Department of Home Affairs — Facial image",
    url: "https://immi.homeaffairs.gov.au/help-text/evidence/Pages/et-h0332.aspx",
  },
  visaListing: {
    label: "Department of Home Affairs — Visa listing",
    url: "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing",
  },
  student500: {
    label: "Department of Home Affairs — Subclass 500 Student visa",
    url: "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/student-500",
  },
  visitor600: {
    label: "Department of Home Affairs — Subclass 600 Visitor visa",
    url: "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/visitor-600",
  },
  skills482: {
    label: "Department of Home Affairs — Subclass 482 Skills in Demand visa",
    url: "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/skills-in-demand-482",
  },
  skilled189: {
    label: "Department of Home Affairs — Subclass 189 Skilled Independent visa",
    url: "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/skilled-independent-189",
  },
  immicard: {
    label: "Department of Home Affairs — ImmiCard",
    url: "https://immi.homeaffairs.gov.au/visas/already-have-a-visa/immicard",
  },
  immicardStepByStep: {
    label: "Department of Home Affairs — ImmiCard step by step",
    url: "https://immi.homeaffairs.gov.au/visas/already-have-a-visa/immicard/step-by-step",
  },
  nswPhotoKit: {
    label: "Service NSW — Renew a driver licence while temporarily interstate or overseas",
    url: "https://www.service.nsw.gov.au/transaction/renew-a-driver-licence-while-temporarily-interstate-or-overseas",
  },
  vicPhotoKit: {
    label: "VicRoads — Renew your licence (Photo Kit eligibility)",
    url: "https://www.vicroads.vic.gov.au/licences/manage-your-licence/renew-licence",
  },
  vicPhotoRequirements: {
    label: "VicRoads — Licence photo requirements",
    url: "https://www.vicroads.vic.gov.au/licences/manage-your-licence/evidence-of-identity/licence-photo-requirements",
  },
  qldRenewalKit: {
    label: "Queensland Government — Driver licence renewal kit (PDF)",
    url: "https://www.publications.qld.gov.au/dataset/219e780b-b4ee-4d5b-8a3e-1849bd840658/resource/361f700e-e97a-4741-bd9b-0d8c34dce439/download/licence-renewal-kit.pdf",
  },
  qldRenewals: {
    label: "Queensland Government — Renew your driver licence",
    url: "https://www.qld.gov.au/transport/licensing/driver-licences/renewals",
  },
  waPhotoKit: {
    label: "WA Department of Transport — Get my photo taken (Photo kit Form E13)",
    url: "https://transport.wa.gov.au/licensing/identity/get-my-photo-taken",
  },
  waPhotoTaken: {
    label: "WA Department of Transport — Get my photo taken",
    url: "https://transport.wa.gov.au/licensing/identity/get-my-photo-taken",
  },
  saPhotoKit: {
    label: "SA Government — Other ways to get a photo taken (Photo kit)",
    url: "https://www.sa.gov.au/topics/driving-and-transport/licences/full-licence/apply-for-a-licence-photo-extension/photo-kit",
  },
  saPhoto: {
    label: "SA Government — Renew your driver's licence with a new photo",
    url: "https://www.sa.gov.au/topics/driving-and-transport/licences/full-licence/obtain-a-new-licence-photo",
  },
  tasPhotoKit: {
    label: "Service Tasmania — Apply to renew or replace a driver licence if interstate or overseas",
    url: "https://www.service.tas.gov.au/services/transport/driver-and-rider-licences/apply-to-renew-or-replace-a-driver-licence-if-interstate-or-overseas/",
  },
  tasReplace: {
    label: "Service Tasmania — Apply to replace a driver or motorcycle licence",
    url: "https://www.service.tas.gov.au/services/transport/driver-and-rider-licences/apply-to-replace-a-driver-or-motorcycle-licence/",
  },
  actPhoto: {
    label: "Access Canberra — Taking your photo at a service centre",
    url: "https://www.accesscanberra.act.gov.au/driving-transport-and-parking/licences/taking-your-photo-at-a-service-centre",
  },
  ntLicence: {
    label: "NT Government — Driver licence",
    url: "https://nt.gov.au/driving/licence",
  },
  vicProofOfAge: {
    label: "Victorian Government — Get a Proof of Age card",
    url: "https://www.vic.gov.au/proof-of-age-card",
  },
  waPhotoCard: {
    label: "WA Government — Apply for a photo card",
    url: "https://www.wa.gov.au/service/security/law-enforcement/apply-photo-card",
  },
  nswPhotoCard: {
    label: "Service NSW — NSW Photo Card",
    url: "https://www.service.nsw.gov.au/services/photo-card",
  },
  vicWwccPhoto: {
    label: "Victorian Government — Requirements for an acceptable photo for your Working with Children Check",
    url: "https://www.vic.gov.au/requirements-acceptable-photo",
  },
  nswWwcc: {
    label: "NSW Office of the Children's Guardian — Working with Children Check FAQ",
    url: "https://ocg.nsw.gov.au/working-children-check/apply-wwcc/frequently-asked-questions-about-wwcc",
  },
} satisfies Record<string, Source>;
