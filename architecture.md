# MarketPulse Architecture

## Status and Scope

This document describes the **documented conceptual architecture** from the MarketPulse project specification. It does not assert that any component or flow has been implemented. The repository root currently contains project documentation only; application implementation remains **To be verified**.

## High-Level Conceptual Architecture

MarketPulse is specified as a MERN application. A React frontend communicates with a Node.js and Express.js backend through REST APIs. The backend uses Mongoose to access a MongoDB database. JWT is specified for authentication, and role-based authorization is required. Socket.IO provides the documented real-time notification channel; notification records are persisted in MongoDB.

```text
React frontend
  | REST requests (Axios or Fetch API are documented options)
  v
Express.js / Node.js backend
  | Mongoose data access
  v
MongoDB

Frontend <---- real-time notification events via Socket.IO ----> Backend
```

This diagram is conceptual. It does not describe verified source code, deployment topology, or network configuration.

## Main System Components

- **React frontend:** Provides the user interface, protected routes, account and workflow screens, analytics charts, loading indicators, and meaningful error messages. React Router and Axios or Fetch API are documented options.
- **Express.js and Node.js backend:** Provides REST APIs, backend input validation, authentication and role-based authorization, business behavior including intent scoring, centralized error handling, and appropriate HTTP status codes.
- **Authentication:** Registration, login and logout are required; passwords must be hashed using bcrypt, JWT authentication is specified, and frontend routes and backend APIs must be protected. The four roles are Admin, Sales Manager, Sales Representative, and Marketing Manager. Documented role responsibilities are listed below. Exact technical authorization rules and the endpoint-level or page-level permission matrix remain **To be verified**.
- **MongoDB and Mongoose:** MongoDB (Atlas or local) stores application records; Mongoose is the documented backend data-access technology.
- **Socket.IO notifications:** Supports real-time notification communication. Notification records must also persist in MongoDB.
- **Demonstration website:** A fictional ERP company website is part of Website Activity and Visitor Tracking. It records specified visitor activities for backend processing.

The requirements do not define deployment boundaries, process topology, or detailed module-to-service boundaries.

## Documented User Role Responsibilities

The following responsibilities are specified by the project requirements. They describe intended role responsibilities; they do not establish a page-level or endpoint-level RBAC permission matrix.

- **Admin:** Manage users and user accounts; assign user roles; view companies, leads, and campaigns; access application-wide analytics; manage system settings.
- **Sales Manager:** Manage sales representatives; assign companies and leads to representatives; monitor lead conversion; track sales performance and view sales analytics.
- **Sales Representative:** View assigned companies and their activities; manage assigned leads and update lead status; add follow-up tasks; record notes and interactions.
- **Marketing Manager:** Create marketing campaigns; define target audiences and select companies; monitor campaign performance and view marketing analytics.

The specification requires role-based permissions, but the exact technical authorization rules are **To be verified** from implementation and approved technical decisions.

## Component Responsibilities and Communication

The conceptual flow is:

1. A user interacts with the React application. Protected screens require authentication, and role-based permissions apply.
2. The frontend sends requests to the backend REST API. Initial endpoint references are listed in the README; they are not a complete API contract.
3. The backend validates input, applies authorization and module behavior, and accesses MongoDB through Mongoose as needed.
4. Recorded website activity contributes to company buying-intent scoring on the backend. Scores are normalized to 100 and classified Low, Medium, or High. Duplicate event processing must be prevented.
5. For important events, the backend persists notification records in MongoDB and uses Socket.IO for real-time notification communication.
6. Analytics are fetched from backend data and displayed in dashboard metrics and charts.

The exact message formats, request/response schemas, event names, validation rules, transaction behavior, and error payloads are not specified and must not be inferred here.

## Conceptual Data Organization and Relationships

The specification identifies nine required collections. The relationships below describe only the responsibilities implied by the specification; they are not detailed schemas or verified database references.

| Collection | Conceptual responsibility and relationship |
|---|---|
| Users | Application users and roles; users may be associated conceptually with assigned leads, tasks, or notifications. |
| Companies | Target business accounts; related conceptually to contacts, leads, activities, and campaigns. |
| Contacts | People associated with companies. |
| Leads | Potential sales opportunities; associated conceptually with companies and may have an assignee, notes, follow-ups, and conversion tracking. |
| Activities | Website activity records; associated with a company or visitor and used as input to intent scoring. |
| Campaigns | Marketing campaigns with target audiences, status, and performance. |
| CampaignAccounts | Companies associated with campaigns. |
| Tasks | Follow-up work associated with companies or leads and assigned to users. |
| Notifications | User notifications; records persist in MongoDB and may be delivered in real time through Socket.IO. |

Field names, identifiers, cardinalities, indexes, and schema constraints are not established by this conceptual description.

## Mandatory Modules

The eight documented modules are:

