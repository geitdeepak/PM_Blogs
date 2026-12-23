---
title: "How to Track Dependencies, Explained With Moving Into a New Flat"
description: "The sofa waits for the paint, and the paint waits for a permission nobody asked for. Learn the four kinds of task logic, where dependencies come from, play watch, chase or escalate, read a dependency map, practise for the PMP, and take the free Excel dependency tracker."
section: everyday
number: "04"
stage: everyday
topic: "Dependency tracker"
permalink: /everyday/everyday-04/
image: /everyday/everyday-04/images/cover-illustration.png
image_alt: "Illustration: in an empty new flat, your sister says: the sofa comes on Saturday! The Project Manager stands beside a chain of three boxes, society permission, then paint, then sofa, with a red warning on the first, and says: first, what is it waiting for? Below are four labels: List, Own, Chase and Escalate."
---
Your family is moving into a new flat. Your sister has a plan: the sofa arrives on Saturday, the internet on Sunday, and everyone moves in on Monday.

On Tuesday, the painter calls. He cannot start. The housing society has not given permission for work in the building, and nobody has asked for it.

Suddenly the plan looks different. The sofa cannot come before the paint. The paint cannot start before the permission. And the permission depends on an office that opens two mornings a week.

Nobody in the family did anything wrong. They planned the dates, but not **what each date was waiting for.** On IT projects, that is the job of a **dependency tracker.**

## 1. Moving Day, in the Right Order

{% include diagrams/dep-keys.html %}

Look at what changed. Your sister did not work harder. The family wrote down what waited for what, who owned each link, and when it was needed. Then they went after the slowest link first: the one outside the family.

## 2. What a Dependency Is

A dependency is something your work needs before it can start or finish: a file, an approval, a system, a decision, a person's time. Some come from inside your team. Many of the dangerous ones come from somewhere else: another department, a vendor, a client, a bank, a government office.

In a schedule, tasks are linked in four ways. One of them covers most links on real projects.

{% include diagrams/dep-logic.html %}

The links come from your [project schedule]({{ '/toolkit/plan-05/' | relative_url }}). The tracker on this page is for the ones that cross a boundary: where the work, or the decision, belongs to someone you do not manage.

## 3. Where a Dependency Comes From

Two questions decide how you handle a dependency: **must it be this way, or did we choose it?** And **is it inside the team, or outside?**

{% include diagrams/dep-kinds.html %}

> **Project Manager's perspective:**
>
> The riskiest dependencies are not the hard ones. They are the ones nobody wrote down. In a kick-off, ask every team one question: "What do you need from someone else to do your part?" The answers are your first dependency list.

## 4. One Good Line in a Dependency Tracker

A tracker is a list with one line for each dependency. What makes it useful is not the format, but four things on every line: **two owners, a needed-by date, a promised date, and the next action.**

{% include diagrams/dep-entry.html %}

## 5. Your Turn: Watch, Chase or Escalate?

Most of the Project Manager's work with dependencies is one decision, made every week for every open line: is this fine, do I need to ask again, or do I need help from someone more senior?

{% include diagrams/dep-game.html %}

Notice the pattern. **Watch** what is confirmed, in writing, with time to spare. **Chase** what has no date, has not been asked, or has gone quiet, while there is still time. **Escalate** what is late, promised too late, or close and critical, when chasing has not worked. The two mistakes are escalating too late, which costs the date, and escalating everything, which costs your credibility.

## 6. Reading a Dependency Map

A tracker is a list. A map shows how the dependencies feed into your tasks, and which chain is critical.

{% include diagrams/dep-map.html %}

{% include diagrams/dep-download.html %}

## 7. Real Projects, Real Dependencies

Every IT project waits for someone. Here are six typical projects, with the dependencies that most often slip.

| Project | A dependency that often slips | From | What experienced Project Managers do |
|---|---|---|---|
| **ERP system moved to the cloud** | Interface files from the bank and the tax portal | Outside | Ask for test files in the first month, not before testing |
| **HR management system (HRMS)** | Approval of the leave and attendance rules | Client's HR leadership | Book the decision meeting, with a draft to approve |
| **Learning platform (LMS)** | Course content from subject experts | Inside, other departments | Agree a calendar of content with the department heads |
| **Mobile health app** | App store review, and legal approval of privacy notices | Outside and inside | Submit early, and plan the review days in the schedule |
| **Online examination system** | Exam centres ready, with tested computers | Outside, many centres | A readiness checklist for each centre, checked a week before |
| **Marketplace for local sellers** | The payment gateway account and its approval | Outside | Start the paperwork on the first day of the project |

