---
title: "How to Use Earned Value, Explained With a Kitchen Renovation"
description: "Two weeks into a four-week kitchen job, ₹2.6 lakh of ₹4 lakh is paid, and the contractor says you are on track. Learn the three numbers of earned value, the four questions they answer, how to measure progress honestly, how to forecast the final cost, play on track, watch or act, practise the PMP formulas, and take the free Excel earned value tracker."
section: everyday
number: "12"
stage: everyday
topic: "Earned value tracker"
permalink: /everyday/everyday-12/
image: /everyday/everyday-12/images/cover-illustration.png
image_alt: "Illustration: the contractor in a hard hat says: halfway, on track! The Project Manager points to a board titled kitchen: week 2, planned 2.0 lakh, earned 1.6 lakh, spent 2.6 lakh, CPI 0.62 and forecast 6.5 lakh, and says: spent is not the same as done. Below are four labels: Plan, Earned, Spent and Forecast."
---
Your family is renovating the kitchen. The contractor's quote is simple: new cabinets, plumbing, electrics, tiles and a counter top, in **four weeks, for ₹4 lakh.** Easy to remember.

At the end of week 2, you have paid two bills: ₹1.2 lakh and ₹1.4 lakh. That is ₹2.6 lakh, more than half. "Don't worry," the contractor says. "We are halfway. On track."

Then you look at the kitchen. The cabinets are in. Half the plumbing is done. The electrics have barely started. There are no tiles.

Is the job halfway? Half the *time* has passed. More than half the *money* has gone. But much less than half the *work* is done. Three different things, and "on track" only looked at one of them. Project Managers have a simple way to see all three together. It is called **earned value.**

## 1. Halfway, On Track?

{% include diagrams/evm-comic.html %}

Look at the last card. Nobody needed a spreadsheet to feel that something was wrong. But the three numbers turn a feeling into a fact, and a fact into a forecast: at this rate, the kitchen costs ₹6.5 lakh, not ₹4 lakh. Week 2 is the time to talk about that, not week 6.

## 2. Three Numbers

Earned value compares three amounts of money, all at the same date.

{% include diagrams/evm-three.html %}

The trick is the middle one. **Earned value is not what you spent. It is what the finished work is worth, at the planned price.** Cabinets planned at ₹1 lakh are worth ₹1 lakh when they are in, whatever they actually cost.

## 3. Four Questions the Numbers Answer

| Question | Formula | Kitchen, week 2 | What it says |
|---|---|---|---|
| **Are we ahead or behind?** | Schedule variance: **SV = EV − PV** | 1.6 − 2.0 = **−₹0.4 lakh** | ₹40,000 of planned work is not done |
| **Are we over or under budget?** | Cost variance: **CV = EV − AC** | 1.6 − 2.6 = **−₹1.0 lakh** | The done work cost ₹1 lakh more than planned |
| **How fast compared with the plan?** | Schedule performance index: **SPI = EV ÷ PV** | 1.6 ÷ 2.0 = **0.80** | 80 paise of work for every rupee of planned work |
| **How much work does each rupee buy?** | Cost performance index: **CPI = EV ÷ AC** | 1.6 ÷ 2.6 = **0.62** | 62 paise of work for every rupee spent |

One rule makes them easy to read: **negative variance or an index below 1 is bad news; positive or above 1 is good news.** And earned value always comes first in the formula.

## 4. Measure Progress Honestly

Earned value is only as good as the "percent complete" behind it. Ask a developer how far along they are, and you will hear "90%" for weeks. That is why experienced teams agree a rule for each piece of work, before it starts.

{% include diagrams/evm-measure.html %}

> **Project Manager's perspective:**
>
> Ask "what can I count?" instead of "how far along are you?" Screens accepted, interfaces tested, APIs passing their tests, data loads reconciled. If nothing can be counted, use 0/100 for small work, or 50/50 for work of a few weeks. An honest 50% is worth more than an optimistic 90%.

## 5. An Example: The Mobile Health App

Here is a real kind of IT project: a mobile app for a chain of clinics, where patients book appointments, see their reports and get medicine reminders. The budget is **₹60 lakh over six months**, January to June. The status at the end of March:

