---
title: "How to Keep a Decision Log, Explained With a Family Trip"
description: "Three weeks after the family agreed on the 6 am train, nobody remembers agreeing. Learn what a decision log is, what to write for every decision, which decisions belong in it, who has the right to decide, what to do when a decision is reopened, play log it or not, practise for the PMP, and take the free Excel decision log."
section: everyday
number: "09"
stage: everyday
topic: "Decision log"
permalink: /everyday/everyday-09/
image: /everyday/everyday-09/images/cover-illustration.png
image_alt: "Illustration: Mum asks: who decided that? The Project Manager points to a board titled our decisions, train 6 am, hotel booked, budget 40k, car no and dinner open, and says: write it once: what, why, who and when. Below are four labels: What, Why, Who and When."
---
Five people in the family are planning a trip to the hills. On a video call three weeks before, Dad suggests the 6 am train: it is ₹4,000 cheaper, and you arrive by lunch. Everyone says "OK". Someone mentions the car. Someone else says parking is a problem. The call ends.

The night before the trip, the family chat has 214 new messages. "6 am? Who decided that? I said 9!" "Why aren't we driving?" "We discussed all this already!"

At 5:40 the next morning, on a cold platform, the argument starts again.

Nobody is lying. Everyone remembers a different call. The decision was made, but only in people's heads, and heads forget the reasons first. Projects lose weeks this way. The tool that fixes it is a **decision log.**

## 1. Who Decided That?

{% include diagrams/dcl-comic.html %}

Look at what the note does. It does not just say "6 am train". It says why, what was rejected and why, who agreed, and when. That is what stops the argument from starting again.

## 2. A Decision Log Is Not a RAID Log, Meeting Notes or a Change Log

A project already has several logs. The decision log fills a gap between them.

{% include diagrams/dcl-vs.html %}

The [RAID log]({{ '/toolkit/run-01/' | relative_url }}) and the [meeting notes]({{ '/toolkit/run-05/' | relative_url }}) in the PM Toolkit often have a column for decisions. That is a good start. But when a project makes more than a handful of important decisions, a separate log, one line per decision, is much easier to search when someone asks "why?" six months later.

## 3. What to Write for Every Decision

{% include diagrams/dcl-fields.html %}

The two fields people skip are the ones that matter most: **the options you rejected** and **the reason**. Without them, the same options come back at every meeting, and nobody can tell whether the decision still makes sense when something changes.

## 4. An Example: Moving the ERP to the Cloud

Here is a real kind of IT project: a company moving its finance and HR system (the ERP) from its own servers to the cloud. The decision log in March:

| ID | Decision | Why | Decided by | Date | Status |
|---|---|---|---|---|---|
| **DEC-01** | Go live with finance first, HR six months later | Year-end close is in April; HR can stay on the old system until October | Steering committee | 18 Jan | Decided |
| **DEC-02** | Go live on Monday 5 June | The first plan, before data migration was tested | Steering committee | 18 Jan | Replaced by DEC-06 |
| **DEC-03** | Use the standard invoice report, not a copy of the old custom one | Saves ₹4.5 lakh and three weeks; the standard report covers 90% of needs | Product owner (Finance head) | 29 Jan | Decided |
| **DEC-04** | Move three years of history; archive older data, read-only | Auditors need three years online; loading twelve years adds four weeks | Sponsor (CFO) | 12 Feb | Decided; review after the audit |
| **DEC-05** | Single sign-on through the company's existing login system | One password for users; the security team already supports it | Architecture team | 24 Feb | Decided; users not told yet |
| **DEC-06** | Cut over on the weekend of 1 and 2 July; go live on Monday 3 July | The first migration rehearsal took nine days longer than planned; June is quarter end | Steering committee | 8 Mar | Decided |
| **DEC-07** | Extend the partner's support hours to 22:00 in the go-live month | Finance works late in the first month-end close | Sponsor | — | Waiting since 2 March |

