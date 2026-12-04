---
layout: project
title: Moving the asset register into NetSuite
org: Frontier Scientific Solutions
period: 2026, placement
role: Ran the rollout and wrote the procedure
team: Director of Finance, Finance Analyst, Me
stack: [NetSuite Fixed Assets Management, CSV imports]
group: work
order: 6
summary: Moved the company's fixed assets into NetSuite in phases, with a tested import procedure that keeps historical values intact.
card_summary: Phased move of the asset register into NetSuite, Ireland then US.
note: Built during my placement. No asset or financial data is shown.
---

## The problem

The asset register lived outside NetSuite, so depreciation was tracked separately. 
Mistakes were made due to manual data entry, and the finance team had to reconcile the two systems each month. 
Assets that were already part-way through their life had to come in without losing their history.

## What I did

- Tested the whole process on one pilot asset before touching real data.
- Found that depreciation values come from depreciation history records, not the asset
  record, and that imports need at least two of them per asset.
- Wrote a two-track import procedure for existing and new assets.
- Rolled out Ireland first then created US template.

## Rollout

<pre class="mermaid">
flowchart LR
  P1[Pilot: one test asset] --> P2[All Ireland assets]
  P2 --> P3[US assets, reusing Ireland templates]
  P3 --> LIVE[Monthly depreciation runs in NetSuite]
</pre>

## Import procedure

<pre class="mermaid">
flowchart TD
  Q{Is the asset already part-way through its life?}
  Q -->|Yes| Y1[Import with server scripts OFF, keeps historical values]
  Y1 --> Y2[Import depreciation history, at least two records per asset]
  Y2 --> Y3[Rebuild missing value record via FAM diagnostics]
  Q -->|No, new asset| N1[Import with server scripts ON, value record created automatically]
  Y3 --> T[Test depreciation run]
  N1 --> T
  T --> OK[Approve for production]
</pre>

## Result

- Company assets fully digitised in NetSuite, with depreciation run inside the system.
- Detailed documentation and templates for the finance team to reuse for future assets.
