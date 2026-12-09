# MarketPulse Architecture

## Status and Scope

This document describes the **documented conceptual architecture** from the MarketPulse project specification. It does not assert that any component or flow has been implemented. The repository root currently contains project documentation only; application implementation remains **To be verified**.

## High-Level Conceptual Architecture

MarketPulse is specified as a MERN application. A React frontend communicates with a Node.js and Express.js backend through REST APIs. The backend uses Mongoose to access a MongoDB database. JWT is specified for authentication, and role-based authorization is required. Socket.IO provides the documented real-time notification channel; notification records are persisted in MongoDB.

```text
React frontend
  | REST requests (Axios is the approved frontend client; implementation unverified)
  v
Express.js / Node.js backend
  | Mongoose data access
  v
MongoDB

Frontend <---- real-time notification events via Socket.IO ----> Backend
```

This diagram is conceptual. It does not describe verified source code, deployment topology, or network configuration.

## Main System Components

- **React frontend:** Provides the user interface, protected routes, account and workflow screens, analytics charts, loading indicators, and meaningful error messages. React Router and Axios are the approved routing and HTTP-client choices; implementation remains unverified.
- **Express.js and Node.js backend:** Provides REST APIs, backend input validation, authentication and role-based authorization, business behavior including intent scoring, centralized error handling, and appropriate HTTP status codes.
- **Authentication:** Registration, login and logout are required; passwords must be hashed using bcrypt, JWT authentication is specified, and frontend routes and backend APIs must be protected. The four roles are Admin, Sales Manager, Sales Representative, and Marketing Manager. Documented role responsibilities are listed below. Exact technical authorization rules and the endpoint-level or page-level permission matrix remain **To be verified**.
- **MongoDB and Mongoose:** MongoDB Atlas is the approved primary database host; Mongoose is the selected ODM and backend data-access technology. Cluster configuration and implementation remain pending.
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
| Use JWT authentication and bcrypt password hashing | Documented requirement; Phase 5.1 selects jsonwebtoken and bcryptjs | Authentication requirements and approved technology selection |
| Enforce role-based permissions for four user roles | Documented requirement | User roles and authorization requirements |
| Access MongoDB using Mongoose | Documented requirement | Backend technology requirements |
| Use Socket.IO for real-time notifications and persist notifications in MongoDB | Documented requirement | Task Management and Notifications requirements |
| Perform intent scoring on backend, normalize to 100, and guard against duplicate processing | Documented requirement | Buying Intent Scoring Engine requirements |
| Use Tailwind CSS, Axios, and Recharts | Phase 5.1 approved selections | Selected from the documented frontend options |
| Use MongoDB Atlas as the primary database host | Phase 5.1 approved selection | Selected from the documented Atlas/local options |

## Non-functional Requirements

The conceptual design must account for performance and efficient database queries; server-side pagination for large datasets; secure password storage and protected APIs; backend input validation and role-based access control; centralized error handling and appropriate HTTP status codes; reliability for invalid requests and missing records; responsive UI, loading indicators, and meaningful error messages; and protection of secrets and sensitive information.

## Alternatives and Trade-offs

