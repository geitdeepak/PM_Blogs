---
title: "How to Prioritize Requirements With MoSCoW, Explained With the New Kitchen"
description: "Fourteen kitchen wishes, one budget, and a coffee machine that waits for Diwali. Learn MoSCoW, the Must test, play fit the release, practise for the PMP, and take the free Excel prioritization sheet."
section: toolkit
number: "04"
stage: plan
topic: "Prioritization (MoSCoW)"
permalink: /toolkit/plan-04/
image: /toolkit/plan-04/images/cover-illustration.png
image_alt: "Illustration: a new kitchen with a gas stove and a chimney. Uncle stands by a coffee machine and says: it is a must! The Project Manager stands beside a board titled can we cook without it, with four columns M, S, C and W, and asks: Must, Should, Could, or not now? Below are four labels: Must have, Should have, Could have, and Not this time."
---
The house is moved and painted. Now the kitchen needs work, and everyone has a wish. Your sister wants an island. Uncle wants a coffee machine. Mum wants a chimney. Fourteen wishes cost ₹6 lakh. The budget is ₹3 lakh.

Saying yes to everything is impossible. Saying no to everyone starts a family war. What works is a way to **decide together what comes first**, and to write down why.

On projects this is called **prioritization**. One of the simplest and most used methods has a funny name: **MoSCoW**.

## 1. Fourteen Wishes, One Budget

{% include diagrams/pri-kitchen.html %}

Notice what you did not do. You did not decide alone, and you did not say "no" to Uncle. You asked one honest question for each wish, put it in a box, and wrote the coffee machine on a list for later. That last step is what keeps the peace.

## 2. Four Boxes: Must, Should, Could, Won't

{% include diagrams/pri-letters.html %}

MoSCoW was created by Dai Clegg in the 1990s and made popular by DSDM, an agile method. Today it is used in all kinds of projects. Its strength is the W. "Won't have **this time**" is not a rejection. It is a clear, written decision about *now*, which makes it much easier for people to accept.

## 3. The Must Test

The hardest part of MoSCoW is keeping the Must box small. People call things a Must when they mean "important to me". Ask these four questions in order:

{% include diagrams/pri-test.html %}

Two rules of thumb from DSDM help you check the result:

- **Musts: about 60% of the effort, or less.** If the Musts fill 90% of the time and one of them runs late, there is nothing left to drop. The release fails.
- **Coulds: about 20% of the effort.** They are your contingency. When something goes wrong, you drop Coulds, not deadlines.

## 4. When Everything Is a Must

Sooner or later, a stakeholder will say that everything is a Must. Arguing does not help. A better question does.

{% include diagrams/pri-pressure.html %}

## 5. Your Turn: Fit the Release

Back to the office, and the learning platform (LMS) for 900 employees. You have the effort estimates from the [estimation sheet]({{ '/toolkit/plan-03/' | relative_url }}). Now the requests must fit into the first release.

{% include diagrams/pri-fit.html %}

Try a few different plans. Put everything in Must, or leave no Coulds, and read what happens. The point is not to find the one right answer. The point is to see how the numbers argue for you in the meeting.

## 6. A Second View: Value and Effort

MoSCoW tells you what is needed. A simple grid of value and effort tells you what each item is worth for the work it takes.

{% include diagrams/pri-quad.html %}

{% include diagrams/pri-download.html %}

## 7. Real Projects, Real Priorities

Here is how MoSCoW can look in six kinds of IT projects. The Musts usually come from a hard reason: a law, a date, a contract, or "it does not work without it".

| Project | A Must have | A Should have | A Won't have (this time) | The hard reason |
|---|---|---|---|---|
| **ERP system moved to the cloud** | Finance and payroll run on the new system before the old data centre closes | New dashboards for managers | Redesigning the old reports | The data centre contract ends in March |
| **HR management system (HRMS)** | Payroll correct for every office | Employee self-service on mobile | Chat with HR | People must be paid on time, every month |
| **Learning platform (LMS)** | Compliance courses with completion records | HRMS data sync | AI course recommendations | The audit in April |
| **Mobile health app** | Data privacy, consent and secure login | Appointment reminders | Wearable device connection | Health data laws |
| **Online examination system** | Exam runs for 20,000 candidates without failure | Instant results | A practice mode with hints | The exam date is public and fixed |
| **Marketplace for local sellers** | Seller sign-up, listings, payment and order tracking | Ratings and reviews | Seller loyalty programme | No payment, no business |

