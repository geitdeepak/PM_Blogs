---
title: "How to Write a Product Backlog and User Stories, Explained With Dadi Moving In"
description: "Dadi is moving in, and the family's wish list starts with a big new TV, until someone asks Dadi. Learn to write user stories from real needs, add acceptance criteria, split big stories, keep a healthy backlog, run refinement, play ready, split it or rewrite it, practise for the PMP, and take the free Excel product backlog."
section: everyday
number: "14"
stage: everyday
topic: "Product backlog and user stories"
permalink: /everyday/everyday-14/
image: /everyday/everyday-14/images/cover-illustration.png
image_alt: "Illustration: Dad says: make it comfortable for Dadi! The Project Manager points to a board titled Dadi's room: backlog, with night light done, no stairs done, video calls doing, pill box next and new TV later, and says: let's ask Dadi first. A lamp stands on the right. Below are four labels: Who, What, Why and Done when."
---
Dadi, your grandmother, is moving in with the family next month. Dad says it at dinner: **"Let's make the house comfortable for her."**

Everyone agrees, and everyone has ideas. A big new TV for her serials. A recliner. A swing in the garden. New curtains. A welcome party. The list grows all evening, and every item on it is a kind thought.

Nobody has asked Dadi.

When someone finally calls her, the answers are different. She wakes up twice a night, and the way to the bathroom is dark. The stairs hurt her knees. She misses talking to her friends in the village. Her morning and evening medicines get mixed up. Not one of these was on the family's list.

IT projects make the same mistake every day. "Make it comfortable for Dadi" becomes "leave management in the new HRMS", and the team builds what it imagines. The fix is a **product backlog written as user stories**: small pieces of work, each written from the side of the person who needs it, with a clear way to know when it is done.

## 1. Make It Comfortable

{% include diagrams/bkl-comic.html %}

Look at what changed in the third card. "Make it comfortable" cannot be finished; nobody knows when it is done. "A light when I get up at night, on within 2 seconds" can be bought, fitted and tested in one afternoon.

## 2. Three Parts, and a Fourth

A user story is one short sentence with three parts. The [sprint planner]({{ '/everyday/everyday-01/' | relative_url }}) introduced the format and the INVEST test; here we go further.

{% include diagrams/bkl-card.html %}

A story card is not a specification. Ron Jeffries, one of the founders of Extreme Programming, described a story in 2001 as **three Cs**:

- **Card:** the short sentence, small enough to fit on an index card. It is a promise to have a conversation.
- **Conversation:** the team, the product owner and the users talk about it, and the details come out.
- **Confirmation:** the acceptance criteria, which record what was agreed and how it will be checked.

If your backlog has cards but no conversations, the team is guessing. If it has conversations but no confirmation, nobody can prove the work is done.

## 3. Acceptance Criteria: How Everyone Knows It Is Done

Acceptance criteria turn a story into examples that anyone can check. A simple way to write them comes from behaviour-driven development: **Given** a situation, **when** someone does something, **then** this happens.

{% include diagrams/bkl-ac.html %}

Two terms are often confused:

| | Acceptance criteria | Definition of done |
|---|---|---|
| **Applies to** | One story | Every story |
| **Says** | What this story must do | The quality every story must reach |
| **Example** | "Holidays are not counted in the leave days" | "Code reviewed, tested, works on phones used in the company, help text updated" |
| **Who writes it** | The product owner with the team, and ideally a user | The team, with the organisation's standards |

Good criteria also make testing much easier later. When the users test the system before go-live, the same examples become their test cases; see [user acceptance testing]({{ '/toolkit/finish-03/' | relative_url }}).

## 4. An Example: Leave in the New HRMS

Here is a real kind of IT project: a company of **2,000 people in 12 offices** is replacing paper leave forms with a new HR management system. The HR head's request is one line: **"Leave management in the new HRMS."**

That line is the family's "make it comfortable". So the product owner does what the family finally did: asks the people who will use it.

| Who was asked | What they said | The story it became |
|---|---|---|
| **Employees** | "I fill in a form, find my manager, and then wait a week" | As an employee, I want to apply for casual leave from my phone, so that I do not need a paper form or to find my manager |
| **Managers** | "Requests reach me days late, and I do not know who else is away" | As a manager, I want to see who else in my team is on leave on those dates, so that I do not approve too many people at once |
| **HR officers** | "Every office has different holidays, and we count leave by hand" | As an HR officer, I want to load each office's holiday calendar, so that leave that crosses a holiday is counted correctly |
| **Payroll** | "We re-type approved leave into payroll every month" | As a payroll officer, I want approved leave to reach payroll automatically, so that salaries are correct without re-typing |

