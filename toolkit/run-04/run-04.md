---
title: "How to Track a Project Budget, Explained With a Room on the Terrace"
description: "Half the money is gone. Is half the room built? Learn earned value, CPI, SPI and the forecast at completion, see where reserves sit, play bring the forecast back, practise for the PMP, and take the free Excel budget tracker."
section: toolkit
number: "04"
stage: run
topic: "Budget tracker"
permalink: /toolkit/run-04/
image: /toolkit/run-04/images/cover-illustration.png
image_alt: "Illustration: a half-built brick room on a terrace. Uncle holds up a bill and says: half the money, half the time! The Project Manager stands by a board with three bars, planned, earned and spent, and asks: but is half the work done? Below are four labels: Planned, Earned, Spent and Forecast."
---
The family is building a new room on the terrace. The contractor's price is ₹6 lakh, and the work should take eight weeks.

In week four, ₹3.6 lakh has been paid. Uncle is happy: "Half the time, a little more than half the money. About right!" But nobody has asked the question that matters: **how much of the room is really built?**

On projects, the answer to that question is called **earned value**. It is the simplest way to see whether the money is buying the work it should.

## 1. Half the Money, Less Than Half the Work

{% include diagrams/bud-terrace.html %}

Look at what happened in week four. The bills looked normal. Only when someone compared the money with the **work really finished** did the problem appear. And because it appeared in week four, there was still time to fix it.

## 2. Three Numbers, Side by Side

A budget report that shows only the money spent answers half a question. You need three numbers, all in rupees:

{% include diagrams/bud-three.html %}

- **Planned value (PV):** the value of the work you planned to finish by now.
- **Earned value (EV):** the value of the work really finished, at the planned price.
- **Actual cost (AC):** the money really spent.

The trick is in earned value. You do not ask "how much did we spend?" or "how busy were we?". You ask "**what is finished, and what was it supposed to cost?**"

## 3. Two Signals and a Forecast

From the three numbers come two simple signals and one forecast.

{% include diagrams/bud-signals.html %}

The forecast assumes the work goes on the way it has so far. That is why it is so useful early: it shows where you are heading while there is still time to change direction.

> **Project Manager's perspective:**
>
> Sponsors forgive an overrun they hear about early, with a cause and a plan. They rarely forgive one they discover themselves, at the end.

## 4. From Estimates to a Tracked Budget

A budget is not one big number. It is built from the [work breakdown structure (WBS)]({{ '/toolkit/plan-02/' | relative_url }}) and the [estimates]({{ '/toolkit/plan-03/' | relative_url }}), one work package at a time, and it follows the [schedule]({{ '/toolkit/plan-05/' | relative_url }}).

{% include diagrams/bud-steps.html %}

Step 4 is where most budget reports go wrong. "We are 80% done" often means "we have used 80% of the time". Count only what is **finished**: a tested screen, a moved data set, a signed-off course. For bigger work packages, agree simple rules in advance, for example 0% when started, 50% when built, 100% when accepted.

## 5. Where the Money Sits

Not all of the money is for the work you planned. A good budget keeps money aside for risks, and everyone knows who may use it.

{% include diagrams/bud-reserve.html %}

The contingency reserve belongs to the risks in your [RAID log]({{ '/toolkit/run-01/' | relative_url }}). When one of them happens, the response can be paid from it, and you record that it was used. The management reserve is different. It is for surprises nobody saw, and only the sponsor can release it.

## 6. Read the Signals Together

CPI and SPI tell different stories, and the most useful insight comes from reading them together.

{% include diagrams/bud-quad.html %}

## 7. Your Turn: Bring the Forecast Back

Back to the office, and the learning platform (LMS) for 900 employees. It is the end of April. The staff data cleaning has cost much more than planned, and the forecast is above the budget. Choose what you would do.

{% include diagrams/bud-fix.html %}

Try the tempting options too, and read what they really do. Notice that every honest saving has an owner who must agree: the vendor, the product owner, HR. A Project Manager does not save money alone.

> **Project Manager's perspective:**
>
> When the forecast goes over, there are only a few honest levers: fix the cause, reduce the scope with agreement, find a cheaper way to the same result, or ask for more money. Cutting quality quietly is not one of them.

{% include diagrams/bud-download.html %}

## 8. Real Projects, Real Budgets

Here is what often eats the budget in six kinds of IT projects. It is rarely the obvious work. It is usually something that was missed, underestimated, or billed later.

| Project | What often eats the budget | An early signal | What to track |
|---|---|---|---|
| **ERP system moved to the cloud** | Paying for the old and the new system at the same time, for longer than planned | The cut-over date moves, but the cloud bills have already started | Cloud running costs every month, against the plan |
| **HR management system (HRMS)** | Licences priced per employee, and extra payroll parallel runs | The employee count or the number of parallel runs goes up | Licence count, and the cost of each parallel run |
| **Learning platform (LMS)** | Data cleaning and course content | The vendor bills more hours than estimated in the first month | Hours billed against the agreed estimate, every month |
| **Mobile health app** | Security testing and fixes before the privacy approval | The first security test finds many issues | Rework effort after each security test |
| **Online examination system** | Extra servers for the load test and the exam days | The load test needs more servers than planned | Cloud costs for test and exam days |
| **Marketplace for local sellers** | Payment gateway fees and integrations with other systems | Each new integration takes longer than the first one | Cost for each integration, against its estimate |

