import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Pill } from "@/components/bureau";
import { ExpertChart, RepeatChart, SEEN_DATA, SeenIcon } from "./SeenCharts";
import "./seen-pilot.css";

// HIDDEN, link only (built 2026-12-20). SEEN Pilot KSA field note, Draft 1.
// noindex/nofollow; NOT in sitemap.ts, llms.txt, llms-full.txt, /resources,
// the nav, or any internal link, and deliberately NOT in robots.ts (a
// Disallow line would publish the URL). The random suffix keeps the path
// unguessable from the title. noindex only keeps it out of search: anyone
// with the link can open and forward it.
// Design + copy source: SEEN-pilot-page-preview.html (Draft 1). Every number
// lives in SEEN_DATA in ./SeenCharts.tsx; figures with a dotted underline
// (.spk-prov) are provisional screening numbers, to be swapped after clean-up.
// Institutions stay "Institution A" and "Institution B".
export const metadata: Metadata = {
  title: "SEEN Pilot KSA | When You Ask AI for an Expert, Who Gets Mentioned?",
  description:
    "A field note from the SEEN Pilot KSA study on how AI assistants name Saudi institutions: expert-finding questions, repeat runs and what institutions can check.",
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
};

const Prov = ({ children, title }: { children: ReactNode; title?: string }) => (
  <span className="spk-prov" title={title}>{children}</span>
);
const M = ({ children }: { children: ReactNode }) => <mark className="spk-mark">{children}</mark>;

const Bar = ({ n, label, tag }: { n: string; label: string; tag: string }) => (
  <div className="spk-bar">
    <span>§ {n}&nbsp;&nbsp;{label}</span>
    <Pill size={10.5} ls="0.14em">{tag}</Pill>
  </div>
);

const KINDS = [
  { i: "tag", h: "Named", p: "The name appears in the answer at all.", act: false },
  { i: "bld", h: "Affiliation", p: "An expert is said to work there.", act: false },
  { i: "key", h: "Route offered", p: "The institution is given as the way to hire or reach an expert.", act: true },
  { i: "star", h: "Recommended", p: "The answer explicitly recommends it.", act: false },
];

const TASKS = [
  { i: "pick", h: "Pick a provider", need: "NEEDED", must: true },
  { i: "hire", h: "Hire an adviser", need: "NEEDED", must: true },
  { i: "mic", h: "Find an interviewee", need: "NEEDED", must: true },
  { i: "book", h: "Understand a process", need: "OPTIONAL", must: false },
];

const CHECKS = [
  { i: "q", h: "Ask what your audience asks", p: "Branded questions came back at close to 100%. The gaps were all in questions that don\u2019t name you." },
  { i: "rep", h: "Ask more than once", p: "One set of three in five disagreed with itself. A single screenshot is a sample of one." },
  { i: "eye", h: "Look at the kind of mention", p: "Being named as someone\u2019s employer is not the same as being named as the way to hire them." },
  { i: "page", h: "Read your own pages as an outsider", p: "Can a journalist or a client see who works where, what they can be engaged for, and which office to contact? Worth fixing whatever the assistants do." },
];

const LIMITS = [
  ["DIFFERENT QUESTION SETS", "Each institution had its own questions, so A and B are not a ranking."],
  ["MODEL MIX", "Gemini switched models during the week. Where that changes a finding, the main model is shown separately."],
  ["ONE WEEK", "Main comparisons use 5 to 9 December, the days both institutions were tracked."],
  ["HOW MENTIONS WERE FOUND", "Name matching in the answer text, checked by hand on 200 answers. Accuracy figures to come."],
  ["LANGUAGE", "No English vs Arabic comparison yet: the direction flipped between institutions, and a Saudi Arabic reviewer checks the question pairs first."],
  ["RECORDED ANSWERS, NOT USERS", "Nothing here says what any real person saw or how many enquiries followed."],
];

const METHOD = [
  ["Assistants", "ChatGPT, Gemini, Google AI Mode"],
  ["Questions", "306 across two institutions, English and Arabic; 8 per institution name it"],
  ["Runs", "3 a day per question per assistant, 4 to 10 Dec 2026"],
  ["Answers", "16,236 recorded; answers with no usable text are excluded (final count to confirm)"],
  ['"Named"', "The name appears in the answer text, in English or Arabic, from a fixed list of name forms. Source lists and follow-up suggestions don\u2019t count."],
  ["Headline rates", "3 runs averaged per question, then each question counted once"],
  ["Institutions", "One university and one university-affiliated institute, labelled A and B"],
];

