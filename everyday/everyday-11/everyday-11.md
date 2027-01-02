---
title: "How to Triage Defects, Explained With a New Flat's Snag List"
description: "43 things are wrong in the new flat, and the builder wants to fix the paint first. Learn the difference between severity and priority, what every defect record needs, how to run a 30-minute triage meeting, when a system is ready to go live, play fix now, fix later or reject, practise for the PMP, and take the free Excel defect triage tracker."
section: everyday
number: "11"
stage: everyday
topic: "Defect triage tracker"
permalink: /everyday/everyday-11/
image: /everyday/everyday-11/images/cover-illustration.png
image_alt: "Illustration: the builder in a hard hat says: paint first, it is quick! The Project Manager points to a board titled snag list, no water critical, door lock high, tile crack medium, paint low and retest fixed, and says: fix what stops us, not what is quick. Below are four labels: Severity, Priority, Owner and Retest."
---
Your family's new flat is finally ready. On handover day, the builder smiles and holds out a form: "All ready, sir. Sign here." Ninety percent of the money is paid; the last ten percent is due when you sign.

You walk through the flat first. The bathroom tap leaks. A bedroom wall has a long scratch. The kitchen has no water at all. The main door lock sticks. By the evening, the list has 43 items.

The next day, the builder's team starts work, on the paint. "It is quick, sir, we will finish it today." The kitchen still has no water.

Nobody is being lazy. The builder is fixing what is easy. You need what stops you from moving in. Those are two different orders, and somebody has to decide which one wins. On IT projects, that decision happens every day during testing, and the tool for it is a **defect triage tracker.**

## 1. Which Do We Fix First?

{% include diagrams/dft-comic.html %}

Look at what the sorted list does. It does not fix anything by itself. It agrees the order with the person paying, and it ties the last payment to the items that matter. On a project, that is triage.

## 2. Severity Is Not Priority

Two words decide the order. They sound alike, and most arguments in triage meetings come from mixing them up.

- **Severity** is how bad the impact is, if nothing is done. The tester usually proposes it.
- **Priority** is how soon it must be fixed. The product owner or the business decides it, in triage.

Most of the time they match. The interesting cases are the ones where they do not.

{% include diagrams/dft-grid.html %}

## 3. What Every Defect Record Needs

A developer who cannot reproduce a defect cannot fix it. A vague defect costs a day of messages before any work starts.

{% include diagrams/dft-fields.html %}

## 4. Agree the Severity Levels Before Testing Starts

If every tester uses their own scale, "critical" stops meaning anything. Write the levels down, with examples from your own system, and share them on day one.

| Severity | What it means | On an online examination system |
|---|---|---|
| **Critical** | A main function does not work, data is lost or wrong, or there is a security risk; no workaround | Candidates lose their answers when the connection drops |
| **High** | A main function works badly, or only for some users; a workaround is hard | 12 admit cards show the wrong exam centre |
| **Medium** | A function works, but not as specified; an easy workaround exists | A report takes 40 seconds to export |
| **Low** | Cosmetic; no effect on what users can do | A spelling mistake on the help page |

## 5. The Life of a Defect

Every defect moves through the same few states. The tracker shows where each one is, and where they pile up.

{% include diagrams/dft-life.html %}

Two states deserve attention. **Reopened** means the fix did not work; a defect reopened twice usually needs someone to look for the root cause, not a third quick fix. And **Deferred** means a decision to go live with a known defect, so it needs the product owner's name next to it.

## 6. The 30-Minute Triage Meeting

During testing, defects arrive every day. A short daily meeting keeps them moving, instead of sitting in a queue.

{% include diagrams/dft-meeting.html %}

> **Project Manager's perspective:**
>
> Keep triage short, and keep it about decisions. The meeting decides severity, priority, owner and due date. It does not fix the defect, and it does not design the fix. When a discussion starts about how to fix something, say: "Let's take that offline, with the two people who need to be there."

## 7. An Example: The Online Examination System

Here is a real kind of IT project: an online entrance examination for a university, with 40,000 candidates. User acceptance testing is in its second week; go-live is on 1 May, and the first exam is on 15 May. The triage board on 17 April:

