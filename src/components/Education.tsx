import { Award, Briefcase, GraduationCap } from 'lucide-react';

interface EducationProps {
  darkMode: boolean;
}

const EDUCATION = {
  school: 'BMS Institute of Technology and Management, Bengaluru',
  degree: 'B.E. Computer Science & Engineering',
  dates: '2023 – 2027',
  highlights: [
    'CGPA 9.33 / 10.0, top 5% of a cohort of about 500',
    'Class XII: 95.5% · Class X: 94.4%',
  ],
  coursework: [
    'Data Structures & Algorithms',
    'Operating Systems',
    'Database Systems',
    'Computer Networks',
    'Machine Learning',
  ],
};

const EXPERIENCE = [
  {
    role: 'Founding Member & Head of R&D',
    org: 'Arventiq Labs',
    place: 'Bengaluru',
    dates: 'Jan 2026 – Present',
    points: [
      'Lead R&D alongside platform engineering for an education platform used by 1,000+ learners across 3+ universities in Karnataka.',
      'Built backend services and APIs covering databases, authentication, deployment, and institutional workflows.',
      'Traced submission failures that surfaced during formal evaluations and improved submission reliability for students and institutions.',
    ],
  },
];

const HONORS = [
  {
    title: 'AMD AI Engage',
    detail: 'Selected among the top 100 participants from about 100,000 applicants in India.',
  },
  {
    title: 'Amazon ML Summer School 2026',
    detail: 'Selected among 2,000 from about 200,000 applicants.',
  },
  {
    title: 'Conference presentations',
    detail: 'Presented papers at IEEE NKCon-2K26 and IEEE ICSSES 2026.',
  },
];

export default function Education({ darkMode }: EducationProps) {
  const accent = darkMode ? 'text-brass' : 'text-gold';
  const strong = darkMode ? 'text-cream' : 'text-ink';
  const soft = darkMode ? 'text-cream-soft' : 'text-ink-soft';
  const card = `p-6 sm:p-7 rounded-lg border ${
    darkMode ? 'bg-charcoal-soft border-hairline-dark shadow-card-dark' : 'bg-paper border-hairline shadow-card'
  }`;

  return (
    <section
      id="education"
      className={`py-24 border-t ${
        darkMode ? 'bg-charcoal border-hairline-dark' : 'bg-paper border-hairline'
      } transition-colors duration-300`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12 max-w-2xl">
          <p className={`kicker mb-3 ${accent}`}>Background</p>
          <h2 className={`font-serif text-3xl sm:text-4xl font-medium tracking-tight ${strong}`}>
            Education, experience &amp; honors
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-5">
          {/* Education */}
          <div className={card}>
            <div className={`flex items-center gap-2.5 mb-4 ${accent}`}>
              <GraduationCap size={17} />
              <span className="kicker">Education</span>
            </div>
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <h3 className={`font-serif text-lg font-medium leading-snug ${strong}`}>{EDUCATION.school}</h3>
              <span className={`text-xs tabular-nums ${soft}`}>{EDUCATION.dates}</span>
            </div>
            <p className={`text-sm mt-1 mb-4 ${soft}`}>{EDUCATION.degree}</p>
            <ul className={`space-y-1.5 text-sm mb-5 ${soft}`}>
              {EDUCATION.highlights.map((h) => (
                <li key={h} className="flex gap-2">
                  <span className={accent}>•</span>
                  <span>{h}</span>
                </li>
              ))}
            </ul>
            <p className={`kicker mb-2 ${accent}`}>Relevant coursework</p>
            <div className="flex flex-wrap gap-1.5">
              {EDUCATION.coursework.map((c) => (
                <span
                  key={c}
                  className={`px-2 py-1 rounded text-[11px] border ${
                    darkMode ? 'border-hairline-dark text-cream-soft' : 'border-hairline text-ink-soft'
                  }`}
                >
                  {c}
                </span>
              ))}
            </div>
          </div>

          {/* Experience */}
          <div className={card}>
            <div className={`flex items-center gap-2.5 mb-4 ${accent}`}>
              <Briefcase size={17} />
              <span className="kicker">Experience</span>
            </div>
            {EXPERIENCE.map((e) => (
              <div key={e.org}>
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <h3 className={`font-serif text-lg font-medium leading-snug ${strong}`}>{e.org}</h3>
                  <span className={`text-xs tabular-nums ${soft}`}>{e.dates}</span>
                </div>
                <p className={`text-sm mt-1 mb-4 ${soft}`}>
                  {e.role} · {e.place}
                </p>
                <ul className={`space-y-2 text-sm leading-relaxed ${soft}`}>
                  {e.points.map((pt) => (
                    <li key={pt} className="flex gap-2">
                      <span className={accent}>•</span>
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Honors */}
        <div className={`${card} mt-5`}>
          <div className={`flex items-center gap-2.5 mb-5 ${accent}`}>
            <Award size={17} />
            <span className="kicker">Honors &amp; selective programs</span>
          </div>
          <div className="grid sm:grid-cols-3 gap-6">
            {HONORS.map((h) => (
              <div key={h.title}>
                <h3 className={`text-sm font-semibold mb-1 ${strong}`}>{h.title}</h3>
                <p className={`text-sm leading-relaxed ${soft}`}>{h.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
