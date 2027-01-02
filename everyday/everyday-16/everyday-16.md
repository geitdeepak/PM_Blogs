---
title: "How to Run a Retrospective That Changes Something, Explained With Sunday Lunch at Nani's"
description: "Every Sunday, the family leaves 40 minutes late for lunch at Nani's, and every Sunday the car ride is about whose fault it was. Learn the five stages of a retrospective, choose a format, make it safe to speak, agree actions that actually happen, play good action, too vague or blame, practise for the PMP, and take the free Excel retrospective kit."
section: everyday
number: "16"
stage: everyday
topic: "Retrospective kit"
permalink: /everyday/everyday-16/
image: /everyday/everyday-16/images/cover-illustration.png
image_alt: "Illustration: Dad says: whose fault was it this time? The Project Manager points to a board titled Sunday at Nani's: Sunday 1, 40 minutes late; Sunday 2, 15 minutes; Sunday 3, 10 minutes; Sunday 4, on time; next try, a key hook. The Project Manager says: what will we try next week? A car stands on the right. Below are four labels: Look back, Find causes, Choose one and Follow up."
---
Every Sunday, the family has lunch at Nani's. Every Sunday, the plan is to leave at eleven. And every Sunday, the car pulls out at about twenty to twelve.

The car ride is always the same conversation. "Whose fault was it this time?" Someone was in the bathroom too long. Someone could not find their shoes. Someone forgot that Nani's sweets had not been bought. Everyone defends themselves, everyone arrives annoyed, and next Sunday it happens again.

Then, one Sunday evening, someone tries something different. Ten minutes, no blame, three questions: **What helped? What slowed us down? What is one thing we will try next week?** The answer to the second question is not a person at all: five people, one bathroom. The thing to try is a bathroom timetable.

The next Sunday, the family is fifteen minutes late. Then ten. On the fourth Sunday, Nani opens the door and asks whether everyone is all right, because they are on time.

That ten-minute conversation is a **retrospective**. IT teams hold them every sprint. Many of them feel like the car ride: the same complaints, a long list of actions, and nothing changes. This page is about the other kind.

## 1. Late Again

{% include diagrams/ret-comic.html %}

Notice what changed between the first card and the second. The problem did not change, and neither did the people. Only the question did: from "whose fault?" to "what will we try?"

## 2. What a Retrospective Is, and Is Not

A retrospective is a regular, short meeting where a team looks at **how it works**, not at what it built, and chooses one or two things to improve.

| | Retrospective | Lessons learned | Blame session |
|---|---|---|---|
| **When** | Every sprint, or every two to four weeks | At the end of a phase or a project | Whenever something goes wrong |
| **Who benefits** | This team, starting next sprint | Future projects | Nobody |
| **The question** | What will we try next? | What should others know? | Whose fault was it? |
| **The result** | One or two actions, done and checked | Lessons shared across projects | Silence next time |

For the end-of-project kind, see [how to really learn from a project]({{ '/toolkit/finish-02/' | relative_url }}). Both work better when they start from the same belief, which Norm Kerth wrote in his book *Project Retrospectives* (2001) and called the **Prime Directive**:

> "Regardless of what we discover, we understand and truly believe that everyone did the best job they could, given what they knew at the time, their skills and abilities, the resources available, and the situation at hand."

Many teams read it aloud at the start of every retrospective. It is not about pretending that nothing went wrong. It moves the conversation from people to the situation around them, which is usually where the fix is.

## 3. Five Stages in One Hour

A good retrospective has a shape. Without one, the loudest complaint fills the hour, and the meeting ends before anyone decides anything.

{% include diagrams/ret-stages.html %}

## 4. Choose a Format

The format is the set of questions used to gather notes. Change it every few sprints, so that people think again instead of repeating last time's answers.

{% include diagrams/ret-formats.html %}

## 5. Make It Safe to Speak

A retrospective is only as useful as what people are willing to say in it. If the real problem is a manager, a vendor or a decision nobody wants to question, the notes will be about coffee and meeting rooms.

