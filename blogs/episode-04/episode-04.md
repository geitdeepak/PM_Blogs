---
title: "The Role of a Project Manager: Responsibilities, Skills and Challenges"
description: "What does a Project Manager actually do? Episode 04 of Project Management Unplugged covers the responsibilities, skills and everyday challenges of the role."
section: episodes
number: "04"
topic: "The Role of a Project Manager"
permalink: /episode-04/
image: /blogs/episode-04/images/cover-illustration.png
image_alt: "Illustration: a Project Manager in an office, connected by dotted lines to five areas: scope, schedule, communication, people and risks. Two team members work at desks."
quiz: /exam-prep/quiz-04/
next_episode: "Episode 05: Understanding PMBOK: Why It Matters in Modern Project Management"
next_url: /episode-05/
---
Imagine this situation.

Your development team is waiting for clarification from the client. The testing team cannot complete its work because the latest build is delayed. The infrastructure team is waiting for security approval. Meanwhile, management wants to know why the project milestone is at risk.

The developers say the requirements were unclear. The business team says IT is taking too long. The client wants the original delivery date maintained.

And you are the Project Manager.

What do you do?

Do you start chasing people for updates? Call another status meeting? Escalate everything to senior management?

Or do you step back, understand the situation, identify dependencies, evaluate the impact, and bring everyone together to agree on a way forward?

{% include diagrams/delay-chain.html %}

This is where the real role of a Project Manager becomes visible.

Project Management is not simply about tracking tasks, preparing reports, and ensuring deadlines are met. It is about bringing people, processes, resources, and business objectives together to deliver meaningful outcomes.

Let's understand what the role actually involves.

## 1. Who Is a Project Manager?

A Project Manager is a professional responsible for guiding a project team towards achieving the defined project objectives.

The role involves applying project management knowledge, leadership, communication, planning, coordination, and decision-making to manage project activities and deliver intended outcomes.

However, one important point needs to be understood.

**A Project Manager is not necessarily the technical expert, the business owner, or the person who performs every project activity.**

The Project Manager is responsible for coordinating the overall effort and ensuring that the project is managed effectively.

Consider an IT project involving the development of an enterprise application.

The team may include:

- Business Analysts who understand business requirements.
- Solution Architects who design the technical solution.
- Developers who build the application.
- Test Engineers who validate functionality.
- DevOps Engineers who manage deployment pipelines.
- Infrastructure Engineers who manage environments.
- Business Stakeholders who define expectations.

Each person contributes specialized expertise.

The Project Manager ensures that these contributions are aligned with the project objectives.

**Who does what? A simple RACI example**

A RACI chart prevents the "I thought you were doing it" conversation. Each activity has only one accountable person.

| Activity | PM | Architect | Dev lead | Sponsor |
|---|---|---|---|---|
| Approve budget | R | C | I | A |
| Design the solution | I | A, R | C | I |
| Build the modules | I | C | A, R | I |
| Report status | A, R | C | C | I |

R = Responsible, does the work. A = Accountable, owns the result. C = Consulted. I = Informed.

## 2. What Does a Project Manager Actually Do?

Let's start with the big picture, then break down the major responsibilities.

{% include diagrams/manager-areas.html %}

### A. Project Planning and Management

One of the primary responsibilities of a Project Manager is to establish a clear roadmap for project delivery.

This includes understanding the scope, defining activities, estimating timelines, planning resources, and identifying potential risks.

For example, consider a six-month LMS implementation project.

The Project Manager must coordinate the development of a realistic schedule covering:

- Requirement gathering and analysis.
- Solution architecture and design.
- Development.
- Integration.
- Testing.
- User acceptance testing (UAT).
- Deployment and handover.

The Project Manager also needs to identify dependencies between activities.

For example, integration testing cannot begin until the required modules and interfaces are sufficiently ready.

> **Project Manager's perspective:**
>
> The objective is to create a plan that is achievable, measurable, and aligned with stakeholder expectations.

### B. Scope Management

Scope defines what the project is expected to deliver.

Without proper scope management, projects can easily become overloaded with additional requirements.

Imagine the LMS project was originally approved with the following features:

- User management.
- Course management.
- Assessments.
- Learning progress tracking.
- Management reports.

During development, the client requests additional features such as AI-based recommendations, mobile applications, advanced analytics, and integration with an external HR platform.

Should the Project Manager simply ask the development team to implement everything?

No.

The Project Manager must understand the request, evaluate its impact, and ensure that it follows the agreed change control process.

