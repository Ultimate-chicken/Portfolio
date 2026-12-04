---
layout: project
title: Third-party database migration
org: Cofidis, Bratislava
period: 2022, about 2 months
role: Co-led with a colleague
team: 2, with about a dozen senior colleagues across the group
stack: [SAS, XML, Microsoft SQL Server, Oracle]
group: work
order: 3
summary: Turned XML exports from an external Microsoft SQL Server database into tens of thousands of client records in the bank's own Oracle database, formatted to group standards.
card_summary: Tens of thousands of records moved from XML to Oracle in two months.
note: Client data and system details are confidential, so this page describes the process only.
---

## The problem

Client data sat in a third-party Microsoft SQL Server database. It reached us as XML exports,
and it had to end up in the bank's internal Oracle database, in the format the group uses,
within a short deadline.

## What I did

- Built the pipeline in SAS with a colleague, starting from scratch.
- Read the XML exports into SAS and flattened their nested structure into tables.
- Mapped the source fields to the group's data standards and reformatted the data to match.
- Worked with about a dozen senior colleagues across the group on requirements.
- Validated by senior stakeholders at group headquarters in France against the transformed data and group data quality standards, covering tens of thousands of records across multiple datasets.

## How it worked

<pre class="mermaid">
flowchart LR
  A[(Third-party database: Microsoft SQL Server)] -->|Export| X[/XML files/]
  X -->|Read into SAS| ETL

  subgraph ETL["Transformation in SAS"]
    E1[Parse XML and flatten nested records into tables] --> E2[Map fields to group data standards]
    E2 --> E3[Cleanse and reformat]
    E3 --> E4[Validate]
  end

  ETL -->|Load| B[(Internal Oracle database)]
  K[Senior stakeholders across the group] -.->|Requirements and sign-off| ETL
</pre>

## Result

- Tens of thousands of records moved from XML into Oracle in about two months.
- Evolving group-wide data quality standards, combined with a tight deadline, made the project highly demanding and required the majority of my capacity during that period.