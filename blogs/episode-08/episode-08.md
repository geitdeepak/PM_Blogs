---
title: "Scope Management: Defining What Is In and What Is Out"
description: "One small request at a time, a project can double in size. Episode 08 of Project Management Unplugged explains scope management with one LMS project: in and out of scope, requirements, the WBS, change control, scope creep and formal acceptance."
section: episodes
number: "08"
topic: "Scope management"
permalink: /episode-08/
image: /blogs/episode-08/images/cover-illustration.png
image_alt: "Illustration: two client team members ask for just one more report and whether mobile can be added. The Project Manager points to a board titled what is in, what is out. Login, courses, assessments, reports and the HR link are in scope. A mobile app, AI tips and old data are out of scope, with a change request card that says impact first, then decide."
quiz: /exam-prep/quiz-08/
next_episode: "Episode 09: Schedule Management: Planning, Tracking and Controlling Project Timelines"
next_url: /episode-09/
---
Imagine you are managing a software development project.

The client first asked for an employee management application with five core features. Your team estimated the effort, prepared the schedule, received budget approval and started development.

Two months later, the client asks for more reports. A week later, they ask for mobile support. Then comes another request: integration with an external HR platform.

{% include diagrams/scope-asks.html %}

The development team is worried about the growing workload. The delivery date is coming closer, and the budget is already under pressure.

The client, however, believes these requirements were always part of the original expectation.

Now you have a problem.

- Was the requirement misunderstood?
- Was it never written down?
- Did the team miss something during requirement gathering?
- Or is the client steadily expanding the project?

This situation is commonly called **scope creep**. It shows why scope management is one of the most important responsibilities of a Project Manager.

In this episode, we will see how scope is defined, structured, controlled and validated, using one practical IT project.

## 1. What Is Project Scope?

Project scope is the work required to deliver a product, service or result with the specified features and functions.

In simple terms, it sets out **what the project will deliver, and what work is needed to deliver it.**

Consider an organization that is implementing a Learning Management System (LMS) for 10,000 employees. This is the project we will follow through the whole episode.

The project may include:

- Employee registration and login.
- Course creation and management.
- Online assessments.
- Learning progress tracking.
- Training completion reports.
- Integration with the existing HR system.

These requirements set the boundaries of the project.

But scope management also means stating clearly what is **not** included. For example:

- A separate native mobile application.
- Integration with external third-party learning platforms.
- AI-powered personalized recommendations.
- Migration of historical data older than the agreed period.

{% include diagrams/scope-inout.html %}

Writing down the exclusions matters, because stakeholders may otherwise assume that extra functionality is included.

**A well-defined scope creates a common understanding between the client, the Project Manager, the development team and the other stakeholders.**

> **Project Manager's perspective:** When you review a scope statement, read the exclusions first. If there are none, you have found the next argument on your project before it happens.

## 2. Project Scope vs Product Scope

These two terms are closely related, but they are not the same.

**Product scope** describes the features, functions and characteristics of the product, service or result.

**Project scope** describes the work required to deliver that product, service or result.

Here is the difference in our LMS project:

| Product scope (what it does) | Project scope (the work to deliver it) |
|---|---|
| Employees can log in | Design, build and test the login |
| Course management module | Build and test course management |
| Assessments | Develop and test the assessment features |
| Reporting dashboard | Design and build the reports |
| HR system integration | Configure, build and test the interface |

Think of it this way:

- **Product scope** tells us what the solution should do.
- **Project scope** tells us what work must be done to deliver it.

Product scope is checked against the **requirements**. Project scope is checked against the **project plan**. Knowing the difference stops product requirements and project activities from getting mixed up.

## 3. The Scope Performance Domain in the PMBOK Guide, Eighth Edition

The PMBOK Guide, Eighth Edition, names **Scope** as one of its seven performance domains, which we introduced in [Episode 05]({{ '/episode-05/' | relative_url }}). It comes right after Governance, which we covered in [Episode 07]({{ '/episode-07/' | relative_url }}).

The Scope Performance Domain makes sure that:

- All required work is identified.
- Unnecessary work is avoided.
- Stakeholder requirements are understood.
- Deliverables meet their acceptance criteria.
- The scope stays aligned with the project objectives.
- Changes are managed properly.
- Quality expectations are addressed.

The goal is not to do more work. **It is to do the right work, to achieve the intended outcomes.**

