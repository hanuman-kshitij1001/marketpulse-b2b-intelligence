# MarketPulse

## 1. Project Overview

**Documented project requirement:** MarketPulse is an educational B2B Sales and Marketing Intelligence Platform inspired by Demandbase's Account-Based Marketing (ABM) and Go-to-Market (GTM) concepts. It is a learning/reference project, not the official Demandbase product and not the actual Demandbase hiring assignment.

Its objective is to help businesses manage potential customer companies, contacts, leads, visitor activities, buying intent, campaigns, and sales performance.

This README describes the project and developer setup. See [architecture.md](architecture.md) for conceptual design and [description.md](description.md) for the reusable task template.

## 2. Problem Statement

Businesses need a way to organize target company accounts and their contacts, track leads and website interest, coordinate campaigns and follow-up work, and understand sales and marketing performance. MarketPulse provides an educational reference for these ABM and GTM workflows.

## 3. Features

The following eight modules are **mandatory documented requirements**. Their implementation status is **To be verified**; listing a requirement does not mean it is implemented.

1. **Authentication and User Management:** Registration, login and logout; password hashing and JWT authentication; protected frontend routes and backend APIs; role-based authorization; user profile and password management.
2. **Company and Account Management:** Create, view, update, delete or archive companies; search, filtering, sorting and pagination; company information and buying intent score.
3. **Contact and Lead Management:** Contacts associated with companies; lead creation and assignment; lead status, notes and follow-ups; lead conversion tracking.
4. **Website Activity and Visitor Tracking:** A demonstration website for a fictional ERP company; track page visits, pricing visits, brochure downloads, enquiries and repeated visits; store activity and associate it with a company or visitor.
5. **Buying Intent Scoring Engine:** Backend scoring from recorded activity; homepage +5, product page +10, pricing page +20, brochure download +15, contact form submission +30, repeated website visits +10; normalize to a maximum of 100; classify Low (0–39), Medium (40–69) or High (70–100); prevent accidental duplicate event processing.
6. **Marketing Campaign Management:** Create, edit and delete or archive campaigns; define target audiences and select companies; track campaign status and performance.
7. **Analytics Dashboard:** Company, contact, lead, campaign and conversion metrics; charts for lead status, industry, monthly lead generation, campaign performance, high-intent companies and sales representative performance; analytics fetched from backend data.
8. **Task Management and Notifications:** Create and assign tasks; associate tasks with companies or leads; track due dates and status; generate notifications for important events; use Socket.IO for real-time notifications and persist notification records in MongoDB.

### Optional advanced extensions

These are optional and are not part of the eight initial mandatory modules: AI-powered account summary, AI sales assistant, natural-language search, advanced intent scoring, and AI campaign generator.

### Documented user role responsibilities

The project specification documents these responsibilities for the four roles. They describe intended responsibilities, not a verified page-level or endpoint-level permission matrix.

- **Admin:** Manage users and user accounts; assign user roles; view companies, leads, and campaigns; access application-wide analytics; manage system settings.
- **Sales Manager:** Manage sales representatives; assign companies and leads to representatives; monitor lead conversion; track sales performance and view sales analytics.
- **Sales Representative:** View assigned companies and their activities; manage assigned leads and update lead status; add follow-up tasks; record notes and interactions.
- **Marketing Manager:** Create marketing campaigns; define target audiences and select companies; monitor campaign performance and view marketing analytics.

Exact technical authorization rules remain **To be verified** from implementation and project decisions.

## 4. Technology Stack

**Documented requirements and options** (not claims that dependencies are installed):

- Primary stack: MongoDB, Express.js, React.js, and Node.js (MERN).
- Frontend: JavaScript, HTML5, CSS3; Tailwind CSS or Bootstrap; React Router; Axios or Fetch API; Recharts or Chart.js.
- Backend: Node.js, Express.js, REST APIs, JWT authentication, bcrypt, and Mongoose.
- Database: MongoDB Atlas or a local MongoDB installation.
- Additional documented tools/technologies: Git and GitHub, Postman, Socket.IO, and Multer where applicable.

