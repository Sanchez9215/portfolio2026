# Intros — documentation patterns

Source: 5 captures in `../systems/` (Carbon, Cloudscape, Fluent 2, PatternFly, Atlassian). **N = 5.** Covers: getting-started pages, section/hub intros, and the opening of foundation and component pages.

**Coverage caveat:** the captures sampled few home, about, or "what is this system" pages. The most important intro — how a system introduces itself and its principles — is **under-sampled**. Everything below on getting-started and page openings is solid; system-level philosophy intros are not.

Format: **pattern** · n of 5 · why it helps · overkill when.

## A. Opening of a page

| Pattern | n | Why | Overkill when |
|---|---|---|---|
| Title followed by a one-line definition | 4/5 explicit (Cloudscape, Fluent, PF, Atlassian); Carbon opens with badge + demo + overview | Reader confirms they're on the right page in seconds | — |
| Definition names the neighbor ("use X instead for Y") | 1–2/5 (Fluent strongest, PF "X vs Y" sections) | Prevents wrong-component picks | Few similar components |
| Freshness/status in the header (status badge, last-updated, publish date, "preview"/early-access notice) | 5/5 in some form | Trust signal, honest maturity | — |
| Link row to design file / source / live demo near the top | 3/5 (Cloudscape three buttons, Fluent resources, PF links to sub-pages) | Fast route out to the artifact | — |
| Fixed tab set per component (Carbon 4, Atlassian 4, PF 6 sub-pages) | 3/5 (Cloudscape tabs in the UI) | Predictable shell splits learning, API, history | Few components |
| Live demo before any prose | 2/5 (Carbon with theme/variant selectors, Fluent with open-in-sandbox) | Shows the thing first | Components that are context-dependent |
| Hero banner (light + dark) for foundations | 1–2/5 (Atlassian, Fluent hero image) | Sets visual tone | Plain-docs style |
| Benefit framing in a foundation's intro | 2/5 (Atlassian spacing; Cloudscape "why" before principles) | Reader learns why it matters | — |

## B. Getting started

| Pattern | n | Why | Overkill when |
|---|---|---|---|
| Split by audience/role (design, develop, content, AI) | 5/5 | Each reader skips what isn't theirs | Single-role audience |
| Develop page repeats one identical step block per platform | 1/5 (Fluent) | Predictable | One platform |
| Branch by reader situation (employee / community / legacy-version) | 1/5 (PF) — outlier | Avoids dead ends | Internal-only docs |
| Dedicated AI/agent onboarding (MCP, CLI, repo instruction file) | 4/5 (Atlassian "With AI", Carbon MCP, PF MCP, Cloudscape AI tools; Fluent none) | AI is a first-class reader | No AI workflow in the system |
| Steps ordered: requirements → install → set up → use → next | 3/5 (Fluent, PF, Atlassian) | Linear success path | — |
| Candid "in progress" notes on thin pages | 2/5 (Carbon explicit, Atlassian early-access) | Honest about maturity | — |

## C. Section/hub intros (nav landing pages)

| Pattern | n | Why | Overkill when |
|---|---|---|---|
| Hub is cards, each a title + one-line summary, no instruction | 2/5 observed (Atlassian hubs, content landing of five cards; Fluent component index with intro + search/filter grid) | Quick routing | Small sections |
| Components grouped by job-to-be-done rather than A–Z | 1/5 (Atlassian ~14 groups); Cloudscape/Carbon/PF/Fluent use flat A–Z | Easier to find by intent | Fewer than ~20 components |
| Searchable/filterable preview grid for components | 1/5 (Fluent) | Visual scanning | — |
| Task-named patterns rather than element-named | 2/5 (Carbon, Cloudscape resource lifecycle) | Matches how work is done | — |

## D. Gaps and opportunities

- **System-level intro** (what this is, principles, who it's for, how to use the docs): not captured; follow-up read of five home/about pages needed before claiming a pattern.
- **Intro that shows a real product moment** (a live XOPS experience as the first thing) was not seen in any system.
- **Status that is verifiable** (Atlassian defines phases by version semantics) appears once; most use unexplained badges.
- **Agent-readable intros** — Cloudscape's markdown twin per page plus llms.txt — is the only machine-readable page surface found.

## E. Does not transfer to B2B data-heavy

Consumer-leaning hero imagery and delight framing (Fluent), employee-only branching (PF, Atlassian internal resources), IBM sibling-site header (Carbon).