| Technique | How it helps |
|---|---|
| **An anonymous safety vote** at the start: 1 (I will say nothing) to 5 (I will say anything) | If the average is low, talk about that first. Retrospective facilitators call this a safety check |
| **Silent writing** before anyone speaks | Quiet people's ideas count as much as loud people's |
| **"What", not "who"** | Notes describe what happened, never who did it |
| **The senior person speaks last**, or stays out for part of it | People say what they think, not what the boss thinks |
| **A rotating facilitator** | The retro belongs to the team, not to one person |
| **For remote teams:** an online board, cameras optional, and a round where everyone speaks once | Nobody disappears behind a muted microphone |

> **Project Manager's perspective:**
>
> If you are the Project Manager and also in the retrospective, your presence changes what people say, however friendly you are. Ask the team directly whether they would prefer you to join only for the last part, when actions are agreed. Offering this is often what makes people trust the meeting.

## 6. From Notes to Causes

When the notes are on the board, group the similar ones and let everyone vote, usually with three dots each. Work on the theme with the most votes, and ask why it happens until you reach something the team can change. The [lessons learned page]({{ '/toolkit/finish-02/' | relative_url }}) shows how to ask why without stopping too early.

On the LMS project in the next section, the top theme in sprint 9 was "two stories reopened after testing". Asking why three times went from "the testers found bugs late" to "stories reach testing on the last two days of the sprint" to "developers and testers never look at a story together until it is finished". The action came from the last answer, not the first.

## 7. Actions That Actually Happen

Most retrospectives that fail do not fail in the conversation. They fail afterwards, when the actions are forgotten. Four rules prevent most of that.

{% include diagrams/ret-actions.html %}

## 8. An Example: The LMS Team

Here is a real kind of IT project: a learning platform for a university with 50,000 students, built by a team of eight in two cities. The team held a retrospective every sprint from the start, and for five sprints the same note came up every time: **"The test environment keeps breaking."**

Each retro ended with a list of six or seven actions, such as "be more careful with the test environment" and "improve communication", with no owners. None were done. In sprint 6, the scrum master and the Project Manager changed the approach: at most two actions, each with an owner, a date and a way to know it worked, reviewed first at the next retrospective.

| Sprint | Actions agreed | Done on time | Test environment down (hours in the sprint) |
|---:|---|---|---:|
| 4 | 7, with no owners | 0 of 7 | 18 |
| 5 | 6, with no owners | 0 of 6 | 16 |
| 6 | 2: deploy only at 6 p.m. on test days; a 10-minute smoke test after each deployment | 2 of 2 | 14 |
| 7 | 1: the product owner joins the first 20 minutes of refinement | 1 of 1 | 6 |
| 8 | 2: move the daily scrum so the Pune testers can join; ask IT for a second test environment | 1 done; 1 due in sprint 10 | 4 |
| 9 | 1: pair a developer with a tester on the two riskiest stories | Due in sprint 10 | 3 |

Fewer actions, more change. The team agreed 13 actions in sprints 4 and 5 and did none of them; it agreed 6 in sprints 6 to 9 and has done 4, with the other 2 not yet due. The second test environment depends on IT, outside the team, so the Project Manager took it to the IT head with the downtime numbers and tracks it in the issue log.

## 9. Your Turn: Good Action, Too Vague, or Blame?

{% include diagrams/ret-game.html %}

Notice that the two blame actions both named people, and both had a better action hidden behind them. When a note points at a person, ask what made it easy for that to happen. The answer is almost always a process the team can change.

{% include diagrams/ret-download.html %}

## 10. Real Projects, Real Retrospectives

Every kind of project has a theme that comes up again and again in its retrospectives, and a kind of action that usually helps.

| Project | A theme that keeps coming up | A good action |
|---|---|---|
| **ERP system moved to the cloud** | "We find data problems only during the loads" | Run a small trial load every sprint, not only before go-live |
| **HR management system (HRMS)** | "Office HR teams answer our questions late" | One named contact per office, with a two-day reply agreed in the team agreement |
| **Learning platform (LMS)** | "The test environment keeps breaking" | Deploy to test only at set times, with a smoke test after each deployment |
| **Mobile health app** | "The app store review delays every release" | Submit a day earlier, and keep a checklist of past rejection reasons |
| **Online examination system** | "Changes arrive during the exam season" | Agree a change freeze with the exam controller, with dates everyone can see |
| **Marketplace for local sellers** | "We build features sellers do not use" | Show each feature to three sellers before the sprint review |

