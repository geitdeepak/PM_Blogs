---
title: "How to Plan Resources and Capacity, Explained With a Birthday Party"
description: "The family plans Grandma's 80th birthday, and every job goes to Mum. Counting each person's hours fixes it. Learn real capacity, leveling and smoothing, play balance the team, read a resource heat map, practise for the PMP, and take the free Excel capacity planner."
section: everyday
number: "03"
stage: everyday
topic: "Resource and capacity planner"
permalink: /everyday/everyday-03/
image: /everyday/everyday-03/images/cover-illustration.png
image_alt: "Illustration: in a room decorated for a birthday, next to a cake with the number 80, Mum says: cooking, sweets, guests, all me? The Project Manager stands beside a chart of hours this week, where Mum's red bar goes far above a dashed 100% line, and says: let's count everyone's hours. Below are four labels: People, Work, Compare and Balance."
---
Grandma turns eighty in three weeks, and the whole family is excited. Your sister makes the list: cook the lunch, order the sweets, call forty guests, decorate the hall.

Next to every job, she writes the same name: **Mum.** Mum is the best cook, she knows every guest, and she always gets things done.

Nobody is lazy here, and the family has plenty of free time. It is simply all in the wrong place. Mum is planned at 160%, and Uncle at 30%.

On IT projects, the same thing happens to the best developer, the only payroll expert, and the tester everyone trusts. Fixing it is called **resource and capacity planning.**

## 1. Grandma's Birthday, Shared Out

{% include diagrams/cap-share.html %}

Look at what made the difference. Nobody worked harder. The family wrote down how much time each person really had, compared it with the work, and moved the work. And the one job that could wait, the decorations, moved to Saturday morning.

## 2. Capacity, Demand and Load

Three words do most of the work here:

- **Capacity:** the hours a person can really give to this project in a week.
- **Demand:** the hours of work planned for that person in that week.
- **Load:** demand divided by capacity. Over 100% means **over-allocated**: something will slip, or someone will work every evening until they burn out.

The most common mistake is not in the demand. It is in the capacity. A plan that counts 40 hours a week for every person is wrong before the project starts.

{% include diagrams/cap-hours.html %}

Your effort estimates come from your [estimation sheet]({{ '/toolkit/plan-03/' | relative_url }}), and who does what comes from your [RACI chart]({{ '/toolkit/plan-01/' | relative_url }}). Capacity planning puts the two together, week by week.

## 3. Capacity Planning in Five Steps

{% include diagrams/cap-steps.html %}

> **Project Manager's perspective:**
>
> Look first at the one person who knows something nobody else knows: the old payroll system, the legacy database, the client's history. On most projects, that person is the real critical path, whatever the schedule says.

## 4. Leveling or Smoothing?

When someone is over-allocated, you have two ways to fix it with the schedule. The PMP exam likes to ask about the difference.

{% include diagrams/cap-ways.html %}

To know which tasks have float, you need a schedule with dependencies. Your [project schedule]({{ '/toolkit/plan-05/' | relative_url }}) shows the critical path and the float.

## 5. Your Turn: Balance the Team

{% include diagrams/cap-game.html %}

Notice two things. First, the plan only worked once each task went to someone with **the right skill**: hours are not interchangeable between a tester and a developer. Second, a plan with two people at exactly 100% fits on paper, but leaves no room for a sick day. Experienced Project Managers aim for about 80% to 90% on most weeks.

## 6. Reading a Resource Heat Map

A heat map shows the load of each person, week by week, in colour. It is the fastest way to see trouble weeks before it arrives. This one comes from the example in the Excel planner.

{% include diagrams/cap-heat.html %}

Most overloads on real projects look like these four: a shared expert, two tasks that overlap, a forgotten holiday, and two phases that meet in the same week.

{% include diagrams/cap-download.html %}

## 7. Real Projects, Real Bottlenecks

Every IT project has its own scarce people. Here are six typical projects, with the resource that usually runs out first.

| Project | The scarce resource | What experienced Project Managers do |
|---|---|---|
| **ERP system moved to the cloud** | The finance expert who knows the old system's custom reports | Book their time months ahead, around the month-end close |
| **HR management system (HRMS)** | The payroll expert, shared with daily payroll work | Plan payroll tasks away from the payroll run dates |
| **Learning platform (LMS)** | HR subject experts who check course content | Batch the reviews, and agree a weekly review slot |
| **Mobile health app** | Doctors who review the medical content | Plan short reviews around clinic hours, and agree them in writing |
| **Online examination system** | Load-test engineers and exam-centre staff | Book them for the weeks before each exam season, not during it |
| **Marketplace for local sellers** | The one designer, shared by three products | Agree a fixed share of the week with the design manager |

