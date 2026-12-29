---
title: "Schedule Management: Planning, Tracking and Controlling Project Timelines"
description: "Plan 60%, actual 40%: are we still going live on time? Episode 09 of Project Management Unplugged explains schedule management with one LMS project: dependencies, the critical path, float, estimates, the baseline and what to do when you are late."
section: episodes
number: "09"
topic: "Schedule management"
permalink: /episode-09/
image: /blogs/episode-09/images/cover-illustration.png
image_alt: "Illustration: two team members ask are we still on time, and can we just add people. The Project Manager points to a board titled are we still on time, with a timeline of red critical bars, a blue bar with dashed float, a today line and a go-live flag, and two progress bars: plan 60% and actual 40%."
quiz: /exam-prep/quiz-09/
next_episode: "Episode 10: Project Finance Management: Budgeting, Cost Control and Earned Value"
next_url: /episode-10/
---
Imagine you are managing a six-month software development project.

The project started with an approved timeline. Requirements were finalized, resources were allocated, and the development team began working to the plan.

Three months later, the situation looks different. Development is taking longer than expected. Testing cannot begin because some modules are incomplete. The infrastructure team is waiting for security approval. And the client still expects the original go-live date.

{% include diagrams/time-ask.html %}

Now what?

Do you simply ask the team to work faster? Add more people? Cut testing time? Or revise the delivery date?

This is where schedule management matters.

A project schedule is not just a list of dates and deadlines. It is a structured model of activities, dependencies, durations, resources, milestones and delivery commitments.

In this episode, we will see how Project Managers build realistic schedules, find the activities that really decide the end date, manage delays, and keep projects moving towards delivery.

## 1. What Is Project Schedule Management?

Project schedule management is the planning, development, monitoring and control of the timeline needed to complete a project.

It helps the Project Manager answer these questions:

- Which activities need to be done?
- In what order should they happen?
- How long will each one take?
- Which activities depend on others?
- Which resources are needed?
- Which activities can delay the whole project?
- Are we likely to meet the planned delivery date?

Let's go back to our LMS implementation, the same project we followed in [Episode 08]({{ '/episode-08/' | relative_url }}). The organization expects the application within six months.

The schedule must cover:

1. Requirement gathering.
2. Solution architecture.
3. UI/UX design.
4. Application development.
5. System integration.
6. Testing.
7. User acceptance testing (UAT).
8. Deployment.
9. Handover.

These activities are connected. For example, system integration testing cannot begin until the required modules and interfaces are ready enough.

**The goal is not simply to finish every task. It is to do the required work in a logical order, within an achievable timeline.**

## 2. The Schedule Performance Domain in the PMBOK Guide, Eighth Edition

Schedule is one of the seven performance domains in the PMBOK Guide, Eighth Edition. It comes right after Scope.

It focuses on delivering the project's products, services and results within the planned time.

The schedule is also:

- A communication tool.
- A way to manage stakeholder expectations.
- The basis for performance reporting.
- An early warning system for delays.
- The foundation for corrective action.

The domain has three processes:

{% include diagrams/time-three.html %}

Let's look at each one.

## 3. The Three Processes of Schedule Management

### A. Plan Schedule Management

Before building the schedule, the Project Manager decides how it will be created, maintained, monitored and controlled.

This includes:

- The scheduling method.
- The scheduling tool.
- Units of measurement, such as days or weeks.
- The level of accuracy.
- How often progress is reported.
- Control thresholds: how much slip is allowed before escalation.
- Rules for updating the schedule.
- Roles and responsibilities.

For example, the LMS project may agree that:

- Activities are tracked in a scheduling tool such as Microsoft Project.
- Progress is reviewed every week.
- A milestone slip of more than five working days is escalated to the sponsor.
- Any change to the approved baseline needs formal approval.

**Key output:** the schedule management plan.

### B. Develop Schedule

This is where the actual schedule is built.

The Project Manager works with the team to identify the activities, link them, estimate durations, check resource availability, and calculate when the project will finish.

For our LMS project, the team identifies these activities:

| Activity | Estimated duration |
|---|---:|
| Requirements gathering | 2 weeks |
| Solution design | 2 weeks |
| UI/UX design | 2 weeks |
| Development | 8 weeks |
| Integration | 3 weeks |
| System testing | 3 weeks |
| UAT | 2 weeks |
| Deployment | 1 week |

Not all of these happen one after another. Some can run in parallel, and some depend on earlier activities. Here is how the schedule looks once the links are added:

{% include diagrams/time-gantt.html %}

Notice two things. First, UI/UX design runs alongside solution design, so it does not add two more weeks. Second, the team planned to finish in 22 weeks, not 26. The difference is a **schedule reserve**: time held back for the risks that will surely appear.

**Key outputs include:**

