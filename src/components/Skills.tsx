import { Atom, Brain, Database, FlaskConical, GitBranch, ServerCog, ShieldCheck, type LucideIcon } from 'lucide-react';

interface SkillsProps {
  darkMode: boolean;
}

interface SkillGroup {
  category: string;
  icon: LucideIcon;
  description: string;
  skills: { name: string; strong?: boolean }[];
}

const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'Machine Learning',
    icon: Brain,
    description: 'Models and frameworks I train, ablate, and compare in my papers.',
    skills: [
      { name: 'PyTorch', strong: true },
      { name: 'scikit-learn', strong: true },
      { name: 'LightGBM / XGBoost' },
      { name: 'Graph Neural Networks (GraphSAGE / GAT)' },
      { name: 'Multi-Agent Reinforcement Learning' },
      { name: 'LoRA / Parameter-Efficient Fine-Tuning' },
      { name: 'Hugging Face Transformers' },
      { name: 'RAG / LLM Evaluation' },
    ],
  },
  {
    category: 'Reliability & Evaluation',
    icon: FlaskConical,
    description: 'How I decide whether a result is real: uncertainty, shift, and statistics.',
    skills: [
      { name: 'Conformal Prediction / Risk Control', strong: true },
      { name: 'Statistical Testing (bootstrap CIs, permutation)', strong: true },
      { name: 'Drift Detection (CUSUM)' },
      { name: 'Explainability (SHAP / TreeSHAP)' },
      { name: 'Ablations & Multi-Seed Experiments' },
      { name: 'Hessian Analysis (power iteration, Hutchinson)' },
    ],
  },
  {
    category: 'Security & Networking',
    icon: ShieldCheck,
    description: 'Intrusion detection, incident correlation, and autonomous response.',
    skills: [
      { name: 'Network Intrusion Detection', strong: true },
      { name: 'Suricata / Flow Telemetry' },
      { name: 'MITRE ATT&CK Mapping' },
      { name: 'Graph / Temporal Alert Correlation' },
      { name: 'IDS Benchmarks (NSL-KDD, UNSW-NB15, CIC-IDS)' },
    ],
  },
  {
    category: 'Quantum & Cryptography',
    icon: Atom,
    description: 'Post-quantum cryptography benchmarking and quantum ML experiments.',
    skills: [
      { name: 'Post-Quantum Cryptography (ML-KEM / ML-DSA / SLH-DSA)', strong: true },
      { name: 'Qiskit / Noisy Quantum Simulation' },
      { name: 'Cryptographic Agility' },
    ],
  },
  {
    category: 'Languages & Data',
    icon: Database,
    description: 'Everyday languages and data tools.',
    skills: [
      { name: 'Python', strong: true },
      { name: 'SQL', strong: true },
      { name: 'Java' },
      { name: 'TypeScript' },
      { name: 'pandas / NumPy / SciPy', strong: true },
      { name: 'PostgreSQL / Redis / MongoDB' },
      { name: 'Matplotlib / Seaborn' },
    ],
  },
  {
    category: 'Systems & Tooling',
    icon: ServerCog,
    description: 'What I use to build research platforms and run experiments reproducibly.',
    skills: [
      { name: 'FastAPI / Flask', strong: true },
      { name: 'Docker', strong: true },
      { name: 'Git / GitHub', strong: true },
      { name: 'Linux / Shell' },
      { name: 'React' },
      { name: 'LaTeX' },
    ],
  },
];

const ENGINEERING_PRACTICES = [
  {
    icon: GitBranch,
    title: 'Code Quality',
    points: [
      'Type hints + small modules — every project has clean boundaries',
      'README + docstrings on anything I expect someone else to read',
      'Linting + formatting (ruff / eslint) wired in from day one',
    ],
  },
  {
    icon: ServerCog,
    title: 'Reproducibility',
    points: [
      'Fixed seeds and multiple runs per configuration, reported with variance',
      'Every number in a paper traces back to a committed script and output',
      'Negative and failed results are reported, not dropped',
    ],
  },
  {
    icon: ShieldCheck,
    title: 'Testing & Deployment',
    points: [
      'Pytest for unit + integration where it actually catches bugs',
      'Docker for reproducible local + deploy environments',
      'Eval suites treated as code — runnable on every model swap',
    ],
  },
];

