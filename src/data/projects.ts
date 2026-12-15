import prepboxLanding from "../assets/projects/prepbox-landing.webp";
import interviewForYouHome from "../assets/projects/interviewforyou.png";
import interviewForYouLanding from "../assets/projects/interviewLandingPage.png";
import grahamantraHome from "../assets/projects/grahamantra-home.webp";
import icrPipeline from "../assets/projects/incountryrepresentative.png";
import icrTrend from "../assets/projects/incountryrepresentative-trend.png";
import icrOutcomes from "../assets/projects/incountryrepresentative-outcomes.png";
import globalSathiDashboard from "../assets/projects/globalsathi.png";
import heiNexusHome from "../assets/projects/heinexus-home.webp";
import icaptainHome from "../assets/projects/icaptain-home.webp";
import type { Project, Repository, SiteLink } from "../types/project";

const icrSite: SiteLink = {
  label: "incountryrepresentative.com",
  href: "https://incountryrepresentative.com",
  available: true,
};

const globalSathiSite: SiteLink = {
  label: "globalsathi.com",
  href: "https://globalsathi.com",
  available: true,
};

/** What passes between In-Country Representative and Interview For You. */
const interviewIntegration = [
  "Student invitations",
  "Quota allocation",
  "Interview access",
];

/** One private repository holds In-Country Representative, Global Sathi and Interview For You. */
const uggRepository: Repository = { visibility: "private" };

