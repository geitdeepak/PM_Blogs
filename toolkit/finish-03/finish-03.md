---
title: "How to Run User Acceptance Testing, Explained With the Keys to a New Flat"
description: "The builder says the flat is ready. The family checks it against what was agreed before anyone signs. Learn the five steps of UAT, write a good test case, agree four levels of defect, play go or no-go, practise for the PMP, and take the free Excel UAT checklist."
section: toolkit
number: "03"
stage: finish
topic: "User acceptance test (UAT) checklist"
permalink: /toolkit/finish-03/
image: /toolkit/finish-03/images/cover-illustration.png
image_alt: "Illustration: a builder in a hard hat holds out the keys to a new flat and says: the flat is ready, sign here! The Project Manager stands beside a checklist board with ticks and one cross, and asks: does it pass the checklist? Below are four labels: Criteria, Test, Fix and Sign off."
---
The builder calls: the flat is ready. At the door, the builder holds out a pen and the keys: "Sign here, and it is yours."

Most families feel the pull to sign at once. They have waited two years. But the bathroom leaks, and the bedroom door does not close. Once the paper is signed, every fix becomes a favour.

On projects, the same moment comes just before go-live. The team says "it is ready". The question is: **ready for whom?** The tool for that moment is **user acceptance testing (UAT)**: real users check the result against what was agreed, before anyone signs.

## 1. The Keys to a New Flat

{% include diagrams/uat-flat.html %}

Look at what the family did not do. They did not refuse to sign, and they did not argue about everything. They checked each item against what was agreed, decided which problems would stop them moving in, and signed with the rest written down.

## 2. Three Questions Before Go-Live

Testing on an IT project answers three different questions, asked by different people.

{% include diagrams/uat-who.html %}

A system can pass every technical test and still fail UAT. The login works perfectly, but the new joiners cannot find their compliance courses. That is why the users, not the team, run UAT.

## 3. User Acceptance Testing in Five Steps

{% include diagrams/uat-steps.html %}

Step 1 is where most UAT problems start. If "accepted" was never defined, every opinion becomes a defect, and the testing never ends. The acceptance criteria come from the requirements. Your [MoSCoW list]({{ '/toolkit/plan-04/' | relative_url }}) tells you what the Must-haves are, and each Must-have needs at least one test case.

> **Project Manager's perspective:**
>
> Agree the exit criteria with the sponsor before the first test runs: how many test cases must pass, and which kinds of defect may stay open at go-live. Once the first defects appear, everyone has an opinion. Before that, people agree on rules more easily.

## 4. What a Good Test Case Looks Like

A test case is one real task a user does, written so that anyone can run it again.

{% include diagrams/uat-case.html %}

The expected result is the most important line. It is written before the test, from the acceptance criteria. Without it, the tester decides on the day whether the result "looks fine", and two testers decide differently.

## 5. Four Levels of Defect

Not every defect stops a go-live. Agree what each level means before testing starts.

{% include diagrams/uat-severity.html %}

Each defect gets one owner and a fix date, like any other action. Track them the way you track the actions in your [action list]({{ '/toolkit/run-05/' | relative_url }}), and read the open ones at every UAT meeting.

## 6. Your Turn: Go or No-Go?

{% include diagrams/uat-gonogo.html %}

The pass rate tells you how much was tested. The severity of the open defects tells you whether real work can be done. A good recommendation always looks at both.

> **Project Manager's perspective:**
>
> The Project Manager recommends. The sponsor decides. Your job is to show the facts clearly: what passed, what is open, what each open defect will do to real users, and what the options are. Then write down the decision and who made it.

## 7. When Users Ask for Something New

During UAT, users see the system for real, often for the first time. Some of what they say is a defect. Some of it is a new wish.

| What the user says | Is it a defect? | What to do |
|---|---|---|
| "The record does not reach the HRMS." | Yes. The agreed requirement is not met. | Log a defect, with a severity and an owner |
| "The button should be green, not blue." | No. Nothing agreed is broken. | Note it for a later release |
| "Can it also send a report to every manager each Monday?" | No. It is a new requirement. | Raise a change request |

Ask one question each time: **does it fail an agreed requirement?** If yes, it is a defect. If not, it is a change, and it goes through your [change control]({{ '/toolkit/run-03/' | relative_url }}). Otherwise UAT turns into a second round of requirements, and go-live moves every week.

{% include diagrams/uat-download.html %}

## 8. Real Projects, Real Acceptance Tests

Every IT project has one or two scenarios that decide the go-live. Here are six of them.

