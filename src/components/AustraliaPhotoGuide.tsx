const h2 = "text-3xl font-semibold tracking-[-0.025em] text-[var(--ink)] sm:text-4xl";
const body = "mt-3 text-base leading-7 text-[var(--muted)]";

const rows = [
  ["Australian passport (print)", "35–40 × 45–50 mm", "Face 32–36 mm, chin to crown. White or light grey background."],
  ["Citizenship (paper form)", "35–40 × 45–50 mm", "Face 32–36 mm, chin to crown."],
  ["Indian visa (online form)", "Square JPEG", "Plain white background. Regular visa form: 10–300 KB."],
];

export function AustraliaPhotoGuide() {
  return (
    <section id="size" className="scroll-mt-20 bg-white py-14 sm:py-20">
      <div className="shell max-w-4xl">
        <h2 className={h2}>Australia passport photo size</h2>
        <p className={body}>
          A printed passport size photograph Australia accepts is 35–40 mm wide and 45–50 mm high,
          with your face measuring 32–36 mm from chin to crown.
        </p>

        <h3 className="mt-10 text-xl font-semibold text-[var(--ink)]">
          Which AU passport photo size do you need?
        </h3>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[32rem] text-left text-sm leading-6">
            <caption className="sr-only">Passport size photograph Australia: sizes by application</caption>
            <thead>
              <tr className="border-b-2 border-[var(--ink)]">
                <th className="py-2 pr-4">Application</th>
                <th className="py-2 pr-4">Size</th>
                <th className="py-2">Key rule</th>
              </tr>
            </thead>
            <tbody>
              {rows.map(([name, size, rule]) => (
                <tr key={name} className="border-b border-[var(--line)] align-top">
                  <th scope="row" className="py-3 pr-4 font-medium">{name}</th>
                  <td className="py-3 pr-4">{size}</td>
                  <td className="py-3 text-[var(--muted)]">{rule}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-10 grid gap-8 md:grid-cols-2">
          <div>
            <h3 className="text-xl font-semibold text-[var(--ink)]">Australian citizenship photo</h3>
            <p className={body}>
              For a paper application, an Australian citizenship photo uses the same print size as a
              passport photo. Check the Home Affairs instructions for your form before you print,
              including any endorsement it asks for.
            </p>
          </div>
          <div>
            <h3 className="text-xl font-semibold text-[var(--ink)]">
              Australian passport Indian visa photo
            </h3>
            <p className={body}>
              Holding an Australian passport and applying to visit India? Don’t reuse your 35 × 45 mm
              passport crop. India’s online visa form asks for a square photo, so check the limits
              shown on your application before uploading.
            </p>
          </div>
        </div>

        <h2 className={`${h2} mt-14`}>How to take an Australia passport photo at home</h2>
        <ul className="mt-4 list-disc space-y-2 pl-5 text-base leading-7 text-[var(--muted)]">
          <li>Stand in front of a plain white or light grey wall, lit evenly with no shadows.</li>
          <li>Face the camera straight on with a neutral expression and your mouth closed.</li>
          <li>Take your glasses off and keep hair clear of your face.</li>
          <li>For print, use a professional printer: glossy paper, 200 gsm or heavier.</li>
        </ul>
        <p className={body}>
          Printing a passport size photograph Australia-wide? Check the{" "}
          <a className="text-link" href="https://www.passports.gov.au/PhotoGuidelines">
            official photo guidelines
          </a>{" "}
          first.
        </p>
      </div>
    </section>
  );
}