| ID | Defect | Severity | Priority | Status | What the tracker says |
|---|---|---|---|---|---|
| **DEF-001** | Candidates lose their answers when the connection drops | Critical | P1 | Assigned | Overdue by 1 day |
| **DEF-002** | The timer keeps running while the page reloads | High | P1 | Ready to retest | Ready to retest |
| **DEF-003** | 12 admit cards show the wrong exam centre | High | P2 | Reopened | Reopened twice: find the root cause |
| **DEF-004** | University logo blurry on the results page | Low | P2 | Assigned | On time |
| **DEF-005** | Screen reader cannot read the question images | High | P2 | New | New for 3 days: triage it |
| **DEF-006** | Report export to Excel takes 40 seconds | Medium | P3 | Assigned | On time; workaround agreed |
| **DEF-007** | Spelling mistake on the help page | Low | P4 | Deferred | Deferred, approved by the product owner |
| **DEF-008** | Search does not find candidates by phone number | Medium | P3 | Rejected | Not a requirement; raised as change request CR-14 |
| **DEF-009** | Payment page fails for one bank's cards | Critical | P1 | Closed | Closed after retest |

Notice three things. DEF-004 is low severity but high priority: the vice-chancellor shows the results page at a launch event next week. DEF-005 has waited three days without triage, and it is an accessibility defect that could stop some candidates from taking the exam. And DEF-008 is not a defect at all: the system does what was agreed. It is a new request, so it goes through [change control]({{ '/toolkit/run-03/' | relative_url }}).

## 8. Your Turn: Fix Now, Fix Later or Reject?

{% include diagrams/dft-game.html %}

Notice the pattern. You fixed now anything that stops candidates from taking the exam fairly, or that is visible to the people who matter this week. You planned a later fix for things with a workaround. And you rejected the items where the system does what was agreed, then sent them to the right process.

{% include diagrams/dft-download.html %}

## 9. When Is It Good Enough to Go Live?

A system never has zero defects. The question is which defects you can live with. Agree the **exit criteria** before testing starts, with the sponsor and the business.

| Exit criterion | Target for the examination system | On 17 April |
|---|---|---|
| Critical defects open | 0 | 1: not met |
| High defects open | 0 | 3: not met |
| Medium defects open without a workaround | 5 or fewer | 0: met |
| Test scripts run | 100% | 86% |
| Reopened in the last week | Falling | Rising: DEF-003 twice |

On 17 April, the system is not ready. That is not a failure; it is two weeks before go-live, and the criteria show exactly what must happen by then. The same criteria become part of the go or no-go decision in the [cutover plan]({{ '/everyday/everyday-10/' | relative_url }}).

Watch the trend, not only the number. A project with 30 open defects that fell from 60 last week is in better shape than one with 10 that rose from 2.

## 10. Real Projects, Real Defects

Every kind of IT project has one kind of defect that matters most.

| Project | The defect that matters most | What experienced Project Managers watch |
|---|---|---|
| **ERP system moved to the cloud** | Wrong balances after data migration | Reconciliation defects, triaged the same day, owned by Finance |
| **HR management system (HRMS)** | Payroll calculation errors for some employee groups | Defects by employee group, tested against last month's payroll |
| **Learning platform (LMS)** | Course progress not saved on mobile | Defects by device and browser, against the supported list |
| **Mobile health app** | Wrong dose or reminder times | Any clinical defect treated as critical, whatever it looks like |
| **Online examination system** | Lost answers or wrong timers | Zero critical defects before the first exam, no exceptions |
| **Marketplace for local sellers** | Payments settled to the wrong seller | Payment defects fixed and retested with real small transactions |

## 11. Where the Project Manager Fits

The Project Manager does not test and does not fix. They make sure defects are found, decided on and closed in time for go-live.

