---
layout: project
title: How buying habits changed after COVID
org: NAY Electrodom, Bratislava
period: 2021, part-time contract
role: Analyst, discounted products
team: 15 people
stack: [R, Python, Power BI]
group: work
order: 4
summary: Compared 2019 and 2021 sales across Slovakia's largest electronics retailer to find out how customers' buying changed, with a focus on discounts and items bought together.
card_summary: 2019 vs 2021 sales analysis that fed into marketing campaigns.
note: Findings belong to the company. Only the general approach and a public example are shown.
---

## The question

How did customers' buying behaviour change in 2021 compared with pre-COVID 2019,
and what should marketing do about it?

## What I did

- Analysed discounted products across dozens of sales tables from store terminals around Slovakia.
- Looked for products bought together, to suggest bundles and paired discounts.
- Presented findings monthly to the project manager, a senior data scientist and company managers.
- Delivered Power BI dashboards on the cleaned data, with each insight documented in R for technical staff.

## How the analysis ran

<pre class="mermaid">
flowchart LR
  I1[(Sales data from store terminals, 2019 and 2021)] --> P[Clean and join dozens of tables]

  P --> A1[Discount analysis]
  P --> A2[Products bought together]
  P --> A3[Behaviour shift 2019 to 2021]

  A1 & A2 & A3 --> O1[Power BI dashboards]
  A1 & A2 & A3 --> O2[Documentation in R]

  O1 & O2 --> RV[Monthly review with managers]
  RV --> M[Marketing proposals]
  M --> C[Email and in-store campaigns]

  classDef mine fill:#FBF1DC,stroke:#D9A441,stroke-width:2px
  class A1 mine
</pre>
<p class="diagram-note">Highlighted: my main part of the analysis.</p>

## Result

- Customers who bought toasters often bought microwaves too, so pairing or discounting them together could lift sales of both.
- Proposals were picked up in the company's email and in-store campaigns.
- Out of 4 proposals, 2 were implemented in campaigns, and 2 others were considered for future campaigns.
