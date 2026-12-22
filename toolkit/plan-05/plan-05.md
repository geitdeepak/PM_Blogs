---
title: "How to Build a Project Schedule, Explained With Sunday Lunch"
description: "Twenty guests, one biryani, and a chicken that needs four hours. Learn the critical path and float, the four kinds of links, crashing and fast tracking, play what if it is late, practise for the PMP, and take the free Excel schedule sheet."
section: toolkit
number: "05"
stage: plan
topic: "Project schedule"
permalink: /toolkit/plan-05/
image: /toolkit/plan-05/images/cover-illustration.png
image_alt: "Illustration: a kitchen with a wall clock. Mum stands by a pot of biryani and says: lunch at one o'clock! The Project Manager stands beside a board with a small Gantt chart, where one chain of bars is red, and asks: which chain is the longest? Below are four labels: Order, Critical path, Float and Baseline."
---
The new kitchen is ready. On Sunday, twenty guests are coming for lunch. Mum has promised biryani at one o'clock, and the family thinks there is plenty of time.

There is not. The chicken needs four hours to marinate before anyone can cook it. The real question is not "how much work is there?" but **"which chain of work is the longest?"**

On projects, the answer to that question is called the **critical path**. Finding it is the heart of every project schedule.

## 1. The Longest Chain Decides

{% include diagrams/sch-lunch.html %}

Look at what changed between Saturday evening and Sunday. Nobody cooked faster. The family put the dishes **in order**, found the one chain that decides the time, and **started it earlier**. Everything else fitted around it.

## 2. Critical Path and Float

Here is the same Sunday lunch, drawn as a project schedule. Each bar is an activity. Its length is its duration.

{% include diagrams/sch-chain.html %}

Two words to remember:

- **Critical path:** the longest chain of activities from start to finish. If any activity on it is late, the whole project is late.
- **Float:** how much an activity can slip without moving the end date. Activities on the critical path have zero float.

This is why experienced Project Managers watch the critical path first. Extra effort on an activity with float feels busy, but it does not bring the end date closer.

## 3. From the WBS to a Schedule

A schedule does not start from dates. It starts from the [work breakdown structure (WBS)]({{ '/toolkit/plan-02/' | relative_url }}), the list of all deliverables and work packages.

{% include diagrams/sch-steps.html %}

The durations come from the [estimation]({{ '/toolkit/plan-03/' | relative_url }}), and they should come from the people who will do the work. If the scope is too big for the date, go back to the [priorities]({{ '/toolkit/plan-04/' | relative_url }}) before you squeeze the durations.

## 4. How Activities Are Linked

Most activities simply wait for another one to finish. But not all of them.

{% include diagrams/sch-links.html %}

In practice, more than nine out of ten links are finish to start. Use the others only when they describe the real work, and write down why. A schedule full of special links and leads is hard for anyone else to read.

## 5. Your Turn: What If It Is Late?

Back to the office, and the learning platform (LMS) for 900 employees. The staff records come from the HR system, the ten courses move from the old platform, and HR administrators need training before go-live.

{% include diagrams/sch-slip.html %}

Try the activities with float first, then one on the critical path. Then make the same activity late twice or three times, until its float runs out. This is what happens on real projects: an activity with float that is late every week quietly becomes critical.

## 6. When the Date Is Too Late

Sooner or later, the schedule shows a date that the sponsor does not like. Before you change any numbers, know your two honest options.

{% include diagrams/sch-compress.html %}

If neither is enough, there are only three more ways: reduce the scope, move the date, or accept more risk. These are decisions for the sponsor, not for the Project Manager alone. Your job is to show the options with their cost and risk, clearly and early.

> **Project Manager's perspective:**
>
> Never shorten the durations only because the date looks bad. The work does not get smaller when you change a number. Show the sponsor what it takes to reach the date, and let them choose.

{% include diagrams/sch-download.html %}

## 7. Real Projects, Real Critical Paths

Here is where the critical path often runs in six kinds of IT projects. It is rarely the coding. It is usually the data, the testing, an approval, or someone outside the team.

| Project | Where the critical path often runs | Where there is usually float | A good question to ask early |
|---|---|---|---|
| **ERP system moved to the cloud** | Data cleaning, two or three practice data moves, then the cut-over weekend | Reports and dashboards | When can we do the first practice data move? |
| **HR management system (HRMS)** | Payroll set-up, then one or two months of parallel payroll runs | Employee self-service screens | Which payroll month is the go-live month? |
| **Learning platform (LMS)** | Clean staff data from the HRMS, then the data move | Course design and branding | Who owns the staff data, and is it clean? |
| **Mobile health app** | Privacy and security approval, then the app store review | The help pages inside the app | How long does the approval take, and who gives it? |
| **Online examination system** | Load test for the full number of candidates, fixes, then a second load test | Admin reports | When is the last date for the final load test? |
| **Company website on AWS** | Content and approvals from each department | Design of the inner pages | Who writes the content, and by when? |