This may involve evaluating:

- Additional development effort.
- Schedule impact.
- Budget implications.
- Resource availability.
- Technical dependencies.
- Business benefits.

In [Episode 03]({{ '/episode-03/' | relative_url }}), a sequence diagram shows how a change request moves from the first request to the final decision.

> **Project Manager's perspective:**
>
> Scope management is not about rejecting every new request. It is about ensuring that changes are evaluated and approved appropriately.

### C. Schedule and Cost Management

A Project Manager must continuously understand whether the project is progressing according to its approved schedule and budget.

Consider a project with an approved budget of ₹50 lakh and a six-month delivery timeline.

After three months, the project has consumed 65% of its budget, but only 40% of the total work has been completed.

{% include diagrams/budget-gap.html %}

This should immediately raise questions.

Is the project spending more than expected? Are resources being utilized inefficiently? Have additional requirements increased the workload? Are estimates inaccurate?

The Project Manager must investigate the reasons and develop appropriate corrective actions.

**What do the numbers say?**

Assume the plan was to complete 50% of the work by now.

| Measure | Calculation | Result |
|---|---|---|
| Money spent | 65% of ₹50 lakh | ₹32.5 lakh |
| Value of completed work | 40% of ₹50 lakh | ₹20 lakh |
| Cost performance (CPI) | 20 ÷ 32.5 | 0.62 |
| Schedule performance (SPI) | 40 ÷ 50 | 0.80 |
| Forecast total cost | 50 × 32.5 ÷ 20 | About ₹81 lakh |

If nothing changes, a ₹50 lakh project could cost about ₹81 lakh. That is a conversation to have with the sponsor in month three, not in month six.

Common tools include:

- Gantt Charts.
- Milestone Tracking.
- Budget Tracking.
- Cost Forecasting.
- Earned Value Management (EVM).
- Schedule Variance and Cost Variance Analysis.

> **Project Manager's perspective:**
>
> The goal is not merely to report delays or overspending. It is to understand why they are happening and what can be done.

### D. Resource and Team Management

Projects depend on people.

A Project Manager must ensure that the right resources with the required skills are available at the right time.

Consider an application development project where the testing phase is approaching, but the assigned QA engineers are already working on another project.

This creates a resource conflict.

The Project Manager may need to negotiate resource allocation with functional managers, adjust the schedule, arrange additional resources, or revisit priorities.

Team management also involves:

- Clarifying roles and responsibilities.
- Coordinating cross-functional teams.
- Managing workload.
- Resolving conflicts.
- Supporting team members.
- Encouraging collaboration.
- Identifying skill gaps.

> **Project Manager's perspective:**
>
> An effective Project Manager understands that resource management is not just about assigning names to tasks. It is about enabling people to perform effectively.

### E. Stakeholder Management

A project rarely has only one stakeholder.

There may be customers, senior management, business users, technical teams, vendors, finance departments, and external partners.

Each stakeholder may have different priorities.

For example:

- Management wants the project delivered quickly.
- Finance wants costs controlled.
- Business users want additional functionality.
- Developers want stable requirements.
- Customers want a reliable solution.

These expectations may sometimes conflict.

{% include diagrams/stakeholder-grid.html %}

The Project Manager must understand stakeholder interests, communicate transparently, manage expectations, and ensure that decisions are made through appropriate governance mechanisms.

> **Project Manager's perspective:**
>
> Stakeholder management is not about keeping everyone happy all the time.
>
> It is about building trust, maintaining transparency, and aligning expectations with project realities.

### F. Risk and Issue Management

Risks and issues are part of almost every project.

However, they are not the same.

A **risk** is an uncertain event or condition that may affect project objectives.

An **issue** is a situation or problem that has already occurred and requires attention.

For example:

- **Risk:** The third-party API provider may not deliver the required integration support on time.
- **Issue:** The third-party API provider has missed the agreed delivery date.

The Project Manager must identify potential risks, assess their probability and impact, plan appropriate responses, and monitor them throughout the project.

{% include diagrams/risk-matrix.html %}

Useful tools include:

- Risk Register.
- Issue Log.
- RAID Log.
- Risk Assessment Matrix.
- Escalation Matrix.

> **Project Manager's perspective:**
>
> The best Project Managers do not wait for problems to become emergencies.
>
> They identify warning signs early and take action.

### G. Communication and Reporting

A Project Manager spends a considerable amount of time communicating.

This includes discussions with the team, meetings with stakeholders, progress reporting, vendor coordination, and management updates.