Notice three things. DEC-02 is not deleted: it is marked as replaced, so anyone can see why the date moved. DEC-05 is decided, but the people it affects have not been told. And DEC-07 has been waiting for 13 days. A waiting decision is often the quietest risk on a project.

## 5. Which Decisions Belong in the Log?

Not every choice needs a line. If you log everything, nobody reads the log. If you log nothing, you get the platform at 5:40 am. Use five questions:

| Log it if... | Example on the ERP |
|---|---|
| **Someone will ask "why?" in three months** | Why only three years of history? |
| **It costs money, or saves it** | The standard invoice report, ₹4.5 lakh saved |
| **It changes scope, dates or quality** | Go-live moved from June to July |
| **It affects people outside the team** | Single sign-on changes how every user logs in |
| **It is hard to undo, or it was argued about** | Finance first, HR later |

Day-to-day choices that the team can undo tomorrow, such as which developer picks up a task or the order of two small fixes, do not need a line. They belong on the board.

## 6. Who Has the Right to Decide?

A decision made by the wrong person is not really a decision: it gets reopened the moment the right person hears about it. So agree **decision rights** at the start, and write the level in the log.

{% include diagrams/dcl-levels.html %}

> **Project Manager's perspective:**
>
> A useful question before any big decision: "Is this easy to undo?" If it is, let the team decide quickly and move on. If it is not, such as a go-live date, a data migration approach or a contract, slow down, write down the options, and take it to the person with the authority. The [RACI chart]({{ '/toolkit/plan-01/' | relative_url }}) is where you agree who that is.

## 7. Your Turn: Log It or Not?

{% include diagrams/dcl-game.html %}

Notice the pattern. You logged the decisions that someone will question later. You left the small, reversible ones to the team. And when a decision was above the team's authority, the first step was not to write it down, but to take it to the person who can make it.

{% include diagrams/dcl-download.html %}

## 8. When Someone Reopens a Decision

It will happen. A new manager joins, a stakeholder was on leave, or the situation really has changed. The log turns "we discussed this already" into a calm conversation.

| Step | What you do | On the ERP |
|---|---|---|
| 1. Show the line | Share the decision, the options and the reason | The HR head asks again why HR goes live six months after finance. You share DEC-01. |
| 2. Ask what is new | Is there new information, or is it the same argument again? | "The old HR system's licence ends in September, not December." That is new. |
| 3. Send it to the same level | A decision is reopened by the same authority that made it | The Project Manager takes it to the next steering committee |
| 4. Record the outcome | A new line that replaces the old one; the old one stays | DEC-08: HR goes live in September; DEC-01 marked as replaced |
| 5. Tell the people it affects | Everyone who was told about the first decision hears about the second | HR, payroll, the partner and the training team |

If nothing is new, step 2 is usually the end of it: "Here is what we decided, and why. Has anything changed?" Most of the time, the answer is no.

## 9. Real Projects, Real Decisions

Every kind of IT project has a few decisions that come back again and again.

| Project | The decision that gets reopened most | What experienced Project Managers log |
|---|---|---|
| **ERP system moved to the cloud** | Custom reports versus the standard ones | Each report, the cost of rebuilding it, and who accepted the standard one |
| **HR management system (HRMS)** | Which leave rules each office follows | The rule, the office, and which HR head agreed it |
| **Learning platform (LMS)** | Which browsers and devices are supported | The list, the usage data it came from, and the review date |
| **Mobile health app** | What data is stored on the phone | The decision, the privacy review, and the approver |
| **Online examination system** | What happens when a candidate loses their connection | The rule, the legal review, and when it was published to candidates |
| **Marketplace for local sellers** | The commission charged to sellers | The rate, the options considered, and the business owner who set it |

## 10. Where the Project Manager Fits

The Project Manager rarely makes the big decisions. But they make sure decisions are made, by the right people, on time, and that everyone remembers them.