1. **Authentication and User Management:** registration, login/logout, password hashing, JWT, protected routes and APIs, role-based authorization, profile and password management.
2. **Company and Account Management:** create, view, update, delete or archive; search, filtering, sorting, pagination; company information and buying-intent score.
3. **Contact and Lead Management:** company-associated contacts; lead creation and assignment; status, notes, follow-ups, and conversion tracking.
4. **Website Activity and Visitor Tracking:** fictional ERP demonstration website; page and pricing visits, brochure downloads, enquiries, repeated visits; store and associate activity with company or visitor.
5. **Buying Intent Scoring Engine:** backend scoring from recorded activities; homepage +5, product page +10, pricing page +20, brochure download +15, contact form submission +30, repeated visits +10; maximum 100; Low 0–39, Medium 40–69, High 70–100; prevent accidental duplicate event processing.
6. **Marketing Campaign Management:** create, edit, delete or archive; target audiences, selected companies, status, and performance.
7. **Analytics Dashboard:** company, contact, lead, campaign, and conversion metrics; charts for lead status, industry, monthly lead generation, campaign performance, high-intent companies, and sales representative performance; data fetched from backend.
8. **Task Management and Notifications:** create and assign tasks; associate with companies or leads; due dates and status; important-event notifications; Socket.IO delivery and MongoDB persistence.

## Architectural Decisions

| Decision | Status | Documented basis |
|---|---|---|
| Use the MERN stack | Documented requirement | MongoDB, Express.js, React.js, Node.js |
| Use REST APIs between frontend and backend | Documented requirement | Backend technology requirements |
| Use JWT authentication and bcrypt password hashing | Documented requirement | Authentication requirements |
| Enforce role-based permissions for four user roles | Documented requirement | User roles and authorization requirements |
| Access MongoDB using Mongoose | Documented requirement | Backend technology requirements |
| Use Socket.IO for real-time notifications and persist notifications in MongoDB | Documented requirement | Task Management and Notifications requirements |
| Perform intent scoring on backend, normalize to 100, and guard against duplicate processing | Documented requirement | Buying Intent Scoring Engine requirements |
| Use Tailwind CSS or Bootstrap; Axios or Fetch API; Recharts or Chart.js | Documented options | Frontend technology requirements; exact selection not specified |
| Use MongoDB Atlas or local MongoDB | Documented options | Database requirement; exact deployment choice not specified |

## Non-functional Requirements

The conceptual design must account for performance and efficient database queries; server-side pagination for large datasets; secure password storage and protected APIs; backend input validation and role-based access control; centralized error handling and appropriate HTTP status codes; reliability for invalid requests and missing records; responsive UI, loading indicators, and meaningful error messages; and protection of secrets and sensitive information.

## Alternatives and Trade-offs

The specification lists alternatives for styling (Tailwind CSS or Bootstrap), HTTP requests (Axios or Fetch API), charts (Recharts or Chart.js), and MongoDB hosting (Atlas or local). It does not select among them or document rationale and trade-offs. Those selections remain **Pending Approval**. No additional alternatives or design rationale are asserted.

## Project Organization

No folder structure is established by the project specification. Any future folder proposal must be labelled **Proposed** and approved as appropriate. The current repository's application organization is **To be verified**; this document does not prescribe or claim a structure.

## Optional Advanced Extensions

The following are optional extensions, separate from the mandatory modules: AI-powered account summary, AI sales assistant, natural-language search, advanced intent scoring, and AI campaign generator. They are not initial mandatory requirements.

## Module Dependency Analysis

This analysis describes conceptual functional information relationships among the eight documented mandatory modules. It does not establish technical integrations or implementation dependencies. “Required Functional Dependency” means that the documented function uses information or capability from another module; it does not imply a particular API, database access pattern, or runtime coupling.

### Module providers and consumers

| Module | Information or functionality provided | Potential consumers and reason | Relationship status |
|---|---|---|---|
| Authentication and User Management | Registration, login/logout, JWT authentication, protected routes and APIs, user roles and authorization | Protected application modules rely on authenticated access and role authorization. | **Cross-Cutting Dependency — Explicitly documented.** Exact role-to-module boundaries are not specified. |
| Company and Account Management | Company information, company records, and buying intent score | Contact and Lead Management uses company-associated contacts and conceptually company-associated leads; Campaign Management selects companies; Analytics presents company metrics; Task Management can associate tasks with companies. | **Required Functional Dependency — Explicitly documented** for stated associations and metrics. |
| Contact and Lead Management | Contact and lead records, lead assignment/status, notes, follow-ups, and conversion tracking | Task Management associates tasks with leads; Analytics presents contact, lead, and conversion metrics. | **Required Functional Dependency — Explicitly documented.** |
| Website Activity and Visitor Tracking | Recorded activity associated with a company or visitor, including page/pricing visits, downloads, enquiries, and repeat visits | Buying Intent Scoring uses recorded activities as score inputs. | **Required Functional Dependency — Explicitly documented.** |
| Buying Intent Scoring Engine | Backend-calculated, normalized company intent scores and Low/Medium/High classification | Company Management includes a buying intent score; Analytics includes high-intent companies. Campaign targeting by minimum intent is a **Potential Dependency**: the inspected project documents do not specify that campaign selection consumes intent scores. | Company and Analytics: **Required Functional Dependency — Explicitly documented.** Campaigns: **Potential Dependency — Supported conceptually, exact integration not established.** |
| Marketing Campaign Management | Campaign records, target audiences, selected companies, campaign status and performance | Analytics presents campaign metrics and campaign performance. A campaign target reached notification through Task Management and Notifications is a **Potential Dependency**: the inspected project documents do not define this trigger. | Analytics: **Required Functional Dependency — Explicitly documented.** Notifications: **Potential Dependency — Requested relationship, trigger not established in existing project documents.** |
| Analytics Dashboard | Backend-derived metrics and charts for companies, contacts, leads, campaigns, conversions, intent, and sales performance | Admins, Sales Managers, and Marketing Managers view analytics according to their documented responsibilities. | **Required Functional Dependency — Explicitly documented** as a dashboard consuming backend data; exact module interfaces are not specified. |
| Task Management and Notifications | Assigned tasks, due dates, task status, important-event notifications, and persisted notification records | Tasks refer to companies or leads; Sales Representatives add follow-up tasks. No additional module is explicitly documented as consuming notification records. | Task associations: **Required Functional Dependency — Explicitly documented.** Notification consumers: **Not Specified.** |

