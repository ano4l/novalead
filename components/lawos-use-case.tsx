import { DemoLink } from "./demo-link";

const aiWorkflow = [
  {
    title: "AI reads the data",
    status: "In build",
    body: "Reads messy payroll and contribution files, maps the columns, and flags missing or broken data, so nobody cleans a spreadsheet by hand.",
  },
  {
    title: "The rules engine decides",
    status: "Live",
    body: "Every record is checked against versioned South African rules. The same input always gives the same answer, and every flag shows the rule version behind it.",
  },
  {
    title: "People sign off, with proof",
    status: "Live",
    body: "Exposure goes to a human review queue, valued in rand. Every input, rule and decision is hashed into an audit chain that anyone can verify.",
  },
] as const;

const aiCapabilities = [
  {
    title: "AI document intake",
    status: "In build",
    body: "Reads contribution schedules in any layout and maps them automatically.",
  },
  {
    title: "AI review assistant",
    status: "Roadmap",
    body: "Explains each exposure in plain language, citing the exact section of law.",
  },
  {
    title: "AI rule drafting",
    status: "Roadmap",
    body: "Turns new legislation and fund rules into draft rules for a legal reviewer to approve.",
  },
] as const;

const aiStatusStyles = {
  "In build": "brief-tag-development",
  Live: "brief-tag-live",
  Roadmap: "brief-tag-dark",
};

const capabilities = [
  ["Dual-clock monitoring", "Checks contributions against the BCEA s34A payroll-date deadline and the Pension Funds Act s13A deadline, seven days after month-end."],
  ["Early timing-exposure flags", "Surfaces the gap between the two deadlines, including exposure that month-end monitoring can miss."],
  ["Automated reconciliation", "Validates and reconciles payroll and bank files, with people reviewing exceptions."],
  ["Working shown on every flag", "Shows the dates, rule applied and pinned rule-set version behind each flag."],
  ["Human review", "Routes flags to a named reviewer, whose operational decision is recorded."],
  ["Hash-chained audit ledger", "Keeps an append-only record with chain-integrity verification at every step."],
] as const;

const context = [
  ["Pension & labour industry review", "Reviews contribution timing against South African labour and pension law, including BCEA s34A and PFA s13A."],
  ["Dual-monitoring compliance software", "Checks the payroll-date deadline and the deadline seven days after month-end, surfacing exposure between them. It also calculates s13A late-payment interest and supports evidence packs."],
] as const;

export function LawOSUseCase() {
  return (
    <section id="lawos" className="brief-section border-y border-[#DDE1EC] bg-[#F6F7FB]">
      <div className="brief-container">
        <div className="grid gap-7 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
          <div><p className="brief-eyebrow">Nova Intelligence / Use case</p><h2 className="brief-heading">Meet LawOS.</h2><span className="brief-tag brief-tag-live mt-5">Live demo</span></div>
          <p className="brief-copy !mt-0 max-w-[64ch] text-lg">LawOS monitors whether pension contributions deducted from salaries reach the fund on time. It helps funds, administrators and legal teams identify late payments and prepare evidence for review.</p>
        </div>
        <div className="lawos-demo mt-10">
          <video className="aspect-video w-full bg-[#09212b]" controls preload="none" poster="/lawos-poster.jpg" playsInline aria-label="LawOS product demonstration">
            <source src="/lawos-demo.mp4" type="video/mp4" />
            Your browser does not support video. <a href="/lawos-demo.mp4">Download the LawOS demonstration</a>.
          </video>
          <div className="flex flex-wrap items-center justify-between gap-5 border-t border-[#DDE1EC] bg-white px-6 py-5"><p className="text-sm leading-6 text-[#4A5270]">See contribution monitoring, human review and the audit ledger in action.</p><DemoLink /></div>
        </div>
        <section className="lawos-workflow mt-14" aria-labelledby="lawos-workflow-title">
          <p className="brief-eyebrow">How the AI works</p>
          <h3 id="lawos-workflow-title" className="brief-heading max-w-[28ch] !text-3xl md:!text-4xl">
            The AI reads. The rules decide. People sign off.
          </h3>
          <p className="brief-copy max-w-[66ch]">
            In compliance, a guess is a liability. So LawOS never lets a model make the legal call. AI handles the reading and explaining, a versioned rules engine makes every decision, and every step is written to a tamper-evident audit trail.
          </p>

          <ol className="mt-8 grid gap-4 md:grid-cols-3" role="list">
            {aiWorkflow.map(({ title, status, body }, index) => (
              <li key={title} className="lawos-workflow-card lawos-workflow-step">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="brief-step-number" aria-hidden="true">0{index + 1}</span>
                  <span className={`brief-tag ${aiStatusStyles[status]}`}>{status}</span>
                </div>
                <h4 className="brief-card-title !text-xl">{title}</h4>
                <p className="brief-copy !mt-3 !text-base">{body}</p>
              </li>
            ))}
          </ol>

          <div className="mt-4 grid gap-4 md:grid-cols-2">
            <div className="lawos-workflow-card">
              <h4 className="brief-card-title !mt-0 !text-xl">AI capabilities</h4>
              <ul className="mt-4 divide-y divide-white/20 border-t border-white/20" role="list">
                {aiCapabilities.map(({ title, status, body }) => (
                  <li key={title} className="py-4 last:pb-0">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h5 className="font-semibold">{title}</h5>
                      <span className={`brief-tag ${aiStatusStyles[status]}`}>{status}</span>
                    </div>
                    <p className="brief-copy !mt-2 !text-base">{body}</p>
                  </li>
                ))}
              </ul>
            </div>
            <div className="lawos-workflow-card">
              <h4 className="brief-card-title !mt-0 !text-xl">Market, problem &amp; solution</h4>
              <dl className="mt-4 space-y-4">
                <div>
                  <dt className="font-semibold">Market</dt>
                  <dd className="brief-copy !mt-1 !text-base">SA employers, payroll bureaus and pension fund administrators.</dd>
                </div>
                <div>
                  <dt className="font-semibold">Problem</dt>
                  <dd className="brief-copy !mt-1 !text-base">Late or missing contributions cost members their benefits and expose employers to penalties, and most checks are still done by hand.</dd>
                </div>
                <div>
                  <dt className="font-semibold">Solution</dt>
                  <dd className="brief-copy !mt-1 !text-base">LawOS checks every contribution automatically, values the exposure in rand, and proves it with an audit trail.</dd>
                </div>
              </dl>
            </div>
          </div>
        </section>
        <div className="mt-14">
          <p className="brief-eyebrow">Core capabilities</p>
          <h3 className="brief-heading !text-3xl md:!text-4xl">What LawOS does today.</h3>
          <div className="mt-8 grid gap-x-8 md:grid-cols-2 xl:grid-cols-3">
            {capabilities.map(([title, body], index) => (
              <article key={title} className="brief-capability">
                <p className="brief-step-number !text-sm">0{index + 1}</p>
                <h4 className="brief-card-title !mt-4 !text-xl">{title}</h4>
                <p className="brief-copy !text-base">{body}</p>
              </article>
            ))}
          </div>
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {context.map(([title, body]) => <article className="brief-card" key={title}><h3 className="brief-card-title !mt-0 !text-xl">{title}</h3><p className="brief-copy !text-base">{body}</p></article>)}
        </div>
      </div>
    </section>
  );
}