| Work package | Budget | How progress is measured | Planned value | Earned value | Actual cost | SPI | CPI |
|---|---:|---|---:|---:|---:|---:|---:|
| **Design** | ₹8.0 L | 0/100: design signed off | ₹8.0 L | ₹8.0 L | ₹9.0 L | 1.00 | 0.89 |
| **Backend** | ₹18.0 L | Units: 12 of 24 APIs passing tests | ₹12.0 L | ₹9.0 L | ₹11.0 L | 0.75 | 0.82 |
| **Mobile app** | ₹16.0 L | Milestones: first of four screen sets accepted | ₹5.4 L | ₹4.0 L | ₹5.0 L | 0.74 | 0.80 |
| **Integrations** | ₹8.0 L | Units: 1 of 4 interfaces tested | ₹2.1 L | ₹2.0 L | ₹2.5 L | 0.95 | 0.80 |
| **Testing** | ₹6.0 L | 0/100 | — | — | — | — | — |
| **Launch and training** | ₹4.0 L | 0/100 | — | — | — | — | — |
| **Project** | **₹60.0 L** | | **₹27.5 L** | **₹23.0 L** | **₹27.5 L** | **0.84** | **0.84** |

Look at the bottom line first. The project has spent exactly what it planned to spend by now, ₹27.5 lakh. A budget report that compares only *planned* with *actual* would say "on budget". Earned value says something very different: only ₹23 lakh of work is done, so the project is behind schedule **and** over budget, both by about 16%.

Then look at the rows. The backend is the biggest problem: a quarter behind, and each rupee buying only 82 paise of work. That is where the Project Manager's next conversation is.

## 6. Reading SPI and CPI Together

{% include diagrams/evm-grid.html %}

## 7. Forecast: Where Will We Finish?

The most useful thing earned value does is look forward. If nothing changes, what will the whole project cost?

{% include diagrams/evm-forecast.html %}

For the mobile health app, the Project Manager reports: **"At the current cost performance, the app will cost about ₹72 lakh, ₹12 lakh over budget. To finish within ₹60 lakh, the remaining work would need a CPI of 1.14, which the team has not achieved on any work package so far. We recommend..."** That sentence, with a recommendation, is what a sponsor needs. Not the formulas.

## 8. Your Turn: On Track, Watch or Act?

{% include diagrams/evm-game.html %}

Notice the pattern. Small differences in the first weeks are noise. Indexes below 0.9 that stay there are a signal, and the earlier you act, the more options you have. Studies of large US defence contracts found that once a project is about 20% complete, its cumulative CPI rarely changes by more than about 10%. The first months are where a recovery is cheapest.

{% include diagrams/evm-download.html %}

## 9. Earned Value on Agile Projects

Earned value works on agile projects too, with story points instead of work packages. If a release is planned at 400 points for ₹40 lakh, then each point of **done** work earns ₹10,000.

| Sprint 6 of 10 | Value |
|---|---|
| Planned value: 6 of 10 sprints of the release budget | ₹24 lakh |
| Earned value: 210 of 400 points done, × ₹40 lakh | ₹21 lakh |
| Actual cost: six sprints of the team | ₹24 lakh |
| SPI and CPI | 0.88 and 0.88 |

The burn-up chart shows the same story visually. The numbers add something a chart does not: what the release will cost if the team keeps its current pace.

## 10. Real Projects, Real Numbers

Every kind of IT project has one place where earned value catches a problem early.

| Project | Where earned value helps most | What experienced Project Managers measure |
|---|---|---|
| **ERP system moved to the cloud** | Data migration, which looks "nearly done" for months | Data loads reconciled, not data loads started |
| **HR management system (HRMS)** | Configuration across many offices | Offices configured and accepted, one by one |
| **Learning platform (LMS)** | Course content from a vendor | Courses accepted against the content checklist |
| **Mobile health app** | Backend APIs that the app depends on | APIs passing their tests, not APIs written |
| **Online examination system** | Load and security testing | Test cycles passed, against the exit criteria |
| **Marketplace for local sellers** | Seller onboarding features | Features accepted by the product owner |

## 11. Where the Project Manager Fits

- **Set it up:** break the budget into work packages, agree how progress is measured for each one, and record the planned value for each month. The [budget tracker]({{ '/toolkit/run-04/' | relative_url }}) and the [project schedule]({{ '/toolkit/plan-05/' | relative_url }}) give you the starting numbers.
- **Measure it monthly:** collect the actual cost from Finance and the progress from the teams, using the agreed rules, on the same date.
- **Explain it simply:** in the [status report]({{ '/toolkit/run-02/' | relative_url }}), give the two indexes, the forecast, the cause and a recommendation, in words. A chart of planned value, earned value and actual cost over time shows the trend at a glance.
- **Act early:** an index below 0.9 is a question to ask the team this week, not a number to watch for three months.

