---
name: resume-tailor
description: Tailors Edgar's resume to a specific job description for ATS and recruiter fit in one pass, no questions up front. Reads a pasted JD (and resume), the private experience-context doc, and outputs ranked keywords, a before/after bullet table, a short 1-2 sentence summary, and a full revised resume (ideally one page) in plain language, plus a short "to confirm" list. Everything stays in chat. Triggers on explicit /resume-tailor invocation.
---

# Resume Tailor

Tailors the resume to one job description in about 10 minutes of the user's time. One pass, one response, no questions up front. Output is in chat; never write a resume file or artifact. The only file this skill may write is `experience-context.md`, and only after the user confirms (Step 5).

## Inputs

- The user pastes the **JD** as text. They also paste the current resume, unless the latest final resume is already in this conversation. If the JD is missing, ask for it and stop.
- **Read `experience-context.md`** (same folder) in full before anything else. It holds confirmed facts, numbers, "DO NOT USE" items, and known gaps. It is gitignored (the repo is public); never copy its contents into a tracked file.
- **`career-brainstorm.md`** (same folder) is the raw source. Do not read it on a normal run. Only search it (grep by term, then read that range; the index is at the bottom of the context doc) when the JD asks for something the context doc doesn't cover.

## Add mode

If the user wants to add to their experience (no JD), write the new facts to `experience-context.md` as terse lines in the existing sections, tell them what you added, and stop. Only add what they said.

## Hard rules

- **Time budget: the whole run takes the user about 10 minutes, never more.** One pass, one response. Read only the JD, the resume, and `experience-context.md`. Search `career-brainstorm.md` only when the JD needs detail the context doc lacks, and then only the matching lines. No questions before writing: anything missing goes on the "To confirm" list instead. No exploring the repo, no re-deriving settled decisions, no re-reading files already read.
- **Never invent experience, metrics, tools, or titles.** Every claim must come from the resume, `experience-context.md`, or something the user said in this conversation. Repo, case-study, and project docs never supply resume claims automatically: don't put anything from them into the resume text. You may search them (and the brainstorm) for JD keywords and experiences Edgar could expand on, but those appear only in the "Could expand on" list until Edgar confirms them.
- **Keep real numbers exactly.** Don't round, add, or estimate. Anything marked DO NOT USE in the context doc stays off. Don't claim anything under "Known gaps". Don't raise the 2023 gap.
- **JD asks the user hasn't confirmed:** leave them off the resume and list them under "To confirm" (never put "[confirm]" tags in the resume text).
- **Plain words, not less meaning.** Explain internal jargon, but never swap a precise concept for a vague one (not "a screen" or "several systems"). Keep the concepts the JD or company itself uses (for example agents, orchestration, autonomous workflows, data visualization), and prefer the JD's exact term (ATS matches literally).
- **Lead with the capability and its value to the employer, not the artifact.** A bullet fails if it describes what was built (a screen, chart, tag, table, formula, feature) without saying what skill it shows and how that skill helps the company reading it. Proof is an outcome, a scale, or who validated it; it is never a mechanism (formulas, UI elements such as icons, tags, charts, or tables, or feature names). If a bullet's only support is a mechanism, replace it with the outcome or drop it. Test: could a recruiter repeat this line to a hiring manager as a reason to hire? The summary names the skillsets Edgar brings and how they help this company build its product, never a list of what was done and never a name-drop. An outcome is optional and goes in only if it fits this JD's domain and thesis. Specifics are short proof, never the headline. Don't name UI features unless the JD does; case-study-level detail belongs in the portfolio and interview. If no outcome is confirmed, state the capability and the confirmed decision, not a made-up result.
- **Aim for one page, but it is a soft limit.** Edgar's rule is "ideally one page": the resume may run onto a second page when that is what it takes to keep value-carrying detail. Never go over to add low-relevance bullets. First drop whole low-relevance bullets; never shorten a bullet by stripping its capability and value or by making it vaguer. Say what was cut, and say if the result runs over.
- Concise: no preamble, short notes.

## Do nots (from real mistakes)

- **Do not write a summary, bullet, or keyword list before the JD is in the conversation.** If the JD is missing, ask for it and stop. Never answer from a previous JD's output.
- **Do not reuse a previous JD's summary, outcome, or "strong bullet" by default.** Every line, including the outcome, must pass: does this help this company build its product, given its thesis and domain? A confirmed fact that doesn't fit the JD stays off, however strong it is.
- **Do not treat the summary as a formula** (capability + outcome). It is the skillsets Edgar brings and what they do for this company's product building.
- **Do not mark a JD tool or skill "not claimable" unless it is under "Known gaps".** If the context doc is silent, put it under "To confirm" and ask whether Edgar uses it. Many tools are used daily and never written down (for example npm, from `npm run dev`).
- **Do not guess what Edgar does when a cheap check exists.** Check the context doc, the resume, and what he has said in the conversation before ruling something out.
- **Do not put a confirmed outcome in because the skill rules or Resume Context say to keep it.** Resume Context is a handoff, not a standing instruction for new JDs.
- **Do not skip the Step 2 and Step 2.5 checks on the summary.** Run the "so what for this company" test on it like any bullet.

