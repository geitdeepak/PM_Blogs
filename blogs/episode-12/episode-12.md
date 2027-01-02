---
title: "Resource Management: Building Teams, Allocating Resources and Delivering Results"
description: "The plan is approved, but the people are busy elsewhere. Episode 12 of Project Management Unplugged explains resource management with one LMS project: the five processes, a resource heat map, RACI, the resource breakdown structure, leveling and smoothing, Tuckman's stages, conflict and motivation."
section: episodes
number: "12"
topic: "Resource management"
permalink: /episode-12/
image: /blogs/episode-12/images/cover-illustration.png
image_alt: "Illustration: two team members say: I'm on two other projects! and: Who covers my leave? The Project Manager points to a board titled who is free when?, a resource heat map for weeks 9 to 14. The senior developer's row is red for most weeks, the QA row turns red in the middle, and the cloud engineer's row shows away in the two deployment weeks."
quiz: /exam-prep/quiz-12/
next_episode: "Episode 13: Risk Performance Domain: Identifying, Analyzing and Responding to Project Risks"
---
Imagine you are managing a six-month Learning Management System (LMS) implementation, with an approved budget of ₹50 lakh.

The scope is approved. The schedule is realistic. You have planned the development work, set the milestones and assigned responsibilities.

There is just one problem.

Your senior .NET developer is already working on two other projects. The QA team is free only half the week. The cloud engineer is on leave during the planned deployment window. And the business analyst is writing requirements for another major initiative.

{% include diagrams/res-ask.html %}

The schedule looks good on paper. The people it needs are not available when it needs them.

Management asks: **"Why can't the team deliver the approved plan?"**

A plan is not enough. You need the right people, with the right skills, supported by the right tools and infrastructure, at the right time. That is resource management.

A Project Manager does much more than assign tasks. The job is to estimate what the project needs, get it, build the people into a team, resolve conflicts, watch how resources are used, and make sure they are used well.

In this episode, we will look at how to manage people, equipment, tools and team performance, with practical IT project examples.

## 1. What Is Project Resource Management?

Project resource management means planning, estimating, acquiring, leading, using and controlling the resources a project needs.

Resources come in two kinds.

{% include diagrams/res-two.html %}

Both kinds need managing. A project can fail just as easily for a missing test environment as for a missing tester.

**The goal is not to have as many resources as possible. It is to have the right ones available, and used well.**

## 2. The Resources Performance Domain in the PMBOK Guide, Eighth Edition

Resources is one of the seven performance domains in the PMBOK Guide, Eighth Edition. It is about how well the project plans for and uses the people, equipment, materials and services it needs.

It covers:

- the project team, and how it is led and developed;
- physical resources, such as laptops, devices and facilities;
- virtual resources, such as cloud environments, software licences and tools;
- availability, use and upkeep of all of them.

The domain is usually described through five processes.

{% include diagrams/res-five.html %}

## 3. The Five Processes of Resource Management

### A. Plan Resource Management

Before anyone is assigned, or anything is bought, decide **how** resources will be identified, estimated, acquired, led, used and released.

The plan answers questions such as:

- Which skills and competencies does the work need?
- What are each role's responsibilities, and who reports to whom?
- How will we get people: assignment, negotiation, hiring or a vendor?
- Who is dedicated to the project, and who is shared?
- What training is needed?
- How, and when, will people and equipment be released?
- Which physical and virtual resources are needed?

For the LMS, a first view of the team might be:

- one Project Manager;
- one business analyst;
- one solution architect;
- three .NET developers;
- two QA engineers;
- one DevOps engineer;
- one UI/UX designer.

Mark each one as dedicated or shared. **A person assigned 100% on paper, but supporting three projects, will not give you 100%.**

**Practical tools:** resource management plan, responsibility assignment matrix (RAM) and RACI chart, organization chart, team charter and resource calendar.

**Key output:** a written approach to managing the project's resources.

### B. Estimate Resources

Next, estimate the type, quantity and timing of the resources each activity needs.

For the LMS, the development team's first estimate is:

| Role | How many | For how long |
|---|---:|---:|
| Project Manager | 1 | 6 months |
| Business analyst | 1 | 2 months |
| Solution architect | 1 | 1 month |
| .NET developers | 3 | 3 months |
| QA engineers | 2 | 2 months |
| DevOps engineer | 1 | 2 months |
| UI/UX designer | 1 | 1 month |

These numbers are an example, not a staffing rule. Check them against the project's complexity, workload, dependencies, the team's productivity, the skills available, parallel work, the budget, and above all **the resource calendars**.

Estimate the physical and virtual resources too:

