---
title: "How to Estimate Project Work, Explained With Painting the New House"
description: "Uncle said two days. The painter said four. It took six. Learn four ways to estimate, give a RANGE, try a three-point calculator, practise for the PMP, and take the free Excel estimation sheet."
section: toolkit
number: "03"
stage: plan
topic: "Estimation sheet"
permalink: /toolkit/plan-03/
image: /toolkit/plan-03/images/cover-illustration.png
image_alt: "Illustration: a wall is half painted, with a paint roller and a tray in front of it. Uncle says: two days! The Project Manager stands beside a board with three numbers, 4, 5 and 9 days, and says: five to six days, nine at most. Below are five labels: range, assumptions, name the method, the doers, and estimate again."
---
After the move, the new house needs paint. Mum asks the question that every sponsor asks: "How long will it take?"

Uncle answers first: "Two days." The painter measures the walls and says: "Four days." The work takes six. Nobody lied. They simply gave one number each, and one number is almost always wrong.

This is what **estimation** is about. Not guessing the exact answer, but giving an honest range, with reasons, that people can plan with. Every schedule and every budget starts here.

## 1. How Long to Paint the House?

{% include diagrams/est-paint.html %}

An **estimate** is a forecast of how much work, time or money something will take. It is not a promise. Uncle used one past job, the painter used a rate, and you used three numbers. Each of these is a real estimation method, and each has its place.

## 2. Four Ways to Estimate

{% include diagrams/est-ways.html %}

Early in a project you know little, so you use fast methods: like last time, or rate times quantity. When the [WBS]({{ '/toolkit/plan-02/' | relative_url }}) is ready, you can estimate every work package from the bottom up. Three-point estimates fit wherever the work is new or uncertain.

## 3. Give a RANGE

{% include diagrams/est-letters.html %}

The R is the one that changes conversations. "Four days" turns into a promise in the mind of the person who hears it. "Five to six days, nine at most if it rains" turns into a plan, with a reason to watch the weather.

## 4. Try It: a Three-Point Estimate

Back to the office and the learning platform for 900 employees. In the WBS, work package 1.3.2 is "Staff records moved". The data lead has done data moves before, but never from this old system.

{% include diagrams/est-pert.html %}

There are two common formulas. The **simple average** (triangular) gives the three numbers the same weight. The **weighted average** (beta, or PERT) counts the most likely case four times, so it stays closer to it. Both are above the most likely case when the worst case is far away. That is the point: the bad days are real, and the estimate should include them.

## 5. Your Turn: How Sure Can You Be?

{% include diagrams/est-cone.html %}

This shape has a name: the **cone of uncertainty**. At the start of a project, honest estimates are wide. As you learn, they get narrower. A Project Manager who gives one exact date in week 1, or a wide range in month 4, is not following the cone.

## 6. Effort, Duration and Cost

Three words that people often mix up, with expensive results.

{% include diagrams/est-flow.html %}

{% include diagrams/est-download.html %}

## 7. Real Projects, Real Estimates

Here is how estimation can look on six kinds of IT projects. The method follows the work: where good data exists, use a rate; where the work is new, use three numbers.

| Project | What you estimate | A method that fits | Watch out for |
|---|---|---|---|
| **ERP system moved to the cloud** | 40 interfaces, and the cut-over weekend | Rate per interface from the vendor's past moves. Like last time for the cut-over | Old interfaces that nobody documented |
| **HR management system (HRMS)** | Payroll rules for 12 office locations | Bottom-up for each module. Three-point for the payroll rules | Local rules that differ from state to state |
| **Learning platform (LMS)** | Ten courses moved to the new platform | Rate &times; quantity: 8 hours per course, checked on one pilot course | Courses with video take longer |
| **Mobile health app** | A new symptom-check feature | Three-point, because nobody has built it before | Privacy reviews and approvals |
| **Online examination system** | Exam day for 20,000 candidates | Like the last exam, plus load tests for every 1,000 candidates | The peak in the first ten minutes |
| **Company website on AWS** | 60 pages and the monthly cloud cost | Hours per page template. The AWS Pricing Calculator for the cloud cost | Content that arrives late |

Notice the last column. The biggest errors rarely come from the formula. They come from the work that nobody thought of when the number was given.

