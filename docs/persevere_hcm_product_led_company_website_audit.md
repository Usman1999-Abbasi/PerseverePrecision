# Persevere Precision + Persevere HCM
## Product-Led Company Website Audit, Information Architecture, Content Strategy, Visual System, and Implementation Blueprint

**Prepared:** 30 November 2026  
**Primary product:** Persevere HCM  
**Company website:** <https://persevereprecision.com/>  
**Product website:** <https://perseverehcm.com/>  
**Audit focus:** Make Persevere HCM the first clearly understood product on the company website while preserving a clean distinction between the parent company, its software products, and custom services.

---

## 0. Executive decision

The current issue is not simply that the company homepage needs better images or more attractive cards. The deeper problem is **product communication and brand architecture**.

Persevere Precision is the company. Persevere HCM is a named software product. CPMS is a separate healthcare/practice-management product in private preview. AI & Automation is currently described as custom solutions. These are not interchangeable categories, and the company website must not present them as if they are one product or one generic software dashboard.

The company homepage currently opens with the headline **“Precision software. For the work that matters.”** and a broad description of people, practice operations, and intelligent automation. Its first large visual is an illustrative CPMS practice-management workspace, while the first product portfolio item is Workforce / Enterprise HRMS. The workforce product card then uses a conceptual team interface and is titled **“Enterprise HRMS.”** The actual product website is branded **Persevere HCM** and has a substantially richer product story: six named modules, role-based access concepts, product walkthroughs, migration workflows, Quick Answers, analytics, and specific integration statements.

That creates four connected problems:

1. **Naming gap:** the company site says “Enterprise HRMS”; the product site says “Persevere HCM.” A buyer should not have to infer whether these are the same product.
2. **Visual mismatch:** the company homepage's prominent opening product visual is CPMS/healthcare, not the HCM product that appears first in its portfolio and is the current priority.
3. **Evidence gap:** the company page labels the HRMS visual “Conceptual interface · Sample team.” The HCM page contains read-only product demonstrations and sample records, but the public material retrieved for this audit did not expose a verifiable gallery of original, full-resolution application screenshots. The public-facing product story is stronger than the company homepage, but product evidence still needs to be curated and presented deliberately.
4. **Positioning and readiness gap:** the HCM page uses broad phrases such as “AI-powered platform,” “AI & Analytics,” and “finance,” while its FAQ narrows Quick Answers to deterministic, defined questions and explicitly says the public demonstration does not use an AI model or live employee data. Payroll country coverage, statutory filing, and banking requirements also require confirmation. The marketing language must match what is implemented and sellable today.

### Recommended direction

Treat the two domains as one brand system with two distinct jobs:

- **persevereprecision.com:** the company and portfolio website. Explain who Persevere Precision is, what it builds, and how its products differ. Feature Persevere HCM first, with a real HCM product visual and a clear link to the product site.
- **perseverehcm.com:** the dedicated product website. Explain the HCM problem, product value, modules, workflows, screenshots, implementation, integrations, trust controls, pricing/scope, and demo path in depth.

The company homepage should introduce Persevere HCM in a concise, product-specific card. It should not duplicate the full HCM site, and it should not use a CPMS dashboard as the dominant visual for the HCM product story.

**Do not invent customer names, logos, ratings, usage figures, AI capabilities, certifications, payroll jurisdictions, or integrations.** Use genuine product evidence and label preview/sample states honestly.

---

## 1. Audit scope, source basis, and confidence

### 1.1 First-party sources reviewed

