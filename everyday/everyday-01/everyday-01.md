---
title: "How to Plan and Run a Sprint, Explained With a Home Tiffin Service"
description: "A family starts a tiffin service with three dishes and ten homes, and improves it every week. Learn the roles, the five events and good user stories, play fill the sprint, read a burndown chart, practise for the PMP, and take the free Excel sprint planner."
section: everyday
number: "01"
stage: everyday
topic: "Sprint planning and sprint board"
permalink: /everyday/everyday-01/
image: /everyday/everyday-01/images/cover-illustration.png
image_alt: "Illustration: in a home kitchen, your sister says: twelve dishes and a website! The Project Manager stands beside a sprint board with three columns, to do, doing and done, and says: three dishes this week, then we ask. Below are four labels: Plan, Build, Review and Improve."
---
Your sister has a big idea: a home tiffin service. Twelve dishes, a website, delivery to the whole city.

You suggest something smaller. Three dishes, ten homes, one week. Then ask the customers what they think, and plan the next week.

Six weeks later, the small plan has more happy customers than the big plan would have had. Not because the family worked harder, but because **every week they learned something, and changed the next week's plan.**

That weekly rhythm has a name in IT projects: **a sprint.**

## 1. The Tiffin Service, One Week at a Time

{% include diagrams/spr-tiffin.html %}

Look at what the family did every week. They agreed a small goal, cooked, asked real customers, and changed one thing about how they worked. That is all a sprint is: plan, build, show, improve, and repeat.

## 2. What a Sprint Is

A sprint is a short, fixed period, one month or less and often two weeks, in which a team builds something that works and can be shown. Three things make it a sprint:

- **A sprint goal:** one sentence that says why this sprint matters.
- **A fixed length:** the end date does not move. If something does not fit, it waits for the next sprint.
- **A usable result:** at the end, the team has working software, not a half-finished document. Scrum calls it an **increment**.

The most common framework for sprints is **Scrum**. It has three roles.

{% include diagrams/spr-roles.html %}

## 3. One Sprint, Five Events

{% include diagrams/spr-steps.html %}

Every event has a clear purpose, and a limit on its time. The daily scrum is 15 minutes. Sprint planning for a two-week sprint usually takes no more than a few hours. Short and regular is the point: the team spends its time building, and still checks its direction often.

> **Project Manager's perspective:**
>
> Protect the rhythm. When a sprint review is skipped "just this once", stakeholders stop seeing the product, and the surprises move to the end of the project, where they cost the most.

## 4. What a Good User Story Looks Like

The work in a sprint is written as **user stories**: small pieces of value, seen from the user's side.

{% include diagrams/spr-story.html %}

A good story follows **INVEST**:

- **I**ndependent: it can be built without waiting for many others.
- **N**egotiable: the details are agreed with the product owner, not fixed in stone.
- **V**aluable: a user or the business gains something.
- **E**stimable: the team can size it.
- **S**mall: it fits easily in one sprint.
- **T**estable: the acceptance criteria say how to check it.

Story points are a relative size, like the ranges in your [estimation sheet]({{ '/toolkit/plan-03/' | relative_url }}). A 5-point story is about twice a 3-point story, not five hours. And the product owner orders the backlog by value, using the same thinking as [MoSCoW]({{ '/toolkit/plan-04/' | relative_url }}).

## 5. Your Turn: Fill the Sprint

How much fits in a sprint? Start from the team's **velocity**: the points it finished in the last sprints. This team finished 38, 42 and 40, so about **40 points**. But in this sprint, the tester is on leave for half of it. The team has 45 of its usual 50 person-days, so its **capacity** is about 40 &times; 45 &divide; 50 = **36 points**.

{% include diagrams/spr-game.html %}

Two habits are worth keeping. First, the stories that serve the sprint goal go in first, even when another story looks more exciting. Second, a sprint that is filled to the last point has no room for surprises, and in IT there are always surprises.

## 6. The Sprint Board and the Daily Scrum

The sprint board shows every story in the sprint, in three columns: **To do, In progress, Done**. Many teams also limit the work in progress: for example, no more than three stories in progress at once. It feels slower, but stories get finished instead of all being "90% done".

The daily scrum is where the team looks at the board together, for 15 minutes. It is easy to get it wrong:

| A daily scrum that helps | A daily scrum that does not |
|---|---|
| The developers plan the next day, toward the sprint goal | Each person reports status to the Project Manager |
| Blockers are named, and solved after the meeting by the people involved | A technical problem is solved in detail, while eight people wait |
| It ends after 15 minutes | It slowly becomes a one-hour meeting |
| The board is updated before it starts | Nobody knows which stories are really done |

Blockers that the team cannot solve itself go to the Scrum Master, and some become issues in your [RAID log]({{ '/toolkit/run-01/' | relative_url }}).

## 7. Reading a Burndown Chart

A burndown chart shows the points left in the sprint at the end of each day. It does not judge the team. It starts a conversation.

{% include diagrams/spr-burn.html %}

{% include diagrams/spr-download.html %}

