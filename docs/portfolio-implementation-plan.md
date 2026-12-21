# WeAIForge portfolio and website implementation plan

**Goal** — A prospective client can open the homepage, see something WeAIForge built, try it, understand the engineering decisions and start a conversation about a similar project. The site should also make clear that we work remotely worldwide and develop independent products.

**First milestone** — A local preview of one complete journey from the homepage to Customer Operations, through a working example, and into a project enquiry. Review this journey before applying the design to the other two projects.

## 1. Make the work easy to find

Keep the current W symbol, typography, orange accents and light and dark modes. Put **Our work** first in the navigation, followed by **Services**, **About**, **Insights** and **Work with us**. Link to Products from the introduction, About and footer. Promote Products into the main navigation when there is enough public information for visitors to explore.

On the homepage, keep the opening short. Pair **Explore our work** with **Discuss a project**. Bring the first project preview into view early, then show services, the remote working arrangement, product status and contact. Move detailed questions to the appropriate service or contact page.

| Destination | What visitors should find |
| --- | --- |
| `/` | Positioning, selected work with real interface previews, services and contact |
| `/work` | A visual index of completed independent projects. Lead with one large interactive example and two supporting previews once ready. |
| `/work/customer-operations` | An order enquiry moving through investigation, drafting and human approval |
| `/work/document-intelligence` | An invoice compared with a purchase order, with traceable discrepancies |
| `/work/knowledge-assistant` | A searchable policy library with citations and an example where the evidence is insufficient |
| `/services` | Three entry points for product engineering, integrations and AI workflows. Link each to an example and an engagement page. |
| `/forward-deployed-engineering` and `/ai-agents` | Keep existing URLs. Explain delivery, working arrangements and handover. Link directly to relevant projects. |
| `/about` | Why we work alongside teams, how remote collaboration works and how we develop our own products |
| `/products` | A short, factual status page. Until a description is approved, use the same content on About and the homepage with no invented roadmap, names or release dates. |
| `/insights` | Original engineering notes tied to the builds. Start with one substantive article and link to the project that illustrates it. |
| `/contact` | Project enquiry guidance, worldwide remote availability, direct email and optional Calendly |
| `/privacy` and `/terms` | Preserve the legal text and shared navigation. Flag corrections separately before publication. |

Build the destinations in stages. Only link to pages with useful content. Each preview should show an actual screen captured from the working build. Use a prominent order review workspace, a document comparison and a search result with an open citation. Avoid three interchangeable dashboard thumbnails.

## 2. Define what counts as our work

Use **Our work** as the section heading. Give each completed project a visible byline such as **Independent project by WeAIForge · Sample data**. Describe the functioning feature in the next sentence. Label any simulated component next to the interaction it affects.

Use the same project page structure throughout.

1. **Problem and authorship** — Who encounters the problem, what they need to decide and what WeAIForge built.
2. **Try it** — Open directly into a useful sample. Offer a suggested action, a second case that changes the outcome, and a reset button.
3. **How it works** — Show the actual data flow in an accessible diagram. Explain the implementation, technology choices, trade-offs and failure handling.
4. **What the example demonstrates** — Show observable behavior. Separate deployed functionality from any proposed production architecture, integrations or future AI work.
5. **Next step** — Link to a related service and **Discuss a similar project**. Pass only a known project identifier into contact. Keep sample data and visitor edits out of links and emails.

An independent build becomes eligible for the portfolio once it works, has a reviewable implementation and passes the acceptance criteria below. Reserve client names, testimonials and business results for approved evidence. Keep Jev out of the project descriptions unless actual use is confirmed. Treat the company’s unreleased products separately.

## 3. Build three distinct showcases

### A. Customer Operations — first milestone

**Starting point.** Reuse the working scenario, draft and approval logic in `src/components/OperationsShowcase.jsx`. Move the full interaction to its own project page. Replace the duplicate on the AI service page with a preview and direct link.

- Show the customer request, relevant shipping records and proposed action together. Let the visitor switch between late delivery, missing tracking and a refund request.
- Make the routing rules inspectable. Derive the route from the request type and available records. Let visitors remove or restore a delivery estimate and observe the decision change. Keep drafts clearly identified as templates.
- Show why a refund requires review. Preserve keyboard navigation, editable drafts, explicit approval and reset. Record state changes only in the current session.
- **Ready when** changing the evidence changes the recommendation, a refund always requires review, blank drafts cannot advance, and changes to the case, evidence or draft invalidate prior approval. No message or refund is sent.

### B. Document Intelligence — second milestone

**Visitor task.** Decide whether an invoice agrees with a purchase order and identify what needs review.

