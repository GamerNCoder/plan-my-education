import { useMemo, useState } from 'react'

type Q = { id: string; text: string; options: { label: string; tags: string[] }[] }

const QUESTIONS: Q[] = [
  {
    id: 'q1',
    text: 'Which activities make you lose track of time?',
    options: [
      { label: 'Building / fixing things', tags: ['stem', 'hands'] },
      { label: 'Writing or debating', tags: ['humanities', 'comm'] },
      { label: 'Drawing, music, or film', tags: ['arts'] },
      { label: 'Helping people directly', tags: ['care', 'social'] },
    ],
  },
  {
    id: 'q2',
    text: 'In group projects you usually…',
    options: [
      { label: 'Organize timelines & deliverables', tags: ['lead', 'ops'] },
      { label: 'Dig into hard technical problems', tags: ['stem'] },
      { label: 'Shape the story & presentation', tags: ['comm', 'arts'] },
      { label: 'Make sure everyone is included', tags: ['care', 'social'] },
    ],
  },
  {
    id: 'q3',
    text: 'Favorite weekend project?',
    options: [
      { label: 'Coding or robotics', tags: ['stem'] },
      { label: 'Volunteering / tutoring', tags: ['care', 'social'] },
      { label: 'Research & essays', tags: ['humanities'] },
      { label: 'Design / content creation', tags: ['arts', 'comm'] },
    ],
  },
  {
    id: 'q4',
    text: 'Stress handling?',
    options: [
      { label: 'Lists, calendars, systems', tags: ['ops'] },
      { label: 'Talk it out with someone', tags: ['social'] },
      { label: 'Exercise or movement', tags: ['hands'] },
      { label: 'Quiet solo recharge', tags: ['humanities'] },
    ],
  },
  {
    id: 'q5',
    text: 'Math / logic feels…',
    options: [
      { label: 'Like a puzzle I enjoy', tags: ['stem'] },
      { label: 'Doable with effort', tags: ['ops'] },
      { label: 'Not my favorite', tags: ['arts'] },
    ],
  },
  {
    id: 'q6',
    text: 'Reading for fun?',
    options: [
      { label: 'Sci-fi / tech', tags: ['stem'] },
      { label: 'History / politics', tags: ['humanities'] },
      { label: 'Stories / poetry', tags: ['arts'] },
      { label: 'Self-help / psychology', tags: ['care'] },
    ],
  },
  {
    id: 'q7',
    text: 'Dream impact at 25?',
    options: [
      { label: 'Ship products people use', tags: ['stem', 'comm'] },
      { label: 'Teach / mentor', tags: ['care', 'social'] },
      { label: 'Publish / perform / exhibit', tags: ['arts'] },
      { label: 'Run programs that scale help', tags: ['social', 'ops'] },
    ],
  },
  {
    id: 'q8',
    text: 'Competitions / contests?',
    options: [
      { label: 'Science fair / hackathons', tags: ['stem'] },
      { label: 'Speech & debate / MUN', tags: ['humanities', 'comm'] },
      { label: 'Arts / music contests', tags: ['arts'] },
      { label: 'Prefer low-key depth', tags: ['humanities'] },
    ],
  },
  {
    id: 'q9',
    text: 'College size preference (today)?',
    options: [
      { label: 'Big research campus', tags: ['stem'] },
      { label: 'Small liberal arts', tags: ['humanities', 'arts'] },
      { label: 'No strong preference', tags: ['ops'] },
    ],
  },
  {
    id: 'q10',
    text: 'What do you want admissions to see first?',
    options: [
      { label: 'Technical projects', tags: ['stem'] },
      { label: 'Service & community', tags: ['care', 'social'] },
      { label: 'Creative portfolio', tags: ['arts'] },
      { label: 'Writing & thinking', tags: ['humanities', 'comm'] },
    ],
  },
]