### Direct Dependency Matrix

| Provider Module | Consumer Module | Information/Capability Transferred | Reason | Classification |
|---|---|---|---|---|
| Authentication and User Management | Protected application modules | Authenticated identity and role authorization capability | Protected frontend routes and backend APIs are required. | **Cross-Cutting Dependency — Explicitly documented** |
| Company and Account Management | Contact and Lead Management | Company records and company association | Contacts are associated with companies; leads are conceptually associated with companies. | **Required Functional Dependency — Explicitly documented** |
| Company and Account Management | Marketing Campaign Management | Company information and selected target companies | Campaigns define target audiences and select companies. | **Required Functional Dependency — Explicitly documented** |
| Company and Account Management | Analytics Dashboard | Company information and company metrics | The dashboard displays company metrics. | **Required Functional Dependency — Explicitly documented** |
| Company and Account Management | Task Management and Notifications | Company association for tasks | Tasks may be associated with companies. | **Required Functional Dependency — Explicitly documented** |
| Contact and Lead Management | Task Management and Notifications | Lead records and follow-up context | Tasks may be associated with leads; lead follow-ups are documented. | **Required Functional Dependency — Explicitly documented** |
| Contact and Lead Management | Analytics Dashboard | Contact, lead, and conversion information | The dashboard displays contact, lead, and conversion metrics. | **Required Functional Dependency — Explicitly documented** |
| Website Activity and Visitor Tracking | Buying Intent Scoring Engine | Recorded activity events | Intent scores are calculated from recorded activities. | **Required Functional Dependency — Explicitly documented** |
| Buying Intent Scoring Engine | Company and Account Management | Company intent score and classification | Company information includes a buying intent score. | **Required Functional Dependency — Explicitly documented** |
| Buying Intent Scoring Engine | Marketing Campaign Management | Intent score for possible minimum-intent targeting | Minimum-intent campaign targeting is not specified in the inspected documents; this is a possible relationship only. | **Potential Dependency — Not established as an integration** |
| Buying Intent Scoring Engine | Analytics Dashboard | Scores and intent classifications | The dashboard includes high-intent companies. | **Required Functional Dependency — Explicitly documented** |
| Marketing Campaign Management | Analytics Dashboard | Campaign records and performance information | The dashboard displays campaign metrics and campaign performance. | **Required Functional Dependency — Explicitly documented** |
| Marketing Campaign Management | Task Management and Notifications | Campaign target status/event | A campaign target reached notification is not described in the inspected project documents; the trigger and transferred information are unspecified. | **Potential Dependency — Requested relationship, not established in existing project documents** |

The matrix records functional information relationships only. It does not say whether modules communicate through APIs, shared database access, events, or another technical mechanism.

### Indirect Dependency Analysis

1. **Website Activity and Visitor Tracking → Buying Intent Scoring Engine → Marketing Campaign Management (Potential):** Website Activity records visits, downloads, enquiries, and other documented events. Buying Intent Scoring consumes those records and produces normalized company intent scores. Campaign Management could use those scores to select target companies or apply a minimum-intent criterion, but the inspected project documents do not establish that score-based targeting is implemented or required. This is a conceptual path, not a confirmed integration.
2. **Website Activity and Visitor Tracking → Buying Intent Scoring Engine → Analytics Dashboard:** Activity records are inputs to backend intent scoring, which produces company scores and intent classifications. The dashboard includes high-intent companies, so it may receive scoring outputs, directly or through company information. The exact data route is not specified.

Analytics may also consume company, lead, and campaign information directly because its documented metrics include companies, leads, and campaigns. Contact and conversion metrics are also documented. These are functional data relationships; their technical paths remain unspecified.

### Dependency Diagram

Solid arrows show documented required functional relationships. Dotted arrows show cross-cutting or potential relationships. The diagram depicts conceptual information flow only, not implementation or transport mechanisms.