Twelve conversations later, the top of the backlog looks like this. The team finishes about 30 points a sprint, and splits any story bigger than 8 points.

| Order | Story, in short | Points | Status |
|---:|---|---:|---|
| 1 | Employee applies for casual leave from the phone | 5 | Ready |
| 2 | Manager approves or rejects from a notification | 3 | Ready |
| 3 | Employee sees the leave balance for each type | 2 | Ready |
| 4 | Employee applies for half a day | 3 | Ready |
| 5 | HR loads each office's holiday calendar | 5 | Ready |
| 6 | Spike: find out how payroll accepts leave data, in two days | 2 | Ready |
| 7 | A manager's requests go to a deputy during the manager's leave | 8 | Ready |
| 8 | Manager sees who else is on leave on those dates | 5 | Ready |
| 9 | Approved leave reaches payroll automatically | 13 | Refining: criteria wait for the spike |
| 10 | Monthly leave report by department | ? | Idea |
| 11 | Apply for leave on the laptop | 20 | Idea: too big, split later |
| 12 | Year-end leave encashment | | Idea |

Notice item 6. Nobody can estimate the payroll story until they know how payroll accepts data, so the team first does a **spike**: a short, time-boxed piece of research whose result is knowledge, not a feature.

## 5. Too Big? Split It

A story that does not fit in one sprint cannot be finished, shown or tested on its own. It must be split, and split the right way: **every piece must still give a user something.** Splitting into "design", "build" and "test" gives three pieces that nobody can use, and nothing is done until the last one.

Mike Cohn, one of the best-known writers on user stories, groups the useful ways to split into five, easy to remember as **SPIDR**:

| Split by | What it means | HRMS example |
|---|---|---|
| **Spike** | Research first, when the team cannot estimate | Find out how payroll accepts leave data, then estimate the payroll story |
| **Paths** | The usual path first, other paths as separate stories | Apply with enough balance first; not enough balance, next |
| **Interfaces** | One device or channel at a time | Apply from the phone first, then from the laptop |
| **Data** | One type of data at a time | Casual leave first, then sick leave, then earned leave |
| **Rules** | The simple rule first, the complex rules later | Full days first; then half days; then the rule for leave around a weekend |

## 6. Your Turn: Ready, Split It or Rewrite It?

{% include diagrams/bkl-game.html %}

Notice that two of the six were not stories at all. A vague wish and a technical task both look like backlog items, and both hide the question the team most needs answered: who needs this, and why?

{% include diagrams/bkl-download.html %}

## 7. A Healthy Backlog

A backlog is not a list where every item is written in the same detail. It is shaped like an iceberg: small and detailed at the top, big and rough below.

{% include diagrams/bkl-iceberg.html %}

A good rule of thumb is **about two sprints of ready work** at the top. Less than one, and the team walks into sprint planning with stories nobody understands. Many more, and the detail will be out of date before it is used.

The HRMS team has 33 points of ready stories, at about 30 points a sprint: **1.1 sprints of ready work.** Enough for the next sprint, but not for the one after. The most useful thing this week is to finish the spike, so that the payroll story can be refined.

## 8. Refinement, Every Week

Stories become ready in **backlog refinement**: a regular session where the product owner and the team look at the top of the backlog together. The Scrum Guide describes refinement as an ongoing activity; many teams spend about a tenth of their time on it, a figure an earlier version of the guide suggested.

{% include diagrams/bkl-agenda.html %}

> **Project Manager's perspective:**
>
> When sprints keep missing their goal, look one step earlier: at refinement. Stories that enter a sprint without criteria come out of it late, or wrong. Protecting one hour a week for refinement, with the product owner and at least one real user in the room, is often the cheapest improvement a Project Manager can make.

## 9. Real Projects, Real Requests

Every IT project starts with requests that sound like "make it comfortable". The first good story usually comes from asking one user one question.

| Project | The request as it first arrives | A better first story |
|---|---|---|
| **ERP system moved to the cloud** | "Finance reports in the new system" | As a finance controller, I want the monthly trial balance on the first working day, so that I can close the month on time |
| **HR management system (HRMS)** | "Leave management" | As an employee, I want to apply for casual leave from my phone, so that I do not need a paper form |
| **Learning platform (LMS)** | "Better course pages" | As a student, I want to continue a course where I stopped, so that I do not search for my place every time |
| **Mobile health app** | "Appointments module" | As a patient, I want to book a slot with my usual doctor, so that I do not wait on the phone |
| **Online examination system** | "Secure exams" | As an exam controller, I want each student's paper to lock when the time ends, so that nobody gets extra minutes |
| **Marketplace for local sellers** | "Seller onboarding" | As a grocer, I want to list my products by uploading my existing price list, so that I do not type 300 items |