## 8. Real Projects, First Sprints

The first sprint sets the tone. Its goal should be small, valuable and something real users can see. Here are six typical IT projects.

| Project | A good first sprint goal | Why it works |
|---|---|---|
| **ERP system moved to the cloud** | One real month-end report runs on the new platform, with test data | The big move is planned in phases. Sprints suit the reports and integrations, which change often |
| **HR management system (HRMS)** | Employees can apply for leave, and managers can approve it | One complete task, used by everyone, gives fast feedback |
| **Learning platform (LMS)** | A new joiner can log in, find a compliance course and finish it with the quiz | The heart of the product, from start to end |
| **Mobile health app** | A patient can book an appointment with one doctor, in a test environment | Small, real, and safe to show to doctors early |
| **Online examination system** | 100 test candidates take a 10-question mock exam | Proves the full flow before scaling to thousands |
| **Marketplace for local sellers** | A seller lists a product, and a buyer pays for it with a test payment | Shows both sides of the market working together |

Notice that each goal is a thin slice through the whole system, not "build the database" or "design all the screens". A slice that works teaches the team far more than a layer that is complete.

## 9. Where the Project Manager Fits

Scrum has no role called "Project Manager". Yet most organizations that use sprints still have Project Managers, especially on larger or hybrid projects. What they usually do:

- **Look after what sits outside the team:** budget, contracts, vendors, approvals and other teams' dependencies.
- **Connect the sprints to the big picture:** release dates, the roadmap and reports to the steering committee.
- **Remove blockers** that are bigger than the team, together with the Scrum Master.
- **Look after the stakeholders,** so the right people come to the sprint reviews.

What they do not do: assign tasks to developers, or change the sprint backlog without the product owner. When a project mixes a predictive plan with sprints, read [Choose your approach]({{ '/toolkit/start-03/' | relative_url }}) for how the two fit together.

## 10. PMP Corner

About half of the PMP exam is about agile and hybrid ways of working. Here is your small dictionary.

| On this page | In PMP and agile language |
|---|---|
| The weekly rhythm | **Sprint**, or **iteration** |
| Why this sprint matters | **Sprint goal** |
| All the work the product may need | **Product backlog** |
| The work chosen for one sprint | **Sprint backlog** |
| The working result of a sprint | **Increment** |
| The team's checklist for "finished" | **Definition of done** |
| Points finished per sprint | **Velocity** |
| What the team can do in this sprint | **Capacity** |
| The chart of points left | **Burndown chart** |
| The person who orders the backlog | **Product owner** |
| The person who helps the team work well | **Scrum Master**, a **servant leader** |
| Looking back to improve | **Retrospective** |
| Making the backlog clearer and ready | **Backlog refinement** |

**The trap:** in exam questions about agile teams, the Project Manager or Scrum Master is a **servant leader**. The best answer is usually to **coach, facilitate and remove blockers**, not to assign tasks or decide for the team. New requests go to the **product owner**, who orders the backlog. And the sprint is not made longer to fit more work: unfinished stories go back to the backlog.

{% include diagrams/spr-exam.html %}

## 11. What Goes Wrong on Real Projects

| What goes wrong | What it looks like | What experienced Project Managers do |
|---|---|---|
| Stories that are too big | One story takes the whole sprint, and is still not done | Split stories until each fits in a few days |
| No sprint goal | The sprint is a list of unrelated tasks | Agree one sentence that says why this sprint matters |
| Overfull sprints | Every sprint ends with half the stories unfinished | Plan to the real capacity, with leave taken out |
| Work added during the sprint | The burndown line goes up, and the goal is missed | Send new requests to the product owner for the next sprint |
| "Done" means different things | Stories come back from testing again and again | Write the definition of done, and use it for every story |
| A daily status meeting | 45 minutes of reporting to the Project Manager | Keep it 15 minutes, for the team, about the goal |
| Retrospectives without action | The same problems in every sprint | One or two improvements, each with an owner, checked next time |

> **Project Manager's perspective:**
>
> Velocity is a planning tool, not a target. When a team is pushed to show higher velocity, the points get bigger, not the work. Use it to plan honestly, and never to compare one team with another.

## 12. Start Today

If your team works in sprints, look at the current sprint and ask three questions: Can everyone say the sprint goal in one sentence? Was the plan based on capacity, with leave taken out? Does everyone agree what "done" means? If any answer is no, raise it at the next retrospective.

{% include diagrams/spr-checklist.html %}

## Key Takeaways

1. A sprint is a short, fixed period that ends with something working that users can see.
2. The product owner decides what comes first, the developers decide how, and the Scrum Master helps both.
3. Write work as user stories with acceptance criteria, small enough to finish in a few days.
4. Plan from capacity: the average velocity, adjusted for leave and holidays.
5. The goal stories go in first. Leave a small buffer for surprises.
6. A story is done or not done. Unfinished stories go back to the backlog.

## Let's Discuss

**What is the one thing that made sprints work, or fail, on a team you have worked with?**

Share your story in the comments on LinkedIn. Please leave out company and client names.