export const projects: Project[] = [
  {
    slug: "international-education",
    title: "In-Country Representative & Global Sathi",
    category: "Multi-tenant SaaS / Study-abroad CRM",
    context: "Independent build",
    summary:
      "A multi-tenant SaaS platform connecting study-abroad agencies with universities. In-Country Representative gives each agency a branded CRM to manage inquiries, leads, applications, documents and commissions, while Global Sathi provides the head-office console for university catalogues, agency approvals and application reviews. Both platforms share one backend and database, replacing fragmented paper-based workflows, spreadsheets and manual coordination.",
    cardSummary:
      "A white-label CRM for study-abroad agencies, and the head-office console that links them to universities.",
    role: "Sole developer: both Next.js apps, the shared NestJS API, the database and deployment",
    coreTech: ["Next.js", "NestJS", "PostgreSQL", "Prisma", "TypeScript", "Fly.io", "Cloudflare R2"],
    stack: {
      Frontend: [
        "Next.js",
        "TypeScript",
        "Tailwind CSS",
        "shadcn/ui",
        "TanStack Query",
        "React Hook Form",
        "Zod",
        "Recharts",
      ],
      Backend: ["NestJS", "Node.js", "Express.js", "Passport JWT", "REST API"],
      Database: ["PostgreSQL", "Prisma"],
      "Infrastructure & tools": [
        "Docker",
        "Fly.io",
        "GitHub Actions",
        "Cloudflare R2",
        "AWS SES",
        "Turborepo",
        "pnpm",
        "Jest",
      ],
    },
    sites: [icrSite, globalSathiSite],
    repository: uggRepository,
    related: {
      slug: "interview-for-you",
      note: "In-Country Representative integrates with Interview For You, an independently developed AI interview preparation platform. Agencies invite their students and allocate interview quotas from the CRM; students then use Interview For You on its own to record mock interviews and receive AI evaluation reports. The integration connects application management with interview preparation without merging the two products or their platforms.",
      integration: interviewIntegration,
    },
    ecosystem: {
      description: "Study-abroad CRM and head-office management platform",
      areas: [
        "Agency management",
        "Student management",
        "Application processing",
        "Interview quotas",
      ],
    },
    featured: {
      summary:
        "A white-label vertical CRM and operations platform connecting education consultancies, students, and universities for study abroad applications.",
      stack: ["Next.js", "NestJS", "PostgreSQL", "Prisma"],
    },
    previews: [
      {
        src: icrPipeline,
        alt: "In-Country Representative pipeline dashboard with filters for year, country, intake, university, stream and date range, and stage tiles from application submitted through offer granted, fee paid, CAS requested and granted, to visa lodged, granted and rejected",
        caption: "Live product: In-Country Representative application pipeline",
        address: "incountryrepresentative.com",
        width: 1623,
        height: 563,
      },
      {
        src: globalSathiDashboard,
        alt: "Global Sathi platform dashboard with totals for consultancies, students and applications, a platform growth chart and an application pipeline breakdown",
        caption: "Live product: Global Sathi platform overview",
        address: "globalsathi.com",
        width: 1585,
        height: 721,
      },
      {
        src: icrTrend,
        alt: "In-Country Representative monthly trend chart of applications submitted and visas granted over the last 12 months, beside cards for visa conversion rate and the largest drop-off between stages",
        caption:
          "Live product: In-Country Representative monthly trend and conversion",
        address: "incountryrepresentative.com",
        width: 1585,
        height: 467,
      },
      {
        src: icrOutcomes,
        alt: "In-Country Representative visa outcomes donut with granted, rejected and awaiting counts, beside a bar chart of applications by intake month",
        caption:
          "Live product: In-Country Representative visa outcomes and intakes",
        address: "incountryrepresentative.com",
        width: 1585,
        height: 410,
      },
    ],
    platforms: [
      {
        name: "In-Country Representative",
        site: icrSite,
        audience: "Agency owners and staff",
        purpose:
          "The CRM each agency runs its business on, branded with the agency's own colours and logo.",
      },
      {
        name: "Global Sathi",
        site: globalSathiSite,
        audience: "Head-office super admins",
        purpose:
          "The head-office console and the one mediator between every agency and the universities.",
      },
    ],
    capabilities: [
      {
        title: "Inquiry to application",
        description: "Turn public inquiries into tracked leads and structured applications.",
        icon: "inbox",
        tags: ["3-step inquiry form", "4-step wizard", "Saved drafts"],
      },
      {
        title: "Head-office approvals",
        description: "Review agency registrations, application documents and commission access.",
        icon: "shield",
        tags: ["Document-level review", "Bulk approval"],
      },
      {
        title: "Offer and visa tracking",
        description: "Track offer letters, COEs and visa decisions after acceptance.",
        icon: "route",
        tags: ["29 statuses", "Chat per application"],
        previewIndex: 3,
      },
      {
        title: "Pipeline analytics",
        description: "Monitor eight application stages with filters and monthly trends.",
        icon: "chart",
        tags: ["8 stages", "6 filters"],
        previewIndex: 2,
      },
    ],
    challenges: [
      {
        title: "Multi-tenant security and agency isolation",
        problem: "Every agency shares the same database. A user could try to reach another agency's student records by changing an id in an API request, and four staff roles need different access.",
        decision: "Enforce isolation and permissions in the backend, and treat frontend checks as a convenience only.",
        implementation: "The API resolves the agency, role and approval status from the database on every request. Each record lookup is scoped by both record id and agency id, so another agency's record returns 404. A shared permission map drives the API guard and the UI menus, and the guard denies any route that declares no permission.",
        evidence: "A spec fails the build when a route lacks its guards. An HTTP role matrix covers each role, including a token with a stale role. Real-PostgreSQL tests confirm that cross-agency access is rejected.",
        story: {
          tag: "Security",
          summary: "Every agency shares infrastructure, but its users must only reach their own students and applications.",
          visual: { kind: "flow", steps: [{ label: "Authenticated request", detail: "User, role and agency loaded from the database" }, { label: "Permission guard", detail: "Role and permission checked; denies by default" }, { label: "Agency-scoped query", detail: "Record id + agency id" }], result: "Authorised data, or 404" },
          facts: ["4 agency roles", "9 permissions", "API + UI enforcement"],
          outcome: "A role change applies on the next request. Cross-agency access is rejected in HTTP tests and in tests against a real PostgreSQL database.",
        },
      },
      {
        title: "From duplicated agency records to one canonical catalogue",
        problem: "Universities were owned per agency. Two agencies representing the same university kept separate copies that drifted apart, and deleting an agency deleted its universities.",
        decision: "Consolidate duplicated universities into canonical records owned by head office, while preserving each agency's associations and dependent data.",
        implementation: "A hand-written migration merged duplicates onto a canonical record, kept each agency's link to it and repointed all child rows. It was rehearsed on a scratch database seeded with deliberate collisions. New entries now pass a unique index on a normalised name, country and city, and a similarity warning.",
        evidence: "Every agency kept its links. HTTP tests guard the change: reintroducing agency-owned creation fails the suite.",
        story: {
          tag: "Data architecture",
          summary: "Each agency kept its own copy of the same universities, and the copies drifted apart.",
          visual: { kind: "beforeAfter", before: { heading: "Agency-owned copies", boxes: [{ label: "University X", detail: "Agency A's copy" }, { label: "University X", detail: "Agency B's copy" }], caption: "Separate records drift apart." }, after: { heading: "Global catalogue", boxes: [{ label: "University X", detail: "Canonical record" }, { label: "Agency A link" }, { label: "Agency B link" }], caption: "One record, with agency associations." } },
          facts: ["Hand-written migration", "Normalised uniqueness", "Regression tests"],
          outcome: "Head office owns the catalogue, and every agency kept its links to it.",
        },
      },
      {
        title: "Eliminating a critical infrastructure dependency",
        problem: "Redis handled authentication sessions, sign-up and password-reset codes, and rate limiting, and the global rate limiter called it on every request. When the hosted Redis account was suspended, requests across the application started failing.",
        decision: "Remove Redis from authentication and keep this short-lived state in the PostgreSQL database the platform already depends on.",
        implementation: "Replaced seven categories of short-lived authentication state with three PostgreSQL tables. Rate limits update in one atomic INSERT … ON CONFLICT … RETURNING statement. A refresh token is consumed by deleting it, which prevents reuse. Codes are stored as hashes only, and expired rows are removed on the next write.",
        evidence: "Removed the external Redis dependency from the authentication flow, leaving one fewer service to run. The full authentication flow was verified against the real API with Redis stopped.",
        story: {
          tag: "Reliability",
          summary: "When the hosted Redis account was suspended, requests across the application started failing.",
          visual: { kind: "split", isLeftRemoved: true, connector: "moved to", left: { heading: "Redis (removed)", boxes: [{ label: "Sessions" }, { label: "Sign-up and reset codes" }, { label: "Lockouts and code limits" }], caption: "An external service on the path of every request." }, right: { heading: "PostgreSQL tables", boxes: [{ label: "RefreshToken", detail: "Consumed by deleting it" }, { label: "AuthCode", detail: "Stored as hashes" }, { label: "AuthRateLimit", detail: "Atomic upsert" }], caption: "Inside the database the platform already runs on." } },
          facts: ["7 kinds of state", "3 tables", "No cron job"],
          outcome: "Authentication no longer depends on Redis, and the platform runs one fewer external service. The full flow was verified with Redis stopped.",
        },
      },
    ],
    architecture: {
      nodes: [
        {
          id: "icr",
          name: "In-Country Representative",
          tech: "Next.js · agency app",
          role: "Leads, applications, documents, staff, commissions",
          tier: "Clients",
        },
        {
          id: "gs",
          name: "Global Sathi",
          tech: "Next.js · head-office app",
          role: "Catalogue, application review, agency approvals",
          tier: "Clients",
        },
        {
          id: "api",
          name: "Shared API",
          tech: "NestJS · Fly.io",
          role: "Permission guards, agency-scoped queries, email outbox",
          tier: "Services",
        },
        {
          id: "db",
          name: "PostgreSQL",
          tech: "Prisma · Neon",
          role: "One database for both apps",
          tier: "Data & integrations",
        },
        {
          id: "r2",
          name: "Cloudflare R2",
          tech: "S3 API",
          role: "Application and agency documents",
          tier: "Data & integrations",
          isExternal: true,
        },
        {
          id: "ses",
          name: "AWS SES",
          tech: "SMTP",
          role: "Codes, notifications, forwarded email",
          tier: "Data & integrations",
          isExternal: true,
        },
        {
          id: "whatsapp",
          name: "WhatsApp Cloud API",
          tech: "HTTPS",
          role: "Campaign messages",
          tier: "Data & integrations",
          isExternal: true,
        },
        {
          id: "interview",
          name: "Interview For You",
          tech: "Reached through one integration endpoint",
          role: "Recorded mock interviews and AI evaluation",
          tier: "Data & integrations",
          externalParts: ["Next.js app", "FastAPI service", "Own PostgreSQL database"],
        },
      ],
      links: [
        { from: "icr", to: "api", label: "REST with JWT, agency routes" },
        { from: "gs", to: "api", label: "REST with JWT, /admin routes only" },
        {
          from: "api",
          to: "db",
          label: "Prisma; every agency query scoped by agency",
        },
        {
          from: "api",
          to: "r2",
          label:
            "Uploads go through the API; private files by 5-minute signed URL",
        },
        {
          from: "api",
          to: "ses",
          label: "Transactional outbox with retries",
        },
        {
          from: "api",
          to: "whatsapp",
          label: "Campaign messages sent by head office",
        },
        {
          from: "api",
          to: "interview",
          label: "Server-to-server /internal routes with a shared service key",
        },
      ],
    },
    outcomes: [
      "Both platforms are live in production, served by one shared API.",
      "Authentication runs on PostgreSQL alone, with no external Redis dependency.",
      "Database migrations run as a release step, so a failing migration stops the deploy and the old version keeps serving.",
    ],
    validation: [
      "Local benchmark, not a production figure: with 20,000 applications and 50,000 leads, every dashboard and list query had a median under 45 ms on a local PostgreSQL database.",
      "Tenant isolation is tested at three levels: route guards, an HTTP role matrix and real-database tests with two agencies.",
    ],
    stats: [
      { value: "4", label: "agency roles" },
      { value: "9", label: "permissions" },
      { value: "8", label: "pipeline stages" },
      { value: "29", label: "processing statuses" },
      { value: "62", label: "database models" },
      { value: "85", label: "API test files" },
      { value: "1,459", label: "API test cases" },
      { value: "< 45 ms", label: "median query time in a local benchmark at 20,000 applications" },
    ],
    statsAsOf: "15 December 2026",
    deepDive: [
      {
        title: "Architecture and security",
        topics: [
          {
            title: "Why two apps and one API",
            points: [
              "Agencies and head office are different audiences with different trust levels, so each gets its own deployable Next.js app. Both call one NestJS REST API, which holds every business rule once.",
              "The agency app carries the public surface (landing page, registration, the inquiry form) and a permission-based model. The head-office app has only a login route and a single role check. One app would need both models in every route guard and menu.",
              "Cross-agency code (agency approval, bulk email, all-agency lists) never ships in the agency bundle, and each app has its own origin, cookies and CORS entry.",
              "Each app has its own Dockerfile and deploy pipeline, so a head-office release cannot break live agencies.",
              "The API is organised by business module. In each module the agency controller and the admin controller sit side by side and share selects, mappers and validators, so a domain rule lives once and only the access path differs.",
              "Shared packages in one pnpm and Turborepo monorepo hold the database schema, permissions and pure domain rules, the API client and the UI components. A feature that touches both apps ships bottom-up in one pull request, and a shared change that breaks either app fails the build.",
            ],
          },
          {
            title: "Tenant isolation in detail",
            points: [
              "The JWT strategy loads the user's role, agency and agency approval status on each request, before any controller runs. No agency request carries an agency id in its body, query or headers, and validation rejects unknown fields.",
              "Three layers, in order: a valid token (401), then the role's permission and an approved agency (403), then the agency filter inside the query.",
              "Ids sent inside a request body (staff, university, application) must also resolve inside the caller's agency.",
              "The UI permission check is for experience only; the API is the authority.",
              "Deactivating a staff member deletes their refresh tokens, and the current access token stops working on the next request.",
            ],
          },
          {
            title: "Database design and queries",
            points: [
              "Leads and applications belong to an agency and carry its id. Countries, universities and courses form one global catalogue, which an agency reaches through the countries it operates in, so a new university is visible to the right agencies at once.",
              "Every dashboard panel uses one filter builder. It starts from the agency and adds a condition for each parameter sent (year, country, intake, university, stream, dates), so the numbers on one screen always agree. The grouped queries run in parallel.",
              "Eligibility search resolves a course's criteria from the course or from the university's per-degree defaults, and never excludes a student when nothing is stated.",
              "Every list is paginated with a capped page size, and composite indexes are shaped for specific queries, such as (stage, occurredAt) for the dashboard and (status, nextAttemptAt) for the outbox.",
            ],
          },
        ],
      },
      {
        title: "Business workflows and data integrity",
        topics: [
          {
            title: "Application lifecycle and revision history",
            points: [
              "An application moves through Draft, Submitted, Under review, Accepted and Rejected, and each later step is gated on the one before it.",
              "Submission is validated on the server: required documents, file types, and that the course belongs to the university. Drafts are saved on the server step by step.",
              "Head office approves or rejects each document, then accepts, rejects or reopens the application. The offer letter, COE and visa tracks (29 statuses) stay locked until acceptance.",
              "Two edits to the same application run one after the other behind a row lock, and an application cannot be edited after a decision.",
              "Every edit after submission becomes a numbered revision with before and after values, and a replaced file is archived, never deleted.",
              "Each pipeline stage is recorded once per application, enforced by a unique index, and dated when it happened. Rows that point at a user keep a name snapshot, so the history survives a deleted account.",
            ],
          },
          {
            title: "University catalogue consolidation",
            points: [
              "Universities were owned per agency: two agencies representing the same university kept diverging copies, and deleting an agency deleted its universities.",
              "A hand-written migration merged duplicates onto one canonical record, kept each agency's link to it, and repointed all child rows. It was rehearsed on a scratch database seeded with deliberate collisions.",
              "New entries pass two gates. A unique index on a normalised key (lowercased, accents and punctuation removed) blocks exact duplicates, even when two admins save at the same moment. A similarity score that expands abbreviations returns a warning the admin can override.",
              "The normalised city is stored as an empty string, never null, because Postgres treats nulls as distinct in a unique index.",
            ],
          },
        ],
      },
      {
        title: "Reliability and performance",
        topics: [
          {
            title: "Email outbox internals",
            points: [
              "Problem: Notification emails could be lost during a mail provider failure or a server restart, and sent twice after a retried request.",
              "Decision: Use a transactional outbox in PostgreSQL, instead of sending inside the request or adding a separate queue service.",
              "Implementation: Each email is saved in the same transaction as the change that triggers it, then sent in the background. An idempotency key per event prevents duplicate queueing. Workers claim rows with FOR UPDATE SKIP LOCKED. Failures retry up to five times with increasing waits, and stale locks are recovered after five minutes.",
              "Evidence: Unit tests cover the retry rules and real-database tests cover the outbox and scheduling. After a restart, queued and scheduled emails resume, because all state is in the database.",
              "The queue is a PostgreSQL table and the worker runs inside the API. A request starts a send pass in the background and does not wait for it.",
              "Retries wait 1 minute, 5 minutes, 15 minutes, then 1 hour. Permanent errors fail at once, the error text is kept, and an admin can requeue a failed email from the log.",
              "After a restart, queued rows are sent on boot, a row stuck in sending is reclaimed once its lock is 5 minutes old, and the next-due timer is rebuilt from the database.",
              "Each row records its status, attempts, last error, sent time and who caused the email.",
            ],
          },
          {
            title: "Diagnosing database compute exhaustion",
            points: [
              "Challenge: a fixed 15-second polling loop in the email outbox kept the serverless PostgreSQL database awake and used up its monthly compute allowance, although each query was fast.",
              "Approach: replaced fixed polling with scheduling from the data. After each pass the worker sets one timer for the earliest pending email and stays idle when nothing is due.",
              "Result: no database queries during idle periods, with scheduled delivery and restart recovery unchanged.",
            ],
          },
          {
            title: "Measured query performance",
            points: [
              "Method: the real dashboard service and the lead and application list queries, run against a throwaway PostgreSQL database with every migration applied and 20,000 applications, 50,000 leads and 66,400 stage events across 50 agencies. Each case ran 30 times after 3 warm-up runs, on 15 December 2026.",
              "For an agency holding a quarter of the data (5,000 applications, 12,500 leads), median times were: dashboard pipeline 9.9 ms, or 2.8 ms with country, intake and year filters; dashboard insights 21.2 ms; application list 5.2 ms and application search 16.2 ms; lead list 11.5 ms and lead search 41.4 ms.",
              "The application list uses its indexes well: page 1 took under 0.1 ms in the database, and search scans only the agency's own rows.",
              "Finding: lead queries read the whole lead table, because it has no index on the agency. A trial index on the test database cut lead search from 41.4 to 34.2 ms for this large agency, and helps an ordinary agency far more, because the index skips almost every other agency's rows. The index was then added as a migration.",
              "Finding: with no filter, the pipeline query for a large agency scans every stage event on the platform, so its cost grows with the whole platform, not only the agency.",
              "Limits: these are database call times on a local machine, and they moved by up to 2x between runs. Full API response times, production conditions, uploads and concurrent load have not been measured yet.",
            ],
          },
        ],
      },
      {
        title: "Quality and operations",
        topics: [
          {
            title: "Testing strategy",
            points: [
              "How to read the counts: a test file groups related test cases. The 85 API test files hold 1,459 cases and run on every pull request. A further 20 files run only against a real PostgreSQL database and are counted separately. The two frontends have 79 test files, and the schema has 74 migrations.",
              "Unit tests cover pure rules (name normalisation, eligibility, deadlines, commission maths) and services with a mocked database. Frontend tests cover utilities, mappers and route permissions per role.",
              "HTTP tests boot real controllers, guards and the JWT strategy and send real requests for a matrix of roles against endpoints.",
              "Real-database tests run against Postgres with real migrations and constraints, covering agency approval, processing tracks, messages, the email outbox and country access.",
              "A spec walks every controller and fails the build if a route lacks its guards or a declared permission.",
            ],
          },
          {
            title: "Deployment and operations",
            points: [
              "The API and the two apps deploy separately as Docker images on Fly.io through GitHub Actions, only when their code or a shared package changed.",
              "A deploy runs only if tests pass, and a smoke check then calls the live API through to the database.",
              "Migrations run as the release command, before new code gets traffic. Schema changes follow expand, backfill, contract, and are rehearsed on a throwaway database and on the dev environment first.",
              "A Zod schema validates the environment at boot, so the API refuses to start with a missing or malformed variable. Secrets live in the host's secret store, never in the repository.",
            ],
          },
          {
            title: "Engineering trade-offs",
            points: [
              "Tenant filtering is applied per query through small scope helpers, not by database row-level security or a Prisma extension. That is explicit and easy to review, but a new query can forget it, so the tests are the safety net.",
              "Loading the user on every request costs one lookup per request: correctness over a saved query.",
              "Email delivery is at-least-once, not exactly-once: a crash after the mail server accepts an email, but before the row is marked sent, sends it again.",
              "API response types are declared per app, not generated from the API, because the two apps see different projections of the same record. The compiler does not check them against the API.",
              "Offset pagination and substring search are fine at measured volumes: a deep page read 12,000 rows to return 50 in about 18 ms. Cursor pagination and a trigram index are the next steps if the data grows.",
              "The real-database tests run by hand, not yet in CI, and there are no browser end-to-end tests yet.",
              "Monitoring is logs, health checks and the post-deploy smoke check. Error tracking with alerts is the next addition.",
            ],
          },
        ],
      },
    ],
  },
  {
    slug: "interview-for-you",
    title: "Interview For You",
    category: "AI interview practice",
    context: "Independent build",
    summary:
      "An AI-powered interview preparation platform for students preparing for university admission and student-visa interviews. Students complete timed, recorded mock interviews and receive a structured AI evaluation with a 0–100 practice readiness score, skill-level feedback and inconsistencies identified against their application profile. Built as an independent platform, it also integrates with In-Country Representative, so agencies can invite students and allocate interview quotas from their CRM.",
    cardSummary:
      "Recorded mock interviews with a structured AI evaluation and a 0–100 practice readiness score.",
    role: "Sole developer: Next.js frontend, FastAPI service, AI scoring and deployment",
    coreTech: ["Next.js", "FastAPI", "PostgreSQL", "TypeScript", "Python", "Deepgram", "Cloudflare R2"],
    stack: {
      Frontend: [
        "Next.js",
        "TypeScript",
        "Tailwind CSS",
        "TanStack Query",
        "Zod",
        "MediaRecorder",
        "Web Speech API",
      ],
      Backend: ["FastAPI", "Python", "SQLAlchemy", "Alembic", "Pydantic"],
      Database: ["PostgreSQL", "pgvector"],
      "AI & media": ["Anthropic SDK", "Deepgram"],
      "Infrastructure & tools": [
        "Docker",
        "Fly.io",
        "Cloudflare R2",
        "GitHub Actions",
        "pytest",
        "Vitest",
      ],
    },
    sites: [
      {
        label: "interviewforyou.com",
        href: "https://interviewforyou.com",
        available: true,
      },
    ],
    repository: uggRepository,
    related: {
      slug: "international-education",
      note: "Interview For You is an independent product with its own accounts, service and database, not a module of In-Country Representative. The two are integrated: agencies on In-Country Representative invite their students and allocate interview quotas, and students then prepare on Interview For You on their own.",
      integration: interviewIntegration,
    },
    ecosystem: {
      description: "Independent AI-powered interview preparation platform",
      areas: [
        "Interview sessions",
        "Video recording",
        "AI evaluation",
        "Performance reports",
      ],
    },
    featured: {
      summary:
        "An AI-powered interview preparation platform where students practise recorded mock visa interviews and receive AI-generated evaluations and reports.",
      stack: ["Next.js", "FastAPI", "PostgreSQL"],
    },
    previews: [
      {
        src: interviewForYouLanding,
        alt: "Interview For You landing page with the headline “Prepare Smarter. Speak Confidently. Ace Your Interview.”, beside a UK pre-CAS interview window showing question 4 of 14 with a one-minute timer, a recording candidate and a sample report scoring 63 out of 100 with skill scores",
        caption: "Live product: public landing page with the interview room and a sample report",
        address: "interviewforyou.com",
        width: 1810,
        height: 859,
      },
      {
        src: interviewForYouHome,
        alt: "Interview For You home screen with the headline “Master Your Admissions & Visa Interviews” and a button to start interview preparation",
        caption: "Live product: student home screen",
        address: "interviewforyou.com",
        width: 1327,
        height: 582,
      },
    ],
    capabilities: [
      {
        title: "Profile-based interviews",
        description: "Set up a profile once, and every interview is built from it.",
        icon: "user",
        tags: ["University admission", "Student visa", "4 countries"],
      },
      {
        title: "One-take interview room",
        description: "Answer timed questions on camera, as in the real interview.",
        icon: "video",
        tags: ["Timed answers", "Liveness check"],
      },
      {
        title: "Practice readiness report",
        description: "See a 0–100 practice readiness score with feedback for each skill.",
        icon: "report",
        tags: ["Evidence per skill", "Progress chart", "PDF export"],
      },
      {
        title: "Agency invitations",
        description: "Agencies invite students and allocate interview quotas from their CRM.",
        icon: "link",
        tags: ["Up to 20 per invite", "Consent-based results"],
      },
    ],
    challenges: [
      {
        title: "Building a structured AI evaluation engine",
        problem: "A practice readiness score must mean the same thing every time and be explainable. A language model asked for a final score gives neither. The reasoning model's hidden thinking could also exhaust the token limit and cut the report off mid-way.",
        decision: "Limit the model to judging individual skills with evidence, and calculate everything else in application code.",
        implementation: "Each interview type has a weighted rubric. In a structured call, the model grades each skill from 1 to 5 and quotes the evidence. Application code then calculates the 0–100 score, the band and the focus areas. The student's profile is frozen when the interview starts, and the model lists answers that contradict it. Contradictions are requested only when a profile exists, so none are invented.",
        evidence: "The same grades always produce the same score. In a real scoring run, a full 16-question transcript used 3,951 of 8,000 tokens and parsed cleanly. A response that reaches the token limit becomes a clear error, never a broken report.",
        story: {
          tag: "AI evaluation",
          summary: "A practice readiness score must be repeatable and explainable. A model asked for a final score guarantees neither.",
          visual: { kind: "split", connector: "grades", left: { heading: "AI model", boxes: [{ label: "Grades each skill from 1 to 5" }, { label: "Quotes the evidence" }, { label: "Lists contradictions with the profile" }], caption: "Judgement only, in a structured call." }, right: { heading: "Application code", boxes: [{ label: "Weighted 0–100 score" }, { label: "Readiness band" }, { label: "Focus areas, ranked" }], caption: "Deterministic: the same grades give the same score." } },
          facts: ["Rubric per interview type", "8,000-token limit", "Every AI call logged"],
          outcome: "The same grades always produce the same practice readiness score, and a truncated response becomes a clear error.",
        },
      },
      {
        title: "Reliable video interview processing",
        problem: "A recorded answer cannot be retaken. A failed upload, a transcription error or a crashed tab at question 15 must not cost the student the interview.",
        decision: "Treat every answer as its own unit of work, and never let a later stage destroy what an earlier stage saved.",
        implementation: "The browser records in 1-second chunks, so a crashed tab loses little. Each answer uploads in the background as soon as it is submitted, in order, with up to 3 retries. The service transcribes the answer and stores the video. If transcription or storage fails, it keeps what it has and marks only that answer as failed. The interview completes after every upload lands, and scoring then runs once as a separate step.",
        evidence: "Tests cover a transcription failure that keeps the video and an AI failure that returns a clean error. A crash costs at most the answer being recorded.",
        story: {
          tag: "Media pipeline",
          summary: "A recorded answer cannot be retaken, so no later stage may destroy what an earlier stage saved.",
          visual: { kind: "flow", steps: [{ label: "Record", detail: "1-second chunks" }, { label: "Upload", detail: "In order, up to 3 retries" }, { label: "Transcribe", detail: "A failure keeps the video" }, { label: "Store", detail: "Video to object storage" }, { label: "Score", detail: "Once, after every upload lands" }], result: "Report" },
          facts: ["One take per question", "Failures isolated to one answer"],
          outcome: "A crash costs at most the answer being recorded.",
        },
      },
      {
        title: "Integrating independent products with secure quota enforcement",
        problem: "Agencies invite students and read results from the CRM, but Interview For You is a separate product with its own database. The agency id on a session originally came from the client and could be forged. Simultaneous invites could also exceed an agency's approved quota.",
        decision: "Keep the two systems independent. Connect them through server-to-server calls, and enforce ownership and quota inside the interview service.",
        implementation: "The CRM calls the interview service with a shared service key; the browser never does. The databases share only an agency id. That id is stamped from the student's account, never from the request, and an agency's read of another agency's session returns 404. Agencies request a quota and an admin approves it in full or in part. Each allocation takes a PostgreSQL advisory lock on the agency inside the transaction.",
        evidence: "In a concurrency test, 12 simultaneous requests for 3 interviews each ran against a quota of 10. 3 were accepted and 9 refused. With the lock disabled, all 12 were accepted.",
        story: {
          tag: "Integration security",
          summary: "Two independent products share interview results without sharing a database.",
          visual: { kind: "beforeAfter", before: { heading: "Trust in the client", boxes: [{ label: "Agency id sent in the request", detail: "Could be forged" }, { label: "Any student could list sessions", detail: "No ownership check" }], caption: "The original design." }, after: { heading: "Enforced in the service", boxes: [{ label: "Agency id stamped from the account" }, { label: "Ownership check on every student route" }, { label: "Quota guarded by an advisory lock" }], caption: "Another agency's session returns 404." } },
          facts: ["Server-to-server calls", "Shared service key", "Separate databases"],
          outcome: "In a concurrency test, 12 simultaneous requests ran against a quota of 10 interviews: 3 were accepted and 9 refused.",
        },
      },
    ],
    architecture: {
      nodes: [
        {
          id: "web",
          name: "Interview For You app",
          tech: "Next.js",
          role: "Profile, interview room, reports, admin console",
          tier: "Clients",
        },
        {
          id: "crm",
          name: "In-Country Representative",
          tech: "Calls the integration endpoint",
          role: "Agency invitations, quotas and result viewing",
          tier: "Clients",
          externalParts: ["Two Next.js apps", "NestJS API", "Own PostgreSQL database"],
        },
        {
          id: "service",
          name: "Interview service",
          tech: "FastAPI · Python",
          role: "Sessions, question selection, transcription, scoring",
          tier: "Services",
        },
        {
          id: "db",
          name: "PostgreSQL",
          tech: "pgvector · Neon",
          role: "Sessions, answers, scores, AI call log",
          tier: "Data & integrations",
        },
        {
          id: "r2",
          name: "Cloudflare R2",
          tech: "Object storage",
          role: "Answer videos",
          tier: "Data & integrations",
          isExternal: true,
        },
        {
          id: "stt",
          name: "Deepgram",
          tech: "Speech-to-text",
          role: "Transcripts with word timings",
          tier: "Data & integrations",
          isExternal: true,
        },
        {
          id: "judge",
          name: "AI judge",
          tech: "Kimi · Anthropic SDK",
          role: "Grades each skill with evidence",
          tier: "Data & integrations",
          isExternal: true,
        },
      ],
      links: [
        {
          from: "web",
          to: "service",
          label: "REST with JWT; each answer uploaded as it is submitted",
        },
        {
          from: "crm",
          to: "service",
          label: "Server-to-server /internal routes with a shared service key",
        },
        { from: "service", to: "db", label: "SQLAlchemy (async)" },
        {
          from: "service",
          to: "r2",
          label: "Video stored after transcription; 1-hour signed URLs",
        },
        {
          from: "service",
          to: "stt",
          label: "Once per answer, during the upload",
        },
        {
          from: "service",
          to: "judge",
          label: "One structured call per interview, after it completes",
        },
      ],
    },
    outcomes: [
      "Live at interviewforyou.com and connected to the agency CRM.",
    ],
    validation: [
      "AI evaluation run: a full 16-question transcript was scored on the real path, using 3,951 of 8,000 tokens and parsing cleanly. This confirms the pipeline works; it is not a measure of scoring quality.",
      "Concurrency test: of 12 simultaneous requests for 3 interviews each against a quota of 10, 3 were accepted and 9 refused.",
    ],
    stats: [
      { value: "2", label: "interview types" },
      { value: "4", label: "destination countries" },
      { value: "1", label: "AI call per interview" },
      { value: "555", label: "backend tests, run fully offline" },
    ],
    statsAsOf: "14 December 2026",
    deepDive: [
      {
        title: "Interview lifecycle and video processing",
        topics: [
          {
            title: "The interview pipeline, step by step",
            points: [
              "Start: the student consents, the profile is frozen onto the session, a liveness phrase is generated and the question set is built and frozen.",
              "Question selection: questions are filtered by tags for the interview type and context, ranked by embedding similarity (vectors stored in pgvector, cosine ranking in Python) with variety, and fall back to tag filtering if the embedding provider is down.",
              "Recording: MediaRecorder picks the best format the browser supports and records in 1-second chunks.",
              "Upload: each answer goes to the FastAPI service as soon as it is submitted. Deepgram transcribes it within that request, with word timings for pace and filler words, and the video then goes to R2.",
              "Completion: once every answer has landed, the session is marked complete and scoring starts as a background task inside the service. A request for the score joins that same task, so the judge is called once.",
              "Report: score, band, skills, focus areas, red flags and contradictions, printable to PDF.",
            ],
          },
        ],
      },
      {
        title: "AI evaluation and question selection",
        topics: [
          {
            title: "AI evaluation",
            points: [
              "Each interview type has its own weighted rubric, questions and context form on the same engine.",
              "One structured call to the AI judge (Kimi, through the Anthropic SDK) per interview. The model grades skills from 1 to 5 with evidence; code computes everything else.",
              "Contradictions are only requested when a profile exists, so none are invented.",
              "2–3 off-topic wildcard questions are scattered through each interview to get past memorised scripts, and are not scored against the rubric.",
              "Every AI call is logged with tokens and latency.",
            ],
          },
        ],
      },
      {
        title: "Authentication, agency integration and quota enforcement",
        topics: [
          {
            title: "Authentication and agency integration",
            points: [
              "The service has its own accounts: argon2 password hashing, HS256 JWTs, 6-digit email verification codes and an admin approval gate.",
              "Agencies invite from an application in the CRM, one student or up to 20 at once. The invite emails a password the student must change at first login.",
              "A student who signed up alone confirms the link to an agency through a signed email link; a student who already belongs to another agency is refused.",
              "Viewing results needs the interview-results permission (Consultancy Admin and Application Manager), and interviews from before the referral stay hidden.",
              "Agency interview quotas are requested, approved in full or in part by an admin, and enforced with a Postgres advisory lock held inside the transaction.",
              "The two databases are separate; they share only the agency id.",
            ],
          },
        ],
      },
      {
        title: "Frontend, backend and data architecture",
        topics: [
          {
            title: "Frontend architecture",
            points: [
              "Next.js App Router with React 19 and TypeScript, TanStack Query for server state and Zod for forms.",
              "The camera and microphone are opened once and held for the whole interview, and the Web Speech API reads each question aloud.",
              "A background upload queue sends answers one at a time with progress, up to 3 retries and backoff.",
              "Report, history and progress pages, with a print stylesheet for PDF export. Admins get platform stats, an interview funnel, account approval, role management, review of any recorded interview and a “View as student” link.",
            ],
          },
          {
            title: "Backend and data",
            points: [
              "A separate FastAPI service with SQLAlchemy 2 async, asyncpg, Pydantic v2 and Alembic migrations.",
              "PostgreSQL with pgvector on Neon holds sessions, answers, scores and the AI call log.",
              "Videos are stored as object keys in R2 and served through 1-hour signed URLs. A 7-day video retention purge is written as an idempotent script; transcripts and scores are kept.",
            ],
          },
        ],
      },
      {
        title: "Deployment, testing and engineering trade-offs",
        topics: [
          {
            title: "Deployment and testing",
            points: [
              "Docker images on Fly.io for the Next.js app and the FastAPI service, with production and development copies. Migrations run as the release command, and a health check follows every deploy.",
              "GitHub Actions run ruff and pytest before deploying the service.",
              "Speech-to-text, storage, embeddings and email each have a fake provider chosen by config, and the AI judge is faked at the test boundary, so the backend suite runs offline.",
            ],
          },
          {
            title: "Engineering trade-offs",
            points: [
              "Scoring runs as a background task inside the service, not on a separate queue or worker. That is simpler to operate, and a request for the score joins the running task so the judge is still called once.",
              "Speech-to-text runs inside the upload request, so a slow transcription slows that upload. A failure there never loses the video.",
              "Question similarity is ranked in application code; pgvector only stores the vectors.",
              "The video retention purge is a script that needs an external scheduler.",
            ],
          },
        ],
      },
    ],
  },
  {
    slug: "prepbox",
    title: "Prepbox",
    category: "Exam preparation",
    context: "Data Construct",
    summary:
      "Timed mock tests for Nepal’s professional licence and entrance exams: engineering and medical licensing, IOE, CEE and more. Question banks alone do not prepare candidates for the time pressure and format of the real exam, so Prepbox runs full-length papers under exam-like conditions and keeps every attempt’s result.",
    cardSummary: "Timed mock tests for Nepal’s licence and entrance exams.",
    role: "Full Stack Developer on the Data Construct team",
    coreTech: ["React", "Vite", "Node.js", "Express.js", "Tailwind CSS"],
    stack: {
      Frontend: [
        "React",
        "Vite",
        "React Router",
        "Tailwind CSS",
        "React Hook Form",
        "Zod",
        "KaTeX",
      ],
      Backend: ["Node.js", "Express.js", "REST API"],
    },
    sites: [
      { label: "prepbox.net", href: "https://prepbox.net", available: true },
    ],
    previews: [
      {
        src: prepboxLanding,
        alt: "Prepbox landing page with the headline “Professional Exam Preparation, Simplified”",
        caption: "Live product: landing page",
        address: "prepbox.net",
        width: 1440,
        height: 900,
      },
    ],
    capabilities: [
      {
        title: "Timed exam mode",
        description: "Sit full-length papers against a countdown, with a question navigator.",
        icon: "timer",
        tags: ["Auto-submit on timeout", "Full-screen mode"],
      },
      {
        title: "Attempts and results",
        description: "Find papers by exam and subject, and review every past attempt.",
        icon: "chart",
        tags: ["Per-attempt results"],
      },
      {
        title: "Admin workspace and subscriptions",
        description: "Author tests and questions, and sell test packages.",
        icon: "settings",
        tags: ["eSewa", "Khalti", "Free test"],
      },
    ],
    challenges: [
      {
        title: "Not losing an attempt when time runs out",
        problem: "Candidates must not lose an attempt when the timer ends.",
        implementation:
          "The client warns when time is running low and submits automatically on expiry, and the attempt is persisted.",
        evidence: "The result is available immediately after the test ends.",
      },
      {
        title: "Questions full of formulae",
        problem:
          "Engineering and medical questions are full of mathematical and scientific notation.",
        implementation:
          "Questions and options are rendered with KaTeX instead of images.",
        evidence: "Equations stay searchable, editable and sharp.",
      },
    ],
    outcomes: ["Live at prepbox.net, with a free test available to new users."],
  },
  {
    slug: "hei-nexus",
    title: "HEI Nexus",
    category: "Higher-education network",
    context: "Data Construct",
    summary:
      "A multi-tenant platform connecting higher-education institutions across Nepal through grants, events, courses and recruitment. Institutions used to share opportunities through scattered channels; HEI Nexus puts 8+ modules on one platform that keeps each institution’s data scoped and stays usable when every module is a large, filterable dataset.",

    cardSummary:
      "One network where 50+ institutions share grants, events, courses and jobs.",
    role: "Full stack developer: frontend architecture, search, data tables and API integration",
    coreTech: ["Next.js", "TypeScript", "TanStack Query", "TanStack Table", "Node.js"],
    stack: {
      Frontend: [
        "Next.js",
        "TypeScript",
        "TanStack Query",
        "TanStack Table",
        "Tailwind CSS",
      ],
      Backend: ["Node.js", "REST APIs"],
    },
    sites: [
      {
        label: "hei.dataconstruct.com.np",
        href: "https://hei.dataconstruct.com.np/",
        available: true,
      },
    ],
    previews: [
      {
        src: heiNexusHome,
        alt: "HEI Nexus home page with the headline “Welcome to HEI Nexus” and the tagline “Connecting Higher Education in Nepal”",
        caption: "Live product: public home page",
        address: "hei.dataconstruct.com.np",
        width: 1440,
        height: 900,
      },
    ],
    capabilities: [
      {
        title: "Multi-tenant access",
        description: "Manage institutions, users and roles across the network.",
        icon: "shield",
        tags: ["3 access tiers"],
      },
      {
        title: "Network modules",
        description: "Share grants, events, courses, vacancies, experts and documents.",
        icon: "layers",
        tags: ["8+ modules"],
      },
      {
        title: "Search and data tables",
        description: "Search, sort and filter large datasets in every module.",
        icon: "search",
        tags: ["Server-side pagination", "Debounced search"],
      },
    ],
    challenges: [
      {
        title: "Eight modules that feel like one product",
        problem:
          "Eight modules built by a team need consistent tables, modals and layouts.",
        implementation:
          "A shared library of 20+ components and a common table layer.",
        evidence:
          "About 40% less development time for new data views after the shared table layer was introduced.",
      },
    ],
    outcomes: [
      "Connects 50+ education institutions.",
      "8+ modules on one multi-tenant platform.",
      "About 40% less development time for new data views after introducing the shared table layer.",
    ],
  },
  {
    slug: "graha-mantra",
    title: "Graha Mantra",
    category: "Consultation website",
    context: "Independent build",
    summary:
      "A bilingual site for a Jyotish (Vedic astrology) consultation centre in Kathmandu: services, booking and a daily horoscope. Most of the centre’s clients are Nepali speakers who used to book by phone, so the site reads naturally in Devanagari, explains services and prices clearly and turns visits into bookings.",
    cardSummary: "A Nepali–English site for booking astrology consultations.",
    role: "Sole developer",
    coreTech: ["Next.js", "Tailwind CSS", "Supabase"],
    stack: {
      Frontend: ["Next.js", "Tailwind CSS"],
      Backend: ["Supabase"],
    },
    sites: [
      {
        label: "grahamantra.vercel.app",
        href: "https://grahamantra.vercel.app",
        available: true,
      },
    ],
    repository: {
      visibility: "public",
      href: "https://github.com/Babita00/Jyotish",
    },
    previews: [
      {
        src: grahamantraHome,
        alt: "Graha Mantra home page with a Nepali headline and a zodiac wheel illustration",
        caption: "Live product: home page",
        address: "grahamantra.vercel.app",
        width: 1440,
        height: 900,
      },
    ],
    capabilities: [
      {
        title: "Nepali first, English one tap away",
        description: "Read the whole site in Nepali or English.",
        icon: "globe",
        tags: ["Devanagari typography"],
      },
      {
        title: "Services and booking",
        description: "Compare priced services and book a consultation.",
        icon: "calendar",
        tags: ["Consultation booking"],
      },
      {
        title: "Daily horoscope and reference tools",
        description: "Check a daily horoscope by sign and use reference tables.",
        icon: "table",
        tags: ["Zodiac tables", "Hora table", "Festival list"],
      },
    ],
    challenges: [],
    outcomes: ["Live at grahamantra.vercel.app."],
  },
  {
    slug: "icaptain",
    title: "iCaptain",
    category: "Sports academy platform",
    context: "Data Construct",
    summary:
      "A marketplace for sports academies to sell more, managers to track better and parents to search easier. I built the cricket academy management side: academy and player administration, and a booking engine where a slot is free only if the facility, the coach and the equipment all are, replacing phone and spreadsheet booking that double-booked slots.",
    cardSummary:
      "Sports academy management with a booking engine that can’t double-book.",
    role: "Full stack developer: built the platform end to end, from schema design to responsive UI",
    coreTech: ["Next.js 14", "TypeScript", "Redux Toolkit Query", "Node.js", "Express.js", "PostgreSQL"],
    stack: {
      Frontend: [
        "Next.js 14",
        "React",
        "TypeScript",
        "Tailwind CSS",
        "Redux Toolkit Query",
        "React Hook Form",
        "Zod",
      ],
      Backend: ["Node.js", "Express.js", "JWT", "REST API"],
      Database: ["PostgreSQL"],
    },
    sites: [
      {
        label: "dev.icaptain.org",
        href: "https://dev.icaptain.org/login",
        available: true,
      },
    ],
    previews: [
      {
        src: icaptainHome,
        alt: "iCaptain welcome screen describing a marketplace for sports academies, beside a panel listing Marketplace, Bookings, Payment, Promotion, Travel & Bookings, Logistics, Parents and Fans",
        caption: "Live product: welcome screen",
        address: "dev.icaptain.org",
        width: 1440,
        height: 900,
      },
    ],
    capabilities: [
      {
        title: "Conflict-free booking",
        description: "Book sessions and facilities without double-booking.",
        icon: "calendar",
        tags: ["Transactional booking", "Dynamic pricing"],
      },
      {
        title: "Academy administration",
        description: "Manage academies, players and staff from one dashboard.",
        icon: "settings",
        tags: ["Mobile-first"],
      },
      {
        title: "Role-based access",
        description: "Each role sees and changes only what it is responsible for.",
        icon: "shield",
        tags: ["JWT authentication"],
      },
    ],
    challenges: [
      {
        title: "Two people booking the same slot at once",
        problem:
          "Concurrent requests for the same slot could both succeed and double-book it.",
        implementation:
          "Availability is re-checked and the booking written inside a single PostgreSQL transaction.",
        evidence: "Concurrent requests for one slot cannot both succeed.",
      },
    ],
    outcomes: [
      "30+ REST endpoints on a normalised PostgreSQL schema.",
      "Four core admin modules built on one shared component layer.",
    ],
  },
];