export default function SeenPilotKsaPreviewPage() {
  return (
    <div className="spk">
      {/* MASTHEAD */}
      <header className="spk-mast">
        <div className="spk-wrap">
          <Pill size={11} ls="0.16em">SEEN Pilot KSA · Field note</Pill>
          <h1>When you ask AI for an expert, who gets mentioned?</h1>
          <p className="spk-dek">
            I asked three AI assistants for experts. Some answers also told me <M>how to hire them</M>. That made me go
            back and check what I was counting.
          </p>
          <div className="spk-by">
            Syed Irfan Ajmal · December 2026 · 7 min read
            <span className="spk-by-note">
              Draft 1 · numbers marked <Prov>like this</Prov> are provisional
            </span>
          </div>
          <div className="spk-stats">
            {SEEN_DATA.heroStats.map((s) => (
              <div key={s.label} className={`spk-stat${s.hi ? " hi" : ""}`}>
                <b className={s.prov ? "spk-prov" : undefined} title={s.note || undefined}>{s.value}</b>
                <span>{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </header>

      {/* § 01 */}
      <section className="spk-sec">
        <div className="spk-wrap">
          <Bar n="01" label="What I ran" tag="METHOD" />
          <div className="spk-flow">
            {SEEN_DATA.method.map((m) => (
              <div key={m.t} className="spk-step">
                <SeenIcon name={m.icon} />
                <b>{m.n}</b>
                <span>{m.t}</span>
              </div>
            ))}
          </div>
          <div className="spk-cols" style={{ marginTop: 28 }}>
            <div className="spk-prose">
              <p>
                I used SeenIQ, a tool I built to record what ChatGPT, Gemini and Google AI Mode say when they&rsquo;re
                asked a fixed set of questions. From 4 to 10 December 2026 it asked 306 questions about two Saudi
                institutions, in English and Arabic, three times a day on each assistant.
              </p>
              <p>
                I call the two <b>Institution A</b> and <b>Institution B</b>. One is a university and one is a
                university-affiliated institute. I&rsquo;m not saying which label is which, because this note is about
                how the assistants behave. It is not a ranking.
              </p>
            </div>
            <div className="spk-prose">
              <p>
                Most questions didn&rsquo;t name either institution. They asked what a real user would ask: who can
                advise on a problem, who to interview on a topic, how something works in Saudi Arabia. A small set did
                name the institution. Those are the baseline: when you name the place, all three assistants name it back
                in <M>98% to 100%</M> of answers.
              </p>
              <p>
                Gemini didn&rsquo;t use the same model for every answer. Most came from Gemini 4 Hydrogen, the rest from
                lighter Flash-Lite models. All are in the main figures, and the main model is shown separately where it
                changes the picture.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* § 02 */}
      <section className="spk-sec">
        <div className="spk-wrap">
          <Bar n="02" label="Expert questions" tag="FINDING 1" />
          <h2>Ask for an expert, and the assistants split</h2>
          <div className="spk-cols">
            <div className="spk-prose">
              <p>
                When asked for an expert, ChatGPT named Institution A in about <Prov title="1.0%">1%</Prov> of answers
                and Google AI Mode in about <Prov title="1.4%">1%</Prov>. Gemini named it in about{" "}
                <Prov title="20.7%">21%</Prov>, and <Prov title="28.6%">29%</Prov> on its main model.
              </p>
              <p>
                So two assistants almost never brought A up when someone wanted an expert in its field.{" "}
                <M>The third did it in roughly one answer in five.</M>
              </p>
              <p>
                This isn&rsquo;t a story about AI ignoring Saudi institutions. On the same kind of question, ChatGPT named
                Institution B in about half its answers and Gemini in 45%. The gap belongs to A, and to which assistant
                you happen to ask.
              </p>
            </div>
            <figure className="spk-box spk-fig">
              <h3>Two assistants almost never name A for experts</h3>
              <div className="spk-sub">Share of expert-question answers that name the institution</div>
              <ExpertChart />
            </figure>
          </div>

          <div className="spk-kinds">
            {KINDS.map((k) => (
              <div key={k.h} className={`spk-kind${k.act ? " act" : ""}`}>
                <SeenIcon name={k.i} />
                <h3>{k.h}</h3>
                <p>{k.p}</p>
              </div>
            ))}
          </div>
          <div className="spk-cols" style={{ marginTop: 22 }}>
            <div className="spk-prose">
              <p>
                The more useful part is what Gemini&rsquo;s answers did when they named A. In some, A appeared as{" "}
                <M>the way to hire or commission an expert</M>: the answer named the office and said to go through it.
                In others, A only appeared as where an expert works.
              </p>
              <p className="spk-prov spk-placeholder">
                Coded split of route offered vs affiliation claimed goes here after the clean-up.
              </p>
            </div>
            <div className="spk-prose">
              <p>
                A reader can act on the first. The second only tells them where someone sits. They are different
                outcomes, and adding them into one visibility score hides the one a buyer can use.
              </p>
              <p>
                One answer also gave a named academic a senior role I could not verify. Assistants don&rsquo;t only leave
                people out. Sometimes they add detail that may not be true, which is why the next study fact-checks every
                affiliation and role claim before it counts.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* § 03 */}
      <section className="spk-sec">
        <div className="spk-wrap">
          <Bar n="03" label="Repeat runs" tag="FINDING 2" />
          <h2>Ask three times, get different answers</h2>
          <figure className="spk-box spk-fig" style={{ margin: "0 0 28px" }}>
            <h3>Left out repeats as reliably as named</h3>
            <div className="spk-sub">
              Each set = one question, one assistant, one day, asked three times. How many of the three named the
              institution?
            </div>
            <RepeatChart />
          </figure>
          <div className="spk-cols">
            <div className="spk-prose">
              <p>
                SeenIQ asks every question three times on the same day, on the same assistant. That shows something a
                single screenshot can&rsquo;t: whether the answer holds.
              </p>
              <p>
                Across both institutions, about <M>1 set in 5 disagreed with itself</M>. If you test an assistant once
                and see your name, you may have caught a good run. If you see nothing, you may have caught a bad one. One
                check is not a measurement.
              </p>
              <p>
                The second lesson surprised me more. For A, about 3 sets in 4 never named it at all. For B, about a third
                named it every time. So for most questions the assistants have settled on an answer, and for a minority
                they keep changing their mind. That minority is probably where an institution has the most to gain,
                because the answer isn&rsquo;t fixed yet.
              </p>
            </div>
            <div>
              <div className="spk-callout">
                <b className="spk-prov" title={SEEN_DATA.repeatCallout.value}>{SEEN_DATA.repeatCallout.value}</b>
                {SEEN_DATA.repeatCallout.text}
              </div>
              <p className="spk-aside">
                This is why the headline rates average the three runs for each question and then count each question
                once.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* § 04 */}
      <section className="spk-sec">
        <div className="spk-wrap">
          <Bar n="04" label="What the question asks for" tag="FINDING 3" />
          <h2>When naming a provider actually helps</h2>
          <div className="spk-cols" style={{ marginBottom: 26 }}>
            <div className="spk-prose">
              <p>
                Not every question needs a provider in the answer. If someone asks how a process works in Saudi Arabia, a
                good answer can explain it without naming anyone. If someone asks who they can hire for advice, an answer
                that names nobody has let them down.
              </p>
            </div>
            <div className="spk-prose">
              <p>
                So I tagged every question by what the user wants. A low rate on questions about understanding a process
                isn&rsquo;t a problem. <M>A low rate on questions about hiring an adviser is.</M> Count both together and
                the average hides the one that matters.
              </p>
            </div>
          </div>
          <div className="spk-tasks">
            {TASKS.map((t) => (
              <div key={t.h} className="spk-task">
                <SeenIcon name={t.i} />
                <h3>{t.h}</h3>
                <span className={`spk-need${t.must ? " must" : ""}`}>NAMING A PROVIDER: {t.need}</span>
                <div className="spk-tbar" />
                <small>Mention rate: after clean-up</small>
              </div>
            ))}
          </div>
          <div className="spk-foot">
            Mention rate by task: to be filled from the frozen summary after the clean-up. SEEN Pilot KSA, Dec 2026
          </div>
        </div>
      </section>

      {/* § 05 */}
      <section className="spk-sec">
        <div className="spk-wrap">
          <Bar n="05" label="What a Saudi institution can check now" tag="ACTIONS" />
          <h2>Four checks worth doing this month</h2>
          <p className="spk-prose">
            One week and two institutions can&rsquo;t show what makes an assistant name someone. The pilot does suggest
            where to look.
          </p>
          <div className="spk-checks">
            {CHECKS.map((c) => (
              <div key={c.h} className="spk-box spk-chk">
                <div className="spk-chk-ic"><SeenIcon name={c.i} /></div>
                <div>
                  <h3>{c.h}</h3>
                  <p>{c.p}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="spk-hyp">
            <Pill size={10.5} ls="0.14em">Open question</Pill>
            <p>
              Independent coverage that names your experts, and says how to reach them, may make assistants more likely
              to name you too. I&rsquo;m stating that as a question, not a claim. SEEN Index KSA 0.5 is set up to test
              it, and I&rsquo;ll report what it finds, including if it finds nothing.
            </p>
          </div>
        </div>
      </section>

      {/* § 06 */}
      <section className="spk-sec">
        <div className="spk-wrap">
          <Bar n="06" label="Limits and method" tag="READ THIS" />
          <div className="spk-cols">
            <div>
              <h2 className="spk-h2s">This is a pilot, and these are its limits</h2>
              <ul className="spk-lim">
                {LIMITS.map(([b, t]) => (
                  <li key={b}><b>{b}</b>{t}</li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="spk-h2s">Method at a glance</h2>
              <table className="spk-table">
                <tbody>
                  {METHOD.map(([a, b]) => (
                    <tr key={a}><td>{a}</td><td>{b}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <div className="spk-invite">
            <h2>Next: SEEN Index KSA 0.5</h2>
            <p>
              More institutions, a frozen question set, 400 hand-checked answers and a second bilingual reviewer. If you
              work at a Saudi university or institute and want yours included,{" "}
              <Prov>[invitation line and contact to confirm]</Prov>.
            </p>
          </div>
        </div>
      </section>

      <footer className="spk-end">
        <div className="spk-wrap">
          <span>SEEN Pilot KSA, Dec 2026 · Syed Irfan Ajmal · Data recorded with SeenIQ</span>
          <span>Institution labels are anonymised</span>
        </div>
      </footer>
    </div>
  );
}