Look at the last column. When you know the hard reason, the Musts almost choose themselves.

> **Project Manager's perspective:**
>
> Write the reason next to every Must. Months later, when someone asks "why was this first?", the reason answers for you. It also makes it easy to see when a reason no longer applies.

## 8. Who Decides the Priority?

Not the Project Manager alone. The priority is a business decision, so it belongs to the people who own the business value:

- **The sponsor**, or in agile projects **the product owner**, decides the priorities.
- **The team** gives the effort and points out technical dependencies. For example: "The certificates need the assessments first."
- **The Project Manager** brings the method, the facts and the questions, leads the workshop, and makes sure every decision is written down.

When priorities change later, for example a Could becomes a Must because of a new law, treat it as a change. Look at what it pushes out, and decide with the [change request]({{ '/toolkit/run-03/' | relative_url }}) process, not in a corridor.

## 9. PMP Corner

The ideas are the same in the exam, but the words are different. Here is your small dictionary.

| On this page | In PMP language |
|---|---|
| Four boxes: Must, Should, Could, Won't | **MoSCoW prioritization** |
| The list of all requests, in order | **Product backlog** (agile) or **requirements documentation** |
| The person who orders the backlog | **Product owner** |
| A fixed amount of time for a release or sprint | **Timebox** |
| The smallest release that is still useful | **Minimum viable product (MVP)** |
| Giving each stakeholder 100 points to spread | **100-point method**, a kind of **multicriteria decision analysis** |
| Basic needs, performance needs and delighters | **Kano model** |
| Requests that slip in without control | **Scope creep** |
| Extras the team adds that nobody asked for | **Gold plating** |
| Linking each requirement to its business reason | **Requirements traceability matrix** |

**The trap:** in exam questions, the Project Manager does not decide the business priorities alone, and does not simply accept every request either. Look for the answer where the Project Manager **facilitates** the decision with the sponsor or the product owner, using clear criteria. Also remember: in agile, the **product owner** orders the backlog. And gold plating is never good practice, even when the extra looks useful.

{% include diagrams/pri-exam.html %}

## 10. What Goes Wrong on Real Projects

| What goes wrong | What it looks like | What experienced Project Managers do |
|---|---|---|
| Everything is a Must | 40 Musts, and a release with no room to recover | Ask the Must test for each one, and keep the Musts to about 60% of the effort |
| The loudest voice wins | Priorities follow whoever shouts in the meeting | Agree the criteria first: law, date, value, risk. Then score against them |
| No Won't list | The same request comes back every week | Write the Won't haves down, with a release or "not planned" |
| Priorities without effort | The "top ten" alone needs twice the capacity | Put the effort from the team next to every request before deciding |
| Decided once, never again | The priorities from January still rule in June | Review the priorities at every release and after every big change |
| The Project Manager decides alone | Stakeholders do not accept the result, and escalate | Facilitate. The sponsor or product owner decides, and the decision is recorded |

> **Project Manager's perspective:**
>
> Prioritization is mostly about relationships, not formulas. People accept "not now" much more easily when they were in the room, heard the reason, and see their request written down for later.

## 11. Start Today

Take the open requests on your current project. Write the effort next to each one, ask the Must test for every item someone calls a Must, and check the share of Musts. If it is far above 60%, you have found the most important conversation for your next meeting with the sponsor.

{% include diagrams/pri-checklist.html %}

## Key Takeaways

1. Everything cannot be first. Prioritization is a decision made together, with reasons.
2. MoSCoW: Must have, Should have, Could have, and Won't have **this time**.
3. The Must test: "Can we go live without it?" If yes, it is not a Must.
4. Keep the Musts to about 60% of the effort, and about 20% as Coulds to drop if needed.
5. The sponsor or product owner decides. The Project Manager facilitates and records.
6. Write the Won't haves down. "Not now" is easier to accept than "no".

## Let's Discuss

**What was the hardest priority decision you have seen on a project?**

Was it a Must that was really a wish, a loud stakeholder, or a Won't have that kept coming back? How was it finally decided?

Share your story in the comments on LinkedIn. Please leave out company and client names.
