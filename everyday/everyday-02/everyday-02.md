---
title: "How to Use a Kanban Board, Explained With a Phone Repair Shop"
description: "Uncle has started twelve phone repairs and finished none. A board and a limit on work in progress change that. Learn the five Kanban practices, play unblock the board, read a cumulative flow diagram, practise for the PMP, and take the free Excel Kanban board."
section: everyday
number: "02"
stage: everyday
topic: "Kanban board"
permalink: /everyday/everyday-02/
image: /everyday/everyday-02/images/cover-illustration.png
image_alt: "Illustration: in a small phone repair shop, Uncle says: I have started twelve phones! The Project Manager stands beside a board with three columns, in, fixing and ready, with a limit of three on fixing, and says: finish three, then start more. Below are four labels: See, Limit, Flow and Improve."
---
Your uncle runs a small phone repair shop. He is busy from morning to night. Every customer who walks in gets a smile, and Uncle opens their phone at once.

By Monday he has started twelve phones. Not one is ready. Customers keep calling, and every call takes him away from the work.

He is not lazy, and he is not slow. He has simply **started too much at once.** The fix is not to work harder. It is a board on the wall, and a limit.

That board has a name in IT projects: **a Kanban board.**

## 1. The Repair Shop, Stuck and Unstuck

{% include diagrams/kb-repair.html %}

Look at what changed. Uncle saw all his work in one place. He stopped starting new phones until there was room. And when a phone was stuck waiting for a part, the family dealt with it that day instead of leaving it in the pile.

## 2. What Kanban Is

Kanban is a way to manage work that **flows**: requests arrive at any time, and each one goes through the same steps. It started in factories, and today many IT teams use it for support, operations, and any work that does not fit neatly into sprints.

It rests on one surprising idea: **the fewer things you work on at once, the faster each one finishes.** Every half-finished task costs attention. Switching between twelve phones wastes the time that could finish three.

{% include diagrams/kb-steps.html %}

> **Project Manager's perspective:**
>
> Kanban does not ask you to change your roles or your process on day one. Start with how the team works today, put it on a board, and let the board show you what to improve.

## 3. Scrum or Kanban?

If you read [Sprint planning and sprint board]({{ '/everyday/everyday-01/' | relative_url }}), you may wonder when to use which.

{% include diagrams/kb-vs.html %}

A common pattern on IT projects: the team builds the product in sprints, and after go-live, the support team runs a Kanban board. That is the board you will work with in the game below. When you are choosing an approach for a whole project, read [Choose your approach]({{ '/toolkit/start-03/' | relative_url }}).

## 4. What a Good Kanban Card Looks Like

Each piece of work is one card. A card is small, but it carries everything the team needs to know at a glance.

{% include diagrams/kb-card.html %}

The **class of service** says how urgent a card is:

- **Expedite:** drop other work and do it now, such as a fault that stops users. Keep these rare, or nothing else moves.
- **Fixed date:** must be done by a date, such as a course that must be live before an audit.
- **Standard:** everything else, pulled in order from the top of To do.

## 5. Your Turn: Unblock the Board

The rule of a pull system is simple: **nobody pushes work into a column.** A person pulls the next card only when there is room under the limit. So when a new urgent card arrives on a full board, the answer is never "just start it". The answer is: what can we finish first?

{% include diagrams/kb-game.html %}

Notice the order of the moves. The board was read **from right to left**: Done first, then Testing, then In progress. Experienced teams run their daily board walk in the same order. They do not ask each person what they did yesterday. They ask each card: what does it need to move today?

## 6. The Four Numbers of Flow

A Kanban board gives you four numbers almost for free, as long as each card has its dates.

{% include diagrams/kb-measures.html %}

These numbers are tied together by a simple rule called **Little's Law**:

**Average cycle time = work in progress &divide; throughput**

On the LMS support board, the team has 5 cards in progress and finishes about 1.75 cards a week. So a card started today will take about 5 &divide; 1.75 &asymp; 3 weeks, or 14 working days. But cards used to take about 6 working days. The difference is the warning: too much work is open at once. The fastest way to shorten cycle time is not to work faster. It is to **start less, and finish what is open.**

## 7. Reading a Cumulative Flow Diagram

A cumulative flow diagram shows, week by week, how many cards are in each column. Each band is one column. You do not need to read the exact numbers. You read the **shape**.

{% include diagrams/kb-cfd.html %}

{% include diagrams/kb-download.html %}

## 8. Real Projects, Real Boards

Kanban fits wherever work arrives every day. Here are six typical IT projects, with a board that suits each one.

