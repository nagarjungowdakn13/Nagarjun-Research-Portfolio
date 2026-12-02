// Edit this file to add, remove, or update publications — the Publications
// section on the site reads directly from the PUBLICATIONS array below.
//
// To add a paper: copy the object shape below into the array.
//   title:   full paper title
//   authors: e.g. "Nagarjun Gowda K N" or "Nagarjun Gowda K N, Jane Doe"
//   venue:   where it's published/submitted, e.g. "arXiv preprint" or "IEEE ICC 2027"
//   status:  'Published' | 'Accepted' | 'Under Review' | 'Submitted' | 'Preprint'
//   year:    e.g. "2026"
//   summary: one or two sentence description (optional)
//   doi:     DOI string without the https://doi.org/ prefix (optional)
//   presented: true once the paper has been presented at the venue (optional)
//   url:     link to the paper (e.g. a Google Drive share link). Leave
//            undefined/omit it until the link is ready — the title will
//            render as plain text with a "Link coming soon" note instead
//            of a dead link.
//
// Example entry (delete the leading // on each line and fill in your own):
// {
//   title: 'Paper Title Goes Here',
//   authors: 'Nagarjun Gowda K N',
//   venue: 'arXiv preprint',
//   status: 'Under Review',
//   year: '2026',
//   summary: 'One or two sentences describing what the paper is about.',
//   url: 'https://drive.google.com/file/d/YOUR_FILE_ID/view',
// },

export type PublicationStatus = 'Published' | 'Accepted' | 'Under Review' | 'Submitted' | 'Preprint';

export interface Publication {
  title: string;
  authors: string;
  venue?: string;
  status: PublicationStatus;
  year: string;
  summary?: string;
  url?: string;
  doi?: string;
  presented?: boolean;
}

/** How your name appears in author lists — rendered in bold on the site. */
export const MY_NAME = 'Nagarjun Gowda K N';

export const PUBLICATIONS: Publication[] = [
  {
    title:
      'AI-NIDPS: A Deployment-Oriented Flow-Centric Architecture for Real-Time Explainable Network Intrusion Detection',
    authors: 'Nagarjun Gowda K N, Dhanalakshmi B K',
    venue: '2nd Int. Conf. Computing for Sustainability and Intelligent Future (COMP-SIF 2026), IEEE Xplore',
    status: 'Published',
    doi: '10.1109/COMP-SIF69752.2026.11481940',
    year: '2026',
    url: 'https://ieeexplore.ieee.org/document/11481940',
  },
  {
    title: 'Energy-Aware Adaptive Inference for Computationally Efficient Deep Learning',
    authors: 'Nagarjun Gowda K N, Dhanalakshmi B K',
    venue: '2nd Int. Conf. Next Generation Electronics (NELeX 2026), IEEE Xplore',
    status: 'Published',
    doi: '10.1109/NELeX69209.2026.11590454',
    year: '2026',
    url: 'https://ieeexplore.ieee.org/document/11590454',
  },
  {
    title: 'Scale-Invariant Sharpness Measures and Their Impact on Generalization in Deep Neural Networks',
    authors: 'Nagarjun Gowda K N, Jayaraj U B, Muthukumaran L',
    venue: '6th Int. Conf. Circuits, Control, Communication and Computing (I4C 2026), IEEE Xplore',
    status: 'Published',
    year: '2026',
    url: 'https://ieeexplore.ieee.org/document/11760152',
  },
  {
    title:
      'AgentShield: A Cooperative Multi-Agent Reinforcement Learning Framework for Autonomous Detection and Response to Novel Network Intrusions',
    authors: 'Nagarjun Gowda K N, Dhanalakshmi B K, Anusha K L',
    venue: 'IEEE International Flagship Conference (NKCon-2K26)',
    status: 'Accepted',
    presented: true,
    year: '2026',
    url: '/papers/AgentShield.pdf',
  },
  {
    title:
      'Clinical and Linguistic Metrics Converge on Distinct Timescales: A Lightweight Dual-Adapter Framework for Chest X-Ray Report Generation',
    authors: 'Nagarjun Gowda K N, Ashwini N',
    venue: 'IEEE Int. Conf. Smart Systems for Applications in Electrical Sciences (ICSSES 2026)',
    status: 'Accepted',
    presented: true,
    year: '2026',
    url: '/papers/Chest-XRay-Dual-Adapter.pdf',
  },
  {
    title:
      'Entity-Grounded Explanations, Conformal Triage and Drift Detection for Streaming Payment Fraud',
    authors: 'Nagarjun Gowda K N, Dhanalakshmi B K',
    venue: 'Expert Systems with Applications (Elsevier)',
    status: 'Under Review',
    year: '2026',
    url: 'https://drive.google.com/file/d/1OdMkNS5J4E1M-3Pjn9CBHifU1iPmuks3/view?usp=sharing',
  },
  {
    title:
      'Conformal Coverage Under Cost-Saving Classifier Switching in Network Intrusion Detection',
    authors: 'Nagarjun Gowda K N, Ashwini N',
    venue: 'IEEE Access',
    status: 'Under Review',
    year: '2026',
    url: '/papers/Conformal-Coverage-Classifier-Switching.pdf',
  },
  {
    title:
      'CausalStress: Counterfactual Stress Testing and Causal-Consistency Evaluation for Multivariate Time-Series Forecasters',
    authors: 'Nagarjun Gowda K N, Yashwanth K R',
    venue: '4th Int. Conf. Data Science and Information System (ICDSIS-2027)',
    status: 'Accepted',
    year: '2026',
    url: '/papers/CausalStress.pdf',
  },
  {
    title:
      'Saving Compute Without Silently Losing Detections: Risk-Controlled Fidelity Allocation for Energy-Aware Network Intrusion Detection',
    authors: 'Nagarjun Gowda K N',
    venue: '3rd Int. Conf. Computing for Sustainability and Intelligent Future (COMP-SIF 2027)',
    status: 'Submitted',
    year: '2026',
    url: '/papers/Risk-Controlled-Fidelity-Allocation.pdf',
  },
  {
    title: 'CyberShieldNet: When Does Learned Multimodal Fusion Pay Off for Cyber-Risk Prioritization?',
    authors: 'Nagarjun Gowda K N',
    venue: '3rd Int. Conf. Computing for Sustainability and Intelligent Future (COMP-SIF 2027)',
    status: 'Submitted',
    year: '2026',
    url: '/papers/CyberShieldNet.pdf',
  },
  {
    title: 'Quantum-Enhanced Graph Learning for Zero-Day Attack Detection under Distribution Shift',
    authors: 'Nagarjun Gowda K N, Nakul B, Jayanth Gopala V',
    venue: '2nd Int. Conf. Next-Gen Quantum and Advanced Computing: Algorithms, Security, and Beyond (NQComp 2027)',
    status: 'Accepted',
    year: '2026',
    url: '/papers/Quantum-Graph-Learning-Zero-Day.pdf',
  },
];

/** Paper counts by status, used for the hero stats line. */
export function countByStatus(status: PublicationStatus): number {
  return PUBLICATIONS.filter((p) => p.status === status).length;
}
