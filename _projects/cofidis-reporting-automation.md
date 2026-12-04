---
layout: project
title: Automated reporting framework
org: Cofidis, Bratislava
period: 2022 – 2023
role: Designed and built it alone
team: Solo, about 4 months
stack: [SAS, SAS macros, Linux shell, HTML email]
group: work
order: 1
summary: Replaced hand-run reports with self-rescheduling jobs, one shared job wrapper and automatic failure alerts.
card_summary: Self-rescheduling SAS jobs with automatic logging and failure alerts.
note: Described from memory. Names, servers and data in the diagrams are generic.
---

## The problem

Reports were started by hand through PuTTY sessions. When someone was away, reports were late,
and the people who used them never knew exactly when a new file would land in their folder.
When a job failed, nobody found out until someone asked where their report was. 
Old system was taking 8-12 hours to run all reports, and the team was spending a lot of time babysitting them.

## What I built

- **Two schedulers** that queue their own next run: a daily one that decides what to run from
  the weekday and the day of the month, and a month-end one that waits for the accounting
  close before running around 35 monthly reports. 
- **A job wrapper** that every report runs through. It gives each run an ID, captures its log
  and hands it to a parser.
- **A log parser** that records run time, memory, errors and warnings in an archive table and
  emails the team a high-priority alert when anything fails.
- **Standard delivery**: every report lands in its department folder and email in a fixed
  window, using shared export and email templates.

## How it works

### Scheduling

<pre class="mermaid">
flowchart TD
  subgraph DAILY["Daily scheduler, 06:00"]
    D0([Start]) --> D1[Queue tomorrow's run]
    D1 --> D2{Which day is it?}
    D2 -->|Every weekday| D3[Daily operational reports]
    D2 -->|Monday| D4[Weekly sales and partner reports]
    D2 -->|Friday| D5[Weekly payments report]
    D2 -->|5th, 7th or 17th of month| D6[Monthly portfolio and partner reports]
  end

  subgraph MONTHLY["Month-end scheduler"]
    M0([Start]) --> M1[(Accounting closing calendar)]
    M1 --> M2{Is today the closing date?}
    M2 -->|No| M3[Re-queue in 1 hour]
    M2 -->|Yes| M4[Run ~35 month-end reports]
    M4 --> M5[Queue first run of next month, 04:00]
  end

  D3 & D4 & D5 & D6 & M4 --> W[[Job wrapper]]
</pre>

### Running and monitoring a job

<pre class="mermaid">
sequenceDiagram
  autonumber
  participant S as Scheduler
  participant W as Job wrapper
  participant R as Report program
  participant U as Business users
  participant L as Log parser
  participant A as Log archive
  participant T as Reporting team

  S->>W: Invoke report by file path
  W->>W: Create timestamp, process ID and project ID
  W->>W: Redirect log to temp file
  W->>R: Run report
  R->>R: Query data, export CSV / XLSX to shared folder
  R->>U: Email with attachment or HTML summary
  W->>L: Pass finished log
  L->>L: Extract run time, memory, errors, warnings
  L->>A: Append run record, zip raw logs
  alt errors found
    L->>T: High-priority alert with run details
  end
</pre>

## Result

- Reports ran without anyone starting them, including month-end runs that depend on the closing date.
- Departments knew when to expect each report.
- Failures reached the team by email instead of being discovered late.
- The framework reduced the time of generating all reports from 8-12 hours to ~1.5 hours max, and freed a lot of time for the team.
