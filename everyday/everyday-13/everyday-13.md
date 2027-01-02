---
title: "How to Use a Burn-up Chart, Explained With the Diwali Cleaning List"
description: "Four weeks before Diwali, the family has finished 44 cleaning jobs, yet 42 are still left, because the list keeps growing. Learn why a burn-up chart shows what a burndown hides, read four shapes, forecast a finish as a range, play on track, scope problem or delivery problem, practise for the PMP, and take the free Excel burn-up tracker."
section: everyday
number: "13"
stage: everyday
topic: "Burn-up chart and forecast"
permalink: /everyday/everyday-13/
image: /everyday/everyday-13/images/cover-illustration.png
image_alt: "Illustration: Dad says: 42 left, almost there! The Project Manager points to a board titled Diwali cleaning: week 4, done 44 jobs, list 86 jobs, added 26, left 42, at this pace week 14, and says: the list keeps growing too. Three lamps glow on the floor. Below are four labels: Scope, Done, Gap and Forecast."
---
Six weeks before Diwali, your family writes the cleaning list: the kitchen, the windows, the cupboards, the balcony, the bathrooms. **Sixty jobs in six weeks.** Ten a week. Easy.

The family works hard every weekend, and finishes about eleven jobs a week. But every few days someone has a new idea. "Clean the ceiling fans too." "The loft has not been touched for years." "Let's paint the gate."

At the end of week 4, Dad counts the jobs left: **42.** "A whole month," he says, "and the list is only 18 jobs shorter. We are far too slow."

He is wrong, and right. The family finished **44 jobs**, more than planned. But the list grew by **26**. One number, "jobs left", mixed two very different stories together. Project Managers separate them with two lines on one chart. It is called a **burn-up chart.**

## 1. Almost There?

{% include diagrams/bup-comic.html %}

Look at the last card. Nobody in the family was lazy. But at this pace the lines meet in week 14, and Diwali is in week 6. The useful question is no longer "why are we slow?" but "which jobs really must be done before Diwali?"

## 2. Two Lines, Not One

Many teams already know the burndown chart, which shows the work left in a sprint. (The [sprint planner]({{ '/everyday/everyday-01/' | relative_url }}) explains how to read one.) A burn-up chart draws the same work differently.

{% include diagrams/bup-vs.html %}

A burn-up chart has four parts, and each one answers a question:

- **The scope line** (the top line): how much work is in the release today? It moves up when work is added, and down when work is removed.
- **The done line** (the bottom line): how much work is finished, by the definition of done? It should only ever go up.
- **The gap** between them: how much is left.
- **Where the lines will meet**: when the release will be finished, if both lines keep their pace.

## 3. An Example: The Marketplace Release

Here is a real kind of IT project: a marketplace app where local sellers, such as grocers, tailors and bakeries, list their products, and customers order for home delivery. Release 1 is planned as **ten two-week sprints**, from 3 January to **21 May 2028**, with **280 story points** of features. The team expects about 28 points a sprint, so 280 points fit exactly.

The status after sprint 6:

| Sprint | Done this sprint | Done in total | Scope added | Total scope | Points left |
|---|---:|---:|---|---:|---:|
| Start | | 0 | | 280 | 280 |
| 1 | 24 | 24 | +8 discount codes for sellers | 288 | 264 |
| 2 | 30 | 54 | +8 GST invoices | 296 | 242 |
| 3 | 28 | 82 | +10 Hindi and Tamil | 306 | 224 |
| 4 | 32 | 114 | +8 seller ratings | 314 | 200 |
| 5 | 26 | 140 | +12 bulk upload from Excel | 326 | 186 |
| 6 | 30 | 170 | +8 delivery slots, −4 wishlist sharing moved out | 330 | 160 |

Look at the last column first. In six sprints, the points left fell by only 120, or 20 a sprint. On a burndown chart, that looks like a slow team that will need 8 more sprints. The sponsor's first question would be: "Why is the team so slow?"

Now look at the other columns. The team finished 170 points, about 28 a sprint: exactly what was planned. Meanwhile, 50 points were added. Every one was a sensible request, and each was accepted on its own. Nobody added them up.

