---
title: "How to Plan a Go-Live Cutover, Explained With Moving House in One Day"
description: "The truck arrives at 7, the lift is booked for 2 pm, and the old flat's keys are due at noon. Learn what a cutover plan is, what every step needs, how to set go or no-go criteria before the weekend, when it is too late to roll back, why you rehearse twice, play go, wait or roll back, practise for the PMP, and take the free Excel cutover plan."
section: everyday
number: "10"
stage: everyday
topic: "Go-live cutover plan"
permalink: /everyday/everyday-10/
image: /everyday/everyday-10/images/cover-illustration.png
image_alt: "Illustration: a mover holding a box asks: where do we start? The Project Manager points to a board titled move day plan, 07:00 truck, 09:00 go or wait, 14:00 lift, 16:00 keys and if late roll back, and says: each step: a time, an owner, a way back. Below are four labels: Steps, Times, Go or wait and Way back."
---
Your family is moving to a new flat, and it all has to happen on one Saturday. The truck is booked. The boxes are packed, mostly. You know what needs to happen. It is all in your head.

At 7:00, the movers arrive early. "Where do we start?" At 11:00, with the truck full, the guard at the new building says the lift is booked for you from 2 to 4 pm only. At 12:00, the old landlord arrives for the keys, and the fridge is still inside.

Nothing here was a surprise. Every fact was known a week before. What was missing was one page with every step, its time, its owner, and what to do if something runs late. On IT projects, the same page decides whether a go-live weekend ends with users working on Monday, or with the old system switched back on at 4 am. It is called a **cutover plan.**

## 1. Where Do We Start?

{% include diagrams/cut-comic.html %}

Look at the card. It has times, not just tasks. It has a point where the family decides: go, or wait a day. And it has a way back: keep the old flat until 6 pm if the move runs late. Those three things are the whole idea of a cutover plan.

## 2. A Cutover Plan Is Not a Project Schedule

The project schedule covers months. The cutover plan covers one weekend, sometimes one night, minute by minute.

{% include diagrams/cut-vs.html %}

## 3. Five Stages of a Go-Live

The cutover weekend is the visible part. Most of the work happens in the weeks before it.

{% include diagrams/cut-stages.html %}

## 4. What Every Step Needs

A cutover plan is often called a **runbook**: a list of steps that someone could follow at 3 am, tired, without asking anyone what to do.

{% include diagrams/cut-fields.html %}

## 5. An Example: The ERP Go-Live Weekend

Here is a real kind of IT project: the company moving its finance system (the ERP) to the cloud, from [the decision log]({{ '/everyday/everyday-09/' | relative_url }}). The steering committee decided to cut over on the weekend of 1 and 2 July. The runbook:

| Step | Start | Task | Owner | How we know it is done |
|---|---|---|---|---|
| 1 | Fri 18:00 | Freeze the old ERP: read-only for everyone | Finance IT lead | A test posting is refused |
| 2 | Fri 18:30 | Final backup of the old ERP | Database administrator | The backup is restored on a test server |
| 3 | Fri 20:00 | Extract open balances and master data | Partner data lead | Record counts match the extract plan |
| 4 | Sat 00:00 | Load the data into the cloud ERP | Partner data lead | Load report shows zero rejected records |
| 5 | Sat 06:00 | Reconcile the trial balance, old against new | Finance controller | Every company matches to the rupee |
| 6 | **Sat 09:00** | **Go or no-go 1: continue, or roll back** | **Sponsor** | **Steps 1 to 5 done; balances match** |
| 7 | Sat 09:30 | Connect the bank and payroll interfaces | Integration lead | A test payment and a test payslip match |
| 8 | Sat 13:30 | Smoke tests by key users: 40 scripts | Test lead | 40 of 40 passed, or a workaround agreed |
| 9 | Sun 10:00 | Switch single sign-on and user access | IT security lead | 20 test users log in from 4 offices |
| 10 | **Sun 12:00** | **Go or no-go 2: go live, or roll back** | **Steering committee** | **All must-have criteria met** |
| 11 | Sun 14:00 | Send the go-live message to all users | Project Manager | Sent; the service desk has a copy |