```mermaid
flowchart LR
    Auth[Authentication and User Management]
    Company[Company and Account Management]
    ContactLead[Contact and Lead Management]
    Activity[Website Activity and Visitor Tracking]
    Scoring[Buying Intent Scoring Engine]
    Campaign[Marketing Campaign Management]
    Analytics[Analytics Dashboard]
    Tasks[Task Management and Notifications]

    Auth -. "cross-cutting: protected access" .-> Company
    Auth -. "cross-cutting: protected access" .-> ContactLead
    Auth -. "cross-cutting: protected access" .-> Activity
    Auth -. "cross-cutting: protected access" .-> Scoring
    Auth -. "cross-cutting: protected access" .-> Campaign
    Auth -. "cross-cutting: protected access" .-> Analytics
    Auth -. "cross-cutting: protected access" .-> Tasks

    Company -->|company association| ContactLead
    Company -->|selected target companies| Campaign
    Company -->|company metrics| Analytics
    Company -->|task association| Tasks
    ContactLead -->|lead association and follow-ups| Tasks
    ContactLead -->|contact, lead, conversion metrics| Analytics
    Activity -->|recorded activity| Scoring
    Scoring -->|company intent score| Company
    Scoring -. "possible score-based targeting" .-> Campaign
    Scoring -->|high-intent company information| Analytics
    Campaign -->|campaign metrics and performance| Analytics
    Campaign -. "possible target-reached notification; trigger unspecified" .-> Tasks

    %% Dotted edges are not confirmed technical integrations.
```

### Dependency Failure Impact Analysis

These are conceptual consequences of a module being unavailable, inferred from the documented responsibilities and relationships. They do not describe recovery behavior or guarantee that other functions would fail technically.

| Unavailable module | Affected functionality | Potentially affected modules | Impact |
|---|---|---|---|
| Authentication and User Management | Registration, login/logout, protected routes/APIs, and role authorization | All protected application modules | **Direct, cross-cutting:** protected functions may not be accessible or authorized. |
| Company and Account Management | Company viewing and management, company information, and intent-score display | Contact and Lead Management, Marketing Campaign Management, Analytics Dashboard, Task Management and Notifications | **Direct:** documented company associations, company selection, company metrics, and company-linked tasks could be affected. **Indirect:** score display may be affected if the scoring output is unavailable to company management. |
| Contact and Lead Management | Contact/lead management, lead status, follow-ups, and conversion tracking | Task Management and Notifications, Analytics Dashboard | **Direct:** lead-linked tasks and contact/lead/conversion metrics could be affected. |
| Website Activity and Visitor Tracking | Demonstration website activity capture and activity records | Buying Intent Scoring Engine | **Direct:** scoring lacks its documented activity inputs. **Indirect:** company intent information and high-intent analytics may consequently be affected. |
| Buying Intent Scoring Engine | Backend intent score and classification calculation | Company and Account Management, Analytics Dashboard; potentially Marketing Campaign Management | **Direct:** score calculation and classification are unavailable. **Indirect:** company score display and high-intent analytics may be affected; campaign targeting impact is potential only. |
| Marketing Campaign Management | Campaign creation/management, audiences, company selection, status, and performance | Analytics Dashboard; potentially Task Management and Notifications | **Direct:** campaign metrics/performance inputs to analytics may be unavailable. **Potential:** a campaign target reached notification relationship is not established in the inspected documents. |
| Analytics Dashboard | Dashboard metrics and charts | Admins, Sales Managers, Marketing Managers | **Direct:** documented analytics viewing is unavailable. Underlying company, contact, lead, campaign, and task responsibilities are not specified as dependent on the dashboard. |
| Task Management and Notifications | Task creation/assignment/status and notification generation/persistence | Contact and Lead Management follow-up workflows; potentially Marketing Campaign Management for target-reached notifications | **Direct:** task and notification functionality is unavailable. **Potential:** campaign notification impact depends on an unspecified trigger. |

### Documentation Gaps and Open Questions

- Actual API-level communication between modules is not established by the conceptual dependency relationships.
- Whether modules communicate through APIs, shared database access, events, or another mechanism is unspecified.
- Exact ownership of shared information, including company, lead, activity, intent score, campaign, task, and notification records, is unspecified.
- Notification event delivery details and recipient mapping are unspecified. The project documents Socket.IO for real-time notifications and MongoDB persistence, but not event-to-recipient rules.
- The existing documents do not define a campaign target threshold event or explicitly require a target-reached notification; this requested relationship remains potential.
- Role-specific access boundaries beyond the documented responsibilities are unspecified.
- Error handling when a functionally required module or information provider is unavailable is unspecified.
- The technical implementation of the functional relationships and indirect paths is unverified.

## End-to-End Data Flow Analysis

This section describes the complete **conceptual** flow across the eight mandatory modules. It explains information creation, processing, storage, consumption, and presentation. It does not describe verified implementation or add API contracts, event names, or internal communication mechanisms.

### Eight-Module Data Flow