- **Agree the rules first:** severity levels, priority rules, due dates for each priority, and exit criteria, before testing starts.
- **Make triage happen:** a short meeting every day during testing, with the test lead, the development lead and the product owner.
- **Watch the flow:** defects waiting for triage, overdue fixes, and fixes waiting for retest.
- **Protect the decision rights:** the product owner decides priority and deferrals; the tester's severity is not overruled to make numbers look better.
- **Report the trend:** open defects by severity, against the exit criteria, in every status report.

When a defect shows that the requirement itself was wrong, or missing, it is no longer just a defect. It is a change, and it goes through the change process. When a fix is stuck between two vendors, it may become an [escalation]({{ '/everyday/everyday-05/' | relative_url }}).

## 12. PMP Corner

Defects appear in the exam mostly in quality and change questions. Here is your small dictionary.

| On this page | In PMP language |
|---|---|
| Testing and finding defects | **Control Quality** (checking deliverables against the requirements) |
| A defect fixed and retested | A **verified deliverable** |
| Fixing a defect | **Defect repair**, one kind of **approved change request**, with **corrective** and **preventive actions** |
| A request for something not in the requirements | A **change request**, through **integrated change control** |
| Finding which modules cause most defects | **Pareto chart** (the 80/20 rule) |
| Asking "why" until you reach the cause | **Root cause analysis**, **cause-and-effect (fishbone) diagram**, **5 whys** |
| The cost of fixing, retesting and reopening | **Cost of nonconformance**, part of the **cost of quality** |
| Going live with an agreed workaround | A **workaround**, and an accepted **risk** |

In the PMBOK Guide, Eighth Edition, quality is built into processes and deliverables as a core principle, and checking deliverables links closely to the **Scope** performance domain: a deliverable is accepted only when it meets its criteria.

**The trap:** in the exam, when a deliverable has defects, the Project Manager does not quietly fix them, and does not hand over a deliverable that fails its criteria to meet a date. The best answer usually **finds the root cause**, processes the repair through the **change control** system, and **verifies** the fix before acceptance. And a request for something new, disguised as a defect, is a change request, not a defect.

{% include diagrams/dft-exam.html %}

## 13. What Goes Wrong on Real Projects

| What goes wrong | What it looks like | What experienced Project Managers do |
|---|---|---|
| Severity and priority mixed up | Every defect is "critical", so nothing is | Two separate fields, with written definitions |
| Vague defects | "Login doesn't work" | Steps, expected and actual result, and a screenshot, every time |
| No daily triage | New defects wait a week for anyone to look | A 30-minute meeting every day during testing |
| Fixes never retested | Defects closed by the developer who fixed them | Only the tester or the business closes a defect, after a retest |
| Quick fixes on repeat | The same defect reopened three times | After two reopens, look for the root cause |
| New requests logged as defects | The team builds scope that was never approved | Reject with a reason, and raise a change request |
| Severity lowered before go-live | Critical defects become "high" the week before launch | Severity follows the written definitions; only deferral needs a decision |

> **Project Manager's perspective:**
>
> Look at the defect list by module once a week. Usually one or two modules have most of the defects. That is your Pareto chart, and it tells you where to put an extra tester, a code review, or a conversation with the vendor, long before the numbers reach the steering committee.

## 14. Start Today

If your project is testing now, open the defect list and ask three questions: **Which defects have no owner? Which have waited more than two days for triage? And which fixes are waiting for a retest?** Those three lists are usually shorter than you fear, and fixing them speeds up everything else. Then write down the severity levels and exit criteria, if nobody has.

{% include diagrams/dft-checklist.html %}

## Key Takeaways

1. Severity is how bad the impact is; priority is how soon it must be fixed. Keep them separate.
2. Every defect needs steps to reproduce, the expected and actual result, evidence, severity, priority and an owner.
3. Agree the severity levels, the due dates for each priority and the exit criteria before testing starts.
4. Triage every day during testing, in 30 minutes, about decisions only.
5. Only a retest closes a defect. After two reopens, look for the root cause.
6. A request for something new is not a defect. Reject it kindly, and send it to change control.

## Let's Discuss

**What is the strangest argument about severity or priority you have seen in a triage meeting?**

Share your story in the comments on LinkedIn. Please leave out company, client and colleague names.