The domain includes six processes:

{% include diagrams/scope-six.html %}

**A note for readers who studied the PMBOK Guide, Sixth Edition:** some names have changed. "Collect Requirements" is now **Elicit and Analyze Requirements**. "Create WBS" is now **Develop Scope Structure**, a wider name that also covers breaking down a product backlog into epics, features and user stories. "Control Scope" is now **Monitor and Control Scope**.

Let's look at each process.

## 4. The Six Processes of Scope Management

### A. Plan Scope Management

Before defining the detailed scope, the Project Manager decides how scope will be managed throughout the project.

This includes deciding:

- How requirements will be collected.
- How scope will be documented.
- How the work breakdown structure will be developed.
- How deliverables will be validated.
- How changes will be evaluated and controlled.
- Who has the authority to approve scope changes.

For example, the LMS project may agree that every additional requirement must be written down, assessed for impact, and approved by the authorized stakeholder before anyone starts work on it.

**Key output:** the scope management plan, usually with a requirements management plan. It sets out the approach for defining, validating and controlling the project and product scope.

### B. Elicit and Analyze Requirements

This is where the Project Manager and the business team find out what stakeholders actually need.

A common mistake is to assume that stakeholders always know how to express their requirements clearly. Often they describe a solution, without explaining the business problem behind it.

{% include diagrams/scope-meaning.html %}

The Project Manager and the business analyst must ask the right questions, clarify expectations and document the requirements.

Common techniques include:

- Interviews and workshops.
- Brainstorming and surveys.
- Observation of how people work today.
- Document analysis.
- Prototypes and screen mock-ups.
- User stories.

**Key outputs:** requirements documentation and a **requirements traceability matrix**, along with other project records.

A traceability matrix links each requirement to where it came from, where it is built and how it is tested. Here are two lines for the LMS:

| ID | Requirement | Source | WBS | Test | Status |
|---|---|---|---|---|---|
| REQ-07 | Completion % and average score per department, daily | HR manager workshop, 12 March | 1.4.5 | UAT-21 | Built, in testing |
| REQ-12 | Employee data loads from the HR system every night | Integration workshop | 1.6.1 | SIT-08 | Not started |

If a feature appears that does not trace back to any requirement, ask why it is being built. If a requirement does not trace forward to any test, ask how anyone will know it is done.

A good requirement is understandable, measurable where possible, and traceable to a business need. When there are more requirements than time, rank them together with the client. Our [prioritization (MoSCoW) tool]({{ '/toolkit/plan-04/' | relative_url }}) shows how.

### C. Define Scope

Once the requirements are understood, the next step is a clear description of what the project will deliver.

For our LMS implementation:

| Included | Excluded |
|---|---|
| Web-based employee portal | Native Android and iOS apps |
| Course management | Third-party marketplace integration |
| Assessment module | AI-based learning recommendations |
| Progress tracking | Integrations not in the approved requirements |
| Management reporting | |
| HR system integration | |

The scope description should also name the main deliverables, assumptions, constraints and acceptance criteria. For example:

"The LMS must support 10,000 registered employees, provide role-based access, and generate department-wise training completion reports."

This is much clearer than simply saying, "Develop an employee training platform."

**Key output:** the project scope statement, or an equivalent scope description that suits the delivery approach.

### D. Develop Scope Structure

Once the scope is defined, the Project Manager breaks the work into manageable parts.

This is where the **work breakdown structure (WBS)** comes in. A WBS is a hierarchy that divides the total scope of the project into smaller, manageable components.

{% include diagrams/scope-wbs.html %}

Each component can be broken down further into **work packages**: pieces of work small enough to estimate, schedule, assign to one owner and check. Branch 1.4 shows this for course management, from course creation to completion tracking.

Remember the **100% rule**: the WBS contains all the work in the scope, and only that work. If a piece of work is not in the WBS, it is not in the project.

In adaptive projects, the same thinking applies to the product backlog. The work is broken down into epics, features and user stories instead of WBS levels.

**Important outputs may include:**

- The scope baseline.
- The WBS.
- The WBS dictionary, which describes each component: what it includes, who owns it, its acceptance criteria and its estimate.
- A product backlog or user stories, in adaptive environments.

**The scope baseline is the approved scope statement, WBS and WBS dictionary.** It can only be changed through formal change control. To build your own WBS step by step, try the [work breakdown (WBS) tool]({{ '/toolkit/plan-02/' | relative_url }}).