> **Project Manager's perspective:**
>
> Ask the person who will do the work for three numbers, then ask one more question: "What would have to happen for the worst case to come true?" The answer is the start of your risk list.

## 8. Padding, Reserves and the Sponsor's Number

Two things happen on almost every project.

**Hidden padding.** Everyone quietly adds 20 or 30 percent "to be safe". The total gets too big, and the extra time disappears anyway, because work tends to fill the time it is given. Better: make the uncertainty visible with three-point estimates, and keep a separate, visible **contingency reserve** for the known risks, with the [RAID log]({{ '/toolkit/run-01/' | relative_url }}) to show which risks they are.

**The sponsor's number.** "It must be done in four months." A date wished for is not an estimate. Estimate first. If the estimate is longer than the wish, do not just cut the numbers. Show the options: less scope, more people, a later date, or more risk. Then the sponsor decides with facts.

## 9. PMP Corner

The ideas are the same in the exam, but the words are different. Here is your small dictionary.

| On this page | In PMP language |
|---|---|
| Like last time | **Analogous estimating** |
| Rate &times; quantity | **Parametric estimating** |
| Best, likely, worst | **Three-point estimating** (triangular or beta/PERT) |
| Sum of the pieces | **Bottom-up estimating** |
| Asking people who have done it | **Expert judgment** |
| The written reasons behind each number | **Basis of estimates** |
| The early, wide range | **Rough order of magnitude (ROM) estimate** |
| Time or money kept for known risks | **Contingency reserve** |
| Time or money kept for unknown risks | **Management reserve** |

**The formulas.** Simple (triangular) average: (O + M + P) &divide; 3. Weighted (beta, PERT) average: (O + 4M + P) &divide; 6. Standard deviation: (P &minus; O) &divide; 6. Here O is the best case, M the most likely and P the worst case. As a common reference, the PMBOK Guide (6th edition) gives a rough order of magnitude estimate a range of &minus;25% to +75%, and a definitive estimate &minus;5% to +10%.

**The trap:** when a sponsor or a manager asks for a shorter estimate, the answer in the exam is almost never "cut the estimate" or "ask the team for overtime". The Project Manager analyzes the impact and presents the options. Also read the question carefully: "PERT" or "beta" means divide by 6, and "triangular" or "simple average" means divide by 3. And remember who estimates: the people who do the work, with the Project Manager guiding.

{% include diagrams/est-exam.html %}

## 10. What Goes Wrong on Real Projects

| What goes wrong | What it looks like | What experienced Project Managers do |
|---|---|---|
| One number | "Four days" becomes a promise in the first meeting | Give a range, with the assumptions next to it |
| The date comes first | The estimate is made to fit a date that was already announced | Estimate first. If the date is fixed, show what must change to meet it |
| Hidden padding | Everybody adds 30% quietly, and the work still fills the time | Three-point estimates and a visible contingency reserve |
| Effort taken as duration | 40 hours planned as one week, for someone who is on three projects | Check how many hours a day people really have |
| The Project Manager estimates alone | Numbers that nobody in the team feels committed to | The people who do the work estimate. The Project Manager asks the questions |
| Never estimated again | The guess from week 1 is still the plan in month 5 | Estimate again at each milestone, and narrow the range |

> **Project Manager's perspective:**
>
> An estimate is a forecast, not a promise. When the assumptions change, the estimate changes, and the sponsor should hear it from you first, not from the calendar.

## 11. Start Today

Take one work package from your current project. Ask the person who will do it for three numbers: best, most likely and worst. Work out the PERT estimate, and write two assumptions next to it. Then ask: "What would make the worst case come true?" You now have a better estimate than most plans start with.

{% include diagrams/est-checklist.html %}

## Key Takeaways

1. An estimate is a forecast with assumptions, not a promise.
2. Use four methods: like last time, rate times quantity, three points, and the sum of the pieces.
3. Remember RANGE: a range, the assumptions, the method, the people who do the work, and estimate again.
4. PERT: (best + 4 &times; most likely + worst) &divide; 6. It includes the bad days.
5. Effort is not duration. Check how many hours a day people really have.
6. Keep known risks in a visible contingency reserve, not in hidden padding.

## Let's Discuss

**What was the worst estimate you have seen on a project?**

Was it one number given too early, a date chosen first, or work that nobody counted? What would you do differently today?

Share your story in the comments on LinkedIn. Please leave out company and client names.
