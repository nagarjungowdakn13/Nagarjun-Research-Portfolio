import { Activity, Award, Briefcase, Cpu, GraduationCap, MapPin, ShieldCheck, Target } from 'lucide-react';

interface AboutProps {
  darkMode: boolean;
}

const RESEARCH_THEMES = [
  {
    icon: Target,
    title: 'Uncertainty & risk control',
    body: 'Conformal prediction and risk-controlled decisions that keep their guarantees when the deployment setting changes: classifier switching, class imbalance, and compute budgets.',
    papers: 'Conformal Coverage (IEEE Access) · Streaming Fraud (ESWA) · Risk-Controlled Fidelity · AgentShield',
  },
  {
    icon: Activity,
    title: 'Distribution shift & robust evaluation',
    body: 'Testing whether models still work on attack families, regimes, and interventions they were not trained on, and reporting clearly when they do not.',
    papers: 'Quantum Graph Learning (NQComp) · CausalStress (ICDSIS) · CyberShieldNet',
  },
  {
    icon: ShieldCheck,
    title: 'Explainable & autonomous security',
    body: 'Intrusion detection, incident correlation, and graduated response where every alert and every action can be traced to evidence.',
    papers: 'AI-NIDPS (IEEE Xplore) · AgentShield (NKCon) · CARTOGRAPH',
  },
  {
    icon: Cpu,
    title: 'Efficient & generalizable deep learning',
    body: 'Adaptive inference, curvature-based generalization measures, and parameter-efficient adapters that run on one small GPU.',
    papers: 'Energy-Aware Inference (IEEE Xplore) · Scale-Invariant Sharpness (IEEE Xplore) · Chest X-Ray Adapters (ICSSES)',
  },
];

