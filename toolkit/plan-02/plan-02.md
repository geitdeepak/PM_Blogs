---
title: "How to Build a Work Breakdown Structure (WBS), Explained With a House Move"
description: "Everybody packed a room, and nobody packed the balcony. Pack your WBS in BOXES, check a draft for a learning platform, practise for the PMP, and take the free Excel template."
section: toolkit
number: "02"
stage: plan
topic: "Work breakdown (WBS)"
permalink: /toolkit/plan-02/
image: /toolkit/plan-02/images/cover-illustration.png
image_alt: "Illustration: moving boxes with codes such as 1.1.1 and 1.2.1 stand in front of a small moving truck. A plant waits on its own beside the boxes. Your sister asks: who packed the balcony? The Project Manager stands beside a poster with a tree of boxes and says: first the whole, then the parts. Below are five labels: big to small, one owner, exactly 100%, end results and small enough."
---
Your family is moving house. The list on the wall says one thing: "Pack the house."

Your sister takes the kitchen. You take the bedrooms. Mum takes the living room. Every room is packed well.

Then, on moving day, Mum asks: "Who packed the balcony plants?" And in the evening, in the new house, the internet does not work. Nobody moved it, because it was not in any room.

This is why projects need a **work breakdown structure (WBS)**. It is the first step from a big goal to work that people can estimate, plan and finish. Almost everything that comes later in planning is built on it.

## 1. Who Packed the Balcony?

{% include diagrams/wbs-move.html %}

A **work breakdown structure** splits the total work of a project into smaller and smaller parts, level by level. The top is the whole result. The bottom level is made of **work packages**: pieces small enough to estimate, give to one owner, and check.

Two words in the definition matter most. *Total*: every piece of work belongs somewhere in the tree. And *results*: the WBS describes what the project delivers, not yet how and when the team does it.

## 2. From the Whole House to the Boxes

{% include diagrams/wbs-house.html %}

Look at the numbers. Every box has a code, and the code shows where it lives: 1.3.1 is the first box under the third branch. These codes become the address of the work in every plan that follows.

## 3. Pack Your WBS in BOXES

{% include diagrams/wbs-letters.html %}

The X is the rule that people break most often. The PMI calls it the **100% rule**: the WBS holds all of the work, and the children of each box add up to exactly 100% of their parent. Nothing missing, nothing extra.

## 4. Check This Draft WBS

Now we go to the office: the learning platform for 900 employees, with a go-live on 1 April. A colleague has made a first WBS. It looks complete. It is not.

{% include diagrams/wbs-game.html %}

Every one of these mistakes looks small on paper. On a real project, each one becomes a surprise: a task without a budget, work done twice, or a feature that the sponsor never agreed to.

## 5. The Fixed WBS and Its Dictionary

Here is the same project after the review. Notice the new branch at the end, and the data move split into pieces.

{% include diagrams/wbs-fixed.html %}

A tree only shows the names. The details of each work package go into the **WBS dictionary**: one short entry for every box.

{% include diagrams/wbs-tag.html %}

{% include diagrams/wbs-download.html %}

## 6. Two Ways to Draw Level 2

You can organize the second level in two ways. Both are correct.

| Level 2 by | Example for the learning platform | Good when |
|---|---|---|
| **Main results** | Platform, Data, Courses, Testing, Training and go-live | The parts are built in parallel by different teams |
| **Phases** | Design, Build, Test, Go-live | The project moves through clear steps, one after another |

Whichever you choose, the levels below are results, and the 100% rule still applies. Many Project Managers put project management itself in its own branch, so that the plan, the reports and the meetings get time and budget too.

## 7. Real Projects, Level 2

Here is how level 2 can look for six kinds of IT projects. Each one starts with the same question: what must exist at the end?