## 11. Where the Project Manager Fits

On an agile team, the scrum master usually facilitates the retrospective. The Project Manager helps it lead somewhere.

- **Protect the time:** the retrospective is the first meeting people want to cancel when a sprint is busy, and the last one that should be.
- **Carry what the team cannot fix:** environments, policies, other teams, vendors. Take them to whoever can decide, with the evidence, and track them in the [RAID log]({{ '/toolkit/run-01/' | relative_url }}).
- **Keep the actions visible:** in the status report, or on the team board, next to the work.
- **Turn good habits into agreements:** when an action works, add it to the [team working agreement]({{ '/everyday/everyday-08/' | relative_url }}), so it survives the next busy sprint.
- **Connect to the rest of the system:** many actions improve refinement or planning; see the [product backlog]({{ '/everyday/everyday-14/' | relative_url }}) and the [sprint planner]({{ '/everyday/everyday-01/' | relative_url }}).

## 12. PMP Corner

| Term | What it means |
|---|---|
| **Retrospective** | A regular meeting where the team inspects how it works and plans improvements |
| **Sprint retrospective** | The Scrum event at the end of each sprint, for the whole Scrum team |
| **Lessons learned** | Knowledge gained during a project, recorded to help this and future projects |
| **Continuous improvement** | Small, regular improvements to how work is done, rather than rare big changes |
| **Kaizen** | The Japanese word for continuous improvement, often used for the same idea |
| **Psychological safety** | A shared belief that the team is safe for speaking up and taking risks |
| **Issue log** | Where problems that need action, including those outside the team, are recorded and tracked |

The exam expects teams to learn and improve throughout a project, not only at the end. On adaptive projects, the retrospective is the main way a team does it, sprint after sprint.

**The trap:** exam questions often offer "hold a lessons learned session at the end of the project" as an answer to a problem that is hurting the team now. On an agile or hybrid project, the better answer is usually to deal with it at the next retrospective, or straight away if it cannot wait. And remember who attends: the retrospective is for the Scrum team; stakeholders come to the sprint review.

{% include diagrams/ret-exam.html %}

## 13. What Goes Wrong on Real Projects

| What goes wrong | What it looks like | What experienced Project Managers do |
|---|---|---|
| Too many actions | A list of ten; none done | One or two, with owners |
| Actions with no owner | "Everyone will be more careful" | One named person and a date for each |
| Actions never reviewed | The same note every sprint | Start each retro with last time's actions |
| Blame | Silence, or notes about coffee | The Prime Directive; "what", not "who"; a safety vote |
| Problems outside the team | Raised every sprint, never solved | Escalate with evidence; track in the issue log |
| The same format forever | The same answers, half-asleep | Change the format every few sprints |
| Cancelled when busy | No retro for two months, exactly when it was needed | Protect it: shorten it, never skip it |

> **Project Manager's perspective:**
>
> The surest sign that retrospectives are working is not a good meeting. It is a team that can point to three things it does differently because of them. Ask that question every couple of months. If nobody can answer, look at the actions, not at the meeting.

## 14. Start Today

At your next retrospective, add two things. At the start, spend five minutes on last time's actions: done or not, and did it help? At the end, agree no more than two actions, and for each one write an owner, a date and how you will know it worked. That is enough to change what the next retrospective feels like.

{% include diagrams/ret-checklist.html %}

## Key Takeaways

1. A retrospective looks at how the team works, and chooses one or two things to try next sprint.
2. Start from the Prime Directive: everyone did the best job they could in the situation. Look for causes in the situation, not in people.
3. Follow the five stages: set the stage, gather data, generate insights, decide what to do, close.
4. Make it safe: a safety vote, silent writing, "what" not "who", and the senior person last.
5. Agree one or two actions with an owner, a date and a way to know they worked, and review them first next time.
6. Escalate what the team cannot fix, and turn what works into the team agreement.

## Let's Discuss

**What is one thing your team does differently today because of a retrospective? And what made that action succeed when others did not?**

Share your story in the comments on LinkedIn. Please leave out company, client and colleague names.
