---
title: "Project Finance Management: Budgeting, Cost Control and Earned Value"
description: "Half the budget spent, 40% of the work done: will we finish within ₹50 lakh? Episode 10 of Project Management Unplugged explains project finance with one LMS project: cost estimates, the cost baseline, reserves, earned value in rupees, forecasting and business value."
section: episodes
number: "10"
topic: "Finance management"
permalink: /episode-10/
image: /blogs/episode-10/images/cover-illustration.png
image_alt: "Illustration: two team members say: half the budget is gone! and ask: can we use the reserve? The Project Manager points to a board titled are we within budget?, with three bars, planned value ₹30 lakh, earned value ₹20 lakh and actual cost ₹25 lakh, two dials showing CPI 0.80 and SPI 0.67, and a forecast of ₹62.5 lakh."
quiz: /exam-prep/quiz-10/
next_episode: "Episode 11: Stakeholder Management: Managing Expectations, Engagement and Communication"
next_url: /episode-11/
---
Imagine you are managing a six-month LMS implementation, with an approved cost baseline of ₹50 lakh.

It is the end of month three. The team has spent ₹25 lakh, half the budget. At first glance, that sounds about right: half the money, half the time.

Then you look at the work. By today, the plan said 60% of the work should be done. The team has finished 40%.

{% include diagrams/fin-ask.html %}

You cannot answer the sponsor by looking at the money spent. You need four things: how much work was planned by now, how much is really done, what it cost, and what the rest is likely to cost.

This is where project finance management matters.

A Project Manager is not expected to be an accountant. But reading costs, budgets, variances and forecasts is part of making good project decisions, and of giving the sponsor an honest answer.

In this episode, we follow the same LMS project from the [last episode]({{ '/episode-09/' | relative_url }}): how its budget is built, how its costs are tracked, and how earned value shows whether it is financially healthy.

## 1. What Is Project Finance Management?

Project finance management is planning, estimating, budgeting, monitoring and controlling the money a project needs.

It answers questions like these:

- How much will the project cost, and where will the money go?
- How much funding do we need, and when?
- Are we spending as planned?
- Is the work we have done worth the money we have spent?
- What will the rest of the work cost?
- Will the project deliver the value it promised?

The LMS budget of ₹50 lakh covers project management, business analysis, development, testing, cloud infrastructure, software licences, security, deployment, training and vendor services.

**The goal is not simply to spend less. It is to use the money well, and deliver what the project promised.**

## 2. The Finance Performance Domain in the PMBOK Guide, Eighth Edition

Finance is one of the seven performance domains in the PMBOK Guide, Eighth Edition. It covers how a project uses and allocates money: its costs, its funding, and the value it is expected to bring.

The domain is usually described through four processes.

{% include diagrams/fin-four.html %}

## 3. The Four Finance Processes

### A. Plan Financial Management

Before anyone estimates a rupee, the Project Manager agrees how the money will be managed: the estimating methods, who approves the budget, how often costs are reported, who owns which costs, the variance thresholds, the funding arrangements and how financial changes are approved.

For the LMS, that means:

- A monthly budget review with the sponsor.
- Weekly tracking of costs and of vendor commitments.
- Formal approval for any change to the cost baseline.
- The finance team checks vendor invoices before payment.
- Escalation when the cost variance passes an agreed threshold, for example 10%.

**Key output:** the financial management plan, or its equivalent in your organization. It sets the discipline before the spending starts.

### B. Estimate Costs

Estimating costs means working out, as well as you can, what each piece of work will cost. The Project Manager does this with the team, work package by work package, from the [WBS]({{ '/episode-08/' | relative_url }}).

| Work package | Estimated cost |
|---|---:|
| Requirements and analysis | ₹4 lakh |
| Solution architecture and design | ₹5 lakh |
| Software development | ₹15 lakh |
| Testing and quality assurance | ₹6 lakh |
| Cloud infrastructure | ₹5 lakh |
| Security and integration | ₹5 lakh |
| Deployment and training | ₹3 lakh |
| Project management and coordination | ₹3 lakh |
| **Total estimated cost** | **₹46 lakh** |