| Resource | What the LMS needs |
|---|---|
| Cloud environments | Development, testing and production |
| Database | A managed database service |
| Software licences | IDE, test and monitoring tools |
| Test infrastructure | Functional and performance test environments |
| Security tools | Vulnerability scanning and security testing |
| Collaboration tools | Project tracking and documentation |

**Practical techniques:** expert judgment, analogous, parametric and bottom-up estimating, the resource breakdown structure, and data from past projects. [Episode 09]({{ '/episode-09/' | relative_url }}) explains expert judgment, analogous and parametric estimating with the same LMS.

The estimate is not finished until you have put it next to the calendar. This is where the LMS plan broke.

{% include diagrams/res-heat.html %}

The free [capacity planner and heat map]({{ '/everyday/everyday-03/' | relative_url }}) in Everyday Tools lets you build this view for your own team.

### C. Acquire Resources

Estimating tells you what you need. Acquiring makes sure you actually have it.

That may mean:

- assigning internal team members;
- negotiating people's time with functional or resource managers;
- recruiting, or bringing in consultants or a vendor;
- buying hardware and software, and setting up cloud infrastructure.

Here is a typical situation. The LMS needs a senior Azure engineer for deployment, but the organization's Azure team is committed to another project. You have five options:

| Option | When it works | What to watch |
|---|---|---|
| Negotiate the engineer's time with their resource manager | The other project has some flexibility | Bring dates and impact, not just a request |
| Move the deployment | The deployment has float, or the date can move | The go-live date may move too |
| Find another qualified engineer inside the company | The skill exists elsewhere | Check they really have the same skills |
| Bring in an external specialist | Budget allows, and time is short | Cost, onboarding time, access approvals |
| Transfer the knowledge to someone already on the team | There are a few weeks before deployment | It needs the expert's time now |

The right choice depends on cost, schedule, skills, risk and the organization's rules. Write down the impact of any resource you cannot get.

**Practical tools:** resource assignment matrix, resource calendar, procurement plan, vendor agreements and a skills inventory.

> **Project Manager's perspective:** In a matrix organization, you rarely own the people you need. Functional managers do. Do not assume a request is a promise. Ask early, ask with dates and impact, and confirm the agreement in writing.

### D. Lead the Team

Getting the people is not the same as building a high-performing team. This is one of the most important parts of a Project Manager's job.

A team of skilled people can still struggle, because of poor communication, unclear responsibilities, conflicting priorities, personality differences, weak leadership, low motivation or unresolved conflict.

On the LMS, the development lead wants testing to start only when all coding is finished. The QA lead wants to test early, to find defects sooner and reduce rework. Both have good technical reasons. Your job is to bring them together, understand the constraints, facilitate the discussion, and help them agree a way of working.

Leading the team means:

- setting clear expectations and building trust;
- encouraging collaboration and resolving conflicts;
- giving feedback, coaching and recognition;
- supporting people's growth;
- removing obstacles;
- keeping everyone accountable, and empowering them to decide.

**Practical tools and techniques:** team charter, conflict resolution, coaching and mentoring, feedback sessions, team building, recognition and rewards, and collaboration workshops.

Do not try to control every task of every person. Create an environment where people know their responsibilities, take ownership, and work together towards the project's goals.

### E. Monitor and Control Resourcing

This process compares the physical and virtual resources the project **planned** to use with what it **actually** uses, and acts on the gaps.

On the LMS, ask regularly:

- Are the development, test and production environments available?
- Have any software licences expired, or are some about to?
- Is the test infrastructure working, and is downtime acceptable?
- Is the hardware where it needs to be, when it needs to be there?
- Are we paying for anything we no longer use? Release it.

In the PMBOK Guide, Eighth Edition, the people side, such as a developer being pulled away to another project, is handled under Lead the Team. In practice, you review both in the same weekly check. When one of three planned developers keeps being pulled away, development slows, code reviews wait, defects grow and testing slips. Find the cause, then act: negotiate their time, move work, adjust the schedule, train someone, or bring in help, and update the forecast.

**Practical tools:** resource use reports, resource calendars, resource histograms, timesheets, team performance reports, the issue and risk registers, and resource forecasts.

## 4. The RACI Matrix

The RACI matrix is one of the most useful resource management tools. It makes roles and responsibilities clear for each activity:

- **R: Responsible.** Does the work.
- **A: Accountable.** Answers for the result, and gives the final approval.
- **C: Consulted.** Gives input before the work is done or the decision is made.
- **I: Informed.** Is told about the progress or the decision.

{% include diagrams/res-raci.html %}

Without clear responsibilities, tasks stay unowned, everyone assumes someone else is doing it, decisions wait, and departments argue.