export default function About({ darkMode }: AboutProps) {
  return (
    <section
      id="about"
      className={`py-24 border-t ${
        darkMode ? 'bg-charcoal border-hairline-dark' : 'bg-paper border-hairline'
      } transition-colors duration-300`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="mb-16">
          <p className={`kicker mb-3 ${darkMode ? 'text-brass' : 'text-gold'}`}>About</p>
          <h2
            className={`font-serif text-3xl sm:text-4xl font-medium tracking-tight ${
              darkMode ? 'text-cream' : 'text-ink'
            }`}
          >
            Making machine learning reliable enough to trust with real decisions.
          </h2>
        </div>

        <div className="grid lg:grid-cols-5 gap-12 lg:gap-16 items-start">
          {/* Photo + meta */}
          <div className="lg:col-span-2">
            <div className="group w-56 sm:w-64 mx-auto lg:mx-0">
              <div
                className={`aspect-[4/5] rounded-lg overflow-hidden border transition-all duration-300 ${
                  darkMode
                    ? 'border-hairline-dark bg-charcoal-soft shadow-card-dark group-hover:shadow-card-dark-hover group-hover:border-brass/40'
                    : 'border-hairline bg-paper-soft shadow-card group-hover:shadow-card-hover group-hover:border-gold/40'
                }`}
              >
                <img
                  src="/Nagarjun Photo.jpg"
                  alt="Nagarjun Gowda K N"
                  loading="lazy"
                  className="w-full h-full object-cover grayscale-[15%] origin-top scale-125 transition-transform duration-500 group-hover:scale-[1.3]"
                  style={{ objectPosition: '50% 0%' }}
                />
              </div>
            </div>

            <div className="mt-8 space-y-3 max-w-xs mx-auto lg:mx-0">
              {[
                { icon: GraduationCap, label: 'B.E. CSE, BMS Institute of Technology and Management (2023 – 2027)' },
                { icon: Award, label: 'CGPA 9.33 / 10 · top 5% of ~500' },
                { icon: Briefcase, label: 'Founding Member & Head of R&D, Arventiq Labs' },
                { icon: GraduationCap, label: 'Applying: MS in Computer Science, Fall 2027' },
                { icon: MapPin, label: 'Bengaluru, Karnataka, India' },
              ].map(({ icon: Icon, label }) => (
                <div
                  key={label}
                  className={`flex items-start gap-3 text-sm ${
                    darkMode ? 'text-cream-soft' : 'text-ink-soft'
                  }`}
                >
                  <Icon size={15} className={`mt-0.5 flex-shrink-0 ${darkMode ? 'text-brass' : 'text-gold'}`} />
                  <span>{label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Story + focus */}
          <div className="lg:col-span-3 space-y-8">
            <div
              className={`text-[17px] leading-relaxed space-y-5 ${
                darkMode ? 'text-cream-soft' : 'text-ink-soft'
              }`}
            >
              <p>
                I'm a final-year Computer Science student who got into research by chasing experiments that
                wouldn't quite converge until far too late at night, and realizing I didn't want to stop. Over
                the past two years that turned into eleven papers. Three are published in IEEE Xplore and four more
                are accepted. Most of them come back to one question: <span className={`font-medium ${darkMode ? 'text-cream' : 'text-ink'}`}>when can we trust what a model tells us, and how do we know when to stop trusting it</span>.
              </p>
              <p>
                A model that is 95% accurate on a benchmark can still fail silently in deployment. It can lose its
                coverage guarantee when traffic is routed to a cheaper classifier, miss most frauds under class
                imbalance, or miss every attack from a family it never saw. I work on the tools that catch this:{' '}
                <span className={`font-medium ${darkMode ? 'text-cream' : 'text-ink'}`}>conformal prediction</span>, drift detection, causal stress tests, and explanations an analyst can audit.
                Network security is my main testbed, because there the data shifts constantly and every error
                has a cost.
              </p>
              <p>
                I also care about how results are reported. Several of my papers include negative findings:
                a quantum model that lost to a plain MLP, a drift detector that didn't transfer to real data,
                a flat-minima correlation that flipped sign on CIFAR-10. I report them because they are part of
                what the experiment showed.
              </p>
              <p>
                Outside research I lead R&D at Arventiq Labs, an education platform used by 1,000+ learners across
                three universities, which keeps me honest about what it takes to run software for real users.
                I'm applying to MS programs to work on reliable and trustworthy ML with faculty whose groups take
                uncertainty quantification, robustness, and ML security seriously. Quantum machine learning and
                post-quantum cryptography remain a secondary interest that I keep testing empirically.
              </p>
            </div>

            {/* Research themes */}
            <p className={`kicker pt-2 ${darkMode ? 'text-brass' : 'text-gold'}`}>Research themes</p>
            <div className="grid sm:grid-cols-2 gap-4">
              {RESEARCH_THEMES.map(({ icon: Icon, title, body, papers }) => (
                <div
                  key={title}
                  className={`group flex flex-col p-5 rounded-lg border transition-all duration-300 hover:-translate-y-1 ${
                    darkMode
                      ? 'border-hairline-dark hover:border-brass/40 shadow-card-dark hover:shadow-card-dark-hover'
                      : 'border-hairline hover:border-gold/40 shadow-card hover:shadow-card-hover'
                  }`}
                >
                  <Icon
                    size={18}
                    className={`mb-3 transition-transform duration-300 group-hover:scale-110 ${
                      darkMode ? 'text-brass' : 'text-gold'
                    }`}
                  />
                  <h3 className={`font-semibold mb-1.5 text-sm ${darkMode ? 'text-cream' : 'text-ink'}`}>
                    {title}
                  </h3>
                  <p className={`text-sm leading-relaxed mb-3 ${darkMode ? 'text-cream-soft' : 'text-ink-soft'}`}>
                    {body}
                  </p>
                  <p
                    className={`text-[11px] leading-snug mt-auto pt-3 border-t ${
                      darkMode ? 'border-hairline-dark text-cream-soft/70' : 'border-hairline text-ink-soft/70'
                    }`}
                  >
                    {papers}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
