---
title: AI Workflows & Projects
slug: /projects/
sidebar_position: 2
description: Documentation validation skills, authoring tools, and the techniques used at each stage.
---

## AI Workflows & Projects

This portfolio demonstrates four complementary approaches to AI-assisted documentation:

## 1. Multi-Type Validation System

**Composable validators for specific documentation types** – not one-size-fits-all.

- **API Reference Validator** – Validates REST endpoint documentation
- **MCP Tool Reference Validator** – Validates Model Context Protocol tool definitions
- **LLM Docs Validator** – Validates documentation optimized for LLM ingestion
- **User Guide Validator** – Validates task-based guides and how-tos

Each validator:

- Auto-tags drafts with template frontmatter for CI gates
- Keeps drafts staged in `ai-workflow/drafts/` until promoted to `docs/`
- Validates only the doc type's specific requirements

**Learn more:** [Documentation validation system](/documentation-validation-system/)

## 2. The Doc Writer Skill

Multi-stage authoring with structured output and built-in flagging.

- **Templates by page type** – Feature overview, parent report, child report, workflow-methodology
- **Built-in flags** – `[VERIFY]`, `[SCREENSHOT]`, `[CHILD URL]` force the AI to report gaps instead of filling them
- **Glossary enforcement** – One meaning per term, banned words list
- **Audit checklist** – Required sections per genre

**What I learned:** `[VERIFY]` catches what the model reports as unknown, but not confident hallucinations. The fix: paired auditing with a human pre-review list.

## 3. The Doc Auditor Skill

Structured quality checks after draft generation, before publication.

- **Ranked, capped findings** – Top issues first, bounded output
- **Genre-specific requirements** – What each doc type must have
- **Before/after audits** – Compare initial audit against human-informed audit
- **Decision records** – Track which AI suggestions were kept vs. overruled and why

**What I learned:** Audits reveal structural issues more than factual ones. Editorial decisions matter more than fact-checking for this workflow.

## 4. Supporting Validators

Domain expertise validators for specialized content:

- **Unused Access Expert** – Subject matter knowledge base, section-numbered for citation
- **API Reference Validator** – REST endpoint validation rules
- **Documentation Input Validator** – PRD completeness checks before type-specific work
- **Stop Slop** – Removes AI writing patterns and fluff

---

## The Complete Pipeline

```plaintext
PRD/Source → Inputs stage (gather ranked sources, questions)
           ↓
       Prompts (write repeatable, reviewable instructions)
           ↓
Validators + Skills → Drafts (AI generation + flags + audit)
           ↓
     Human Review (edit, decide, record choices)
           ↓
       Published (commit to docs/, CI gates check)
           ↓
     GitHub Pages Deploy
```

## Evidence Preserved at Each Stage

- **`ai-workflow/inputs/`** – Source material, ranked hierarchies, questions
- **`ai-workflow/prompts/`** – Prompts with provenance (model, skills, inputs used)
- **`ai-workflow/drafts/`** – Generated drafts before promotion to `docs/`
- **`ai-workflow/audits/`** – Before-and-after audit reports
- **`ai-workflow/decisions/`** – Decision records explaining editorial choices
- **`ai-workflow/review/`** – Human review notes and approvals
- **`docs/`** – Final published pages

This structure makes the process transparent and repeatable.

---

## How to Use These Skills

Each skill is standalone and can be used independently or combined:

1. **Start with inputs validation** – Ensure your PRD is complete
2. **Choose your validators** – Use only the doc types you need
3. **Review the drafts** – Examine flagged sections
4. **Run the auditor** – Check structural completeness
5. **Decide and edit** – Record why you kept or changed AI output
6. **Publish** – CI gates ensure consistency

**Next:** See the [UAX-2841 case study](/case-studies/uax-2841/) for a complete worked example.
