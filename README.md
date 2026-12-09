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

**Approved Phase 5.1 technology choices** (selection does not claim the dependencies are installed):

- Primary stack: MERN — MongoDB Atlas, Express.js, React.js, and Node.js.
- Application organization: separate `client/` (React + Vite) and `server/` (Node.js + Express.js) applications, organized by feature/module.
- Frontend: React.js, Vite, JavaScript, Tailwind CSS, React Router, Axios, and Recharts. React built-in state and Context are preferred initially; Redux Toolkit is not included initially.
- Backend: Node.js, Express.js, JavaScript, REST APIs, and Mongoose, organized as a feature-based Modular Monolith. Requests pass through middleware, routes, controllers, services, and models; modules communicate through direct in-process service calls, with centralized error handling.
- Authentication and security: JWT (`jsonwebtoken`) in HTTP-only Secure Cookies, `bcryptjs`, Helmet, CORS, and dotenv; cookie and CSRF protections apply.
- Real-time notifications: Socket.IO on the Express HTTP server, with notification records persisted in MongoDB and delivered to authenticated users.
- Development tools: npm, Git and GitHub, Postman, and Morgan for HTTP request logging.
- Multer is conditional and will be introduced only if actual file-upload requirements arise.

See [architecture.md](architecture.md) for selection rationale, alternatives, and unresolved configuration decisions. Dependency versions and installation status remain **To be verified**.

### Approved Project Structure

The target is one Git repository with independent `client/` (React + Vite) and `server/` (Node.js + Express) applications, each with its own package configuration. No root `package.json` is planned initially. Root-level documentation, the root `.gitignore`, and the existing `.git/` repository are part of the overall structure. Application folders and the root `.gitignore` are target structure only and have not been created; see [architecture.md](architecture.md) for the complete directory trees and conventions.

### Frontend Architecture Summary

The React frontend uses component-based, feature-based organization, centralized React Router routes with shared layouts, and Context with built-in hooks for shared state. Feature API services use a central Axios client for REST communication. Authentication uses browser-managed HTTP-only JWT cookies and protected routes; backend authorization remains authoritative. Socket.IO provides real-time notifications separately from REST request-response communication. Detailed flows and unresolved settings are documented in [architecture.md](architecture.md).

### Phase 5.6 Development Setup Summary

- Verified local baseline: 64-bit Windows, Node.js v24.12.0, npm 11.6.2, Git 2.52.0.windows.1, and VS Code 1.149.1 (x64); Node.js 24.x LTS and npm 11.x are the documented baseline.
- `client/` and `server/` will be independent npm applications with their own manifests and lockfiles; no root `package.json` is planned initially.
- The backend connects to MongoDB Atlas using a private `MONGODB_URI`; local environment values are examples, and secrets remain server-side and out of Git.
- Local development targets Vite at `localhost:5173`, Express at `localhost:5000`, API requests at `/api`, and Socket.IO at `localhost:5000`, using direct URLs with credentialed CORS and no Vite proxy initially.
- Application setup and integration checks remain planned until the application structure and dependencies exist. See [architecture.md](architecture.md) for scripts, environment examples, dependencies, and the checklist.

## 5. Prerequisites

The verified local environment is 64-bit Windows, Node.js v24.12.0, npm 11.6.2, Git 2.52.0.windows.1, and VS Code 1.149.1 (x64). Node.js 24.x LTS and npm 11.x are the development baseline. Actual Atlas cluster setup remains pending.

## 6. Installation

Application installation has not been performed and no client/server package manifests exist yet. The intended independent npm setup, scripts, and dependency lists are documented in [architecture.md](architecture.md); do not treat them as run or verified commands.

## 7. Environment Variables

Proposed frontend and backend variable names and local placeholder values are documented in [architecture.md](architecture.md). Actual credentials and secrets are unconfigured and must never be committed. Vite-prefixed variables are public and must not contain secrets.

## 8. Running the Application

The target local ports and npm scripts are documented in [architecture.md](architecture.md), but application startup, Atlas connectivity, API calls, authentication, and Socket.IO integration remain unverified until implementation.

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
