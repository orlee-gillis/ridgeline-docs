---
title: Case Studies
sidebar_position: 2
description: AI-assisted documentation workflows with full evidence preserved at each stage.
---

# Case Studies

Each case study shows a real project from start to finish, with inputs, prompts, drafts, audits, decisions, and published pages preserved in the repository.

## Featured

### [UAX-2841: Applying a Remediation](/case-studies/uax-2841/)

**Three pages documented for the Unused Access feature.** Shows the full workflow:

- **Pages:** feature overview, task walkthrough, permissions reference
- **Drafts generated** with AI, flagged for gaps and hallucinations
- **27 VERIFY flags resolved** – from "what does this mean?" to final text
- **3 audit reports** comparing AI audit vs. human pre-review
- **Decision records** explaining every structural change and term choice
- **Evidence:** decision records, before/after audits, review notes, published pages

**What you'll learn:**
- How to flag gaps (`[VERIFY]`, `[SCREENSHOT]`) instead of letting the model fill them
- Which AI output is confident hallucination vs. genuine model timidity
- How to resolve open questions through writing, not guessing
- When to overrule AI suggestions and how to record why

---

### [Multi-Type Validation Architecture](/case-studies/validation-architecture/)

**Designing a system where features choose which documentation types they need.**

- **Four validators:** API reference, MCP tools, LLM docs, user guides
- **Staging system:** Drafts live in `ai-workflow/drafts/` until promoted to `docs/`
- **Auto-tagging:** Validators tag drafts with CI gate requirements
- **Decision record:** Why this architecture, what alternatives were rejected

**What you'll learn:**
- How to build composable validators instead of one-size-fits-all
- The difference between authoring tools (pre-publication) and CI gates (post-publication)
- How staging prevents accidental publication
- When a feature doesn't need all documentation types

---

## Supporting Decisions

Recorded in `ai-workflow/decisions/`:

- **Session 24 rubric disagreements** – When the auditor skill disagreed with the rubric on what made a good section
- **Vale alert levels** – Configuring a style checker for different doc types
- **Terminology and scope rules** – How one documentation decision cascades across five files

---

## How to Read a Case Study

Each case study includes:

1. **Summary** – What was documented and why it matters
2. **Workflow stages** – The four-stage process from start to published
3. **Evidence links** – Where to find inputs, prompts, drafts, audits, decisions
4. **What was learned** – Specific techniques that work, what failed, what was surprising
5. **Decision records** – Every editorial choice with reasoning

The goal: show that documentation isn't just the final published page. The *process* is the portfolio — how you catch problems, record decisions, and involve humans at the right moments.

---

## Why case studies instead of abstract process

It's easy to describe a workflow. It's harder to show that it actually catches hallucinations and produces consistent pages. These case studies have the receipts: the prompts that generated each draft, the flags the model raised, the gaps a human caught, and the final edited pages.

**Next step:** Read [UAX-2841: Applying a Remediation](/case-studies/uax-2841/) for the full example.
