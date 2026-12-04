import type { ResearchItem } from './types';

export const researchItems: ResearchItem[] = [
  {
    id: 'escalation-paper',
    projectId: 'issue-escalation-research',
    title: 'Predicting customer issue escalation',
    shortTitle: 'Issue escalation prediction',
    venueContext: 'IEEE-style conference paper (team of four; led much of the research)',
    roleNote: 'Led much of the research building on the implemented Customer Feedback Intelligence System.',
    status: 'Submitted, awaiting decision',
    visibility: 'public',
    kind: 'Empirical conference paper',
    researchQuestion:
      'Can multiple temporal signals predict which customer-feedback issues will escalate soon, before they become severe?',
    summary:
      'Evaluated seven temporal issue signals across Foodpanda, Uber Eats, and Zomato reviews using chronological walk-forward validation and TreeSHAP explainability.',
    features: [
      'Frequency',
      'Prevalence',
      'Prevalence growth',
      'Growth acceleration',
      'Negative ratio',
      'Negative ratio change',
      'Persistence',
    ],
    methodology: [
      'Frozen experiment of 1,003 observable issue-level observations (614 train, 389 test) using a chronological split.',
      'Five-fold chronological walk-forward cross-validation with a two-month purge to reduce temporal leakage.',
      'PR-AUC selected as the primary metric because classes are imbalanced; TreeSHAP used to explain Random Forest predictions.',
    ],
    cvResults: {
      metricLabel: 'Mean PR-AUC in 5-fold chronological walk-forward cross-validation',
      datasetSplitNote: '1,003 issue-level observations (614 train, 389 test) across Foodpanda, Uber Eats, and Zomato.',
      heldOutBaselineNote: 'Held-out test majority-class PR-AUC: 0.1954.',
      honestFinding:
        'Logistic Regression scored higher than Random Forest on cross-validation mean PR-AUC. These results reflect statistical associations rather than causal relationships.',
      bars: [
        { model: 'Majority baseline', meanPrAuc: 0.1975 },
        { model: 'Severity baseline', meanPrAuc: 0.209 },
        { model: 'Random Forest', meanPrAuc: 0.3191 },
        { model: 'Logistic Regression', meanPrAuc: 0.3739, note: 'Highest CV mean PR-AUC' },
      ],
    },
  },
  {
    id: 'sensor-drift-review',
    projectId: 'sensor-drift-chapter',
    title: 'Machine Learning-Based Sensor Drift Detection and Compensation in IoT Systems: Techniques, Challenges and Edge Computing Approaches',
    shortTitle: 'Sensor drift in IoT',
    venueContext: 'Book chapter in Advances in Sensors and Internet of Things, Volume 6S3, 2026, IIP International Publishers',
    roleNote: 'Literature review comparing existing approaches (not a new algorithm).',
    status: 'Submitted, awaiting decision',
    visibility: 'public',
    kind: 'Literature review book chapter',
    summary:
      'Compares machine-learning approaches to detecting, predicting, and compensating sensor drift in IoT deployments, examining real-world gaps and edge-computing trade-offs.',
    gaps: [
      'Limited real-world validation',
      'Dependence on ground truth',
      'Edge-device constraints (memory, compute, energy, latency)',
      'Generalisation across deployments',
      'Nonlinear drift behaviour',
      'Explainability of drift models',
      'Long-term validation over extended operation',
    ],
    futureDirections: [
      'Lightweight edge models',
      'Online and continual learning',
      'Self-calibrating sensor networks',
      'Explainable drift detection',
      'Federated learning',
    ],
  },
];
