---
layout: project
title: Dashboard rebuild in SAP BusinessObjects
org: Cofidis, Bratislava
period: 2022 – 2023
role: Data master
team: Dozen senior colleagues across the office
stack: [SAP BO BI, SQL, SAS]
group: work
order: 2
summary: Cleaned up legacy reporting tables and built dozens of dashboards tailored to each department.
card_summary: Dozens of department dashboards on a cleaned-up data layer.
note: Diagram shows the general structure only. Source and department names are generic.
---

## The problem

Outdated reporting tables caused inaccurate dashboard data, while duplicate reports and cross-department mismatches across roughly a dozen reports consumed excessive time of our department.

## What I built

- Cleaned up the reporting tables the dashboards were built on and added new ones.
- Built dozens of dashboards in SAP BusinessObjects BI, each for a specific department's questions.
- New documentation based on group's data standards, so that future dashboards can be built on the same data layer.

## How it fits together

<pre class="mermaid">
flowchart LR
  subgraph SRC["Source data"]
    S1[(Contracts and loans)]
    S2[(Partners)]
    S3[(Payments and collections)]
  end

  SRC --> C[Clean-up and new reporting tables]
  C --> U[SAP BO BI data layer]

  subgraph DASH["Department dashboards"]
    R1[Risk]
    R2[Finance]
    R3[Controlling]
    R4[Marketing]
    R5[Sales]
  end

  U --> DASH
</pre>

## Result

- Dozens of new dashboards in use across departments.
- Reduced at least 10 hours of Excel work per week for different departments, and reduced time spent on cross-department report reconciliation.