The original project specification listed alternatives for styling, HTTP requests, charting, and MongoDB hosting. Phase 5.1 now selects Tailwind CSS, Axios, Recharts, and MongoDB Atlas, respectively. The approved implementation rationale and relevant alternatives are recorded in [Phase 5.1 — Finalized Technology Stack](#phase-51--finalized-technology-stack). The exact Atlas cluster configuration and dependency versions remain pending; those are configuration decisions rather than unresolved product-stack selections.

## Project Organization

The approved target repository and application structure is documented in [Phase 5.3 — Project Folder Structure](#phase-53--project-folder-structure). This is a target structure, not evidence that application folders or source code exist; current implementation remains **To be verified**.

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

**Completion gate:** Frontend, backend, and database connection are set up and verified. The approved target folder structure is documented in Phase 5.3; creating and verifying it, application configuration, and environment-variable names remain pending.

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

## Proposed Database Design

**Status:** This is a proposed engineering design, not implemented MongoDB collections or Mongoose schemas. The original project requirements establish the MERN stack and nine collection responsibilities; field types, optionality, indexes, lifecycle rules, and validation below are proposed unless explicitly marked pending. No schemas, models, or application code are created by this documentation.

### 1. Database Overview

| Collection | Responsibility |
|---|---|
| Users | User accounts, authentication data, roles, and active state. |
| Companies | Target business accounts and company-level intent information. |
| Contacts | People associated with companies. |
| Leads | Sales opportunities, company/contact associations, assignment, status, and notes. |
| Activities | Website activity events associated with a company/contact where known, or an anonymous visitor. |
| Campaigns | Campaign details, audience criteria, status, and performance counts. |
| CampaignAccounts | Junction records connecting campaigns with selected companies. |
| Tasks | Assigned follow-up work, optionally associated with a company or lead. |
| Notifications | Persisted notifications belonging to individual users. |

Collection names and high-level responsibilities are documented requirements. The inventories below are proposed MongoDB/Mongoose design, not implemented schemas.

### 2. Proposed Collection Fields

**Required**, **Optional**, and **Default** below describe this proposal. Any field whose requiredness is not resolved is marked **Pending**. ObjectId, Decimal128, and other type names are proposed MongoDB/BSON types.

#### Users

| Field | Proposed type | Requiredness / reference / default |
|---|---|---|
| _id | ObjectId | Primary identifier. |
| name | String | Required. |
| email | String | Required; unique and lowercase proposed. |
| password | String | Required; secure hash only, never plaintext. |
| role | String enum | Required; Admin, Sales Manager, Sales Representative, Marketing Manager. |
| isActive | Boolean | Optional input; proposed default true. |
| createdAt | Date | Managed through proposed Mongoose timestamps. |
| updatedAt | Date | Managed through proposed Mongoose timestamps. |

#### Companies

| Field | Proposed type | Requiredness / reference / default |
|---|---|---|
| _id | ObjectId | Primary identifier. |
| name | String | Required; not globally unique by default. |
| website | String | Optional. |
| industry | String | Required. |
| location | String | Required. |
| employeeCount | Number | Optional; proposed non-negative integer. |
| annualRevenue | Decimal128 | Optional; proposed monetary representation. |
| currency | String | ISO 4217 code; proposed default INR. |
| size | String enum | Requiredness pending; Small, Medium, Large. |
| status | String enum | Requiredness pending; Active, Inactive, Prospect. |
| intentScore | Number | Optional input; proposed integer 0–100, default 0. |
| createdAt | Date | Managed through proposed Mongoose timestamps. |
| updatedAt | Date | Managed through proposed Mongoose timestamps. |

intentLevel (Low, Medium, High) should initially be derived from intentScore, not stored separately. Company names are not globally unique by default.

#### Contacts

| Field | Proposed type | Requiredness / reference / default |
|---|---|---|
| _id | ObjectId | Primary identifier. |
| name | String | Required. |
| email | String | Optional; not globally unique by default. |
| phone | String | Optional; preserves country codes and leading zeros. |
| designation | String | Optional. |
| companyId | ObjectId | Required reference to Companies. |
| createdAt | Date | Managed through proposed Mongoose timestamps. |
| updatedAt | Date | Managed through proposed Mongoose timestamps. |

#### Leads

| Field | Proposed type | Requiredness / reference / default |
|---|---|---|
| _id | ObjectId | Primary identifier. |
| title | String | Required. |
| companyId | ObjectId | Required reference to Companies. |
| contactId | ObjectId | Optional reference to Contacts. |
| assignedTo | ObjectId | Required reference to Users. |
| createdBy | ObjectId | Proposed required reference to Users. |
| status | String enum | Requiredness pending; New, Contacted, Qualified, Proposal, Negotiation, Converted, Lost. |
| notes | Array of embedded objects | Proposed note objects; exact structure pending. |
| createdAt | Date | Managed through proposed Mongoose timestamps. |
| updatedAt | Date | Managed through proposed Mongoose timestamps. |

#### Activities

| Field | Proposed type | Requiredness / reference / default |
|---|---|---|
| _id | ObjectId | Primary identifier. |
| eventId | String | Proposed unique event identifier; requiredness/enforcement depend on ingestion strategy. |
| eventType | String | Required. |
| page | String | Optional. |
| companyId | ObjectId | Optional reference to Companies. |
| contactId | ObjectId | Optional reference to Contacts. |
| visitorId | String | Optional. |
| sessionId | String | Optional. |
| timestamp | Date | Required event timestamp. |
| metadata | Object | Optional embedded event-specific information. |
| createdAt | Date | Proposed timestamp; whether updatedAt is added remains pending. |

Anonymous visitors may generate records without a known company or contact. Activity records events; Intent Scoring processes accepted events. Visitor identification and deduplication are not finalized.

#### Campaigns

| Field | Proposed type | Requiredness / reference / default |
|---|---|---|
| _id | ObjectId | Primary identifier. |
| name | String | Required. |
| description | String | Optional. |
| targetIndustry | String | Optional. |
| targetLocation | String | Optional. |
| minimumIntentScore | Number | Proposed range 0–100; requiredness to be approved. |
| startDate | Date | Required. |
| endDate | Date | Required; must not precede startDate. |
| status | String enum | Requiredness pending; Draft, Active, Completed. |
| createdBy | ObjectId | Proposed required reference to Users. |
| enquiries | Number | Optional input; proposed default 0. |
| convertedLeads | Number | Optional input; proposed default 0. |
| createdAt | Date | Managed through proposed Mongoose timestamps. |
| updatedAt | Date | Managed through proposed Mongoose timestamps. |

Conversion rate should be derived from enquiries and converted leads, not independently maintained by default. Attribution and exact calculation rules remain pending.

#### CampaignAccounts

| Field | Proposed type | Requiredness / reference / default |
|---|---|---|
| _id | ObjectId | Primary identifier. |
| campaignId | ObjectId | Required reference to Campaigns. |
| companyId | ObjectId | Required reference to Companies. |
| addedAt | Date | Proposed association timestamp; default pending. |

This is the junction collection for the logical many-to-many Campaign–Company relationship.

#### Tasks

| Field | Proposed type | Requiredness / reference / default |
|---|---|---|
| _id | ObjectId | Primary identifier. |
| title | String | Required. |
| description | String | Optional. |
| assignedTo | ObjectId | Required reference to Users. |
| companyId | ObjectId | Optional reference to Companies. |
| leadId | ObjectId | Optional reference to Leads. |
| dueDate | Date | Required. |
| status | String enum | Requiredness pending; Pending, In Progress, Completed, Overdue. |
| createdBy | ObjectId | Proposed required reference to Users. |
| createdAt | Date | Managed through proposed Mongoose timestamps. |
| updatedAt | Date | Managed through proposed Mongoose timestamps. |

General tasks may have neither a company nor lead association. Automatic transition to Overdue remains an implementation decision.

#### Notifications

| Field | Proposed type | Requiredness / reference / default |
|---|---|---|
| _id | ObjectId | Primary identifier. |
| userId | ObjectId | Required reference to Users. |
| title | String | Required. |
| message | String | Required. |
| type | String | Required. |
| isRead | Boolean | Optional input; proposed default false. |
| createdAt | Date | Proposed creation timestamp. |

MongoDB provides persistence and Socket.IO is intended for real-time delivery. Exact notification triggers and recipients remain unresolved.

### 3. Proposed Validation and Design Decisions

These are proposed engineering decisions, not original requirements or implemented validation rules.

| Area | Proposed validation / decision | Status / clarification |
|---|---|---|
| Users | Require name, email, password, role; lowercase-normalize and uniquely index email. | Proposed; confirm behavior before implementation. |
| Users | Store only secure password hashes. | Never store plaintext. |
| Users | Restrict role to Admin, Sales Manager, Sales Representative, Marketing Manager. | Proposed enum values from documented roles. |
| Users | Default isActive to true. | Proposed. |
| Companies | Require name, industry, location; no global uniqueness on name. | Proposed. |
| Companies | employeeCount, when supplied, is a non-negative integer. | Proposed. |
| Companies | annualRevenue uses Decimal128; currency is an ISO 4217 code, proposed default INR. | Financial conventions/default remain pending. |
| Companies | size: Small/Medium/Large; status: Active/Inactive/Prospect. | Proposed enums; other requiredness pending. |
| Companies | intentScore is integer 0–100, default 0; derive intent level initially. | Proposed; score recalculation pending. |
| Contacts | Require name and companyId; email optional and not globally unique by default. | Proposed. |
| Contacts | Store phone as String. | Preserves country codes and leading zeros. |
| Leads | Require title, companyId, assignedTo; createdBy proposed required; contactId optional. | Proposed field rules. |
| Leads | Status is New, Contacted, Qualified, Proposal, Negotiation, Converted, or Lost. | Proposed enum from documented stages. |
| Activities | Require eventType and timestamp; companyId/contactId may be absent. | Supports anonymous activity. |
| Activities | Unique eventId can help prevent duplicate ingestion. | Proposed; requiredness and enforcement depend on ingestion decision. |
| Campaigns | Require name, startDate, endDate; endDate must not precede startDate. | Proposed. |
| Campaigns | minimumIntentScore is 0–100; decide requiredness before implementation. | Proposed validation decision. |
| Campaigns | Status is Draft, Active, or Completed. | Proposed enum. |
| Campaigns | Default enquiries/convertedLeads to 0; derive conversion rate by default. | Attribution and zero-enquiry behavior require definition. |
| CampaignAccounts | Require campaignId/companyId; unique compound index recommended. | Proposed duplicate prevention. |
| Tasks | Require title, assignedTo, dueDate; companyId and leadId optional. | Proposed. |
| Tasks | Status is Pending, In Progress, Completed, or Overdue. | Proposed enum; automatic overdue handling undecided. |
| Notifications | Require userId, title, message, type; default isRead to false. | Proposed. |
| Timestamps | Mongoose timestamps are the proposed strategy. | Reconcile Activities, which currently lists createdAt only. |

Requiredness not stated above remains pending; the proposal does not make every listed field mandatory.

### 4. Proposed Collection Relationships

These are proposed ObjectId references. MongoDB references do not automatically enforce SQL-style foreign-key constraints.

| Parent | Child | Reference field | Cardinality | Requiredness | Explanation |
|---|---|---|---|---|---|
| Users | Leads | assignedTo | 1:N | Required on Lead | Assignment; distinct from creator. |
| Users | Leads | createdBy | 1:N | Proposed required | Creator; distinct from assignee. |
| Users | Tasks | assignedTo | 1:N | Required on Task | Assignment; distinct from creator. |
| Users | Tasks | createdBy | 1:N | Proposed required | Creator; distinct from assignee. |
| Users | Campaigns | createdBy | 1:N | Proposed required | Campaign creator. |
| Users | Notifications | userId | 1:N | Required on Notification | Notifications belong to individual users. |
| Companies | Contacts | companyId | 1:N | Required on Contact | Company association. |
| Companies | Leads | companyId | 1:N | Required on Lead | Company association. |
| Contacts | Leads | contactId | 1:N | Optional on Lead | A lead may omit a contact. |
| Companies | Activities | companyId | 1:N | Optional on Activity | Anonymous activity may lack company. |
| Contacts | Activities | contactId | 1:N | Optional on Activity | Anonymous activity may lack contact. |
| Campaigns | CampaignAccounts | campaignId | 1:N | Required on CampaignAccount | A campaign may have many company links. |
| Companies | CampaignAccounts | companyId | 1:N | Required on CampaignAccount | A company may be selected in many campaigns. |
| Companies | Tasks | companyId | 1:N | Optional on Task | General tasks may lack company association. |
| Leads | Tasks | leadId | 1:N | Optional on Task | General tasks may lack lead association. |

Campaigns and Companies have a logical Many-to-Many relationship through CampaignAccounts. The two User–Lead references (assignedTo and createdBy) and two User–Task references are separate relationships. A User may have many assigned Leads/Tasks; Notifications belong to individual Users. Final cardinality and optionality review remains pending.

### 5. References Versus Embedding Strategy

A hybrid MongoDB design is proposed. Keep independently managed business entities as separate documents and reference them by ObjectId to avoid copying complete related records and creating unnecessary duplicate data.

**Referencing:** Use ObjectId references for independently managed Users, Companies, Contacts, Leads, Activities, Campaigns, CampaignAccounts, Tasks, and Notifications. Users are referenced for assignment, creation, and notification ownership; Contacts and Leads reference Companies; Activities and Tasks may reference Companies; CampaignAccounts references both Campaigns and Companies.

**Embedding:** Embed small, tightly coupled nested information: Lead notes as an array of note objects and Activity metadata as an event-specific object. Their detailed structures remain pending. Campaign targeting criteria remain fields on Campaigns. Do not embed full Contact or Lead documents inside Companies in this proposal.

CampaignAccounts is the junction collection for the logical many-to-many relationship and may carry addedAt. ObjectId references do not prove the target exists or enforce relationship rules. Application-level validation and deletion handling are needed; MongoDB does not automatically enforce SQL-style foreign keys.

The final References-versus-Embedding review is pending.

### 6. Proposed Index Recommendations

These are initial recommendations based on expected query patterns. Verify them against actual queries and performance; compound indexes may be more appropriate than separate indexes for every listed field.

| Collection | Proposed indexes |
|---|---|
| Users | Unique email index (with lowercase normalization). |
| Companies | Candidate indexes on industry, location, intentScore. |
| Contacts | Candidate index on companyId. |
| Leads | Candidate indexes on companyId, assignedTo, status. |
| Activities | Candidate indexes on timestamp, companyId, visitorId, sessionId. |
| Campaigns | Candidate indexes on status, createdBy. |
| CampaignAccounts | Unique compound index on (campaignId, companyId). |
| Tasks | Candidate indexes on assignedTo, status, dueDate. |
| Notifications | Candidate indexes on userId, isRead, createdAt. |

A unique eventId index is proposed to help prevent duplicate Activity ingestion, subject to the final ingestion strategy and eventId requiredness. These are not finalized indexes.

### 7. Currency and Analytics Conventions

#### Currency

- Use Decimal128 for monetary values such as Companies.annualRevenue.
- Store an ISO 4217 currency code with the amount; proposed initial default is INR.
- Do not assume automatic currency conversion.
- Revenue pipeline is not fully designed: proposed Leads have no monetary value and pipeline calculation rules are unspecified.

#### Analytics

These are proposed initial definitions, not verified implementation:

| Metric | Proposed definition |
|---|---|
| Total Companies | Count non-archived Companies; archive representation is not in the field inventory and must be decided. |
| Total Contacts | Count non-archived Contacts; archive representation must be decided. |
| Total Leads | Count non-archived Leads; archive representation must be decided. |
| High-Intent Companies | intentScore >= 70. |
| Active Campaigns | Campaigns with Active status. |
| Converted Leads | Leads with Converted status. |
| Leads by Status | Count grouped by lead status. |
| Monthly Lead Generation | Leads grouped by creation month. |
| Campaign Enquiries | Enquiries attributed to a campaign. |
| Campaign Converted Leads | Converted leads attributed to a campaign. |
| Campaign Conversion Rate | convertedLeads / enquiries × 100; display N/A when enquiries are zero. |
| Sales Representative Performance | Assigned leads, converted leads, and conversion rate; denominator and attribution rules pending. |

Campaign attribution and exact aggregation logic need implementation-level definition. Backend APIs and MongoDB aggregation are part of the documented analytics approach, but actual API behavior and aggregation pipelines are unverified. Analytics must not become the owner of records maintained by other modules.

### 8. Activity Identity and Deduplication

The proposed Activity structure includes eventId, eventType, page, optional companyId/contactId, optional visitorId/sessionId, timestamp, and optional metadata.

- eventId is proposed to uniquely identify an ingested event; a unique index is recommended, subject to final ingestion design.
- visitorId identifies a visitor where possible; identity resolution is unresolved.
- sessionId groups interactions within a browsing session; exact semantics are unspecified.
- companyId and contactId can be absent for anonymous visitors.
- Scoring should process each accepted event only once; enforcement and reprocessing strategy are unresolved.
- Intent score is capped at 100; levels are Low 0–39, Medium 40–69, High 70–100.

Documented score contributions: Homepage +5; Product page +10; Pricing page +20; Brochure download +15; Contact submission +30; Repeat visits +10.

The repeat-visit definition, visitor-to-company identification, event retention period, and score recalculation/reprocessing policy remain unresolved. No identity algorithm or repeat-visit time window is assumed.

### 9. Proposed Deletion and Lifecycle Policy

This is a proposed default, not implemented behavior:

- No automatic cascade deletion by default.
- Prefer archive/deactivation for Users, Companies, and Contacts when historical references exist.
- Preserve Lead, Activity, and completed Task history.
- Campaigns may be archived or marked Completed.
- Remove CampaignAccounts associations through controlled campaign management.
- Notifications may support controlled deletion.

Retention periods, legal deletion requirements, recovery policies, archive representation, and administrator deletion permissions remain unresolved. Referential integrity and cleanup behavior require application-level decisions.

### 10. RBAC Boundaries

Documented business roles and responsibilities:

- **Admin:** Manage user accounts and roles; view companies, leads, campaigns and application-wide analytics; manage settings.
- **Sales Manager:** Manage sales representatives; assign companies and leads; monitor lead conversion and sales performance/analytics.
- **Sales Representative:** View assigned companies and activities; manage assigned leads/status; add follow-up tasks; record notes and interactions.
- **Marketing Manager:** Create campaigns; define audiences and select companies; view campaign performance and marketing analytics.

These are documented business responsibilities, not a complete technical permission matrix. Backend authorization is required; frontend visibility alone is insufficient. Deny-by-default and initially restricting Sales Representatives to assigned records are **proposed security decisions**. Exact API CRUD permissions, record-level rules, and role-specific analytics visibility remain unresolved.

### 11. Proposed Entity-Relationship Diagram

This proposed ER diagram represents the 15 logical references above. Required references use a single parent (||) for each child; optional references use zero-or-one (o|) on the parent side. Each parent may relate to zero or many child records (o{). It is conceptual and does not imply implemented schemas or automatic foreign-key enforcement.

~~~mermaid
erDiagram
    USERS {
        ObjectId _id PK
    }
    COMPANIES {
        ObjectId _id PK
    }
    CONTACTS {
        ObjectId _id PK
        ObjectId companyId FK
    }
    LEADS {
        ObjectId _id PK
        ObjectId companyId FK
        ObjectId contactId FK
        ObjectId assignedTo FK
        ObjectId createdBy FK
    }
    ACTIVITIES {
        ObjectId _id PK
        ObjectId companyId FK
        ObjectId contactId FK
    }
    CAMPAIGNS {
        ObjectId _id PK
        ObjectId createdBy FK
    }
    CAMPAIGNACCOUNTS {
        ObjectId _id PK
        ObjectId campaignId FK
        ObjectId companyId FK
    }
    TASKS {
        ObjectId _id PK
        ObjectId assignedTo FK
        ObjectId createdBy FK
        ObjectId companyId FK
        ObjectId leadId FK
    }
    NOTIFICATIONS {
        ObjectId _id PK
        ObjectId userId FK
    }

    USERS ||--o{ LEADS : assignedTo
    USERS ||--o{ LEADS : createdBy
    USERS ||--o{ TASKS : assignedTo
    USERS ||--o{ TASKS : createdBy
    USERS ||--o{ CAMPAIGNS : createdBy
    USERS ||--o{ NOTIFICATIONS : userId
    COMPANIES ||--o{ CONTACTS : companyId
    COMPANIES ||--o{ LEADS : companyId
    CONTACTS o|--o{ LEADS : contactId_optional
    COMPANIES o|--o{ ACTIVITIES : companyId_optional
    CONTACTS o|--o{ ACTIVITIES : contactId_optional
    CAMPAIGNS ||--o{ CAMPAIGNACCOUNTS : campaignId
    COMPANIES ||--o{ CAMPAIGNACCOUNTS : companyId
    COMPANIES o|--o{ TASKS : companyId_optional
    LEADS o|--o{ TASKS : leadId_optional
~~~

The diagram includes all nine collections and separate assignedTo/createdBy relationships. Optional Company/Contact links on Activities permit anonymous visitor records. Optional Company/Lead links allow general Tasks without those associations. CampaignAccounts is the junction for Campaign–Company many-to-many. FK labels denote proposed ObjectId references only; MongoDB does not automatically enforce foreign keys.

### 12. Unresolved Database and Implementation Decisions

These remain pending; no answers are invented:

1. Exact technical RBAC matrix.
2. Repeat-visit scoring definition.
3. Anonymous visitor-to-company identity resolution.
4. Activity retention period.
5. Campaign audience refresh behavior when intent changes.
6. Campaign attribution and conversion metric rules.
7. Lead monetary value and revenue pipeline calculation.
8. Detailed deletion, recovery, retention, and archive representation policies.
9. Final index optimization after actual query patterns are available.
10. Exact notification triggers and recipients.
11. Intent score recalculation and event reprocessing policy.
12. Exact structure of embedded Lead notes.
13. Final References-versus-Embedding review.
14. Final cardinality and optionality review.
15. Currency and financial storage conventions.
16. Detailed Activity metadata structure.
17. eventId requiredness and event-ingestion uniqueness enforcement.
18. Whether Activities receive updatedAt under the proposed Mongoose timestamp strategy.
19. Zero-enquiry and Sales Representative conversion-rate conventions.

The proposed database design is not fully finalized and is not implemented.



## API Inventory and Specification

This section is a proposed API design for the documented MarketPulse modules. The original project specification supplied initial endpoint references, but not complete API contracts. The routes, methods, request/response formats, and authorization guidance below are proposals, not implemented behavior or finalized technical decisions. All paths use the proposed /api base prefix.

### 1. API Design Overview

- Use lowercase plural resource names, such as companies, contacts, leads, activities, campaigns, tasks, and notifications. Use lowercase kebab-case for multiword resource names where applicable.
- GET retrieves a collection or resource and does not change it.
- POST creates a resource or submits an operation such as authentication or event ingestion.
- PUT is proposed for full resource replacement; PATCH is proposed for partial updates or explicit state changes.
- DELETE represents permanent deletion only where the lifecycle policy permits it. Archiving is a separate PATCH action. Availability and authorization of permanent deletion remain subject to the unresolved lifecycle policy.
- All listed routes are proposed design unless noted as an initial endpoint reference in README. They are not claims that routes exist in code.
- Internal business processing, including intent scoring, is not automatically a public REST endpoint. Socket.IO notification delivery is described separately from REST.

### 2. Module-wise API Inventory

The table is an inventory of proposed REST routes. Resource-level authorization, archive/delete behavior, and some business rules remain pending.

#### Authentication and User Management

| Method | Proposed path | Purpose / status |
|---|---|---|
| POST | /api/auth/register | Register a user only if public registration is approved; policy is pending. |
| POST | /api/auth/login | Authenticate a user and return the proposed authentication response. Initial endpoint reference. |
| POST | /api/auth/logout | Proposed logout action; token invalidation behavior depends on the pending JWT/session design. |
| GET | /api/auth/me | Proposed retrieval of the authenticated user's profile. |
| PATCH | /api/auth/me | Proposed partial update of the authenticated user's profile. |
| PATCH | /api/auth/me/password | Proposed password change; credential verification rules are pending. |
| GET | /api/users | List users. Initial endpoint reference. |
| POST | /api/users | Proposed admin-managed user creation if registration policy requires it. |
| GET | /api/users/:id | Proposed retrieval of one user account. |
| PATCH | /api/users/:id | Proposed update of user account or role by authorized administrators; exact field permissions pending. |

#### Company and Account Management

| Method | Proposed path | Purpose / status |
|---|---|---|
| GET | /api/companies | List/search companies; proposed query filters, sorting, and pagination. Initial endpoint reference. |
| POST | /api/companies | Create a company. Initial endpoint reference. |
| GET | /api/companies/:id | Retrieve a company. Initial endpoint reference. |
| PUT | /api/companies/:id | Proposed full replacement of a company record. |
| PATCH | /api/companies/:id | Partially update company information. |
| PATCH | /api/companies/:id/archive | Proposed archive action, distinct from permanent deletion; archive policy and representation are pending. |
| DELETE | /api/companies/:id | Initial endpoint reference; proposed permanent deletion only if approved lifecycle and reference-handling rules permit it. |
| GET | /api/companies/:id/intent-score | Retrieve the company's intent score/classification once. Initial scoring is internal; this is the only proposed public score-read route. |

#### Contact and Lead Management

| Method | Proposed path | Purpose / status |
|---|---|---|
| GET | /api/contacts | List/search contacts; proposed filters and pagination. Initial endpoint reference. |
| POST | /api/contacts | Create a contact. Initial endpoint reference. |
| GET | /api/contacts/:id | Proposed retrieve one contact. |
| PATCH | /api/contacts/:id | Proposed partial contact update. |
| DELETE | /api/contacts/:id | Proposed deletion route; archive, permanent deletion, and historical reference behavior remain pending. |
| GET | /api/leads | List/search leads; proposed filters, status, assignee, sorting, and pagination. Initial endpoint reference. |
| POST | /api/leads | Create a lead. Initial endpoint reference. |
| GET | /api/leads/:id | Proposed retrieve one lead. |
| PUT | /api/leads/:id | Initial endpoint reference; proposed full replacement. |
| PATCH | /api/leads/:id | Proposed partial update. |
| PATCH | /api/leads/:id/status | Proposed explicit status update; permitted transitions remain pending. |
| PATCH | /api/leads/:id/assignment | Proposed assignment change for authorized users. |

#### Website Activity and Visitor Tracking

| Method | Proposed path | Purpose / status |
|---|---|---|
| GET | /api/activities | List/query recorded activities; access scope and filters are pending. Initial endpoint reference. |
| POST | /api/activities | Submit an activity event for validation and recording. Initial endpoint reference; identity and deduplication rules remain pending. |
| GET | /api/activities/:id | Proposed retrieval of one activity record; access rules pending. |

Activity ingestion may lead to internal scoring, but scoring operations are not listed as public REST endpoints.

#### Buying Intent Scoring

| Method | Proposed path | Purpose / status |
|---|---|---|
| — | No required public scoring operation | The backend scoring engine processes recorded activities internally. The proposed score-read route is listed once under Company Management. Scoring/reprocessing endpoints are not established. |

#### Marketing Campaign Management

| Method | Proposed path | Purpose / status |
|---|---|---|
| GET | /api/campaigns | List/search campaigns; proposed filters and pagination. Initial endpoint reference. |
| POST | /api/campaigns | Create a campaign. Initial endpoint reference. |
| GET | /api/campaigns/:id | Proposed retrieve one campaign. |
| PUT | /api/campaigns/:id | Proposed full replacement. |
| PATCH | /api/campaigns/:id | Proposed partial update. |
| PATCH | /api/campaigns/:id/archive | Proposed archive action, separate from permanent deletion. |
| DELETE | /api/campaigns/:id | Proposed permanent deletion only if lifecycle and association rules permit it; otherwise pending. |
| GET | /api/campaigns/:id/accounts | Proposed list of company associations through CampaignAccounts. |
| POST | /api/campaigns/:id/accounts | Proposed add company associations; duplicate handling follows proposed compound uniqueness. |
| DELETE | /api/campaigns/:id/accounts/:companyId | Proposed remove a campaign/company association through controlled campaign management. |

Campaign targeting by contact and the technical integration for minimum-intent selection are not fully defined by the proposed database relationships; those routes/behaviors remain pending.

#### Analytics Dashboard

| Method | Proposed path | Purpose / status |
|---|---|---|
| GET | /api/analytics/dashboard | Retrieve dashboard metrics and chart data from backend data. Initial endpoint reference; metric definitions and filters remain subject to the proposed analytics conventions and pending decisions. |

#### Task Management and Notifications

| Method | Proposed path | Purpose / status |
|---|---|---|
| GET | /api/tasks | List tasks; proposed filters include assignee, company, lead, status, and due date. Initial endpoint reference. |
| POST | /api/tasks | Create and assign a task. Initial endpoint reference. |
| GET | /api/tasks/:id | Proposed retrieve one task. |
| PUT | /api/tasks/:id | Proposed full replacement. |
| PATCH | /api/tasks/:id | Proposed partial update. |
| PATCH | /api/tasks/:id/status | Proposed explicit task status update. |
| DELETE | /api/tasks/:id | Proposed deletion route; history and lifecycle rules remain pending. |
| GET | /api/notifications | Retrieve notifications for the authorized user. Initial endpoint reference. |
| PATCH | /api/notifications/:id/read | Proposed mark one notification as read. |
| PATCH | /api/notifications/read-all | Proposed mark the authorized user's notifications as read. |

Socket.IO is the proposed real-time notification delivery capability; it is not a REST endpoint. Exact events and recipients remain pending.

### 3. Request Parameters and Request Body

Requests with bodies use JSON and an appropriate application/json content type. IDs in paths or JSON are represented as strings containing MongoDB ObjectId values. Dates use ISO 8601 strings; timezone handling remains unresolved.

- **Path parameters:** resource identifiers such as :id, :companyId.
- **Query parameters:** proposed filters and collection controls. Examples may include page, limit, sortBy, sortOrder, status, industry, location, assignedTo, companyId, and date bounds. Supported names, limits, and defaults must be finalized.
- **Request bodies:** contain only fields allowed for the operation. Server-owned fields such as IDs, timestamps, and creator identity should not be trusted from a client; exact assignment and creation rules remain part of the authorization/API design.

Representative proposed request examples follow. They illustrate shape only; values and permitted fields require validation against the final contract.

#### Company creation

~~~json
{
  "name": "Example Company",
  "website": "https://example.invalid",
  "industry": "Technology",
  "location": "Pune, IN",
  "employeeCount": 120,
  "annualRevenue": "25000000.00",
  "currency": "INR",
  "size": "Medium",
  "status": "Prospect"
}
~~~

#### Lead creation

~~~json
{
  "title": "Example opportunity",
  "companyId": "64a000000000000000000001",
  "contactId": "64a000000000000000000002",
  "assignedTo": "64a000000000000000000003",
  "status": "New",
  "notes": []
}
~~~

The note object structure is pending. Whether a client may set status or assignment at creation depends on authorization rules.

#### Activity ingestion

~~~json
{
  "eventId": "client-generated-event-id",
  "eventType": "pricing_page_visit",
  "page": "/pricing",
  "companyId": "64a000000000000000000001",
  "visitorId": "visitor-id-if-known",
  "sessionId": "session-id-if-known",
  "timestamp": "2026-01-15T10:30:00Z",
  "metadata": {}
}
~~~

Activity types and eventId requirements/deduplication are pending design decisions. Company and visitor identifiers may be absent when identity is unknown.

#### Campaign creation

~~~json
{
  "name": "Example campaign",
  "description": "Illustrative campaign",
  "targetIndustry": "Technology",
  "targetLocation": "Pune, IN",
  "minimumIntentScore": 40,
  "startDate": "2026-02-01T00:00:00Z",
  "endDate": "2026-03-01T00:00:00Z",
  "status": "Draft"
}
~~~

#### Task creation

~~~json
{
  "title": "Follow up with company",
  "description": "Illustrative follow-up",
  "assignedTo": "64a000000000000000000003",
  "companyId": "64a000000000000000000001",
  "dueDate": "2026-01-20T17:00:00Z",
  "status": "Pending"
}
~~~

A task may omit companyId and leadId under the proposed database design. Whether clients may set createdBy, status, or assignment is subject to authorization rules.

### 4. API Response Structure

The following envelopes are proposed conventions, not existing response contracts.

#### Success

~~~json
{
  "success": true,
  "data": {},
  "meta": {}
}
~~~

For non-paginated responses, meta may be omitted. For paginated collection responses, proposed metadata is:

~~~json
{
  "page": 1,
  "limit": 20,
  "totalItems": 0,
  "totalPages": 0
}
~~~

The response payload should not expose passwords, password hashes, secrets, or sensitive internal details. Decimal128 monetary values should be serialized as decimal strings in JSON to avoid numeric precision loss.

#### Error

~~~json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "The request could not be validated.",
    "details": [
      {
        "field": "name",
        "message": "This field is required."
      }
    ]
  }
}
~~~

Field-level validation details are proposed; exact error codes, messages, and envelope conventions remain to be finalized.

### 5. Authentication and Authorization

JWT-based authentication and password hashing are documented technology/security requirements. Phase 5.2 finalizes the JWT transport as HTTP-only Secure Cookies. The following authorization policies are proposals, not a finalized RBAC contract:

- Browsers send the JWT cookie with protected REST requests. JavaScript cannot read an HTTP-only cookie. Cross-origin cookie requests require credential-aware CORS and cookie configuration; state-changing cookie-authenticated requests require CSRF protection.
- Exact cookie attributes, allowed origins, CSRF token/mechanism, token expiry, refresh, revocation, and logout behavior remain pending.
- Hash passwords; never return passwords or password hashes.
- Protect backend APIs as well as frontend routes. Backend middleware should validate cookie-backed authentication and apply authorization; service-level logic should enforce record ownership/assignment and sensitive business rules. These responsibilities describe the approved architecture, not verified implementation.
- Apply deny-by-default: allow only explicitly authorized actions.
- User roles are Admin, Sales Manager, Sales Representative, and Marketing Manager.
- Public registration is conditional on an approved registration policy. If disabled, user creation is administrator-managed; the final policy is pending.
- Record-level authorization is required in addition to module-level visibility. Exact ownership, assignment, and sharing rules remain pending.

#### Proposed module-level permission outline

This outline reflects documented business responsibilities and suggests an initial access direction. It is not a complete CRUD matrix; every permission remains subject to review and implementation.

| Module | Admin | Sales Manager | Sales Representative | Marketing Manager |
|---|---|---|---|---|
| Authentication and User Management | Manage user accounts and roles; view users as documented. | Authenticate/manage own profile; user administration not specified. | Authenticate/manage own profile; user administration not specified. | Authenticate/manage own profile; user administration not specified. |
| Company and Account Management | View companies as documented; other company write permissions not specified. | Assign companies to representatives; other CRUD permissions not specified. | View assigned companies and activities. | Select companies for target audiences; company CRUD not specified. |
| Contact and Lead Management | View leads as documented; contact and lead write scope not specified. | Assign leads and monitor conversion; other CRUD boundaries not specified. | Manage assigned leads and update status; contacts/further record scope not specified. | Access not specified. |
| Website Activity and Visitor Tracking | Access not specified. | Access not specified. | View activity for assigned companies as documented. | Access not specified. |
| Buying Intent Scoring | Access not specified. | Access not specified. | Access not specified. | Access not specified. |
| Marketing Campaign Management | View campaigns as documented. | Access not specified. | Access not specified. | Create campaigns, define audiences, select companies, monitor performance. |
| Analytics Dashboard | Application-wide analytics as documented. | Sales analytics as documented. | Sales representative analytics visibility not specified. | Marketing analytics as documented. |
| Task Management and Notifications | Access not specified. | Access not specified. | Add follow-up tasks as documented; other task/notification permissions pending. | Access not specified. |

“Authenticate/manage own profile” is a proposed baseline for the documented authentication/profile capability, not a final role-level access decision. “Access not specified” must not be treated as a grant or a denial until the RBAC matrix is approved.

### 6. Module Dependencies and API Integration

#### REST, internal services, and Socket.IO

- **REST API:** Proposed client-facing request/response interface for resource operations and the initial endpoint references.
- **Internal backend services:** Proposed location for domain processing that should not require a public route for every internal action. Buying Intent Scoring is an internal backend responsibility; do not expose event scoring/reprocessing operations as mandatory public REST endpoints without approval.
- **Socket.IO:** Intended real-time notification delivery. Notification records remain persisted in MongoDB. Socket.IO events, recipients, and delivery semantics are unresolved.

Phase 5.2 resolves the initial backend communication approach as direct service-to-service function calls within the same backend application. It does not prescribe shared database access between modules or event-based internal communication.

#### Proposed functional integration paths

| Flow | Proposed information movement | Status |
|---|---|---|
| Activity ingestion → Intent Scoring → Company score | Validate/record an activity; internal scoring processes accepted events and updates the company intent score. | Functional flow documented; transaction boundaries, deduplication, retries, and exact service integration pending. |
| Lead assignment → Notifications | An assignment may produce a notification for relevant users. | Proposed integration; exact trigger and recipients unresolved. |
| Tasks → Notifications | Important task-related events may produce notifications. | Proposed integration; event types and recipients unresolved. |
| Company and intent data → Campaign audience | Campaign selection may use documented company attributes and minimum-intent criteria. | Audience criteria are documented; intent integration and audience refresh are potential/unresolved technical dependencies. |
| Business modules → Analytics | Backend analytics consumes company, contact, lead, intent, campaign, and conversion information. | Functional relationship documented; aggregation pipeline and source integration pending. |

#### Synchronous and asynchronous behavior

Ordinary REST request/response operations are proposed as synchronous from the caller's perspective. Event processing and notification delivery may be asynchronous concepts, with Socket.IO used for real-time delivery. The boundaries, ordering guarantees, failure behavior, and whether any specific operation is asynchronous are not finalized. Do not assume queues or brokers.

#### Initial backend organization

A **Modular Monolith** is the approved initial architecture: keep module responsibilities separated within one backend application. Business modules call other module services directly as needed. No message broker or microservices infrastructure is included initially. This is an approved target, not verified repository implementation.

If a provider module or integration is unavailable, consistent errors and logging are required by the non-functional requirements. Retry policies, queueing, timeout behavior, and recovery mechanisms remain unresolved; no specific mechanism is prescribed.

### 7. Error Responses and HTTP Status Codes

The following status-code mapping is proposed for the API; exact cases should be confirmed with the final contract. Errors use the common JSON error envelope described above.

| Status | Proposed use |
|---|---|
| 200 OK | Successful retrieval or update with a response body. |
| 201 Created | Resource successfully created. |
| 202 Accepted | Proposed for work accepted for later processing, only if asynchronous processing is approved. |
| 204 No Content | Successful operation with no response body, such as a permitted deletion. |
| 400 Bad Request | Malformed request or invalid general parameters. |
| 401 Unauthorized | Missing or invalid authentication. |
| 403 Forbidden | Authenticated caller lacks permission. |
| 404 Not Found | Resource does not exist or is not visible under approved disclosure rules. |
| 409 Conflict | Duplicate or conflicting state, such as a uniqueness conflict. |
| 413 Payload Too Large | Request body exceeds an approved size limit. |
| 415 Unsupported Media Type | Request uses an unsupported content type. |
| 422 Unprocessable Content | Well-formed request fails field or business validation. |
| 429 Too Many Requests | Approved rate limit exceeded; rate-limit policy is pending. |
| 500 Internal Server Error | Unexpected server error; return generic details externally and log securely internally. |
| 503 Service Unavailable | Required service/integration unavailable where this condition is exposed; exact mapping is pending. |

Do not return stack traces, secrets, or sensitive internal details to clients. Use centralized error handling and secure internal logging; exact logging controls are implementation decisions.

### 8. Validation Rules

These are proposed API-side checks aligned with the proposed database design. Validate on the backend even when the frontend also validates.

| Resource | Proposed validation |
|---|---|
| Users | Validate required name/email/password/role; normalize email; enforce proposed unique email; accept only documented role values; hash passwords; prevent unauthorized edits to role, isActive, or other sensitive fields. |
| Companies | Validate required name, industry, location; website format when supplied; employeeCount as a non-negative integer; annualRevenue as a valid decimal string and currency as an ISO code; intentScore as integer 0–100; proposed size/status enums. |
| Contacts | Validate name and required companyId; verify referenced Company; email format if supplied; phone remains a string. Email is not globally unique by default. |
| Leads | Validate title, required companyId and assignedTo; verify referenced Company, Contact (if supplied), and User; restrict status to documented stages; validate notes as an array while note object structure remains pending; protect assignment and status changes by authorization. |
| Activities | Validate eventType, timestamp, optional ObjectId references, page/session/visitor fields and metadata shape as finalized; allow missing company/contact for anonymous visitors; eventId uniqueness and duplicate handling depend on pending ingestion rules. |
| Campaigns | Validate name, dates, endDate not before startDate, minimumIntentScore range 0–100, proposed status values, and creator reference; enquiries/convertedLeads are non-negative counts; audience and conversion attribution rules pending. |
| Tasks | Validate title, dueDate, assignee reference and optional company/lead references; validate documented task status values; allow both companyId and leadId to be absent; automatic overdue behavior pending. |
| Notifications | Validate user reference, title, message, type, and Boolean isRead; default isRead to false; only authorized server-side processes should create notifications under the proposed security model. |

Cross-field rules include date ordering, valid references, score ranges, enum membership, and role authorization for sensitive fields. MongoDB ObjectId references do not enforce foreign keys; existence and access must be checked by application logic. Lead status transitions, campaign metric calculations, identity/deduplication, and notification triggers remain unresolved.

### 9. Unresolved API Design Decisions

- [ ] Registration policy: public self-registration or administrator-managed accounts.
- [ ] JWT expiry, refresh, revocation, and logout behavior.
- [ ] Exact RBAC and record-level permissions for all roles.
- [ ] Visitor identity and whether activity ingestion requires authentication.
- [ ] Duplicate event behavior and eventId requiredness.
- [ ] Scoring processing, recalculation, reprocessing, and retry policy.
- [ ] Campaign audience refresh when company attributes or intent scores change.
- [ ] Notification triggers, recipients, delivery sequence, and read-state behavior.
- [ ] Lead follow-up implementation and permitted status transitions.
- [ ] Archive, permanent deletion, recovery, and historical reference policy.
- [ ] Pagination defaults/maximums, supported filters/sorts, and rate limits.
- [ ] Timezone policy for dates and reporting periods.
- [ ] Final error envelope, validation detail format, and status-code mapping.
- [ ] Contact targeting representation and campaign attribution rules.
- [ ] Asynchronous operation boundaries, timeouts, queues, and retry behavior.
- [ ] Whether public intent-score refresh/recalculation endpoints are needed; none are currently proposed as mandatory.

### 10. Phase 4.4 Completion Summary

This documentation section records the proposed API design work for:

- **4.4.1 Module-wise API inventory:** proposed routes across all eight modules.
- **4.4.2 HTTP methods and REST endpoint naming:** base prefix, resource naming, and method semantics.
- **4.4.3 Request parameters, body, and responses:** parameter conventions, representative request examples, envelopes, and pagination metadata.
- **4.4.4 Authentication and authorization:** JWT transport and proposed role outline, record-level access caveats, and backend enforcement. The earlier Bearer-header proposal is superseded by the Phase 5.2 cookie transport decision below.
- **4.4.5 Module dependencies and API integration:** REST, internal service, Socket.IO, and proposed flow responsibilities.
- **4.4.6 Errors, HTTP status codes, and validation:** proposed mappings, common error structure, and per-resource validation.
- **4.4.7 Complete API inventory and final review:** eight-module route inventory and unresolved API decisions.

This is a documentation proposal only. It does not claim endpoint implementation or finalize unresolved technical contracts.

## Phase 5.1 — Finalized Technology Stack

This section records the approved Phase 5.1 technology selections. MERN is mandatory in the original project specification; the specific tools below are approved implementation choices. Approval of a technology does not mean its package has been installed or its integration implemented. Exact versions and configuration remain pending.

### Frontend

| Selection | Implementation role | Reason for selection | Relevant alternative / status |
|---|---|---|---|
| React.js | Frontend application and reusable UI components. | Required MERN frontend and the approved interface foundation. | No framework alternative selected. |
| Vite | Frontend development server and build tool for React. | Selected as the project's React build setup. | No specific alternative selected. |
| JavaScript | Language for frontend and backend application code. | Chosen for the initial implementation instead of adding TypeScript to the initial toolchain. | TypeScript was considered and not selected for the initial implementation. |
| Tailwind CSS | Frontend styling system. | Selected as the single styling approach for the initial UI. | Bootstrap was an available alternative and was not selected. |
| React Router | Client-side route navigation and protected frontend route handling. | Selected to support the documented multi-route application and protected routes. | No specific alternative selected. |
| Axios | Frontend HTTP client for REST API requests. | Selected as the shared request client for API communication. | Native Fetch API was an available alternative and was not selected. |
| Recharts | React dashboard charting. | Selected for visualizing the documented analytics in the React interface. | Chart.js was an available alternative and was not selected. |

### Backend and Database

| Selection | Implementation role | Reason for selection | Relevant alternative / status |
|---|---|---|---|
| Node.js and JavaScript | Backend runtime and implementation language. | Required MERN backend runtime; JavaScript aligns the initial backend language with the frontend. | TypeScript was not selected for the initial implementation. |
| Express.js | Backend HTTP framework for REST endpoints and middleware. | Required MERN server framework and the approved basis for the initial backend. | No framework alternative selected. |
| REST API architecture | Client-facing resource operations and request/response communication. | Matches the documented initial endpoint references and separates frontend requests from backend processing. | No other client-facing API style selected. |
| Modular Monolith | Initial organization of backend module responsibilities within one backend application. | Keeps the initial implementation organized by module without introducing distributed-service boundaries. | Microservices are not selected for the initial architecture; future architecture changes require separate approval. |
| MongoDB Atlas | Primary MongoDB hosting option. | Selected as the primary hosted database option for the project. | Local MongoDB was an available option and was not selected as the primary host. Cluster configuration remains pending. |
| Mongoose | MongoDB object-document mapper for backend data models and database interaction. | Selected as the project's ODM for the MongoDB data layer. | No ODM alternative selected. |

### Authentication, Security, and Real-Time Communication

| Selection | Implementation role | Reason for selection | Relevant alternative / status |
|---|---|---|---|
| JWT via jsonwebtoken | Create and verify JWTs for the approved token-based authentication approach. | JWT authentication is documented and this package is the approved implementation choice. | Token expiry, refresh, revocation, and logout behavior remain pending; no alternative auth scheme is selected here. |
| bcryptjs | Hash user passwords before storage and verify them during authentication. | Password hashing is required; bcryptjs is the approved JavaScript package choice. | Plaintext password storage is prohibited; no other password-hashing package is selected. |
| Helmet | Apply security-related HTTP headers in the Express backend. | Selected as a backend security middleware. | No alternative selected. |
| CORS | Configure which browser origins may make cross-origin requests to the backend. | Selected to support controlled frontend/backend cross-origin access where needed. | Allowed origins and exact policy remain configuration decisions. |
| dotenv | Load environment configuration for local/development processes. | Selected for environment-based configuration without hard-coding secrets. | Exact variable names and deployment-specific configuration remain pending. |
| Socket.IO | Real-time notification communication. | Selected for the documented real-time notification capability; notification records remain persisted in MongoDB. | REST remains for ordinary request/response operations; event names, recipients, and delivery behavior remain pending. |

### State Management and Development Tools

| Selection | Implementation role | Reason for selection | Relevant alternative / status |
|---|---|---|---|
| React built-in state and Context | Initial UI state and shared frontend state where needed. | Prefer the built-in approach initially and keep state management proportionate to demonstrated needs. | Redux is not being introduced without a demonstrated need. |
| npm | Install and manage JavaScript project packages and scripts. | Approved package manager for project development. | No package-manager alternative selected. |
| Git and GitHub | Version control and remote repository collaboration. | Approved development tools for tracking and sharing project changes. | No alternative selected. |
| Postman | Manually inspect and exercise proposed/implemented HTTP APIs during development. | Approved API development and request-testing tool. | No alternative selected. |
| Morgan | HTTP request logging middleware for Express during development/operation as configured. | Approved request-logging tool to support visibility into HTTP traffic. | No alternative selected. |
| Multer, conditional | Handle file-upload requests only if an approved, actual file-upload requirement arises. | Avoid adding upload handling before the project needs it. | Not part of the initial stack by default; whether uploads are needed remains pending. |

### Decisions That Remain Open

The technology selections above do not settle the following implementation details:

- Exact dependency versions.
- Frontend and backend testing frameworks.
- Request-validation library.
- MongoDB Atlas cluster configuration.
- Deployment platform.
- Detailed environment-variable names.
- File-upload implementation and whether Multer will be needed.

These items remain pending for their relevant future activities. No package installation, configuration, or implementation is implied by this technology decision record.

## Phase 5.2 — Frontend and Backend Architecture

This section records the approved target architecture. It supplements the Phase 4 analyses and Phase 5.1 technology selections; it does not claim that application folders, code, or runtime behavior have been implemented. Exact permission rules, environment configuration, cookie settings, and deployment topology remain unresolved where stated.

### Project Structure and Application Boundaries

The project root will contain two separate applications:

| Application | Approved responsibility and technology |
|---|---|
| `client/` | React.js frontend built with Vite. |
| `server/` | Node.js and Express.js backend providing the REST API and hosting Socket.IO on its HTTP server. |

The backend is one feature-based **Modular Monolith**, not a collection of microservices. Each business module owns its relevant routes, controllers, services, models, and validation where required. Modules communicate through direct service-to-service function calls within the same backend application. No message broker or microservices infrastructure is included initially.

The frontend is organized by feature, with shared components and common utilities. Exact paths beyond the representative structures below are not finalized.

### Backend Module Structure

The following is a representative structure for Leads under `server/src/modules/`; it documents intended organization and does not mean these files exist. Not every module needs every file.

```text
server/src/modules/leads/
  lead.routes.js
  lead.controller.js
  lead.service.js
  lead.model.js
  lead.validation.js
```

| File | Responsibility |
|---|---|
| `lead.routes.js` | Maps lead HTTP routes to controller actions and applicable route middleware. |
| `lead.controller.js` | Handles HTTP request/response concerns and delegates lead operations to services. |
| `lead.service.js` | Implements lead business operations and may call another module's service directly when needed. |
| `lead.model.js` | Defines the lead Mongoose model used for MongoDB persistence. |
| `lead.validation.js` | Holds request/input validation for lead operations where required. |

### Frontend Feature Structure

The following is a representative Leads feature structure under `client/src/`; it is a target organization, not existing source code. Simpler features may omit folders they do not need.

```text
client/src/features/leads/
  pages/
  components/
  hooks/
  leadService.js
```

| Path | Responsibility |
|---|---|
| `pages/` | Route-level screens for the Leads feature. |
| `components/` | UI components specific to the Leads feature. |
| `hooks/` | Reusable React hooks for Leads feature behavior. |
| `leadService.js` | Feature-specific API operations for lead resources, using the centralized Axios instance. |

Shared UI components and common utilities are available across features; their exact folder paths are not specified. React Context and built-in hooks (`useState`, `useReducer`) are the initial state-management approach. Redux Toolkit is not included initially.

### Frontend Routing and API Communication

React Router will use a centralized route configuration with protected routes, role-based route guards, and reusable layouts. These frontend guards support navigation and visibility; backend authentication, authorization, and record-level checks remain authoritative. The exact role-to-route and endpoint permission matrix remains pending implementation and verification.

The frontend will use a centralized Axios instance and feature-specific API service files. The shared instance will provide common API configuration, cookie credentials, and request/response interceptors for cross-cutting behavior. The JWT is not read from JavaScript because its cookie is HTTP-only. Exact base URL/configuration and interceptor behavior remain implementation details; any CSRF token handling must align with the still-pending CSRF mechanism.

```mermaid
flowchart LR
  P[Feature page or component] --> S[Feature API service]
  S --> A[Central Axios instance]
  A -->|REST request with cookie credentials and CSRF safeguards| R[Express REST API]
  R -->|HTTP response| A
  A --> S --> P
```

### Authentication and Authorization

JWT authentication uses the approved `jsonwebtoken` choice, with JWTs carried in HTTP-only Secure Cookies. Cookie-authenticated cross-origin requests require appropriate CORS and cookie configuration, and state-changing requests require CSRF protection. The exact cookie attributes, origin allowlist, CSRF mechanism, token lifetime/refresh/revocation, and logout behavior remain unresolved.

Backend middleware authenticates requests and applies authorization; service-level checks handle ownership, assignment, and sensitive business rules as applicable. Protected frontend routes and role-based route guards are also part of the architecture, but they do not replace backend enforcement. The documented responsibilities for Admin, Sales Manager, Sales Representative, and Marketing Manager are not a detailed technical permission matrix. Exact endpoint/page permissions and record-level rules remain pending.

### Backend Request Processing

The intended request path is HTTP middleware and validation, route/controller handling, module service logic, Mongoose model access, and a response through the controller. A service may call another module's service directly within the same backend process. This structure does not imply a broker, distributed service, or separate deployment per module.

```mermaid
flowchart LR
  Q[HTTP request] --> M[Express middleware: cookie JWT authentication and applicable authorization]
  M --> V[Input validation]
  V --> R[Module route and controller]
  R --> S[Module service]
  S -->|Direct in-process call when needed| X[Another module service]
  S --> D[Mongoose model]
  D --> DB[(MongoDB Atlas)]
  DB --> D --> S --> R --> H[HTTP response]
```

### Activity, Intent Scoring, and Company Update

Activity ingestion and intent scoring remain backend responsibilities. The accepted activity is processed by scoring logic, which updates the associated company's intent score through backend services and persistence. This conceptual flow does not finalize transaction, duplicate-event, retry, or service method details.

```mermaid
flowchart LR
  E[Recorded website activity] --> A[Activity module service]
  A --> I[Intent scoring service]
  I --> C[Company module service]
  C --> M[Mongoose company model]
  M --> DB[(MongoDB Atlas)]
```

### Real-Time Notifications

Socket.IO will be integrated with the existing Express HTTP server. Notification records are persisted in MongoDB. Authenticated users receive real-time notifications through user-specific Socket.IO rooms. Authentication for the Socket.IO connection must use the approved cookie-backed JWT approach. Room naming, event names, connection-authentication details, notification triggers, recipients, and delivery/read guarantees remain unspecified.

```mermaid
flowchart LR
  B[Backend business event] --> N[Notification handling]
  N -->|Persist notification| DB[(MongoDB Atlas)]
  N -->|Deliver to authenticated user's room| IO[Socket.IO on Express HTTP server]
  U[Authenticated client] <-->|Real-time notification| IO
```

### Overall Architecture

```mermaid
flowchart LR
  subgraph ClientApp[client/ — React and Vite]
    UI[Feature UI and shared components]
    ROUTER[React Router: protected routes, role guards, layouts]
    API[Feature API services and central Axios]
    UI --> ROUTER
    UI --> API
  end
  subgraph ServerApp[server/ — Node.js and Express Modular Monolith]
    REST[REST routes, controllers, middleware]
    SERVICES[Feature module services]
    SOCKET[Socket.IO on Express HTTP server]
    REST --> SERVICES
  end
  DB[(MongoDB Atlas via Mongoose)]
  API -->|Cookie-authenticated REST and CSRF safeguards| REST
  SERVICES --> DB
  SOCKET <-->|Authenticated user-specific rooms| UI
  SERVICES --> SOCKET
```

All diagrams are conceptual target architecture, not implementation or deployment evidence. Exact deployment topology, origins, service method contracts, API configuration, CSRF mechanism, and Socket.IO event protocol remain pending.

## Phase 5.3 — Project Folder Structure

This section records the approved target layout for the single MarketPulse repository. It documents planned locations and responsibilities; it does not assert that application folders or files exist. Each application manages its own dependencies and package configuration. No root `package.json` is planned initially.

### Repository Root

```text
B2B_project/
  client/                 # Independent React + Vite frontend application
  server/                 # Independent Node.js + Express backend application
  README.md               # Root project documentation
  architecture.md         # Architecture and design documentation
  AGENTS.md               # Repository instructions for AI coding agents
  description.md          # Reusable task specification template
  .gitignore              # Planned root-level common exclusions and secret protection
  .git/                   # Existing Git repository metadata
```

The four documentation files and `.git/` were found at the repository root. No root `.gitignore`, `client/`, or `server/` was present during inspection. The root `.gitignore` is part of the approved target structure and has not been created in this documentation-only activity.

### Frontend Application

```text
client/
  public/
  src/
    assets/
    components/
    features/
      auth/
      users/
      companies/
      contacts/
      leads/
      activities/
      campaigns/
      analytics/
      tasks/
      notifications/
    layouts/
    routes/
    services/
    contexts/
    hooks/
    utils/
    App.jsx
    main.jsx
    index.css
  index.html
  package.json
  package-lock.json         # Generated after dependency installation
  vite.config.js
  .env                      # Local only; excluded from Git
  .env.example              # Committed placeholder configuration
```

| Directory/file | Responsibility |
|---|---|
| `public/` | Static files served as-is by the frontend application. |
| `src/assets/` | Frontend assets imported or used by the application. |
| `src/components/` | Shared UI components used by multiple features. |
| `src/features/` | Feature-specific pages, components, hooks, and API services for the ten listed features. |
| `src/layouts/` | Reusable application layouts. |
| `src/routes/` | Centralized React Router configuration and route guards. |
| `src/services/` | Shared client-side services, including the centralized Axios instance. |
| `src/contexts/` | React Context providers for shared state. |
| `src/hooks/` | Common reusable React hooks. |
| `src/utils/` | Common frontend helper functions. |
| `App.jsx` | Root React application component. |
| `main.jsx` | Frontend application entry point. |
| `index.css` | Global frontend styles. |
| `index.html` | Vite frontend HTML entry document. |
| `package.json` | Frontend-specific dependencies and scripts. |
| `package-lock.json` | npm dependency lockfile, generated after installation. |
| `vite.config.js` | Vite configuration. |
| `.env` | Local frontend environment values; must not be committed. |
| `.env.example` | Committed placeholder names/examples without secrets. |

The representative Leads feature is `client/src/features/leads/` with `pages/`, `components/`, `hooks/`, and `leadService.js`, as documented in Phase 5.2. Simpler features may omit unnecessary folders. `leadService.js` uses the centralized Axios instance; feature components remain distinct from shared components in `src/components/`.

### Backend Application

```text
server/
  src/
    config/
      db.js
    modules/
      auth/
      users/
      companies/
      contacts/
      leads/
      activities/
      campaigns/
      analytics/
      tasks/
      notifications/
    middleware/
    utils/
    app.js
    server.js
  package.json
  package-lock.json         # Generated after dependency installation
  .env                      # Local only; excluded from Git
  .env.example              # Committed placeholder configuration
```

| Directory/file | Responsibility |
|---|---|
| `src/config/` | Database and environment configuration. |
| `src/config/db.js` | Connects Mongoose to MongoDB Atlas using an environment-provided connection string. |
| `src/modules/` | Feature-based business logic organized as a Modular Monolith. The listed modules correspond to the documented feature areas. |
| `src/middleware/` | Authentication, authorization, validation integration, and error handling middleware. |
| `src/utils/` | Shared backend helper functions. |
| `src/app.js` | Express application configuration and route registration. |
| `src/server.js` | HTTP server startup and Socket.IO initialization. |
| `package.json` | Backend-specific dependencies and scripts. |
| `package-lock.json` | npm dependency lockfile, generated after installation. |
| `.env` | Local backend environment values; must not be committed. |
| `.env.example` | Committed placeholder names/examples without secrets. |

The frontend feature folders and backend module folders use the same ten names. Their documented information areas are:

| Feature/module folder | Documented information area |
|---|---|
| `auth/` | Registration, login/logout, authentication, and protected access. |
| `users/` | User accounts, profiles, and roles. |
| `companies/` | Company/account records and buying-intent score. |
| `contacts/` | Contacts associated with companies. |
| `leads/` | Lead records, assignment, stages, notes, follow-ups, and conversion tracking. |
| `activities/` | Website activity and visitor records. |
| `campaigns/` | Marketing campaigns, audiences, and performance. |
| `analytics/` | Backend-derived company, contact, lead, campaign, conversion, intent, and sales metrics. |
| `tasks/` | Assigned tasks, due dates, and status. |
| `notifications/` | Persisted notification records and real-time notification delivery. |

These are documented areas, not a claim that every operation or responsibility is confined to only one folder.

The representative backend lead module is `server/src/modules/leads/`, containing `lead.routes.js`, `lead.controller.js`, `lead.service.js`, `lead.model.js`, and `lead.validation.js` where required. Routes map HTTP paths, controllers handle HTTP request/response work, services implement business operations and direct in-process service calls, models provide Mongoose persistence, and validation handles lead inputs. Not every module must contain every file.

### Environment and Configuration Strategy

- Frontend and backend use separate environment files in their respective application roots.
- Each `.env.example` is committed with placeholder values; actual `.env` files are local and excluded from Git.
- Vite exposes variables prefixed with `VITE_` to frontend code. These variables are public and must never contain secrets.
- A single root `.gitignore` is planned initially to contain common exclusions and secret-protection rules; application-specific ignore files are not part of the initial structure.
- Proposed environment-variable names and local values are documented in Phase 5.6. Actual credentials, secrets, and production configuration remain pending.

### Naming Conventions

| Element | Convention | Example |
|---|---|---|
| Folders | lowercase | `features/`, `companies/` |
| React components | PascalCase | `LeadTable.jsx` |
| React pages | PascalCase with `Page` suffix | `LeadsPage.jsx` |
| JavaScript variables and functions | camelCase | `companyName` |
| Constants | UPPER_SNAKE_CASE | `DEFAULT_PAGE_SIZE` |
| Backend filenames | lowercase with dot-separated role names | `lead.controller.js` |
| Environment variables | UPPER_SNAKE_CASE | `MONGODB_URI` |
| API paths | lowercase kebab-case | `/api/campaign-accounts` |
| MongoDB collections | plural lowercase | `companies` |

These conventions describe the approved structure. Phase 5.6 documents proposed environment-variable names, including `MONGODB_URI`; actual values and production configuration remain pending.

## Phase 5.4 — Backend Application Architecture

This section documents the approved conceptual backend design in the context of the Phase 5.1 technology stack, Phase 5.2 architecture, and Phase 5.3 folder structure. It describes target responsibilities and flows, not implemented code. The backend remains a feature-based Modular Monolith in the single `server/` application.

### 5.4.1 Backend Request-Response Lifecycle

The documented lifecycle is:

```text
React → Axios → Express → Middleware → Route → Controller → Service → Mongoose Model → MongoDB Atlas → Response
```

| Layer | Responsibility |
|---|---|
| React | Presents the interface and initiates user actions. |
| Axios | Sends REST requests through the centralized frontend client, including the approved cookie credentials and applicable CSRF safeguards. |
| Express | Hosts the backend HTTP application and dispatches requests through middleware and registered routes. |
| Middleware | Applies cross-cutting request handling such as cookie-backed authentication, authorization, request validation, CORS, and logging as configured. |
| Route | Maps an HTTP method and path to the applicable handler/controller. |
| Controller | Handles HTTP request/response concerns and delegates application work to a service. |
| Service | Applies business rules and coordinates model operations or direct calls to other services in the same backend process. |
| Mongoose model | Represents a MongoDB collection and provides model operations over documents. |
| MongoDB Atlas | Persists the planned MarketPulse records. |
| Response | Returns the successful result through the controller and HTTP response path. Errors flow to centralized error handling and are converted to the documented API error response convention. |

```mermaid
flowchart LR
  UI[React] --> AX[Central Axios]
  AX --> EX[Express]
  EX --> MW[Middleware]
  MW --> RT[Route]
  RT --> CT[Controller]
  CT --> SV[Service]
  SV --> MM[Mongoose model]
  MM --> DB[(MongoDB Atlas)]
  DB --> MM --> SV --> CT --> R[HTTP response]
  CT -. error via next(error) .-> EH[Central error middleware]
  EH --> R
```

The diagram is conceptual. It does not prescribe middleware ordering beyond the stated request lifecycle, nor does it claim source-code implementation.

### 5.4.2 Routes and Controllers

Routes map HTTP methods and URL paths to handlers. Controllers remain separate from route declarations and handle HTTP-specific work, including reading request inputs, calling the appropriate service, and forming the response.

| Request property | Intended use |
|---|---|
| `req.body` | Request-body data, such as submitted resource values. |
| `req.params` | Route parameters, such as a resource identifier in the path. |
| `req.query` | Query-string values, such as documented filters, pagination, or sorting inputs where supported by the API contract. |

Controllers delegate application operations and business rules to services rather than embedding complex business logic in route handlers or controllers. The Phase 5.3 representative `lead.routes.js` and `lead.controller.js` remain separate files in the Leads module.

### 5.4.3 Service Layer and Business Logic

Services contain business rules and application operations. Controllers should remain focused on HTTP request/response concerns; services coordinate Mongoose model operations and call other module services directly within the Modular Monolith when required.

Representative service responsibilities include:

- **Company creation:** a company service coordinates creation and persistence of a company record under the approved company requirements and database design.
- **Intent scoring:** a dedicated intent-scoring service processes accepted website activity according to the documented scoring rules and coordinates updating the associated company's intent score through company persistence.

Intent scoring remains a backend responsibility. The precise service placement and method contracts are not established by this conceptual description. Duplicate event processing, repeat-visit interpretation, score recalculation, transaction boundaries, and concurrent company score updates remain unresolved implementation decisions; this documentation does not prescribe solutions for them.

### 5.4.4 Models and Database Interaction

MongoDB Atlas is the approved database host and Mongoose is the selected ODM. The existing Phase 4 proposed database design, its entity relationships, and all nine planned collections remain in force; this section does not replace or revise them. The collections are Users, Companies, Contacts, Leads, Activities, Campaigns, CampaignAccounts, Tasks, and Notifications.

Mongoose terminology:

- A **schema** describes the shape, types, and configured rules for documents in a collection.
- A **model** is the Mongoose interface created from a schema and used to perform operations for its collection.
- A **document** is an individual record represented through a model.

Models support create, read, update, and delete operations as permitted by the approved application behavior and authorization rules. The proposed database design uses Mongoose references between related records. `populate()` can retrieve referenced documents as part of a query when needed; it does not replace authorization or prove that a referenced record exists. Exact query patterns remain implementation decisions.

The planned connection entry point is `server/src/config/db.js`. It connects Mongoose to MongoDB Atlas using `MONGODB_URI` from backend environment configuration. Secrets and actual connection strings must never be committed; the variable name is proposed in Phase 5.6, while actual credentials remain pending. The planned collection schemas and relationships remain as documented in the Phase 4 database design, including fields and choices already marked proposed or pending there.

### 5.4.5 Middleware Architecture

Express middleware functions participate in request processing and conventionally receive `(req, res, next)`: they can inspect or augment the request, produce a response, or call `next()` to continue. Passing an error to `next(error)` transfers control to centralized error handling.

| Middleware responsibility | Documented behavior and boundary |
|---|---|
| Authentication | Validate the approved cookie-backed JWT for protected requests. Exact token lifetime, refresh, revocation, logout, and Socket.IO handshake details remain pending. |
| Authorization | Enforce role-based and record-level access on the backend for Admin, Sales Manager, Sales Representative, and Marketing Manager. The roles' documented business responsibilities are in this document, but the exact endpoint/action and record-level permission matrix remains unresolved. Frontend route guards do not replace backend checks. |
| Request validation | Validate incoming request data and field constraints before business processing, using the established API/database requirements. Existing proposed checks include requiredness, enum membership, numeric ranges, date ordering, and referenced-record validity where relevant; their proposal status remains as documented in the API/database sections. Keep request validation distinct from Mongoose schema validation: request validation checks incoming operation inputs, while schema rules apply when Mongoose validates model documents. The validation library decision (Zod vs. express-validator) remains unresolved. |
| CORS, cookie credentials, and CSRF | Configure browser access between the separate frontend and backend applications to support the approved HTTP-only cookie authentication. State-changing cookie-authenticated requests require CSRF protection. Allowed origins, credential policy details, cookie attributes, and CSRF mechanism remain configuration decisions. |
| HTTP request logging | Morgan is the approved HTTP request logging middleware. Logging must not expose secrets or sensitive credential values. |

Middleware selection, registration order, exact validation constraints per operation, and configuration values remain implementation details unless already established elsewhere in the approved API and database documentation.

### 5.4.6 Error Handling and Logging

The backend uses centralized error-handling middleware so route, controller, and service failures follow a consistent HTTP response path. Controllers and other request-processing code propagate errors with `next(error)` rather than constructing inconsistent error responses throughout the application. A custom application error class is the approved conceptual mechanism for carrying known application error information to the central handler; its exact fields and implementation remain unspecified.

Unmatched routes use not-found handling and return the documented not-found response. API errors follow the common response conventions and proposed HTTP status mappings already recorded in the Phase 4.4 API section, including 400, 401, 403, 404, 409, 422, 500, and 503 where applicable. That section remains the reference; this Phase 5.4 record does not replace it with a new response schema or claim a finalized implementation contract.

Responses should provide safe, useful messages without disclosing stack traces, secrets, or sensitive internal details. Server-side diagnostics must be protected and handled through logging. Morgan is approved for HTTP request logging; selection of an additional structured application logger remains unresolved. Logging configuration and retention are not specified here.

### 5.4.7 Backend Application Integration

`server/src/app.js` and `server/src/server.js` have separate responsibilities:

| File | Responsibility |
|---|---|
| `app.js` | Configures the Express application, registers middleware, and mounts the module routes. |
| `server.js` | Connects to MongoDB Atlas before accepting requests, creates the HTTP server from the Express application, initializes Socket.IO on that HTTP server, and starts the server after the database connection succeeds. |

Socket.IO uses the existing Express HTTP server. Authenticated users receive real-time notifications through user-specific rooms, and notification records are persisted in MongoDB. Exact room naming, event names, authentication handshake details, triggers, delivery guarantees, and failure behavior remain unresolved.

REST and Socket.IO serve different communication roles: REST handles ordinary HTTP request-response operations; Socket.IO provides the approved real-time notification channel. Persisted notification records remain the database-backed records, while Socket.IO delivers real-time updates to authenticated users. No message broker or microservices infrastructure is part of the initial design.

```mermaid
flowchart TD
  START[Backend startup] --> DB[Connect Mongoose to MongoDB Atlas]
  DB --> APP[Configure Express in app.js]
  APP --> MW[Register middleware and module routes]
  MW --> HTTP[Create HTTP server]
  HTTP --> IO[Attach Socket.IO]
  IO --> LISTEN[Start accepting requests]
  REST[REST request] --> HTTP
  HTTP -->|Request-response| RESTOUT[REST response]
  EVENT[Notification handling] --> PERSIST[Persist notification in MongoDB]
  EVENT --> ROOM[Deliver through authenticated user's Socket.IO room]
  IO --> ROOM
```

The integrated backend remains a single feature-based Modular Monolith: module boundaries organize responsibility inside one Express application, and internal services communicate through direct in-process function calls. The sequence and diagram describe the approved target architecture, not a claim that startup, database connectivity, REST APIs, or Socket.IO have been implemented.

## Phase 5.5 — Frontend Application Architecture

This section records the approved conceptual React frontend architecture. It extends the Phase 5.1 technology stack, Phase 5.2 frontend/backend decisions, Phase 5.3 structure, and Phase 5.4 backend lifecycle. It describes intended organization and flows, not implemented components or runtime behavior. Exact route permissions, actual environment values, production cookie/CSRF settings, and token/session invalidation remain unresolved where noted.

### 5.5.1 Frontend Request-Response Lifecycle

The frontend request-response flow is:

```text
Browser loads React → main.jsx initializes and mounts React → React Router selects a page → React components handle interaction → Feature API service → Central Axios instance → Express backend → Axios success/error response → React state update → UI render
```

`main.jsx` initializes and mounts the React application. React Router matches the current location to the centralized route configuration and renders the corresponding page within its layout and route guards. Components handle user interactions; when data is needed, a feature-specific API service calls the shared Axios client. Axios sends the HTTP request to Express, and receives either a successful response or an error response. The caller updates local or shared React state as appropriate, causing the interface to render the resulting state.

```mermaid
sequenceDiagram
  participant Browser
  participant Main as main.jsx / React
  participant Router as React Router
  participant Page as Page and components
  participant Service as Feature API service
  participant Axios as Central Axios
  participant API as Express backend
  Browser->>Main: Load application
  Main->>Router: Initialize application routes
  Router->>Page: Render matched page and layout
  Page->>Service: Request feature operation
  Service->>Axios: Call shared HTTP client
  Axios->>API: Send REST request
  API-->>Axios: Success or error response
  Axios-->>Service: Resolve or reject request
  Service-->>Page: Return data or propagate error
  Page->>Page: Update React state and render UI
```

This is a conceptual flow. It does not prescribe exact loading, retry, caching, cancellation, or error-display behavior.

### 5.5.2 React Component Architecture

The frontend uses React's component-based architecture. Components form parent-child relationships: parent components compose child components and pass inputs through props; a component's state holds data that controls its own rendered UI. Composition supports reusable UI pieces without coupling every screen to one large component.

- **Shared components** in `client/src/components/` provide UI reused across features.
- **Feature-specific components** in a feature's `components/` directory serve that feature's screens and workflows.
- Components should separate presentation from data-fetching responsibilities where appropriate. Feature API calls belong in feature API services; components invoke these services and render results rather than embedding transport configuration.
- Reusable components receive the data and callbacks they need through props. Local interaction state remains with the component that owns that UI behavior unless it must be shared.

### 5.5.3 Pages, Layouts, and Routing

Pages are complete feature screens and remain inside their respective feature directories, for example `client/src/features/leads/pages/`. Shared layouts wrap related pages and provide consistent application framing. The approved reusable layout roles include `DashboardLayout` for the authenticated application area and `AuthLayout` for authentication screens.

React Router uses centralized route definitions, nested routes, and protected route guards. An `Outlet` renders the matched child route inside a parent layout or route guard. `Link` and `NavLink` provide declarative navigation; `useNavigate` supports navigation initiated by application logic. Route/page visibility follows the role guard configuration, while backend authorization independently controls access to data and operations.

Feature pages stay within their feature directories; centralized route definitions select and compose those pages with shared layouts. Exact URL paths and role-to-route mappings remain implementation details unless already established by an API or project requirement.

### 5.5.4 State Management with React Context

Use local component state for component-specific UI state, and shared application state for information needed across multiple parts of the application. `useState` supports straightforward state; `useReducer` supports state transitions that benefit from a reducer. Prop drilling can occur when shared values must pass through many intermediate components; Context can provide such values to a subtree without forwarding props at each level.

The Context API uses `createContext` to define a context, a Provider to supply its value to descendant components, and `useContext` to consume that value. `AuthContext` is the initial shared authentication state and carries user information and authentication/loading status. A `NotificationContext` may be introduced when notification functionality is implemented. Keep component-specific UI state local. Redux Toolkit is not part of the initial architecture.

### 5.5.5 API Integration with Axios

The centralized Axios instance is located at `client/src/services/api.js`. It holds common HTTP-client configuration, including `withCredentials: true` for browser-managed cookie authentication, and uses the proposed `VITE_API_BASE_URL` variable for the API base URL. Phase 5.6 documents the proposed local value; production URLs remain pending. Vite-prefixed variables are exposed to frontend code and must not contain secrets.

Feature-specific API service files remain separate from UI components and use the centralized instance for operations defined by the API contract. They may use GET, POST, PATCH, PUT, and DELETE as the relevant API contract specifies; this list does not add or guarantee routes beyond the API inventory. Request and response interceptors provide shared cross-cutting handling, including centralized API error handling. Exact interceptor behavior and the CSRF token mechanism remain implementation decisions.

### 5.5.6 Authentication and Protected Routes

Authentication establishes the user's identity; authorization determines which actions or records that identity may access. JWT authentication uses HTTP-only cookies. The browser manages the cookie, and frontend JavaScript does not read or store the JWT.

The conceptual login and session flow is:

1. The user submits login credentials through the authentication feature service and central Axios client.
2. The backend authenticates the request and issues the approved HTTP-only cookie; the browser handles it according to the eventual cookie configuration.
3. `AuthContext` obtains the user's profile and session status through the planned `GET /api/auth/me` endpoint. The frontend displays an authentication loading state while verification is pending.
4. On logout, the frontend calls the logout API and updates its user/authentication state. Exact cookie clearing, token invalidation, and session behavior remain unresolved.

`AuthContext` stores user information and authentication status, not the JWT. `ProtectedRoute` gates routes that require an authenticated user. `RoleProtectedRoute` applies frontend role-based route checks for the four documented roles: Admin, Sales Manager, Sales Representative, and Marketing Manager. These frontend checks guide navigation and visibility only; they are not a security boundary. The backend must independently enforce role-based and record-level authorization. Exact route/endpoint permissions remain unresolved, and cookie attributes and CSRF protection details remain subject to implementation decisions as documented in Phase 5.2.

### 5.5.7 Frontend Application Integration

`main.jsx` is the frontend entry point and initializes the root React tree. `App.jsx` is the root component. The target integration composes Context providers, `BrowserRouter`, centralized routes, protected route wrappers, shared layouts, and feature pages. Pages and components invoke feature API services, which use the central Axios client for REST API communication. Socket.IO provides a distinct real-time channel for notifications.

```mermaid
flowchart LR
  APP[React Application: main.jsx and App.jsx]
  CTX[Context Providers]
  ROUTER[BrowserRouter and centralized routes]
  GUARD[ProtectedRoute and RoleProtectedRoute]
  LAYOUT[DashboardLayout or AuthLayout]
  PAGE[Feature pages and components]
  SERVICE[Feature API services]
  AXIOS[Central Axios: api.js]
  EXPRESS[Express backend]
  SOCKET[Socket.IO real-time notifications]
  APP --> CTX --> ROUTER --> GUARD --> LAYOUT --> PAGE
  PAGE --> SERVICE --> AXIOS -->|REST request-response| EXPRESS
  EXPRESS -->|REST success or error| AXIOS
  SOCKET <-->|Authenticated real-time notification channel| PAGE
```

The boxes are cooperating architectural layers and responsibilities, not a rigid sequential execution pipeline. Context providers and routing compose the application tree; a user interaction may invoke a feature service and an API response may update local or shared state.

#### Illustrative Admin Workflow: Login Through Company Creation

This workflow illustrates how the frontend and backend layers cooperate; it does not grant an Admin permission absent from the approved technical authorization rules. The original role responsibilities explicitly document that Admins can view companies, while exact company-creation permission by role remains unspecified. Company creation is a documented company-management operation, but its Admin authorization must be enforced by the backend according to the final RBAC rules.

1. An Admin submits credentials through the authentication page under `AuthLayout`.
2. The authentication service sends the login request through Axios; the browser manages the HTTP-only cookie issued by the backend.
3. `AuthContext` verifies the session through the planned `/api/auth/me` endpoint and holds the user information and authentication status.
4. `ProtectedRoute` and `RoleProtectedRoute` select an allowed dashboard route, rendered inside `DashboardLayout`, subject to the configured frontend route rules.
5. If company creation is authorized for this Admin by the backend policy, the user opens the company creation page and submits its form. The company feature service sends the request through Axios to the Express backend.
6. Backend authentication, authorization, request validation, controller, and company service process the operation. The service persists the company through its Mongoose model in MongoDB Atlas.
7. Axios receives the success or error response; the page updates React state and renders the resulting outcome.

This remains a proposed user journey, not implemented UI, API behavior, or a finalized Admin create permission.

## Phase 5.6 — Environment Configuration and Development Setup

This section documents the Phase 5.6 development baseline and proposed configuration for the separate `client/` and `server/` applications. It records intended setup and verification steps; it does not claim that application folders, package manifests, environment files, dependencies, or an Atlas cluster have been created or configured.

### 5.6.1 Development Environment Prerequisites

The development environment was verified during this documentation update:

| Tool/environment | Verified version or configuration |
|---|---|
| Operating system | Windows 64-bit |
| Node.js | v24.12.0 |
| npm | 11.6.2 |
| Git | 2.52.0.windows.1 |
| Visual Studio Code | 1.149.1 (x64) |

Node.js 24.x LTS and npm 11.x are the current documented development baseline. These checks verify the local tools only; they do not verify the MarketPulse applications or dependencies.

### 5.6.2 Node.js and npm Project Setup

`client/` and `server/` are separate npm applications. Each maintains its own `package.json`, committed `package-lock.json`, dependencies, and scripts. No root `package.json` is planned initially. Frontend and backend dependencies are managed independently, from within the relevant application directory.

The npm commands have these intended roles:

| Command/concept | Purpose |
|---|---|
| `npm init` | Initialize an application's package manifest. |
| `npm install <package>` | Add an application runtime dependency and update its manifest and lockfile. |
| `npm install -D <package>` | Add a development dependency and update its manifest and lockfile. |
| `npm uninstall <package>` | Remove an application dependency and update its manifest and lockfile. |
| `npm run <script>` | Run a script defined by that application's package manifest. |

The following are proposed scripts, not existing package files or verified commands:

Frontend `client/package.json` scripts:

```json
{
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview"
  }
}
```

Backend `server/package.json` configuration and scripts:

```json
{
  "type": "module",
  "scripts": {
    "dev": "nodemon src/server.js",
    "start": "node src/server.js"
  }
}
```

The backend uses ES Modules through `"type": "module"`. Exact dependency versions remain unresolved and must be selected during installation. Both application lockfiles are intended to be committed; dependency installation has not been performed.

### 5.6.3 MongoDB Atlas Configuration

MongoDB Atlas is the selected cloud database. MarketPulse will use a dedicated database user, with the database named `marketpulse`. The server connects using `MONGODB_URI`; the connection URI remains backend-only and must never be exposed in frontend code, logs, source control, or screenshots. Access should use appropriate IP restrictions and least-privilege database credentials. The backend must establish the database connection before it starts listening, as described in Phase 5.4.

Actual Atlas cluster details, credentials, network access rules, and connection setup remain pending implementation. No credential or cluster identifier is specified here.

### 5.6.4 Frontend Environment Configuration

The frontend's local environment file is `client/.env`. The following are proposed local development values, not a file created in the repository:

```dotenv
VITE_API_BASE_URL=http://localhost:5000/api
VITE_SOCKET_URL=http://localhost:5000
```

Vite exposes variables prefixed with `VITE_` to browser code. These values must be treated as public; no secrets, credentials, private tokens, or database connection strings may be placed in frontend environment variables. Production URLs remain pending deployment decisions.

### 5.6.5 Backend Environment Configuration

The backend's local environment file is `server/.env`. These are proposed example names and placeholder values only; they are not real credentials and no environment file has been created:

```dotenv
NODE_ENV=development
PORT=5000
CLIENT_URL=http://localhost:5173
MONGODB_URI=your_mongodb_atlas_connection_string
JWT_SECRET=your_private_jwt_secret
JWT_EXPIRES_IN=1d
```

`JWT_SECRET` and `MONGODB_URI` must remain private and must never be committed. The `1d` expiration shown is an example value; final JWT expiry and token/session lifecycle behavior remain unresolved under the earlier authentication decisions.

HTTP-only cookies remain part of the approved authentication architecture. For local HTTP development, the cookie may use `Secure=false`; production must use HTTPS and `Secure=true`. `HttpOnly` remains enabled. Exact production cookie settings, including domain and other attributes, and the CSRF protection mechanism remain subject to implementation and deployment decisions.

### 5.6.6 Git Ignore and Secret Management

A single root `.gitignore` is planned initially. It is not present yet and is not created by this documentation update. Its proposed rules are:

```gitignore
node_modules/
.env
.env.*
!.env.example
dist/
coverage/
*.log
npm-debug.log*
.DS_Store
Thumbs.db
```

Actual `.env` files must never be committed; safe `.env.example` files with placeholders should be committed. Both `package.json` and `package-lock.json` must be committed. `node_modules/` and build output must not be committed. Database credentials and JWT secrets must never be exposed in GitHub, logs, or screenshots. These rules are a documented target and have not been installed or verified against an actual `.gitignore` file.

### 5.6.7 Frontend-Backend Local Development Integration

The intended local integration uses:

| Component | Local address/configuration |
|---|---|
| Vite frontend | Port `5173` |
| Express backend | Port `5000` |
| Frontend API base URL | `http://localhost:5000/api` |
| Socket.IO server URL | `http://localhost:5000` |
| Axios cookie handling | `withCredentials: true` |

Use `localhost` consistently across the local browser-facing endpoints and origin configuration. Express CORS must allow the exact frontend origin (`http://localhost:5173`) and credentials. Socket.IO must use compatible authenticated cookie/credential handling. Exact CORS, cookie, CSRF, and Socket.IO handshake configuration remains subject to implementation. The initial approach is direct local API URLs with CORS; no Vite proxy is planned initially. MongoDB Atlas is accessed by the backend only; the browser does not connect to the database.

```mermaid
flowchart LR
  B[Browser: React + Vite on localhost:5173]
  AX[Axios withCredentials: true]
  API[Express REST API on localhost:5000]
  IO[Socket.IO on localhost:5000]
  DB[(MongoDB Atlas: marketpulse)]
  B --> AX
  AX -->|Direct URL and cookie credentials| API
  API -->|REST response| AX
  B <-->|Authenticated real-time notifications| IO
  API --> DB
```

### 5.6.8 Development Setup Verification

This checklist distinguishes verified local prerequisites from planned application verification:

| Check | Status |
|---|---|
| 1. Verify Node.js and npm versions. | **Verified:** Node.js v24.12.0; npm 11.6.2. |
| 2. Verify Git and VS Code CLI. | **Verified:** Git 2.52.0.windows.1; VS Code CLI reports 1.149.1 (x64). |
| 3. Verify client and server npm configuration. | **Pending:** application manifests do not exist. |
| 4. Verify dependency installation. | **Pending:** dependencies have not been installed. |
| 5. Verify frontend starts on port 5173. | **Pending:** frontend application does not exist. |
| 6. Verify backend connects to MongoDB Atlas. | **Pending:** no Atlas cluster or application connection is configured. |
| 7. Verify backend starts on port 5000. | **Pending:** backend application does not exist. |
| 8. Verify frontend can call a backend API. | **Pending:** applications and API are not implemented. |
| 9. Verify cookie-based authentication and CORS credentials. | **Pending:** implementation and cookie/CORS configuration remain outstanding. |
| 10. Verify secrets are ignored by Git. | **Pending:** the planned root `.gitignore` does not exist. |
| 11. Verify Socket.IO connection when notification functionality is implemented. | **Pending:** Socket.IO implementation is not present. |

### Dependency Overview.

These are intended dependencies from the approved technology decisions, not evidence of installation. Versions are deliberately omitted.

| Application | Dependency type | Packages |
|---|---|---|
| Frontend | Runtime | `react`, `react-dom`, `react-router-dom`, `axios`, `recharts`, `socket.io-client` |
| Frontend | Development | `vite`, `@vitejs/plugin-react`, Tailwind CSS and compatible Vite integration |
| Backend | Runtime | `express`, `mongoose`, `dotenv`, `cors`, `helmet`, `morgan`, `cookie-parser`, `jsonwebtoken`, `bcryptjs`, `socket.io` |
| Backend | Development | `nodemon` |

### Decisions That Remain Unresolved

- Exact dependency versions.
- Actual MongoDB Atlas cluster, credentials, and network access configuration.
- JWT secret generation and final expiry/session lifecycle behavior.
- Production cookie domain and settings.
- CSRF protection mechanism.
- Request-validation library selection.
- Frontend and backend testing framework.
- Deployment platform and production URLs.
- Exact role-based and record-level permissions.

The examples and scripts in this Phase 5.6 section are planning documentation only. They do not claim that client/server setup, configuration, dependency installation, database connection, application startup, or integration checks have been performed.
