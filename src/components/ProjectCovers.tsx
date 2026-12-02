import { useId, type ReactNode } from 'react';

// Diagram covers for project cards. Each cover is a 600×160 SVG drawn in the
// site palette, so it stays sharp and follows light/dark mode. Every number
// shown here comes from the project's case study or the related paper.

interface Palette {
  strip: string;
  card: string;
  ink: string;
  soft: string;
  line: string;
  accent: string;
  accentSoft: string;
  muted: string;
}

const LIGHT: Palette = {
  strip: '#F3F5F9',
  card: '#FFFFFF',
  ink: '#0B1E3B',
  soft: '#4B5768',
  line: '#D5DBE5',
  accent: '#96681C',
  accentSoft: 'rgba(150,104,28,0.12)',
  muted: '#B9C1CE',
};

const DARK: Palette = {
  strip: '#0F1D33',
  card: '#0A1526',
  ink: '#E9ECF3',
  soft: '#8792A6',
  line: 'rgba(212,175,106,0.22)',
  accent: '#D9B45E',
  accentSoft: 'rgba(217,180,94,0.14)',
  muted: '#3A4A63',
};

const SANS = 'Inter, ui-sans-serif, system-ui, sans-serif';
const MONO = '"JetBrains Mono", ui-monospace, Menlo, monospace';

type Ctx = { p: Palette; arrow: string; arrowHi: string };

function Frame({ darkMode, label, children }: { darkMode: boolean; label: string; children: (c: Ctx) => ReactNode }) {
  const id = useId().replace(/:/g, '');
  const p = darkMode ? DARK : LIGHT;
  const ctx = { p, arrow: `a-${id}`, arrowHi: `ah-${id}` };
  return (
    <svg viewBox="0 0 600 160" role="img" aria-label={label} className="block w-full h-full" fontFamily={SANS}>
      <defs>
        <marker id={ctx.arrow} viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M0,0 L8,4 L0,8 z" fill={p.soft} />
        </marker>
        <marker id={ctx.arrowHi} viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M0,0 L8,4 L0,8 z" fill={p.accent} />
        </marker>
      </defs>
      <rect width="600" height="160" fill={p.strip} />
      {children(ctx)}
    </svg>
  );
}

function Caption({ c, text, x = 24, y = 28 }: { c: Ctx; text: string; x?: number; y?: number }) {
  return (
    <text x={x} y={y} fontSize="10" fill={c.p.soft} fontFamily={MONO} letterSpacing="0.08em">
      {text}
    </text>
  );
}

function Node({
  c, x, y, w, h = 44, title, sub, hi = false,
}: { c: Ctx; x: number; y: number; w: number; h?: number; title: string; sub?: string; hi?: boolean }) {
  const cx = x + w / 2;
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="6" fill={hi ? c.p.accentSoft : c.p.card} stroke={hi ? c.p.accent : c.p.line} />
      <text x={cx} y={sub ? y + h / 2 - 2 : y + h / 2 + 4} textAnchor="middle" fontSize="11.5" fontWeight="600" fill={hi ? c.p.accent : c.p.ink}>
        {title}
      </text>
      {sub && (
        <text x={cx} y={y + h / 2 + 13} textAnchor="middle" fontSize="10" fill={c.p.soft}>
          {sub}
        </text>
      )}
    </g>
  );
}

function Arrow({ c, x1, y1, x2, y2, hi = false }: { c: Ctx; x1: number; y1: number; x2: number; y2: number; hi?: boolean }) {
  return (
    <line
      x1={x1} y1={y1} x2={x2} y2={y2}
      stroke={hi ? c.p.accent : c.p.soft} strokeWidth={hi ? 1.5 : 1.2}
      markerEnd={`url(#${hi ? c.arrowHi : c.arrow})`}
    />
  );
}