Every step has a named owner, and in the full plan, a backup owner too. Every step has a check that anyone can see. And there are two planned moments to stop and decide, instead of one long slide towards Monday.

## 6. Go or No-Go: Decide the Rules Before the Weekend

At 11 pm on a Saturday, with the team tired and the sponsor on the phone, nobody makes good decisions. So the criteria for going live are agreed weeks before, in writing, with an owner for each one.

{% include diagrams/cut-gonogo.html %}

> **Project Manager's perspective:**
>
> On the weekend itself, your job at the go or no-go point is not to decide. It is to read out each criterion, ask its owner "met or not met?", and write the answer down. If every must-have is met, the decision makes itself. If one is not, the decision-maker decides with the facts in front of them, not with the pressure of the room.

## 7. The Way Back: When Is It Too Late?

Every cutover needs a rollback plan: the steps to switch the old system back on, if the new one cannot go live. And a rollback plan has a deadline.

{% include diagrams/cut-rollback.html %}

This is why the plan works backwards from Monday morning. A team that discovers a serious problem at 3 am on Monday has no good choices left. A team that knew the last safe time was 1 am, and checked the plan against it every two hours, made the decision in time.

## 8. Your Turn: Go, Wait or Roll Back?

{% include diagrams/cut-game.html %}

Notice the pattern. You went ahead when the criteria were met, even with small known issues. You waited when the problem was understood and there was time to fix it. And you rolled back when the problem was serious, not understood, or could not be fixed before the last safe time. None of those answers depended on how hard the team had worked, or how disappointed anyone would be.

{% include diagrams/cut-download.html %}

## 9. Rehearse, Then Rehearse Again

A cutover you have never practised is a guess. Run the whole plan at least twice on a test copy, with the real people, timing every step.

| Step | Planned | Rehearsal 1 | Rehearsal 2 | What changed |
|---|---|---|---|---|
| Extract data | 4 hours | 7 hours | 3 hours 50 minutes | Extract split into four parallel jobs |
| Load data | 6 hours | 11 hours | 6 hours 30 minutes | Load order fixed; indexes built after the load |
| Reconcile | 3 hours | 5 hours | 2 hours 45 minutes | Finance prepared the old balances the day before |
| Connect interfaces | 4 hours | Failed: bank certificate missing | 3 hours 30 minutes | Certificate ordered; step added to the checklist |
| Roll back | 5 hours | Not tested | 4 hours 40 minutes | Rollback added to the rehearsal |

The first rehearsal almost always finds surprises. That is its job. The plan in section 5 uses the times from rehearsal 2, plus a buffer.

## 10. During the Weekend: Who Talks to Whom

A cutover goes wrong quietly when the wrong people know things at the wrong time. Agree the communication before the weekend, as you would for any [stakeholder]({{ '/toolkit/start-02/' | relative_url }}):

- **One bridge call,** open for the whole cutover, with the Project Manager or cutover manager running it.
- **Each owner reports** when their step starts and finishes, with the check result. Nobody says "nearly done".
- **A status message every two hours** to the sponsor and the steering committee: steps done, ahead or behind, any risk to the go or no-go.
- **One decision-maker** for each go or no-go point, reachable all weekend, with a named deputy.
- **Users hear once,** clearly: before the freeze, and when the new system is ready. Not during every problem.

## 11. Real Projects, Real Cutovers

Every kind of IT project has one step in the cutover that matters most.

| Project | The step that matters most | What experienced Project Managers plan |
|---|---|---|
| **ERP system moved to the cloud** | Reconciling the balances, old against new | Finance owns the check; a fixed deadline for it in the plan |
| **HR management system (HRMS)** | Going live between two payroll runs | The cutover date chosen around payroll, never across it |
| **Learning platform (LMS)** | Moving course history and certificates | A sample of 100 learners checked by hand before go-live |
| **Mobile health app** | App store review taking longer than expected | The release submitted days early, and released by hand |
| **Online examination system** | Going live before a big exam date | A go-live well before the exam, and a frozen system during it |
| **Marketplace for local sellers** | Moving sellers' payment details | A test payment to each payment route before it opens |

## 12. Where the Project Manager Fits