**Remember:** responsible and accountable are not the same. One person can do the work while another answers for the result. And there is only **one A** per activity.

The [RACI chart guide]({{ '/toolkit/plan-01/' | relative_url }}) in the PM Toolkit has a free template and more examples.

## 5. The Resource Breakdown Structure (RBS)

A resource breakdown structure is a list of the project's resources, arranged by category and type. It helps you see everything the project needs, so nothing is forgotten.

{% include diagrams/res-rbs.html %}

The RBS is not the same as the [work breakdown structure]({{ '/episode-08/' | relative_url }}) from Episode 08:

| WBS | RBS |
|---|---|
| Breaks down the scope and the work | Breaks down the resources |
| Shows deliverables and work packages | Shows people, equipment, tools and services |
| Answers: what must we deliver? | Answers: what do we need to deliver it? |

Use them together. Each work package in the WBS draws on resources from the RBS.

## 6. Resource Leveling and Resource Smoothing

When resources are the constraint, two scheduling techniques help. They are easy to mix up.

**Resource leveling** changes activity start and finish dates to match when resources are available. It can move the critical path, and often moves the end date.

**Resource smoothing** moves activities only inside their float, so the critical path and the end date stay as they are.

{% include diagrams/res-level.html %}

| Resource leveling | Resource smoothing |
|---|---|
| Fixes over-allocation, whatever it costs in time | Evens out the workload within the time available |
| May change the critical path | Does not change the critical path |
| May move the end date | Keeps the end date |
| Use it when availability is the hard limit | Use it when there is float to use |

Choose based on what is fixed: the people, or the date. If both are fixed, neither technique is enough on its own, and you need more resources or less scope. Everyday 03 explains both with [a family birthday plan]({{ '/everyday/everyday-03/' | relative_url }}), and the [project schedule guide]({{ '/toolkit/plan-05/' | relative_url }}) shows float and the critical path.

## 7. Team Development: Tuckman's Model

A group of skilled people does not become a team on day one. Bruce Tuckman's model describes five stages teams usually go through.

{% include diagrams/res-tuckman.html %}

## 8. Managing Team Conflict

Conflict is a normal part of project work. People bring different experiences, priorities and opinions. On IT projects, the common sources are schedules, priorities, resources, technical opinions and working styles.

Find the source of the conflict before choosing how to handle it. There are five common techniques:

| Technique | What it means | LMS example | Best when |
|---|---|---|---|
| **Collaborate / problem solve** | Work together on the real problem, and agree a solution | Development and QA look at the defect trend together, and agree to test each module as it is finished | The issue matters, and there is time. Gives the most lasting result |
| **Compromise / reconcile** | Each side gives up something | Release modules to testing in two batches, not one at the end | Both sides have equal power, and a partial result is acceptable |
| **Smooth / accommodate** | Stress what you agree on, play down the differences | Point out that both leads want a stable go-live | Keeping the relationship matters more than the detail, for now |
| **Force / direct** | Decide, using authority | The security scan runs before go-live, even though the team wants to skip it | It is urgent, or a rule cannot be broken. Used often, it damages trust |
| **Withdraw / avoid** | Step back, or postpone | Leave an argument about code formatting until the retrospective | The issue is minor, or people need time to cool down |

Choose the technique based on urgency, impact, authority and the kind of disagreement.

> **Project Manager's perspective:** Let the team try to solve it first. Step in when they cannot, or when the conflict starts to hurt the work. Deal with it in private, about the issue, not the person.

**The goal is not to end every disagreement. It is to stop disagreements from hurting the project.**

## 9. Motivation and Team Performance

A high-performing team needs more than technical skills. People also need motivation, recognition, some freedom in how they work, and a sense of purpose.

Two well-known theories help you think about this.

**Maslow's hierarchy of needs** says people are motivated by five levels of needs: physiological, safety, belonging, esteem, and self-actualization. On a project, that reminds you to look at working conditions, job security, team relationships, recognition and chances to grow.

**Herzberg's two-factor theory** separates what removes dissatisfaction from what creates motivation.

{% include diagrams/res-herz.html %}

You can raise motivation by recognising contributions, giving people ownership, giving regular feedback, and supporting their development.

These theories are useful ways of thinking, not formulas that work on everyone. Talk to your people. Ask what helps them do their best work.

## 10. Resources in Predictive, Agile and Hybrid Projects

Resource management looks different depending on the delivery approach.

{% include diagrams/res-ways.html %}

Tailor resource management to the project's needs and the organization's structure.

## 11. Common Resource Management Mistakes

