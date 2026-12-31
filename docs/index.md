---
title: AI-Assisted Documentation Portfolio
slug: /
sidebar_position: 1
description: Tech writer portfolio showcasing AI workflow case studies, transparent evidence at each stage, and quality gates.
---

# AI-Assisted Documentation Portfolio

**Documentation at scale with AI:** transparent workflows, case studies with full evidence, and techniques that catch hallucinations before publish.

## Featured Case Studies

Real projects with every stage preserved — inputs, prompts, drafts, audits, decisions, and published pages.

### [UAX-2841: Applying a Remediation](/case-studies/uax-2841/)

An Unused Access feature documented end-to-end. Shows:
- **Draft generation** with AI-flagged gaps (`[VERIFY]`, `[SCREENSHOT]`)
- **Audit findings** compared to human pre-review notes
- **27 decision records** resolving VERIFY flags, terminology, structure
- **What changed** in the editing pass and why
- **What was excluded** and the reasoning

**Learn:** How to catch confident hallucinations, resolve open questions in writing, and keep editorial decisions reviewable.

### [Multi-Type Validation Architecture](/case-studies/validation-architecture/)

Designing a system where each doc type gets its own validator, not a one-size-fits-all.

- **Four validators:** API reference, MCP tools, LLM docs, user guides
- **Decision records** on staging, tagging, and CI gates
- **Why it matters:** Features choose only the doc types they need

---

## The Workflow

Each case study preserves evidence at four stages:

1. **Inputs** – Source material, ranked when conflicting, open questions marked
2. **Prompts** – Repeatable instructions with provenance (model, skills, inputs)
3. **Drafts** – AI output with flags (`[VERIFY]`, `[SCREENSHOT]`, `[UNRELEASED]`), plus audit checks
4. **Published** – Human-edited pages with decision records explaining every choice

This structure makes the process transparent, defensible, and repeatable.

---

## Why this approach

Documentation at scale with AI surfaces hard questions:
- **Hallucinations** – How do you catch confident but wrong claims?
- **Terminology** – How do you keep meanings consistent?
- **Structure** – How do you decide section order before writing starts?
- **Validation** – How do you check different doc types differently?

These case studies answer those questions with real examples, not theory. Every decision is recorded. Disagreements between AI output and human review are tracked. What failed is documented.

---

## Explore the full workflow

- **[All Case Studies](/case-studies/)** – Complete list with links to decisions and evidence
- **[AI Workflows & Skills](/projects/)** – The techniques, validators, and tools behind the cases
- **[Ridgeline Product Docs](/ridgeline/)** – The published documentation this portfolio is built from