But effective communication is not simply about sending emails or preparing presentations.

It is about ensuring that the right information reaches the right people at the right time.

A good project status report should communicate:

- Overall project health.
- Completed activities.
- Upcoming milestones.
- Schedule and budget status.
- Major risks and issues.
- Decisions required.
- Support or intervention needed.

| Weak update | Useful update |
|---|---|
| Testing is delayed. | Testing is one week behind because the build arrived late. Go-live is still possible if we get two more testers by Monday. |
| We have some risks. | The API provider may miss 15 March. We need a decision this week on using the backup provider. |
| Work is in progress. | Three of five modules are complete. The next milestone is UAT on 1 April, and it is on track. |

> **Project Manager's perspective:**
>
> Reporting should help people make decisions, not merely inform them that meetings have taken place.

## 3. Project Manager vs Project Leader: Are They the Same?

This is an interesting distinction.

Management and leadership are closely connected, but they are not identical.

Management focuses on organizing work, planning resources, monitoring progress, and maintaining control.

Leadership focuses on influencing people, building trust, creating direction, resolving conflicts, and motivating the team.

A Project Manager needs both capabilities.

Consider two different situations.

**Situation 1: A developer repeatedly misses deadlines.**

A management-oriented response might involve reviewing task assignments, checking dependencies, evaluating workload, and discussing performance.

A leadership-oriented response might involve understanding the developer's challenges, listening to concerns, providing support, and motivating improvement.

**Situation 2: The team has worked late for three weeks before a release.**

A management-oriented response might involve replanning the remaining work, moving lower-priority items to a later release, and requesting additional support.

A leadership-oriented response might involve acknowledging the effort, asking the team what would help, and protecting them from new requests until the release is complete.

An effective Project Manager combines both approaches.

Simply demanding results may create pressure, but it does not necessarily solve the underlying problem.

Similarly, being supportive without maintaining accountability can affect project delivery.

The objective is to create a balance between people and performance.

## 4. Essential Skills Every Project Manager Should Develop

Being a Project Manager requires much more than knowing project management terminology.

Let's explore the skills that make a difference in real-world project environments.

- **Communication Skills:** The ability to communicate clearly with technical teams, business stakeholders, senior management, and customers.
- **Leadership Skills:** The ability to influence people, build trust, encourage collaboration, and create accountability.
- **Analytical Thinking:** The ability to evaluate project information, identify patterns, understand dependencies, and make informed decisions.
- **Problem-Solving:** The ability to understand problems, identify root causes, evaluate alternatives, and implement solutions.
- **Negotiation Skills:** The ability to manage conflicting priorities involving scope, budget, resources, schedules, and stakeholder expectations.
- **Risk Management:** The ability to anticipate uncertainties, evaluate their impact, and develop appropriate responses.
- **Decision-Making:** The ability to make timely decisions based on available information, project priorities, and business objectives.
- **Technical and Business Understanding:** A Project Manager working on IT projects should understand the technical environment sufficiently to ask the right questions, identify dependencies, understand risks, and facilitate discussions. They do not need to write the application's code, but they should understand the development lifecycle, architecture discussions, testing, deployment, security, and infrastructure at an appropriate level.

These capabilities become particularly important when managing complex technology projects.

You do not need to master all eight at once. Choose the one that caused the most trouble on your last project, and practise it on the next one.

## 5. A Day in the Life of an IT Project Manager

Let's make this practical.

Imagine you are managing an enterprise software development project.

What might your working day look like?

| Activity | Purpose |
|---|---|
| Morning review | Check project dashboard, pending issues and milestones |
| Daily team meeting | Understand progress and blockers |
| Stakeholder discussion | Address requirements and expectations |
| Technical coordination | Review dependencies and integration challenges |
| Risk and issue review | Identify potential delivery impacts |
| Schedule and budget review | Evaluate performance against baselines |
| Management update | Communicate project health and decisions required |
| End-of-day review | Confirm action owners and follow-ups |

Of course, every Project Manager's day is different.

Some days involve planning and coordination. Others involve resolving production issues, negotiating resources, managing escalations, or presenting project status to senior management.

The important thing is to remain focused on project objectives rather than becoming occupied with administrative activities alone.

## 6. Common Challenges Faced by Project Managers

Even well-planned projects encounter challenges.

Here are some of the situations Project Managers frequently face.