- **Spot the decision.** Notice when a meeting has reached a decision, and say it out loud: "So we are deciding X. Is that right?"
- **Prepare the options.** Before a steering committee, write the options, their costs and risks, and a recommendation.
- **Chase the waiting ones.** A decision waiting for weeks blocks the team. Put the oldest ones in the status report.
- **Write it the same day.** Memory fades fast. Log the decision before the end of the day, and share it.
- **Tell the people it affects.** A decision nobody hears about will be broken by accident.

When a decision is stuck above your level for too long, it becomes an [escalation]({{ '/everyday/everyday-05/' | relative_url }}). And the [team working agreement]({{ '/everyday/everyday-08/' | relative_url }}) is a good place to agree the team's own rule: "decisions made in a call go in the log the same day."

## 11. PMP Corner

Decisions appear everywhere in the exam. Here is your small dictionary.

| On this page | In PMP language |
|---|---|
| The decision log | A **decision log** or **decision register**; on many projects, part of the **issue log** |
| Who may decide what | **Decision rights**, **governance** and **escalation paths** |
| The limits for each level | **Tolerances** or **thresholds**, set in the governance framework |
| Agreeing with everyone | **Unanimity**; with most people, **majority**; with the largest group, **plurality**; one person decides, **autocratic** |
| Comparing options against weighted criteria | **Multicriteria decision analysis** |
| A quick agile vote | **Fist of five** or **Roman voting** |
| A decision that changes the baselines | Goes through **integrated change control** |
| Telling the people it affects | The **communications management plan** |

In the PMBOK Guide, Eighth Edition, decision rights belong to the **Governance** performance domain: who can decide what, and how decisions are escalated when they go beyond a level's authority.

**The trap:** in the exam, the Project Manager does not make decisions that belong to someone else, even when they know the right answer. If a decision changes the approved scope, schedule or budget, the answer is usually to **analyse the impact and take it through the change control process**. If two stakeholders disagree, the Project Manager **facilitates** a decision by the person with the authority, then records it.

{% include diagrams/dcl-exam.html %}

## 12. What Goes Wrong on Real Projects

| What goes wrong | What it looks like | What experienced Project Managers do |
|---|---|---|
| Decisions only in meetings | "We agreed this in March." "No, we didn't." | Log the decision the same day, and share it |
| No reason written | Nobody knows whether a decision still makes sense | Write the reason and the rejected options every time |
| The wrong person decides | A decision is reversed as soon as the sponsor hears about it | Agree decision rights at the start; write the level in the log |
| Old decisions deleted | Nobody can see why the plan changed | Mark old decisions as replaced; never delete them |
| Decisions left waiting | The team waits weeks for an answer | Track the days waiting; put the oldest in the status report |
| Nobody is told | People keep working to the old decision | Note who was told; share changes in the same channel as the first decision |
| Everything logged | Hundreds of lines; nobody reads it | Use the five questions; small, reversible choices stay on the board |

> **Project Manager's perspective:**
>
> Read the last five lines of the decision log at the start of every steering committee. It takes two minutes. It reminds everyone what was decided last time, stops decisions from being quietly reopened, and shows the sponsor that their decisions turn into action.

## 13. Start Today

You do not need a new tool. After your next important meeting, write one line: **what was decided, why, what was rejected, who decided, and when.** Share it with everyone who was there, and ask them to reply if they remember it differently. Then do it again after the next meeting. In a month, you will have a decision log.

{% include diagrams/dcl-checklist.html %}

## Key Takeaways

1. A decision lives in people's heads until someone writes it down, and heads forget the reasons first.
2. For every decision, write what was decided, the options rejected, the reason, who decided, when, and who must be told.
3. Log the decisions someone will question later: the ones that cost money, change scope or dates, affect other people, or are hard to undo.
4. Agree decision rights at the start. A decision made by the wrong person will be reopened.
5. Never delete a decision: mark it as replaced, with a link to the new one.
6. Chase waiting decisions. A decision nobody makes is a risk that grows every day.

## Let's Discuss

**What is one decision your project made, forgot, and argued about all over again?**

Share your story in the comments on LinkedIn. Please leave out company, client and colleague names.