- Create original synthetic invoices and purchase orders covering a match, quantity discrepancy and missing reference. Use selectable text documents with known layouts for the first release.
- Parse the sample text into fields, normalize values and compare line items and totals using integer currency units. Let visitors select a discrepancy to highlight its source, correct a value and rerun the comparison.
- Show which fields came from the text and which values were calculated. Label the supported sample formats. Leave scans, OCR and visitor uploads outside the initial scope.
- **Ready when** the implementation extracts values from the supplied text, detects each discrepancy, recalculates after an edit and flags missing information. Reset restores the original sample. An invalid document cannot appear as a match.

### C. Enterprise Knowledge Assistant — third milestone

**Visitor task.** Find a policy answer and check the passage that supports it.

- Write a small fictional policy library with section headings and revision dates. Include overlapping terms, an outdated policy and a question the library cannot answer.
- Index the passages locally. Start with keyword ranking and source excerpts. Offer free-text search and sample questions. Show the document, section and highlighted passage for each result.
- Let visitors open sources in context and compare revisions. Explain the retrieval method. Describe model-generated answers only if that functionality is later implemented and evaluated.
- **Ready when** changing the query changes the results, citations open the right passage, superseded policies are visibly distinguished and an unsupported query produces an explicit no-evidence state.

**Initial technical scope.** These projects can run locally in the browser with synthetic data. Their value comes from working rules, parsing, search and review controls. Live AI inference would be a separate engineering decision involving a server endpoint, access limits, evaluation cases and operating costs.

## 4. Implementation sequence

| Phase | Work | Reviewable result |
| --- | --- | --- |
| 1. Foundation | Define routes, project metadata, shared page layout and reusable preview links. Update navigation and contact. | Visitors can navigate between the new work index, a project and contact on mobile and desktop. |
| 2. First complete project | Build Customer Operations, capture its preview and add it to the homepage. Write the first engineering note about how edits affect approval. | One complete journey using working software. Review the design, clarity and disclosure here. |
| 3. Portfolio expansion | Build Document Intelligence, then Knowledge Assistant. Give each a distinct interface, diagrams and original screenshots. | Three functional projects with their own shareable URLs and demonstrably different outcomes. |
| 4. Company pages | Complete Services, About, Products, Insights and Contact. Link each service to work and each project back to an appropriate service. | A visitor can explore the company through multiple paths without encountering empty pages. |
| 5. Review | Review copy, evidence, keyboard access, responsive layouts, page speed, metadata and existing links. | Local production preview, page inventory, screenshots and a short list of remaining publication decisions. |

## 5. Repository changes

- Keep React, Vite, static prerendering and the existing AWS clean URL convention. Use a shared route list for HTML entries, titles, descriptions, canonical URLs, prerendering and sitemap generation. Render `/work/customer-operations` into `dist/work/customer-operations.html`.
- Replace the two pathname checks in `src/App.jsx` with explicit route selection. Keep page layouts in `src/pages/`, project implementations in `src/projects/` and shared navigation in `src/components/PageShell.jsx` and `src/siteConfig.js`.
- Create a project registry for slug, title, authorship, summary, supported behavior, preview, related service and visibility. Feed both homepage and work index from it. Exclude unfinished work from public routes and the sitemap.
- Update `vite.config.js`, `src/entry-server.jsx` and `scripts/prerender.mjs` together. Ensure each URL has useful HTML before JavaScript runs. Load interactive code and sample documents only on the corresponding project page.
- Update `scripts/check-seo.mjs` and `infra/scripts/check-csp.mjs` to find HTML recursively. Both currently inspect only top-level files. Account for nested HTML and route definitions in `.github/workflows/site.yml` as well.
- Preserve incoming links including `/#demo`, `/ai-agents#demo`, `/#products`, `/#contact` and `/#book`. Handle both initial visits and same-page navigation. Keep the existing email, Calendly event, opt-in calendar loading and disabled-by-default form.

## 6. Acceptance checklist for implementation

- [ ] A visitor can reach a working project from the homepage in one click and contact WeAIForge from every project.
- [ ] Every featured screen matches the current build. Each project explains what was built, what is simulated, and what would need production work.
- [ ] Every demo has a successful path, a meaningful exception, reset and keyboard operation. No real customer data, credentials or external side effects are required.
- [ ] Check mobile and desktop layouts, keyboard focus, reduced motion, dark mode, text contrast and readable alternatives to diagrams.
- [ ] Compare homepage transfer size and loading behavior with the current preview. Inspect the network panel to confirm project bundles and the Calendly iframe stay off the initial homepage load.
- [ ] Build and prerender the site. Run the SEO and content security policy checks, inspect direct visits and refreshes on nested URLs, and check old anchors and shared links.
- [ ] Deliver a local review build and updated copy and screenshots. Publication is a separate step.

## 7. Decisions that can wait

The first milestone can proceed with the existing information. Add team biographies, client work, commercial packages and product details when approved. Before publication, resolve the existing privacy text that mentions both Vercel and AWS and describes external font requests. The current redesign serves the font locally.

After the three projects are complete, evaluate supply chain monitoring, agent coordination and business intelligence against the same criteria. Add another project only when it demonstrates a distinct capability visitors can try.