export default function Skills({ darkMode }: SkillsProps) {
  return (
    <section
      id="skills"
      className={`py-24 border-t ${
        darkMode ? 'bg-charcoal border-hairline-dark' : 'bg-paper border-hairline'
      } transition-colors duration-300`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="mb-12 max-w-2xl">
          <p className={`kicker mb-3 ${darkMode ? 'text-brass' : 'text-gold'}`}>Skills</p>
          <h2
            className={`font-serif text-3xl sm:text-4xl font-medium tracking-tight mb-4 ${
              darkMode ? 'text-cream' : 'text-ink'
            }`}
          >
            What I work with
          </h2>
          <p className={`text-base leading-relaxed ${darkMode ? 'text-cream-soft' : 'text-ink-soft'}`}>
            Grouped by what I actually use them for. A marked dot means it's where I'm strongest.
          </p>
        </div>

        {/* Skill groups */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-20">
          {SKILL_GROUPS.map(({ category, icon: Icon, description, skills }) => (
            <div
              key={category}
              className={`group p-6 rounded-lg border transition-all duration-300 hover:-translate-y-1 ${
                darkMode
                  ? 'bg-charcoal border-hairline-dark hover:border-brass/40 shadow-card-dark hover:shadow-card-dark-hover'
                  : 'bg-paper border-hairline hover:border-gold/40 shadow-card hover:shadow-card-hover'
              }`}
            >
              <div className="flex items-center gap-2.5 mb-3">
                <Icon
                  size={17}
                  className={`transition-transform duration-300 group-hover:scale-110 ${
                    darkMode ? 'text-brass' : 'text-gold'
                  }`}
                />
                <h3 className={`text-[15px] font-semibold ${darkMode ? 'text-cream' : 'text-ink'}`}>
                  {category}
                </h3>
              </div>
              <p className={`text-sm mb-4 ${darkMode ? 'text-cream-soft' : 'text-ink-soft'}`}>
                {description}
              </p>
              <ul className="space-y-1.5">
                {skills.map(({ name, strong }) => (
                  <li
                    key={name}
                    className={`flex items-center gap-2 text-[13px] ${
                      darkMode ? 'text-cream-soft' : 'text-ink-soft'
                    }`}
                  >
                    <span
                      className={`w-1 h-1 rounded-full flex-shrink-0 ${
                        strong ? (darkMode ? 'bg-brass' : 'bg-gold') : darkMode ? 'bg-white/20' : 'bg-ink/20'
                      }`}
                    />
                    <span className={strong ? (darkMode ? 'text-cream font-medium' : 'text-ink font-medium') : ''}>
                      {name}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Engineering practices */}
        <div className="mb-10 max-w-2xl">
          <p className={`kicker mb-3 ${darkMode ? 'text-brass' : 'text-gold'}`}>How I work</p>
          <h3
            className={`font-serif text-2xl sm:text-3xl font-medium tracking-tight ${
              darkMode ? 'text-cream' : 'text-ink'
            }`}
          >
            Research &amp; engineering practices
          </h3>
        </div>

        <div className="grid md:grid-cols-3 gap-5">
          {ENGINEERING_PRACTICES.map(({ icon: Icon, title, points }) => (
            <div
              key={title}
              className={`group p-6 rounded-lg border transition-all duration-300 hover:-translate-y-1 ${
                darkMode
                  ? 'border-hairline-dark hover:border-brass/40 shadow-card-dark hover:shadow-card-dark-hover'
                  : 'border-hairline hover:border-gold/40 shadow-card hover:shadow-card-hover'
              }`}
            >
              <div className="flex items-center gap-2.5 mb-4">
                <Icon
                  size={17}
                  className={`transition-transform duration-300 group-hover:scale-110 ${
                    darkMode ? 'text-brass' : 'text-gold'
                  }`}
                />
                <h4 className={`font-semibold text-sm ${darkMode ? 'text-cream' : 'text-ink'}`}>{title}</h4>
              </div>
              <ul className={`space-y-2 text-sm ${darkMode ? 'text-cream-soft' : 'text-ink-soft'}`}>
                {points.map((p, i) => (
                  <li key={i} className="flex gap-2">
                    <span className={darkMode ? 'text-brass' : 'text-gold'}>›</span>
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