### E. Monitor and Control Scope

Defining scope is only half the job.

The Project Manager must keep checking whether the project is delivering the approved scope, and whether new requirements are slipping in.

Consider this situation. The LMS project is 60% complete. The client now asks for a mobile application. The development team estimates that it will need six more weeks and a bigger budget.

What should the Project Manager do?

{% include diagrams/scope-change.html %}

The impact analysis should consider:

- Schedule.
- Cost.
- Resources.
- Quality and testing.
- Technical dependencies.
- Risks.
- Business benefits.

The authorized stakeholder or change control authority then decides to approve, reject or defer the request. As we saw in [Episode 07]({{ '/episode-07/' | relative_url }}), who that is depends on the size of the change.

If it is approved, the scope baseline and the related plans are updated. If it is rejected or deferred, the team continues with the approved scope, and the decision is recorded.

**Useful tools:**

- Change request log.
- Requirements traceability matrix.
- Scope baseline.
- Product backlog.
- Variance analysis.
- The change control process.

You can practise a full impact assessment with the [change request tool]({{ '/toolkit/run-03/' | relative_url }}).

**The goal is not to prevent change. It is to manage change without losing control of the project objectives.**

> **Project Manager's perspective:** "No" is rarely the best first answer to a change request. "Yes, and here is what it costs in time, money and risk" usually is. It turns a debate into a decision, and the decision belongs to the person who owns the budget.

### F. Validate Scope

Here is another common misunderstanding.

The development team completes a feature and confirms that it works technically. Does that mean the client has accepted it?

No.

Validate Scope is the process of getting **formal acceptance** of completed deliverables from the right stakeholder.

For example, the team completes the assessment module. The business team reviews it and checks whether:

- Employees can attempt assessments.
- Scores are calculated correctly.
- Results are stored accurately.
- Reports show the required information.
- The agreed acceptance criteria are met.

Once the authorized stakeholder confirms that the deliverable meets the agreed requirements, it is formally accepted.

**Key output:** accepted deliverables, with a signed acceptance record.

{% include diagrams/scope-check.html %}

Remember the difference:

- **Verification** asks whether the deliverable meets the specified requirements and quality standards. It is done by the team.
- **Validation** asks whether the deliverable meets stakeholder expectations, and whether it is accepted for its intended use. It is done with the customer.

Both are needed. Our [UAT checklist]({{ '/toolkit/finish-03/' | relative_url }}) is a practical way to plan the acceptance step.

> **Project Manager's perspective:** Ask for acceptance one deliverable at a time, not all at the end. A client who signs off the assessment module in month four will not reopen it in month six.

## 5. Understanding Scope Creep

Scope creep is the growth of project scope **without proper evaluation and control.**

It usually starts with small requests:

- "Can we add one more report?"
- "Can we include a mobile version?"
- "Can we add one more integration?"

Each request may look reasonable on its own. Together, they can greatly increase the workload.

Consider the LMS again. The project was approved with:

- A six-month timeline.
- A budget of ₹50 lakh.
- Five major modules.

During development, stakeholders add features without assessing their impact. The team keeps accepting them, because it wants to keep the client happy.

{% include diagrams/scope-creep.html %}

Eventually:

- The schedule extends.
- Development effort grows.
- Testing becomes more complicated.
- Infrastructure costs rise.
- The original delivery commitment becomes unrealistic.

This is the danger of uncontrolled scope growth.

There is a close cousin of scope creep called **gold plating**. Scope creep usually comes from the client's side. Gold plating comes from the team's side: adding features nobody asked for, because "users will love it". Both add work that was never assessed or approved.

**How can a Project Manager prevent scope creep?**

1. Set clear scope boundaries.
2. Document the requirements.
3. Write down the exclusions.
4. Agree on acceptance criteria.
5. Run a change control process.
6. Assess the impact of every significant change.
7. Tell all stakeholders about approved decisions.

A Project Manager should stay flexible when business needs change. But flexibility should never mean accepting uncontrolled work.

## 6. Predictive vs Adaptive Scope Management

Scope is managed differently depending on the delivery approach.

{% include diagrams/scope-ways.html %}

### Predictive Approach

In a predictive project, requirements and scope are defined in detail up front. Changes go through a formal change control process.