function buildPlan(tagCounts: Record<string, number>): string {
  const top = Object.entries(tagCounts).sort((a, b) => b[1] - a[1])[0]?.[0] ?? 'explore'

  const blocks: Record<string, string> = {
    stem: `Next steps (STEM-heavy signal)\n- Take the hardest math & CS your school offers; add physics if robotics interests you.\n- Pick one sustained project (6+ months): hardware, OSS, or research assistant.\n- Contests: USACO / Science Olympiad / FIRST — choose depth over trophy collecting.`,
    humanities: `Next steps (reading & writing)\n- AP/IB History + English; add a research paper or independent essay series.\n- Speech/Debate or Model UN for structured argument practice.\n- Publish: school paper, blog with citations, or small zine.`,
    arts: `Next steps (creative portfolio)\n- Build a public portfolio (Behance, GitHub Pages, YouTube) with process + final work.\n- Summer: intensive camp or mentored project, not random one-week dips.\n- Cross-train: light tech (design tools, web) multiplies reach.`,
    care: `Next steps (care / pre-helping professions)\n- Longitudinal volunteering (same org, measurable hours) + reflection journal.\n- Shadow / interview professionals; write what surprised you.\n- Add statistics or bio if you might pursue clinical paths later.`,
    social: `Next steps (community leadership)\n- Run for club officer with a concrete initiative (fundraiser, mentorship bridge).\n- Document outcomes: attendance, dollars raised, mentees supported.\n- Pair with a quantitative skill so impact and rigor both show.`,
    comm: `Next steps (communication)\n- Teach workshops (CS club, middle school STEM night).\n- Create explainers: short videos or posts that teach one idea well.\n- Pair writing with evidence: data, interviews, primary sources.`,
    ops: `Next steps (execution / systems)\n- Lead logistics for a real event; quantify budget + timeline + risks.\n- Learn spreadsheets then light SQL or Notion databases for programs you run.\n- Essays: tell one systems story with conflict and tradeoffs.`,
    hands: `Next steps (hands-on)\n- Shop / maker access: CAD + fabrication documentation.\n- Pair builds with physics intuition (forces, materials, failure modes).`,
    explore: `Balanced explorer\n- Run three time-boxed experiments (two weeks each) across STEM, arts, and service.\n- After six weeks, drop one, double one.\n- Keep a public log so colleges see how you decide.`,
  }

  return blocks[top] ?? blocks.explore
}

export default function App() {
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState<Record<string, string>>({})

  const q = QUESTIONS[step]
  const done = step >= QUESTIONS.length

  const tagCounts = useMemo(() => {
    const c: Record<string, number> = {}
    for (const qq of QUESTIONS) {
      const picked = answers[qq.id]
      if (!picked) continue
      const opt = qq.options.find((o) => o.label === picked)
      opt?.tags.forEach((t) => {
        c[t] = (c[t] ?? 0) + 1
      })
    }
    return c
  }, [answers])

  const plan = useMemo(() => (done ? buildPlan(tagCounts) : ''), [done, tagCounts])

  function pick(label: string) {
    setAnswers((a) => ({ ...a, [q.id]: label }))
    setStep((s) => s + 1)
  }

  function restart() {
    setStep(0)
    setAnswers({})
  }

  return (
    <div style={{ width: '100%', maxWidth: 640, margin: '0 auto', padding: 'clamp(0.75rem, 3vw, 1.5rem)' }}>
      <h1 style={{ marginTop: 0 }}>Plan My Education</h1>
      <p style={{ lineHeight: 1.6 }}>
        Ten questions → exploratory suggestions (KG → college framing). Not prescriptive life advice; talk with
        counselors, teachers, and family for real decisions.
      </p>

      {!done ? (
        <section style={{ background: '#fff7ed', padding: '1.25rem', borderRadius: 12, border: '1px solid #fdba74' }}>
          <p style={{ marginTop: 0, color: '#9a3412' }}>
            Question {step + 1} / {QUESTIONS.length}
          </p>
          <h2 style={{ fontSize: '1.15rem', marginTop: 0 }}>{q.text}</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {q.options.map((o) => (
              <button
                key={o.label}
                type="button"
                onClick={() => pick(o.label)}
                style={{
                  textAlign: 'left',
                  padding: '14px 16px',
                  minHeight: 48,
                  borderRadius: 10,
                  border: '1px solid #fed7aa',
                  background: '#fff',
                  cursor: 'pointer',
                  fontSize: '1rem',
                }}
              >
                {o.label}
              </button>
            ))}
          </div>
        </section>
      ) : (
        <section style={{ background: '#fff7ed', padding: '1.25rem', borderRadius: 12, border: '1px solid #fdba74' }}>
          <h2 style={{ marginTop: 0 }}>Your exploratory pathway</h2>
          <pre
            style={{
              whiteSpace: 'pre-wrap',
              fontFamily: 'inherit',
              lineHeight: 1.6,
              margin: 0,
            }}
          >
            {plan}
          </pre>
          <p style={{ color: '#9a3412', fontSize: 14 }}>
            Tag tally (debug / transparency): {JSON.stringify(tagCounts)}
          </p>
          <button
            type="button"
            onClick={restart}
            style={{ marginTop: 8, padding: '12px 18px', minHeight: 44, borderRadius: 8, border: 'none', background: '#ea580c', color: '#fff', cursor: 'pointer', fontSize: 16 }}
          >
            Start over
          </button>
        </section>
      )}
    </div>
  )
}