| Module | Input | Processing / Responsibility | Output | Potential Consumers |
|---|---|---|---|---|
| Authentication and User Management | Registration and login information; user and role information | Authenticates users using the documented password hashing and JWT approach; provides role-based access and protects frontend routes and backend APIs. | Authenticated access capability and user/role information. Exact token contents and role permission rules are unspecified. | Protected application modules (**Cross-Cutting Dependency**); technical enforcement boundaries remain unresolved. |
| Company and Account Management | Company information entered for an account; calculated intent score | Creates, views, updates, deletes or archives company records; supports search, filtering, sorting, and pagination; maintains company information and intent score. | Company record, including documented fields: name, website, industry, location, employee count, annual revenue, size, status, intent score, and `createdAt`. | Contact and Lead Management, Marketing Campaign Management, Analytics Dashboard, Task Management and Notifications (functional relationships documented in Activity B). |
| Contact and Lead Management | Company and contact associations; lead information, assignment, status updates, notes and follow-up information | Manages contacts and leads, assignments, lead status and follow-ups, and conversion tracking. Leads are associated with companies and contacts in this conceptual flow. | Contact and lead information, assignment and status, notes/follow-ups, and conversion information. Documented lead stages are New, Contacted, Qualified, Proposal, Negotiation, Converted, and Lost. | Task Management and Notifications; Analytics Dashboard. |
| Website Activity and Visitor Tracking | Interactions with the fictional ERP demonstration website | Records supported homepage, product, pricing, brochure-download and contact-submission activity, as well as repeated visits; associates activity with a company or visitor where possible. | Activity records that may contain company or visitor ID, event type, page, timestamp, session ID, and metadata. | Buying Intent Scoring Engine; Sales Representatives may view assigned company activities. |
| Buying Intent Scoring Engine | Recorded activity events | Processes events on the backend using the documented scoring rules; prevents accidental duplicate event processing; normalizes/caps the score at 100 and assigns an intent category. | Company intent score and Low (0–39), Medium (40–69), or High (70–100) classification. | Company and Account Management and Analytics Dashboard; campaign targeting is a conceptual consumer in this flow, while Activity B retains the relationship as a **Potential Dependency** because the exact module integration is unresolved. |
| Marketing Campaign Management | Campaign details; target audience criteria including company attributes and minimum intent; selected companies/contacts | Creates and manages campaigns, selects target audiences, and tracks status and performance. The exact mechanism for retrieving company and intent information is unresolved. | Campaign information, selected audience/companies/contacts, dates and status; performance information including enquiries, converted leads, and conversion rate. | Analytics Dashboard; campaign-related notification handling is only a potential relationship as described in Activity B. |
| Analytics Dashboard | Company, contact, lead, scoring, campaign, and conversion information from backend data | Retrieves and consolidates information for metrics, charts, and reports. MongoDB aggregation is a documented conceptual requirement/technology for analytics; actual pipelines and API behavior are unverified. | Dashboard metrics, charts, and reports, including examples listed below. Analytics presents information; it is not the original owner of records maintained by other modules. | Admins, Sales Managers, and Marketing Managers view analytics according to documented responsibilities. |
| Task Management and Notifications | Task assignment, company or lead association, due date and status information; important business events | Creates and assigns tasks, tracks status and dates, and generates/persists notifications. Socket.IO is specified for real-time notification capability; exact event flow and recipients are unresolved. | Tasks with assignment, due date and status (Pending, In Progress, Completed, Overdue); persisted notification records and real-time notification capability. | Sales Representatives use follow-up tasks; task relationships refer to Company and Account Management and Contact and Lead Management. Notification consumers and recipient rules are not specified. |

The table describes functional information relationships, not confirmed API-level or runtime integrations. Potential Consumers are based on the documented responsibilities and Activity B analysis.

### Complete Business Data Flow

The stages below are conceptual business flows. They are not a strictly sequential pipeline: authentication is cross-cutting, and company/contact/lead management, website activity, campaigns, tasks, and analytics can represent separate or overlapping workflows.

#### Stage 1: User Authentication

Users register or log in through Authentication and User Management. That module handles authentication and role-based access using the documented JWT and password-hashing requirements. Authentication is a **Cross-Cutting Dependency**, not a required first step in every business-data workflow; the documents do not define which specific operations must be authenticated beyond protected routes and APIs.

#### Stage 2: Company Creation

An Admin may create a company record as part of the documented company-management responsibility. Company and Account Management maintains company information, including name, website, industry, location, employee count, annual revenue, size, status, intent score, and `createdAt`. This describes the documented conceptual record, not a verified schema.

#### Stage 3: Contact and Lead Management

Contacts are associated with companies. In this conceptual flow, leads are associated with companies and contacts, may be assigned to Sales Representatives, and have status and conversion information maintained. Documented lead stages are New, Contacted, Qualified, Proposal, Negotiation, Converted, and Lost. Exact record fields and association implementation remain unspecified.

#### Stage 4: Website Activity Tracking

Visitors interact with the fictional ERP demonstration website. Website Activity and Visitor Tracking records homepage visits, product-page visits, pricing-page visits, brochure downloads, contact submissions, and repeated visits. Activity records may include company or visitor ID, event type, page, timestamp, session ID, and metadata. How a visitor is identified as a company is unresolved.

#### Stage 5: Buying Intent Scoring

Buying Intent Scoring processes recorded activity events on the backend using the documented rules:

| Activity | Score contribution |
|---|---:|
| Homepage visit | +5 |
| Product page visit | +10 |
| Pricing page visit | +20 |
| Brochure download | +15 |
| Contact form submission | +30 |
| Repeat website visits | +10 |

The score is normalized/capped at 100. Intent is classified Low (0–39), Medium (40–69), or High (70–100). Accidental duplicate event processing must be prevented. The resulting score is maintained with company information and is available conceptually to analytics. The Activity C requirements identify minimum intent as a campaign audience criterion; Activity B still classifies the scoring-to-campaign relationship as a **Potential Dependency** because the technical integration and retrieval mechanism are not established.

#### Stage 6: Marketing Campaign Management