In every row, the slow part is outside the team's control. That is why these dependencies need a named owner on your side, who chases them every week.

## 8. Where the Project Manager Fits

Dependencies are where the Project Manager's influence matters most, because the work belongs to people you do not manage.

- **Find them early.** Ask each team what they need from others, and read every contract for what the vendor needs from you.
- **Give every line two owners.** One on their side, one on ours. A dependency owned by "the team" is owned by nobody.
- **Turn promises into dates.** "Soon" and "working on it" are not dates. Write the date in an email, and thank them for it.
- **Escalate with facts, in time.** What is needed, by when, what has been tried, and the impact on the end date. Use the escalation path agreed in your [stakeholder and communication plan]({{ '/toolkit/start-02/' | relative_url }}).
- **Keep them in the RAID log.** The D in a [RAID log]({{ '/toolkit/run-01/' | relative_url }}) stands for dependencies, and the open ones belong in every [status report]({{ '/toolkit/run-02/' | relative_url }}).
- **Remember people are dependencies too.** A shared expert's time is a dependency on another manager, as you saw in [capacity planning]({{ '/everyday/everyday-03/' | relative_url }}).

## 9. PMP Corner

Dependencies appear in the schedule questions of the PMP exam, and in many situational questions about other teams. Here is your small dictionary.

| On this page | In PMP language |
|---|---|
| B starts after A finishes | **Finish to start (FS)** |
| B starts after A starts | **Start to start (SS)** |
| B finishes after A finishes | **Finish to finish (FF)** |
| B finishes after A starts | **Start to finish (SF)** |
| Extra waiting time between tasks | **Lag** |
| Letting the next task start early | **Lead** |
| Must be this way, by law, contract or nature | **Mandatory dependency**, or **hard logic** |
| The team's choice, from experience | **Discretionary dependency**, or **preferred logic** |
| Comes from outside the project | **External dependency** |
| Comes from inside the project | **Internal dependency** |
| Drawing tasks as boxes with links | **Precedence diagramming method (PDM)** |
| The chain with no float | **Critical path** |

**The trap:** when another team or vendor is late on something your critical path needs, the exam's best answer is rarely "wait" or "do it yourself". It is to **communicate and escalate with facts** to the person who can resolve it, after following up directly. And when time is short, look first at **discretionary** dependencies: they can be changed by the team, while mandatory ones cannot.

{% include diagrams/dep-exam.html %}

## 10. What Goes Wrong on Real Projects

| What goes wrong | What it looks like | What experienced Project Managers do |
|---|---|---|
| Dependencies nobody wrote down | A surprise in week 10: "we were waiting for the bank" | Ask every team what they need from others, at the start |
| No owner on our side | Everyone assumed someone else was chasing | Give every line one named owner on our side |
| "Soon" accepted as a date | The promised week passes without a word | Ask for a date, and write it down |
| Asking too late | The request goes out the week it is needed | Use the needed-by date to plan when to ask |
| Escalating too late | The escalation comes after the date has slipped | Escalate critical lines while there is still time to act |
| Escalating everything | Senior managers stop reading the emails | Escalate only what chasing cannot solve in time |
| Forgetting what we owe others | Another team is blocked, waiting for us | Track both directions: what we need, and what we give |

> **Project Manager's perspective:**
>
> Escalation is not a complaint about a person. It is a request for help, in time, with the facts. Tell the person you are chasing before you escalate, and say why. Most people would rather hear it from you first, and many will find the date once they know the impact.

## 11. Start Today

Take your current project and ask: what are we waiting for from someone else in the next four weeks? For each answer, write who it comes from, who chases it on our side, the date we need it, and the date they have promised. Any line without a promised date gets a call today.

{% include diagrams/dep-checklist.html %}

## Key Takeaways

1. A dependency is anything your work needs from someone else before it can start or finish.
2. Most links are finish to start. Lags add waiting time, and leads let work start early.
3. Mandatory dependencies cannot be changed. Discretionary ones can, when time is short.
4. Every line needs two owners, a needed-by date, a promised date and a next action.
5. Watch what is confirmed, chase what has no date, and escalate what is late and critical, in time.
6. Review dependencies every week, in both directions.

## Let's Discuss

**What is the longest you have waited for another team or a vendor on a project? What finally moved it?**

Share your story in the comments on LinkedIn. Please leave out company and client names.
