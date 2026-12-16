---
title: Ridgeline documentation
slug: /
sidebar_position: 10
description: Customer documentation for Ridgeline, produced and published by an AI-automated documentation pipeline.
---

Welcome to the Ridgeline documentation site.

Ridgeline is a fictional security product. This site is a work example of an AI-automated documentation project. AI skills draft and audit the pages, CI quality gates check them, people review and approve every change, and the site deploys automatically to GitHub Pages.

## How this site is built

The pipeline runs on docs-as-code: every page is a Markdown file in the `docs/` folder of the [ridgeline-docs repository](https://github.com/orlee-gillis/ridgeline-docs). Changes ship through pull requests. CI builds the site on every pull request and blocks merges that would break it. Merging to `main` deploys the site automatically.

## The AI-assisted workflow

The Ridgeline Unused Access documentation is produced through an AI-assisted authoring workflow with human review and approval. The `ai-workflow/` folder in the repository preserves the evidence: feature inputs, prompt templates, flagged AI drafts, audits and finished pages, committed separately so the diffs show where people reviewed and changed the AI's work.