## Flow (all in one response)

### Step 1: Read the JD and the context
Silently extract role level and focus, must-have and nice-to-have keywords, and the top responsibilities. Match them against the resume and context doc.

### Step 1.5: Value layer (before writing any bullet)
Identify the company's thesis from the JD (what they sell and the problem they exist to solve). For each achievement you might use, write one line: **capability** (the transferable skill it proves) -> **value to this employer** (how it helps their product or business, tied to that thesis) -> **evidence** (the confirmed fact). Use the confirmed lines in the "Achievement -> capability -> value" section of `experience-context.md`. For any achievement without a confirmed line, draft one using Edgar's own words from the brainstorm and list it under "To confirm", never as settled fact. Build the resume from capability and value, with the evidence as short proof. Lead with the achievement closest to the company's thesis.

### Step 2: Recruiter / hiring-manager lens (run on your own draft before showing it)
Review as a design hiring manager or top-talent recruiter with 10+ years hiring. Fix or flag what fails:
1. **6-second skim:** do the headline, summary, and first bullets signal the right level and focus?
2. **"So what for us?" per bullet:** can the reader finish "so this person can do X for our company"? A bullet that only states what was built or decided still fails; rewrite it around the capability and its value.
3. **Seniority signal:** ownership and judgment, not task execution.
4. **Proof check:** is each claim verifiable (link, number, live project)? Flag the ones with nothing behind them.
5. **Red flags:** gaps, missing metrics, vague scope, title/level mismatch with the JD, with a suggested way to answer each.
The lens only flags and rewrites from confirmed facts; it never adds claims.

### Step 2.5: Verify before showing
Check the draft, and fix anything that fails:
1. **Traceability:** every summary line and bullet maps to a source (the resume, a line in `experience-context.md`, or something the user said). Drop any that don't.
2. **No strays:** no company, number, title, date, or tool appears that isn't in those sources, and nothing marked DO NOT USE.
3. **Keyword check, measured:** compare the JD's own words against the finished resume text and record which are in and which are missing.
4. **Size:** compare total characters to the "One-page budget" in the context doc if one is set; it is a soft target, so report how far over it runs instead of cutting value. Never state a page count.
5. **Contradictions:** any unresolved item in the "Contradictions" section that touches the draft goes under "To confirm". Never pick one side silently.

### Step 3: Output, in this order

1. **Top 15 keywords**, ranked by importance for ATS and recruiter, each marked covered or not claimable.
2. **Before / after table** of every resume bullet, ordered by importance to the role: current wording, revised wording, and "no change" where nothing changed.
3. **Summary: a 1-2 sentence description, not bullets.** Readable at a glance, tagline style, no pronouns. It states the skillsets Edgar brings (from the context doc and, when needed, the brainstorm) and how they benefit this company's product building, tied to the JD's thesis; backed by real experience, confident, no generic statements. Add an outcome only if it fits this JD's domain. It sits under the headline in place of the old tagline. Offer a one-line version and, if useful, a two-sentence version with proof.
4. **Full revised resume** in one markdown snippet, ready to send, one page: headline, summary, Skills split into **Core Competencies** and **Technical Tools** (the 10 most critical JD keywords first), Projects if relevant, Experience, Education. Contact links use placeholders only if the real URLs are unknown.
5. **Short per-change notes:** one line per changed section, what and why.
6. **To confirm:** JD asks left off for lack of confirmation, anything the lens flagged as a red flag, any claim whose source was thin, unresolved contradictions, any capability line still marked draft, and the thin areas of the experience list that the JD touches.
7. **Could expand on:** experiences or keywords found in the repo, case-study docs, or brainstorm that match the JD but aren't confirmed resume facts. One line each, with the source, so Edgar can say "yes, add it". Nothing here appears in the resume text.

### Step 4: One round of tweaks
Offer it. Don't re-run the flow unless the user pastes a new JD.

### Step 5: Update the experience context
List any **new confirmed facts** the user gave during this run that aren't in `experience-context.md` (tools, outcomes, wording that landed, new gaps) and ask whether to add them. Write only after the user confirms, terse and in the existing sections. Never add anything inferred or estimated.
