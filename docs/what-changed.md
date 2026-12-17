---
title: What changed
description: An AI workflow case study. Two technical docs pages were audited and rewritten with structured Claude Skills, then protected by automated checks. It covers what the AI caught that a human missed, and where it still needs a person.
---

## AI-Assisted Audit & Rewrite

**In one sentence:** a documentation workflow where AI audits and rewrites pages, automated checks keep the fixes in place, and a person decides what ships.

### About this case study

You do not need to know anything about Ridgeline to read this page. Ridgeline is a fictional cloud security product, invented for this portfolio so the work could be shown in public without using a real employer's content. The product details are not the point. The workflow is.

- **The problem:** documentation written by hand, or drafted by AI without checks, drifts. It gets inconsistent terms, broken links and quiet factual errors. A human reviewer reading page by page misses many of them.
- **What I built:** a repeatable process. Claude Skills (reusable, written instructions that make Claude check a page against fixed criteria) audit each page. The page is rewritten from the findings. Then automated gates run on every pull request, so the fixes cannot quietly regress.
- **What I tested:** whether the structured AI audit finds problems a plain human review does not. On two pages, a writer's review found 10 and 12 problems. The Skills found 14 and 22. The overlap was 7 and 1, so the two methods find different things.
- **What stays with a person:** the AI-assisted content review only comments on pull requests and never blocks a merge. Judgment calls on editorial problems stay with a human.
- **Skills shown:** designing an AI-assisted review process, measuring AI against a human baseline, and building the controls around AI output (CI gates, advisory versus blocking checks).

The sections below show the workflow, the biggest changes it produced, how the two methods compared, and the automated gates.

### How This Workflow Works

![Documentation workflow: Legacy Pages → Audit → Improved Pages → AI Drafting → Gates → Skills Evaluation](/img/workflow-diagram.svg)

**Stage 1, Audit.** Structured skills find problems that a human review might miss or catch differently.

1. **Audit** with structured skills (`ridgeline-doc-auditor`, `unused-access-expert`) — surface editorial and factual problems
2. **Compare** findings to writer-only audit — identify which problem classes the skills catch
3. **Rewrite** based on merged findings — implement fixes while maintaining voice
4. **Gate** with CI — catch regressions automatically via `.github/workflows/docs-ci.yml`
5. **Ship** — confident the pages are auditable and future changes won't break what we fixed

---

### What the Two Passes Caught Differently

**Stage 2, Compare.** Which kinds of problems the writer and the skills each caught, and where they differed.

| Page                 | Writer found | Skills found | Overlap |
| -------------------- | ------------ | ------------ | ------- |
| Unused Access report | 10           | 14           | 7       |
| About the Access tab | 12           | 22           | 1       |

The overlap collapsed on the second page. Its problems were mostly invisible when reading: broken anchors, a column named two different things across two pages, a factual error introduced in translation, inconsistent terminology. No amount of careful reading surfaces those. The first page's problems were editorial — dense paragraphs, confusing headings, missing structure — and there the two passes largely agreed.

---

### The Biggest Changes

**Stage 3, Rewrite.** The problems the audit found, and how the rewrite fixed them.

**A safety guarantee that was missing from both pages** (caught by both writer + skills). Access rights the activity logs cannot audit are classified **Undetermined**, and the product treats them as *used* — remediation never removes them. Both pages named the classification and neither explained that. For a security feature, a reader who reads **Undetermined** as "probably unused" draws the opposite conclusion from the truth. It now appears on both pages, as an admonition, in the same words.

**One page stopped depending on another** (writer caught this). The Access tab page linked out for four concepts — category, scope, JIT grants, inheritance. Rather than repointing links to pages now out of scope, I explained each concept in place. The page got longer and became self-sufficient. Deferring an explanation is only free when the target actually exists.

**Section order was confusing readers** (writer + skills both flagged). Both pages presented mechanism details before answering "what can I actually do?" The rewrite surfaces the "why" and "what" before the "how," so readers can decide whether the page is for them before diving into process.

**Terminology that changed a claim** (skills caught this). One page said rows sort by "unused access rights" when they sort by unused _grants_. A grant is a container holding many rights, so the two produce different orderings. This is exactly the distinction the glossary exists to hold. The skills audit found this terminology slip; the writer-only audit did not.

**Reference links that pointed nowhere** (skills-only flag). Five cross-page anchors resolved to headings that did not exist. All five are gone, replaced with live links or inline definitions. The skills audit caught these via automated link validation; the writer-only audit found only three of the five.

---

### CI Quality Gates

**Stage 4, Gate.** Automated checks catch countable problems, so mechanical errors don't reach production.

Every pull request runs through five blocking gates in `.github/workflows/docs-ci.yml`. Each gate catches a different class of problem:

#### Docusaurus build (npm script)

- Command: `npm run build`
- Parses all Markdown files in `docs/`
- Validates frontmatter (required fields: `title`, slug consistency)
- Builds static HTML and catches broken internal links via route validation
- Fails if any link references a page that doesn't exist or a heading anchor with no match
- Output: build logs in Actions; blocks merge if build fails

#### Vale prose linting (GitHub Action)

- Runs custom Vale rules in [`styles/Ridgeline/`](https://github.com/orlee-gillis/ridgeline-docs/blob/main/styles/Ridgeline/) (currently: `AccessGrant.yml` for terminology substitutions)
- Scans for banned terms using "access grant" instead of alternatives and enforcing "cloud platform" terminology
- Reports violations as inline GitHub PR comments with line numbers
- Fails if any error-level violations are found; warnings are reported but don't block
- Output: PR check status + inline comments; blocks merge if errors exist

#### Link validation (GitHub Action)

- Tool: Lychee link checker
- Offline validation: checks links in `docs/` and `README.md` against local filesystem (`static/` directory)
- Does not validate external URLs (runs offline)
- Catches broken relative links, malformed paths, case-sensitivity issues
- Output: detailed report in Actions; blocks merge if broken links found
- Complements Docusaurus (which catches route/anchor issues); catches filesystem-level problems

#### Markdown structure (GitHub Action)

- Tool: markdownlint
- Validates markdown syntax and structure:
  - No skipped heading levels (h2 → h4 without h3 fails)
  - No malformed tables, lists, code blocks
  - Consistent bullet point style and indentation
  - Proper use of blank lines between block elements
- Output: error report with file and line number; blocks merge on violations
- Enforces readability at the syntax level

#### AI-assisted content audit (Python script + Claude API)

- Script: `.github/scripts/review-docs.py`
- Runs on PRs with changes to `docs/` directory
- Uses Claude to review doc diffs: checks for unverified claims, missing context, inconsistencies with existing pages
- Produces a review comment on the PR with findings
- Does **not** block merge (`continue-on-error: true`) — advisory only
- Requires `ANTHROPIC_API_KEY` secret in GitHub Actions

The countable problems—links, terminology, syntax—are caught automatically. Editorial problems surface as review comments for human judgment.
