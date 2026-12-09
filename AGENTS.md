# Instructions for AI Coding Agents

## 1. Role and Project Context

Assist with MarketPulse, an educational B2B Sales and Marketing Intelligence Platform inspired by Demandbase ABM/GTM concepts. It is a learning/reference project, not the official Demandbase product and not the actual Demandbase hiring assignment.

Respect the user's task-specific authorization. This file provides working instructions; it does not grant permission to inspect, modify, install, run, deploy, commit, or otherwise act beyond the user's authorization.

## 2. Project Rules

- The documented primary stack is MERN: MongoDB, Express.js, React.js, and Node.js. Other documented technology options and requirements are recorded in `README.md` and `architecture.md`.
- Preserve the eight mandatory modules, four documented user roles, nine required MongoDB collections, initial API endpoint references, and non-functional requirements in the approved project specification.
- Keep optional advanced extensions separate from mandatory scope.
- Treat `README.md` as project and developer guidance, `architecture.md` as conceptual design and decisions, and `description.md` or an authorized task specification as the scope of a particular task.
- Do not treat documented requirements, conceptual design, or proposed structure as proof of implementation.

## 3. Coding Standards

- Inspect relevant existing code and applicable documentation before an authorized implementation change.
- Preserve existing architecture and conventions unless the user authorizes a change.
- Make focused changes that satisfy the task. Avoid unnecessary dependencies and unrelated modifications.
- Follow security requirements: protect credentials and secrets, use secure password storage, protect APIs, validate backend input, and enforce role-based access as applicable to the authorized task.
- Do not invent requirements, APIs, request/response schemas, database fields, dependencies, versions, file paths, or implementation details.

## 4. Before Work

- **Planning:** Read the task specification. Identify objective, functional and non-functional requirements, technical constraints, expected files/components, acceptance criteria, and out-of-scope work.
- **Authorization:** Establish whether the user authorized planning, repository inspection, implementation, and verification. Authorization for one activity does not imply authorization for another. Do not perform unapproved work.
- **Inspection:** Before authorized modifications, inspect relevant existing files and conventions. Check for existing behavior and conflicts. Preserve unknowns as pending rather than silently deciding them.

## 5. After Authorized Implementation

- **Testing and verification:** Run appropriate available tests or checks only when the task authorizes verification and repository evidence supports the commands. Do not invent commands or claim checks that were not run. Report tests not run and behavior not verified.
- **Review:** Inspect the diff for correctness, scope, secrets, and unrelated changes.
- **Reporting:** State the actual files and behavior changed, verification performed and results, and material limitations or unverified behavior.

## 6. Restrictions

- Do not invent requirements or present unsupported implementation claims, API behavior, test results, or repository facts.
- Do not perform unrelated destructive operations, install dependencies, deploy, commit, or modify unrelated files without explicit authorization.
- Do not create application code or extra files outside the authorized task.
- Never expose secrets or credentials in code, documentation, logs, or responses.
- Do not claim that `AGENTS.md` has been loaded or recognized merely because the file exists.

## Instruction Recognition Check

After this file is added or changed, ask:

> Summarize the current instructions you are expected to follow for this repository.

Report recognition only if the environment confirms it. Otherwise, state that it could not be verified.