In each case, the scarce resource is a **person with a skill**, not a number of hours. Two developers do not make one payroll expert.

## 8. Where the Project Manager Fits

In most organizations, people do not belong to the project. They belong to a **functional manager**: the head of development, finance or HR. This is a **matrix organization**, and it shapes the Project Manager's job:

- **Ask early, and ask exactly.** "A database expert, 60% of the week, from 10 May to 4 June" gets a better answer than "some help with the database".
- **Show the heat map.** A red week in a picture persuades a functional manager faster than an email.
- **Protect focus.** Splitting one person across four projects loses hours to switching, as you saw in [Kanban]({{ '/everyday/everyday-02/' | relative_url }}).
- **Record the risk.** A key person with no backup is a risk for your [RAID log]({{ '/toolkit/run-01/' | relative_url }}), with a plan such as pairing or documentation.
- **Recheck after every change.** An approved [change request]({{ '/toolkit/run-03/' | relative_url }}) adds work. Someone's week just got fuller.

## 9. PMP Corner

Resource planning is part of the People and Process questions in the PMP exam. Here is your small dictionary.

| On this page | In PMP language |
|---|---|
| Who is away, and when | **Resource calendar** |
| A chart of hours by person and week | **Resource histogram**, or heat map |
| Planned for more than their hours | **Over-allocated** |
| Moving work so no one is over, even if the date moves | **Resource leveling** |
| Moving work inside its float, so the date stays | **Resource smoothing** |
| The slack before a task delays others | **Float**, or **slack** |
| The chain of tasks with no float | **Critical path** |
| People belong to a department, and work on projects | **Matrix organization** |
| The head of the department | **Functional manager** |
| Getting the people the project needs | **Acquire resources** |
| A list of the people and skills, grouped by type | **Resource breakdown structure** |
| Working on two tasks at once to finish sooner | **Fast tracking** |
| Adding people or money to finish sooner | **Crashing** |

**The trap:** when a resource is over-allocated and the date is fixed, the exam's best first answer is usually **resource smoothing** inside the float, or talking to the **functional manager** about the resource. Not overtime, not cutting scope alone, and not going straight to the sponsor. And remember: **leveling can move the end date; smoothing does not.**

{% include diagrams/cap-exam.html %}

## 10. What Goes Wrong on Real Projects

| What goes wrong | What it looks like | What experienced Project Managers do |
|---|---|---|
| Planning everyone at 40 hours | Every task is late by about a third | Plan real hours: share on the project, focus, and days away |
| One hero gets everything | The best developer works every weekend, then resigns | Look at the load per person, not only the total |
| Forgotten leave and holidays | A key task is planned in Diwali week | Keep a resource calendar, and check it before every plan |
| Shared people treated as full-time | The tester is also on two other projects | Agree each person's share with their functional manager |
| Hours treated as interchangeable | A developer is planned to do expert payroll work | Plan by skill, and name a backup for each key skill |
| Plans never updated | The heat map was right in week 1, wrong by week 4 | Check the load every week, and after every change |
| Overtime as the plan | Weeks of "just this weekend" | Use overtime only for short peaks, and fix the plan instead |

> **Project Manager's perspective:**
>
> When a team member says "I can do it", believe the intention, then check the numbers. People rarely refuse work in front of the team. The heat map lets them say no without saying it.

## 11. Start Today

Take your current plan and pick the next four weeks. For each person, write the hours they really have, after their share on other work, meetings and leave. Then add up the hours planned for them. If anyone is above 100%, fix it this week, while it is still a plan and not a delay.

{% include diagrams/cap-checklist.html %}

## Key Takeaways

1. Capacity is the hours a person really has for this project: after other work, meetings, leave and holidays.
2. Load = demand &divide; capacity. Over 100% means something will slip.
3. Plan by skill, person and week, not by the team total.
4. Resource leveling may move the end date. Resource smoothing stays inside the float.
5. In a matrix organization, agree shared people early with their functional managers.
6. Aim for about 80% to 90%, and check the load every week.

## Let's Discuss

**Have you seen one person carry a whole project on their shoulders? What would have helped them, and the project?**

Share your story in the comments on LinkedIn. Please leave out company and client names.