- [Persevere Precision — company homepage](https://persevereprecision.com/)
- [Persevere HCM — product homepage](https://perseverehcm.com/)

The company homepage was available as a line-readable public page. The HCM product homepage was discoverable and its public page content was available through the web index, but the direct page open did not expose a line-readable DOM in this audit session. The HCM findings below are grounded in the page content supplied in this conversation and the current indexed product-page content. The report does not claim that authenticated application screens, source code, CSS, network calls, or all image assets were inspected.

### 1.2 First-party facts visible in the public material

**Persevere Precision currently communicates:**

- A broad software company focused on workforce management, practice operations, and AI & automation.
- A first portfolio item called “Enterprise HRMS” / Workforce.
- A separate healthcare product, CPMS, labelled “Private preview” and “In development · Not yet publicly launched.”
- AI & Automation as “Custom solutions.”
- An HRMS link that opens `perseverehcm.com` in a new tab.
- A company homepage workforce visual described as “Conceptual interface · Sample team.”
- A CPMS visual described as an “Illustrative workspace” with fictional names and values.

**Persevere HCM currently communicates:**

- Product name: Persevere HCM.
- Positioning line: “Intelligent HR. Connected business.”
- A claim to unify Core HR, AI & Analytics, payroll, and finance in an AI-powered platform.
- Six named modules: Core HR, AI & Analytics, Payroll, Talent Management, Performance & Development, and Expenses.
- Core HR capabilities including employee profiles/documents, onboarding/offboarding, attendance, shifts, leave, and organisation structure.
- Talent capabilities including jobs/candidate tracking, performance reviews/goals, training/development, surveys, and recognition.
- Payroll capabilities described as compensation structures, monthly payroll calculation, deductions/disbursement records, and employee payslip access.
- Product preview / read-only walkthrough language and sample employee records.
- “Open workspace” and some product views require sign-in and appropriate permissions.
- A Trust Centre narrative about role-based access, explicit grants, tenant/resource policy, access reporting, and audit history.
- A migration workflow narrative covering source mapping, validation, dry-runs, row issues, and import results.
- An integration-preview logo group that includes Slack, Zapier, Gmail, Google Calendar, Zoom, Dropbox, Asana, Trello, Notion, HubSpot, Jira, GitHub, Zoho, Hostinger, GoDaddy, and Namecheap.
- An FAQ that identifies current implemented connections as ZKTeco ADMS and Hikvision ISAPI attendance adapters, configured SMTP delivery, and an IMAP/SMTP mailbox, with attendance connections requiring gateway/processor services.
- A Quick Answers feature described as deterministic, defined-question self-service. The FAQ says it is **not a generative AI chatbot**. The public walkthrough says no AI model or live employee data is used in that demonstration.
- A pricing conversation rather than a public price catalogue. Commercial scope, country coverage, implementation, support, and payroll requirements are confirmed through enquiry.
- Payroll country-specific statutory filing, banking, and consolidated legal-entity requirements are explicitly not implied by the website and need confirmation.

### 1.3 What cannot be confirmed from public copy alone

The following require repository access, an authenticated product account, product-owner confirmation, or direct browser/device tests:

- Exact current font family, font sizes, computed weights, line heights, CSS tokens, breakpoints, and color hex values.
- Whether each module is generally available, partially implemented, in private beta, demo-only, or planned.
- Whether each integration logo represents a live supported connector, an available third-party route, a planned connector, or a visual example.
- Actual application screenshots at full resolution and whether each visible preview is a real captured screen, a rebuilt interactive prototype, or a hybrid presentation.
- Whether all navigation items resolve to complete, current pages.
- Form submission delivery, CRM routing, email notifications, spam controls, and conversion analytics.
- Runtime performance, Core Web Vitals, accessibility conformance, security headers, cookie behavior, and responsive rendering at exact viewport widths.
- Whether the product's controls meet a particular certification, legal standard, or independently audited assurance framework.

This is a **public-facing content, information architecture, and product-marketing audit**, not a source-code or pixel-measurement certification. Do not present unmeasured CSS values as existing-site facts.

---

## 2. Critical findings and priorities

| ID | Priority | Finding | Why it matters | Required correction |
|---|---|---|---|---|
| F-01 | P0 | “Enterprise HRMS” on the company site vs “Persevere HCM” on the product site | Buyers may not recognise that these are the same product | Standardise the product name everywhere as **Persevere HCM**; use “Human Capital Management platform” as the descriptor |
| F-02 | P0 | Company homepage's first large visual is a CPMS healthcare dashboard, although Workforce/HCM is the first portfolio product | The first visual tells the wrong product story and confuses the priority | Replace the opening dashboard visual with a genuine Persevere HCM screen or a clear HCM product composition |
| F-03 | P0 | HRMS illustration is labelled conceptual/sample rather than showing the actual product | The company homepage lacks strong product proof | Build a real, sanitised HCM screenshot gallery and use it in the corporate product feature |
| F-04 | P0 | Product hero is broad and abstract; it does not identify the buyer, operational problem, or main outcome quickly enough | Prospective buyers cannot quickly tell what the product does or who it serves | Rewrite the HCM hero around employee records, onboarding, attendance, leave, payroll workflows, and workforce visibility |
| F-05 | P0 | “AI-powered platform” / “AI & Analytics” language can be read as generative AI, but Quick Answers is described as deterministic and not a generative AI chatbot | Overstatement risk damages trust | Separate **Quick Answers**, **Analytics**, and any genuinely implemented AI capability; use AI claims only where supported by shipped behavior |
| F-06 | P1 | Six modules are named, but the page gives uneven depth: Core HR, Talent, and Payroll receive more explanation than AI & Analytics, Performance & Development, and Expenses | Module architecture is not easy to understand | Give all six modules a consistent card, feature list, readiness label, and screenshot or workflow |
| F-07 | P1 | Integration-preview logos may be mistaken for supported live integrations | Buyers may assume connectors are available when the FAQ lists a smaller set of implemented connections | Publish an integration-status matrix: available now, configuration required, partner/dependency, planned, or not supported |
| F-08 | P1 | “Payroll and finance” is broader than the specific payroll and expense detail supplied | Commercial and statutory capability can be misunderstood | Describe the actual payroll workflow and state country, statutory, banking, and disbursement limits precisely |
| F-09 | P1 | The product is not clearly segmented by buyer/user role | HR, Finance, Managers, and Employees have different jobs and buying concerns | Add concise audience paths and role-specific outcomes |
| F-10 | P1 | Product tour, read-only preview, sign-in-required workspace, and demo booking are adjacent but not sufficiently distinguished | Users may expect a self-serve account or live data from a sample tour | Use explicit CTA labels: “Explore the sample product tour,” “Sign in to your workspace,” and “Book a guided demo” |
| F-11 | P1 | Trust messaging is not yet a complete procurement evidence centre | Enterprise buyers need more than general security language | Publish verified controls, scope, evidence, responsibilities, and limitations; never imply a certification without proof |
| F-12 | P1 | Company portfolio does not clearly separate products from custom services | Buyers may not know what is a ready product versus bespoke work | Use distinct product cards and a separate “Custom AI & Workflow Solutions” service card |
| F-13 | P2 | Pricing appears in navigation, but no public price catalogue is described | The link may imply a transparent pricing page that is not there | Rename to “Pricing & scope” or publish a real pricing page with the variables that determine a quote |
| F-14 | P2 | Resources appears in the product navigation, but the reviewed copy does not establish a useful resource hub | Empty or thin navigation lowers confidence | Populate with help, implementation guides, migration guide, release notes, FAQs, and product tour—or remove until ready |
| F-15 | P2 | The company site repeats a CPMS dashboard visual in two sections | Visual repetition makes the portfolio feel like one generic mock product | Use a distinct visual for every product and workflow |
| F-16 | P2 | No verified customer proof, named case study, independent rating, or measurable outcome was found in the supplied public content | Enterprise buyers have little third-party validation | Add authentic proof when available; do not fabricate logos, testimonials, review scores, or metrics |
| F-17 | P2 | The HCM public page contains many claims but no easily scannable “what is available today?” status map | Buyers cannot separate current product from preview or future scope | Publish a release/readiness matrix for each module and integration |
| F-18 | P2 | Product identity and company identity need stronger relationship | Separate domains can feel unrelated | Use a shared visual system and a clear “Persevere HCM, by Persevere Precision” endorsement |

### Immediate P0 work

1. Rename the workforce product on `persevereprecision.com` to **Persevere HCM**.
2. Put a genuine HCM product image in the company homepage's first product visual.
3. Replace the abstract HCM hero copy with an outcome-led product message.
4. Correct the AI positioning and publish clear capability/readiness labels.
5. Build a real screenshot asset set from the product, using safe sample data.

Do these before adding more animations, decorative illustrations, generic stock photography, or additional homepage sections.

---

## 3. Fix the company/product separation

### 3.1 Correct brand hierarchy

Use this structure consistently:

- **Company:** Persevere Precision
- **Product:** Persevere HCM
- **Product descriptor:** Human Capital Management platform
- **Other product:** CPMS — Practice Management (Private Preview, if that remains the correct status)
- **Service offering:** Custom AI & Workflow Automation

Do not call the product “Enterprise HRMS” in one place and “Persevere HCM” elsewhere. “HRMS” can still be used as an SEO/category term or descriptive phrase, but it should not replace the product's actual name.

**Recommended first reference:**

> Persevere HCM — Human Capital Management

**Recommended later references:**

> Persevere HCM

**Avoid:**

- Enterprise HRMS (as a separate product name)
- Persevere HRMS (unless the business formally renames the product)
- Persevere Precision HCM (unless this is the approved product brand)
- “Our HR software” without naming the product

### 3.2 Each website has a different job

| Website | Primary job | Content depth | Primary CTA |
|---|---|---|---|
| `persevereprecision.com` | Establish the company and introduce its portfolio | Company story, portfolio summary, product maturity, company credibility | Explore Persevere HCM / Contact Persevere Precision |
| `perseverehcm.com` | Explain and sell/evaluate the HCM product | Product modules, real screens, workflows, buyer roles, implementation, trust, integrations, pricing/scope | Book a guided demo |
| Authenticated HCM workspace | Let authorised users use the software | Actual operational application | Sign in / Open workspace |

The company site should not turn into a second copy of the detailed product site. Conversely, the HCM site should not spend its top navigation and first screen explaining the whole corporate portfolio.

### 3.3 Product relationship in the footer and header

On the HCM site, include a restrained endorsement such as:

> Persevere HCM is a product by Persevere Precision.

Link “Persevere Precision” to the corporate site. Keep the HCM product wordmark primary in the HCM site's own header. On the corporate site, keep the Persevere Precision logo primary and show Persevere HCM as a named product in the portfolio.

### 3.4 Do not mix product UI

The corporate site currently introduces an illustrated CPMS workspace before the Workforce product feature. This makes the first visual tell a healthcare story, while the first named portfolio product is workforce software. Reorder the visual evidence:

- Company hero: one restrained composition showing the **portfolio** only if it can clearly distinguish the product areas.
- First product spotlight: Persevere HCM product screen.
- CPMS section: CPMS-specific practice operations screen, still clearly labelled private preview.
- AI section: workflow diagram or actual automation interface, clearly labelled custom solution/concept where appropriate.

Do not reuse one generic dashboard for HCM, CPMS, and AI.

---

## 4. Recommended information architecture and navigation

## 4.1 Company website navigation

The company website's current top-level labels are Home, Products, AI Solutions, About, Contact, and Book a demo. The labels are understandable but do not make the product hierarchy sufficiently explicit.

**Recommended company navigation:**

- **Products** (dropdown)
  - Persevere HCM — Human Capital Management
  - CPMS — Practice Management (Private Preview)
  - Custom AI & Workflow Solutions
- **Company** (dropdown or direct link)
  - About Persevere Precision
  - Our approach
- **Contact**
- **Primary CTA:** Explore Persevere HCM

Alternative if the header must stay very small: `Products | About | Contact | Explore Persevere HCM`.

Do not put “AI Solutions” as if it is necessarily a third packaged software product if the offer is custom-scoped services. Label it “Custom AI & Workflow Solutions” or “AI & Automation Services” so its commercial nature is clear.

### Company header behavior

- Desktop: logo left, nav in the centre/right, one primary CTA at far right.
- Products dropdown: each entry has product name, one-line description, and readiness status.
- Mobile: accessible menu button, clear focus management, no hover-only interaction, and one prominent CTA.
- External-domain product links should remain obvious but should not be visually alarming.
- Keep the company header consistent across all company pages.

## 4.2 HCM product navigation

The HCM website currently shows Platform, Solutions, Pricing, Resources, Trust, Login, and Book Your Demo. This is a sound starting structure, but each item must resolve to a useful destination and communicate its scope.

**Recommended HCM navigation:**

- **Platform**
  - Platform overview
  - Core HR
  - Payroll
  - Talent Management
  - Performance & Development
  - AI & Analytics / Quick Answers
  - Expenses
- **Solutions**
  - HR teams
  - Finance teams
  - Managers
  - Employees
- **Integrations** (only if a verified integration catalogue exists; otherwise keep it under Platform or Resources)
- **Pricing & scope**
- **Resources**
  - Product tour
  - Implementation guide
  - Data migration guide
  - FAQs
  - Release notes / product updates
- **Trust Centre**
- **Login**
- **Primary CTA:** Book a guided demo

### Navigation corrections

1. If pricing is quote-based, prefer **Pricing & scope** over a label that promises a published price list.
2. Keep “Resources” only if there are genuine resources available. A dead or thin page should not remain in primary navigation.
3. “Trust” should link to real, maintained trust content—not just a short marketing block.
4. Make Login visually secondary to Book a guided demo for anonymous visitors.
5. Distinguish `Product tour` from `Open workspace`. A read-only sample tour is not the same as a live tenant login.
6. If “Platform” expands to six modules, use a structured mega-menu with readable descriptions rather than a long text list.

### Suggested mega-menu layout

| Group | Link | One-line description |
|---|---|---|
| People foundation | Core HR | Employee records, documents, organisation structure, and lifecycle workflows |
| Time and pay | Payroll | Compensation, payroll review, deductions, disbursement records, and payslip access |
| Talent | Talent Management | Hiring and candidate workflows, training, and people development where available |
| Growth | Performance & Development | Goals, reviews, and development workflows |
| Insight | AI & Analytics / Quick Answers | Defined self-service answers and workforce reporting; accurately describe the underlying technology |
| Finance operations | Expenses | Expense-related workflows; publish exact functions only after confirming scope |

---

## 5. Product positioning: what Persevere HCM should say

### 5.1 The problem with the current hero

Current headline:

> Intelligent HR. Connected business.

Current subheading:

> Unify Core HR, AI & Analytics, payroll and finance in one AI-powered platform.

The language is polished but generic. It does not quickly identify the product's core daily jobs. The term “AI-powered” may also lead buyers to expect a generative assistant or autonomous AI workflows, while the public FAQ describes Quick Answers as deterministic and not a generative AI chatbot.

### 5.2 Recommended product positioning

**Primary positioning statement:**

> Persevere HCM brings employee records, onboarding, attendance, leave, payroll workflows, and workforce insight into one connected people platform.

**Short descriptor:**

> Human Capital Management for connected people operations.

**Core differentiator to emphasise:**

> A shared employee record, role-scoped access, and connected operational workflows—from onboarding and time records to payroll review and workforce reporting.

Use these only to the extent each workflow is genuinely available in the product. Where functionality is preview-only, use a visible Preview label.

### 5.3 Define the target customer before writing more copy

The current page names HR teams, Finance, Managers, and Employees, but does not clearly define the primary buyer, organisation size, geography, or best-fit operating environment.

The product owner must confirm:

- Ideal organisation size (employee range).
- Primary industries or workforce types.
- Primary markets/countries supported.
- Payroll jurisdictions and whether statutory calculations/filings are supported.
- Deployment model and supported browsers/devices.
- Whether the product is intended for one legal entity, multiple entities, or multi-tenant group structures.
- Which modules are available today versus private preview or planned.

Until these are confirmed, do not claim “for every business,” “global payroll,” “all countries,” “fully compliant,” or equivalent broad promises.

### 5.4 Buyer/user map

| Audience | What they need to know | Product evidence to show |
|---|---|---|
| HR leadership | Employee lifecycle, control, visibility, adoption | Employee directory, lifecycle overview, onboarding, reports |
| HR operations | Record maintenance, documents, attendance, leave, approvals | Employee profile, document management, attendance and leave screens |
| Finance/payroll | Pay inputs, calculations, deductions, review, controls | Payroll run, compensation setup, deduction detail, payslip, audit state |
| Line managers | Team information, approvals, tasks, ownership | Team overview, leave approval, onboarding tasks, review workflow |
| Employees | Self-service, personal details, leave, payslips, documents | Employee self-service on desktop and mobile |
| IT/security/procurement | Identity, permissions, tenancy, audit, integration and deployment controls | Trust Centre, role/permission matrix, audit report, integration matrix |

### 5.5 Use outcome language, not empty adjectives

Avoid stacking “intelligent,” “connected,” “seamless,” “powerful,” “innovative,” “next-generation,” and “AI-powered” without evidence.

Prefer concrete verbs:

- maintain
- review
- approve
- assign
- validate
- reconcile
- track
- report
- restrict
- export
- onboard
- configure

A buyer should be able to picture what a user does inside the product.

---

## 6. Product architecture: six modules, one understandable system

The public page lists six connected modules. Give each module a consistent presentation format:

1. Module name.
2. One-sentence purpose.
3. Exact workflows included.
4. Main user roles.
5. One genuine product screenshot.
6. One workflow example.
7. Availability label.
8. Relevant integration/dependency note.
9. CTA to inspect a tour or book a demo.

### 6.1 Proposed module map

| Module | Current public-page content | Required clarification |
|---|---|---|
| Core HR | Employee profiles/documents, onboarding/offboarding, attendance, shifts, leave, organisation structure | Confirm which workflows are fully live, which are preview-only, and which are controlled by configuration |
| AI & Analytics | Quick Answers, workforce trends, attendance/leave/payroll reporting | Clearly separate deterministic Quick Answers from analytics and any model-based AI capability |
| Payroll | Compensation structures, monthly calculations, deductions, disbursement records, payslip access | State payroll-country coverage, supported pay frequencies, tax/statutory boundaries, bank/disbursement scope, approval flow, and what is not supported |
| Talent Management | Jobs/candidate tracking, hiring, training, surveys, recognition | Explain exactly which recruitment and talent workflows exist and whether they are one module or several submodules |
| Performance & Development | Performance reviews, goals, training/development | Give this module its own content and screenshot; distinguish it from Talent Management |
| Expenses | Named as a module in the six-module list | This module currently needs more detail: expense submission, policy rules, approvals, reimbursement, finance export, and reporting must be confirmed before these are advertised |

### 6.2 Product taxonomy issue

The product headline mentions “Core HR, AI & Analytics, payroll and finance,” while the module list contains six different names, including Expenses but not a standalone “Finance” module. This creates a taxonomy mismatch.

Choose one clear taxonomy and use it everywhere. Recommended:

**Six modules:** Core HR | Payroll | Talent Management | Performance & Development | AI & Analytics | Expenses

**Shared platform capabilities:** role-based access, approvals, employee data, migration, integrations, reporting, notifications, audit history.

Do not advertise Finance as a seventh module unless it is formally part of the product architecture. Describe expense-related finance workflows within Expenses if that is accurate.

### 6.3 Define availability states

Use a consistent legend across the site:

- **Available today:** shipped and usable by an authorised customer in the current product.
- **Guided demo:** available to inspect with a product specialist.
- **Read-only preview:** sample data and limited interactions; no live records are created.
- **Configuration-dependent:** works only after organisation-specific setup or a supported service/device is connected.
- **Planned:** not currently available; never place it in a list of current features without this label.

Avoid using “implemented” as a synonym for “available to every customer.” Configuration, deployment, licensing, and dependencies may still apply.

---

## 7. Accuracy audit: AI, Payroll, Integrations, and Trust

### 7.1 AI and Quick Answers

**Observed messaging issue:** the top page refers to an “AI-powered platform” and names “AI & Analytics.” The FAQ, however, says Quick Answers is deterministic, supports a defined set of HR questions, follows the viewer's access scope, and is not a generative AI chatbot. The public demonstration says no AI model or live employee data is used.

**Recommended fix:**

- Rename the section to **Workforce Insights & Quick Answers** if that is the clearest description of shipped functionality.
- Explain that Quick Answers responds to a defined set of HR questions using authorised records, if this accurately describes production behavior.
- Describe Analytics separately as workforce reporting and trends.
- Use “AI” only for a feature that actually uses an AI model in the production product. Name the exact feature, input, output, human review, and data boundary.
- If generative AI or model-based capabilities are planned but not live, label them “In development” or omit them from the current product promise.

**Recommended replacement copy:**

> **Answers and insight, grounded in your HR records.**
> Help employees find defined information such as leave balances, payslip context, and upcoming holidays, while giving authorised teams a clearer view of workforce trends. Answers follow the viewer's access permissions.

Add this only if the listed questions are currently available in the real product. Keep the demo caveat visible: the public walkthrough uses sample records and does not use live employee data.

### 7.2 Payroll and finance claims

The product page currently describes monthly payroll calculations, compensation structures, deductions, disbursement records, and payslip access. Its FAQ explicitly says country-specific statutory filing, banking, and consolidated legal-entity requirements need confirmation.

**Required correction:** do not say “global payroll,” “fully compliant payroll,” “automatic statutory filing,” “pay employees anywhere,” or “bank disbursement in every country” unless supported by a verified country matrix and actual production services.

Publish a payroll capability table:

| Capability | Status | Evidence/details to publish |
|---|---|---|
| Compensation setup | Confirm with product owner | Pay components, effective dates, employee assignment |
| Payroll calculation | Confirm with product owner | Supported pay frequencies and calculation scope |
| Deductions | Confirm with product owner | Supported deduction types and configuration |
| Payroll review/approval | Confirm with product owner | Roles, controls, approval audit |
| Disbursement record | Public copy mentions records | Clarify whether this is recordkeeping, file export, or direct bank payment |
| Payslip access | Public copy mentions access | Show employee view, download, and permissions |
| Statutory filings | Not implied by public copy | List only verified countries/forms and service responsibilities |
| Banking | Not implied by public copy | List supported banks, file formats, or payment rails only after testing |

### 7.3 Integration logos and actual connector status

The public integration-preview area names a wide range of tools. The FAQ identifies a narrower set of current implemented connections: ZKTeco ADMS and Hikvision ISAPI attendance adapters, configured SMTP delivery, and an IMAP/SMTP mailbox. Attendance integrations require the appropriate gateway and processor services.

This is not necessarily a contradiction if the logo area is genuinely a preview, but the visual treatment can easily imply that every logo is a production-ready connector.

**Required fix:** publish an integration matrix with these columns:

| Provider/system | Function | Status | Dependency | Last verified |
|---|---|---|---|---|
| ZKTeco ADMS | Attendance device connection | Implemented per public FAQ; verify model compatibility | Gateway/processor services may be required | Date required |
| Hikvision ISAPI | Attendance device connection | Implemented per public FAQ; verify device compatibility | Gateway/processor services may be required | Date required |
| SMTP | Outbound mail delivery | Configured SMTP delivery stated | Mail server configuration | Date required |
| IMAP/SMTP mailbox | Mailbox connection | Stated as implemented | Mailbox/provider configuration | Date required |
| Slack, Zapier, Gmail, Google Calendar, Zoom, Dropbox, Asana, Trello, Notion, HubSpot, Jira, GitHub, Zoho, Hostinger, GoDaddy, Namecheap | Not established by the reviewed FAQ as currently implemented HCM connectors | Do not label “available” until verified | Confirm each integration and technical direction | Date required |

For every item, identify whether it is a native connector, API integration, webhook, email connection, file import/export, partner service, custom development, or roadmap item. A logo alone is not technical evidence.

### 7.4 Trust Centre and security proof

The current public content describes:

- Role-based access.
- Explicit capability grants.
- Tenant/resource access policies.
- Different access boundaries for HR, financial operations, and employee self-service.
- Access reporting, grant history, and audit logs.

These are useful product-control descriptions. They do **not**, on their own, establish ISO 27001 certification, SOC 2 attestation, HIPAA compliance, GDPR compliance, penetration testing, encryption configuration, data residency, disaster recovery, or independent security assurance.

**Recommended Trust Centre structure:**

1. Security overview and security contact.
2. Authentication and access control.
3. Role/capability model and tenant isolation.
4. Audit logging and administrator visibility.
5. Encryption in transit and at rest (publish exact implementation only after verification).
6. Data hosting locations and subprocessors (only verified facts).
7. Backups, retention, deletion, and disaster recovery (approved policy only).
8. Vulnerability management and incident response (approved process only).
9. Availability/service commitments (only if contractually defined).
10. Compliance certificates/reports (only current, valid evidence).
11. Shared responsibility and procurement FAQ.

Do not add security badge artwork or certification logos without current proof and permission to use them.

---

## 8. Exact HCM landing-page structure and recommended copy

The product site needs to function as a focused product landing page, not a long sequence of unrelated slogans. Use this hierarchy.

### Section 1 — Header

**Logo:** Persevere HCM  
**Nav:** Platform | Solutions | Integrations | Pricing & scope | Resources | Trust Centre | Login  
**Primary CTA:** Book a guided demo

If Integrations does not have a maintained catalogue, remove it from the top-level navigation and place it within Platform or Resources.

### Section 2 — Hero

**Eyebrow:** HUMAN CAPITAL MANAGEMENT

**Recommended H1:**

> Manage your people from one connected HR platform.

**Recommended paragraph:**

> Persevere HCM brings employee records, onboarding, attendance, leave, payroll workflows, talent, and workforce reporting into one organised workspace. Give HR, managers, finance, and employees a clearer view of the work they need to do.

**Primary CTA:** Book a guided demo  
**Secondary CTA:** Explore the product tour

**Microcopy below CTAs:**

> Explore a read-only walkthrough with sample records. Sign-in is required to access an organisation workspace.

**Hero visual:** a genuine, high-resolution product screenshot of the HCM home/dashboard or employee directory. Use an actual screen from the running application, not a fictional dashboard assembled to look like the product. The screenshot must show a meaningful workflow and must be readable at normal desktop scale.

If no single dashboard is ready for public display, use the employee directory/employee profile view already represented in the product preview. Do not invent metrics or show a fabricated analytics graph.

### Section 3 — Short evidence strip

Use only facts that the product owner can verify. Candidate items from the page's current story:

- Six connected product modules.
- Read-only product walkthrough available.
- Role-scoped access and audit visibility described in the Trust Centre.
- Data migration workflow with mapping and dry-run validation.

Do not present these as customer adoption, uptime, performance, or financial outcomes.

### Section 4 — Product overview

**Eyebrow:** THE PERSEVERE HCM PLATFORM

**H2:**

> The everyday work of HR, connected.

**Paragraph:**

> Start with one employee record. Connect the workflows that keep people operations moving—from joining and time records to pay review, development, and workforce insight.

Show six module cards in a consistent grid. Each card should use the actual module name and include a real crop from the relevant product screen.

### Section 5 — Employee lifecycle workflow

**Eyebrow:** ONE CONNECTED EMPLOYEE JOURNEY

**H2:**

> From the first record to the next step.

**Body:**

> Keep employee information, documents, onboarding tasks, attendance, leave, and review activity connected to the people and roles responsible for them.

Suggested visual flow (only include supported steps):

1. Create or import employee record.
2. Complete onboarding tasks and documents.
3. Maintain attendance, shifts, and leave.
4. Review payroll inputs and approvals.
5. Support goals, reviews, and development.
6. Use workforce reporting to understand activity.

Do not suggest every step is automatic if it requires a person, approval, or a configured service.

### Section 6 — Real product tour

**Eyebrow:** THE PRODUCT, IN PRACTICE

**H2:**

> See the work, not just the feature list.

**Body:**

> Explore selected read-only workflows using sample records. Follow the steps, inspect the information shown, and see how each role reaches the next decision.

Recommended tabs:

- Employee directory
- Employee profile
- Onboarding
- Attendance and leave
- Payroll review
- Quick Answers / Analytics
- Data migration

Only include tabs backed by a functioning, current preview. Mark each as “Read-only preview” where applicable.

### Section 7 — Role-based value

**H2:**

> A clearer view for every role.

**HR teams:**

> Maintain employee records, documents, onboarding tasks, attendance, and leave workflows in one place.

**Finance and payroll:**

> Review compensation and payroll information with clear ownership and access boundaries. Confirm country-specific payroll scope during evaluation.

**Managers:**

> See team information, assigned tasks, and requests that require your review.

**Employees:**

> Access the personal information and self-service actions made available to your role.

Use a different real UI crop for each persona, not the same dashboard with different captions.

### Section 8 — Trust and access controls

**Eyebrow:** CONTROL AT EVERY LAYER

**H2:**

> Keep sensitive people information within the right boundaries.

**Body:**

> Persevere HCM describes role-based access, explicit capability grants, organisational context, and audit reporting to help administrators manage who can access sensitive product areas.

CTA: Explore the Trust Centre

Add a factual note:

> Security, deployment, legal, and procurement requirements should be confirmed against the controls and evidence applicable to your organisation.

### Section 9 — Migration and implementation

**Eyebrow:** IMPLEMENTATION & ADOPTION

**H2:**

> Move with a clear plan and a review step.

**Body:**

> Agree the people records, workflows, data owners, and access requirements first. Map source data, validate it, review issues, and plan rollout by role.

Show the actual migration UI if it is available. Publish supported file formats and API methods only after technical verification. The current public content names CSV, TSV, XLSX, JSON, XML, document ZIP manifests, and HTTPS API pulls; document compatibility and dependencies in an implementation guide.

### Section 10 — Integrations

**H2:**

> Connect the systems your operation depends on.

**Body:**

> Review supported attendance-device and mail connections, along with the configuration or services required for your environment.

Show separate groups:

- Available/implemented.
- Configuration or gateway required.
- Custom/API integration (if supported).
- In evaluation / planned.

Do not put all logos in one unqualified carousel.

### Section 11 — Pricing and scope

**H2:**

> A scope built around your organisation.

**Body:**

> Pricing depends on employee count, required modules, payroll scope, implementation needs, integrations, and support arrangements. Share your requirements and receive a proposal that states exactly what is included.

CTA: Discuss pricing and scope

If the company decides to publish prices, include plan inclusions, employee bands, add-ons, implementation fees, support, taxes, and regional restrictions. Do not publish a misleading “starting at” price if most customers cannot purchase at that amount.

### Section 12 — FAQ

Keep the current useful questions, but group and rewrite them under:

- Product and modules.
- Payroll and country coverage.
- Data migration.
- Integrations.
- Security and permissions.
- AI / Quick Answers / Analytics.
- Pricing and implementation.

Every answer must reflect product reality and be reviewed by the responsible product owner.

### Section 13 — Final CTA

**Eyebrow:** A CONVERSATION ABOUT YOUR ORGANISATION

**H2:**

> See how Persevere HCM could fit your people operations.

**Body:**

> Share your organisation size, current HR workflows, and the outcomes you need. We’ll use that context to plan a relevant product demonstration.

**Primary CTA:** Book a guided demo  
**Secondary CTA:** Explore the read-only product tour

### Section 14 — Footer

Include:

- Persevere HCM logo.
- Short product descriptor.
- Product links to all six modules.
- Solutions by role.
- Resources and product tour.
- Trust Centre.
- Contact and enquiry privacy notice.
- Login.
- “A product by Persevere Precision” link.
- Current year via dynamic date or deployment-time build value.

---

## 9. Exact company homepage changes for Persevere HCM

The company homepage should act as the portfolio introduction. It should make HCM the first product buyers can identify, not make them decode a generic “Workforce” category.

### 9.1 Company hero

The existing line “Precision software. For the work that matters.” can remain as a brand tagline, but it needs a more informative supporting sentence.

**Recommended H1:**

> Software for the work behind every organisation.

**Recommended supporting paragraph:**

> Persevere Precision builds focused software for people operations, practice management, and connected workflows. Start with Persevere HCM, our human capital management platform.

**Primary CTA:** Explore Persevere HCM  
**Secondary CTA:** Explore the portfolio

This makes the first commercial priority explicit while preserving the wider company story.

### 9.2 First portfolio feature — Persevere HCM

Replace:

> 01 / WORKFORCE — Enterprise platform — Good work starts with your people.

With:

**Eyebrow:** 01 / PEOPLE OPERATIONS  
**Product name:** Persevere HCM  
**Descriptor:** Human Capital Management platform  
**H2:**

> Connect employee records to the work that follows.

**Paragraph:**

> Persevere HCM brings employee information, onboarding, attendance, leave, payroll workflows, talent, and workforce insight into one organised platform. Give HR, managers, finance, and employees a clearer view of the work they own.

**Primary CTA:** Explore Persevere HCM  
**Secondary CTA:** View the product tour

**Status note:** Use only the correct current availability status. If a guided evaluation is the current route, say “Book a guided product demo.” Do not imply open self-serve access if sign-in or commercial approval is required.

**Visual:** actual HCM employee directory or home/dashboard screenshot. Caption:

> Persevere HCM product preview · Sample organisation data

This should be the largest product visual on the first company-homepage scroll because HCM is the product being prioritised.

### 9.3 Second product — CPMS

Keep CPMS separate and retain a visible **Private Preview** label as long as it remains not publicly launched.

**Recommended H2:**

> Practice operations, connected from intake to claim review.

**Paragraph:**

> CPMS is being developed to connect referral intake, scheduling, clinical documentation, billing, credentialing, and related practice workflows in one workspace.

**Status:** Private preview · In development

Use a CPMS-specific real product screen only if it exists and is approved for external display. Otherwise keep the conceptual interface visibly labelled as illustrative. Do not use it as the hero visual for Persevere HCM.

### 9.4 Third offer — Custom AI & Workflow Solutions

Do not describe a custom service as if it is the same kind of ready-to-buy platform as HCM.

**Recommended H2:**

> Automate a specific workflow, with people in control.

**Paragraph:**

> We explore conversational agents, calling workflows, and practical automations around a defined business task. Each engagement begins with the workflow, the systems involved, and the points where human review is needed.

**CTA:** Discuss a workflow

Use a real, approved workflow diagram or a labelled concept image. Do not imply every pictured integration or AI action is available as a packaged product.

### 9.5 Company homepage product order

1. Persevere HCM — first and most prominent.
2. CPMS — private preview, separate visual language.
3. Custom AI & Workflow Solutions — a service/custom engagement, not a product card that implies a released SaaS product.

### 9.6 Remove/reduce redundant corporate sections

The company homepage should not repeat the HCM product tour, module descriptions, migration process, and Trust Centre in full. Those belong on the HCM domain.

Keep only:

- Portfolio overview.
- Short HCM value summary.
- Short CPMS preview summary.
- Short custom AI service summary.
- Company approach.
- Company/about/contact.

Avoid reusing the same CPMS dashboard image in multiple sections. Each product should have a unique and accurate visual.

---

## 10. Real product screenshot and visual-asset plan

### 10.1 Current image evidence assessment

The company homepage text explicitly identifies the workforce visual as **“Conceptual interface · Sample team”** and the CPMS visual as an **“Illustrative workspace”** with illustrative names/values. The HCM product page includes a read-only walkthrough and sample records, including an employee profile for a sample employee. Those previews are useful, but a buyer should not mistake a conceptual illustration or read-only sample record for proof that every displayed feature is live in a production tenant.

A separate image search in this audit did **not** surface a verifiable public gallery of original Persevere HCM screenshot assets. The image result returned for a broad HR-dashboard search was from an unrelated vendor and is not a Persevere asset. It must not be reused. The direct product page crawler did not expose the original image asset URLs or a downloadable full-resolution screenshot inventory.

**Therefore, this report does not pretend to have downloaded or pixel-inspected all live HCM product images.** The correct next step is to capture real, approved screenshots from the actual HCM application or its sanitised demo tenant.

### 10.2 Required screenshot set

Capture only screens that exist in the product and are approved for external publication. Use fictional, consistent, sanitised demo data. Do not invent screens to fill a gallery.

| ID | Screen to capture | Buyer question it answers | Suggested placement |
|---|---|---|---|
| IMG-01 | HCM home/dashboard | What do I see when I open the product? | Hero |
| IMG-02 | Employee directory | How do I find and manage employees? | Core HR |
| IMG-03 | Employee profile | What information belongs to one employee record? | Core HR |
| IMG-04 | Documents/signatures | How are employee documents handled? | Core HR |
| IMG-05 | Organisation chart | How are teams and reporting lines represented? | Core HR |
| IMG-06 | Onboarding checklist | How does a new employee's onboarding progress? | Employee lifecycle |
| IMG-07 | Offboarding workflow | What happens when an employee leaves? | Core HR, only if available |
| IMG-08 | Attendance register | How are attendance records reviewed? | Attendance |
| IMG-09 | Shifts/rosters | How are shifts represented? | Attendance |
| IMG-10 | Leave request and approval | How do employees and managers handle leave? | Time and leave |
| IMG-11 | Compensation setup | How are salary components configured? | Payroll |
| IMG-12 | Payroll run/review | What does payroll processing/review actually look like? | Payroll |
| IMG-13 | Payslip employee view | What can an employee see? | Payroll/self-service |
| IMG-14 | Talent/recruitment pipeline | How are candidates or jobs managed? | Talent, only if live |
| IMG-15 | Performance/goals review | How are goals and reviews managed? | Performance & Development |
| IMG-16 | Expenses workflow | What can a user submit, approve, or report? | Expenses, only if live |
| IMG-17 | Analytics dashboard | Which reports are available and to whom? | AI & Analytics |
| IMG-18 | Quick Answers response | What does the defined-question assistant do? | Quick Answers; label accurately |
| IMG-19 | Import mapping/validation | How does migration detect source-data issues? | Implementation |
| IMG-20 | Role/capability access screen | How are permissions configured? | Trust Centre |
| IMG-21 | Audit activity/report | What can an administrator review? | Trust Centre |
| IMG-22 | Mobile employee view | What does the employee experience look like on a phone? | Mobile section, only if mobile support exists |

### 10.3 Screenshot capture rules

- Capture from the running application, not from a Figma-only composition, unless the image is explicitly labelled “Design concept.”
- Use a dedicated demo tenant with fictional data.
- Use the same fictional organisation, role names, employee names, departments, dates, and status labels across the screenshots.
- Remove real names, personal emails, salaries, bank information, government identifiers, customer names, tenant IDs, tokens, URLs, and internal notes.
- Never expose real employee or customer data in public marketing images.
- Use the product's actual typography, controls, navigation, and color system. Do not redesign the UI inside the screenshot to look more polished than the product.
- Capture complete context: page title, relevant navigation, meaningful content, and status. Avoid tiny cropped fragments with no explanation.
- If a screen has no production-ready data, label it “Concept preview” and do not call it a live product screen.
- Record screenshot owner, date captured, product version, screen route, data status, and approval status.

### 10.4 Recommended asset dimensions and formats

These are production recommendations, not measurements of current assets:

| Asset type | Target output | Notes |
|---|---|---|
| Desktop product screenshot | 1600–1920px wide, native aspect ratio | Preserve readable UI text; avoid stretching |
| Main hero visual | 16:10 or 16:9, with adequate crop-safe space | Show the actual application in a restrained frame |
| Detail crop | 1200px or greater on the long edge | Use for one meaningful UI detail only |
| Mobile screenshot | Capture at the product's real mobile viewport | Do not simulate mobile if no supported mobile interface exists |
| Product icon | SVG source plus PNG fallback | Keep it legible at 24px, 32px, and 48px |
| Marketing image export | WebP or AVIF where visual quality remains crisp | Test small UI text after compression |
| Sharp text/UI export | High-quality WebP or PNG where necessary | Do not allow compression artifacts to blur interface text |

Use responsive image sources (`srcset`/`sizes`), explicit width and height, lazy-load below-the-fold images, and preload or prioritise the hero image. Do not lazy-load the primary hero image if it is the Largest Contentful Paint candidate.

### 10.5 How to compose product visuals

Use a consistent pattern:

- Product screen as the main layer.
- Optional device/window frame kept subtle.
- Short caption outside the screenshot.
- One callout at a time, not a dense pile of annotation labels.
- No decorative 3D floating cards that obscure the actual UI.
- No fake charts, fake customer metrics, or fake status numbers.
- No generic stock photography as a substitute for the product.
- People photography, if used, should support customer/user context—not replace application evidence.

### 10.6 Create a media manifest

Maintain a file such as `product-media-manifest.json` or a CMS asset record with:

- `assetId`
- `module`
- `screenName`
- `sourceRoute`
- `productVersion`
- `capturedAt`
- `dataType` (`sanitised-demo`, `illustrative`, `production-approved`)
- `approvalOwner`
- `altText`
- `caption`
- `desktopAsset`
- `mobileAsset`
- `availabilityStatus`

This prevents old or conceptual screenshots from being accidentally presented as current product proof.

---

## 11. Product icon, wordmark, and UI identity

The company logo and the HCM application icon have different jobs.

### 11.1 Brand lockup

- Keep the official Persevere Precision logo for the corporate website.
- Create or approve a product wordmark lockup reading **Persevere HCM** for the product website.
- Include a restrained descriptor such as “Human Capital Management” in contexts where the category is not yet obvious.
- Make the relationship visible through a small endorsement: “A product by Persevere Precision.”

### 11.2 Product app icon

If the HCM workspace has an app icon, it should:

- Use an approved brand symbol, not a random letter or generic people glyph.
- Remain legible at 16px, 24px, 32px, and 48px.
- Work on light and dark surfaces.
- Have monochrome and full-colour versions.
- Be supplied as SVG plus the required raster/favicons.
- Match the product wordmark without competing with the company logo.

Do not create a separate icon system for each module. Modules should use consistent icon geometry and a restrained icon family.

---

## 12. UI/UX visual system recommendations

This section defines a recommended design system for the HCM marketing website and company product feature. It does not claim that these are the current measured styles.

### 12.1 Visual direction

Use a premium B2B SaaS visual language:

- Calm, high-contrast neutral surfaces.
- One restrained brand accent.
- Real product screenshots as the main imagery.
- Clear heading hierarchy.
- Generous but disciplined whitespace.
- Reusable cards, badges, buttons, and section widths.
- Consistent corner radii and border weights.
- Minimal decorative gradients.
- No excessive glassmorphism, random floating shapes, or decorative pseudo-dashboards.

### 12.2 Typography scale

Recommended starting scale:

| Element | Desktop | Mobile | Weight | Line height |
|---|---:|---:|---:|---:|
| Hero H1 | 56–64px | 38–44px | 650–750 | 1.05–1.12 |
| Section H2 | 40–48px | 30–36px | 650–700 | 1.1–1.18 |
| Section H3 | 26–30px | 22–26px | 600–650 | 1.2 |
| Card title | 20–24px | 18–22px | 600 | 1.25 |
| Lead paragraph | 19–21px | 17–19px | 400–450 | 1.5–1.6 |
| Body text | 16–18px | 16–18px | 400 | 1.55–1.7 |
| Navigation | 15–16px | 16px | 500–600 | 1.3 |
| Button | 15–17px | 16px | 600 | 1.2 |
| Form label | 14–16px | 14–16px | 500–600 | 1.4 |
| Metadata | 13–14px | 13–14px | 450–500 | 1.4 |

Do not use 12px as ordinary body copy. Keep small metadata readable and do not rely on low-contrast grey to make hierarchy.

### 12.3 Font family

Choose one primary, highly legible sans-serif family and use it across the product marketing pages. Inter, Geist, or Manrope are reasonable candidates, but the final choice must be evaluated against the official logo and current company typography. Avoid mixing multiple unrelated font families.

### 12.4 Weight rules

- 700: hero and major section headlines.
- 600: card headings, module names, primary navigation emphasis, buttons.
- 500: labels, navigation, status text, and metadata that must remain legible.
- 400: paragraph and explanatory copy.

Do not render all text at the same weight. Do not use very light weights over dark backgrounds or busy images.

### 12.5 Recommended semantic color tokens

The actual current brand colors were not measured in this audit. Use the following as a starting semantic system only after confirming against the approved logo and existing product interface.

| Token | Suggested value | Usage |
|---|---|---|
| `--color-ink` | `#14212B` | Primary text on light surfaces |
| `--color-muted` | `#52616C` | Secondary text on light surfaces |
| `--color-canvas` | `#F6F8FA` | Main light page background |
| `--color-surface` | `#FFFFFF` | Cards and panels |
| `--color-brand` | `#174850` | Primary brand/action surface, pending brand approval |
| `--color-brand-hover` | `#123A41` | Hover/active state |
| `--color-accent-soft` | `#E7F0F1` | Quiet accent surface |
| `--color-border` | `#D9E1E6` | Dividers and card borders |
| `--color-dark-canvas` | `#101A21` | Dark section background |
| `--color-dark-surface` | `#18262F` | Dark cards |
| `--color-dark-text` | `#F4F7F9` | Text on dark background |
| `--color-dark-muted` | `#C1CDD4` | Supporting text on dark background |
| `--color-focus` | `#7FC9D0` | Visible focus indicator, subject to contrast test |
| `--color-success` | `#16794A` | Success status |
| `--color-warning` | `#946000` | Warning status |
| `--color-danger` | `#B42318` | Error/destructive status |

Check actual contrast ratios for every text/background pairing. Do not assume a palette is WCAG-conformant because its hex values look visually distinct.

### 12.6 Contrast requirements

- Normal text: at least 4.5:1.
- Large text: at least 3:1.
- UI boundaries and meaningful non-text controls: at least 3:1 against adjacent colours where WCAG requires it.
- Focus indicators: visible and sufficiently distinct.
- Do not use colour as the only status signal; pair status colour with text/icon/shape.

### 12.7 Layout and spacing

| Element | Recommended desktop | Recommended mobile |
|---|---:|---:|
| Main content max width | 1200–1280px | Fluid |
| Page side padding | 40–56px | 20–24px |
| Section vertical spacing | 88–112px | 56–72px |
| Card padding | 28–32px | 20–24px |
| Grid gap | 24–32px | 16–20px |
| Heading-to-body gap | 16–20px | 12–16px |
| Body-to-CTA gap | 24–28px | 20–24px |
| Body line length | 60–75 characters | Fluid, comfortable measure |

Avoid very wide paragraphs. Keep all sections aligned to a shared container grid.

### 12.8 Cards and badges

- Use one consistent radius system, such as 12–16px for cards and 8–10px for controls.
- Borders should define structure without looking like heavy outlines.
- Use one primary card style and one subtle secondary style.
- Status badges should communicate readiness, not decorate the page.
- Keep module cards consistent in title, description, status, image, and CTA placement.

### 12.9 Buttons

Use a maximum of one primary button style and one secondary button style in each section.

- Primary: solid brand fill, high-contrast label.
- Secondary: quiet outline or text style.
- Disabled: visibly disabled, but still readable; do not make a disabled CTA look active.
- Focus: explicit ring.
- Hover: subtle surface/border change; do not rely on large movement.

Use action text that states the result: “Book a guided demo,” “Explore product tour,” “View Core HR,” or “Discuss pricing and scope.” Avoid generic “Learn more” when a specific action is possible.

---

## 13. Responsive design requirements

Test at actual browser viewports, not only by resizing a design frame:

- 320px
- 360px
- 375px
- 390px
- 430px
- 768px
- 1024px
- 1280px
- 1440px
- 1920px

### Required mobile behavior

- Mobile header opens with keyboard and touch.
- Product navigation is grouped and collapsible.
- Hero heading wraps naturally; no clipped text.
- Hero screenshot moves below or beside copy without shrinking into unreadable UI.
- Product module cards become a single-column list or a controlled two-column layout only when enough width exists.
- No tiny six-module grid with unreadable details.
- Tables become stacked cards or provide horizontal scrolling with a clear cue.
- Screenshot galleries can be swiped or opened at full size.
- Demo forms use full-width controls and correctly sized labels.
- Buttons have adequate touch targets.
- No horizontal overflow from large screenshots, tables, code labels, or fixed-width cards.
- Sticky headers do not cover anchor targets or focus outlines.

### Product screenshot behavior

Do not scale a full desktop app screenshot down to 320px and expect the text to remain readable. At mobile widths, use a carefully chosen crop, a separate genuine mobile screenshot, or a click-to-enlarge interaction with a visible caption.

---

## 14. Accessibility requirements

Target WCAG 2.2 AA as the baseline.

Test:

- Semantic `header`, `nav`, `main`, `section`, and `footer` landmarks.
- One meaningful H1 per page and a logical heading sequence.
- Keyboard access to all dropdowns, tabs, accordions, galleries, and demo controls.
- Visible keyboard focus that is not clipped by `overflow: hidden`.
- Correct button/link semantics; do not use clickable `div` elements as controls.
- Descriptive alt text for informative screenshots.
- Empty alt text for purely decorative images.
- No text baked into screenshots as the only way to communicate a feature.
- Form labels programmatically associated with inputs.
- Errors associated with the input and announced to assistive technology.
- Sufficient contrast across light/dark, hover, disabled, and focus states.
- 200% zoom without loss of content or functionality.
- Reflow at 320 CSS px without two-dimensional scrolling except for content that genuinely requires it.
- Reduced-motion behavior for animations.
- Accessible tab and carousel state announcements.

Suggested alt text should describe what the screenshot proves, not merely say “dashboard.” Example:

> Persevere HCM employee directory showing sample employee names, departments, and active status in a read-only demonstration.

Do not put actual employee personal data into alt text.

---

## 15. Performance and frontend engineering checklist

The public-content audit did not measure actual Core Web Vitals or inspect the codebase. Use this as an implementation and QA checklist.

### 15.1 Images

- Use `AVIF`/`WebP` where suitable and preserve sharp text in screenshots.
- Provide `srcset` and `sizes` for responsive images.
- Set explicit intrinsic `width` and `height` to avoid layout shifts.
- Preload or prioritise the main hero image when it is the LCP element.
- Lazy-load below-the-fold screenshots.
- Do not load five full-resolution screenshots before the user reaches the gallery.
- Use thumbnails and click-to-open detail views for large screenshots.
- Avoid loading full screenshot images as CSS backgrounds if they contain essential product information.

### 15.2 Page performance

Measure:

- LCP (Largest Contentful Paint).
- INP (Interaction to Next Paint).
- CLS (Cumulative Layout Shift).
- TTFB (Time to First Byte) as a diagnostic.
- JavaScript bundle size and unused code.
- Font loading and fallback behavior.
- Third-party scripts and video embeds.

Current Core Web Vitals “good” targets to use as QA thresholds are LCP ≤ 2.5 seconds, INP ≤ 200 milliseconds, and CLS ≤ 0.1 at the 75th percentile. These are measurement targets, not claimed results for either Persevere site.

### 15.3 Component architecture

Build reusable, tested components rather than separate one-off CSS for every section:

- `SiteHeader`
- `ProductMegaMenu`
- `HeroProductFeature`
- `ProductScreenshot`
- `ModuleCard`
- `ModuleStatusBadge`
- `WorkflowSteps`
- `RoleTabs`
- `TrustControlCard`
- `IntegrationStatusTable`
- `FaqAccordion`
- `DemoCallToAction`
- `SiteFooter`

Use one content source for module names, paths, labels, readiness states, and images so the company site and HCM site do not drift apart.

### 15.4 Design tokens and CSS

- Define typography, spacing, radii, colors, shadows, and container widths centrally.
- Avoid repeated one-off hex colors.
- Avoid global element selectors that unintentionally change the authenticated product UI.
- Scope marketing-site styles and app-workspace styles separately.
- Use responsive tokens instead of scattered arbitrary values.
- Test reduced motion and high contrast preferences where supported.
- Keep focus-visible styles consistent.

---

## 16. SEO, semantic content, and domain relationship

### 16.1 HCM homepage metadata (recommended)

**Title:** Persevere HCM | Human Capital Management Platform  
**Meta description:** Connect employee records, onboarding, attendance, leave, payroll workflows, talent, and workforce insight with Persevere HCM. Explore the product tour or book a guided demo.

Use the product name in:

- Page title.
- H1 or immediate hero copy.
- Logo alt text where appropriate.
- Open Graph title/image.
- Product schema only if the schema accurately describes the product and commercial availability.
- Internal links from the company website.

### 16.2 Company homepage metadata (recommended)

**Title:** Persevere Precision | Software for People, Practices, and Connected Work  
**Meta description:** Persevere Precision builds focused software for workforce operations, practice management, and connected business workflows. Explore Persevere HCM and the wider product portfolio.

### 16.3 Content structure

- One descriptive H1 on each page.
- Module names as H2/H3 in a logical sequence.
- Avoid headings that consist only of vague slogans.
- Give each module a unique page/anchor title and descriptive URL.
- Add breadcrumb navigation on deeper module pages.
- Avoid duplicate page titles across `persevereprecision.com` and `perseverehcm.com`.
- Use canonical URLs deliberately; do not accidentally canonicalise the product site to the company homepage.
- Add `Organization` schema for Persevere Precision and `SoftwareApplication` schema for Persevere HCM only with accurate fields.
- Add `BreadcrumbList` where breadcrumbs are displayed.
- Keep XML sitemap and robots rules valid and verified at deployment.

### 16.4 Internal cross-domain links

Company site:

- Product card says “Persevere HCM — Human Capital Management.”
- CTA links to the HCM website.
- Add a short parent-company relationship note where useful.

HCM site:

- Header/footer says “A product by Persevere Precision.”
- Link to the company story, but keep the product CTA dominant.

Do not create two pages that compete for the exact same search intent with copied descriptions. The company page should summarise; the HCM page should own detailed HCM product intent.

---

## 17. Conversion and demo flow

### 17.1 Define the three distinct actions

**Action A — Product tour**

- Anonymous, read-only, sample data.
- No real records created.
- No account required, if that is the current behavior.
- CTA: “Explore the product tour.”

**Action B — Authenticated workspace**

- Requires sign-in and role/organisation permissions.
- CTA: “Sign in to your workspace.”
- Do not label this as a demo if it opens a tenant login.

**Action C — Guided sales demonstration**

- A prospect shares business context.
- Sales/product team schedules a relevant walkthrough.
- CTA: “Book a guided demo.”

Do not use “Open workspace” where a visitor expects a public interactive demo unless the destination is clearly described.

### 17.2 Demo form fields

Keep the first enquiry form short:

- Name.
- Work email.
- Organisation.
- Employee range (select).
- Areas of interest (multi-select only if justified).
- Optional message.

Ask for country/payroll jurisdiction only if needed to route the enquiry. Do not ask for employee personal data. Include a clear privacy notice and submission confirmation.

### 17.3 Conversion measurement

Track events with privacy-aware analytics:

- `hcm_hero_demo_click`
- `hcm_product_tour_start`
- `hcm_product_tour_complete`
- `hcm_module_view`
- `hcm_pricing_scope_click`
- `hcm_demo_form_start`
- `hcm_demo_form_submit_success`
- `hcm_demo_form_submit_error`
- `hcm_login_click`

Do not collect sensitive employee information in analytics events.

---

## 18. Competitor and market pattern review

The following are design and information-architecture references, not templates to copy. Their customer metrics, ratings, integrations, and claims belong to those companies and must never be copied into Persevere marketing.

### 18.1 Rippling

[Official website](https://www.rippling.com/)

Observed pattern:

- Direct hero promise: “Manage your entire workforce on one system.”
- Clear demo and product-tour actions.
- Product categories for HR, IT, Finance, Payroll, Custom Applications, and AI.
- Product UI and workforce-data visuals.
- Role-based permissions and unified-data explanation.
- Customer quotes and outcome stories.

**Lesson for Persevere:** show what the system actually does and how its modules share employee data. Use a genuine product screen near the hero. Use evidence-backed outcomes only when Persevere has its own verified evidence.

### 18.2 Deel

[Official website](https://www.deel.com/)

Observed pattern:

- Intent-based hero question: “What would you like to do?”
- Direct actions for hiring, payroll, visas, HR, and equipment.
- Review ratings and customer proof near the first screen.
- Distinct product areas and customer case studies.
- Clear pricing, login, and demo navigation.

**Lesson for Persevere:** route HR, Finance, Managers, and Employees to relevant journeys. Place real evidence close to the hero, but do not invent ratings or customer logos. Deel's scale claims are not suitable for copying.

### 18.3 Workday

[Official HCM overview](https://www.workday.com/en-us/products/human-capital-management/overview.html)

Observed pattern:

- A large product/navigation architecture.
- Distinct HCM product categories.
- Demo and explore paths.
- Customer logos and customer stories.
- Feature explanations paired with product images and use cases.

**Lesson for Persevere:** enterprise buyers need a clear product taxonomy, supporting evidence, and deeper detail for individual workflows. Persevere does not need Workday's navigation complexity; it needs a cleaner version appropriate to its actual product scope.

### 18.4 BambooHR

[Official platform page](https://www.bamboohr.com/platform/)

Observed pattern:

- Capability groups and employee-lifecycle framing.
- Product explanations tied to business outcomes.
- Customer stories with outcomes.
- Product/platform FAQs that explain scope.

**Lesson for Persevere:** organise modules around real HR jobs, and explain what a user can complete in each module. Use outcome stories when there are verified customer examples.

### 18.5 What Persevere should adopt—and avoid

**Adopt:**

- Specific hero copy.
- Real application screenshots.
- Distinct product/module architecture.
- Intent-based paths by user role.
- Clear separation between product tour, live workspace, and guided demo.
- Trust and integration information with explicit status.
- Authentic customer proof when available.

**Avoid:**

- Copying competitor claims or stats.
- Displaying customer logos without permission.
- Displaying third-party review ratings that do not belong to Persevere.
- Pretending integrations are live because their logos look familiar.
- Calling deterministic rules-based answers generative AI.
- Publishing generic stock images instead of real product screens.
- Adding decorative complexity just to make the page look larger.

---

## 19. Suggested route structure

Use a manageable route structure. Do not create a page for every tiny capability unless there is enough real content and a distinct search/user need.

```text
persevereprecision.com/
  /                         Company homepage
  /products/
    /persevere-hcm/          Short company-site HCM overview (optional)
    /cpms/                   CPMS private-preview overview
    /ai-workflow-solutions/  Custom solutions overview
  /about/
  /approach/
  /contact/

perseverehcm.com/
  /                         HCM product homepage
  /platform/
  /platform/core-hr/
  /platform/payroll/
  /platform/talent-management/
  /platform/performance-development/
  /platform/analytics-quick-answers/
  /platform/expenses/
  /solutions/hr-teams/
  /solutions/finance/
  /solutions/managers/
  /solutions/employees/
  /integrations/             Only if verified inventory exists
  /pricing-and-scope/
  /resources/
  /resources/product-tour/
  /resources/implementation/
  /resources/data-migration/
  /resources/faqs/
  /trust/
  /login/                    Or the approved authenticated app URL
  /book-demo/
```

If the current product site uses a single long landing page, keep a strong landing page first and add dedicated module pages incrementally. Do not create empty routes merely to fill the sitemap.

---

## 20. Content and evidence governance

Before a statement goes live, assign an owner and evidence.

| Claim type | Evidence required | Approval owner |
|---|---|---|
| Module available today | Current production build and test walkthrough | Product owner |
| Integration available | Successful documented integration test and supported-version list | Engineering/integrations owner |
| Payroll jurisdiction | Country-specific validated capability and service responsibility | Payroll/compliance owner |
| AI feature | Actual model/rule behavior, data scope, human control, limitations | Product + engineering |
| Security control | Technical implementation and current configuration | Security/engineering |
| Certification | Current certificate/report and approved wording | Legal/security |
| Customer logo | Written permission and relationship confirmation | Sales/marketing |
| Customer quote | Approved quote, name/title, permission, and context | Customer owner |
| Performance metric | Measured methodology, period, baseline, sample, and approval | Data/product owner |
| Availability/status | Release record and customer access conditions | Product owner |

Maintain a public wording source of truth so the company site, product site, sales deck, product tour, and proposals do not contradict each other.

---

## 21. Implementation roadmap

### Phase 0 — Truth and product inventory

**Goal:** establish what is real before redesigning the marketing layer.

Tasks:

1. Confirm official product name and logo lockup.
2. Create a capability inventory for all six modules.
3. Assign each capability a readiness state.
4. Confirm target customer size, industries, and countries.
5. Confirm payroll scope and statutory/banking boundaries.
6. Confirm every integration status and dependency.
7. Confirm AI/Quick Answers technology and current behavior.
8. Confirm available screenshots and demo tenant.
9. Confirm security controls and what can be publicly stated.
10. Approve positioning and content language.

**Exit condition:** no ambiguous or unsupported product claims remain in the approved content document.

### Phase 1 — Product identity and homepage correction

**Goal:** make Persevere HCM unmistakable as the first product.

Tasks:

1. Standardise “Persevere HCM” across both domains.
2. Update company nav and product dropdown.
3. Rewrite company HCM card.
4. Replace the company homepage's first CPMS visual with HCM product evidence.
5. Remove duplicate CPMS dashboard visuals.
6. Correct the corporate CTA and link behavior.
7. Add “A product by Persevere Precision” on the product site.

**Exit condition:** a new visitor can identify the company, the HCM product, and the product website without ambiguity within the first screen.

### Phase 2 — HCM landing page content rebuild

**Goal:** make the product site explain the product in a buyer-friendly sequence.

Tasks:

1. Replace hero headline and subheading.
2. Build consistent six-module overview.
3. Add workflow narrative and role-based use cases.
4. Improve read-only tour explanation.
5. Clarify product states, sign-in, and demo actions.
6. Add accurate integrations matrix.
7. Improve Trust Centre and payroll scope information.
8. Rewrite pricing/scope and FAQ sections.
9. Remove redundant slogans and repetitive copy.

**Exit condition:** each main buyer question has a direct answer and supporting UI evidence.

### Phase 3 — Genuine product visual library

**Goal:** replace conceptual filler with real, approved product evidence.

Tasks:

1. Create demo tenant and synthetic data.
2. Capture the 22-screen inventory where screens exist.
3. Obtain product/security approval for every screenshot.
4. Prepare desktop, mobile, and detail crops.
5. Add captions, status labels, and alt text.
6. Build reusable responsive screenshot components.
7. Ensure the first product screenshot is the actual HCM product.

**Exit condition:** every product module shown visually has a corresponding real screen or an explicit concept/preview label.

### Phase 4 — Design-system implementation

**Goal:** standardise visual quality.

Tasks:

1. Define brand colors and semantic design tokens.
2. Define typography scale and weight rules.
3. Define page containers, grid, spacing, and responsive behavior.
4. Standardise cards, status badges, buttons, and tabs.
5. Implement keyboard/focus/reduced-motion states.
6. Ensure marketing site and authenticated product use compatible but separately scoped styles.

**Exit condition:** all marketing pages use the same approved tokens and responsive components.

### Phase 5 — Conversion, SEO, and QA

**Goal:** ship a measurable, maintainable site.

Tasks:

1. Test demo form, email routing, confirmation, and errors.
2. Test product-tour completion and event tracking.
3. Test sign-in routing.
4. Run mobile and desktop visual regression.
5. Run accessibility checks and manual keyboard/screen reader testing.
6. Run performance tests and fix Core Web Vitals issues.
7. Verify titles, metadata, canonicals, sitemap, structured data, and redirects.
8. Test every external link and integration CTA.

**Exit condition:** all critical conversion paths work, no P0 defects remain, and the release meets agreed accessibility/performance budgets.

---

## 22. Release acceptance checklist

### Product and brand clarity

- [ ] Product is named “Persevere HCM” on both domains.
- [ ] “Enterprise HRMS” is no longer presented as a separate product name.
- [ ] Company and product domains have clear, consistent roles.
- [ ] HCM is the first product spotlight on the corporate homepage.
- [ ] HCM is visually distinct from CPMS and custom AI services.
- [ ] CPMS private-preview status remains explicit.

### Hero and product proof

- [ ] HCM hero says what the product does and who it helps.
- [ ] Hero includes a genuine HCM screen or clearly labelled preview.
- [ ] Screenshot data is fictional/sanitised and approved.
- [ ] Product screenshots are readable and not distorted.
- [ ] No unrelated vendor images are used.
- [ ] No fake dashboard metrics or customer evidence are present.

### Modules and content

- [ ] Six modules are presented consistently.
- [ ] AI & Analytics and Quick Answers are accurately distinguished.
- [ ] Payroll limits and supported countries are explicit.
- [ ] Expenses has a real capability description or is labelled accurately.
- [ ] Talent and Performance & Development are differentiated.
- [ ] Each capability has a readiness status.
- [ ] Product claims match the running application.

### Navigation and conversion

- [ ] Company Products dropdown names Persevere HCM.
- [ ] HCM Platform menu points to real content.
- [ ] Pricing label matches the pricing model.
- [ ] Resources menu contains real resources.
- [ ] Trust Centre contains verifiable information.
- [ ] Product tour, workspace login, and guided demo are distinct.
- [ ] Demo form submission succeeds and provides a confirmation.
- [ ] All key CTAs point to correct destinations.

### Integrations, trust, and claims

- [ ] Every integration has an explicit status.
- [ ] No unverified integration is labelled available.
- [ ] AI wording reflects actual technology.
- [ ] No unsupported country payroll claim exists.
- [ ] No certification or compliance badge is unverified.
- [ ] Security claims are reviewed by the responsible owner.

### UI and engineering

- [ ] Typography and color tokens are centralised.
- [ ] Contrast has been measured.
- [ ] Mobile and desktop breakpoints are tested.
- [ ] No horizontal overflow or clipped controls.
- [ ] Keyboard focus and navigation work.
- [ ] Reduced motion is respected.
- [ ] Images are responsive and correctly sized.
- [ ] Core Web Vitals are measured.
- [ ] SEO metadata and structured data are validated.

---

## 23. Required inputs from the product team

A final source-code and screen-level implementation audit will require the following. These are not blockers to beginning the content/IA work, but they are necessary for a true product-proof and pixel-level review.

1. **Frontend repository or ZIP** for `perseverehcm.com` and `persevereprecision.com`, if separate.
2. `package.json`, app routes, shared components, CSS/Tailwind files, design tokens, and image assets.
3. A safe demo login or a pre-recorded product walkthrough that does not expose real customer data.
4. A current module-by-module feature/readiness list.
5. Integration list with technical status and dependencies.
6. Payroll country and statutory scope matrix.
7. Approved security architecture and evidence list.
8. Official product wordmark, application icon, and company logo source files.
9. Approved screenshot inventory or permission to capture screenshots from a synthetic-data tenant.
10. Primary target customer profile and market/region.

Do not share production credentials, real employee data, secret keys, private API tokens, or sensitive customer records for this audit.

---

## 24. Final recommendation

The correct fix is not to add more generic marketing sections or decorate the current dashboard mockups. It is to make the product unmistakable and prove the product with accurate, well-presented evidence.

**First:** standardise the name as **Persevere HCM** and put it first on the company website.  
**Second:** replace the company homepage's CPMS-first visual with a genuine HCM screenshot.  
**Third:** rebuild the HCM product hero and six-module architecture around specific HR workflows.  
**Fourth:** correct the AI, payroll, integration, and security language so it cannot be mistaken for capabilities that have not been verified.  
**Fifth:** create a complete screenshot library from the real application using sanitised demo data.  
**Sixth:** implement the navigation, responsive design system, accessibility, performance, SEO, and conversion QA described above.

The corporate website should answer **“Who builds these products, and which product should I explore?”** The HCM website should answer **“What does Persevere HCM do, how does it work, what is available, how is it controlled, and how can my organisation evaluate it?”**

That separation—supported by genuine product screens and precise content—is the foundation of a credible product-led company website.

---

## 25. Sources and reference links

### First-party Persevere sources

1. [Persevere Precision — company homepage](https://persevereprecision.com/) — company positioning, current portfolio order, Workforce/Enterprise HRMS naming, conceptual workforce preview, CPMS private-preview status, custom AI solutions, and company footer.
2. [Persevere HCM — product homepage](https://perseverehcm.com/) — product naming, six modules, read-only product tour, sample employee preview, role-based access/Trust Centre narrative, Quick Answers, analytics, migration, integrations, pricing/scope, and product FAQ.

### Competitor/reference pages reviewed

3. [Rippling](https://www.rippling.com/) — product-oriented hero, product tour/demo path, workforce platform modules, UI proof, permissions, and customer outcomes.
4. [Deel](https://www.deel.com/) — intent-based hero, navigation, customer proof, review signals, product categories, and demo conversion.
5. [Workday HCM](https://www.workday.com/en-us/products/human-capital-management/overview.html) — enterprise product architecture, product categories, demos, customer proof, and feature storytelling.
6. [BambooHR Platform](https://www.bamboohr.com/platform/) — HR capability architecture, employee lifecycle framing, customer outcomes, and product FAQ.

### Standards and technical references

7. [W3C — Web Content Accessibility Guidelines (WCAG) 2.2](https://www.w3.org/TR/WCAG22/)
8. [web.dev — Web Vitals](https://web.dev/articles/vitals)
9. [Google Search Central — SEO Starter Guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide)

---

**End of report.**
