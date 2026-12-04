---
layout: project
title: Finance reporting in NetSuite
org: Frontier Scientific Solutions
period: 2026, placement
role: Built the reports and dashboards
team: Finance team
stack: [NetSuite, SuiteAnalytics, SuiteQL, FreeMarker]
group: work
order: 7
summary: Built the finance team's reports and dashboards in NetSuite, from budget vs actual by business unit to bank balances in their own currencies.
card_summary: Budget vs actual, multi-currency balances and KPI dashboards.
note: Built during my placement. No account names or figures are shown.
---

## What the team needed

Frontier's finance team needed reports and dashboards to see how the business was performing, including: views of budget vs actual by business unit, bank balances in each account's own currency, and a better dashboards in NetSuite. They also needed a purchase order PDF template.

## What I built

- Budget vs actual reporting by business unit, using SuiteAnalytics workbooks with date logic in SuiteQL.
- Bank balances shown in each account's own currency.
- Balance sheet and income statement by subsidiary.
- New dashboard portlets for the senior management.
- A purchase order PDF template in FreeMarker.

## How it fits together

<pre class="mermaid">
flowchart LR
  subgraph DATA["NetSuite data"]
    T[(Transactions and accounting lines)]
    B[(Budgets)]
    BU[Business unit dimension]
  end

  DATA --> W[SuiteAnalytics workbooks, SuiteQL and date logic]
  DATA --> FRB[Financial report builder]

  W --> R1[Budget vs actual by business unit]
  W --> R2[Bank balances in native currencies]
  W --> R4[KPI dashboard portlets]
  FRB --> R3[Balance sheet and income statement by subsidiary]

  T --> PO[Purchase order PDF template]
</pre>

## Result

- Reduced hours of time spent on looking for information, and improved visibility of the business for senior management.