The Marketing Manager creates a campaign. Audience selection uses documented criteria such as company industry and location together with minimum intent, and can select companies and contacts. Campaign Management maintains campaign name, description, target industry, target location, minimum intent, dates, status, targeted companies/contacts, enquiries, converted leads, and conversion rate. The exact mechanism for retrieving company attributes and intent information is unspecified. No email or advertising integration is asserted.

#### Stage 7: Tasks and Notifications

Sales Representatives can create follow-up tasks associated with companies or leads. Tasks include assignment, due-date, and status information; documented statuses are Pending, In Progress, Completed, and Overdue. Notifications may relate to important business events. Notification records are persisted in MongoDB, and Socket.IO provides the specified real-time notification capability. Exact event names, recipients, delivery sequence, and processing order are unspecified.

#### Stage 8: Analytics Dashboard

Analytics consumes relevant information from Company Management, Contact and Lead Management, Buying Intent Scoring, and Campaign Management. It presents consolidated metrics, charts, and reports. Documented examples include total companies, total contacts, total leads, high-intent companies, active campaigns, converted leads, conversion rate, revenue pipeline, leads by status, companies by industry, monthly lead generation, campaign performance, and Sales Representative performance.

Analytics uses backend APIs and MongoDB aggregation as documented requirements for obtaining and consolidating data; the actual API behavior and aggregation pipelines are unverified. Analytics presents information and does not become the source owner of company, contact, lead, scoring, or campaign records maintained by their respective modules.

### Direct Information Flows

| Provider Module | Consumer Module | Information transferred | Why the consumer needs it | Relationship status |
|---|---|---|---|---|
| Company and Account Management | Contact and Lead Management | Company information and company association | Contacts and leads are associated with companies in the documented conceptual workflow. | **Required Functional Dependency — documented functional relationship; technical integration unresolved.** |
| Company and Account Management | Marketing Campaign Management | Company attributes and selected companies | Campaign audiences use company criteria and selected companies. | **Required Functional Dependency — documented functional relationship; retrieval mechanism unresolved.** |
| Company and Account Management | Analytics Dashboard | Company records and attributes | Analytics presents company totals and companies by industry. | **Required Functional Dependency — documented functional relationship; technical integration unresolved.** |
| Contact and Lead Management | Task Management and Notifications | Lead/company context and follow-up information | Follow-up tasks may be associated with companies or leads. | **Required Functional Dependency — documented functional relationship; technical integration unresolved.** |
| Contact and Lead Management | Analytics Dashboard | Contact, lead, status, and conversion information | Analytics presents contact/lead totals, lead status, converted leads, and conversion rate. | **Required Functional Dependency — documented functional relationship; technical integration unresolved.** |
| Website Activity and Visitor Tracking | Buying Intent Scoring Engine | Recorded activity events | Scoring rules calculate intent from activity events. | **Required Functional Dependency — documented functional relationship; technical integration unresolved.** |
| Buying Intent Scoring Engine | Company and Account Management | Calculated intent score and category | Company information includes an intent score. | **Required Functional Dependency — documented functional relationship; technical integration unresolved.** |
| Buying Intent Scoring Engine | Marketing Campaign Management | Intent score/classification for minimum-intent audience criterion | Campaign audience selection uses minimum intent in this Activity C flow. Activity B classifies the module dependency as potential because the technical integration is not established. | **Potential Dependency — conceptual use specified; technical integration unresolved.** |
| Buying Intent Scoring Engine | Analytics Dashboard | Intent score/classification | Analytics presents high-intent companies. | **Required Functional Dependency — documented functional relationship; technical integration unresolved.** |
| Marketing Campaign Management | Analytics Dashboard | Campaign status and performance data | Analytics presents campaign counts, performance, enquiries, converted leads, and conversion rate. | **Required Functional Dependency — documented functional relationship; technical integration unresolved.** |

Authentication and User Management is a **Cross-Cutting Dependency** for protected routes and APIs across the application, rather than a data-provider stage that every business workflow must enter first. The matrix does not establish transport mechanisms.

### Indirect Information Flows

1. **Website Activity and Visitor Tracking → Buying Intent Scoring Engine → Marketing Campaign audience selection:** Activity Tracking creates records of visits, downloads, and contact submissions. Intent Scoring consumes those activity events, applies the scoring rules, prevents duplicate processing, caps the score at 100, and assigns an intent category. Campaign Management may use the resulting score/category with industry and location to select an audience under the Activity C requirements. Activity B classifies this relationship as potential because the module-to-module integration and retrieval mechanism are unresolved.
2. **Website Activity and Visitor Tracking → Buying Intent Scoring Engine → Analytics Dashboard:** Activity Tracking creates event records. Intent Scoring transforms those records into company scores and classifications. Analytics can present high-intent companies and related metrics. The exact route from scoring output to analytics is not established.

Analytics may also consume company, lead, and campaign information directly. These data flows can operate alongside one another; they do not imply that all modules form a single sequential chain.

### Data Creation, Processing, and Consumption

