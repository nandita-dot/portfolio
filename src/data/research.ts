import type { ResearchItem } from './types';

export const researchItems: ResearchItem[] = [
  {
    id: 'escalation-paper',
    projectId: 'issue-escalation-research',
    title: 'Predicting customer issue escalation',
    shortTitle: 'Issue escalation prediction',
    venueContext:
      'IEEE-style conference paper (Four student authors under faculty guidance, Acharya Institute of Technology)',
    roleNote:
      'Led much of the research building on the implemented Customer Feedback Intelligence System.',
    status: 'Submitted, awaiting decision',
    visibility: 'public',
    kind: 'Empirical conference paper',
    researchQuestion:
      'Can multiple temporal signals in historical customer reviews indicate which issues are likely to escalate in the near future before they become severe?',
    summary:
      'Evaluated multiple temporal signals covering issue volume, trend, and sentiment context across 535,320 dated one-star reviews from three food-delivery platforms (Foodpanda, Uber Eats, and Zomato) spanning May 2011 to September 2020 across 9 issue categories, using strict chronological validation with leakage controls and TreeSHAP explainability.',
    methodology: [
      'Dataset spans 535,320 dated one-star reviews from Foodpanda, Uber Eats, and Zomato (May 2011 to September 2020) grouped into 9 broad issue categories.',
      'Uses multiple temporal signals covering issue volume, trend, and sentiment context evaluated under strict chronological validation with leakage controls.',
      'Evaluates ranking quality with PR-AUC and top-20% prioritization metrics alongside TreeSHAP for model explainability.',
    ],
    cvResults: {
      metricLabel: 'Evaluation summary (chronological validation with leakage controls)',
      datasetOverview:
        '535,320 dated one-star reviews · 3 platforms (Foodpanda, Uber Eats, Zomato) · 9 issue categories · May 2011 to September 2020.',
      honestFinding:
        'No single model won on every measure: Logistic Regression scored higher on PR-AUC while Random Forest was stronger at ranking the top 20% of flagged issues. Findings reflect statistical associations rather than causal relationships.',
      limitations: [
        'Restricted to one-star reviews from three food-delivery apps; not generalizable to mixed ratings or other domains without external validation.',
        'Substantial heterogeneity exists across business categories, and low-volume issues are excluded rather than predicted.',
        'Research prototype only—not production-deployed.',
      ],
    },
  },
  {
    id: 'sensor-drift-review',
    projectId: 'sensor-drift-chapter',
    title: 'Machine Learning-Based Sensor Drift Detection and Compensation in IoT Systems: Techniques, Challenges and Edge Computing Approaches',
    shortTitle: 'Sensor drift in IoT',
    venueContext:
      'Book chapter in Advances in Sensors and Internet of Things, Volume 6S3, 2026, IIP International Publishers',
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