Selections between listed alternatives and installed versions are **To be verified**.

## 5. Prerequisites

The project specification identifies MongoDB (Atlas or local) and the MERN stack. Exact Node.js, package manager, MongoDB, and other tool versions and setup prerequisites are **To be verified** from repository configuration and approved setup instructions.

## 6. Installation

Installation commands and steps are **To be verified**. No package manifest or setup configuration has been verified, so this README does not prescribe commands.

## 7. Environment Variables

Variable names, purposes, and local configuration steps are **To be verified** from the application configuration. Never commit real secrets or credentials. Use safe example values only when the required variable names are established.

## 8. Running the Application

Development and production commands, required services, ports, and deployment procedure are **To be verified** from repository configuration. No application run command or deployment status is asserted here.

## 9. API Overview

The following are **initial documented endpoint references**, not a complete API contract and not evidence of implementation. Request/response schemas, validation behavior, and authorization details for each endpoint are not specified here. Additional endpoints may be required.

| Area | Method | Endpoint |
|---|---|---|
| Authentication | POST | `/api/auth/register` |
| Authentication | POST | `/api/auth/login` |
| Users | GET | `/api/users` |
| Companies | GET | `/api/companies` |
| Companies | POST | `/api/companies` |
| Companies | GET | `/api/companies/:id` |
| Companies | PUT | `/api/companies/:id` |
| Companies | DELETE | `/api/companies/:id` |
| Contacts | GET | `/api/contacts` |
| Contacts | POST | `/api/contacts` |
| Leads | GET | `/api/leads` |
| Leads | POST | `/api/leads` |
| Leads | PUT | `/api/leads/:id` |
| Activities | GET | `/api/activities` |
| Activities | POST | `/api/activities` |
| Campaigns | GET | `/api/campaigns` |
| Campaigns | POST | `/api/campaigns` |
| Tasks | GET | `/api/tasks` |
| Tasks | POST | `/api/tasks` |
| Notifications | GET | `/api/notifications` |
| Analytics | GET | `/api/analytics/dashboard` |

Endpoint implementation and current behavior are **To be verified** from source code.

## 10. Database Overview

The specification documents these nine MongoDB collections and their conceptual responsibilities. This list does not define schemas or claim that collections have been implemented.

| Collection | Documented responsibility |
|---|---|
| Users | Application users and roles |
| Companies | Target business accounts |
| Contacts | People associated with companies |
| Leads | Potential sales opportunities |
| Activities | Website activity records |
| Campaigns | Marketing campaigns |
| CampaignAccounts | Companies associated with campaigns |
| Tasks | Follow-up tasks |
| Notifications | User notifications |

Actual schemas, indexes, and data relationships are **To be verified** from implementation; see [architecture.md](architecture.md) for conceptual relationships.

## 11. Development Conventions

- Follow the task scope and authorization boundaries. See [AGENTS.md](AGENTS.md) for instructions for AI coding agents.
- Preserve existing architecture and conventions when making authorized changes.
- Keep optional extensions separate from the eight mandatory modules.
- Protect credentials and secrets.
- Performance, efficient database queries, server-side pagination for large datasets, secure password storage, protected APIs, backend validation, role-based access control, centralized error handling, appropriate HTTP status codes, reliability for invalid requests and missing records, responsive UI, loading indicators, and meaningful error messages are documented non-functional requirements.
- Repository-specific formatting, linting, test commands, and branch conventions are **To be verified**; do not assume tools or commands.

## 12. Current Project Status

**Repository implementation status: To be verified.** The project root's documentation contents have been reviewed, but application source code and runtime behavior have not been inspected. No feature, API, dependency installation, test result, or deployment is claimed as implemented or verified.
#   m a r k e t p u l s e - b 2 b - i n t e l l i g e n c e  
 