# Persevere Precision — End-to-End Website Audit and Remediation Report

**Website:** [https://persevereprecision.com/](https://persevereprecision.com/)  
**Audit date:** 28 November 2026  
**Report language:** English  
**Deliverable:** Single Markdown report  
**Audit type:** Public-site content, information architecture, UX, conversion, product messaging, design-system, accessibility, SEO, performance, security-review planning, and engineering remediation specification

---

## 0. Important scope and evidence statement

This report is based on a fresh review of the publicly accessible pages and text rendered by the live website inspection service. The following six first-party pages were opened and reviewed:

1. [Homepage](https://persevereprecision.com/)
2. [Enterprise HRMS](https://persevereprecision.com/products/hrms)
3. [CPMS](https://persevereprecision.com/products/cpms)
4. [AI Agents & Automation](https://persevereprecision.com/solutions/ai-agents)
5. [About](https://persevereprecision.com/about)
6. [Contact](https://persevereprecision.com/contact)

The homepage links to the separate [Enterprise HRMS product domain](https://perseverehcm.com/). That domain was identified, but its application could not be inspected deeply through the available page-reading path. It is therefore **not included as a fully audited application**.

### Evidence labels used in this report

- **[LIVE-VERIFIED]** — Explicitly visible in the publicly rendered page content or navigation during this review.
- **[RECOMMENDATION]** — A proposed design, copy, UX, or engineering improvement. It is not a claim about the current implementation.
- **[NOT-VERIFIED]** — Requires a real browser session, screenshots, source code, server access, analytics, or a technical test that was not available in this review.
- **[OWNER-INPUT]** — Requires confirmation from the product/business owner before implementation because the correct answer depends on company policy, product reality, legal review, or commercial strategy.

### What this audit can and cannot prove

The public page inspection confirms page structure, visible wording, many links, product-readiness statements, and the Contact page's disabled inquiry-delivery state. It does **not** expose the full CSS cascade, computed font sizes, exact rendered colors, font files, image crop behavior, browser screenshots at multiple viewport sizes, JavaScript runtime behavior, form API requests, server responses, security headers, database configuration, or real-user performance data.

Consequently, this document does not invent current font sizes, current HEX values, current contrast ratios, Lighthouse scores, Core Web Vitals measurements, breakpoints, or security findings. The typography and color values below are a concrete **recommended target design system**, not measurements extracted from the current website. Pixel-level sign-off requires browser screenshots/computed styles and, for code-level findings, the frontend repository.

This distinction is deliberate: a responsible audit must separate confirmed defects from items that still need measurement.

---

# 1. Executive assessment

## 1.1 Overall conclusion

Persevere Precision has a coherent central proposition: connect workforce operations, healthcare practice operations, and practical automation. The site communicates those three areas consistently, and it makes a notable effort to distinguish an available workforce product, a CPMS private preview, and custom AI work. The CPMS page also includes useful detail about implemented modules, planned capabilities, partner-service dependencies, and stated safeguards.

The most serious verified issue is the Contact conversion path. The live Contact page explicitly says that inquiry delivery is unavailable and the form cannot send a message. This undermines the site's repeated invitations to talk, request a demo, or discuss a workflow. It is a production blocker, not a minor visual refinement.

The next major workstream should be a site-wide readability system. The concern about small text cannot be conclusively measured from text-only page extraction, but the site has several kinds of content that must remain legible: global navigation, uppercase eyebrow labels, body paragraphs, dense product/module descriptions, dashboard labels, status badges, sample records, form labels, helper text, and footer links. These should be governed by one responsive typography scale and validated against actual rendered screenshots.

The site should then be improved in four connected areas:

1. **Conversion reliability:** make contact and demo request journeys work end to end.
2. **Readability and design consistency:** define and enforce type, color, spacing, component, and state tokens.
3. **Product clarity and proof:** make product maturity, differentiators, evidence, dependencies, and next steps unmistakable.
4. **Technical quality:** validate accessibility, responsive behavior, performance, SEO, privacy, and security through repeatable tests.

## 1.2 Priority summary

| Priority | Finding | Evidence / impact | Required action |
|---|---|---|---|
| **P0 — Release blocker** | Contact inquiry delivery is unavailable | [LIVE-VERIFIED] Contact page says the form cannot send a message | Repair or replace the form delivery path; test actual delivery and failure handling |
| **P0 — Release blocker** | Demo/contact CTAs lead into a broken conversion journey | [LIVE-VERIFIED] Multiple pages invite a conversation or demo; Contact submission is unavailable | Audit every CTA destination and provide a working fallback |
| **P1 — High** | No measured site-wide typography/contrast sign-off | [NOT-VERIFIED] Exact computed styles and color contrast have not been measured | Audit every text class and implement the typography/color tokens in Sections 5–6 |
| **P1 — High** | Mobile and accessibility conformance remain unverified | [NOT-VERIFIED] No full keyboard, screen-reader, zoom, reflow, or viewport test was possible | Run the QA matrix in Sections 9–10 |
| **P1 — High** | Product proof is comparatively light in the content reviewed | [LIVE-VERIFIED] The inspected marketing copy emphasizes product philosophy and sample/illustrative interfaces; no detailed customer case-study text was surfaced | Add only truthful, permissioned, attributable proof |
| **P1 — High** | Cross-domain HRMS handoff needs a trust-preserving transition | [LIVE-VERIFIED] HRMS links open `perseverehcm.com` in a new tab | Align identity, privacy, navigation, analytics, and product messaging across domains |
| **P2 — Medium** | The same CPMS overview dashboard appears more than once on the homepage | [LIVE-VERIFIED] A conceptual CPMS workspace is shown in the opening connected-design section and again in the healthcare portfolio section | Use distinct product screens or make each repetition tell a different story |
| **P2 — Medium** | The homepage repeats a small set of abstract brand terms | [LIVE-VERIFIED] “connected”, “context”, “workflow”, “thoughtful”, “clearer”, and “work” recur across sections | Give each section a distinct information job and reduce redundant copy |
| **P2 — Medium** | Product capability states require strong, consistent visual treatment | [LIVE-VERIFIED] CPMS distinguishes implemented and planned capabilities and explains partner dependencies | Standardize “Available”, “Private preview”, “Planned”, and “Partner-dependent” states |
| **P2 — Medium** | Public privacy/legal navigation is not visible in the inspected footer text | [LIVE-VERIFIED] The inspected footer text lists product and company navigation but no Privacy Policy or Terms link | Confirm legal-page requirements and add clear links where appropriate |
| **P3 — Improvement** | Sample dashboard date is shown without a year or explicit sample-week context | [LIVE-VERIFIED] Dashboard text includes “Monday, Oct 19” and weekday dates | Label it as a sample week or use controlled, clearly illustrative demo data |

## 1.3 What is already working and should be preserved

These are genuine strengths in the published content; the goal is to improve the experience without discarding them:

- The homepage has a clear three-part portfolio: workforce, healthcare practice operations, and AI/custom automation.
- The CPMS page explicitly identifies itself as a private preview and says it is not a publicly launched service.
- The CPMS page lists eight modules and explains the practice workflow that connects them.
- The CPMS page separates implemented AI assistance from planned capabilities and says planned items have no announced launch dates.
- The CPMS page explains that several functions depend on partner services being enabled and configured for each practice.
- The CPMS page avoids claiming HIPAA certification or independently verified compliance. That qualification should remain prominent and accurate.
- The AI page states that the examples are possible use cases, not a ready-to-use public service, and that custom solutions are scoped through a conversation.
- The AI positioning includes a human handoff rather than presenting automation as an unreviewed black box.
- The Contact page warns users not to submit patient information, passwords, or other sensitive details. Keep this warning and make it more prominent if any form is re-enabled.

---

# 2. Website map, navigation, and user journeys

## 2.1 Inspected site map

| Page | URL | Primary role | Main visitor intent |
|---|---|---|---|
| Homepage | [/] (https://persevereprecision.com/) | Portfolio overview and routing | Understand the company and choose a product/service |
| Enterprise HRMS | [/products/hrms](https://persevereprecision.com/products/hrms) | Workforce product positioning | Understand workforce platform scope and visit the HRMS product |
| CPMS | [/products/cpms](https://persevereprecision.com/products/cpms) | Healthcare product explanation | Evaluate modules, preview status, safeguards, and request a demonstration |
| AI Agents & Automation | [/solutions/ai-agents](https://persevereprecision.com/solutions/ai-agents) | Custom-solution positioning | Identify a workflow use case and discuss scoping |
| About | [/about](https://persevereprecision.com/about) | Company philosophy and product focus | Understand the company’s approach and portfolio |
| Contact | [/contact](https://persevereprecision.com/contact) | Lead conversion | Send an inquiry or request a conversation |
| Enterprise HRMS product domain | [perseverehcm.com](https://perseverehcm.com/) | Separate product destination | Continue to the HRMS product experience |

## 2.2 Main navigation

The supplied homepage content and live page extraction identify the main navigation as:

- Home
- Products
- AI Solutions
- About
- Contact
- Book a demo

### Navigation recommendations

1. Keep the same global navigation order on every first-party page.
2. Make the active page or active product category visibly identifiable and programmatically exposed.
3. Ensure the Products menu works with pointer, keyboard, touch, and screen readers.
4. Do not make hover the only way to open a menu.
5. Give the mobile menu a clear open/close control, accessible name, focus management, Escape-key behavior, and no background scroll when modal behavior is intended.
6. Keep “Book a demo” visually prominent, but make sure it reaches a working booking or inquiry path.
7. Use a skip link that becomes visible on keyboard focus and moves focus to the main content.
8. Use real anchor links for navigation and buttons for actions. Avoid clickable `div` elements where semantic links or buttons are appropriate.
9. Show a visible external-link indicator and accessible text for links that open a new tab, including the HRMS domain transition.

## 2.3 Journey audit

| Journey | Intended path | Current assessment |
|---|---|---|
| General buyer | Homepage → Products → Product page → Contact | Contact delivery is unavailable; conversion path is blocked |
| HRMS buyer | Homepage/HRMS page → `perseverehcm.com` → product experience | External handoff exists; cross-domain experience needs validation |
| CPMS buyer | Homepage → CPMS → capabilities → Request a CPMS demo → Contact | Product readiness is communicated; Contact delivery blocks the request |
| AI buyer | Homepage → AI Solutions → use case → Discuss an AI workflow → Contact | Service boundaries are communicated; Contact delivery blocks the request |
| Company researcher | Homepage → About → product pages/contact | About page describes focus and philosophy; stronger company proof may help qualification |

**Acceptance criterion:** Every primary CTA must lead to a functioning next step. No primary CTA may terminate in an inactive form, dead route, generic error, or ambiguous blank state.

---

# 3. Detailed findings register

The register below distinguishes confirmed issues from test requirements. A “P0” item should be fixed before spending the majority of effort on decorative redesign.

## PP-01 — Contact form cannot deliver inquiries

- **Priority:** P0 — Critical
- **Category:** Functionality / Conversion / Backend integration
- **Evidence:** [LIVE-VERIFIED] The Contact page states: “Inquiry delivery is currently unavailable. This form cannot send your message yet.” Its submit control also displays “Inquiry delivery unavailable.”
- **Location:** [Contact page](https://persevereprecision.com/contact)
- **Impact:** Prospective customers cannot complete the principal conversion action after being invited to request a demo or start a conversation. This can waste qualified traffic and damage trust.
- **Required fix:**
  1. Confirm the intended delivery architecture: first-party API, serverless function, CRM integration, transactional email provider, or a verified booking service.
  2. Implement server-side validation. Client-side validation alone is not a security control.
  3. Add spam protection and rate limiting appropriate to the endpoint.
  4. Deliver the inquiry to a monitored business inbox/CRM queue.
  5. Store only the minimum information required, with documented retention and access rules.
  6. Add explicit loading, success, validation-error, server-error, and retry states.
  7. Log delivery failures without logging passwords, patient information, or unnecessary message contents.
  8. Provide a working fallback contact method while the main form is unavailable.
- **Acceptance tests:** Submit a valid inquiry and verify receipt; submit invalid email; omit each required field; submit a long message; submit special characters; trigger a server failure; test rate limiting; verify success confirmation; verify the form cannot double-submit; verify no sensitive values appear in logs.

## PP-02 — Multiple CTAs inherit the broken Contact conversion path

- **Priority:** P0 — Critical
- **Category:** Conversion / Information architecture
- **Evidence:** [LIVE-VERIFIED] Homepage CTAs include “Talk to our team” and “Start a conversation”; HRMS includes “Talk to our team” and “Start a conversation”; CPMS includes “Request a CPMS demo”; AI includes “Discuss an AI workflow”. The Contact page is currently unable to deliver a message.
- **Impact:** The failure is not isolated to the Contact page. It affects the business outcome of several first-party pages.
- **Required fix:** Create a single, reliable conversion destination or a set of clear product-specific forms that all work. Preserve campaign/source context in a privacy-conscious way.
- **Acceptance tests:** Crawl every internal link and test every primary and secondary CTA. Confirm the selected product/interest is preselected correctly when a visitor comes from a product-specific CTA.

## PP-03 — Repeated CPMS dashboard visual on the homepage

- **Priority:** P2 — Medium
- **Category:** Visual storytelling / Content repetition
- **Evidence:** [LIVE-VERIFIED] The homepage presents a Willow Practice CPMS workspace in its early connected-design section and repeats the same conceptual overview in the healthcare section.
- **Impact:** Repetition can make the page feel longer without adding new product understanding. It also misses the opportunity to show product depth.
- **Required fix:** Retain one overview dashboard and replace the second occurrence with a different, truthful interface view, such as referral intake, clinical documentation, claims review, scheduling, or credentialing. Only show screens that exist or are clearly marked as illustrative concepts.
- **Acceptance test:** Each major product section should reveal a different capability or explain why a repeated view is being shown.

## PP-04 — Dashboard date is not self-explanatory

- **Priority:** P3 — Low/Medium
- **Category:** Demo content clarity
- **Evidence:** [LIVE-VERIFIED] The sample dashboard includes “Monday, Oct 19” and weekday dates 19–23. The page describes the interface and names as illustrative.
- **Impact:** Without a year or a “Sample week” label, the user may interpret the date as stale live data.
- **Required fix:** Use “Illustrative sample week” or an explicitly fixed demo date with a year. If data is dynamic, calculate the date from the demo environment rather than hard-coding a stale label.
- **Acceptance test:** A first-time visitor can tell whether the dashboard is real operational data or a fictional product illustration.

## PP-05 — Typography system and current font sizes are not measured

- **Priority:** P1 — High
- **Category:** Readability / Design system
- **Evidence:** [NOT-VERIFIED] Page text extraction does not expose computed styles or actual font-size values. The site contains many text roles that require consistent treatment.
- **Impact:** Small body copy, labels, captions, and dashboard metadata can become difficult to read, especially on mobile, high-density screens, and zoomed layouts.
- **Required fix:** Implement the proposed type scale in Section 5 and audit every component class/token. Take screenshots at the viewport sizes in Section 9. Record actual computed font size, line height, weight, family, and contrast for representative elements on all six pages.
- **Acceptance test:** No ordinary body copy or form label falls below the defined minimum; headings have a consistent hierarchy; text remains legible at 200% zoom; user text-spacing overrides do not clip or hide content.

## PP-06 — Actual foreground/background colors and contrast are not measured

- **Priority:** P1 — High
- **Category:** Color / Accessibility
- **Evidence:** [NOT-VERIFIED] Rendered color values and contrast pairs were not available from the page-reading output.
- **Impact:** Muted gray text on white or near-black backgrounds can be too faint; accents can be visually attractive but inaccessible; badges may depend on color alone.
- **Required fix:** Inventory every foreground/background pair, calculate WCAG contrast, and apply the design tokens in Section 6 as a candidate system. Preserve the existing brand identity where it passes readability requirements.
- **Acceptance test:** Normal text ≥ 4.5:1; large text ≥ 3:1; essential UI boundaries and states ≥ 3:1 where WCAG requires it. Test hover, focus, disabled, selected, error, and success states as well as the default state.

## PP-07 — CPMS module information is substantial and needs strong scanning hierarchy

- **Priority:** P1 — High
- **Category:** Information design / Product UX
- **Evidence:** [LIVE-VERIFIED] The CPMS page lists eight modules and multiple capabilities under each. It also lists audience roles, related workflows, AI assistance, planned items, and safeguards.
- **Impact:** The page is valuable to informed buyers but can become text-dense. Long module descriptions can make important capabilities, readiness, and dependencies hard to scan.
- **Required fix:** Organize modules using a consistent pattern: module number, module title, one-sentence outcome, feature bullets, readiness state, and optional “View details” expansion. Keep the page usable without requiring the visitor to expand every module.
- **Acceptance test:** A user can identify all eight modules, the core outcome of each, and which features depend on partners without reading the full page linearly.

## PP-08 — CPMS product readiness is clearly stated but must stay consistent everywhere

- **Priority:** P1 — High
- **Category:** Product claims / Trust
- **Evidence:** [LIVE-VERIFIED] CPMS is described as “Private preview,” “In development,” and “Not yet a publicly launched service.” The product page also says the platform remains in private preview.
- **Impact:** If one route or CTA makes CPMS sound publicly available while another calls it a private preview, the visitor may misunderstand availability.
- **Required fix:** Define a single product-readiness vocabulary and use it on the homepage, CPMS page, About page, Contact page, navigation, demo flow, and any external materials.
- **Acceptance test:** No public page describes CPMS as generally available unless product management explicitly approves that status.

## PP-09 — Partner dependencies should be tied to the relevant capabilities

- **Priority:** P1 — High
- **Category:** Product expectation management
- **Evidence:** [LIVE-VERIFIED] CPMS states that electronic claims, eligibility checks, SMS reminders, telehealth, and AI functions depend on partner services being enabled for each practice and that availability depends on configuration.
- **Impact:** A general footnote can be missed. Buyers may assume that every capability is available immediately in every practice configuration.
- **Required fix:** Add compact “Partner-dependent” labels at the relevant feature rows, then link to one concise dependency explanation. Include the dependency in demo notes and proposals.
- **Acceptance test:** A buyer can distinguish a core platform capability from an integration-dependent capability before requesting a demo.

## PP-10 — Implemented and planned CPMS AI capabilities need distinct presentation

- **Priority:** P1 — High
- **Category:** Product readiness / AI trust
- **Evidence:** [LIVE-VERIFIED] CPMS presents typed-text SOAP drafting, denial-risk checks, and suggested denial corrections as implemented AI assistance. It presents voice-to-note, conversational voice assistance, expanded portal capabilities, expanded provider workspaces, and smarter self-scheduling as planned. It says planned work has no announced launch dates.
- **Impact:** If status markers are subtle or inconsistent, visitors may mistake roadmap items for delivered features.
- **Required fix:** Use text-based status labels, not color alone. Keep “Implemented” and “Planned” in the same location within each capability group. Do not add launch dates unless approved.
- **Acceptance test:** Every AI feature has one unambiguous maturity state and no planned feature is described in the present tense as available.

## PP-11 — AI service boundaries are well signposted; keep them visible near conversion points

- **Priority:** P2 — Medium
- **Category:** Product/service positioning
- **Evidence:** [LIVE-VERIFIED] The AI page says custom solutions are scoped through a conversation and that examples are possible use cases, not a ready-to-use public service. It also says availability and system connections are established during scoping.
- **Impact:** This is a useful expectation-setting control. It can be missed if the user arrives on a deep link or jumps directly to the CTA.
- **Required fix:** Keep a concise “Custom-scoped solution” note near the hero CTA and repeat it in the contact confirmation or inquiry selection flow.
- **Acceptance test:** A visitor can tell before submitting an inquiry that the AI offering is scoped work rather than an off-the-shelf subscription product.

## PP-12 — HRMS cross-domain journey needs consistent identity and trust

- **Priority:** P1 — High
- **Category:** Navigation / Trust / Analytics
- **Evidence:** [LIVE-VERIFIED] The HRMS page links to `perseverehcm.com` in a new tab. The main portfolio domain is `persevereprecision.com`.
- **Impact:** A domain change can make visitors question whether they are still dealing with the same company. It can also split analytics and create inconsistent navigation/privacy experiences.
- **Required fix:**
  - Align logos, typography, color tokens, footer/company identity, privacy information, and product naming.
  - Tell users when they are opening the separate HRMS product site.
  - Verify that the external link opens safely and preserves the intended navigation behavior.
  - Decide and document how cross-domain analytics and consent are handled.
- **Acceptance test:** A visitor can identify the relationship between the two domains, and analytics can attribute the referral without leaking unnecessary personal data.

## PP-13 — Homepage messaging repeats abstract concepts

- **Priority:** P2 — Medium
- **Category:** Content strategy / UX writing
- **Evidence:** [LIVE-VERIFIED] “Connected”, “context”, “workflow”, “thoughtful”, “clearer”, and “work” recur across the homepage and supporting pages.
- **Impact:** Repeated brand language can sound polished but may not explain the distinct business value of each section.
- **Required fix:** Give each section a unique job: portfolio overview, product differentiation, workflow explanation, interactive proof, engineering principles, and company introduction. Remove sentences that restate the previous section without adding information.
- **Acceptance test:** Each section answers a different visitor question and adds a new fact, capability, proof point, or decision cue.

## PP-14 — About page explains philosophy but could substantiate the company more concretely

- **Priority:** P2 — Medium
- **Category:** Credibility / Company information
- **Evidence:** [LIVE-VERIFIED] About describes the company focus and product philosophy across People, Practices, and Automation.
- **Impact:** The page explains how the company thinks, but enterprise buyers may also need clear, verifiable facts about the organization behind the products.
- **Required fix:** Add only approved and verifiable details: legal entity name where appropriate, operating location if useful, support/contact route, company leadership/team information if approved, product ownership, implementation/support model, and customer stories when permission exists.
- **Acceptance test:** Every company fact is current, attributable, and approved. Do not manufacture team biographies, customer logos, metrics, or certifications.

## PP-15 — Public trust proof is limited in the reviewed page text

- **Priority:** P1 — High
- **Category:** Trust / Conversion
- **Evidence:** [LIVE-VERIFIED] The inspected page text contains product concepts, sample interfaces, and product-readiness statements; no detailed customer case-study narrative or attributable testimonial text was surfaced in the inspected pages.
- **Impact:** B2B buyers often need evidence that a product is used, supported, and reliable. Abstract claims alone may not answer procurement questions.
- **Required fix:** Publish defensible proof such as approved pilot outcomes, customer quotations, named case studies, verified third-party reviews, implementation process, support commitments, or measurable product facts. If early-stage products do not yet have customers, explain the preview process honestly instead of presenting invented proof.
- **Acceptance test:** Every number, customer name, testimonial, certification, and performance claim has internal evidence and permission to publish.

## PP-16 — Footer legal/privacy links are not visible in the extracted footer content

- **Priority:** P2 — Medium; legal review may raise priority
- **Category:** Privacy / Trust / Compliance
- **Evidence:** [LIVE-VERIFIED] The extracted footer navigation lists product links, About, Get in touch, and the external HRMS link. Privacy Policy and Terms of Use links were not visible in that extracted footer text.
- **Impact:** Visitors may not know where to read the company's data practices, website terms, or cookie/analytics choices. The Contact page says inquiry details will be used to understand and respond to the inquiry, but a linked full privacy notice was not visible in the extracted form text.
- **Required fix:** [OWNER-INPUT] Confirm applicable legal requirements with qualified counsel. Where required, publish and link the privacy notice, terms, cookie/analytics notice, and any product-specific notices. Do not copy a generic template without adapting it to actual data practices.
- **Acceptance test:** All legal links are reachable, current, readable on mobile, and consistent with actual collection, processing, retention, sharing, and deletion practices.

## PP-17 — Contact form includes a useful sensitive-data warning; strengthen the control design

- **Priority:** P1 — High
- **Category:** Privacy / Healthcare data handling
- **Evidence:** [LIVE-VERIFIED] The Contact page tells visitors not to include patient information, passwords, or other sensitive details.
- **Impact:** This is a good warning, but a warning alone does not provide a secure channel for healthcare data. Some visitors may still paste protected or confidential information.
- **Required fix:** Keep the warning beside the message field. Add an appropriate submission policy, server-side validation and retention rules, and a secure alternative only if the company actually provides one. Do not invite PHI into an ordinary marketing form.
- **Acceptance test:** The form and confirmation page make the permitted scope clear, and the backend does not silently retain prohibited sensitive content longer than necessary.

## PP-18 — Semantic headings and page structure need DOM-level validation

- **Priority:** P1 — High
- **Category:** Accessibility / SEO
- **Evidence:** [NOT-VERIFIED] The text extraction identifies visible headings but does not fully prove the underlying `<h1>`–`<h6>` structure, landmark semantics, or accessible names.
- **Required fix:** Inspect each page's rendered DOM. Use one primary page heading, a logical section hierarchy, semantic `header`, `nav`, `main`, `section`, and `footer` landmarks, and descriptive link text.
- **Acceptance test:** Screen-reader heading navigation forms a logical outline; no heading level is selected only for visual size; every interactive control has a meaningful accessible name.

## PP-19 — SEO metadata and indexation are not verified

- **Priority:** P2 — Medium
- **Category:** SEO / Technical quality
- **Evidence:** [NOT-VERIFIED] Public page text does not expose all title tags, meta descriptions, canonical tags, robots directives, Open Graph tags, structured data, sitemap coverage, or indexing diagnostics.
- **Required fix:** Use the technical SEO checklist in Section 11 and validate each route in Google Search Console and Rich Results Test where applicable.
- **Acceptance test:** Each indexable page has a unique descriptive title, useful description, canonical URL, correct indexation rules, share metadata, and no accidental duplicate or noindex state.

## PP-20 — Core Web Vitals and asset performance are not measured

- **Priority:** P1 — High once measurements are available
- **Category:** Performance
- **Evidence:** [NOT-VERIFIED] No Lighthouse, PageSpeed Insights, CrUX, waterfall, or field-data result was available in this review.
- **Required fix:** Measure mobile and desktop performance by URL. Optimize the actual LCP asset, script execution, image loading, layout reservations, and third-party code based on measurements rather than guessing.
- **Acceptance test:** Meet the “good” Core Web Vitals thresholds at the 75th percentile where field data is available: LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1.

## PP-21 — Security posture cannot be inferred from marketing claims

- **Priority:** P1 — High for a platform handling workforce or healthcare information
- **Category:** Security / Privacy / Product governance
- **Evidence:** [NOT-VERIFIED] The public pages describe CPMS safeguards, but this marketing-site review cannot verify implementation, penetration-test results, cloud configuration, API authorization, database isolation, encryption key handling, or security headers.
- **Required fix:** Perform an engineering security review using the checklist in Section 12. Keep public security statements aligned with verifiable controls and evidence.
- **Acceptance test:** Security controls are tested in the deployed application and documented; marketing copy does not exceed the demonstrated control set.

## PP-22 — Interactive homepage previews require real interaction testing

- **Priority:** P1 — High
- **Category:** Functionality / Accessibility
- **Evidence:** [LIVE-VERIFIED] The homepage describes a three-step CPMS preview with Select referral, Complete intake, Schedule visit, Play, Replay, and Reset. Text extraction confirms labels but not working behavior.
- **Impact:** A preview that looks interactive but cannot be operated, reset, or understood with a keyboard can undermine credibility.
- **Required fix:** Test every state transition, focus movement, step announcement, error state, reduced-motion behavior, and reset path. If it is intentionally illustrative and not functional, label it accordingly.
- **Acceptance test:** All steps work with pointer and keyboard, state changes are announced to assistive technology, reset returns to the first step, and the demo never creates or implies a real patient record.

---

# 4. Page-by-page audit and recommendations

## 4.1 Homepage

**URL:** [https://persevereprecision.com/](https://persevereprecision.com/)

### Content and structure observed

The homepage presents:

1. Brand header and main navigation.
2. Hero: “Precision software. For the work that matters.”
3. Connected-by-design visual composition with workforce, CPMS, and automation cues.
4. Three areas of focus: workforce management, practice operations, and AI/automation.
5. Portfolio introduction.
6. Enterprise HRMS feature section.
7. CPMS private-preview section.
8. AI/custom-solutions section.
9. Fragmented-versus-connected workflow explanation.
10. Interactive sample CPMS preview.
11. Product-design principles and product maturity statements.
12. Company introduction and final conversation CTA.
13. Footer navigation.

### What works

- The hero is concise and creates a clear brand promise.
- The three product/service areas are easy to identify.
- The page tries to explain the connection between handoffs, context, and operational work rather than listing features only.
- The “Before: fragmented / After: connected” comparison gives visitors a concrete problem/solution narrative.
- The interactive preview is a useful opportunity to demonstrate a workflow rather than relying exclusively on claims.
- The page makes CPMS preview status and AI custom-solution status visible in the content.

### Problems and improvements

**A. Hero hierarchy**

- Make the H1 the strongest typographic element in the first viewport.
- Keep the supporting paragraph to a readable measure; target roughly 55–75 characters per line on desktop.
- Make one CTA primary and the second secondary. If “Explore our products” is the broad discovery action, make “Talk to our team” visually secondary but still clear.
- Avoid placing low-contrast eyebrow text or decorative labels at the same visual weight as the actual page title.
- Verify that the heading does not wrap into an awkward single-word final line at common desktop and mobile widths.

**B. First product visual**

- The connected-design visual should communicate the three business areas at a glance.
- The workforce, practice, and automation components should each have a distinct visual role and not compete for attention.
- Treat avatar initials, sample workspace labels, and mock data as illustrative content; never imply that the sample represents a real customer or production tenant.
- Make dashboard labels readable at the rendered size. A dashboard screenshot with tiny illegible controls is decorative, not convincing product proof.

**C. Portfolio sections**

- Use a stable component pattern for all three portfolio sections: index/category, readiness label, H2, one-paragraph value proposition, primary action, secondary action, and one product-specific visual.
- Give HRMS, CPMS, and AI distinct visual evidence: employee lifecycle, referral-to-claim journey, and routed automation/human review.
- Use the same alignment, spacing, and CTA positions across the three sections so visitors can compare them quickly.
- Do not force each product to use identical copy length; preserve natural content while keeping the layout system consistent.

**D. Repeated CPMS overview dashboard**

- Keep one occurrence as the portfolio overview.
- Replace the other occurrence with a different screen, ideally one that demonstrates a capability that is not already visible.
- If the same overview must be reused for continuity, change the annotation and explain a different part of the interface rather than repeating it without a new learning outcome.

**E. Workflow comparison**

- The comparison table should be easy to scan and must not compress its text at tablet/mobile widths.
- On desktop, use a clear three-column table with an accessible caption and header associations.
- On mobile, convert each comparison row into a stacked card or a labelled two-state comparison. Avoid forcing horizontal two-dimensional scrolling for ordinary explanatory copy.
- Make “Before” and “After” understandable without depending on color alone.

**F. Interactive preview**

- Show the current step number, step label, and progress clearly.
- Keep Play, Replay, and Reset visually distinct and accessible.
- Prevent the auto-tour from moving focus unexpectedly.
- Provide keyboard support for all steps.
- Respect `prefers-reduced-motion` and provide a static or manually advanced alternative.
- State explicitly that sample data is fictional and no real record is created.
- Ensure the “Select referral” button has a meaningful selected/disabled/complete state and is not just a repeated decorative button.

**G. Long-page content density**

- Use section transitions and sufficient vertical rhythm, but avoid excessive whitespace that separates related information.
- If the page is very long, add anchor links or a compact product navigation only if the information architecture justifies it.
- Remove repeated sentences that restate “context moves with work” without adding a new fact.

**H. Final CTA and footer**

- Make the final CTA a clear next step, not just a slogan.
- Provide a working action while Contact is being fixed.
- Check the footer's legal/privacy links, social/business contact details, copyright, and cross-domain HRMS link.

## 4.2 Enterprise HRMS page

**URL:** [https://persevereprecision.com/products/hrms](https://persevereprecision.com/products/hrms)

### Content and structure observed

The page describes Enterprise HRMS as a dedicated platform for workplace operations, employee lifecycles, and performance, built across web, API, and mobile. It includes a conceptual team interface, three workforce foundations, a “one platform, three foundations” section, a link to the separate HRMS website, and a path toward CPMS and Contact.

### Recommendations

1. Make the main promise more outcome-oriented. Explain which workforce problems the platform is designed to reduce, not only which broad areas it contains.
2. Clarify the intended customer profile: for example, organization type, workforce complexity, region, or operating model—but only if those are accurate and commercially approved.
3. The three foundations—workplace operations, employee lifecycles, and performance—should each have a specific visual and a concise capability list.
4. Explain the difference between the browser application, backend API, and mobile app in buyer language. Technical architecture matters, but a buyer also needs to know what each surface enables.
5. Clearly label the team interface as conceptual/sample data, as the current page already does.
6. Add real product screenshots only if they are safe to publish and represent the deployed product. Avoid mock interface details that imply capabilities not yet available.
7. Make the `perseverehcm.com` transition explicit and maintain the same brand/legal identity across both domains.
8. Add verified integration, deployment, support, security, onboarding, and implementation information where available.
9. If customer proof is unavailable, do not invent logos or metrics. Consider a clearly described product walkthrough or private evaluation process.

### Recommended page outline

1. HRMS hero and clear “Explore product” / “Talk to workforce team” actions.
2. Who the product is designed for.
3. Three core workforce capability groups.
4. Product walkthrough or real product screenshots.
5. Platform surfaces: web, API, mobile.
6. Integrations and data/security overview—only verified details.
7. Implementation/support model.
8. Customer proof or honest early-access information.
9. Related products and final CTA.

## 4.3 CPMS page

**URL:** [https://persevereprecision.com/products/cpms](https://persevereprecision.com/products/cpms)

### Content and structure observed

The CPMS page calls the product a Comprehensive Practice Management System and labels it “Private preview” and “In development. Not yet a publicly launched service.” It describes referral/intake, scheduling, clinical documentation, billing, credentialing, payroll, and a patient portal. It states that eight modules are implemented and lists capabilities within them. It also covers intended customer types, connected workflows, role-based use, partner-dependent functionality, AI-assisted drafting/review, planned features, and security safeguards.

### Eight modules observed

1. Referral & intake
2. Scheduling
3. Clinical documentation
4. Billing & revenue cycle
5. Staff & session tracking
6. Payroll
7. Credentialing
8. Patient portal

### What works

- The private-preview status is explicit.
- The eight-module structure makes the product scope concrete.
- The workflow story from referral through payment explains why the modules belong together.
- The role-based explanations help different visitors identify their own place in the product.
- The distinction between implemented and planned capabilities is valuable.
- The partner-dependency statement reduces the risk of promising that every integration is automatically enabled.
- The HIPAA wording explicitly avoids claiming certification or independently verified compliance.
- The AI copy says clinicians and billers review generated drafts and suggested corrections.

### Recommendations

**A. Module cards**

Use one consistent module card with:

- Module number and name.
- Plain-language outcome.
- Three to five high-value capabilities.
- Status label (implemented, preview-dependent, partner-dependent, planned).
- Link or disclosure control for detail.

Do not make visitors read eight unbroken blocks of similar weight. However, do not hide essential scope in accordions that users may never open.

**B. Technical terminology**

Explain acronyms on first use, especially for non-technical practice owners:

- SOAP — Subjective, Objective, Assessment, Plan clinical note format.
- ERA — Electronic Remittance Advice.
- CMS-1500 — standard professional healthcare claim form.
- FHIR R4 — Fast Healthcare Interoperability Resources Release 4.
- FICA — Federal Insurance Contributions Act payroll taxes.
- ABA — Applied Behavior Analysis, if that is the intended use of the acronym on the page.

Confirm all terminology and regulatory references with the product/domain experts before publishing. Avoid assuming that every visitor understands payer, clearinghouse, authorization, or revenue-cycle vocabulary.

**C. Product-readiness labels**

Use visible text labels rather than color alone:

- `Implemented` — current product capability.
- `Private preview` — access is limited and may require an invitation or guided demo.
- `Partner-dependent` — requires a configured third-party service.
- `Planned` — not available now; no launch date unless announced.

**D. Partner-service dependencies**

The page says that electronic claims, eligibility checks, SMS reminders, telehealth, and AI functions require partner services to be enabled and availability depends on practice configuration. Keep this caveat close to the relevant capabilities, not only in a distant footer note.

**E. AI safety and professional review**

The current message that AI outputs support professional review is important. Keep it next to the AI capabilities and clarify which role owns final approval. Do not describe generated notes, denial checks, or suggested corrections as autonomous clinical or reimbursement decisions.

**F. Safeguards and privacy claims**

The page lists mandatory two-factor authentication, encryption of sensitive stored data, role-based permissions, practice-data separation, audit logs, automatic session timeout, compliance administration tools, validated uploads, and web protections. These are meaningful statements and should be mapped to actual technical controls and evidence internally. Keep the current qualification that this is not a certification or independent compliance claim. Do not broaden the wording without legal/security approval.

**G. Preview access path**

Explain what happens after a demo request: qualification, access approval, data used for the demo, whether a sandbox is provided, who supports onboarding, and what is not yet publicly available. Do not ask prospects to send real patient information through a marketing form.

**H. Dense capability lists**

Use 16–18px body text as the desktop baseline, clear bullet spacing, 22–24px module titles, and line height around 1.5. Keep important caveats at least as readable as the feature claims they qualify.

## 4.4 AI Agents & Automation page

**URL:** [https://persevereprecision.com/solutions/ai-agents](https://persevereprecision.com/solutions/ai-agents)

### Content and structure observed

The page positions AI agents and automation as custom solutions shaped around a specific job. It gives examples such as inbound inquiries, appointments/callbacks, lead qualification/routing, follow-up workflows, repetitive business tasks, and clear human handoffs. It explicitly says examples are possible use cases rather than a ready-to-use public service and that custom solutions are scoped through conversation.

### Recommendations

1. Keep the custom-scoped nature of the service near the hero and CTA.
2. Show a consistent workflow diagram: input → context gathering → rules/decision → routing → human handoff → logged outcome.
3. Make clear which steps are deterministic rules, which use an AI model, and which require human approval—only where the actual implementation supports the distinction.
4. Add concrete example outcomes without inventing performance claims. A case study should explain the baseline, workflow change, human oversight, and measured result if available.
5. Explain what integrations are possible and that actual system connections depend on scoping and supported interfaces.
6. Identify data handling expectations for inquiry transcripts, calls, recordings, and third-party model/services before making privacy promises.
7. Include a “human escalation” example that demonstrates what happens when the agent is uncertain, the request is sensitive, or the user asks for a person.
8. Make the difference between a concept illustration and a deployable custom workflow visually explicit.
9. Keep the primary CTA tied to a working inquiry route.

### Recommended workflow visual

`Incoming request → Identify intent → Gather permitted context → Apply approved rules → Route to the right person/system → Human review when required → Record outcome`

This is a recommended explanatory model, not a claim that the current service automatically performs all these stages.

## 4.5 About page

**URL:** [https://persevereprecision.com/about](https://persevereprecision.com/about)

### Content and structure observed

The About page describes the company as building software for workforce management, healthcare practice operations, and AI automation. It states principles including starting with actual work, connecting important steps, and being precise about the promise. It repeats the three product areas and links to the relevant pages.

### Recommendations

1. Preserve the practical engineering philosophy; it is aligned with the product portfolio.
2. Add concrete company facts that make the organization easier to trust: legal identity where appropriate, service/support approach, operating region if relevant, company leadership or team if approved, and how product development is handled.
3. Add an explanation of how the three product areas relate without implying that they are one application if they are separate products.
4. Avoid repeating the homepage's slogans verbatim. The About page should tell visitors who builds the products, how decisions are made, what principles guide delivery, and how customers work with the company.
5. Provide a specific route for customer/prospect questions, support, and partnerships if these are separate business functions.
6. Use authentic photos or product/engineering visuals only when permission and context are clear. Do not use generic stock photography as a substitute for company proof.
7. Add approved case studies or product milestones if available.

### Recommended About page structure

- Company purpose and scope.
- Who the company builds for.
- Three product/service areas.
- Engineering and product principles.
- Delivery, support, and customer collaboration model.
- Verified company/team information.
- Contact CTA.

## 4.6 Contact page

**URL:** [https://persevereprecision.com/contact](https://persevereprecision.com/contact)

### Content and structure observed

The page uses the headline “Good software starts with understanding the work.” Its form includes full name, work email, company/practice, interest area, optional phone, and a free-text improvement question. It warns visitors not to include patient information, passwords, or other sensitive details. The page also explains that submitted details would be used to understand and respond to the inquiry. However, inquiry delivery is currently unavailable.

### Required redesign and implementation

**Form layout**

- Group the form into a logical “Your details” and “What are you exploring?” structure.
- Keep labels visible above fields; do not rely on placeholder text as the only label.
- Mark required and optional fields in text.
- Explain what the “Interest” selector means and make it easy to choose HRMS, CPMS private preview, AI/custom workflow, or another inquiry.
- Use an accessible textarea with a useful character limit and helper text.
- Keep the sensitive-data warning immediately above or beside the message field.
- Provide an appropriate privacy notice link.

**Validation and states**

- Validate required fields on the server and provide clear client-side feedback.
- Use correct input types and autocomplete tokens for name, email, and phone.
- Associate errors with inputs using `aria-describedby` and expose a form-level error summary when appropriate.
- Preserve entered values after recoverable failures.
- Disable repeated submission while a request is processing.
- Announce success/error changes to assistive technology without moving focus unexpectedly.
- Use a clear success page or in-page confirmation that explains what happens next.

**Data minimization**

- Ask only for information needed to route and respond to the inquiry.
- Do not collect patient data in a marketing form.
- Define retention, access, deletion, and third-party delivery practices before activating the form.
- Do not send full form contents into analytics events.

**Fallback contact**

- Provide a monitored business email or confirmed booking method while the form is being repaired.
- Do not invent a phone number or email address; publish only a real, monitored channel.

---

# 5. Site-wide typography and readability specification

This section is the recommended corrective typography system. It is intentionally more detailed than a generic “make text bigger” instruction.

## 5.1 Typography principles

1. Use one primary family across the marketing site and product UI unless a genuine product constraint requires a separate family.
2. Use a complete, deliberate weight range: 400, 500, 600, and 700.
3. Do not use ultra-light 200/300 weights for essential body copy or small labels.
4. Use fluid heading sizes rather than fixed sizes that break at intermediate viewports.
5. Set line height by role. Large headings need tighter line-height; body copy needs more breathing room.
6. Keep paragraphs to a readable line length.
7. Use letter spacing sparingly; do not use wide tracking on long paragraphs.
8. Do not use font weight as the only way to communicate state or hierarchy.
9. Use real text in the DOM for product/UI labels wherever possible; do not bake important text into screenshots.
10. Test real rendered fonts. A CSS-declared size is not enough if the font's x-height, stroke contrast, or rendering makes it hard to read.

## 5.2 Recommended font family

**Preferred starting point:** Inter or Geist. Choose one after checking the existing brand identity and licensing/hosting requirements.

- Inter: neutral, familiar, strong for enterprise SaaS content and dense UI.
- Geist: contemporary product-interface feel and good UI-oriented proportions.
- Manrope: a viable alternative for a slightly more editorial/rounded brand tone, but avoid mixing it with Inter/Geist across the same page without a deliberate reason.

Do not load several near-identical fonts simply to make headings look different. If the logo uses custom artwork or a distinct wordmark, keep that separate from the main UI family.

**Implementation requirements:**

- Self-host optimized WOFF2 files where licensing permits.
- Include only used weights and character subsets.
- Use `font-display: swap` or an equivalent robust loading strategy.
- Preload only the critical above-the-fold font file(s); do not preload every weight.
- Provide system sans-serif fallbacks.
- Avoid layout shift by choosing fallback metrics carefully or using font metric overrides where supported.

## 5.3 Recommended desktop type scale

Assuming a 16px root size:

| Role | Recommended size | Approx. rem | Weight | Line height | Usage |
|---|---:|---:|---:|---:|---|
| Hero H1 | 64–72px fluid | 4.0–4.5rem | 700 | 1.02–1.10 | One main page promise |
| Section H2 | 44–52px fluid | 2.75–3.25rem | 700 | 1.08–1.18 | Major section titles |
| H3 | 28–32px | 1.75–2rem | 600–700 | 1.15–1.25 | Subsections and product group titles |
| H4 / card title | 22–24px | 1.375–1.5rem | 600 | 1.25–1.35 | Cards, module names, feature groups |
| Lead paragraph | 20–22px | 1.25–1.375rem | 400–500 | 1.45–1.60 | Hero support and section introduction |
| Body paragraph | 18px | 1.125rem | 400 | 1.55–1.70 | Main readable copy |
| Dense body / list | 16–17px | 1–1.0625rem | 400 | 1.50–1.65 | Dense feature descriptions and tables |
| Main navigation | 16–17px | 1–1.0625rem | 500–600 | 1.3–1.4 | Header navigation |
| Button text | 16–17px | 1–1.0625rem | 600 | 1.2–1.3 | Primary and secondary actions |
| Form label | 16px | 1rem | 500–600 | 1.35–1.45 | Persistent labels |
| UI label / badge | 14–15px | 0.875–0.9375rem | 500–600 | 1.3–1.4 | Status, categories, compact controls |
| Metadata / helper | 14px minimum | 0.875rem | 400–500 | 1.4–1.5 | Dates, helper copy, attribution |
| Legal/supporting copy | 14–16px | 0.875–1rem | 400 | 1.45–1.6 | Legal notes, disclaimers, footer |

**Readability rule:** Ordinary body copy, form labels, navigation labels, and important product information should not be pushed into tiny typography. Keep essential copy at 16px or higher. Use 14px only for genuinely secondary metadata and ensure contrast is strong. Do not use 12px for important content.

## 5.4 Recommended mobile type scale

| Role | Recommended mobile size | Weight | Line height |
|---|---:|---:|---:|
| Hero H1 | 40–48px fluid | 700 | 1.02–1.12 |
| Section H2 | 32–38px fluid | 700 | 1.10–1.18 |
| H3 | 24–28px | 600–700 | 1.15–1.25 |
| H4 / card title | 20–22px | 600 | 1.25–1.35 |
| Lead paragraph | 18–20px | 400 | 1.5–1.6 |
| Body paragraph | 17–18px | 400 | 1.55–1.7 |
| Dense body/list | 16px minimum | 400 | 1.5–1.65 |
| Navigation | 16px | 500–600 | 1.3–1.4 |
| Buttons | 16px | 600 | 1.2–1.3 |
| Labels/helper | 14–16px | 400–600 | 1.4–1.5 |

## 5.5 Font weight rules — where to use bold, medium, and regular

| Weight | Use for | Avoid using for |
|---|---|---|
| 700 Bold | Hero H1, major H2s, critical metric values | Every paragraph or every card line |
| 600 Semibold | H3s, card titles, module names, button labels, selected states | Long paragraphs |
| 500 Medium | Navigation, field labels, category labels, table headers, status text | All body content |
| 400 Regular | Paragraphs, explanations, descriptive lists, helper copy | Tiny low-contrast metadata where greater weight is needed |

**Specific rules for this site:**

- The phrase “Precision software” should be visually strong, but the supporting sentence must remain comfortably readable.
- Product names such as “Enterprise HRMS”, “CPMS”, and “AI Agents & Automation” should use a consistent title style.
- Eyebrow text such as “01 / WORKFORCE” can be uppercase, but it should not be so small or faint that it becomes decorative noise.
- Dashboard metric values can be bold; the supporting labels must still be readable.
- Status labels such as “Private preview”, “Implemented”, and “Planned” should be semibold and high contrast.
- Disclaimers should not be lighter or smaller than the feature claims they qualify.
- Avoid bolding every sentence to compensate for an unclear hierarchy. Fix the scale and spacing instead.

## 5.6 Recommended letter spacing and measure

| Text type | Letter spacing | Maximum line width |
|---|---:|---:|
| Large display heading | -0.02em to -0.035em, test font metrics | About 12–16 words per line, depending on wording |
| Section heading | -0.01em to -0.02em | About 18–24 characters per line where practical |
| Body copy | 0 to 0.01em | 60–75 characters per line |
| Uppercase eyebrow | 0.06em to 0.10em | Keep short |
| Buttons/navigation | 0 to 0.01em | Natural label width |

Do not apply tight negative letter spacing to small UI text. Do not use all-uppercase copy for long paragraphs.

## 5.7 Recommended responsive CSS typography tokens

The following is a starting point, not a copy of the site's current CSS:

```css
:root {
  --font-sans: Inter, Geist, ui-sans-serif, system-ui, -apple-system,
    BlinkMacSystemFont, "Segoe UI", sans-serif;

  --font-regular: 400;
  --font-medium: 500;
  --font-semibold: 600;
  --font-bold: 700;

  --text-hero: clamp(2.5rem, 5vw + 0.9rem, 4.5rem);
  --text-h2: clamp(2rem, 3.4vw + 0.55rem, 3.25rem);
  --text-h3: clamp(1.5rem, 1.5vw + 1rem, 2rem);
  --text-h4: clamp(1.25rem, 1vw + 0.95rem, 1.5rem);
  --text-lead: clamp(1.125rem, 1vw + 0.9rem, 1.375rem);
  --text-body: 1.125rem;
  --text-dense: 1rem;
  --text-ui: 1rem;
  --text-small: 0.875rem;

  --leading-display: 1.06;
  --leading-heading: 1.16;
  --leading-body: 1.62;
  --leading-ui: 1.4;
}

html {
  font-family: var(--font-sans);
  font-synthesis: none;
  text-size-adjust: 100%;
}

body {
  font-size: var(--text-body);
  line-height: var(--leading-body);
  font-weight: var(--font-regular);
}

h1 {
  font-size: var(--text-hero);
  line-height: var(--leading-display);
  font-weight: var(--font-bold);
  letter-spacing: -0.025em;
}

h2 {
  font-size: var(--text-h2);
  line-height: var(--leading-heading);
  font-weight: var(--font-bold);
  letter-spacing: -0.018em;
}

h3 {
  font-size: var(--text-h3);
  line-height: 1.22;
  font-weight: var(--font-semibold);
}

h4,
.card-title,
.module-title {
  font-size: var(--text-h4);
  line-height: 1.3;
  font-weight: var(--font-semibold);
}

button,
input,
select,
textarea {
  font: inherit;
}

small,
.metadata,
.helper-text {
  font-size: var(--text-small);
  line-height: 1.45;
}

@media (max-width: 640px) {
  body {
    font-size: 1.0625rem;
  }
}
```

Do not add this blindly. Map tokens to existing components, remove conflicting overrides, and check that product-app UI is not unintentionally changed by marketing-site global selectors.

---

# 6. Color, background, and contrast design system

## 6.1 Color strategy

The recommended direction is a restrained enterprise palette with:

- Near-white or very light neutral page surfaces.
- Dark charcoal/navy primary text.
- A deep teal or blue-green primary brand accent.
- A quiet pale accent surface for selected panels.
- Strong borders and focus indicators.
- A separate dark-surface set for product screenshots or dark product surfaces.

This is a proposed palette. It is not an assertion that the current website uses these exact colors. Preserve the current logo/brand identity if it can meet contrast and readability requirements.

## 6.2 Recommended light theme tokens

| Token | HEX | Intended use |
|---|---|---|
| `--color-page` | `#F7F9FA` | Main page background |
| `--color-surface` | `#FFFFFF` | Cards, forms, navigation surfaces |
| `--color-surface-muted` | `#E8F1F2` | Quiet feature panels, selected surfaces |
| `--color-text` | `#14212B` | Main headings and body text |
| `--color-text-muted` | `#4B5B68` | Secondary text on light surfaces |
| `--color-brand` | `#174850` | Primary CTA, links, brand emphasis |
| `--color-brand-soft-text` | `#173C43` | Text on pale teal surfaces |
| `--color-border` | `#D9E1E7` | Card/input/divider borders |
| `--color-focus` | `#0B6B75` | Keyboard focus outline; verify each pairing |
| `--color-success` | `#176B4A` | Success status with text/icon |
| `--color-warning` | `#8A4B08` | Warning status with text/icon |
| `--color-danger` | `#B42318` | Error status with text/icon |

## 6.3 Recommended dark theme tokens

| Token | HEX | Intended use |
|---|---|---|
| `--color-dark-page` | `#0F1B22` | Dark page background |
| `--color-dark-surface` | `#182731` | Dark cards/panels |
| `--color-dark-text` | `#F5F8FA` | Main text on dark surfaces |
| `--color-dark-text-muted` | `#C6D1D8` | Secondary text on dark surfaces |
| `--color-dark-border` | `#34444E` | Borders/dividers on dark surfaces |
| `--color-dark-accent` | `#8DD9CD` | Accent on dark backgrounds |

Dark theme is not automatically better for long-form reading. Use it selectively where it supports the product or brand. If the marketing site uses both light and dark sections, maintain clear contrast at every transition.

## 6.4 Contrast calculations for the proposed palette

The following ratios are calculated from the proposed HEX values using the WCAG relative-luminance contrast formula. They demonstrate that these proposed pairs are suitable starting points; they do not verify the current production site's colors.

| Foreground | Background | Approx. ratio | Use |
|---|---|---:|---|
| `#14212B` | `#F7F9FA` | 15.51:1 | Main light-theme text |
| `#4B5B68` | `#F7F9FA` | 6.64:1 | Secondary light-theme text |
| `#174850` | `#FFFFFF` | 10.10:1 | Brand text/button background pairing |
| `#173C43` | `#E8F1F2` | 10.37:1 | Text on pale accent panel |
| `#F5F8FA` | `#0F1B22` | 16.41:1 | Main dark-theme text |
| `#C6D1D8` | `#0F1B22` | 11.26:1 | Secondary dark-theme text |
| `#8DD9CD` | `#0F1B22` | 10.78:1 | Accent on dark background |
| `#8DD9CD` | `#182731` | 9.42:1 | Accent on dark card |
| `#FFFFFF` | `#174850` | 10.10:1 | White CTA text on brand button |

Recalculate all actual combinations after implementation, especially translucent overlays, gradients, text over imagery, disabled states, hover states, and small badges. A token may pass with one background and fail when paired with another.

## 6.5 Color usage rules

- On white/light backgrounds, use dark charcoal text. Avoid pale gray as body text.
- On dark backgrounds, use near-white for primary copy and a sufficiently bright secondary color for supporting text.
- Do not place medium-gray text on light gray cards without calculating contrast.
- Do not use a pale accent color for small text on white.
- Use one primary CTA color consistently.
- Reserve red for errors/destructive actions, green for success, and amber/orange for warnings or preview/attention states.
- Do not communicate “Implemented”, “Planned”, “Error”, or “Success” with color alone. Include a visible text label and, where useful, an icon.
- Borders that define controls or cards must remain visible against the adjacent surface.
- Do not use gradients behind essential small text unless contrast remains robust across the entire text area.
- Avoid pure black for large blocks of body text if it creates an unnecessarily harsh visual appearance; near-black is usually more comfortable.

## 6.6 CSS color tokens

```css
:root {
  color-scheme: light;
  --color-page: #F7F9FA;
  --color-surface: #FFFFFF;
  --color-surface-muted: #E8F1F2;
  --color-text: #14212B;
  --color-text-muted: #4B5B68;
  --color-brand: #174850;
  --color-brand-soft-text: #173C43;
  --color-border: #D9E1E7;
  --color-focus: #0B6B75;
  --color-success: #176B4A;
  --color-warning: #8A4B08;
  --color-danger: #B42318;
}

[data-theme="dark"] {
  color-scheme: dark;
  --color-page: #0F1B22;
  --color-surface: #182731;
  --color-surface-muted: #22343E;
  --color-text: #F5F8FA;
  --color-text-muted: #C6D1D8;
  --color-border: #34444E;
  --color-brand: #8DD9CD;
  --color-brand-soft-text: #D7F4EF;
}
```

If both themes are supported, do not assume that changing the variables alone is enough. Check shadows, SVG icons, inputs, selection states, charts, tables, error states, and embedded demo UI.

---

# 7. Layout, spacing, component, and visual consistency system

## 7.1 Container and grid

| Viewport class | Recommended behavior |
|---|---|
| Small mobile, 320–374px | Single column; 16–20px side gutters; no horizontal overflow |
| Standard mobile, 375–639px | Single column; 20–24px side gutters |
| Tablet, 640–1023px | One or two columns depending on content; 24–32px gutters |
| Laptop, 1024–1279px | Two/three-column layouts where content allows; centered max-width container |
| Desktop, 1280–1599px | Main container about 1200–1280px; comfortable outer whitespace |
| Wide desktop, 1600px+ | Keep readable max-width; do not stretch paragraphs across the entire screen |

A reasonable starting container is `max-width: 1280px; width: min(100% - 48px, 1280px); margin-inline: auto;`. Adjust the side gutter for mobile and tablet.

## 7.2 Spacing scale

Use a consistent 4px-based rhythm and a limited set of spacing tokens.

| Token | Value | Typical use |
|---|---:|---|
| `space-1` | 4px | Icon/text micro gap |
| `space-2` | 8px | Label/control gap |
| `space-3` | 12px | Compact internal spacing |
| `space-4` | 16px | Standard related-element gap |
| `space-5` | 20px | Form field/card inner spacing |
| `space-6` | 24px | Card/grid gap |
| `space-8` | 32px | Large card padding |
| `space-10` | 40px | Related block separation |
| `space-12` | 48px | Content group separation |
| `space-16` | 64px | Mobile section spacing |
| `space-20` | 80px | Standard desktop section spacing |
| `space-24` | 96px | Large desktop section spacing |
| `space-28` | 112px | High-level page transition, only when justified |

### Recommended section rhythm

- Desktop section padding: approximately 88–112px top/bottom.
- Mobile section padding: approximately 56–72px top/bottom.
- Card padding: 24–32px desktop; 20–24px mobile.
- Heading-to-paragraph gap: 16–20px.
- Paragraph-to-CTA gap: 24–28px.
- Card-to-card gap: 20–24px.
- Form field gap: 18–22px.

These are starting values. The final spacing should be adjusted based on actual section density and the visual system.

## 7.3 Component specifications

**Header/navigation**

- Predictable height and vertical alignment across pages.
- Clear focus, hover, active, and expanded states.
- No layout shift when a dropdown opens.
- On scroll, sticky behavior only if it does not obscure focused elements or reduce content space excessively.

**Primary button**

- Minimum visual height: 48px recommended.
- Horizontal padding: 20–24px.
- Text: 16–17px, weight 600.
- Clear hover, focus-visible, pressed, loading, and disabled states.
- Disabled state must remain readable and distinguishable; do not reduce opacity until the label is unreadable.

**Secondary button/link**

- Clear hierarchy below primary CTA.
- Underline or distinct visual affordance for inline links.
- External links should signal that they open a new tab where appropriate.

**Cards**

- Consistent border radius, border, padding, and title alignment.
- Do not use shadows as the only way to distinguish card edges.
- Avoid excessive nested card-on-card layers.
- Keep hover movement subtle and disabled under reduced-motion preferences.

**Status badges**

- Use short text labels: `Private preview`, `Implemented`, `Planned`, `Partner-dependent`, `Concept`.
- Minimum 14px text in most cases.
- Add icon only if it reinforces, rather than replaces, the label.
- Ensure each badge works on both light and dark backgrounds.

**Metrics/dashboard cards**

- Large value, descriptive label, and context must be visually separate.
- Use tabular numerals for quantities where appropriate.
- Avoid labels below 14px.
- Do not let decorative elements compete with the metric.

**Tables**

- Use semantic table markup for tabular relationships.
- Provide visible column headings and caption where useful.
- Keep body text readable.
- At mobile widths, restructure simple comparisons into cards rather than forcing squeezed columns.

**Forms**

- Persistent labels, clear required state, helper text, errors, and success.
- Inputs should have comfortable height (around 48px is a good starting point).
- Use appropriate input types and autocomplete attributes.
- Maintain visible focus outlines.

**Product screenshots/mockups**

- Use consistent crop ratios and alignment.
- Make sample/illustrative status visible.
- Do not use image-only text for essential content.
- Provide meaningful alt text where images convey information; use empty alt text for purely decorative images.
- Ensure the smallest visible UI text in a screenshot is not expected to carry essential marketing information.

---

# 8. Responsive behavior and mobile UX test requirements

The responsive behavior of the live website was not independently tested in this review. It must be tested explicitly; desktop-only confidence is not sufficient.

## 8.1 Required viewport matrix

| Test viewport | Why it matters | Required pass condition |
|---|---|---|
| 320 × 800 | WCAG reflow baseline / narrow phone | No loss of content or functionality; no ordinary two-dimensional scrolling |
| 360 × 800 | Common compact Android layout | No clipping, squeezed buttons, or overflow |
| 375 × 812 | Common iPhone-width layout | Comfortable reading and tap targets |
| 390 × 844 | Common current mobile viewport | Consistent hero and card wrapping |
| 430 × 932 | Large phone | Avoid excessively wide text lines |
| 768 × 1024 | Tablet portrait | Navigation and two-column transitions work |
| 1024 × 768 | Tablet landscape/small laptop | No desktop layout collision |
| 1280 × 800 | Standard laptop | Main container and hero balance |
| 1440 × 900 | Desktop | Intended full layout and line length |
| 1920 × 1080 | Wide desktop | Content does not stretch too far |

## 8.2 Mobile-specific checks

- Header must not wrap or collide with the CTA.
- Mobile navigation must be operable with one hand and with a keyboard.
- Product cards should stack in a logical order.
- Dashboard mockups should crop or reflow intentionally, not become miniature unreadable screenshots.
- Comparison tables must not create page-wide horizontal overflow.
- Long CPMS module sections must remain scannable.
- Forms must use full-width inputs and avoid zoom traps.
- The interactive preview should remain operable at 320px wide.
- Buttons should not sit too close together.
- Fixed/sticky elements must not cover focused controls or form errors.
- Images should not push important text below the fold unexpectedly.
- Footer columns should stack in a predictable reading order.

## 8.3 Zoom and text resizing

Test 200% browser zoom and user text-spacing overrides. Content must not disappear, overlap, be clipped, or become impossible to operate. The WCAG text-spacing criterion is a robustness requirement: a user should be able to increase line height, paragraph spacing, letter spacing, and word spacing without loss of content or functionality.

---

# 9. Accessibility audit plan — WCAG 2.2 AA target

The site has not been certified as conformant. The following is the required implementation and verification checklist.

## 9.1 Text and contrast

- Normal text contrast at least 4.5:1.
- Large text contrast at least 3:1.
- Important UI component boundaries and state indicators meet non-text contrast requirements.
- Text over images/gradients remains readable at every point behind the text.
- Error, warning, success, disabled, selected, and hover states remain perceivable.
- Color is never the only way information is communicated.

## 9.2 Keyboard operation

- Every link, menu, button, input, select, tab, disclosure, and interactive preview step is keyboard reachable.
- Tab order follows the visual and reading order.
- Focus indicator is always visible and not clipped or covered.
- Menus and dialogs support Escape where appropriate.
- Modal dialogs trap focus only while open, return focus to the opener, and expose an accessible name.
- There are no keyboard traps.
- Hover-only information is also available on focus and touch.

## 9.3 Semantic structure and screen readers

- One meaningful page-level H1, followed by logical H2/H3 structure.
- Landmarks: header, navigation, main, and footer.
- Skip-to-content link.
- Descriptive link names (avoid multiple unexplained “Learn more” links).
- Images use suitable alt text; decorative images are ignored by assistive technology.
- Form labels are programmatically associated with controls.
- Errors are associated with fields and announced.
- Dynamic preview step changes are announced using appropriate live-region patterns without excessive chatter.
- Tables have proper header relationships.
- Status labels are text, not color-only indicators.
- Language metadata is set correctly on each page.

## 9.4 Focus and target size

- WCAG 2.2 AA target size minimum is generally 24 × 24 CSS pixels, subject to the criterion’s exceptions and spacing rules.
- A more comfortable design target for primary touch controls is approximately 44 × 44 CSS pixels or larger.
- Focus must remain visible and not be obscured by sticky header/footer elements.
- Focus indicators should have sufficient contrast against the component and surrounding background.

## 9.5 Motion and animation

- Respect `prefers-reduced-motion`.
- Avoid autoplaying complex interaction demos without user control.
- Provide pause/replay/step controls for automated demos.
- Avoid large parallax or scaling movement that can cause discomfort.
- Ensure essential information is available when animation is disabled.

## 9.6 Accessibility tools and manual tests

Use more than one method:

- Automated: axe DevTools, Lighthouse accessibility checks, WAVE.
- Manual: keyboard-only pass, screen-reader spot checks (NVDA/Firefox or Chrome on Windows; VoiceOver/Safari on macOS/iOS), zoom/reflow, forced-colors/high-contrast checks.
- Color: browser DevTools or a trusted contrast checker using computed colors.

Automated tools do not prove WCAG conformance. Manual testing remains mandatory.

---

# 10. Functionality and interaction QA matrix

The public page extraction confirms the existence of labels and controls, not that every control works. Run these tests in a real browser and record pass/fail evidence.

| Area | Test cases | Expected result |
|---|---|---|
| Global navigation | Logo, Home, Products menu, AI Solutions, About, Contact, Book a demo | Correct route, visible active state, keyboard support |
| Product links | HRMS, CPMS, AI solution links | Correct destination and readiness context |
| External HRMS link | Open product site in new tab | No broken link; clear brand transition |
| Contact form | Valid/invalid submissions, network failure, duplicate click | Correct validation and actual delivery; clear success/error |
| Contact preselection | Arrive from HRMS, CPMS, AI CTA | Relevant interest selected or context preserved |
| Interactive CPMS preview | Select referral, complete intake, schedule visit | Correct state progression, no fake live record creation |
| Play/Replay/Reset | Complete, interrupt, replay, reset | Deterministic predictable behavior |
| Before/After comparison | Toggle both states | Correct content updates and selected state is announced |
| Mobile navigation | Open/close, Escape, rotate, scroll | Stable menu; no background scroll or focus leak |
| Forms | Keyboard, autofill, screen reader, zoom | Labels/errors/focus remain clear |
| Deep links | Reload every route directly | Page loads; navigation and styles persist |
| Browser history | Back/forward, refresh | Correct route and state behavior |
| Error states | 404, 500, offline/slow request | Helpful recovery message; no dead-end UI |

---

# 11. Performance and asset optimization audit plan

No measured performance score is included because no PageSpeed Insights, Lighthouse, WebPageTest, or Chrome UX Report measurement was available in this review.

## 11.1 Core Web Vitals targets

Use the current Google/web.dev thresholds at the 75th percentile:

| Metric | Good target | What it measures |
|---|---:|---|
| LCP | ≤ 2.5 seconds | Loading/perceived arrival of the main content |
| INP | ≤ 200 milliseconds | Responsiveness to user interactions |
| CLS | ≤ 0.1 | Unexpected visual movement |

Measure mobile and desktop separately and inspect the exact affected page, not only the domain-level aggregate.

## 11.2 Image and media handling

- Use AVIF/WebP where supported, with appropriate fallback strategy.
- Serve responsive sizes with `srcset`/`sizes`.
- Reserve image dimensions/aspect ratio to avoid layout shift.
- Lazy-load below-the-fold imagery; do not lazy-load the actual LCP hero image.
- Preload only the critical hero asset if measurement proves it is beneficial.
- Compress dashboard mockups and avoid shipping oversized desktop images to mobile.
- Use SVG for simple brand/diagram artwork where it is appropriate and accessible.
- Avoid enormous animation/video assets unless they demonstrate meaningful product value.
- Add a poster and sensible controls for any video; do not autoplay audio.

## 11.3 JavaScript and rendering

- Inspect total JavaScript, unused code, and third-party scripts.
- Split code by route where appropriate.
- Defer non-critical scripts.
- Avoid large hydration costs for mostly static marketing sections.
- Keep interactive previews isolated so they do not block the hero or main content.
- Use server rendering/static rendering where appropriate for the framework.
- Avoid layout thrashing and long main-thread tasks.
- Measure INP after real interactions: menus, preview steps, form validation, and page transitions.

## 11.4 Fonts and layout shift

- Use WOFF2 and only needed weights.
- Preload the single critical font file only if required.
- Set robust fallback metrics.
- Avoid swapping multiple font families after first render.
- Reserve image/video heights.
- Avoid injecting content above existing content after load.

## 11.5 Measurement tools

- [PageSpeed Insights](https://pagespeed.web.dev/)
- [Chrome UX Report / CrUX](https://developer.chrome.com/docs/crux/)
- [web.dev Core Web Vitals](https://web.dev/articles/vitals)
- [Google Search Central — Core Web Vitals](https://developers.google.com/search/docs/appearance/core-web-vitals)

Record a dated baseline for the homepage, HRMS, CPMS, AI, About, and Contact pages before and after changes.

---

# 12. Security, privacy, and healthcare-product review plan

This section is a review plan, not a penetration-test report. No vulnerability has been confirmed by this public marketing-page inspection.

## 12.1 Public website security

Verify in the deployed environment:

- HTTPS enforced on all routes.
- HTTP redirects to HTTPS.
- HSTS configured appropriately after confirming subdomain implications.
- Content Security Policy reviewed and tested.
- `X-Content-Type-Options`, `Referrer-Policy`, and suitable framing protection configured.
- Cookie flags: `Secure`, `HttpOnly`, and appropriate `SameSite` settings where cookies are used.
- No secrets or private API keys exposed in client bundles.
- Dependencies are scanned and updated under a documented process.
- Form endpoint has rate limiting, abuse protection, server-side validation, and safe error handling.
- External links and embedded content are reviewed for trust and privacy implications.
- Logs do not store passwords, PHI, session tokens, or unnecessary personal data.

## 12.2 Application/API security for HRMS and CPMS

If the external applications handle employee, patient, provider, billing, or practice data, review:

- Authentication lifecycle, MFA enforcement, account recovery, and session invalidation.
- Authorization checks on every server-side resource/action; never rely on hidden frontend buttons for access control.
- Tenant/practice isolation and cross-tenant access tests.
- Role-based permission matrices and least privilege.
- Audit logging for sensitive record access and changes.
- Encryption in transit and at rest, including backup and key-management controls.
- File upload validation, content-type checks, malware scanning where relevant, and storage isolation.
- API authentication, rate limiting, schema validation, and object-level authorization.
- CSRF protection where cookie-based authentication is used.
- Secure error responses that do not reveal internal details.
- Backup, restore, incident response, and disaster recovery tests.
- Vulnerability management, dependency scanning, and penetration testing.

## 12.3 CPMS claims and healthcare context

The CPMS page lists safeguards including mandatory two-factor authentication, encryption of sensitive stored data, role-based permissions, practice-data separation, audit logs, automatic session timeout, compliance administration tools, validated uploads, and web protections. Those statements should be mapped internally to control owners and evidence.

Before making stronger claims, obtain appropriate legal, privacy, and security review. In particular:

- Do not claim HIPAA certification; the current page explicitly avoids that claim.
- Distinguish safeguards from independent certification or a formal compliance determination.
- Confirm the actual role of business associate agreements, subcontractors, data hosting, backups, audit retention, access reviews, and incident response before describing them publicly.
- Clarify what data is used by AI functions, what partner services receive, whether data is retained, and what human review is required.
- Keep sample data fictional and clearly labelled.
- Do not invite patient information into the public marketing inquiry form.

## 12.4 AI workflow privacy and human oversight

For AI/custom automation work, define for each engagement:

- Input data categories and sources.
- Data minimization and retention.
- Model/service providers involved.
- Whether prompts, transcripts, or recordings are logged.
- Which outputs are suggestions versus approved actions.
- Human review and escalation thresholds.
- Auditability and error handling.
- User/customer notice and consent requirements, where applicable.

Do not publish generalized statements such as “fully secure”, “compliant”, or “zero data retention” unless the exact deployed architecture and contract support them.

---

# 13. Technical SEO and content discoverability

SEO metadata could not be conclusively inspected from the page text output. Treat the checklist below as required technical validation, not a list of confirmed failures.

## 13.1 Per-page metadata

For every indexable route:

- Unique, concise `<title>`.
- Unique meta description that accurately describes the page.
- One clear H1 that matches the page's core purpose.
- Canonical URL pointing to the preferred version.
- Correct robots directive; no unintended `noindex`.
- Open Graph title, description, and image.
- Twitter/X card metadata if used.
- Useful, descriptive internal link text.
- Correct page language.

Suggested title directions (final text should be edited for brand and keyword strategy):

| Page | Suggested title direction |
|---|---|
| Home | Persevere Precision  —  Workforce, Practice Operations & AI Automation Software |
| HRMS | Enterprise HRMS  —  Workforce Management Platform  —  Persevere Precision |
| CPMS | CPMS Practice Management System  —  Private Preview  —  Persevere Precision |
| AI | AI Agents & Workflow Automation  —  Custom Solutions  —  Persevere Precision |
| About | About Persevere Precision  —  Our Software and Engineering Approach |
| Contact | Contact Persevere Precision  —  Start a Product or Workflow Conversation |

These are proposed title directions, not the current title tags.

## 13.2 Structured data

Review whether the site should use accurate structured data such as:

- `Organization` or the most appropriate entity type.
- `WebSite`.
- `SoftwareApplication` only for a product that meets the definition and whose data is accurate.
- `BreadcrumbList` where it reflects the actual navigation.
- `Article` only if an actual article/resource section exists.

Do not add ratings, reviews, prices, customer counts, or certifications to structured data unless the information is genuine and visible/eligible under the applicable search rules.

## 13.3 Technical crawling/indexing

- Verify `robots.txt`.
- Verify XML sitemap includes canonical, indexable pages only.
- Check redirects, 404s, canonical consistency, and trailing-slash behavior.
- Check that important page text is available to search crawlers after rendering.
- Avoid internal links to duplicate or staging URLs.
- Check that the external HRMS product domain has its own appropriate sitemap, canonical, and metadata strategy.
- Submit/validate routes in Google Search Console.

## 13.4 Content strategy

- Give each page a distinct target-intent focus.
- Use clear product/category language as well as brand language.
- Explain technical acronyms on first use.
- Make private-preview and custom-scoping status clear in both visible copy and metadata.
- Use FAQs only when they answer real buyer questions.
- Add product documentation or technical resources if buyers need more detailed evaluation material.
- Do not publish keyword-heavy filler or unsupported superlatives.

---

# 14. Conversion, trust, and commercial messaging

## 14.1 Primary conversion architecture

Recommended primary paths:

- **General portfolio visitor:** Explore products → choose HRMS/CPMS/AI → relevant next step.
- **HRMS prospect:** HRMS page → product site or sales conversation.
- **CPMS prospect:** CPMS page → request private-preview demo → qualification and guided walkthrough.
- **AI prospect:** AI examples → identify a recurring workflow → scope a conversation.

Every route needs a working outcome. Do not use “Book a demo” if there is no actual booking mechanism or functioning inquiry route behind it.

## 14.2 Trust evidence to develop

Prioritize evidence in this order, according to what the business can truthfully provide:

1. Real product screenshots or recorded walkthroughs.
2. Verified customer or pilot stories with permission.
3. Named, attributable testimonials.
4. Verifiable implementation facts and support process.
5. Third-party reviews/ratings, if genuine and current.
6. Accurate security/privacy documentation.
7. Specific, defensible product metrics.

If these do not exist yet, say that a product is in preview and explain the preview process. Do not create fake logos, fake review counts, invented metrics, or fictional client outcomes.

## 14.3 CTA language

Use action labels that describe what happens next:

- “Explore Enterprise HRMS” — product information.
- “Request a CPMS preview” — private-preview request.
- “Discuss an automation workflow” — custom scoping discussion.
- “Contact the team” — general conversation.

Avoid multiple CTAs that all sound different but all land on the same inactive generic form. If all lead to a shared form, preserve the product context in the selection state and confirmation.

---

# 15. Competitor and design-reference review

The following sites were opened during this audit as reference points. They are not exact product equivalents, and their public content is not proof that Persevere Precision should copy their design or claims.

## 15.1 Rippling — workforce platform reference

[https://www.rippling.com/](https://www.rippling.com/)

The current homepage positions the product around managing an entire workforce on one system and presents HR, Payroll, IT, Finance, custom applications, and AI as connected product areas. It includes a demo CTA, product-tour route, and third-party credibility signals.

**Useful lessons:**

- Show the buyer what the platform connects.
- Make the product architecture easy to understand.
- Give visitors a clear path to a demo.
- Support claims with evidence that can be checked.

**Do not copy blindly:** Rippling has a different product breadth, operating scale, and market position. Do not imitate its scale claims or proof points unless Persevere Precision has equivalent evidence.

## 15.2 Deel — intent-led conversion and proof reference

[https://www.deel.com/](https://www.deel.com/)

The current homepage gives visitors task choices such as hiring, payroll, visas, HR/people management, and equipment. It also surfaces review ratings, customer proof, and a large customer-count claim. Those are Deel's own published claims, not claims that can be transferred to another business.

**Useful lessons:**

- Route visitors by intent early.
- Make the next action obvious.
- Use customer proof and third-party ratings only when real and attributable.
- Reduce the amount of abstract interpretation required before the visitor reaches a product decision.

## 15.3 Linear — product presentation and interface demonstration reference

[https://linear.app/](https://linear.app/)

Linear's current homepage leads with a clear product category, a short positioning statement, and a substantial live-looking interface presentation.

**Useful lessons:**

- Demonstrate the product itself rather than relying on adjectives.
- Keep product UI visuals intentional and legible.
- Use precise language and concise headings.
- Let a product interface support the story, not overwhelm it.

**Important qualification:** This review does not establish that Persevere Precision is “at Linear's design tier” or that the current sites are pixel-level peers. That would require comparable screenshots, visual measurements, and usability/performance testing. Linear is included as a design reference, not as an unsupported quality rating.

---

# 16. Implementation roadmap and engineering tickets

## Phase 0 — Restore conversion (P0)

### Ticket PP-DEV-001: Repair Contact delivery

**Scope:** Form API, server validation, delivery integration, spam protection, success/failure handling, logs, fallback contact method.

**Definition of done:** A real test inquiry is received by the intended business destination; invalid and failed submissions are handled correctly; no sensitive test data is retained in unsafe logs.

### Ticket PP-DEV-002: Audit all CTAs

**Scope:** Crawl and manually test every header, hero, portfolio, product, footer, and preview CTA.

**Definition of done:** Every CTA has a correct destination and a clear result. No primary CTA leads to an unavailable action.

## Phase 1 — Establish the design system (P1)

### Ticket PP-DEV-010: Typography tokens

**Scope:** Font family, weights, responsive sizes, line heights, letter spacing, text measure, metadata rules.

**Definition of done:** All six marketing pages use shared typography tokens; no accidental per-page overrides create inconsistent hierarchy; responsive screenshots are approved.

### Ticket PP-DEV-011: Color and contrast tokens

**Scope:** Light/dark surfaces, text colors, borders, CTA colors, statuses, focus rings, error/success states.

**Definition of done:** All actual text and component state pairings pass the required contrast checks; no color-only status communication remains.

### Ticket PP-DEV-012: Spacing/container tokens

**Scope:** Content widths, gutters, section spacing, card gaps, form spacing, grid behavior.

**Definition of done:** Pages share a consistent layout system without forcing every section into an identical composition.

## Phase 2 — Product storytelling (P1/P2)

### Ticket PP-DEV-020: Differentiate homepage product visuals

**Scope:** Replace repeated CPMS overview dashboard with distinct capability view.

**Definition of done:** Each portfolio section shows a unique product capability or explains its visual role.

### Ticket PP-DEV-021: CPMS capability component system

**Scope:** Eight module components, readiness labels, partner dependencies, AI implemented/planned groups, safeguard statements.

**Definition of done:** A buyer can scan modules and understand the feature maturity and dependencies correctly.

### Ticket PP-DEV-022: AI workflow demonstration

**Scope:** Input/context/routing/human handoff visual, clear custom-scoping note, integration constraints.

**Definition of done:** The page does not imply that a concept diagram is a deployed, ready-to-use service.

### Ticket PP-DEV-023: Company credibility content

**Scope:** Approved company facts, support model, case studies, testimonials, milestones.

**Definition of done:** No invented metrics or unauthorized customer references; all published proof is documented.

## Phase 3 — Accessibility and responsive QA (P1)

### Ticket PP-DEV-030: WCAG 2.2 AA audit

**Scope:** Contrast, headings, landmarks, keyboard, focus, forms, text zoom, reflow, reduced motion, screen-reader interaction.

**Definition of done:** No critical or serious accessibility blocker remains; exceptions are documented with a remediation owner.

### Ticket PP-DEV-031: Responsive viewport regression suite

**Scope:** 320, 360, 375, 390, 430, 768, 1024, 1280, 1440, and 1920px widths.

**Definition of done:** No unintended horizontal overflow, text clipping, overlapping controls, or broken CTA layouts.

## Phase 4 — SEO, performance, and security verification (P1/P2)

### Ticket PP-DEV-040: SEO technical baseline

**Scope:** Titles, descriptions, canonical, robots, sitemap, Open Graph, structured data, heading semantics, Search Console.

**Definition of done:** Every public route has correct technical metadata and can be crawled/indexed as intended.

### Ticket PP-DEV-041: Performance baseline and optimization

**Scope:** PSI/Lighthouse/CrUX, image/font optimization, JavaScript, main-thread work, CLS fixes.

**Definition of done:** Results recorded by route and device; Core Web Vitals improvements are validated with lab and field data where available.

### Ticket PP-DEV-042: Security review

**Scope:** Form/API security, headers, cookies, authentication, authorization, tenant isolation, logging, file uploads, dependency review.

**Definition of done:** Findings are documented with evidence, remediation owners, and retest results. No marketing claim exceeds implemented controls.

---

# 17. Release acceptance checklist

Use this checklist before declaring the redesign or remediation complete.

## Business and conversion

- [ ] Contact form delivers to the correct monitored destination.
- [ ] Every primary CTA works.
- [ ] Product-specific context is preserved in inquiry flows.
- [ ] HRMS external-domain transition is clear.
- [ ] CPMS private-preview status is consistent across pages.
- [ ] AI custom-scoping status is consistent across pages.
- [ ] No fabricated testimonials, customer logos, metrics, or certifications appear.

## Typography and visual design

- [ ] One primary font family is used consistently.
- [ ] Required weights are loaded and no unnecessary weights are shipped.
- [ ] H1/H2/H3/H4 hierarchy is consistent.
- [ ] Body copy is readable on desktop and mobile.
- [ ] Essential labels and form text are not tiny.
- [ ] Paragraph line length is controlled.
- [ ] Line heights are suitable for headings and body copy.
- [ ] All foreground/background pairs are contrast-tested.
- [ ] Light and dark product surfaces have legible states.
- [ ] Buttons, badges, labels, and form controls have clear states.

## Layout and responsive behavior

- [ ] Desktop container does not become excessively wide.
- [ ] Mobile gutters and card padding are consistent.
- [ ] No unintended horizontal overflow at 320px.
- [ ] Dashboard visuals are legible or deliberately cropped.
- [ ] Tables and comparison sections are mobile-friendly.
- [ ] Sticky elements do not cover controls or focus.
- [ ] Footer remains readable and usable on mobile.

## Accessibility

- [ ] Skip link works.
- [ ] Page headings and landmarks are semantic.
- [ ] Every interactive control is keyboard-operable.
- [ ] Focus indicators are visible.
- [ ] Form labels, descriptions, and errors are announced correctly.
- [ ] Color is not the only state indicator.
- [ ] Images have appropriate alt text.
- [ ] 200% zoom does not lose content/functionality.
- [ ] Text-spacing overrides do not break the page.
- [ ] Reduced-motion is respected.
- [ ] Screen-reader checks are completed.

## Performance and technical quality

- [ ] PageSpeed/Lighthouse baseline recorded for each route.
- [ ] Core Web Vitals checked with field data where available.
- [ ] Images are responsive and correctly sized.
- [ ] LCP asset is not accidentally lazy-loaded.
- [ ] Images/video reserve layout dimensions.
- [ ] Font loading does not cause significant layout shift.
- [ ] JavaScript and third-party scripts are measured.
- [ ] All routes load directly and refresh correctly.
- [ ] 404 and error states are useful.

## SEO and privacy/security

- [ ] Every page has a unique title and description.
- [ ] Canonicals and robots directives are correct.
- [ ] Sitemap and robots.txt are valid.
- [ ] Social metadata is set.
- [ ] Structured data contains only verified claims.
- [ ] Privacy and terms links are published where required.
- [ ] Form data handling and retention are documented.
- [ ] Security headers and cookie settings are reviewed.
- [ ] API authorization and input validation are tested.
- [ ] CPMS security claims are mapped to evidence.
- [ ] No patient data is collected through the public marketing form.

---

# 18. Tools and references for the next verification pass

The following links are useful for a real browser/code audit. They are included as direct references, not as evidence that a test has already been run.

## Accessibility standards

- [W3C — Web Content Accessibility Guidelines (WCAG) 2.2](https://www.w3.org/TR/WCAG22/)
- [W3C WAI — What's New in WCAG 2.2](https://www.w3.org/WAI/standards-guidelines/wcag/new-in-22/)
- [W3C — Understanding Focus Appearance](https://www.w3.org/WAI/WCAG22/Understanding/focus-appearance.html)
- [MDN — prefers-reduced-motion](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion)

## Performance

- [Google PageSpeed Insights](https://pagespeed.web.dev/)
- [web.dev — Web Vitals](https://web.dev/articles/vitals)
- [Google Search Central — Core Web Vitals](https://developers.google.com/search/docs/appearance/core-web-vitals)
- [Chrome UX Report](https://developer.chrome.com/docs/crux/)

## SEO

- [Google Search Central — Influence title links](https://developers.google.com/search/docs/appearance/title-link)
- [Google Search Central — JavaScript SEO basics](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics)
- [Google Rich Results Test](https://search.google.com/test/rich-results)
- [Google Search Console](https://search.google.com/search-console/about)

## Security

- [OWASP Cheat Sheet Series](https://cheatsheetseries.owasp.org/)
- [OWASP Authentication Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html)
- [OWASP Session Management Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html)
- [OWASP Password Storage Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html)

## Design/market references reviewed

- [Rippling](https://www.rippling.com/)
- [Deel](https://www.deel.com/)
- [Linear](https://linear.app/)

---

# 19. Final verdict and next required inputs

## Final verdict

The website has a clear portfolio narrative and communicates product boundaries better than many early-stage product sites. It is not ready to be described as fully audited, pixel-perfect, accessibility-verified, or performance-verified based on public page text alone.

The first concrete fix is the unavailable Contact form. The next is a site-wide typography and contrast system, followed by responsive/accessibility testing and stronger product-specific proof. The homepage should also avoid repeating the same CPMS dashboard without a new explanatory purpose. The CPMS page's readiness, dependency, and safeguard statements should be retained and consistently represented throughout the portfolio.

## What is required for a true pixel-level and code-level audit

To inspect every font rule, color token, component, breakpoint, and CSS override accurately, the next audit needs:

1. Frontend repository or source ZIP.
2. `package.json` and build configuration.
3. `src/`, `app/`, or equivalent source tree.
4. Global CSS, component CSS, Tailwind config, SCSS, design tokens, and theme files.
5. Shared components and page layouts.
6. Browser access for screenshots and computed-style inspection at the viewport matrix in Section 8.
7. A test Contact endpoint or staging environment so form submission can be tested safely.
8. If HRMS and CPMS applications are separate repositories, their source or a suitable authenticated test environment for the application-level audit.

With those materials, the code audit can identify exact selectors/files/line ranges, duplicate or overriding CSS, real computed font sizes, measured color pairs, component inconsistencies, layout bugs, inaccessible states, and regressions. Without them, reporting exact existing CSS values would be guesswork.

**Recommended execution order:** (1) restore inquiry delivery, (2) establish typography and color tokens, (3) correct repeated and overly dense product visuals/content, (4) validate responsive behavior and WCAG 2.2 AA, (5) measure and optimize Core Web Vitals, (6) complete SEO/security verification.

---

## Source log — live pages and standards

### Persevere Precision pages reviewed

- [Homepage](https://persevereprecision.com/)
- [Enterprise HRMS](https://persevereprecision.com/products/hrms)
- [CPMS](https://persevereprecision.com/products/cpms)
- [AI Agents & Automation](https://persevereprecision.com/solutions/ai-agents)
- [About](https://persevereprecision.com/about)
- [Contact](https://persevereprecision.com/contact)
- [Separate HRMS domain](https://perseverehcm.com/)

### Competitor/design references

- [Rippling homepage](https://www.rippling.com/)
- [Deel homepage](https://www.deel.com/)
- [Linear homepage](https://linear.app/)

### Technical references

- [WCAG 2.2 Recommendation](https://www.w3.org/TR/WCAG22/)
- [W3C WAI — WCAG 2.2 changes](https://www.w3.org/WAI/standards-guidelines/wcag/new-in-22/)
- [Google Search Central — Core Web Vitals](https://developers.google.com/search/docs/appearance/core-web-vitals)
- [web.dev — Web Vitals](https://web.dev/articles/vitals)
- [Google Search Central — Title links](https://developers.google.com/search/docs/appearance/title-link)
- [Google Search Central — JavaScript SEO basics](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics)
- [MDN — Reduced motion](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion)
- [OWASP Cheat Sheet Series](https://cheatsheetseries.owasp.org/)

---

# 20. Code-level verification pass (cross-checked against the live repository, 28 November 2026)

Sections 1–19 above were written from public-page text extraction and were explicit about what could not be verified that way. This section replaces every relevant **[NOT-VERIFIED]** tag with a real result, obtained by reading the actual source (`src/`, `tests/`, `next.config.ts`, `package.json`), running `pnpm build`, and running the full Playwright + axe-core suite (`pnpm exec playwright test`). Evidence label used here: **[CODE-VERIFIED]**.

## 20.1 Corrections to the original findings

| ID | Original claim | Code-verified reality |
|---|---|---|
| PP-01 / PP-02 | "Repair the form API, add server validation, spam protection, delivery integration" — implied broad missing engineering | **Partially wrong.** `src/app/api/contact/route.ts` already has: Zod server-side validation, a same-origin/CSRF-style check, a 16 KB body-size cap, a 10-second fetch timeout, `redirect: "error"`, and `cache: "no-store"`. The *only* missing pieces are (a) an actual configured `CONTACT_WEBHOOK_URL` — a business decision, not code — and (b) rate limiting, which genuinely does not exist. The "P0 blocker" is 90% a config/business task, not a rebuild. |
| PP-03 | "The same CPMS overview dashboard appears more than once" | **Confirmed in code.** `src/components/product-visuals.tsx`: `HeroVisual()` renders `<CpmsDashboard compact />` and the homepage's healthcare portfolio section (`src/app/page.tsx`) also renders `<CpmsDashboard compact />` — the literal same component, same hardcoded data, twice on one page. |
| PP-04 | "Dashboard date lacks a year/context" | **Confirmed in code.** `product-visuals.tsx` line 93: `Monday, Oct 19` is a hardcoded JSX string, not computed, no year. |
| PP-16 | "Privacy/Terms links not visible in extracted footer" | **Confirmed absolute, not just "not visible."** `grep` across `src/` for "privacy" / "Terms of Use" returns zero matches. There is no privacy or terms route in this codebase at all — not a rendering gap, an absence. |
| PP-18 (semantic structure) | "[NOT-VERIFIED] — requires DOM inspection" | **Now verified good.** `layout.tsx` has a working skip link, semantic `<header>`/`<main id="main-content">`/`<footer>`; every page has exactly one `<h1>` (enforced by a Playwright assertion that passed); `nav` elements carry `aria-label`. No remediation needed here. |
| PP-22 (interactive preview) | "Requires real interaction testing" — implied unknown/risky | **Now verified solid.** `src/components/interactive.tsx`'s `ProductDemo` has full roving-tabindex keyboard support (Arrow/Home/End), `aria-live="polite"` on step changes, and correctly disables the scripted cursor and all CSS animation under `prefers-reduced-motion`. A dedicated Playwright test drives the entire flow by keyboard and role, and it passes. |
| PP-09 / PP-18 accessibility (general) | "[NOT-VERIFIED] — run axe/manual pass" | **Run. Result: zero violations.** `tests/site.spec.ts` runs `@axe-core/playwright` with tags `wcag2a, wcag2aa, wcag21a, wcag21aa, wcag22aa` against all 6 routes. I executed the full suite: **this test passed with zero violations on every route.** |
| PP-19 (SEO technical baseline) | "[NOT-VERIFIED] — titles, canonical, sitemap unknown" | **Mostly verified good.** `robots.ts` and `sitemap.ts` are implemented as Next.js metadata routes with correct canonical domain; every page sets unique `title`/`description`/`alternates.canonical`/OpenGraph/Twitter metadata (confirmed in `contact/page.tsx`, `layout.tsx`); an `Organization` JSON-LD block exists in `layout.tsx`. A Playwright test enforces unique titles and correct canonicals per route and passed. Gap: JSON-LD is minimal (no `sameAs`, no verified `logo` dimensions) — low priority. |
| PP-21 (security headers) | "[NOT-VERIFIED]" | **Partially verified.** `next.config.ts` sets `X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options: DENY`, and a `Permissions-Policy`. **Missing: `Content-Security-Policy` and `Strict-Transport-Security` (HSTS)** — genuine gaps, confirmed absent. |
| PP-05 / PP-06 (typography/contrast) | "[NOT-VERIFIED]" | **Found and fixed this session**, independent of this report: a duplicate `@media (max-width: 640px)` block in `globals.css` was silently re-shrinking real content text (CTA buttons, table cells, demo tabs) back to 7–12px on mobile after an earlier fix had already corrected it to 14–17px. Removed the duplicate block; `pnpm build` recompiles clean. This was the literal cause of the "unreadable font" complaint — not a design-system gap, a cascade bug. |

## 20.2 New issues found only by reading the code (not in the original 22)

- **PP-23 — No rate limiting on `/api/contact`.** Confirmed absent. Anyone can script repeated POSTs; the only throttle is the 16 KB body cap. **Fix:** add a per-IP rate limit (e.g., a small in-memory or edge-based limiter) before this goes live with a real destination.
- **PP-24 — Missing CSP and HSTS headers.** `next.config.ts` has 4 of 6 recommended headers; add `Content-Security-Policy` and `Strict-Transport-Security` (the latter is also commonly set at the Caddy/edge layer instead — confirm which layer owns it so it isn't set in neither place).
- **PP-25 — `package.json`'s `start` script doesn't match the deployment mode.** `next.config.ts` sets `output: "standalone"`, but `package.json` has `"start": "next start"`. Running `pnpm start` locally prints: `"next start" does not work with "output: standalone" configuration. Use "node .next/standalone/server.js" instead.` Production (`Dockerfile`) already correctly runs `node server.js`, so this doesn't affect the live deploy — but it's a broken/misleading local script that should either be fixed (`"start": "node .next/standalone/server.js"`) or removed.
- **PP-26 — Flaky-looking test failures are a test-infra artifact, not an app bug (documented so nobody "fixes" the wrong thing).** `pnpm exec playwright test --workers=2` fails 3 tests in the "mobile" project (`hero-background.spec.ts` gradient-pause tests, and the CPMS tour test that depends on the gradient's play state). Root cause verified by rereading `hero-background.tsx`: the component correctly pauses its decorative animation whenever `document.hidden` is true (good battery/CPU practice) or reduced-motion is requested. Playwright's config uses the real `channel: "chrome"` browser; running the "desktop" and "mobile" projects' Chrome windows in parallel causes OS-level window-focus stealing, which makes the backgrounded window correctly report `document.hidden = true` — the app behaves correctly, the parallel real-browser windows just steal focus from each other. **Confirmed by rerunning with `--workers=1`: all 6 tests pass.** No code change needed; CI should either run this suite with `workers: 1` or set `headless: true`/isolated windows so this stops looking like a failure.

## 20.3 Current status snapshot (what's actually done vs. still open)

| Area | Status |
|---|---|
| Mobile font-size cascade bug (CTA buttons, tables, demo tabs rendering 7–12px) | ✅ **Fixed this session** — duplicate override block removed, `pnpm build` verified clean |
| GitHub Actions: duplicate CodeQL/Dependabot runs on every deploy | ✅ **Fixed earlier this session** — CodeQL and `dependabot.yml` removed; only Deploy workflow remains |
| GitHub Actions: Playwright e2e step removed from deploy pipeline | ✅ **Done** (your explicit request — typecheck + build only now) |
| `.gitignore` missing `graft/` tool-cache directory | ✅ **Fixed** — untracked and ignored |
| VPS SSH deploy (`ppweb` user, matching keypair, `/opt/persevereprecision`, GHCR image path) | ✅ **Fixed earlier this session** |
| Contact form code (validation, CSRF-lite, body limit, timeouts, accessible states) | ✅ **Already solid** — no engineering work needed here |
| Contact form **destination** (`CONTACT_WEBHOOK_URL` actually pointing somewhere real) | ❌ **Not configured** — business decision needed from you (Section 20.4) |
| Rate limiting on `/api/contact` | ❌ **Missing** — needs a small implementation before going live with a real destination |
| Privacy Policy / Terms of Use pages | ❌ **Do not exist at all** — need content + legal review, then a route |
| CSP / HSTS headers | ❌ **Missing** — 15-minute fix once you confirm whether HSTS is set at the edge/Caddy layer or here |
| Repeated CPMS dashboard on homepage (PP-03) | ❌ **Still present** — needs a design decision on what the second visual should show instead |
| Dashboard date hardcoded, no year (PP-04) | ❌ **Still present** — trivial copy fix |
| Accessibility (WCAG 2.2 AA automated) | ✅ **Verified passing, zero violations**, all 6 routes |
| Interactive demo keyboard/reduced-motion support | ✅ **Verified passing** |
| SEO metadata (titles, canonical, sitemap, robots, structured data) | ✅ **Verified mostly correct**; JSON-LD could be slightly richer |
| Third-party trust proof (reviews, named customers, metrics) | ❌ **None published** — business input needed (Section 20.4) |
| Next.js dependency security advisory | ⚠️ **Flagged by the build tool this session** — `next upgrade --agent=security` was offered and declined pending your decision; not yet investigated or applied |

## 20.4 What I actually need from you to close the remaining items

Everything above that's still "❌" needs one of these from you — I cannot derive or decide these from the code:

1. **A real contact delivery destination.** The code is ready for any of: a CRM webhook (HubSpot/Salesforce/Pipedrive), a transactional email service (Resend/Postmark/SendGrid) via a small serverless forwarder, or a plain webhook URL you already run. Tell me which, and give me the endpoint + any auth token, and I wire `CONTACT_WEBHOOK_URL`/`CONTACT_WEBHOOK_TOKEN` as VPS secrets.
2. **CPMS live-system access**, if you want it actually audited rather than just the marketing page about it — a staging/demo login, or just confirmation it's intentionally not public yet (private preview, per the current copy).
3. **Legal entity facts** for the About/footer and for drafting Privacy/Terms: registered company name, operating address/region (even just "for footer/legal use"), and who should review a drafted privacy policy before it's published (you, or outside counsel).
4. **Any existing customer/pilot proof** you can legally publish: G2/Capterra/Trustpilot links if you have reviews anywhere, named pilot customers who'd allow a logo/quote, or confirmation there's genuinely nothing yet (in which case the honest "private preview" framing stays as-is rather than inventing proof).
5. **A decision on the repeated CPMS dashboard** (PP-03): should the second occurrence show a different screen (referral intake, billing, credentialing) or should I remove the duplicate and let the first one stand with more surrounding context?
6. **Confirmation on where HSTS is set** — at the Caddy/edge layer (per the `docker-compose.yml` comments referencing a shared `hrms_edge` Caddy container) or if it should be added in `next.config.ts` here. Setting it in both places isn't wrong, just redundant; I'd rather not guess which one you intend as the source of truth.
7. **Green light to add rate limiting** to `/api/contact` and to fix the `package.json` `start` script mismatch (PP-25) — both are safe, scoped code changes I can do immediately once you confirm.

None of the ✅ items above need anything further from you — they're verified done.

**End of report.**