| Project | The scenario that matters most | Who tests it | A typical exit criterion |
|---|---|---|---|
| **ERP system moved to the cloud** | Closing the month: the trial balance matches the old system | Finance team | No difference in the trial balance |
| **HR management system (HRMS)** | A parallel payroll run, compared with the old system | Payroll team | Every difference explained before the first live payroll |
| **Learning platform (LMS)** | A new joiner completes a compliance course, and HR sees the record | Employees and HR officers | No open Critical defect, and 90% of test cases passed |
| **Mobile health app** | A patient's data is shown only to their own doctor | Doctors and patients, with the privacy officer | No open defect that exposes personal data |
| **Online examination system** | 20,000 candidates take a mock exam at the same time | Real candidates in a mock exam | Every answer saved, with no exam stopped |
| **Marketplace for local sellers** | A buyer pays, the seller gets the order, and the refund works | Sellers and buyers | Every payment matched to an order |

Look at the last column. Each exit criterion is specific, and it was agreed before the test. That is what makes the go-live decision fast and calm.

## 9. Who Signs, and What It Means

Sign-off is a formal decision. Make it clear and written:

- **Who signs:** the sponsor or the product owner, the person who accepts the result for the business. Not the team that built it.
- **What they sign:** the test results, the open defects with their owners and dates, and any conditions, such as a workaround until a fix comes.
- **What it means:** the deliverable is accepted. After that, new wishes are changes, and the [handover]({{ '/toolkit/finish-01/' | relative_url }}) to the people who will run it can start.

In agile teams, the same idea happens in every sprint. Each user story has acceptance criteria, and the product owner accepts the story at the sprint review. A final UAT before a big release is still common, especially when other systems or many users are involved.

## 10. PMP Corner

The ideas are the same in the exam, but the words are different. Here is your small dictionary.

| On this page | In PMP language |
|---|---|
| What "accepted" means, agreed before testing | **Acceptance criteria** |
| The team checks the work is correct | **Control quality**, which produces **verified deliverables** |
| The customer formally accepts the work | **Validate scope**, which produces **accepted deliverables** |
| The rules for what counts as finished in agile | **Definition of done** |
| Each requirement linked to its test case | **Requirements traceability matrix** |
| Fixing a defect | **Defect repair**, a type of **change request** |
| Another way to work until the fix comes | **Workaround** |
| The written acceptance by the sponsor | **Sign-off**, or **formal acceptance** |
| A new wish during testing | **Change request** |

**The trap:** in exam questions, **control quality comes before validate scope**. The team first checks that the work is correct, inside the project. Then the customer or sponsor checks it and formally accepts it. Validate scope is about acceptance, not about correctness. And when users ask for something new during acceptance, it is not a defect: the answer is a **change request**.

{% include diagrams/uat-exam.html %}

## 11. What Goes Wrong on Real Projects

| What goes wrong | What it looks like | What experienced Project Managers do |
|---|---|---|
| No acceptance criteria | Every tester has a different idea of "done" | Agree the criteria and exit criteria before testing starts |
| The team tests its own work | UAT passes, and users struggle in week one | Real users run UAT, with realistic data |
| Test data that is too clean | Everything works on ten perfect records | Test with real volumes and messy data, safely masked |
| Every defect is "Critical" | The go-live decision becomes a fight | Agree the severity levels before the first defect |
| New wishes logged as defects | UAT never ends | Ask: does it fail an agreed requirement? If not, raise a change request |
| UAT squeezed at the end | Two days of testing for a six-month build | Protect UAT time in the [schedule]({{ '/toolkit/plan-05/' | relative_url }}), and do not let earlier delays eat it |
| Sign-off by email, with no list | "We never agreed to that bug" a month later | Sign off with the open defects, their owners and dates written down |

> **Project Manager's perspective:**
>
> UAT is not the users checking the team's homework. It is the users rehearsing their real work, before it matters. Plan it, staff it and protect it like any other part of the project.

## 12. Start Today

If your project goes live in the next few months, ask one question at your next meeting: "What are our acceptance criteria, and who agreed them?" If nobody can answer in one sentence, write them down this week, and get the sponsor to agree them.

{% include diagrams/uat-checklist.html %}

## Key Takeaways

1. UAT asks one question: did we build the right thing? Only real users can answer it.
2. Agree the acceptance criteria and the exit criteria before testing starts.
3. A good test case is a real task, with an expected result written before the test.
4. Agree the four levels of defect early. Severity decides the go-live, not only the pass rate.
5. A new wish during UAT is a change request, not a defect.
6. The sponsor signs off, with the open defects, owners and dates written down.

## Let's Discuss

**What was the most surprising thing a real user found during acceptance testing on your project?**

Why had nobody in the team found it before?

Share your story in the comments on LinkedIn. Please leave out company and client names.