- **Data creation:** A module records information for its responsibility. For example, Website Activity and Visitor Tracking creates activity event records; Company Management maintains company records; Contact and Lead Management maintains contacts and leads; Campaign Management maintains campaigns; Task Management records tasks and notifications.
- **Data processing:** A module transforms or calculates information. Buying Intent Scoring processes activity events into capped scores and intent categories. Analytics consolidates backend information into metrics, charts, and reports; MongoDB aggregation is the documented conceptual approach, but implementation details are unverified.
- **Data consumption:** Another module uses information to carry out its responsibility. Campaign Management uses company audience criteria and, conceptually, minimum intent; Analytics consumes information from multiple modules to present business insights. These functional uses do not establish a specific API call or database-access pattern.

### Synchronous and Event-Driven Behaviour

A synchronous operation is one in which a caller waits for a response, such as retrieving company details. Event-driven behavior is one in which a business event may prompt another action, such as a notification after lead assignment. Socket.IO is specified for real-time notifications.

These are conceptual examples only. The project documentation does not establish which module operations are synchronous or asynchronous, whether lead assignment specifically triggers a notification, or the complete communication architecture. No queues, event brokers, API call sequences, or microservices are assumed.

### Technical Uncertainties

The following details remain unresolved and are not claims about implemented features:

- Exact API-level communication between modules.
- Whether modules use REST APIs, shared database access, or event-based communication internally.
- Ownership and synchronization rules for shared data.
- How company identity is associated with website visitors.
- Exact activity-event processing and duplicate-prevention implementation.
- Campaign audience refresh behavior when an intent score changes.
- Notification event processing, recipient mapping, and delivery sequence.
- Exact synchronous versus asynchronous boundaries.
- Error handling when a provider module is unavailable.

## Development Roadmap and Implementation Priorities

This roadmap is the approved **proposed implementation plan** for MarketPulse. It organizes work around prerequisites and the documented functional dependencies; it is not a claim that any stage has begun or that the application is implemented. The roadmap does not finalize unresolved technical design decisions.

### A. Implementation Planning Principles

- **Follow prerequisites and dependencies:** Establish shared project foundations before modules that rely on them. Develop a provider capability before integrating its consumers where the documented flow requires it.
- **Sequence versus parallel work:** The stage order identifies prerequisite and integration order. Parallel tracks identify work that may proceed at the same time after shared requirements and data contracts are sufficiently defined. Parallel work does not remove dependency requirements.
- **Test throughout development:** Module-level tests should accompany implementation so defects are found close to the change. Integration tests are needed when dependent modules are connected, and end-to-end tests are needed to confirm complete user workflows.
- **Resolve relevant design questions first:** Finalize an unresolved decision before implementing behavior that depends on it. Keep the decision open until it is explicitly resolved; do not silently select a schema, permission rule, integration mechanism, event trigger, or other technical detail.
- **Keep plans distinct from evidence:** A planned stage, completion gate, or test is not proof of implementation. Report completion only after the documented functionality and relevant checks have been verified.

### B. Final Development Sequence

The P0/P1/P2 labels below are project planning priorities defined in this roadmap, not priority labels assigned by the original project specification.

#### Stage 0 — Project Foundation (P0)

- Establish the proposed MERN project structure and configuration.
- Set up frontend and backend foundations.
- Establish and verify a MongoDB connection.
- Define environment configuration without exposing secrets.
- Agree on common API and error-handling conventions.

**Completion gate:** Frontend, backend, and database connection are set up and verified. Exact folder structure, configuration, and environment-variable names remain subject to repository inspection and design decisions.

#### Stage 1 — Authentication and User Management (P0)

- Implement registration and login.
- Apply password hashing and JWT authentication.
- Implement documented user roles and protected routes.
- Implement backend authorization checks.

**Completion gate:** Login works and role restrictions work against an approved permission matrix. The matrix is currently unresolved, so this gate depends on that decision being made first.

#### Stage 2 — Company and Account Management (P1)

- Implement company CRUD operations.
- Support search, filtering, and pagination.
- Validate company information and manage company status.

**Completion gate:** Company records can be created, managed, searched, and retrieved reliably, with relevant validation verified.

#### Stage 3 — Core Data Modules (P1)

**Track A — Contact and Lead Management**

- Manage contacts associated with companies.
- Create and assign leads.
- Support documented lead stages, notes, and follow-ups.

**Track B — Website Activity and Visitor Tracking**

- Implement interactions for the fictional demonstration website.
- Agree on the activity event structure.
- Record and store activity events.

These tracks may be developed in parallel after shared requirements and data contracts are sufficiently defined. In particular, agree how company/contact/lead associations and activity identity are represented before dependent integrations are built; unresolved details remain open until approved.

**Completion gate:** Company/contact/lead associations, lead operations, and activity recording have been tested against their approved requirements.

#### Stage 4 — Buying Intent Scoring Engine (P1)

- Process recorded activity events.
- Implement the documented scoring rules.
- Apply the score cap and documented intent classifications.
- Prevent duplicate event processing.
- Update company intent information.

**Completion gate:** Activity-to-score integration tests pass, including score calculation, cap/classification, duplicate-event behavior, and company intent information. The deduplication strategy and score recalculation policy must be resolved before their implementation.

#### Stage 5 — Business Operations (P1)

**Track A — Marketing Campaign Management**

- Implement campaign CRUD operations.
- Implement documented audience criteria and company selection.
- Track campaign performance.

**Track B — Task Management**

- Create and assign tasks.
- Track due dates and documented statuses.
- Associate tasks with companies and leads.