Look at the last column. Many critical paths depend on people outside the project team. Ask them for their dates early, and put those dates in the schedule.

## 8. The Schedule Is a Living Plan

A schedule is not a document you write once. It is the tool you use every week.

- **The baseline:** once the sponsor agrees the schedule, save that version. It is what you compare against later.
- **Every week:** update the real progress and the remaining durations. Then look at the critical path again. It can move.
- **Report the float, not only the dates:** "Data move on track, float 2 days" says much more than "Data move on track".
- **When the end date moves:** use the [change request]({{ '/toolkit/run-03/' | relative_url }}) process to agree a new baseline. Do not just quietly change the plan.

## 9. PMP Corner

The ideas are the same in the exam, but the words are different. Here is your small dictionary.

| On this page | In PMP language |
|---|---|
| Putting the activities in order | **Sequence activities**, drawn as a **precedence diagramming method (PDM)** network |
| What an activity waits for | **Predecessor** (and the one that waits is the **successor**) |
| Finish to start, start to start, finish to finish, start to finish | **FS, SS, FF, SF dependencies** |
| A wait between activities / starting a little early | **Lag** / **lead** |
| The longest chain | **Critical path**, found with the **critical path method (CPM)** |
| Time an activity can slip without moving the end | **Total float** (also called **slack**) |
| Time it can slip without delaying the next activity | **Free float** |
| Earliest dates, worked out from the start | **Forward pass**: early start (ES) and early finish (EF) |
| Latest dates, worked out back from the end | **Backward pass**: late start (LS) and late finish (LF) |
| Adding people or money | **Crashing** |
| Overlapping activities | **Fast tracking** |
| Moving work because people are not free | **Resource leveling** |
| An activity with zero duration that marks a point | **Milestone** |
| The agreed version you compare against | **Schedule baseline** |
| The bar chart | **Gantt chart** |

The three formulas to know by heart:

- **Forward pass:** early finish = early start + duration. The next activity's early start is the latest early finish of all its predecessors.
- **Backward pass:** late start = late finish − duration. An activity's late finish is the earliest late start of all its successors.
- **Float:** total float = late start − early start (or late finish − early finish).

**The trap:** in exam questions, crashing and fast tracking only help when they are used on the **critical path**. Crashing adds **cost**, and fast tracking adds **risk**. Also remember that the critical path can **change**: a path with little float can become critical when its activities are late. And resource leveling often makes the schedule **longer**, not shorter.

{% include diagrams/sch-exam.html %}

## 10. What Goes Wrong on Real Projects

| What goes wrong | What it looks like | What experienced Project Managers do |
|---|---|---|
| A schedule with dates, but no links | Change one date, and nothing else moves | Link every activity to what it waits for, so the dates follow the logic |
| Durations set by the deadline | The plan fits the date on paper, and slips from week one | Take durations from the people who do the work, then discuss the gap openly |
| Nobody knows the critical path | The team works hard on activities with float | Show the critical path in every status meeting, in red |
| People booked twice | The same data engineer is on two critical activities at once | Check who is free when, and level the work before the baseline |
| Outside dates forgotten | Waiting for a vendor, an approval or an app store review | Put outside parties in the schedule as activities, with an owner |
| Never updated | The schedule from January hangs on the wall in June | Update progress every week, and re-check the critical path |

> **Project Manager's perspective:**
>
> The most useful question in a status meeting is not "are we on track?" It is "how much float is left on the critical path, and what is eating it?"

## 11. Start Today

Open your current project's plan and find the end date. Then ask: which chain of activities decides it? If nobody in the team can answer in one minute, your first job this week is to find the critical path and show it to everyone.

{% include diagrams/sch-checklist.html %}

## Key Takeaways

1. A schedule starts from the WBS, not from dates: list, order, estimate, find the critical path, then add the calendar.
2. The critical path is the longest chain. If any activity on it is late, the project is late.
3. Float is the time an activity can slip without moving the end date. Watch it shrink.
4. Most links are finish to start. Use leads, lags and other links only when they describe the real work.
5. To shorten a schedule: crashing costs money, fast tracking adds risk, and both only help on the critical path.
6. Agree a baseline, update it every week, and change it only through the change process.

## Let's Discuss

**Where did the critical path run on the last project you worked on?**

Was it the data, the testing, an approval, or someone outside the team? And when did the team find out?

Share your story in the comments on LinkedIn. Please leave out company and client names.