For example, in an ERP migration on a fixed-price contract, adding a new module after the design is approved needs a full assessment of cost, schedule and technical impact, and a contract change.

### Adaptive Approach

In an adaptive project, requirements evolve through iterations.

The team manages scope through a prioritized product backlog, regular stakeholder feedback and incremental delivery. For example, an agile team may release a first version of the LMS with the core features, then add more features based on user feedback.

### Hybrid Approach

A hybrid project combines both approaches.

For example, the organization fixes the budget and the major milestones, while the development team refines requirements and delivers features in agile sprints. A new story inside the release goes into the backlog. A change to the budget or the go-live date still goes through change control.

**Scope management should be tailored to the project.** No single approach works for every project. If you are not sure which approach fits, try the [choose your approach tool]({{ '/toolkit/start-03/' | relative_url }}).

## 7. Scope Management Tools Every Project Manager Should Know

| Tool | Purpose |
|---|---|
| Project scope statement | Defines what is included and excluded |
| WBS | Breaks the scope into manageable components |
| WBS dictionary | Gives the details of each WBS component |
| Requirements traceability matrix | Tracks each requirement from its source to delivery and testing |
| Change request log | Records proposed scope changes and decisions |
| Product backlog | Manages and prioritizes evolving requirements |
| Acceptance criteria | Defines the conditions for accepting a deliverable |
| Definition of done | Sets shared completion criteria in adaptive delivery |

A Project Manager does not need every tool on every project. The choice depends on the size, complexity, governance and delivery approach of the project.

## 8. What Happens When Scope Management Works?

Good scope management creates clarity for everyone involved:

- The **client** knows what will be delivered.
- The **development team** knows what to build.
- The **Project Manager** knows how the work will be tracked.
- The **finance team** can judge the financial effect of changes.
- The **testing team** knows the acceptance criteria.
- **Management** can see the project commitments and progress.

Most importantly, the organization can spend its resources on work that creates the intended business value.

## 9. What the PMP Exam Likes to Ask

| If the question says | Think |
|---|---|
| A stakeholder asks for a change | Assess the impact first, then follow the change control process. Never just do it, and never just refuse. |
| The team added a feature nobody asked for | Gold plating. It is not good customer service. |
| A deliverable passed testing, but the customer has not signed | It is verified, not yet accepted. Validate Scope comes next. |
| Work is found that is not in the WBS | It is not in the scope. Check whether it should be, through change control. |
| What makes up the scope baseline? | The approved scope statement, WBS and WBS dictionary. |
| In an agile project, who decides the order of the backlog? | The product owner. |

## 10. Your Turn: In, Out or Change?

{% include diagrams/scope-game.html %}

## Key Takeaways

1. Project scope is the work required to deliver the intended product, service or result.
2. Product scope describes the features and functions. Project scope describes the work to deliver them.
3. The Scope Performance Domain of the PMBOK Guide, Eighth Edition, has six processes, from planning and requirements to definition, structure, control and validation.
4. Write down what is out of scope, not only what is in.
5. Understand and document requirements before making major delivery commitments.
6. The WBS breaks the scope into manageable parts. Work that is not in the WBS is not in the project.
7. Scope creep is uncontrolled growth of the work. Gold plating is extra work nobody asked for.
8. Assess every significant change for its impact before it is approved.
9. Validate Scope gives formal acceptance of completed deliverables.
10. Tailor scope management to predictive, adaptive or hybrid delivery.

## References

- [PMBOK Guide, Eighth Edition](https://www.pmi.org/standards/pmbok), Project Management Institute.
- [PMBOK Guide, Eighth Edition: errata, second printing (PDF)](https://www.pmi.org/-/media/pmi/documents/public/pdf/pmbok-standards/pg8-errata---second-printing.pdf), Project Management Institute. It includes the definitions of Develop Scope Structure, Monitor and Control Scope and Validate Scope.

The explanations, examples, figures and diagrams in this episode are our own. For the official wording, please read the guide itself.

## Let's Discuss

Imagine you are managing an enterprise software project.

The project is 80% complete, and the client asks for a new feature that is not in the approved scope.

The feature matters to the business, but building it will delay the release by three weeks and increase the budget.

**As the Project Manager, what would you recommend?**

Would you accept the change, defer it to a future release, replace a lower-priority feature, or continue with the original scope?

What factors would influence your decision?

Share your thoughts and real-world experiences in the comments on LinkedIn.