The estimate is ₹46 lakh. But integration may take longer, the cloud may need more capacity, and a vendor may be late. An estimate built only on the best case is a promise you will probably break.

These are the four techniques you will use most:

| Technique | How it works | LMS example |
|---|---|---|
| **Analogous** | Compare with a similar past project | A past LMS cost ₹40 lakh. This one is larger, so ₹45 to ₹48 lakh |
| **Parametric** | A known rate times a quantity | One module costs about ₹2 lakh. Five modules: ₹10 lakh |
| **Bottom-up** | Estimate each piece and add them up | The ₹15 lakh development cost is the sum of each feature's estimate |
| **Three-point** | Optimistic, most likely and pessimistic, combined | The integration estimate below |

{% include diagrams/fin-pert.html %}

> **Project Manager's perspective:** Write the assumptions next to every estimate: "₹5 lakh for cloud, assuming 2,000 users and one test environment." When the sponsor later asks why the cost changed, the assumption that changed is your answer.

### C. Develop Budget

Next, the estimates are added up, the reserves are agreed, and the result is approved as the **cost baseline**: the budget the project will be measured against.

{% include diagrams/fin-build.html %}

| Component | Amount |
|---|---:|
| Work estimates | ₹46 lakh |
| Contingency reserve | ₹4 lakh |
| **Cost baseline** | **₹50 lakh** |
| Management reserve | ₹5 lakh |
| **Total project budget** | **₹55 lakh** |

So: **project budget = cost baseline + management reserve**, or ₹50 lakh + ₹5 lakh = ₹55 lakh.

The budget is also spread over time. The LMS needs more money during development than during requirements. That time-phased plan is what produces the S-curve you will see in section 6.

**Key output:** the cost baseline, with the funding requirements.

### D. Monitor and Control Finances

A budget is a plan. Control is what you do every week: track what was spent, compare it with what was planned and what was done, find the variances, forecast the final cost, manage changes, and watch vendor commitments that have not been invoiced yet.

When the LMS has spent ₹25 lakh but finished only 40% of the work, the Project Manager looks for the reason. Common ones are:

- Development took more effort than estimated.
- People were used on the project for longer than planned.
- A vendor raised its rates.
- Defects caused rework.
- Unplanned infrastructure spending.
- Scope was added without a change request.

The aim is to find the problem in month three, not in month six.

## 4. Money Spent Is Not Progress

Here is the LMS at the end of month three:

| Indicator | Amount |
|---|---:|
| Approved cost baseline | ₹50 lakh |
| Planned spend to date | ₹30 lakh |
| Actual spend to date | ₹25 lakh |

At first glance, the project looks under budget: ₹25 lakh spent against ₹30 lakh planned.

But that is only half the story. The team has done 40% of the work. In budget terms, the work done is worth 40% of ₹50 lakh: **₹20 lakh**. So the project has spent ₹25 lakh to do ₹20 lakh of work.

A project can look under budget simply because the work has not been done. To see the truth, you need **earned value management**.

## 5. Earned Value, Explained in Rupees

Earned value management (EVM) measures performance by putting scope, schedule and cost into one currency: money. It uses three numbers.

| Measure | Question | LMS at month three |
|---|---|---:|
| **Planned Value (PV)** | How much work should be done by now, in budget terms? | 60% of ₹50 lakh = ₹30 lakh |
| **Earned Value (EV)** | How much work is really done, in budget terms? | 40% of ₹50 lakh = ₹20 lakh |
| **Actual Cost (AC)** | How much did the work done really cost? | ₹25 lakh |

From these three numbers come two variances and two indexes. EV comes first in every formula.

| Measure | Formula | LMS | What it means |
|---|---|---:|---|
| **Schedule Variance (SV)** | EV − PV | −₹10 lakh | ₹10 lakh of planned work is not done |
| **Cost Variance (CV)** | EV − AC | −₹5 lakh | The work done cost ₹5 lakh more than its budget |
| **Schedule Performance Index (SPI)** | EV ÷ PV | 0.67 | Work is moving at two-thirds of the planned pace |
| **Cost Performance Index (CPI)** | EV ÷ AC | 0.80 | Each ₹1 spent buys ₹0.80 of planned work |

