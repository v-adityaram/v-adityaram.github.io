# vaditya.in

Personal site of VSSV Aditya Ram: Applied AI engineer delivering enterprise conversational AI at TCS and operating independent products.

Live at https://vaditya.in (GitHub Pages, `CNAME` in this repo).

## Local repositioning draft ? 28 November 2026

This draft is local only. Do not push, deploy, modify live databases or run live assistant ingestion without the user's approval.

- `project-enterprise-ai.html` is the current enterprise flagship, including voice development, conceptual architecture, contribution boundaries and controlled WhatsApp rollout.
- `project-enterprise-work.html` covers incident-response and sales/service POCs and airport architecture.
- `project-telecom-assistant.html` retains the historical POC walkthrough and original diagram, with the subsequent MAF migration documented separately.
- `assets/VSSV_Aditya_Ram_Resume.pdf` and `.docx` are public-safe copies of the selected current resume. The legacy Resume filenames remain matching aliases for old links.
- Review evidence and the before/after comparison are outside the deployable repository in `.review/reposition-20261128/`.

## What's here

- `index.html` — compact introduction, selected work, about, skills, experience, contact. Detailed stack and credentials expand on demand.
- `projects.html` — all work: three featured pieces plus earlier systems.
- The homepage’s quiet “After hours” row and footer link to the live arcade at https://games.vaditya.in. `arcade-preview.html` remains a useful entry page for old bookmarks, with a link to the playable games. The independent `vaditya-arcade` app uses Cloudflare static assets and free SQLite-backed Durable Objects for multiplayer.
- `work-atlas.html` / `work-atlas.css` / `work-atlas.js` — interactive project map on a separate page. Project/filter state is shareable (`?project=paperbrief&filter=retrieval`) and supports Back/Forward. Small screens use a list; keyboard navigation is available throughout.
- `assets/Resume.pdf` / `assets/Resume.docx` — current resume downloads with TCS clients described by industry; other employer and project names are retained.
- `project-telecom-assistant.html` — case study for a telecom chat + real-time voice assistant built at TCS (client name and infrastructure withheld).
- `project-preview.js` — illustrative telecom walkthrough with synthetic examples. It makes no model calls, account lookups or microphone requests.
- `live-project-budget.html` — the Budget app, live at https://budget.vaditya.in (separate repo/Worker).
- `style.css` — the "Blueprint" design system: light and dark themes, IBM Plex + Bricolage Grotesque.
- `script.js` — theme toggle, mobile nav with Escape dismissal, scroll reveal, email-copy fallback and contact form (opens the visitor's mail app). Project navigation uses native links.
- `ask-widget.js` — the "Ask about Aditya" assistant widget; talks to a separate Cloudflare Worker at https://ask.vaditya.in (RAG over this site's content, Gemini with a Workers AI fallback).
- `assets/logo-mark.svg` — the VA mark (source of truth; the header inlines it and colours it with CSS). `favicon-light/dark.png`, `apple-touch-icon.png`, `logo-header-light/dark.png` and `logo-mark-light/dark.png` are renders of it.
- `assets/budget-preview.jpg` — the real local Budget UI rendered with isolated sample API responses, not a screenshot of a personal account. `assets/social-preview.png` is the 1200 × 630 branded sharing image. Each public page provides a canonical URL, Open Graph and Twitter card metadata.
- `secret-entry.js` / `secret-entry.css` — a small hidden door. It asks for a key and hands it to the assistant Worker; the destination is not in this repo. Leave it be.

No build step. Edit the HTML/CSS, push to `main`, GitHub Pages does the rest.

## Background motion

The shared CSS draws two faint contour surfaces and moves only their transforms. Screens up to 640px use one 360px surface. The dotted paper stays static, and there are no animation libraries, extra image requests, or JavaScript frame loops.

The header's pause button remembers the visitor's preference across pages. Reduced-motion and data-saver preferences keep the contours still; hidden tabs pause them. Without JavaScript, the original static dotted background remains. The two inlined control icons are from Phosphor Icons under the MIT license in `assets/phosphor-LICENSE.txt`.

## Updating the assistant's knowledge

The assistant uses the hand-written public corpus in `portfolio-assistant/src/content.ts` directly. The model selects supporting source IDs; the server accepts only known sources. Corpus and prompt changes require a separately approved Worker deployment and invalidate answer caches. Vector ingestion is optional and is not required for the current full-corpus answering path. Never ingest private resume-context or telemetry attachments.

## Search and performance (13 October 2026)

- The public pages are complete static HTML, readable before JavaScript runs. Scroll reveals progressively enhance content below the fold. Keep essential text out of JavaScript-only rendering.
- `sitemap.xml` lists the canonical portfolio pages. Add new public pages here and link them from an existing page. Omit query-string atlas states, the 404 page and the old arcade preview; the arcade has its own domain.
- `robots.txt` allows crawling and advertises the sitemap. The old arcade entry and 404 page intentionally remain `noindex`; do not remove every `noindex` indiscriminately.
- The homepage includes Person, ProfilePage and WebSite JSON-LD; inner pages include WebPage and BreadcrumbList JSON-LD matching their visible breadcrumbs. Keep biographical claims consistent with visible copy.
- Titles, descriptions, sharing cards, one H1 per page, image descriptions and reserved dimensions are retained. Internal homepage links use `/` to match the canonical URL.
- `404.html` provides working home, work and contact links, including when GitHub Pages serves it at a nested missing path. Local Python's default server does not automatically serve this custom error page.
- Budget and portrait images now use WebP: 75,334 bytes combined, down from 143,471 bytes (47.5% smaller). Original JPEGs remain as source assets. Social cards stay PNG for sharing compatibility.
- FAQ schema was deliberately omitted: [Google removed FAQ rich results in May 2026](https://developers.google.com/search/updates). Useful, original case studies and accurate markup matter more than adding unrelated schema. Backlinks must be earned; code cannot create a genuine Forbes endorsement.

After publishing, verify `https://vaditya.in/sitemap.xml` returns XML and a missing URL returns HTTP 404. In the verified `vaditya.in` Google Search Console property, submit `sitemap.xml` under Sitemaps, then inspect the homepage and case studies. Ownership verification needs the site's actual Search Console account or its verification token; it cannot be inferred from this repository. Check PageSpeed Insights on the deployed site and Search Console field data before claiming a load-time target. Sitemap submission does not guarantee indexing or rankings. See [Google's sitemap guide](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap).

Local validation: all seven HTML files passed local link, fragment, H1, description and image checks; all five sitemap URLs match their canonical tags. Browser checks passed for six pages at 1440, 390 and 320px with no horizontal overflow or uncaught JavaScript errors. JSON-LD parsed on all five indexable pages. The mobile projects page reported zero axe violations, menu Escape dismissal worked, all homepage reveal content remained visible with JavaScript disabled, and the custom 404 retained working assets and navigation at a simulated nested missing URL. These are local checks, not production speed or indexing measurements.

## AI provider decision (13 October 2026)

The current portfolio Worker uses `gemini-3.5-flash-lite` with Cloudflare's `@cf/meta/llama-3.3-70b-instruct-fp8-fast` fallback. Budget uses the same provider pattern plus a response schema, validation and user confirmation before applying actions. Its source records poorer results from smaller fallback models. Keep this tested path for Budget until a candidate passes the same amount/date/action checks; a free-model router can change the model behind a request.

| Service from the screenshots | Free access and setup | Recommendation |
| --- | --- | --- |
| [OpenRouter](https://openrouter.ai/pricing/) | Free plan currently lists 50 requests/day. Create a key in [API key settings](https://openrouter.ai/settings/keys) and select a model explicitly labelled free. Provider availability and limits still apply. | Best of these three for a small prototype or comparison. For Budget, evaluate a fixed model with structured output before considering production use. |
| [Bytez](https://bytez.com/api/pricing) | A $0 tier exists; obtain a key from [API Key](https://bytez.com/api/key). Model size and request limits depend on the plan. A free key does not make every listed commercial model free. The public pricing page does not establish a universal free token allowance. | Useful for model experiments; verify the chosen model's free eligibility, latency and limits in the account. |
| [NVIDIA NIM](https://docs.api.nvidia.com/nim/docs/product) | Join the developer program via [NVIDIA's API catalog](https://build.nvidia.com/explore/discover) for free prototyping APIs. NVIDIA describes developer access as testing, research and prototyping, with separate production licensing. | A development option, not the default free backend for real Budget users. |

For the existing implementation, [Gemini Flash-Lite](https://ai.google.dev/gemini-api/docs/pricing) already offers a free tier; published standard paid rates are $0.30 per million input tokens and $2.50 per million output tokens. An illustrative 1,000 calls at 2,000 input + 300 output tokens each would cost $1.35 in model tokens on that paid tier, excluding thinking, retries, tools and hosting. Actual prompts and usage vary. Google's pricing table distinguishes free-tier data use from paid-tier data use; assess that before sending personal budget records.

[Workers AI](https://developers.cloudflare.com/workers-ai/platform/pricing/) includes 10,000 neurons/day, shared across applicable usage; neurons are not tokens. Paid overage and other Cloudflare products are separate. Account plan, quotas and actual bills were not verified in this review.

The two GitHub screenshots show [FreeLLMAPI](https://github.com/tashfeenahmed/freellmapi) and [OmniRoute](https://github.com/diegosouzapw/OmniRoute). Both aggregate provider access using your credentials; their token headlines are not a new single-provider grant. FreeLLMAPI explicitly describes itself as personal experimentation only. They add hosting and maintenance that these two small Workers do not currently need.

No new AI provider, credentials, paid plan or production configuration was introduced by this SEO update. Keep API keys in Worker secrets, never in the static site or Git history.