- The project schedule.
- The schedule baseline.
- Schedule data.
- Project calendars: working days, holidays and shifts.

The schedule is developed step by step. Estimates and sequences are revised as better information arrives. To build one yourself, try the [project schedule tool]({{ '/toolkit/plan-05/' | relative_url }}).

### C. Monitor and Control Schedule

Creating a schedule is only the beginning. The Project Manager must keep comparing actual progress with planned progress.

For example, development was planned for eight weeks, but it has already taken ten.

The Project Manager must find out:

- What caused the delay?
- Is the delayed activity on the critical path?
- Will the delay affect the final delivery date?
- Can activities be done in parallel?
- Are more resources available?
- Is a revised forecast needed?

In our LMS schedule, development is on the critical path. Two weeks of delay move go-live from week 21 to week 23. The committed date of week 26 is still safe, but the reserve has shrunk from four weeks to two, with all the testing still ahead. That is the moment to act, not to relax.

The schedule should be updated with actual performance, and any change to the approved baseline should follow the change control process.

**Key activities include:**

- Tracking actual progress.
- Reviewing milestone completion.
- Monitoring dependencies.
- Evaluating schedule variances.
- Updating forecasts.
- Identifying critical delays.
- Taking corrective action.
- Communicating schedule changes.

**The goal is a realistic forecast, not a schedule that pretends the project is still on its original plan.**

> **Project Manager's perspective:** Track the schedule reserve as a number in every status report: "Four weeks of reserve at the start, two weeks left today." Sponsors understand it instantly, and it starts the right conversation weeks before a date is missed.

## 4. From the WBS to Activities and Their Sequence

Before building a schedule, the Project Manager needs to know what work must be done. This is where the work breakdown structure from [Episode 08]({{ '/episode-08/' | relative_url }}) comes in.

The WBS breaks the scope into manageable deliverables. But a WBS does not tell us **when** the work happens.

The next step is to turn each work package into activities, and then put the activities in order. A simple sequence could be:

Requirements → Solution design → UI/UX design → Development → Integration → Testing → UAT → Deployment

But some activities can overlap. For example, infrastructure set-up can start while the developers are building the application.

So the Project Manager must understand which activities:

- Must finish before another one starts.
- Can run at the same time.
- Depend on external teams or vendors.
- Need specific people or skills.
- Have fixed dates or constraints.

**A schedule built without understanding the dependencies will not stay realistic for long.** For dependencies on other teams and vendors, our [dependency tracker]({{ '/everyday/everyday-04/' | relative_url }}) shows how to follow them up week by week.

## 5. Understanding Task Dependencies

Dependencies are the logical links between activities. There are four types:

{% include diagrams/time-links.html %}

**Finish to start (FS)** is by far the most common. **Start to finish (SF)** is rare. You may see it once in a career, usually in a handover between two support arrangements.

Two related terms:

- A **lag** is a planned wait between two linked activities. For example, wait two days after deployment before the go-live announcement.
- A **lead** lets the successor start before the predecessor finishes. For example, start writing test cases one week before development ends.

Understanding dependencies helps the Project Manager put work in a logical order and find chances for parallel work.

## 6. What Is the Critical Path Method (CPM)?

This is one of the most important ideas in schedule management.

The critical path method finds the **longest path of dependent activities** through the schedule network. That longest path sets the **shortest possible duration** of the project.

Activities on the critical path usually have zero total float. A delay on any of them delays the project end date, unless the schedule is adjusted.

Here is a simple example with two parallel work streams that start together and must both finish before integration and deployment:

{% include diagrams/time-path.html %}

Path A takes 13 weeks. Path B takes 7 weeks. Path A is the critical path, and Path B has 6 weeks of float.

**Why should a Project Manager care?** Because not every delay has the same impact.

- A delay on a non-critical activity may be absorbed by its float.
- A delay on a critical activity moves the final delivery date.

CPM tells the Project Manager where to focus. Remember too that the critical path can change. If Path B slips by more than 6 weeks, it becomes the new critical path.

## 7. Understanding Float (Slack)

Float, also called slack, is the time an activity can be delayed without affecting a defined date.

- **Total float** is how long an activity can be delayed without delaying the project end date or breaking a schedule constraint.
- **Free float** is how long an activity can be delayed without delaying the early start of the very next activity.

Look at the LMS schedule again. Infrastructure set-up has one week of total float.

- If it is three days late, the go-live date does not move.
- If it is eight days late, it uses all its float and then some. The infrastructure chain becomes critical, and go-live moves by three days.

Float shows where the schedule has flexibility, and where the Project Manager must follow up every day.

> **Project Manager's perspective:** Float belongs to the project, not to the person doing the task. If team members learn that their task has float, the work tends to expand to fill it. Use float to absorb surprises, not to start late.

## 8. How Do Project Managers Estimate Activity Duration?

