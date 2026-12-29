---
title: "How to Build a One-Page Project Dashboard, Explained With a Society Diwali Mela"
description: "Twelve voice notes, and nobody knows if the mela is ready. Learn what goes on a one-page dashboard, agree the colour rules before you need them, read trends, play fit it on one page, practise for the PMP, and take the free Excel one-page dashboard."
section: everyday
number: "06"
stage: everyday
topic: "One-page project dashboard"
permalink: /everyday/everyday-06/
image: /everyday/everyday-06/images/cover-illustration.png
image_alt: "Illustration: the society secretary holds a phone with twelve unread messages and asks: is everything ready? The Project Manager points to a one-page board with five rows and a colour for each, stalls green, food amber, lights red, sound green and money amber, and says: one page, same shape, every week. Below are four labels: Rules, Numbers, Trend and Decision."
---
Your housing society is holding its Diwali mela on Saturday. Five volunteers each run one part: the stalls, the food, the lights, the sound and the money.

Every evening, the society secretary asks the same question: "Is everything ready?" Every evening, the answers arrive as long voice notes, forwarded messages and phone calls. Each one is different. Some say "almost", some say "fine", and one says "the cook may be late, or maybe not".

Everyone is working hard. Everyone is answering. And still nobody knows whether the mela is ready.

On Wednesday, you put one sheet on the notice board: five rows, one colour each, and one line saying what is needed. Lights are red: ₹8,000 more by Thursday. The committee approves it in two minutes.

The secretary did not need more information. They needed **the same information, in the same shape, on one page.** On IT projects, that page is a **project dashboard.**

## 1. Is Everything Ready for Saturday?

{% include diagrams/dash-mela.html %}

Look at what changed. Nobody worked harder on Wednesday. The answers were turned into the same five rows, with an agreed colour and one clear request. The committee did not have to read anything else to act.

## 2. A Dashboard Is Not a Status Report

The [status report]({{ '/toolkit/run-02/' | relative_url }}) in the PM Toolkit tells the story of one week. A dashboard does a different job.

{% include diagrams/dash-vs.html %}

A dashboard earns trust by being boring: the same layout, the same measures and the same rules, every time. When the layout never changes, readers learn where to look, and a change of colour jumps out.

## 3. What Goes on One Page

Here is a one-page dashboard for a real kind of IT project: a new HR management system (HRMS) rolling out to 12 offices, a month before UAT ends.

{% include diagrams/dash-mock.html %}

Notice what is not there: no task list, no defect list, no meeting notes. Each of those exists, in the plan, the defect tracker and the RAID log. The dashboard points to them only when something needs attention.

## 4. Agree the Colour Rules Before You Need Them

The most common argument about a dashboard is about a colour. "Is it really amber?" The way to avoid it is to agree the rules with the sponsor at the start, when nothing is red yet.

| Measure | What we measure | Green | Amber | Red |
|---|---|---|---|---|
| **Schedule** | Largest slip of an open milestone | Up to 5 working days | 6 to 10 working days | More than 10 working days |
| **Cost** | Forecast at completion against the approved budget | Up to 5% over | 5% to 10% over | More than 10% over |
| **Scope** | Change requests waiting for a decision | 0 or 1 | 2 or 3 | 4 or more |
| **Quality** | Open critical defects | Up to 2 | 3 to 5 | More than 5 |
| **Risks** | Open high risks | 0 or 1 | 2 or 3 | 4 or more |
| **Overall** | The worst of the five | All green | Any amber | Any red |

These numbers are an example. Agree your own, write them in your [communication plan]({{ '/toolkit/start-02/' | relative_url }}), and change them only with the sponsor's agreement.

> **Project Manager's perspective:**
>
> Agreed rules protect you. When the numbers say red, you are not choosing to give bad news: you are following the rules the sponsor approved. And if you ever want to show a better colour than the rules give, write down why, on the page itself.

## 5. Colour Shows Where You Are. Trend Shows Where You Are Going.

A colour on its own hides the most useful information: is it getting better or worse? A small arrow next to each colour, compared with last time, answers that.

{% include diagrams/dash-trend.html %}

The cost numbers behind the arrows often come from earned value: when the forecast at completion grows a little every week, the arrow points down long before the colour changes.

## 6. Your Turn: Fit It on One Page

The hardest part of a dashboard is not what to add. It is what to leave off.

{% include diagrams/dash-game.html %}

Notice the pattern. Everything on the page answers a question the committee asks: are we on track, what will it cost, what could go wrong, and what do you need from us? Everything you left off is useful, to someone else, somewhere else.

## 7. Same Numbers, Three Readers

A team, a sponsor and a steering committee all need to see progress, but not the same view of it.

{% include diagrams/dash-readers.html %}

