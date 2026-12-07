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
      'Implemented full pipeline and dashboard; data audit covered 535,320 dated one-star reviews spanning May 2011 to September 2020.',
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
      '535,320 dated one-star reviews audited (May 2011–September 2020)',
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
    title: 'RoadSafe: IBM National Hackathon 2026',
    shortTitle: 'RoadSafe',
    category: 'Software',
    status: 'Hackathon project',
    timeframe: '2026',
    visibility: 'public',
    cluster: 'AI/ML',
    summary:
      'Road-safety intelligence platform built on public crash data for traffic-police stations, featuring risk scoring, forecasting, explainable ML, and simulation.',
    problem:
      'Traffic-police station teams need accessible spatial and temporal tooling to inspect crash risk patterns and evaluate interventions across stations.',
    built: [
      'Handled frontend development and UX design for exploring station-level crash risk scoring, forecasting, explainable ML outputs, and scenario simulations.',
      'Owned end-to-end testing and QA across the hackathon prototype.',
    ],
    outcome: 'Selected among the Top 10 national teams at IBM National Hackathon 2026.',
    stack: ['HTML', 'CSS', 'JavaScript', 'Responsive UI'],
    details: [
      'Top 10 national team — IBM National Hackathon 2026',
      'Role: frontend development, UX design, testing, and QA',
      'Built on public crash data for traffic-police stations',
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
      'Movie-ticket booking backend covering users, movies, theatres, shows, seats, bookings, and booking-to-seat relationships, built around data consistency when several users try to book the same seat.',
    problem:
      'Concurrent booking requests for the same show seat can easily cause double bookings or leave partial database records if booking-to-seat links and transactions are not strictly enforced.',
    built: [
      'Structured a layered Controller, Service, and Repository architecture using Java 21, Spring Boot, Spring Data JPA, and Hibernate over MySQL 8.4.',
      'Modelled users, movies, theatres, shows, seats, bookings, and a separate BookingSeat entity so one booking can hold several seats.',
      'Enforced a unique constraint on show and seat to prevent the same seat from being booked twice for a show, paired with @Transactional boundaries so partial bookings do not persist.',
      'Containerised the application and database setup with Docker, Docker Compose, and Maven.',
    ],
    outcome:
      'Implemented backend focused strictly on core booking consistency (does not claim payments, JWT authentication, microservices, or production use).',
    stack: ['Java 21', 'Spring Boot', 'Spring Data JPA', 'Hibernate', 'MySQL 8.4', 'Docker', 'Docker Compose', 'Maven'],
    details: [
      'Java 21, Spring Boot, MySQL 8.4',
      'Separate BookingSeat entity for multi-seat bookings',
      'Unique constraint on (show, seat) + @Transactional boundaries',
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
    targetRelease: 'Planned release: 14 Feb 2027',
    visibility: 'public',
    cluster: 'Backend',
    isInProgressDesign: true,
    summary:
      'A payments, ledger, and reconciliation platform being built with one teammate against a bank that is always simulated (never real money). Nandita owns the Processing Edge.',
    problem:
      'Payment systems encounter timeouts, duplicate callbacks, delayed settlements, and mismatched amounts—requiring safe bank simulation, risk checks, webhooks, reconciliation, and operator visibility.',
    built: [
      'Overall platform (team): designed to support idempotent payments, an append-only hash-chained double-entry ledger, and an invariant auditor against a simulated bank (never real money).',
      'Nandita’s half — Processing Edge: building Chaos Bank (a simulated bank that can time out, send duplicate callbacks, delay settlements, and return wrong amounts).',
      'Processing Edge: building risk checks, reconciliation, webhooks, and an Ops Console.',
      'Processing Edge: building an AI reconciliation copilot (Spring AI) with an evaluation harness.',
    ],
    outcome:
      'In progress (started 23 Nov 2026, planned release 14 Feb 2027). Built with one teammate against a simulated bank only.',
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
      'In progress — started 23 Nov 2026, planned release 14 Feb 2027',
      'Nandita’s half: Processing Edge (Chaos Bank, risk checks, reconciliation, webhooks, AI copilot + eval harness, Ops Console)',
      'Overall platform built with one teammate; bank is always simulated (never real money)',
    ],
    links: [],
    architecture: {
      label: 'Planned design — team platform & Processing Edge (Nandita’s half)',
      isPlanned: true,
      caption: 'Planned architecture only (in progress). Hover or focus a module to inspect its role.',
      layers: [
        {
          id: 'payment',
          label: 'payment (team)',
          role: 'Team platform module designed to handle idempotent payments.',
          group: 'monolith',
        },
        {
          id: 'ledger',
          label: 'ledger & auditor (team)',
          role: 'Team platform module designed as an append-only hash-chained double-entry ledger with an invariant auditor.',
          group: 'monolith',
        },
        {
          id: 'risk',
          label: 'risk checks (yours)',
          role: 'Processing Edge (Nandita’s half): building pre-processing risk checks.',
          group: 'monolith',
        },
        {
          id: 'reconciliation',
          label: 'reconciliation (yours)',
          role: 'Processing Edge (Nandita’s half): building statement ingestion, matching, and discrepancy reconciliation.',
          group: 'monolith',
        },
        {
          id: 'webhook',
          label: 'webhooks (yours)',
          role: 'Processing Edge (Nandita’s half): building inbound and outbound webhook handling.',
          group: 'monolith',
        },
        {
          id: 'ai-copilot',
          label: 'AI copilot + eval (yours)',
          role: 'Processing Edge (Nandita’s half): building an AI reconciliation copilot (Spring AI) paired with an evaluation harness.',
          group: 'monolith',
        },
        {
          id: 'ops-console',
          label: 'Ops Console (yours)',
          role: 'Processing Edge (Nandita’s half): building operator tooling for inspecting breaks and system state.',
          group: 'monolith',
        },
        {
          id: 'chaos-bank',
          label: 'Chaos Bank (simulated · yours)',
          role: 'Processing Edge (Nandita’s half): simulated bank that can time out, send duplicate callbacks, delay settlements, and return wrong amounts (never real money).',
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
      'IEEE-style conference paper exploring whether multiple temporal signals covering issue volume, trend, and sentiment context can provide early indications of escalating customer-feedback issues.',
    problem:
      'Support and product teams need early warning of emerging customer-feedback issues before they become severe, evaluated without future leakage.',
    built: [
      'Four student authors under faculty guidance, Acharya Institute of Technology, building on the implemented Customer Feedback Intelligence System.',
      'Analysed 535,320 dated one-star reviews across 3 platforms (Foodpanda, Uber Eats, and Zomato) and 9 issue categories spanning May 2011 to September 2020.',
      'Evaluated multiple temporal signals covering issue volume, trend, and sentiment context under strict chronological validation with leakage controls and TreeSHAP explainability.',
    ],
    outcome:
      'Submitted, awaiting decision. No single model won on every measure: Logistic Regression scored higher on PR-AUC while Random Forest was stronger at ranking the top 20% of flagged issues. Findings are associations, not causes.',
    stack: ['Python', 'scikit-learn', 'Random Forest', 'TreeSHAP', 'Pandas', 'NLP'],
    details: [
      '535,320 dated one-star reviews · 3 platforms · 9 issue categories (May 2011–Sept 2020)',
      'Strict chronological validation with leakage controls',
      'Submitted, awaiting decision · TreeSHAP explainability',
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
      'Book chapter in Advances in Sensors and Internet of Things (Volume 6S3, 2026) reviewing ML techniques, edge constraints, and open gaps in sensor drift (a literature review, not a new algorithm).',
    problem:
      'Deployed IoT sensors degrade and drift over time, while edge hardware tightly constrains memory, compute, energy, and latency for drift compensation models.',
    built: [
      'Authored a structured literature review comparing ML approaches for detecting, predicting, and compensating sensor drift in IoT systems (not a new algorithm).',
      'Catalogued seven persistent research gaps including limited real-world validation, ground-truth dependence, edge constraints, nonlinear drift, generalisation, explainability, and long-term validation.',
      'Synthesised five future directions: lightweight edge models, online and continual learning, self-calibrating networks, explainable drift detection, and federated learning.',
    ],
    outcome:
      'Submitted, awaiting decision. Book chapter in "Advances in Sensors and Internet of Things", Volume 6S3, 2026 (literature review, not a new algorithm).',
    stack: ['Machine Learning', 'Edge Computing', 'IoT Systems'],
    details: [
      'Submitted, awaiting decision · Literature review (not a new algorithm)',
      'Advances in Sensors and Internet of Things, Vol. 6S3 (2026)',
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
      'A butterfly-themed hair claw clip whose wings flap using a servo motor, recreated from an Instagram design with two friends as a gift for her sister.',
    problem:
      'Translating an online mechanical clip concept into a compact, functioning wearable prototype where 3D-printed butterfly wings flap smoothly via a servo motor.',
    built: [
      'Vishnu designed and 3D-printed the butterfly wings.',
      'Arun and Nandita handled mechanical assembly and embedded coding on an Arduino Uno using the Arduino IDE to drive the servo-actuated wing movement.',
      'Completed iterative rapid prototyping in November 2026 as a gift for her sister.',
    ],
    outcome: 'Completed prototype in November 2026 as a gift for her sister.',
    stack: [
      'Servo motor control',
      '3D printing',
      'Arduino Uno',
      'Arduino IDE',
      'Embedded programming',
      'Mechanical assembly',
      'Rapid prototyping',
    ],
    details: [
      'Completed prototype (November 2026)',
      'Vishnu: 3D-printed wing design · Arun & Nandita: assembly & Arduino Uno code',
      'Recreated from an Instagram design as a gift for her sister',
    ],
    links: [],
  },
];