Here are all the numbers on one page.

{% include diagrams/fin-evm.html %}

The rule is simple. **Negative variances, and indexes below 1, are bad news. Positive variances, and indexes above 1, are good news.**

One important detail: schedule variance is in rupees, not days. To know how many weeks late the LMS really is, look at the critical path and the milestones, as in [Episode 09]({{ '/episode-09/' | relative_url }}).

> **Project Manager's perspective:** Earned value is only as honest as the "40% done". Agree in advance how work is counted as done, for example 0% until a feature passes testing, then 100%. "Almost finished" is the most expensive phrase in project reporting.

## 6. The Same Numbers Over Time: the S-Curve

Plotted month by month, PV, EV and AC make the classic S-curve. The gaps between the lines are the variances.

{% include diagrams/fin-curve.html %}

## 7. Forecasting the Final Cost

The sponsor's real question is about the end: what will this project cost when it is finished?

If the LMS keeps spending the way it has so far, the **estimate at completion (EAC)** is:

**EAC = BAC ÷ CPI = ₹50 lakh ÷ 0.80 = ₹62.5 lakh**

BAC, the **budget at completion**, is the ₹50 lakh cost baseline. Three more numbers complete the picture:

| Measure | Formula | LMS | What it means |
|---|---|---:|---|
| **Estimate to Complete (ETC)** | EAC − AC | ₹37.5 lakh | What the remaining work is likely to cost |
| **Variance at Completion (VAC)** | BAC − EAC | −₹12.5 lakh | The likely overrun at the end |
| **To-Complete Performance Index (TCPI)** | (BAC − EV) ÷ (BAC − AC) | 1.20 | The cost efficiency needed from now on to finish at ₹50 lakh |

TCPI tells a hard truth. The team has worked at a CPI of 0.80. To finish within ₹50 lakh, the remaining ₹30 lakh of work must be done for ₹25 lakh, a CPI of 1.20. That is a big jump. Before promising the original budget, the Project Manager checks whether anything will really change.

**EAC is a forecast, not a fact.** BAC ÷ CPI assumes the past continues. If the overspend came from a one-time problem that is now fixed, a different formula fits better: EAC = AC + (BAC − EV) = ₹25 lakh + ₹30 lakh = ₹55 lakh. Say which assumption you used.

## 8. Reserves: Planned Money for Surprises

Every project meets surprises: unclear requirements, vendor delays, people leaving, technical problems. Reserves are how the budget prepares for them.

{% include diagrams/fin-reserve.html %}

Know who controls each reserve and how to ask for it, before you need it. And never use reserves to hide a weak estimate. If the LMS has used its ₹4 lakh contingency by month three, that is news for the sponsor, not a secret.

## 9. Beyond the Budget: Is It Worth It?

A project can finish on budget and still waste money, if it does not deliver the value it promised. That is why finance is also about value.

{% include diagrams/fin-value.html %}

For the LMS, the business case expects a net benefit of ₹15 lakh over the agreed period: **ROI = ₹15 lakh ÷ ₹50 lakh × 100 = 30%**. If the project now costs ₹62.5 lakh, the same benefit gives an ROI of 24%. A cost overrun is also a value problem, and the sponsor needs to see both.

## 10. Finance in Predictive, Agile and Hybrid Projects

{% include diagrams/fin-ways.html %}

In an agile project the cost per sprint is often fixed, because the team is fixed. The question moves from "are we within budget?" to "are we getting the most value for each sprint we pay for?"

## 11. Common Finance Mistakes

| Mistake | What it looks like |
|---|---|
| Optimistic estimates | Only the best case is priced |
| Hidden costs left out | Licences, support, training or a second test environment appear later |
| Tracking only the money spent | "We have spent less than planned" while the work is behind |
| Ignoring small variances | Action starts only when the budget is almost gone |
| Treating reserves as spare money | Contingency is used for new features |
| Forgetting vendor commitments | Invoices are tracked, but signed orders not yet invoiced are not |
| Reporting the original budget as the forecast | The final cost is a surprise in the last month |
| Cutting quality to save money | Testing or security is reduced without looking at the risk |