These tracks may be developed in parallel where prerequisites permit. Campaign audience selection may use company attributes and minimum intent as documented, but the technical integration with intent scoring and audience refresh behavior are not finalized.

**Completion gate:** Campaign and task workflows work against their approved requirements, including audience selection, company/lead associations, task assignment, due dates, and statuses. Performance definitions and score-to-campaign integration behavior must be resolved where required by the acceptance criteria.

#### Stage 6 — Notifications and Real-Time Integration (P2)

- Decide and implement approved notification triggers and recipients.
- Integrate the documented Socket.IO real-time notification capability.
- Support approved task-related and lead-related notifications.
- Verify notification persistence and delivery.

Do not assume specific triggers, recipients, or processing sequences. **Completion gate:** Approved events are generated, persisted, and delivered to the correct users. This gate requires notification triggers and recipient mapping to be decided first.

#### Stage 7 — Analytics Dashboard (P2)

- Implement backend aggregation and metrics.
- Build dashboard KPIs and charts.
- Report high-intent companies.
- Report campaign and sales performance.

Dashboard UI work may begin earlier with sample data. Actual backend analytics integration requires the relevant data sources and approved metric definitions. **Completion gate:** Dashboard metrics match the underlying application data for the approved definitions, and the required charts are verified.

#### Stage 8 — Final Integration and Quality Assurance (P2)

- Run cross-module integration testing.
- Run end-to-end tests for complete business workflows.
- Verify security and authorization behavior.
- Verify error handling and edge cases.
- Run regression checks and finalize documentation.

**Completion gate:** Mandatory workflows pass their acceptance criteria, relevant regression/security/performance checks are recorded, and documentation accurately reflects verified behavior. No check is considered passed unless it has actually been run and its result reviewed.

### C. Priority Classification

- **P0 — Foundation:** Prerequisites that must be established before dependent development, including project foundations and authentication.
- **P1 — Core:** Essential business functionality, including company, contact/lead, activity, intent scoring, campaign, and task modules.
- **P2 — Integration:** Advanced functionality and cross-module integration, including real-time notifications, dashboard integration, and final quality assurance.

These are project planning classifications for sequencing work. They are not priority labels explicitly assigned by the original project specification and do not change which modules are mandatory.

### D. Parallel Development Opportunities

- Contact and Lead Management can progress alongside Website Activity Tracking after their shared requirements and data contracts are agreed.
- Marketing Campaign Management can progress alongside Task Management where prerequisites permit.
- Analytics user-interface work can begin earlier using sample data; actual backend integration waits for relevant data sources and agreed metric definitions.
- Authentication, project conventions, and integration contracts are shared concerns across modules and should be coordinated as dependent work is planned.

Parallel development does not remove functional dependencies or the need to agree on shared contracts before integration.

### E. Testing Strategy

Use three testing levels:

1. **Unit testing:** Verify individual functions and components.
2. **Integration testing:** Verify interactions between dependent modules.
3. **End-to-end testing:** Verify complete business workflows from the user or system perspective.

Apply the levels throughout development:

- Add and run relevant unit tests alongside each module.
- Add integration tests when connecting dependent modules.
- Add end-to-end tests for complete business workflows.
- Include final regression, security, and performance checks where supported by approved requirements and available test procedures.

MarketPulse examples include:

- Activity event to intent score, including documented score rules, cap/classification, and duplicate prevention.
- Company to contact/lead association.
- Lead assignment to follow-up task; test notification behavior only after its trigger and recipient rules are approved.
- Complete workflow from company creation through contact/lead work and sales follow-up.

This strategy describes planned verification, not test results or commands verified in the repository.

### F. Module Completion Gates

A stage is not complete merely because code exists. Its documented functionality and relevant tests must pass, and the result must be verified.

| Stage | Proposed completion gate |
|---|---|
| Foundation | Frontend, backend, and database connection are verified. |
| Authentication | Login and approved role restrictions work. |
| Company | Company records can be managed and retrieved reliably. |
| Core Data Modules | Company/contact/lead associations, lead operations, and activity recording are tested. |
| Intent Scoring | Activity-event-to-score integration tests pass. |
| Business Operations | Campaign and task workflows work against approved requirements. |
| Notifications | Approved events are generated, persisted, and delivered to correct users. |
| Analytics | Metrics match the underlying application data for approved definitions. |
| Final QA | Mandatory workflows pass their acceptance criteria and final checks are recorded. |

Some gates depend on unresolved design decisions listed below; do not mark those gates complete until the relevant criteria are approved and verifiable.

### G. Open Design Decisions and Risks

These remain unresolved; this roadmap does not silently decide them:

1. Exact database schemas and indexes.
2. Technical role-based access control (RBAC) permission matrix.
3. Visitor-to-company identification.
4. Activity event deduplication strategy.
5. Intent score recalculation policy.
6. Campaign audience refresh behavior.
7. Notification triggers and recipients.
8. Analytics metric definitions.

Implementation risks include beginning a dependent feature before its required data contract or decision is agreed, treating a potential relationship as a confirmed integration, and declaring a stage complete without relevant test evidence. In particular, the technical integration and refresh behavior for score-based campaign targeting remain unresolved, as do campaign target-reached notification triggers. These are planning risks, not claims of existing failures.