{% include diagrams/bup-chart.html %}

## 4. Four Shapes to Recognise

With a little practice, you can read a burn-up chart in a few seconds. These four shapes come up again and again.

{% include diagrams/bup-shapes.html %}

> **Project Manager's perspective:**
>
> When a date slips, people look at the team first. Look at the scope line first. If the done line is steady and the scope line is rising, the team does not need pressure; the release needs a decision. That decision belongs to the product owner and the sponsor, and the burn-up chart is how you show them it is theirs.

## 5. Forecast a Range, Not a Date

The burn-up chart is also the simplest forecasting tool a Project Manager has. No software is needed: only the pace of the two lines.

{% include diagrams/bup-forecast.html %}

For the marketplace, the Project Manager reports: **"The team is delivering at the planned pace of about 28 points a sprint. Scope has grown by 50 points, and is still growing by about 8 a sprint. At this rate, Release 1 finishes in sprint 14, around mid-July, with a range of sprint 13 to 17. To release on 21 May, we need to stop adding scope and move about 47 points to Release 2. We recommend..."** The sponsor learns where the problem is, what it costs and what the choices are, in four sentences.

## 6. Your Turn: On Track, Scope Problem or Delivery Problem?

{% include diagrams/bup-game.html %}

Notice the pattern. Half of these charts have nothing wrong with the team at all. If you had only looked at "points left", you would have asked the wrong people the wrong question.

{% include diagrams/bup-download.html %}

## 7. When the Lines Will Not Meet

When the forecast is later than the target, the Project Manager's job is to give the sponsor options, with numbers. For the marketplace, four sprints remain before 21 May. At 28 points a sprint, that is room for about 113 points. 160 are left.

| Option | What it means | Forecast finish |
|---|---|---|
| **Carry on as now** | Scope keeps growing by about 8 points a sprint | Sprint 14, around 16 July 2028 (range: sprint 13 to 17) |
| **Close the release to new scope** | New requests wait for Release 2 | Sprint 12, around 18 June 2028 (160 ÷ 28 = 6 more sprints) |
| **Close it and move about 47 points** | The product owner moves the lowest-value features to Release 2, for example with [MoSCoW]({{ '/toolkit/plan-04/' | relative_url }}) | Sprint 10, 21 May 2028, as planned |
| **Move the date** | Keep all the scope and release later | Sprint 12 to 14, depending on scope |
| **Add people** | Newcomers need weeks to learn, and the team's time to help them | Usually slower first, faster much later |

The last row surprises many sponsors. Fred Brooks, who managed a very large software project at IBM, wrote in *The Mythical Man-Month* (1975) that "adding manpower to a late software project makes it later". It is not always true, but in the last few sprints of a release, it usually is.

> **Project Manager's perspective:**
>
> Most sponsors, shown this table, choose the third row: close the release and move the lowest-value features. It is also the choice that feels worst before the meeting and best after it. Bring the list of candidate features to move, already ranked by the product owner, so the decision can be made in the room.

## 8. Burn-up on Every Kind of Project

A burn-up chart does not need story points or sprints. It needs only something you can count as "done", and a total that can change.

| Project | What the done line counts | What usually moves the scope line |
|---|---|---|
| **ERP system moved to the cloud** | Data objects migrated and reconciled | Old data nobody knew about, found during the loads |
| **HR management system (HRMS)** | Offices configured and accepted | New offices, or local leave rules discovered late |
| **Learning platform (LMS)** | Courses accepted against the content checklist | Departments adding courses after the plan was agreed |
| **Mobile health app** | User stories that meet the definition of done | Requests after sponsor demos |
| **Online examination system** | Test cases passed | New test cases for defects found in earlier cycles |
| **Marketplace for local sellers** | Features accepted by the product owner | Sales and marketing ideas from sellers |

If your project uses earned value, the burn-up chart tells the same story without money. The [earned value tracker]({{ '/everyday/everyday-12/' | relative_url }}) adds what a burn-up cannot show: whether each rupee is buying a rupee of work.