| Project | Level 2 of the WBS |
|---|---|
| **ERP system moved to the cloud** | Project management, Cloud servers and network, Security, Data move, Applications, Testing, Cut-over weekend, Support after the move |
| **HR management system (HRMS)** | Project management, Employee records, Leave, Payroll, Self-service screens, Data move, Training, Go-live |
| **Learning platform (LMS)** | Project management, Platform, Data, Courses, Testing, Training and go-live |
| **Mobile health app** | Project management, Patient app, Doctor screens, Patient data and privacy, Approvals, Testing, Launch |
| **Online examination system** | Project management, Question bank, Exam engine, Exam security, Results, Testing, Exam-day support |
| **Company website on AWS** | Project management, Pages and content, Design, Hosting on AWS, Forms, Search and analytics, Launch |

Notice the boxes that are easy to forget: data move, security, training, support after go-live, and project management. They rarely appear in the first idea, and they always appear in the real work.

> **Project Manager's perspective:**
>
> Build the WBS with the team, not for the team. The people who do the work find the missing boxes in minutes. A Project Manager alone finds them in month four.

## 8. From Boxes to Tasks

The WBS is not yet a task list, and it has no dates. It is the base on which the rest of the plan is built.

{% include diagrams/wbs-flow.html %}

This is why a weak WBS is so expensive. If a box is missing, its activities are missing, its estimate is missing, and nobody has time for it in the schedule.

## 9. PMP Corner

The ideas are the same in the exam, but the words are different. Here is your small dictionary.

| On this page | In PMP language |
|---|---|
| The tree of boxes | **Work breakdown structure (WBS)** |
| Splitting a box into smaller boxes | **Decomposition** |
| The smallest boxes | **Work packages** |
| Exactly 100% | **The 100% rule** |
| The tag on each box | **WBS dictionary** |
| A branch where cost and progress are tracked for a manager | **Control account** |
| A box for later, not yet split | **Planning package** |
| Detail for the near work, less for the far work | **Rolling wave planning** |

**The scope baseline** is made of three parts: the approved scope statement, the WBS, and the WBS dictionary. After approval, it changes only through change control. The [change request tool]({{ '/toolkit/run-03/' | relative_url }}) shows how.

**The trap:** the WBS is not a schedule and not a list of activities. It has no dates and no order, and its boxes are results, not actions. In the exam, an answer that "creates the WBS" from tasks with verbs, or that adds work to the WBS without change control, is usually wrong. And the WBS is made with the team, not by the Project Manager alone.

{% include diagrams/wbs-exam.html %}

## 10. What Goes Wrong on Real Projects

| What goes wrong | What it looks like | What experienced Project Managers do |
|---|---|---|
| The WBS is a task list | 300 lines, and every line starts with a verb | Results first. The activities come later, in the schedule |
| The Project Manager writes it alone | The team sees it at the kick-off, and finds gaps at once | Build it with the team: sticky notes on a wall, one hour |
| The forgotten boxes | No box for the data move, training, go-live support or project management | Use a checklist of work that people often forget |
| Too deep, too early | Level six for work that starts in nine months | Rolling wave: detail the next months, keep later work as planning packages |
| It lives on a slide | The WBS uses one set of names, and the schedule uses another | Use the same codes in the schedule, the budget and the status report |
| Changes skip the WBS | New work appears in the plan, but never in the WBS | Every approved change request updates the WBS and its dictionary |

> **Project Manager's perspective:**
>
> If it is not in the WBS, it is not in the plan, not in the budget, and not in anybody's week.

## 11. Start Today

Take your current project and a stack of sticky notes. With two people from the team, write level 2 in 15 minutes. Then ask one question: "What work is not in any box?" Write the answers down. They are your missing balcony plants.

{% include diagrams/wbs-checklist.html %}

## Key Takeaways

1. A WBS splits the total work into smaller parts, level by level, down to work packages.
2. Remember BOXES: big to small, one owner, exactly 100%, end results, small enough.
3. The 100% rule: all the work is in the tree, and nothing outside the scope.
4. Name boxes with results. The actions come later, in the schedule.
5. Write the details of each work package in the WBS dictionary, including what is not included.
6. Build it with the team, and use the same codes in every plan that follows.

## Let's Discuss

**What is the work that your projects forget most often?**

Data move, training, support after go-live, or something else? How do you make sure it gets its own box?

Share your story in the comments on LinkedIn. Please leave out company and client names.