## 12. PMP Corner

Earned value is one of the few topics where the exam expects you to calculate. Here is everything in one table.

| Term | Formula | Meaning |
|---|---|---|
| **BAC**, budget at completion | The total budget | ₹60 L |
| **PV**, planned value | Budget of the work planned by now | ₹27.5 L |
| **EV**, earned value | Budget of the work actually done | ₹23.0 L |
| **AC**, actual cost | What the done work cost | ₹27.5 L |
| **SV**, schedule variance | EV − PV | −₹4.5 L (behind) |
| **CV**, cost variance | EV − AC | −₹4.5 L (over budget) |
| **SPI** | EV ÷ PV | 0.84 |
| **CPI** | EV ÷ AC | 0.84 |
| **EAC**, estimate at completion, typical | BAC ÷ CPI | ₹71.7 L |
| **EAC**, if the problem was a one-off | AC + (BAC − EV) | ₹64.5 L |
| **EAC**, if both cost and schedule drive it | AC + (BAC − EV) ÷ (CPI × SPI) | ₹80.4 L |
| **ETC**, estimate to complete | EAC − AC | ₹44.2 L |
| **VAC**, variance at completion | BAC − EAC | −₹11.7 L |
| **TCPI**, to-complete performance index | (BAC − EV) ÷ (BAC − AC) | 1.14 |

In the PMBOK Guide, Eighth Edition, earned value sits in the **Finance** performance domain, with links to the **Schedule** domain, as one way to measure performance against the baselines.

**The trap:** read the story before choosing the EAC formula. If the overrun was caused by something that will not happen again, such as a one-time price increase, use AC + (BAC − EV). If the team's performance so far is expected to continue, use BAC ÷ CPI. And remember: SV is in money, not in days, and at the end of a project it always returns to zero, because all the planned work is eventually done.

{% include diagrams/evm-exam.html %}

## 13. What Goes Wrong on Real Projects

| What goes wrong | What it looks like | What experienced Project Managers do |
|---|---|---|
| Spent compared with planned only | "We have spent what we planned, so we are fine" | Always compare with earned value |
| Optimistic percent complete | Every task is 90% done for weeks | Agree 0/100, 50/50, units or milestones in advance |
| Actual cost arrives late | Vendor invoices a month late, so CPI looks too good | Include accruals: work done but not yet invoiced |
| No baseline | The plan changes every month, so PV means nothing | Freeze the baseline; change it only through change control |
| Formulas instead of a message | The sponsor gets twelve numbers and no recommendation | Two indexes, a forecast, the cause and a recommendation |
| Acting too late | CPI below 0.9 for three months before anyone talks | Ask about any index below 0.9 the same week |

> **Project Manager's perspective:**
>
> When CPI is bad, the first question is not "who overspent?" but "was the estimate wrong, or is the work going wrong?" A wrong estimate needs a new baseline and an honest conversation with the sponsor. Work going wrong needs a change in how the work is done. The numbers look the same; the actions are completely different.

## 14. Start Today

Take your current project and the last month's actual cost. For each main piece of work, ask one question: **"What is the finished part worth, at the planned price?"** Add those up. That is your earned value. Compare it with what you planned to have done, and with what you spent. If the three numbers surprise you, you have found the conversation for this week.

{% include diagrams/evm-checklist.html %}

## Key Takeaways

1. Three numbers, at the same date: planned value, earned value and actual cost. Earned value is what the done work is worth at the planned price.
2. SV and CV show the gap in money; SPI and CPI show the rate. Below 1 is bad news.
3. Agree how progress is measured before work starts: 0/100, 50/50, units or milestones. Avoid guessed percentages.
4. Forecast the final cost with EAC, and choose the formula that matches the story.
5. Act when an index stays below 0.9. The earlier, the more options you have.
6. Give the sponsor a message, not formulas: where we are, where we will finish, why, and what you recommend.

## Let's Discuss

**Have you seen a project that was "on budget" until the day it suddenly was not? What would earned value have shown earlier?**

Share your story in the comments on LinkedIn. Please leave out company, client and colleague names.