## 9. Where the Project Manager Fits

- **Set it up:** agree with the product owner what counts as scope, how it is sized and what "done" means. Record the starting scope.
- **Log every scope change:** its size, its reason, who asked for it and who accepted it. Large changes go through a proper [change request]({{ '/toolkit/run-03/' | relative_url }}).
- **Update it every sprint:** the two totals on the same day, from the team's tool.
- **Report the forecast:** in the [status report]({{ '/toolkit/run-02/' | relative_url }}), give the pace, the scope growth, the forecast range and, when the lines will not meet by the target, the options.
- **Keep it visible:** a burn-up chart on the team's wall or dashboard stops the same surprise from being discovered again and again.

## 10. PMP Corner

The exam expects you to read these charts, and to use them to forecast.

| Term | What it means | Marketplace |
|---|---|---|
| **Burn-up chart** | Two lines over time: total scope, and work completed | Scope 330, done 170 after sprint 6 |
| **Burndown chart** | One line over time: work remaining | 280 falling to 160 |
| **Velocity** | Work a team completes in one iteration, in its own units | About 28 points a sprint |
| **Throughput** | Items finished per period, common on kanban teams | Stories done per week |
| **Scope creep** | Scope growing without a proper decision about time, cost or other scope | 50 points in six sprints |
| **Definition of done** | The agreed checklist that makes an item count as done | Coded, tested, reviewed, accepted |
| **Information radiator** | A chart or board placed where everyone can see it | The burn-up on the team's dashboard |

In the PMBOK Guide, Eighth Edition, burn charts help measure progress in the **Schedule** performance domain, and the scope line links to the **Scope** domain and to change control.

**The trap:** velocity is not a score. Points are relative to each team, so the velocities of two teams cannot be compared, and a target on velocity only makes estimates grow. Use it to forecast one team's work. And when you forecast, remember the scope line: average velocity divided into the points left is only the answer when scope stops changing.

{% include diagrams/bup-exam.html %}

## 11. What Goes Wrong on Real Projects

| What goes wrong | What it looks like | What experienced Project Managers do |
|---|---|---|
| Burndown only, for a whole release | "The team is slow", when scope has grown | Use a burn-up for releases; keep burndowns for single sprints |
| Scope changes nobody records | The top line is redrawn each sprint, with no history | Log every change, with its size and who accepted it |
| Done means "nearly done" | The done line jumps, then falls when stories reopen | Count only work that meets the definition of done |
| One date instead of a range | The date is missed, and trust is lost | Forecast a range from the slowest and fastest pace |
| Comparing teams by velocity | Estimates grow, and delivery does not | Compare delivered value and forecasts, never points |
| Bad news with no options | The sponsor hears "late" and nothing else | Bring the options table, with the finish for each |

> **Project Manager's perspective:**
>
> A burn-up chart is honest in a way that makes some meetings uncomfortable. It shows that the date moved because of choices made in meetings, not because of the team. That is exactly why it is useful: it moves the conversation from blame to decisions.

## 12. Start Today

Take your current release or project. Write down two numbers for each of the last few sprints or weeks: the total scope, and the work done. Draw them as two lines. If the top line has moved, add up how much, and ask who decided each change. You now know whether your next conversation is with the team, or with the sponsor.

{% include diagrams/bup-checklist.html %}

## Key Takeaways

1. A burn-up chart has two lines: total scope and work done. The gap is what is left; where the lines meet is the finish.
2. A burndown mixes finished work with added work. Use it for a sprint; use a burn-up for a release or a project.
3. Judge the team by the done line, and the decisions by the scope line.
4. Forecast with the pace minus the scope growth, and give a range from the slowest and fastest pace.
5. When the lines will not meet by the target, give the sponsor options with a finish for each.
6. Log every scope change, and count only work that meets the definition of done.

## Let's Discuss

**Have you seen a team blamed for being slow, when the real problem was scope that kept growing? How did the conversation change once the numbers were visible?**

Share your story in the comments on LinkedIn. Please leave out company, client and colleague names.
