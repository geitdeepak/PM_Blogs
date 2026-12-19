---
title: "How to Build a RAID Log, Explained With a Trip to the Airport"
description: "Learn risks, assumptions, issues and dependencies through one simple story. Practise with a project inbox, then take the free Excel template."
section: toolkit
number: "01"
stage: run
topic: "RAID log"
permalink: /toolkit/run-01/
image: /toolkit/run-01/images/cover-illustration.png
image_alt: "Illustration: a traveller with a suitcase on the way to the airport. R: rain? A: Terminal 2? I: a flat tyre. D: a brother is bringing the passport."
---
You have a flight at 6 pm. It looks like rain. The car has a flat tyre. Your brother still has your passport. And you are only *fairly* sure about the terminal.

Without knowing it, you have just made a RAID log.

A RAID log is one list of everything that could disturb your project: **R**isks, **A**ssumptions, **I**ssues and **D**ependencies. On this page you will understand the four letters, sort a real project inbox, and leave with a log you can use tomorrow.

## 1. Understand the Four Letters

Forget projects for one minute. Think about that trip.

{% include diagrams/raid-airport.html %}

Now look at the actions. You *prepare* for the rain, *check* the terminal, *fix* the tyre problem, and *agree a time* with your brother.

That is the whole reason for the letters. They are not labels for a report. Each one tells you what to do next.

| Letter | Listen for | Your next move |
|---|---|---|
| **Risk** | "may", "might", "if" | Prepare for it |
| **Assumption** | "I'm sure", "I think", "should be" | Check it |
| **Issue** | "is down", "has left", "missed" | Fix it |
| **Dependency** | "waiting for", "until", "will give us" | Agree a date |

## 2. Practise: Sort the Monday Inbox

On a real project, nobody sends you a message titled "Risk". You have to hear it.

{% include diagrams/raid-inbox.html %}

When you are not sure, these three questions will usually settle it.

{% include diagrams/raid-questions.html %}

## 3. Write It So That Someone Can Act

"Data migration risk" is not a useful entry. Nobody knows what might go wrong, or why they should care.

A good entry is one sentence with three parts.

{% include diagrams/raid-sentence.html %}

Then add three things: **one owner**, **one next action** and **one date**.

| Weak entry | Useful entry |
|---|---|
| Server problem | The test server is down, so testing has stopped. **Ravi** restores it from the backup **by Tuesday**. |
| Need the course list | We need the final course list to load the data. **Meera** confirms the date with the training team **today**. |
| Internet speed | We assume that all branches can play video. **Arjun** tests three small branches **by Friday**. |

Why one owner, and not the whole team? Watch what happens here.

{% include diagrams/raid-comic.html %}

> **Project Manager's perspective:**
>
> If the owner is "the team", there is no owner. Write one name.

## 4. Decide What Comes First

You cannot work on everything at once. Give each item two numbers from 1 to 3.

- **Chance:** How likely is it? 1 is unlikely, and 3 is very likely. An issue is always 3, because it has already happened.
- **Impact:** How much would it hurt? 1 is a small problem, and 3 could stop the project.

Multiply the two numbers.

| Score | Priority | What to do |
|---|---|---|
| 6 or 9 | High | Discuss it every week until it is under control |
| 3 or 4 | Medium | The owner watches it, and reports any change |
| 1 or 2 | Low | Look at it once a month |

For example, the old employee records have a chance of 2 and an impact of 3. The score is 6, so it is a high priority.

The template calculates this for you.

{% include diagrams/raid-download.html %}

**The inbox, after ten minutes of work**

This is how four of those messages look in the log. The template has all eight.

| Type | Description | Priority | Owner | Next action | Due |
|---|---|---|---|---|---|
| Risk | Old records are inconsistent, so migration could fail and cost us two weeks | High | Data lead | Run a trial migration with 500 records | Friday |
| Assumption | All branches have enough internet speed for video | Medium | IT support lead | Test three small branches | Wednesday |
| Issue | The test server is down, so testing has stopped | High | DevOps engineer | Restore it from the backup | Today |
| Dependency | IT security must send the single sign-on settings before we can start | High | Architect | Agree a date with the security lead | Tomorrow |

## 5. Keep It Alive in 15 Minutes a Week

Most RAID logs are created in the first week and forgotten by the fourth. A short weekly habit prevents that.

{% include diagrams/raid-clock.html %}

During that meeting, watch for items that have changed their letter.

{% include diagrams/raid-changes.html %}

> **Project Manager's perspective:**
>
> Every risk you handle early is an issue your sponsor never hears about. That is the quiet success of a good RAID log.

## 6. Five Ways a RAID Log Dies

| What kills it | What it looks like | How to save it |
|---|---|---|
| Nobody owns it | Owner: "Team" | Write one name for each item |
| No dates | Due: "Soon" | Choose a date, even if you move it later |
| It only grows | 140 open items | Close items that no longer matter |
| It is a secret | Only the Project Manager opens it | Share the link, and use it in the meeting |
| It is too perfect | Two hours to add one risk | Write one sentence now, and improve it later |

## 7. PMP Corner

The ideas are the same in the exam, but the words are different. Here is your small dictionary.

| On this page | In PMP language |
|---|---|
| Risk | Risk register. A risk can be a threat or an opportunity |
| Assumption | Assumption log |
| Issue | Issue log |
| Prepare for it | Risk response: avoid, transfer, mitigate, accept or escalate |
| Money for risks that we know | Contingency reserve |

**The trap**

A risk is not always bad. "The licence may become cheaper in June" is also a risk: an **opportunity**. You can exploit, share, enhance, accept or escalate it.

{% include diagrams/raid-exam.html %}

## 8. Start Today

Open the template, and set a timer for ten minutes. Write down whatever worries you about your project. Then give each worry a letter.

Tick these off as you go.

{% include diagrams/raid-checklist.html %}

## Key Takeaways

1. A risk might happen. An issue has happened.
2. An assumption is something you believe but have not checked.
3. A dependency is something you need from someone else.
4. The letter tells you what to do: prepare, check, fix, or agree a date.
5. Every item needs one owner, one next action and one date.
6. Fifteen minutes a week keeps the log alive.

## Let's Discuss

**Think about your current project. Which letter do you forget most often?**

For many teams it is **A**. Everyone believes the same thing, so nobody writes it down.

Share one assumption that surprised you in the comments on LinkedIn.