- **Scope Creep:** Stakeholders continuously request additional features without formally evaluating their impact. *First step:* Record every request, and assess its impact before anyone agrees to it.
- **Resource Conflicts:** The same team members are allocated to multiple projects, creating competing priorities. *First step:* Agree priorities with the functional managers before the work starts, not when it clashes.
- **Unrealistic Deadlines:** Business stakeholders expect delivery dates that do not match the actual effort or available resources. *First step:* Show the estimate behind the date, then offer options: less scope, more people, or more time.
- **Communication Gaps:** Different teams work with incomplete or inconsistent information. *First step:* Keep one agreed place for decisions, and share every change there.
- **Technical Dependencies:** Delays in infrastructure, integrations, security approvals, or external vendors affect the delivery schedule. *First step:* List each dependency with an owner and a date, and follow up before it is due.
- **Stakeholder Conflicts:** Different stakeholders have different expectations and priorities. *First step:* Bring the people together, and use the project objectives to decide.
- **Resistance to Change:** Employees or business users may be unwilling to adopt the new solution. *First step:* Involve users early, and show them what becomes easier for them.

A Project Manager cannot prevent every challenge, but can establish processes and communication mechanisms to manage them effectively.

## 7. What a Project Manager Should NOT Do

Sometimes understanding what not to do is just as important as understanding responsibilities.

| Avoid | Do this instead |
|---|---|
| Micromanaging every team member | Agree the result and the date, then check progress at set points |
| Making technical decisions without appropriate expertise | Ask the experts for options, and help them reach a decision |
| Accepting every stakeholder request without impact analysis | Assess the impact first, then use the change process |
| Hiding project problems to protect status reports | Report problems early, with options to solve them |
| Blaming individuals without understanding root causes | Ask what in the process allowed it to happen |
| Conducting meetings without clear objectives | State the decision needed, or cancel the meeting |
| Treating documentation as a substitute for actual project management | Keep only the documents that help people act |
| Making commitments without validating resources and dependencies | Check with the team before you promise a date |

Most importantly, a Project Manager should never confuse activity with progress.

A team can attend multiple meetings, send dozens of emails, and update hundreds of tasks without moving meaningfully closer to the project objective.

The focus must always remain on outcomes and value.

## 8. How PMBOK Defines the Modern Project Manager's Role

The PMBOK Guide provides a structured foundation for understanding project management responsibilities.

The Eighth Edition emphasizes six core principles and seven performance domains.

The six principles are:

- Adopt a Holistic View.
- Focus on Value.
- Embed Quality into Processes and Deliverables.
- Be an Accountable Leader.
- Integrate Sustainability Within All Project Areas.
- Build an Empowered Culture.

The seven performance domains connect directly to the responsibilities in this episode:

| Performance domain | What it means for our example projects |
|---|---|
| Governance | Who approves the change request |
| Scope | Whether AI recommendations are included |
| Schedule | When integration testing can begin |
| Finance | Why 65% of the budget is already spent |
| Stakeholders | What management, finance and users each need |
| Resources | Whether the QA engineers are available |
| Risk | What happens if the API provider is late |

These areas demonstrate that project management is not simply a collection of administrative activities.

It requires an integrated understanding of people, business objectives, delivery practices, governance, and organizational value.

The Project Manager must also tailor practices according to the project's environment, complexity, and delivery approach.

A software development project, a cloud migration initiative, and a construction project may require different management techniques.

The framework provides guidance, but effective application requires judgment and adaptability.

## Key Takeaways

1. A Project Manager coordinates the overall project effort rather than performing every task personally.
2. Planning, scope, schedule, cost, resources, risks, and stakeholders require continuous attention.
3. Effective Project Managers combine management capabilities with leadership skills.
4. Communication is about enabling decisions, not simply sharing updates.
5. Risk and issue management help prevent small problems from becoming major disruptions.
6. Technical understanding is important for IT Project Managers, even when they are not responsible for coding or engineering.
7. Successful project management requires balancing people, processes, business priorities, and value delivery.

## Let's Discuss

Imagine you are managing a software development project.

The client wants an additional feature before the next release. The development team says implementing it will require two additional weeks. Senior management, however, has already committed to the original delivery date.

**As a Project Manager, what would you do?**

Would you negotiate the scope, request additional resources, revise the timeline, or explore an alternative solution?

More importantly, how would you communicate your recommendation to the client and senior management?

A clear recommendation usually covers four things:

- The decision you need, and the date you need it by.
- Two or three realistic options, with the cost and risk of each.
- The option you recommend, and why.
- What happens if nobody decides.

Share your thoughts and practical experiences in the comments on LinkedIn.