> **Project Manager's perspective:** Report the forecast, not only the budget: "Budget ₹50 lakh, forecast ₹62.5 lakh, here is my recovery plan, and here is what it cannot fix." Sponsors can handle bad news in month three. What they cannot handle is the same news in month six.

## 12. Practical Finance Checklist

Before you approve or review a project budget, ask:

- Are all the main work packages in the estimate, including people, vendors, licences and environments?
- Are the estimating assumptions written down?
- Is the cost baseline approved, and phased by month?
- Are the contingency and management reserves separate, with clear owners?
- Is the funding there when the money is needed?
- Are we tracking the work done, not only the money spent?
- Are CPI and CV reviewed every month, where earned value is used?
- Is the final cost forecast realistic, and does it state its assumption?
- Does the project still justify its investment?

## 13. What the PMP Exam Likes to Ask

| The exam says | It means |
|---|---|
| CPI below 1 | Over budget: each rupee buys less than a rupee of work |
| SPI below 1 | Behind schedule, in terms of work value |
| CV or SV negative | Over budget, or behind schedule |
| EAC = BAC ÷ CPI | The current cost performance is expected to continue |
| EAC = AC + (BAC − EV) | Future work will be done at the planned rate |
| TCPI above 1 | The remaining work must be done more efficiently than planned |
| Contingency reserve | For known risks, inside the cost baseline |
| Management reserve | For unknown work, outside the cost baseline, needs approval |
| Cost baseline | The approved, time-phased budget, without the management reserve |
| BAC | The total cost baseline: the budget at completion |

**The trap:** a project that has spent less than planned is not necessarily under budget. Always compare the money spent with the **earned value**, not with the planned value.

## 14. Your Turn: Read the Numbers

{% include diagrams/fin-game.html %}

## Key Takeaways

1. Project finance management covers planning, estimating, budgeting, monitoring and controlling the project's money.
2. The Finance Performance Domain of the PMBOK Guide, Eighth Edition, is usually described through four processes: Plan Financial Management, Estimate Costs, Develop Budget, and Monitor and Control Finances.
3. Good estimates include all the work, their assumptions and their uncertainty.
4. The cost baseline includes the contingency reserve. The management reserve sits outside it, in the total budget.
5. Money spent is not progress. Earned value compares the work done with its budget.
6. PV is the work planned, EV is the work done, and AC is what it cost.
7. CPI shows cost efficiency, and SPI shows schedule efficiency. Below 1 is bad news.
8. EAC, ETC, VAC and TCPI turn today's numbers into a forecast.
9. ROI, NPV and TCO judge whether the money was worth spending.
10. Finance control is about value, not only about spending less.

## References

- [PMBOK Guide, Eighth Edition](https://www.pmi.org/standards/pmbok), Project Management Institute.
- [PMBOK Guide, Eighth Edition: errata, second printing (PDF)](https://www.pmi.org/-/media/pmi/documents/public/pdf/pmbok-standards/pg8-errata---second-printing.pdf), Project Management Institute.

The explanations, examples, figures and diagrams in this episode are our own. The LMS numbers are made up for learning. For the official wording, please read the guide itself.

## Let's Discuss

Imagine you are managing a software project with an approved cost baseline of ₹50 lakh.

At the end of month three, PV is ₹30 lakh, EV is ₹20 lakh and AC is ₹25 lakh. Your CPI is 0.80, and your forecast says the project may cost ₹62.5 lakh.

**As the Project Manager, what would you do first?**

Would you look for the cause of the overspend, review people and vendor costs, cut lower-priority scope, prepare a recovery plan, or take the new forecast to the sponsor?

And would you try to recover the original ₹50 lakh, or recommend a new budget based on realistic numbers?

Share your thoughts and practical experiences in the comments on LinkedIn.