Estimating how long work will take is one of the hardest parts of scheduling. An unrealistic estimate causes problems for the rest of the project.

Consider a development task. The technical lead estimates five days. But the task also needs requirement clarification, code review, testing, integration with other modules, and approval.

Should the Project Manager accept the five days? Not without knowing what the estimate includes.

Here are the most common techniques.

### A. Expert Judgment

Use the knowledge of people who have done similar work.

*Example:* the technical lead estimates the development effort from earlier implementations.

### B. Analogous Estimating

Use the actual duration of a similar past activity or project.

*Example:* a previous integration took three weeks. A similar one may take about the same, adjusted for differences in complexity.

### C. Parametric Estimating

Use a measurable relationship between the amount of work and productivity.

*Example:* testing one module takes two days, and there are five similar modules. The first estimate is ten days, adjusted for dependencies and resource availability.

### D. Three-Point Estimating

Use three estimates instead of one:

- **Optimistic (O):** the best case.
- **Most likely (M):** the realistic case.
- **Pessimistic (P):** the worst case.

The PERT (beta) formula weights the most likely value four times:

**Estimate = (O + 4M + P) ÷ 6**

{% include diagrams/time-pert.html %}

This technique accounts for uncertainty, instead of relying on one optimistic number. Practise it with the [estimation sheet]({{ '/toolkit/plan-03/' | relative_url }}).

> **Project Manager's perspective:** Always ask "Does this estimate include testing, review and approval?" The most common estimating error is not a wrong number. It is missing work.

## 9. What Is a Schedule Baseline?

The schedule baseline is the **approved version** of the schedule. It is the official reference for comparing planned and actual performance.

For our LMS project, the baseline contains:

- Planned start and finish dates.
- Approved milestones.
- Activity durations.
- Dependencies.
- Key delivery commitments.

After two months, progress is behind. The Project Manager compares actual progress with the baseline to understand the size and cause of the gap.

An important distinction:

| Schedule baseline | Schedule forecast |
|---|---|
| The approved reference schedule | The current prediction of when work will finish |
| Used to measure performance | Reflects the latest project information |
| Changed only with formal approval | Updated as progress and conditions change |

**The baseline should never be changed just to make a late project look on track.** A revised forecast should tell everyone, openly, when delivery is now expected. Our [status report tool]({{ '/toolkit/run-02/' | relative_url }}) shows how to report both side by side.

## 10. What Happens When a Project Is Late?

This is where practical project management skills matter most.

Suppose the LMS is due to go live in six months, but development is three weeks late. What can the Project Manager do?

{% include diagrams/time-recover.html %}

### A. Crashing

Crashing adds resources, or more effort, to shorten the schedule, usually at extra cost.

*Example:* adding two developers to the late module, provided the work can genuinely be split and the new people can become productive in time.

Adding people does not always make a task faster. New people need onboarding and coordination. Adding people to a late software task can even make it later, a lesson known as Brooks's law.

### B. Fast Tracking

Fast tracking runs activities in parallel that were planned one after the other, where that is technically possible.

*Example:* preparing test cases while development is still in progress, instead of waiting for development to finish.

It can shorten the schedule, but it increases risk and the chance of rework.

### C. Resource Reallocation

Move available people from lower-priority or non-critical work to the critical path.

*Example:* moving a QA engineer to the critical system testing stream.

### D. Scope Prioritization

Check whether lower-priority features can move to a later release without harming essential requirements.

*Example:* deliver the core LMS features first, and move advanced analytics to release 2. As we saw in Episode 08, this goes through change control.

### E. Schedule Revision

If recovery is not realistic, present an evidence-based revised schedule and seek the necessary approval. For a change of this size, use the [change request tool]({{ '/toolkit/run-03/' | relative_url }}).

**The goal is not to promise an unrealistic date to please everyone. It is to give a credible recovery plan, or a credible new date.**

## 11. Gantt Charts and Milestones

A Gantt chart shows project activities against a timeline. The LMS schedule earlier in this episode is a Gantt chart. It helps everyone see:

- When each activity starts and finishes.
- How long each activity takes.
- How activities depend on each other.
- Which activities overlap.
- The milestones.
- Progress against the plan.

Here are the milestones that come from the LMS schedule:

| Milestone | Planned |
|---|---|
| Requirements approved | End of week 2 |
| Solution design approved | End of week 4 |
| Development complete | End of week 12 |
| System testing complete | End of week 18 |
| UAT signed off | End of week 20 |
| Production go-live | End of week 21 |
| Committed date to the client | End of month 6 (week 26) |

**Milestones are significant events or decision points, and they have zero duration.** They are what sponsors and clients remember, so choose them carefully and report them honestly.

## 12. Schedule Management in Predictive, Agile and Hybrid Projects