| Project | The board | Columns | A sensible WIP limit |
|---|---|---|---|
| **ERP system moved to the cloud** | Hypercare tickets in the first weeks after go-live | New, Analysing, Fixing, Testing, Closed | Fixing: 2 for each consultant |
| **HR management system (HRMS)** | Change requests from HR after go-live | Requested, Approved, Building, Testing, Live | Building: 3 |
| **Learning platform (LMS)** | Course uploads and support requests | To do, In progress, Testing, Done | In progress: 3, Testing: 2 |
| **Mobile health app** | Bug fixes found by doctors and patients | Reported, Fixing, Code review, Testing, Released | Code review: 2 |
| **Online examination system** | Incidents on exam day | New, Working, Waiting for the centre, Solved | Working: 1 for each support person |
| **Marketplace for local sellers** | New seller onboarding | Applied, Documents check, Catalogue set-up, Live | Documents check: 5 |

Notice that the columns match the real steps, including the waiting steps, such as "Waiting for the centre". If work often waits somewhere, make that place a column, so everybody can see it.

## 9. Where the Project Manager Fits

On a Kanban team, the Project Manager is rarely the person moving cards. What experienced Project Managers usually do:

- **Protect the WIP limits.** When a senior stakeholder asks to "just start" their request, show them the board and ask which card should wait.
- **Chase the blocked cards.** A card waiting for HR, a vendor or another team is often outside the team's power. That is exactly where a Project Manager helps. Long blocks go to the issue list in your [RAID log]({{ '/toolkit/run-01/' | relative_url }}).
- **Turn the numbers into promises.** With cycle time and throughput, you can tell users "most requests are done in about six working days", and keep your word.
- **Report the flow, not the busyness.** In a [status report]({{ '/toolkit/run-02/' | relative_url }}), cards finished and cycle time say more than "the team was very busy".

## 10. PMP Corner

Kanban is part of the agile and hybrid ideas that run through the PMP exam. Here is your small dictionary.

| On this page | In PMP and agile language |
|---|---|
| The limit on each column | **WIP limit** (work in progress) |
| Taking work only when there is room | **Pull system** |
| From start to done | **Cycle time** |
| From the request to done | **Lead time** |
| Cards finished per week | **Throughput** |
| The chart of bands | **Cumulative flow diagram (CFD)** |
| Cycle time = WIP &divide; throughput | **Little's Law** |
| Expedite, fixed date or standard | **Class of service** |
| Everyone helps the stuck card | **Swarming** |
| The step where work piles up | **Bottleneck**, or **constraint** |
| The written rules of the board | **Explicit policies** |
| Showing all the work on a board | **Visual management**, an **information radiator** |

**The trap:** when a column on the board is full, the exam's best answer is almost never "raise the limit", "add overtime" or "start more work to keep people busy". It is to **stop starting and help finish**: swarm on the bottleneck, remove the blocker, then pull new work. Kanban aims to keep the work flowing, not to keep every person 100% busy.

{% include diagrams/kb-exam.html %}

## 11. What Goes Wrong on Real Projects

| What goes wrong | What it looks like | What experienced Project Managers do |
|---|---|---|
| No WIP limits | The board is just a to-do list with 40 cards in progress | Start with a limit a little below today's number, then lower it |
| Limits that are ignored | "Just this one" becomes the rule | Agree as a team that a full column means helping, not starting |
| Hidden work | Small requests by phone and chat never reach the board | Every piece of work gets a card, even the small ones |
| Blocked cards left alone | A card sits in Testing for three weeks | Mark it red with the date, and escalate it at the board walk |
| Too many expedite cards | Everything is urgent, so nothing is | Agree who may mark a card expedite, and how many at once |
| Columns that do not match the work | Cards jump back and forth, or skip columns | Draw the board from how the work really flows |
| Numbers used to judge people | People split cards to look faster | Use the numbers to improve the system, never to compare people |

> **Project Manager's perspective:**
>
> The first week with a WIP limit feels slower. People stand idle next to a full column, and someone will say so. Hold on for two or three weeks. When cards start finishing in days instead of weeks, the team will defend the limit better than you can.

## 12. Start Today

If your team keeps a board, look at it now and ask three questions: How many cards are in progress, and is there a limit? Which card has waited the longest, and why? Is every piece of work on the board, including the small requests? Pick one answer to improve this week.

{% include diagrams/kb-checklist.html %}

## Key Takeaways

1. Kanban manages work that flows: make it visible, limit it, and improve the flow.
2. The fewer cards in progress, the faster each one finishes.
3. Work is pulled when there is room. A full column means help finish, not start more.
4. Blocked cards are marked and dealt with the same day.
5. Cycle time, lead time and throughput turn the board into honest promises.
6. Little's Law: cycle time = work in progress &divide; throughput.

## Let's Discuss

**Have you seen a team where everything was "in progress" and nothing was finished? What helped it, or what would have helped?**

Share your story in the comments on LinkedIn. Please leave out company and client names.
