import { ArrowRight, BookOpen, Code2, FileText, Github, GraduationCap, Linkedin, Mail } from 'lucide-react';
import { countByStatus } from '../data/publications';
import { PROFILE } from '../data/profile';

interface HeroProps {
  darkMode: boolean;
}

const STATS = [
  { value: countByStatus('Published'), label: 'IEEE Xplore publications' },
  { value: countByStatus('Accepted'), label: 'accepted papers' },
  { value: countByStatus('Under Review') + countByStatus('Submitted'), label: 'under review / submitted' },
  { value: '9.33', label: 'CGPA / 10 · top 5%' },
];

const SOCIAL_LINKS = [
  { href: PROFILE.scholar, icon: GraduationCap, label: 'Google Scholar' },
  { href: PROFILE.orcid, icon: BookOpen, label: 'ORCID' },
  { href: PROFILE.github, icon: Github, label: 'GitHub' },
  { href: PROFILE.linkedin, icon: Linkedin, label: 'LinkedIn' },
  { href: PROFILE.leetcode, icon: Code2, label: 'LeetCode' },
  { href: `mailto:${PROFILE.email}`, icon: Mail, label: 'Email' },
].filter((l) => l.href);

export default function Hero({ darkMode }: HeroProps) {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className={`min-h-screen flex items-center relative overflow-hidden pt-28 pb-20 ${
        darkMode ? 'bg-charcoal' : 'bg-paper'
      }`}
    >
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{
          background: darkMode
            ? 'radial-gradient(ellipse 60% 50% at 50% 0%, rgba(217,180,94,0.09), transparent 70%)'
            : 'radial-gradient(ellipse 60% 50% at 50% 0%, rgba(150,104,28,0.06), transparent 70%)',
        }}
      />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative">
        <div className="animate-gentle-rise">
          {/* Status line */}
          <div className="flex justify-center mb-10">
            <div
              className={`inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border text-xs font-medium tracking-wide ${
                darkMode
                  ? 'border-hairline-dark text-cream-soft'
                  : 'border-hairline text-ink-soft'
              }`}
            >
              <span className={`w-1.5 h-1.5 rounded-full ${darkMode ? 'bg-brass' : 'bg-gold'}`} />
              Applying to MS in Computer Science programs — Fall 2027
            </div>
          </div>

          {/* Headline */}
          <h1
            className={`font-serif text-center text-[26px] sm:text-4xl lg:text-5xl font-medium mb-6 leading-[1.2] tracking-wide [text-wrap:balance] ${
              darkMode ? 'text-cream' : 'text-ink'
            }`}
          >
            NAGARJUN GOWDA KANCHANAHALLI NINGE GOWDA
          </h1>

          <p
            className={`kicker text-center mb-8 ${darkMode ? 'text-brass' : 'text-gold'}`}
          >
            Reliable Machine Learning · Security · Uncertainty Quantification
          </p>

          {/* Sub-headline */}
          <p
            className={`text-center text-lg sm:text-xl font-normal mb-6 max-w-3xl mx-auto leading-snug ${
              darkMode ? 'text-cream' : 'text-ink'
            }`}
          >
            I study how to make machine-learning systems trustworthy under real-world conditions —
            calibrated uncertainty, distribution shift, and explanations a human can act on.
          </p>

          {/* Value prop */}
          <p
            className={`text-center text-base mb-12 max-w-2xl mx-auto leading-relaxed ${
              darkMode ? 'text-cream-soft' : 'text-ink-soft'
            }`}
          >
            Final-year B.E. Computer Science student at BMS Institute of Technology and Management,
            Bengaluru, applying to MS in Computer Science programs in the US. My papers cover conformal
            prediction, drift detection, explainable intrusion and fraud detection, and efficient deep
            learning, with network security as my main testbed. I report negative results alongside
            positive ones.
          </p>

          {/* Research stats */}
          <dl
            className={`grid grid-cols-2 sm:grid-cols-4 gap-px max-w-3xl mx-auto mb-12 rounded-lg border overflow-hidden ${
              darkMode ? 'border-hairline-dark bg-hairline-dark' : 'border-hairline bg-hairline'
            }`}
          >
            {STATS.map(({ value, label }) => (
              <div key={label} className={`px-4 py-4 text-center ${darkMode ? 'bg-charcoal' : 'bg-paper'}`}>
                <dt className="sr-only">{label}</dt>
                <dd>
                  <span
                    className={`block font-serif text-2xl sm:text-3xl font-medium tabular-nums ${
                      darkMode ? 'text-brass' : 'text-gold'
                    }`}
                  >
                    {value}
                  </span>
                  <span className={`block text-xs mt-1 ${darkMode ? 'text-cream-soft' : 'text-ink-soft'}`}>
                    {label}
                  </span>
                </dd>
              </div>
            ))}
          </dl>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-3 justify-center items-center mb-14">
            <button
              onClick={() => scrollTo('publications')}
              className={`group inline-flex items-center gap-2 px-6 py-3 rounded-md font-medium text-sm transition-all duration-200 hover:-translate-y-0.5 ${
                darkMode
                  ? 'bg-brass text-charcoal hover:bg-brass/90 shadow-[0_8px_24px_-8px_rgba(217,180,94,0.5)]'
                  : 'bg-gold text-paper hover:bg-gold/90 shadow-[0_8px_24px_-8px_rgba(150,104,28,0.4)]'
              }`}
            >
              Read Publications
              <ArrowRight size={15} className="transition-transform duration-200 group-hover:translate-x-0.5" />
            </button>

            <a
              href={PROFILE.resume}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-2 px-6 py-3 rounded-md font-medium text-sm border transition-all duration-200 hover:-translate-y-0.5 ${
                darkMode
                  ? 'border-hairline-dark text-cream hover:bg-white/5 hover:border-brass/40'
                  : 'border-hairline text-ink hover:bg-paper-soft hover:border-gold/40'
              }`}
            >
              <FileText size={15} />
              CV / Resume
            </a>

            <button
              onClick={() => scrollTo('projects')}
              className={`inline-flex items-center gap-1.5 px-4 py-3 text-sm font-medium underline decoration-hairline underline-offset-4 transition-colors duration-200 ${
                darkMode ? 'text-cream-soft hover:text-cream' : 'text-ink-soft hover:text-ink'
              }`}
            >
              Research projects →
            </button>
          </div>

          {/* Social row */}
          <div className="flex justify-center gap-2">
            {SOCIAL_LINKS.map(({ href, icon: Icon, label }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith('mailto') ? undefined : '_blank'}
                rel="noopener noreferrer"
                aria-label={label}
                title={label}
                className={`p-2.5 rounded-md border transition-all duration-200 hover:-translate-y-0.5 ${
                  darkMode
                    ? 'border-hairline-dark text-cream-soft hover:text-brass hover:border-brass/40 hover:bg-white/5'
                    : 'border-hairline text-ink-soft hover:text-gold hover:border-gold/40 hover:bg-paper-soft'
                }`}
              >
                <Icon size={17} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