Not every project uses the same scheduling approach.

{% include diagrams/time-ways.html %}

- **Predictive:** the schedule is built up front with detailed activities, dependencies, milestones and dates. For example, a data centre move with fixed approval and cut-over windows.
- **Adaptive:** work is organized in time-boxed iterations or sprints, and near-term plans change as feedback arrives. For example, an agile team delivering LMS features in two-week sprints. Progress is shown by working features and a burndown chart. See the [sprint planner]({{ '/everyday/everyday-01/' | relative_url }}).
- **Hybrid:** a combination of both. For example, a six-month delivery commitment and approval milestones, with the development team managing the detailed work in sprints.

The Project Manager selects and tailors the scheduling approach to the project's complexity, uncertainty, stakeholder expectations and delivery requirements.

## 13. Common Schedule Management Mistakes

Even experienced Project Managers make these mistakes:

| Mistake | What happens |
|---|---|
| Unrealistic estimates | Optimistic numbers are accepted without checking what they include |
| Ignoring dependencies | Activities are planned without their logical links |
| Overloading resources | People are given more work than they can do in the time. See our [capacity planner]({{ '/everyday/everyday-03/' | relative_url }}). |
| Ignoring the critical path | Effort goes into tracking non-critical work while critical work slips |
| No contingency | Uncertainty and known risks get no reserve |
| Changing dates without analysis | Dates move, but nobody knows why |
| Counting tasks instead of progress | Many tasks are done, but the critical ones are not |
| Hiding delays | The original date is reported, although the forecast says otherwise |

**An effective Project Manager manages expectations with transparent reporting and realistic forecasts.**

## 14. Practical Schedule Checklist

Before approving a schedule, ask:

- Are all required activities identified?
- Are the dependencies clearly defined?
- Are the durations realistic, and do they include review, testing and approval?
- Are the resources available when needed?
- Has the critical path been identified?
- Are the milestones clearly defined?
- Have known risks and constraints been considered, with a reserve?
- Has the schedule been reviewed with the team and key stakeholders?
- Is there an agreed baseline?
- Is there a process for monitoring and controlling schedule changes?

A schedule should be a working management tool, not just a document prepared for approval.

## 15. What the PMP Exam Likes to Ask

| If the question says | Think |
|---|---|
| What is the float of an activity on the critical path? | Usually zero. |
| An activity with 5 days of total float is 3 days late | The project end date does not move. |
| You add people to a non-critical activity to finish early | It adds cost and gains nothing. Compress only the critical path. |
| Which compression technique adds cost? Which adds risk? | Crashing adds cost. Fast tracking adds risk and rework. |
| The team wants to update the baseline to match the delay | Not without an approved change request. Update the forecast instead. |
| What is the duration of a milestone? | Zero. |
| O = 4, M = 6, P = 10 | (4 + 24 + 10) ÷ 6 = 6.33. The standard deviation is (10 − 4) ÷ 6 = 1. |

## 16. Your Turn: Which Move Fits?

{% include diagrams/time-game.html %}

## Key Takeaways

1. Schedule management is about finishing the project work within a realistic timeframe.
2. The Schedule Performance Domain of the PMBOK Guide, Eighth Edition, has three processes: Plan Schedule Management, Develop Schedule, and Monitor and Control Schedule.
3. The WBS identifies the work. Sequencing puts the activities in a logical order.
4. Dependencies (FS, SS, FF and SF) define how activities relate to each other.
5. The critical path is the longest path through the schedule, and it sets the earliest finish date.
6. Float shows where the schedule has flexibility. Critical activities have none.
7. Estimates should include all the work and account for uncertainty.
8. The schedule baseline is the approved reference. The forecast tells the truth about today.
9. Crashing adds cost, fast tracking adds risk, and both help only on the critical path.
10. Report forecasts based on real progress, not wishful thinking.

## References

- [PMBOK Guide, Eighth Edition](https://www.pmi.org/standards/pmbok), Project Management Institute.
- [PMBOK Guide, Eighth Edition: errata, second printing (PDF)](https://www.pmi.org/-/media/pmi/documents/public/pdf/pmbok-standards/pg8-errata---second-printing.pdf), Project Management Institute. It includes the corrected definition of a start-to-finish dependency.

The explanations, examples, figures and diagrams in this episode are our own. For the official wording, please read the guide itself.

## Let's Discuss

Imagine you are managing a software development project with a committed six-month delivery date.

At the end of month four, the project is three weeks behind schedule. The client refuses to extend the deadline.

Your team suggests adding developers and running testing in parallel with development.

**As the Project Manager, what would you recommend?**

Would you use crashing, fast tracking, defer lower-priority scope, or revise the delivery commitment?

What risks would you evaluate before making your decision?

Share your thoughts and practical experiences in the comments on LinkedIn.