Look at the last column. Most of these costs can be counted every month, long before the final invoice.

## 9. Reporting the Budget

The budget belongs in your [status report]({{ '/toolkit/run-02/' | relative_url }}), every time. Keep it short and honest:

- **The forecast, not only the spend:** "Forecast at completion: ₹43 lakh, against a budget of ₹36 lakh" says much more than "₹17 lakh spent".
- **The cause:** "The staff data needed 30% more cleaning than planned."
- **What you are doing about it:** the actions, their owners and their effect on the forecast.
- **What you need from the sponsor:** a decision on scope, the reserve, or the date.

When the fix changes the scope, the time or the budget, it is a decision for the [change request]({{ '/toolkit/run-03/' | relative_url }}) process, not a quiet adjustment.

## 10. PMP Corner

The ideas are the same in the exam, but the words are different. Here is your small dictionary.

| On this page | In PMP language |
|---|---|
| Comparing planned, earned and spent | **Earned value management (EVM)** |
| The total budget for the work | **Budget at completion (BAC)** |
| The value of the work planned by now | **Planned value (PV)** |
| The value of the work really finished | **Earned value (EV)** |
| The money really spent | **Actual cost (AC)** |
| Earned value minus actual cost | **Cost variance (CV)** |
| Earned value minus planned value | **Schedule variance (SV)** |
| Earned value divided by actual cost | **Cost performance index (CPI)** |
| Earned value divided by planned value | **Schedule performance index (SPI)** |
| The expected total cost | **Estimate at completion (EAC)** |
| What the rest of the work will cost | **Estimate to complete (ETC)** |
| Budget minus the expected total cost | **Variance at completion (VAC)** |
| How efficient the rest of the work must be to meet the budget | **To-complete performance index (TCPI)** |
| Money for known risks | **Contingency reserve**, part of the **cost baseline** |
| Money for surprises nobody saw | **Management reserve**, outside the cost baseline |
| The chart of planned, earned and spent over time | **S-curve** |

The formulas to know by heart:

- **CV = EV − AC** and **SV = EV − PV.** Negative is bad.
- **CPI = EV ÷ AC** and **SPI = EV ÷ PV.** Below 1 is bad.
- **EAC = BAC ÷ CPI** when the cost performance will stay the same. **EAC = AC + (BAC − EV)** when the cause is fixed and the rest of the work will go as planned.
- **ETC = EAC − AC**, **VAC = BAC − EAC**, and **TCPI = (BAC − EV) ÷ (BAC − AC).**

**The trap:** in exam questions, negative variances and indexes below 1 are bad news, so read the signs carefully. Remember that the **management reserve is not part of the cost baseline**: using it needs approval, usually with a change. And when the cause of an overrun is fixed, the question may want **EAC = AC + (BAC − EV)**, not BAC ÷ CPI. Read what the question says about the future.

{% include diagrams/bud-exam.html %}

## 11. What Goes Wrong on Real Projects

| What goes wrong | What it looks like | What experienced Project Managers do |
|---|---|---|
| Money spent is taken as progress | "Half the budget is spent, so we are half done" | Measure finished deliverables, and compare them with the money |
| Late invoices | The budget looks fine for months, then the vendor's bills arrive all at once | Track signed orders and contracts too, not only what is paid |
| Hidden costs | Internal staff time, licences and cloud bills nobody counted | Agree at the start what is in the budget, and who reports each cost |
| Reserve used as spare money | The contingency reserve pays for new features | Use the contingency only for the risks it was kept for, and record each use |
| Bad news held back | "We will catch up next month", for four months | Report the forecast early, with the cause and the options |
| Saving on the wrong things | Testing and training are cut to protect the budget | Save on scope the sponsor agrees to, never quietly on quality |

> **Project Manager's perspective:**
>
> The most useful number in a budget report is not what you spent. It is what you now expect to spend by the end, and why that number changed since last month.

## 12. Start Today

Take your current project and write down three numbers for this month: the value of the work planned by now, the value of the work really finished, and the money really spent. If you cannot fill in the middle number, that is your first job this week.

{% include diagrams/bud-checklist.html %}

## Key Takeaways

1. Money spent is not progress. Compare it with the value of the work really finished.
2. Three numbers: planned value, earned value and actual cost.
3. CPI = EV ÷ AC shows the cost, and SPI = EV ÷ PV shows the speed. Below 1 is worse than the plan.
4. The forecast at completion shows where you are heading while there is still time to act.
5. Keep a contingency reserve for known risks. The management reserve belongs to the sponsor.
6. Report the forecast, the cause and your options early, and save money honestly, never on quality.

## Let's Discuss

**What was the biggest surprise in a project budget you have seen?**

Was it a late invoice, a cost nobody counted, or a report that said "on budget" until the very end? How was it found?

Share your story in the comments on LinkedIn. Please leave out company and client names.