/** A row of evenly spaced pipeline stages joined by arrows. */
function Pipeline({ c, y = 52, stages }: { c: Ctx; y?: number; stages: { title: string; sub?: string; hi?: boolean }[] }) {
  const left = 24;
  const right = 576;
  const gap = 22;
  const w = (right - left - gap * (stages.length - 1)) / stages.length;
  return (
    <g>
      {stages.map((s, i) => {
        const x = left + i * (w + gap);
        return (
          <g key={s.title}>
            <Node c={c} x={x} y={y} w={w} title={s.title} sub={s.sub} hi={s.hi} />
            {i < stages.length - 1 && (
              <Arrow c={c} x1={x + w} y1={y + 22} x2={x + w + gap - 2} y2={y + 22} hi={s.hi || stages[i + 1].hi} />
            )}
          </g>
        );
      })}
    </g>
  );
}

function stageX(i: number, n: number) {
  const gap = 22;
  const w = (576 - 24 - gap * (n - 1)) / n;
  return { x: 24 + i * (w + gap), w };
}

/** Horizontal bar chart on a linear scale from 0 to `max`. */
function Bars({
  c, max, ticks, rows, top = 46, labelW = 176,
}: {
  c: Ctx; max: number; ticks: number[]; rows: { label: string; value: number; hi?: boolean; text: string }[];
  top?: number; labelW?: number;
}) {
  const x0 = 24 + labelW;
  const x1 = 540;
  const scale = (v: number) => x0 + (v / max) * (x1 - x0);
  const rowH = 76 / rows.length;
  const bottom = top + rows.length * rowH;
  return (
    <g>
      {ticks.map((t) => (
        <g key={t}>
          <line x1={scale(t)} y1={top - 4} x2={scale(t)} y2={bottom} stroke={c.p.line} />
          <text x={scale(t)} y={bottom + 14} textAnchor="middle" fontSize="10" fill={c.p.soft}>
            {t}
          </text>
        </g>
      ))}
      {rows.map((r, i) => {
        const cy = top + i * rowH + rowH / 2;
        const w = scale(r.value) - x0;
        const inside = w > 60;
        return (
          <g key={r.label}>
            <text x={x0 - 10} y={cy + 4} textAnchor="end" fontSize="11.5" fontWeight={r.hi ? 600 : 400} fill={c.p.ink}>
              {r.label}
            </text>
            <rect x={x0} y={cy - 8} width={Math.max(w, 2)} height="16" rx="2" fill={r.hi ? c.p.accent : c.p.muted} />
            <text
              x={inside ? x0 + w - 6 : x0 + w + 6} y={cy + 4} textAnchor={inside ? 'end' : 'start'}
              fontSize="11" fontFamily={MONO} fontWeight={500} fill={inside ? (r.hi ? c.p.card : c.p.ink) : c.p.soft}
            >
              {r.text}
            </text>
          </g>
        );
      })}
    </g>
  );
}

function Stat({ c, x, value, label, sub, hi = false }: { c: Ctx; x: number; value: string; label: string; sub: string; hi?: boolean }) {
  return (
    <g>
      <text x={x} y="82" fontSize="30" fontFamily={MONO} fontWeight={500} fill={hi ? c.p.accent : c.p.ink}>
        {value}
      </text>
      <text x={x} y="104" fontSize="11.5" fontWeight="600" fill={c.p.ink}>
        {label}
      </text>
      <text x={x} y="120" fontSize="10.5" fill={c.p.soft}>
        {sub}
      </text>
    </g>
  );
}

