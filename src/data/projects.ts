import type { PortfolioItem } from './types';

export const projects: PortfolioItem[] = [
  {
    id: 'vaayana',
    title: 'VAAYANA: local-first educational desktop app',
    shortTitle: 'VAAYANA',
    category: 'Software',
    status: 'Deployed in a classroom',
    timeframe: '2026 to present',
    visibility: 'public',
    cluster: 'Backend',
    summary:
      'Cross-platform desktop application built for Malayalam-medium Class 4 students at a Kerala government school, running offline-first without student accounts or cloud databases.',
    problem:
      'Classrooms in government schools need interactive subject software that works reliably on existing Windows and Linux machines without internet dependencies, student logins, or external cloud storage.',
    built: [
      'Designed and shipped subject-based classroom interfaces for Maths, EVS, and English integrated with a FastAPI backend.',
      'Implemented local-first persistence using SQLite and IndexedDB so progress and classroom state stay on the device.',
      'Packaged the application for Windows and Linux using Electron with automated release and update workflows via GitHub Actions.',
    ],
    outcome:
      'Deployed and tested in a real Kerala government school classroom, with direct feedback gathered from teachers and students.',
    stack: ['React', 'TypeScript', 'Electron', 'FastAPI', 'SQLite', 'IndexedDB', 'GitHub Actions'],
    details: [
      'Local-first classroom architecture',
      'Windows and Linux Electron builds',
      'Maths, EVS, and English modules for Class 4',
    ],
    links: [
      {
        label: 'GitHub repository',
        url: 'https://github.com/nandita-dot/vaayana',
        kind: 'repo',
      },
    ],
  },
  {
    id: 'customer-feedback-intelligence',
    title: 'Customer Feedback Intelligence System',
    shortTitle: 'Feedback Intelligence',
    category: 'Software',
    status: 'Implemented',
    visibility: 'public',
    cluster: 'AI/ML',
    summary:
      'Analytics pipeline that turns customer reviews into prioritised, explainable business insight with sentiment scoring, topic drift detection, and SKU-level severity ranking.',
    problem:
      'Large volumes of negative reviews obscure whether an issue is simply getting louder or whether the underlying failure mode is shifting across time and SKUs.',
    built: [
      'Built an end-to-end NLP pipeline combining preprocessing, VADER sentiment, and BERTopic modelling (embeddings, UMAP, HDBSCAN).',
      'Added temporal analysis and topic drift detection using cosine similarity between topic representations across time periods (threshold 0.75).',
      'Distinguished topic volume growth (more people discussing an issue) from topic drift (the nature of the issue changing).',
      'Built SKU-level severity scoring, prioritisation, recommendations, and an interactive Streamlit and Plotly dashboard backed by Random Forest and TreeSHAP explanations.',
    ],
    outcome:
      'Implemented full pipeline and dashboard; data audit covered 535K+ dated one-star reviews spanning 2011 to 2020.',
    stack: [
      'Python',
      'BERTopic',
      'Transformers',
      'spaCy',
      'VADER',
      'scikit-learn',
      'Pandas',
      'Random Forest',
      'TreeSHAP',
      'Streamlit',
      'Plotly',
    ],
    details: [
      '535K+ dated one-star reviews audited (2011–2020)',
      'Cosine-similarity topic drift detection (0.75 threshold)',
      'TreeSHAP explainability and SKU prioritisation',
    ],
    links: [
      {
        label: 'GitHub repository',
        url: 'https://github.com/nandita-dot/customer-feedback-intelligence-with-sku',
        kind: 'repo',
      },
    ],
  },
  {
    id: 'roadsafe',
    title: 'RoadSafe India: IBM National Hackathon 2026',
    shortTitle: 'RoadSafe India',
    category: 'Software',
    status: 'Hackathon project',
    timeframe: '2026',
    visibility: 'public',
    cluster: 'AI/ML',
    summary:
      'Road-safety intelligence platform built on public crash data for Bengaluru traffic-police stations, featuring risk scoring, forecasting, explainable ML, and simulation.',
    problem:
      'Traffic-police station teams need accessible spatial and temporal tooling to inspect crash risk patterns and evaluate interventions across stations.',
    built: [
      'Built the frontend interfaces and UX workflows for exploring station-level crash risk scoring, forecasting, explainable ML outputs, and scenario simulations.',
      'Handled end-to-end frontend testing and QA across the hackathon prototype.',
    ],
    outcome: 'Selected among the Top 10 national teams at IBM National Hackathon 2026.',
    stack: ['HTML', 'CSS', 'JavaScript', 'Responsive UI'],
    details: [
      'Top 10 national team — IBM National Hackathon 2026',
      'Role: frontend development, UX design, testing, and QA',
      'Built on public crash data for Bengaluru traffic-police stations',
    ],
    links: [
      {
        label: 'GitHub repository',
        url: 'https://github.com/IAteNoodles/IBM2K26',
        kind: 'repo',
      },
    ],
  },
  {
    id: 'movieverse',
    title: 'MovieVerse: movie-ticket booking backend',
    shortTitle: 'MovieVerse',
    category: 'Software',
    status: 'Implemented',
    visibility: 'public',
    cluster: 'Backend',
    summary:
      'Transactional Spring Boot and MySQL backend covering movies, theatres, shows, seats, and bookings with database-enforced seat consistency.',
    problem:
      'Concurrent booking requests for the same show seat can easily cause double bookings or leave partial database records if seat links and transactions are not strictly enforced.',
    built: [
      'Structured a layered Controller, Service, and Repository architecture using Java 21, Spring Boot, Spring Data JPA, and Hibernate over MySQL 8.4.',
      'Modelled a dedicated BookingSeat entity so a single booking can hold multiple seats cleanly.',
      'Enforced a unique constraint on show_id + seat_id to prevent double-booking the same seat in a show, paired with @Transactional boundaries so partial booking states do not persist.',
      'Containerised the application and database setup with Docker, Docker Compose, and Maven.',
    ],
    outcome:
      'Implemented transactional seat-booking backend focused on relational consistency. Scope is strictly core booking consistency (no payments, JWT auth, microservices, or production claims).',
    stack: ['Java', 'Spring Boot', 'Spring Data JPA', 'Hibernate', 'MySQL', 'Docker', 'Docker Compose', 'Maven'],
    details: [
      'Java 21, Spring Boot, MySQL 8.4',
      'Unique constraint on show_id + seat_id',
      'BookingSeat join entity + @Transactional boundaries',
    ],
    links: [
      {
        label: 'GitHub repository',
        url: 'https://github.com/nandita-dot/MovieVerse-',
        kind: 'repo',
      },
    ],
    architecture: {
      label: 'Layered backend architecture',
      isPlanned: false,
      caption: 'Hover or focus any layer to inspect its responsibility in MovieVerse.',
      layers: [
        {
          id: 'client',
          label: 'Client',
          role: 'Sends REST requests for movie schedules, showtimes, and multi-seat booking operations.',
          group: 'flow',
        },
        {
          id: 'controllers',
          label: 'Controllers',
          role: 'Expose REST API endpoints and validate incoming booking and catalogue payloads.',
          group: 'flow',
        },
        {
          id: 'service',
          label: 'Service layer',
          role: 'Coordinates seat checks and wraps multi-seat booking creation inside @Transactional boundaries.',
          group: 'flow',
        },
        {
          id: 'repository',
          label: 'Repository layer',
          role: 'Spring Data JPA interfaces for users, movies, theatres, shows, seats, bookings, and BookingSeat.',
          group: 'flow',
        },
        {
          id: 'hibernate',
          label: 'Hibernate',
          role: 'Maps JPA entities and translates booking state changes into SQL statements.',
          group: 'flow',
        },
        {
          id: 'mysql',
          label: 'MySQL',
          role: 'MySQL 8.4 storage enforcing the unique (show_id, seat_id) constraint to block duplicate seat bookings.',
          group: 'flow',
        },
      ],
    },
  },
  {
    id: 'revia',
    title: 'Revia: food recognition and recipe recommendation',
    shortTitle: 'Revia',
    category: 'Software',
    status: 'Implemented',
    visibility: 'public',
    cluster: 'AI/ML',
    summary:
      'Web application that identifies ingredients from uploaded food images and generates structured JSON recipes rendered as dynamic recipe cards.',
    problem:
      'Turning raw food photos into usable cooking steps requires reliable multimodal extraction paired with resilient asynchronous UI state.',
    built: [
      'Encoded food images to Base64 and sent requests to the Gemini multimodal API for ingredient identification.',
      'Parsed structured JSON responses into dynamic recipe cards with asynchronous API state and error handling.',
      'Persisted user theme preferences in localStorage.',
    ],
    outcome: 'Implemented responsive web client with structured recipe output and client-side error handling.',
    stack: ['HTML', 'CSS', 'JavaScript', 'Gemini multimodal API'],
    details: [
      'Base64 food image encoding',
      'Structured JSON recipe generation',
      'Async error handling and localStorage theme state',
    ],
    links: [],
  },
  {
    id: 'ledgerflow',
    title: 'LedgerFlow: payments, ledger and reconciliation platform',
    shortTitle: 'LedgerFlow',
    category: 'Software',
    status: 'In progress',
    timeframe: 'Started 23 Nov 2026',
    targetRelease: 'Target release: 14 Feb 2027',
    visibility: 'public',
    cluster: 'Backend',
    isInProgressDesign: true,
    summary:
      'Payments, append-only double-entry ledger, and reconciliation platform currently being built with one teammate against a simulated bank (no real money or card data).',
    problem:
      'Payment systems fail in subtle ways—timeouts, duplicate callbacks, delayed settlements, and mismatched bank statements—that require strict idempotency, verifiable ledgers, and safe reconciliation.',
    built: [
      'Designed to create payments using idempotency keys and a strict state machine that permits legal transitions only.',
      'Designed to maintain an append-only double-entry ledger where each entry stores a SHA-256 hash of the previous entry for point-in-time balance queries and tamper detection.',
      'Building an Invariant Auditor to continuously verify core accounting rules (debits equal credits, no negative merchant payable, every captured payment has a ledger entry).',
      'Designing "Chaos Bank", a separate simulated bank that injects timeouts, duplicate callbacks, delayed settlements, and wrong amounts.',
      'Designed to ingest bank statements, match lines, and list reconciliation breaks, paired with a Spring AI copilot that explains breaks with retrieved evidence, cause category, and confidence while leaving decisions to a human (AI never moves money), evaluated against seeded breaks.',
      'Enforcing modular boundaries with Spring Modulith and ArchUnit, with a plan to extract two modules into services over Kafka.',
    ],
    outcome:
      'In progress (target release 14 Feb 2027). Built and deployed like a production system (HTTPS, monitoring, CI/CD, tests) using a simulated bank only.',
    stack: [
      'Java',
      'Spring Boot',
      'PostgreSQL',
      'Spring AI',
      'Kafka',
      'Spring Modulith',
      'Resilience4j',
      'React',
      'TypeScript',
      'Docker',
      'GitHub Actions',
    ],
    details: [
      'In progress — started 23 Nov 2026, target 14 Feb 2027',
      'Built with one teammate; bank is simulated (no real funds)',
      'Planned modular monolith + Chaos Bank architecture',
    ],
    links: [],
    architecture: {
      label: 'Planned design — modular monolith and simulated bank',
      isPlanned: true,
      caption: 'Planned architecture only (in progress). Hover or focus a module to inspect its designed role.',
      layers: [
        {
          id: 'payment',
          label: 'payment',
          role: 'Designed to create payments with idempotency keys and enforce legal state-machine transitions only.',
          group: 'monolith',
        },
        {
          id: 'ledger',
          label: 'ledger',
          role: 'Designed as an append-only double-entry ledger storing a chained SHA-256 hash per entry.',
          group: 'monolith',
        },
        {
          id: 'settlement',
          label: 'settlement',
          role: 'Planned module to track merchant settlement cycles and payable balances.',
          group: 'monolith',
        },
        {
          id: 'risk',
          label: 'risk',
          role: 'Planned module for payment risk checks prior to processing.',
          group: 'monolith',
        },
        {
          id: 'reconciliation',
          label: 'reconciliation',
          role: 'Designed to ingest bank statements, match lines, flag breaks, and feed the human-in-the-loop Spring AI copilot.',
          group: 'monolith',
        },
        {
          id: 'webhook',
          label: 'webhook',
          role: 'Planned module to handle inbound bank callbacks and outbound merchant notifications.',
          group: 'monolith',
        },
        {
          id: 'audit',
          label: 'audit',
          role: 'Houses the Invariant Auditor verifying debits-equal-credits, non-negative merchant payables, and ledger completeness.',
          group: 'monolith',
        },
        {
          id: 'chaos-bank',
          label: 'Chaos Bank (simulated)',
          role: 'Separate simulated bank that injects timeouts, duplicate callbacks, delayed settlements, and wrong amounts.',
          group: 'external',
        },
      ],
    },
  },
  {
    id: 'issue-escalation-research',
    title: 'Predicting customer issue escalation',
    shortTitle: 'Issue Escalation Research',
    category: 'Research',
    status: 'Submitted, awaiting decision',
    visibility: 'public',
    cluster: 'AI/ML',
    isInProgressDesign: true,
    researchId: 'escalation-paper',
    summary:
      'IEEE-style conference paper testing whether seven temporal signals predict which customer-feedback issues will escalate soon, using chronological walk-forward validation.',
    problem:
      'Support and product teams need early warning of emerging customer-feedback issues before they escalate in severity, without relying on leaky random splits.',
    built: [
      'Led much of the research across a four-person team, building on the implemented feedback intelligence system.',
      'Engineered seven temporal features across Foodpanda, Uber Eats, and Zomato review data: frequency, prevalence, prevalence growth, growth acceleration, negative ratio, negative ratio change, and persistence.',
      'Ran a frozen experiment on 1,003 observable issue-level observations (614 train, 389 test) with chronological split, 5-fold chronological walk-forward CV, a 2-month purge, PR-AUC evaluation, and TreeSHAP for Random Forest explanations.',
    ],
    outcome:
      'Submitted, awaiting decision. In cross-validation (mean PR-AUC), Logistic Regression (0.3739) scored higher than Random Forest (0.3191), Severity baseline (0.2090), and Majority (0.1975). Results show associations, not causes.',
    stack: ['Python', 'scikit-learn', 'Random Forest', 'TreeSHAP', 'Pandas', 'NLP'],
    details: [
      '1,003 observations (614 train / 389 test), chronological split',
      '5-fold walk-forward CV with 2-month purge',
      'Logistic Regression (0.3739) outperformed Random Forest (0.3191)',
    ],
    links: [],
  },
  {
    id: 'sensor-drift-chapter',
    title: 'Sensor drift in IoT: machine-learning-based detection and compensation',
    shortTitle: 'IoT Sensor Drift Chapter',
    category: 'Research',
    status: 'Submitted, awaiting decision',
    timeframe: '2026',
    visibility: 'public',
    cluster: 'Hardware and IoT',
    isInProgressDesign: true,
    researchId: 'sensor-drift-review',
    summary:
      'Book chapter in Advances in Sensors and Internet of Things (Volume 6S3, 2026, IIP International Publishers) reviewing ML techniques, edge constraints, and open gaps in sensor drift.',
    problem:
      'Deployed IoT sensors degrade and drift over time, while edge hardware tightly constrains memory, compute, energy, and latency for drift compensation models.',
    built: [
      'Authored a structured literature review comparing ML approaches for detecting, predicting, and compensating sensor drift in IoT systems (review only, not a new algorithm).',
      'Catalogued seven persistent research gaps including limited real-world validation, ground-truth dependence, edge constraints, nonlinear drift, generalisation, explainability, and long-term validation.',
      'Synthesised five future directions: lightweight edge models, online and continual learning, self-calibrating networks, explainable drift detection, and federated learning.',
    ],
    outcome:
      'Submitted, awaiting decision. Scheduled in "Advances in Sensors and Internet of Things", Volume 6S3, 2026, IIP International Publishers.',
    stack: ['Machine Learning', 'Edge Computing', 'IoT Systems'],
    details: [
      'Literature review book chapter (not a new algorithm)',
      'IIP International Publishers, Vol. 6S3 (2026)',
      'Compares detection, prediction, and compensation under edge constraints',
    ],
    links: [],
  },
  {
    id: 'butterfly-claw-clip',
    title: 'Butterfly claw clip: servo-driven mechanical hair clip',
    shortTitle: 'Butterfly Claw Clip',
    category: 'Hardware',
    status: 'Completed prototype',
    timeframe: 'November 2026',
    visibility: 'public',
    cluster: 'Hardware and IoT',
    summary:
      'A butterfly-themed mechanical hair claw clip whose wings flap via a servo motor, recreated with two friends from an Instagram design as a gift for her sister.',
    problem:
      'Translating an online mechanical clip concept into a compact, functioning wearable prototype where 3D-printed butterfly wings move smoothly via servo actuation.',
    built: [
      'Recreated the mechanism with two friends, combining 3D-printed butterfly wings with mechanical assembly and embedded coding for servo-driven wing flapping.',
      'Iterated on assembly fit and wing motion through hands-on prototyping.',
    ],
    outcome: 'Completed working physical prototype in November 2026 as a gift for her sister.',
    stack: ['Servo motor control', '3D printing', 'Embedded programming', 'Electronics prototyping'],
    details: [
      'Completed prototype (November 2026)',
      'Servo-driven flapping wing mechanism',
      'Built collaboratively with two friends',
    ],
    links: [],
  },
  {
    id: 'iot-project-pending',
    title: 'IoT project',
    shortTitle: 'IoT Project',
    category: 'Hardware',
    status: 'In progress',
    visibility: 'hidden',
    cluster: 'Hardware and IoT',
    summary: 'Pending details from /content/iot-project.md.',
    problem: 'Pending.',
    built: [],
    outcome: 'Pending.',
    stack: [],
    details: [],
    links: [],
  },
];