{% include diagrams/dash-download.html %}

## 8. Real Projects, Real Dashboards

Every IT project has a measure that matters more than the others. Here are six typical projects, and what experienced Project Managers put first.

| Project | The measure that matters most | What experienced Project Managers do |
|---|---|---|
| **ERP system moved to the cloud** | Cut-over readiness: data migration rehearsals passed | Show each rehearsal's result, and the date of the next one |
| **HR management system (HRMS)** | Payroll defects, and parallel-run results | Show critical defects with a trend, not the full list |
| **Learning platform (LMS)** | Courses ready, and users trained, by office | Show progress by office, so the lagging one stands out |
| **Mobile health app** | App store approval, and crash-free sessions after launch | Add the store review dates as milestones |
| **Online examination system** | Exam centres ready, and load test results | A daily dashboard in the last two weeks before the exam |
| **Marketplace for local sellers** | Sellers onboarded, and payment success rate | Show the business numbers next to the project numbers |

In every row, the dashboard shows the few numbers that decide success, and keeps the rest one click away.

## 9. Where the Project Manager Fits

The dashboard is the Project Manager's most visible product. Many senior people will judge the project, and you, by this one page.

- **Agree the measures and the rules first.** With the sponsor, at the start, in the communication plan.
- **Use one source of truth.** The dashboard's numbers come from the same plan, tracker and [RAID log]({{ '/toolkit/run-01/' | relative_url }}) the team uses. Never keep a separate "management" version.
- **Keep the shape the same.** Change the layout only between phases, and tell readers what changed.
- **Show trends.** Keep last time's colours, and show the arrow.
- **Put the decision at the top.** If you need nothing, say so. If you need something, say what, from whom and by when.
- **Never paint it green.** A dashboard that is always green is not read. One honest amber builds more trust than ten comfortable greens.

When a red needs action that the sponsor alone cannot take, it becomes an [escalation]({{ '/everyday/everyday-05/' | relative_url }}).

## 10. PMP Corner

Dashboards appear in PMP questions about communications, monitoring and agile teams. Here is your small dictionary.

| On this page | In PMP language |
|---|---|
| Raw numbers: hours, defects, dates | **Work performance data** |
| Numbers compared with the plan | **Work performance information** |
| The dashboard, or the status report | **Work performance reports** |
| A big board everyone can see | **Information radiator**, or **big visible chart** |
| Red, amber and green | **RAG status** |
| Agreed limits for each colour | **Thresholds**, or **variance thresholds** |
| Who gets which report, when and how | **Communications management plan** |
| Comparing plan and actual | **Variance analysis** |
| Looking at the direction over time | **Trend analysis** |
| Forecast at completion | **Estimate at completion (EAC)** |

**The trap:** when the numbers are bad, the exam's best answer is never to hide them, delay the report or change the colour. It is to **report honestly, with the cause and a recovery plan**, using the agreed format. Transparency is part of the PMI Code of Ethics.

{% include diagrams/dash-exam.html %}

## 11. What Goes Wrong on Real Projects

| What goes wrong | What it looks like | What experienced Project Managers do |
|---|---|---|
| Too much on the page | Three pages, small font, nobody reads it | Six blocks, one page, the same every time |
| Colours without rules | Every amber starts an argument | Agree the thresholds at the start |
| Always green | Then red, suddenly, a month before go-live | Report early ambers, with trends |
| Colours without numbers | "Amber" with no reason | A word, a number and a trend for every colour |
| Two versions of the truth | The team's tool and the dashboard disagree | One source of truth for all numbers |
| No decision asked | The committee reads it and moves on | Put the decision, owner and date at the top |
| Colour only | Readers who cannot tell red from green see nothing | Always write the colour as a word too |

> **Project Manager's perspective:**
>
> Before you send the dashboard, give it the five-second test. Show it to someone for five seconds, then take it away. Can they tell you the overall colour, and what you need? If not, the page is doing too much.

## 12. Start Today

Take your current project and write the five measures, with the rules for green, amber and red, on one sheet. Show it to your sponsor this week, before anything turns red. Then build your first one-page dashboard from the numbers you already have.

{% include diagrams/dash-checklist.html %}

## Key Takeaways

1. A dashboard shows the whole project at a glance. A status report tells the story of the week. Most sponsors want both.
2. One page, the same shape every time: headline, measures, milestones, money, top risks and decisions.
3. Agree the colour rules with the sponsor before anything turns red.
4. Every colour needs a word, a number and a trend.
5. Leave detail where it lives: the plan, the tracker and the RAID log.
6. Report honestly. One honest amber builds more trust than ten comfortable greens.

## Let's Discuss

**What is the one number you always want to see on a project dashboard? Why that one?**

Share your view in the comments on LinkedIn. Please leave out company and client names.