const COVERS: Record<string, (darkMode: boolean) => ReactNode> = {
  cartograph: (d) => (
    <Frame darkMode={d} label="CARTOGRAPH pipeline: detect, correlate, explain risk, investigate, policy-gated response. Temporal correlation cut alerts 5.2 times.">
      {(c) => {
        const corr = stageX(1, 5);
        return (
          <>
            <Caption c={c} text="DOCKER CYBER RANGE · 7 ATTACKS · 5 SEEDS" />
            <Pipeline c={c} stages={[
              { title: 'Detect', sub: 'RF · XGB · hybrid' },
              { title: 'Correlate', sub: 'temporal + graph', hi: true },
              { title: 'Explain risk', sub: 'per incident' },
              { title: 'Investigate', sub: 'LLM, grounded' },
              { title: 'Respond', sub: 'policy-gated' },
            ]} />
            <path d={`M${corr.x + corr.w / 2} 96 V120 H${corr.x + corr.w / 2 + 16}`} fill="none" stroke={c.p.accent} strokeWidth="1.5" />
            <text x={corr.x + corr.w / 2 + 22} y="124" fontSize="11.5">
              <tspan fill={c.p.accent} fontFamily={MONO} fontWeight={500}>5.2×</tspan>
              <tspan fill={c.p.soft}> fewer alerts from temporal correlation</tspan>
            </text>
          </>
        );
      }}
    </Frame>
  ),

  'quantum-shield': (d) => (
    <Frame darkMode={d} label="QuantumShield results: ML-KEM-512 key generation about 2,000 times faster than RSA-2048; SLH-DSA signatures about 244 times larger than ECDSA-P256; logistic regression beat the rule baseline, macro-F1 0.790 vs 0.723.">
      {(c) => (
        <>
          <Caption c={c} text="42-ASSET LAB · 13 SCHEMES BENCHMARKED" />
          <Stat c={c} x={24} value="~2,000×" label="faster key generation" sub="ML-KEM-512 vs RSA-2048" hi />
          <line x1="212" y1="52" x2="212" y2="124" stroke={c.p.line} />
          <Stat c={c} x={232} value="~244×" label="larger signatures" sub="SLH-DSA vs ECDSA-P256" />
          <line x1="406" y1="52" x2="406" y2="124" stroke={c.p.line} />
          <Stat c={c} x={426} value="0.790" label="ML risk model, macro-F1" sub="vs 0.723 baseline · p = 0.0005" />
        </>
      )}
    </Frame>
  ),

  'researchmind-q': (d) => (
    <Frame darkMode={d} label="ResearchMind-Q workflow: literature, hypothesis, sandboxed experiment gated by two human approvals, statistics computed by SciPy, critique.">
      {(c) => {
        const exp = stageX(2, 5);
        return (
          <>
            <Caption c={c} text="EVERY CLAIM CARRIES 1 OF 6 EVIDENCE TAGS" />
            <Pipeline c={c} stages={[
              { title: 'Literature' },
              { title: 'Hypothesis' },
              { title: 'Experiment', sub: 'Docker sandbox', hi: true },
              { title: 'Statistics', sub: 'SciPy, no LLM' },
              { title: 'Critique', sub: 'add-only' },
            ]} />
            <path d={`M${exp.x + exp.w / 2} 96 V120 H${exp.x + exp.w / 2 + 16}`} fill="none" stroke={c.p.accent} strokeWidth="1.5" />
            <text x={exp.x + exp.w / 2 + 22} y="124" fontSize="11.5">
              <tspan fill={c.p.accent} fontFamily={MONO} fontWeight={500}>2</tspan>
              <tspan fill={c.p.soft}> human approvals before any experiment runs</tspan>
            </text>
          </>
        );
      }}
    </Frame>
  ),

  'fraud-detection': (d) => (
    <Frame darkMode={d} label="xai-fraud-detection pipeline: Kafka, Flink, ensemble plus GraphSAGE, SHAP explanation, analyst queue. ULB baseline PR-AUC 0.638.">
      {(c) => {
        const shap = stageX(3, 5);
        return (
          <>
            <Caption c={c} text="STREAMING · EVERY DECISION EXPLAINED" />
            <Pipeline c={c} stages={[
              { title: 'Kafka', sub: 'transactions' },
              { title: 'Flink', sub: 'stream features' },
              { title: 'Score', sub: 'ensemble + GNN' },
              { title: 'Explain', sub: 'SHAP', hi: true },
              { title: 'Analyst', sub: 'case queue' },
            ]} />
            <path d={`M${shap.x + shap.w / 2} 96 V120 H${shap.x + shap.w / 2 - 16}`} fill="none" stroke={c.p.accent} strokeWidth="1.5" />
            <text x={shap.x + shap.w / 2 - 22} y="124" fontSize="11.5" textAnchor="end">
              <tspan fill={c.p.soft}>reported as PR-AUC, not just ROC-AUC: ULB </tspan>
              <tspan fill={c.p.accent} fontFamily={MONO} fontWeight={500}>0.638</tspan>
            </text>
          </>
        );
      }}
    </Frame>
  ),

  cybershieldnet: (d) => (
    <Frame darkMode={d} label="CyberShieldNet result on 58 days of LANL logs: Recall at 50 was 0.032 for unconstrained learned fusion and 0.374 for sign-constrained learned fusion.">
      {(c) => (
        <>
          <Caption c={c} text="RECALL@50 · 58 DAYS OF LANL LOGS" />
          <Bars c={c} max={0.4} ticks={[0, 0.1, 0.2, 0.3, 0.4]} rows={[
            { label: 'Learned, unconstrained', value: 0.032, text: '0.032' },
            { label: 'Learned, sign-constrained', value: 0.374, text: '0.374', hi: true },
          ]} />
        </>
      )}
    </Frame>
  ),

  'llm-eval': (d) => (
    <Frame darkMode={d} label="hallueval overall score by prompt template on the demo set: grounded 0.900, structured 0.696, basic 0.189.">
      {(c) => (
        <>
          <Caption c={c} text="OVERALL SCORE BY PROMPT · DEMO SET, MOCK PROVIDER" />
          <Bars c={c} max={1} ticks={[0, 0.25, 0.5, 0.75, 1]} labelW={120} rows={[
            { label: 'Grounded', value: 0.9, text: '0.900', hi: true },
            { label: 'Structured', value: 0.696, text: '0.696' },
            { label: 'Basic', value: 0.189, text: '0.189' },
          ]} />
        </>
      )}
    </Frame>
  ),

  'rag-qa': (d) => (
    <Frame darkMode={d} label="RAG pipeline: query, embed, FAISS top-k retrieval, similarity check; high similarity gives a grounded answer with sources, low similarity returns I don't know.">
      {(c) => (
        <>
          <Caption c={c} text="ANSWERS CITE THEIR SOURCES, OR DECLINE" />
          <Node c={c} x={24} y={58} w={82} title="Query" />
          <Arrow c={c} x1={106} y1={80} x2={126} y2={80} />
          <Node c={c} x={128} y={58} w={92} title="Embed" sub="sentence-tf" />
          <Arrow c={c} x1={220} y1={80} x2={240} y2={80} />
          <Node c={c} x={242} y={58} w={100} title="FAISS top-k" sub="vector search" />
          <Arrow c={c} x1={342} y1={80} x2={362} y2={80} />
          <Node c={c} x={364} y={58} w={74} title="Match?" hi />
          <path d="M438 72 C458 72 460 52 478 52" fill="none" stroke={c.p.accent} strokeWidth="1.5" markerEnd={`url(#${c.arrowHi})`} />
          <path d="M438 88 C458 88 460 112 478 112" fill="none" stroke={c.p.soft} strokeWidth="1.2" markerEnd={`url(#${c.arrow})`} />
          <Node c={c} x={480} y={34} w={96} h={36} title="Answer" sub="+ sources" hi />
          <Node c={c} x={480} y={94} w={96} h={36} title="I don't know" />
          <text x="452" y="46" fontSize="9.5" fill={c.p.soft} textAnchor="end">high</text>
          <text x="452" y="122" fontSize="9.5" fill={c.p.soft} textAnchor="end">low</text>
        </>
      )}
    </Frame>
  ),

  'network-anomaly': (d) => (
    <Frame darkMode={d} label="Network anomaly workbench: traffic windows scored by an Isolation Forest, with one window flagged; a drift monitor compares live feature distributions to training.">
      {(c) => {
        const heights = [22, 18, 26, 20, 24, 19, 52, 23, 21, 25];
        return (
          <>
            <Caption c={c} text="WINDOWED TRAFFIC FEATURES" />
            {heights.map((h, i) => (
              <rect key={i} x={24 + i * 18} y={124 - h} width="12" height={h} rx="1.5" fill={i === 6 ? c.p.accent : c.p.muted} />
            ))}
            <line x1="24" y1="124" x2="204" y2="124" stroke={c.p.line} />
            <text x="138" y="62" fontSize="10" fill={c.p.accent} textAnchor="middle">anomaly</text>
            <Arrow c={c} x1={214} y1={92} x2={240} y2={92} />
            <Node c={c} x={242} y={70} w={118} title="Isolation Forest" sub="score per window" hi />
            <Arrow c={c} x1={360} y1={92} x2={386} y2={92} />
            <rect x="388" y="44" width="188" height="88" rx="6" fill={c.p.card} stroke={c.p.line} />
            <text x="400" y="62" fontSize="11.5" fontWeight="600" fill={c.p.ink}>Drift monitor</text>
            <path d="M400 120 C430 120 440 78 466 78 C492 78 500 120 530 120" fill="none" stroke={c.p.soft} strokeWidth="1.3" />
            <path d="M420 120 C452 120 462 86 490 86 C516 86 528 120 562 120" fill="none" stroke={c.p.accent} strokeWidth="1.5" strokeDasharray="4 3" />
            <text x="400" y="76" fontSize="9.5" fill={c.p.soft}>training</text>
            <text x="562" y="100" fontSize="9.5" fill={c.p.accent} textAnchor="end">live</text>
          </>
        );
      }}
    </Frame>
  ),

  seatvault: (d) => (
    <Frame darkMode={d} label="SeatVault mechanism: five concurrent buyers reach a row lock; one gets seat A12, the others are turned back to retry. Zero seats oversold.">
      {(c) => (
        <>
          <Caption c={c} text="5 CONCURRENT HOLD REQUESTS" />
          {[50, 70, 90, 110, 130].map((y) => (
            <circle key={y} cx="40" cy={y} r="4" fill={y === 90 ? c.p.accent : c.p.soft} />
          ))}
          {[50, 70, 110, 130].map((y, i) => (
            <path key={y} d={`M46 ${y} C120 ${y} 150 ${76 + i * 2 + (i > 1 ? 2 : 0)} 214 ${76 + i * 2 + (i > 1 ? 2 : 0)}`} fill="none" stroke={c.p.muted} strokeWidth="1.2" strokeDasharray="3 3" />
          ))}
          <path d="M46 90 C120 90 150 80 214 80" fill="none" stroke={c.p.accent} strokeWidth="1.5" markerEnd={`url(#${c.arrowHi})`} />
          <Node c={c} x={218} y={56} w={132} h={48} title="Row lock" sub="SELECT … FOR UPDATE" />
          <Arrow c={c} x1={350} y1={80} x2={398} y2={80} hi />
          <Node c={c} x={402} y={58} w={84} title="Seat A12" sub="held · 5 min" hi />
          <path d="M284 104 V126 H120" fill="none" stroke={c.p.muted} strokeWidth="1.2" strokeDasharray="3 3" />
          <text x="128" y="142" fontSize="10.5" fill={c.p.soft}>others: seat taken, retry another</text>
          <text x="508" y="78" fontSize="24" fontFamily={MONO} fontWeight={500} fill={c.p.accent}>0</text>
          <text x="508" y="95" fontSize="10.5" fill={c.p.soft}>oversold</text>
        </>
      )}
    </Frame>
  ),

  timetable: (d) => (
    <Frame darkMode={d} label="Timetable Generator pipeline: Express API, pre-generation health check, background job, OR-Tools CP-SAT solver, validated timetable exported to Excel.">
      {(c) => {
        const solver = stageX(3, 5);
        return (
          <>
            <Caption c={c} text="MULTI-TENANT · CONSTRAINT-BASED SCHEDULING" />
            <Pipeline c={c} stages={[
              { title: 'API', sub: 'Express + JWT' },
              { title: 'Health check', sub: 'impossible inputs' },
              { title: 'Async job', sub: 'with progress' },
              { title: 'CP-SAT', sub: 'OR-Tools solver', hi: true },
              { title: 'Timetable', sub: 'validated · Excel' },
            ]} />
            <path d={`M${solver.x + solver.w / 2} 96 V120 H${solver.x + solver.w / 2 - 16}`} fill="none" stroke={c.p.accent} strokeWidth="1.5" />
            <text x={solver.x + solver.w / 2 - 22} y="124" fontSize="11.5" textAnchor="end" fill={c.p.soft}>
              separate FastAPI service, tested with Pytest
            </text>
          </>
        );
      }}
    </Frame>
  ),
};

export function hasCover(id: string) {
  return id in COVERS;
}

export default function ProjectCover({ id, darkMode }: { id: string; darkMode: boolean }) {
  const render = COVERS[id];
  return render ? <>{render(darkMode)}</> : null;
}