## 10. Where the Project Manager Fits

On an agile team, the product owner owns the backlog and its order. The Project Manager makes sure the backlog works for the whole project.

- **Get the right people talking:** arrange access to real users for the product owner and the team, especially users who are hard to reach, such as payroll or branch staff.
- **Protect refinement:** a fixed hour every week, with the right people, and no cancelling when the sprint gets busy.
- **Connect priority to the business:** help the product owner and the sponsor agree what matters most; [MoSCoW]({{ '/toolkit/plan-04/' | relative_url }}) is a simple way to do it.
- **Watch the scope:** when new stories change an agreed release date or budget, use a proper [change request]({{ '/toolkit/run-03/' | relative_url }}), and show the effect on the [burn-up chart]({{ '/everyday/everyday-13/' | relative_url }}).
- **Watch the readiness:** if ready work falls below one sprint, raise it before sprint planning, not during it.

## 11. PMP Corner

| Term | What it means |
|---|---|
| **Product backlog** | The ordered list of everything the product may need. The single source of work for the team |
| **User story** | A short description of a need, from the side of the person who has it: who, what and why |
| **Epic** | A story too big for one sprint, to be split before it is worked on |
| **Acceptance criteria** | The conditions one story must meet to be accepted |
| **Definition of ready** | A team's checklist for a story to enter a sprint: clear, small enough, with criteria |
| **Definition of done** | The quality checklist that every story must meet to count as done |
| **Backlog refinement** | The ongoing work of adding detail, estimates and order to backlog items |
| **Spike** | A short, time-boxed piece of research to answer a question or reduce a risk |

In the PMBOK Guide, Eighth Edition, the backlog belongs to the **Scope** performance domain: on adaptive projects, scope is defined and refined through the backlog, rather than fixed at the start. The product owner, who orders it, is an important stakeholder in the **Stakeholders** domain.

**The trap:** the Scrum Guide does not mention user stories at all. It talks about product backlog items. User stories are simply the most common way to write them. And in exam questions, watch who does what: the product owner orders the backlog, the team estimates and splits, and nobody adds work to a running sprint without the team.

{% include diagrams/bkl-exam.html %}

## 12. What Goes Wrong on Real Projects

| What goes wrong | What it looks like | What experienced Project Managers do |
|---|---|---|
| Stories written without users | The team builds the new TV; Dadi needed a night light | Ask real users, and write the why in their words |
| "As a user" | Nobody knows whom to ask about the details | Name the real role: employee, manager, HR officer |
| No acceptance criteria | "Done" is argued about at the sprint review | At least two criteria before a story enters a sprint |
| Technical tasks as stories | A backlog of tables and screens, with no user in sight | Write the user's need; tasks belong inside stories |
| Splitting by phase | Design, build and test stories; nothing usable until the end | Split with SPIDR, so every piece delivers something |
| Everything detailed up front | Months of documents, out of date before use | Detail only the top two sprints |
| A backlog that only grows | Hundreds of old ideas; nobody reads past the top 20 | Remove or archive what will never be done |

> **Project Manager's perspective:**
>
> A short backlog is a healthy backlog. If an idea has sat at the bottom for six months, it is not a plan; it is a memory. Agree with the product owner to archive it. If it matters, someone will ask for it again, with a better why.

## 13. Start Today

Take the top five items in your current backlog. For each one, ask three questions: **Who exactly needs it? Why? How will we know it is done?** If you cannot answer one of them, you have found the agenda for your next refinement session, and probably the person you need to call.

{% include diagrams/bkl-checklist.html %}

## Key Takeaways

1. A user story has three parts: who, what and why. Add acceptance criteria, the fourth part that says how everyone knows it is done.
2. Stories come from conversations with real users, not from what the team imagines they need.
3. Write acceptance criteria as examples: given, when, then. Include at least one case that is not the happy path.
4. Split big stories so that every piece still delivers something: spike, paths, interfaces, data, rules.
5. Keep the backlog detailed at the top and rough below, with about two sprints of ready work.
6. Refine every week, with the product owner, the team and a real user.

## Let's Discuss

**What is the vaguest request you have seen turn into a project? What question finally made it clear what was really needed?**

Share your story in the comments on LinkedIn. Please leave out company, client and colleague names.
