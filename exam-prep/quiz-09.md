---
title: "Schedule Management"
description: "Ten practice questions on dependencies, the critical path, float, estimating, the schedule baseline and schedule compression, using situations from IT projects."
section: exam-prep
number: "09"
topic: "Based on Episode 09"
permalink: /exam-prep/quiz-09/
lesson: /episode-09/
---
Choose the best answer for each question. You'll see the explanation straight away.

## 1. Which output of Plan Schedule Management sets the rules for building, reporting and changing the schedule?

- [x] The schedule management plan
- [ ] The schedule baseline
- [ ] The Gantt chart
- [ ] The milestone list

> The schedule management plan defines the method, tool, units, reporting frequency, control thresholds and how changes are approved.

## 2. Integration testing cannot start until the modules are built. Which dependency is this?

- [ ] Start to start
- [ ] Finish to finish
- [x] Finish to start
- [ ] Start to finish

> The successor (integration testing) cannot start until the predecessor (building the modules) finishes. Finish to start is the most common link.

## 3. Path A takes 13 weeks and Path B takes 7 weeks. Both must finish before deployment. What is the float of Path B?

- [ ] 0 weeks
- [ ] 7 weeks
- [ ] 13 weeks
- [x] 6 weeks

> The longest path, A, is critical. Path B can slip by 13 − 7 = 6 weeks before it delays the project.

## 4. An activity has 5 days of total float. It is 3 days late. What happens to the project end date?

- [ ] It moves by 3 days
- [x] It does not move
- [ ] It moves by 2 days
- [ ] It moves by 5 days

> A delay smaller than the total float does not affect the end date. But the float is now almost used, so the activity needs close watching.

## 5. Optimistic = 4 days, most likely = 6 days, pessimistic = 10 days. What is the PERT estimate?

- [ ] 6.00 days
- [ ] 6.67 days
- [x] 6.33 days
- [ ] 5.33 days

> (4 + 4 × 6 + 10) ÷ 6 = 38 ÷ 6 = 6.33 days.

## 6. Development is three weeks late. A team member suggests changing the baseline dates so the project shows green again. What should the Project Manager do?

- [ ] Change the baseline, because it should always match reality
- [ ] Keep reporting the original dates until the delay is recovered
- [ ] Delete the baseline and work from the forecast only
- [x] Keep the baseline, report a realistic forecast, and change the baseline only through approved change control

> The baseline measures performance. The forecast shows the truth about today. Changing the baseline to hide a delay removes the warning signal.

## 7. The team adds two experienced developers to a late critical activity. There is extra cost. Which technique is this?

- [x] Crashing
- [ ] Fast tracking
- [ ] Resource leveling
- [ ] Rolling wave planning

> Crashing adds resources to shorten critical activities, usually at extra cost.

## 8. Testers start writing test cases while development is still in progress, instead of waiting. What is the main trade-off?

- [ ] Higher cost for each tester
- [x] More risk of rework if the build changes
- [ ] The critical path gets longer
- [ ] The baseline must be changed

> Overlapping work that was planned in sequence is fast tracking. It saves time but increases risk and rework.

## 9. To finish early, a Project Manager adds people to an activity that has 3 weeks of float. What is the effect on the end date?

- [ ] It moves earlier by 3 weeks
- [ ] It moves earlier by the time saved
- [x] Nothing changes, except the cost goes up
- [ ] The activity becomes critical

> Only the critical path decides the end date. Shortening an activity with float adds cost and gains no time.

## 10. A hybrid LMS project has a fixed six-month commitment and approval milestones, with the build done in two-week sprints. How is progress best tracked?

- [ ] Only by counting completed tasks
- [ ] Only by sprint velocity, with no milestones
- [ ] Only against a detailed task-level baseline for the whole six months
- [x] Against the approved milestones, with sprint results and burndown between them

> Hybrid scheduling combines predictive milestones with adaptive delivery. Milestones keep the commitment visible, and sprints show the detail.