| Mistake | What it looks like |
|---|---|
| Over-allocating people | The same person is on two critical activities in the same week |
| Ignoring skill gaps | Assuming whoever is available has the skills the work needs |
| Unclear responsibilities | Nobody is sure who owns a deliverable, or who approves it |
| Micromanaging | Controlling every task, instead of empowering the team |
| Ignoring conflict | Quiet disagreements grow until they slow the work |
| Late forecasting | Asking for a specialist two weeks before you need them |
| Forgetting physical and virtual resources | The team is ready, the test environment is not |
| Measuring use, not results | Everyone is at 100%, and nothing is getting finished |

A team with no spare capacity for problem-solving, helping each other and surprises is often **less** effective, not more.

## 12. Practical Resource Management Checklist

Before and during the project, ask:

- Have we identified all the resources we need: people, equipment, tools and services?
- Do the resource estimates match the schedule, and the resource calendars?
- Are the skills we need actually available?
- Are roles and responsibilities written down, and is the RACI clear?
- Do we know who is shared with other projects, and for how much of their time?
- Are the physical and virtual resources ready when the work needs them?
- Are we watching resource use, downtime and licence expiry dates?
- Are conflicts being dealt with?
- Have we planned training?
- Is the team empowered to take ownership?
- Is there a plan to release people and resources, and to hand over?

A good Project Manager does not only ask how many people are on the project. They ask whether the resources are **enough, capable, available and used well**.

## 13. What the PMP Exam Likes to Ask

| The exam says | It means |
|---|---|
| Resource calendar | When each resource is available: working days, leave, holidays, time shared with other work |
| Resource histogram | A bar chart of resource use per period; bars above the line show over-allocation |
| RACI chart | Who is Responsible, Accountable, Consulted and Informed; only one A per activity |
| Pre-assignment | People named in advance, for example in the charter or the contract |
| Negotiation | In a matrix organization, the Project Manager negotiates people's time with functional managers |
| Team charter | The values, ground rules and agreements the team writes together |
| Colocation and virtual teams | One shared place helps communication; virtual teams need clear tools, rules and overlapping hours |
| Emotional intelligence | Understanding and managing your own emotions, and reading other people's |
| Servant leadership | The leader removes obstacles and supports the team, common in agile teams |
| McGregor's Theory X and Theory Y | X: people need close control. Y: people want to work and take responsibility. The exam favours Y |
| Halo effect | Assuming someone is good at everything because they are good at one thing, such as making the best developer the team lead |
| Lead the Team | Broadly covers what older editions called Develop Team and Manage Team |

**The trap:** when a key person is over-allocated or pulled away, the best first step is almost never "ask the team to work overtime" or "escalate to the sponsor". First **analyse the impact**, then **talk to the resource or functional manager** with the facts. And when team members disagree, the exam usually prefers **collaborate / problem solve**, with **force** only when a rule or deadline leaves no choice.

## 14. Your Turn: Name What Is Happening

{% include diagrams/res-game.html %}

## Key Takeaways

1. The Resources Performance Domain covers both people and physical and virtual resources.
2. It is usually described through five processes: Plan Resource Management, Estimate Resources, Acquire Resources, Lead the Team, and Monitor and Control Resourcing.
3. Plan resources by skill, quantity, timing and availability, and check every estimate against the resource calendars.
4. In a matrix organization, you negotiate for people. A request is not a promise.
5. RACI makes responsibility and accountability clear, with one A per activity.
6. The RBS lists what the project needs; the WBS lists what it delivers.
7. Leveling can move the end date; smoothing stays inside the float.
8. Tuckman's model helps you lead the team for the stage it is in.
9. Choose the conflict technique for the situation; collaboration gives the most lasting result.
10. Good resource management is measured by results, not by how busy everyone is.

## References

- [PMBOK Guide, Eighth Edition](https://www.pmi.org/standards/pmbok), Project Management Institute.
- Bruce W. Tuckman, "Developmental Sequence in Small Groups", *Psychological Bulletin*, 1965; the fifth stage, adjourning, was added with Mary Ann Jensen in 1977.
- Frederick Herzberg, *The Motivation to Work*, 1959.

The explanations, examples, figures and diagrams in this episode are our own. The LMS team, dates and numbers are made up for learning. For the official wording, please read the guide itself.

## Let's Discuss

Imagine you are managing an IT application development project.

Your senior developer is assigned to two projects at once. Both have critical delivery dates in the same month. The resource manager says there is no other developer available. Your project is already behind schedule, and the client expects the original date.

**As the Project Manager, what would you do?**

Would you negotiate priorities with the resource manager, move work between the people you have, bring in an external resource, revisit the schedule, or reduce or defer lower-priority scope?

What would decide it for you?

Share your thoughts and practical experiences in the comments on LinkedIn.