On many projects, the Project Manager is also the **cutover manager** for the weekend. On large ones, a separate cutover manager reports to them.

- **Before:** builds the runbook with the owners, books the rehearsals, agrees the go or no-go criteria with the sponsor, and plans the communication.
- **During:** runs the bridge call, tracks every step against the plan, keeps the decision-makers informed, and makes sure the go or no-go is decided on the criteria.
- **After:** runs hypercare, with a daily call for the first weeks, and hands the system over to the support team. The [handover guide]({{ '/toolkit/finish-01/' | relative_url }}) covers that last step.

The Project Manager does not need to know how to load data or switch a certificate. They need to know who does, when it must be done by, and what happens if it is not.

## 13. PMP Corner

Go-lives appear in the exam under several names. Here is your small dictionary.

| On this page | In PMP language |
|---|---|
| Moving from the old system to the new one | **Transition**, **release** or **deployment**; handing over to operations is **transition to operations** |
| The go or no-go criteria | **Acceptance criteria** and a **readiness assessment** |
| The go or no-go meeting | A **go/no-go decision**, made by the authorized stakeholder, often at a **phase gate** |
| The rollback plan | A **fallback plan**, a kind of **contingency plan** for a risk |
| What triggers the rollback | A **risk trigger** |
| Stopping changes before go-live | A **change freeze** |
| The rehearsals | A **dress rehearsal**, **mock cutover** or **trial run** |
| The first weeks of extra support | **Hypercare**, or early life support |

In the PMBOK Guide, Eighth Edition, a go-live touches several performance domains: **Scope** (the deliverable is accepted), **Risk** (the fallback plan) and **Governance** (who makes the go or no-go decision).

**The trap:** in the exam, when the go-live criteria are not met, the right answer is rarely to "go live anyway and fix it later" because of a deadline, and rarely to decide alone. The best answer usually presents the facts against the **agreed criteria** to the **decision-maker**, and, if the decision is not to go, carries out the **fallback plan**. A fallback plan that was never tested is a risk, not a plan.

{% include diagrams/cut-exam.html %}

## 14. What Goes Wrong on Real Projects

| What goes wrong | What it looks like | What experienced Project Managers do |
|---|---|---|
| Steps without times | "Load the data, then reconcile" | A start time and a duration for every step |
| One person knows the step | The data lead is ill on Saturday | A backup owner for every step, who was in the rehearsals |
| No go or no-go criteria | The decision depends on who shouts loudest at midnight | Criteria agreed weeks before, with an owner each |
| Rollback never tested | The way back fails too | Roll back in rehearsal, and time it |
| No last safe time | The team finds a problem at 4 am with no way back | Work out the last safe time to roll back, and check against it |
| "Nearly done" updates | Nobody knows the real position | Started, finished, and the check result: nothing else |
| No rehearsal | The first full run is the real one | At least two rehearsals with the real people |
| Support not ready on Monday | Users call, and nobody answers | Hypercare desk staffed from the first minute |

> **Project Manager's perspective:**
>
> The best cutovers feel boring. Every step starts on time, every check passes, every message says "on plan". That boredom was bought in the weeks before, in the rehearsals and the arguments about criteria. If your go-live weekend feels exciting, something was missed earlier.

## 15. Start Today

If you have a go-live coming, start with three questions: **What are the steps, in order, with an owner for each? What must be true for us to go live? And what is the last moment we can still go back?** Write the answers on one page and share it with the owners this week. Then book the first rehearsal.

{% include diagrams/cut-checklist.html %}

## Key Takeaways

1. A cutover plan turns a go-live into timed steps, each with an owner, a backup, and a check anyone can see.
2. Agree the go or no-go criteria weeks before, in writing, with an owner for each. Decide against them, not against the pressure of the room.
3. Every go-live needs a tested way back, and a last safe time to use it.
4. Rehearse the whole cutover at least twice, including the rollback, and use the rehearsal times in the plan.
5. During the weekend: one bridge call, clear updates every two hours, and one decision-maker for each go or no-go point.
6. A boring go-live weekend is a well-planned one.

## Let's Discuss

**What is the one step you would never leave out of a cutover plan again?**

Share your answer in the comments on LinkedIn. Please leave out company, client and colleague names.
