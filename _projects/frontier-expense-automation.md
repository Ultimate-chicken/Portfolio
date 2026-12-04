---
layout: project
title: One-click expense imports into NetSuite
org: Frontier Scientific Solutions
period: 2026, placement
role: Built it end to end
team: Financial Analyst, me
stack: [Excel VBA, Python, NetSuite, SAP Concur]
group: work
order: 5
summary: Turned a manual expense import into a one-click process, including data that arrives as XML by email.
card_summary: Concur and emailed XML data into NetSuite with one click.
note: Built during my placement. Diagrams use generic names and no company data.
---

## The problem

Expense data had to be copied from SAP Concur into NetSuite's journal format by hand.
Some data arrived by email as XML, which made it slower and easier to get wrong.

## What I built

- An Excel VBA macro that reshapes Concur exports into NetSuite journal format,
  with a balancing row for each employee.
- A Python script that reads the emailed XML, cleans it and writes a readable file.
- A batch file so the XML route runs with one click.

## How it works

<pre class="mermaid">
flowchart LR
  subgraph R1["Route 1: expense reports"]
    C1[SAP Concur export] --> V1[Excel VBA macro]
    V1 --> V2[Reshape into journal format, balancing row per employee]
  end

  subgraph R2["Route 2: emailed XML data"]
    X1[XML file received by email] --> P1[Python script: parse, clean, transform]
  end

  BAT[[One-click batch file]] --> P1

  V2 --> CSV[NetSuite-ready import file]
  P1 --> CSV
  CSV --> NS[(NetSuite import)]
</pre>

## Result

- Saved hours of manual work each week, and reduced errors in the journal import.
- Fewer manual steps and fewer chances for typing errors.
