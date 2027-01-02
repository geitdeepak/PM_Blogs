---
title: "How to Track Vendors and Contracts, Explained With a Caterer for a Housewarming"
description: "'Everything included', then a bill for ₹58,000. Learn what to track for every vendor, how contract types change what you watch, four checks before you approve an invoice, the dates that renew contracts by themselves, play pay, hold or query, practise for the PMP, and take the free Excel vendor and contract tracker."
section: everyday
number: "07"
stage: everyday
topic: "Vendor and contract tracker"
permalink: /everyday/everyday-07/
image: /everyday/everyday-07/images/cover-illustration.png
image_alt: "Illustration: Dad holds a bill for 58k and asks: it was all included, no? The Project Manager points to a board titled our vendors, caterer signed, tent advance, flowers overdue, lights signed and priest confirm, and says: if it is not written, it was not agreed. Below are four labels: Promise, Money, Dates and Changes."
---
Your family is moving into a new flat, and the housewarming is on Sunday. You book a caterer by phone: ₹40,000 for 80 plates, with ₹10,000 paid in advance. "Everything included," the caterer says. "We will be there by 11."

On Thursday, your aunt calls the caterer: twenty more guests are coming. "No problem, no problem."

On Sunday, the caterer arrives at 12:15 with two serving staff, and a bill for ₹58,000. The extra plates, the serving staff, the transport and the gas cylinder are all on it. "Food was included, sir. The rest is always extra."

Nobody lied. The caterer meant one thing, the family heard another, and nothing was written down. On IT projects, the same thing happens with vendors, only the bill has more zeros. The tool that prevents it is a **vendor and contract tracker.**

## 1. It Was All Included, No?

{% include diagrams/vnd-comic.html %}

Look at what went wrong. The price per extra plate was never agreed. "Included" was never defined. The advance was paid before anything was written. And the one change, twenty more guests, was agreed on the phone by someone who could not see the price.

## 2. A Contract Is Signed Once. A Tracker Is Read Every Week.

On an IT project, procurement and legal write and sign the contracts. But the contract sits in a shared folder, forty pages long, and the Project Manager is the one who meets the vendor every week and approves their work. The tracker is where the contract becomes something you can use.

{% include diagrams/vnd-vs.html %}

## 3. What to Track for Every Vendor

Here is a real kind of IT project: a new HR management system (HRMS) for 12 offices, with five vendors.

{% include diagrams/vnd-fields.html %}

The tracker for the HRMS, in March:

| Vendor | What they deliver | Contract | Value | Paid | Next milestone | Date that bites |
|---|---|---|---:|---:|---|---|
| **Implementation partner** | Four HRMS modules, configured and tested | Fixed price | ₹22,00,000 | ₹4,40,000 | 40% on UAT acceptance, 30 Apr | — |
| **Cloud hosting** | Servers, backups, 99.9% availability | Subscription, ₹45,000 a month | ₹5,40,000 a year | ₹1,35,000 | Monthly service report | Renews 30 Jun; notice by 1 May |
| **Payroll integration contractor** | Interface to the payroll system | Time and materials, ₹9,000 a day | Cap ₹5,40,000 | ₹1,80,000 | Interface test, 15 Apr | 60-day cap: 30 days used |
| **Training vendor** | One session in each of 12 offices | Fixed price per session, ₹30,000 | ₹3,60,000 | ₹0 | 12 sessions by 20 May | — |
| **SMS gateway** | Leave approval messages to phones | Pay per use, ₹0.18 a message | About ₹15,000 a year | ₹2,100 | Monthly usage report | Price fixed until 30 Jun |

Notice the last column. A contract can renew by itself, or run out of days, without anyone noticing. Those dates belong on the tracker, with a reminder well before them.

## 4. The Contract Type Changes What You Watch

Not every contract has the same risk. The type decides who pays when things take longer, and therefore what the Project Manager has to watch.

{% include diagrams/vnd-types.html %}

> **Project Manager's perspective:**
>
> On a fixed-price contract, scope is money. Every "small extra" the business asks the vendor for in a meeting is a change request waiting to happen. Agree with your team that nobody asks the vendor for anything new without going through you.

## 5. Pay for Acceptance, Not for Effort

The safest payment plan ties each payment to something you can accept, not to time passing or effort spent. The HRMS partner is paid 20% on design sign-off, 40% on UAT acceptance, 30% at go-live and 10% after 30 days of stable support.

Then, when an invoice arrives, four checks:

{% include diagrams/vnd-pay.html %}

Acceptance needs its own discipline. The [user acceptance testing guide]({{ '/toolkit/finish-03/' | relative_url }}) in the PM Toolkit shows how to agree acceptance criteria before testing starts, so that "accepted" means the same thing to you and the vendor.

## 6. Changes: The Twenty Extra Guests

Almost every vendor dispute starts with a change that was agreed in conversation and priced later. The rule is simple: **no change order, no extra work.**

| Step | What happens | On the HRMS |
|---|---|---|
| 1. Request | Someone asks for something outside the statement of work | HR asks for a payroll report for 3 more offices |
| 2. Quote | The vendor prices it, in writing, with its effect on dates | ₹1.2 lakh, and one extra week |
| 3. Assess | The Project Manager checks the impact on scope, schedule, cost and risk | Fits in the contingency; no milestone moves |
| 4. Approve | The person with authority signs the change order | The sponsor, on 12 March |
| 5. Record | The change goes on the tracker, and the contract value is updated | CO-02 added; contract value ₹23.2 lakh |

The [change request guide]({{ '/toolkit/run-03/' | relative_url }}) explains step 3 in detail. For the caterer, it would have been one sentence: "Twenty more plates at ₹500 each: ₹10,000. Agreed?"

## 7. Your Turn: Pay, Hold or Query?

{% include diagrams/vnd-game.html %}

Notice the pattern. You did not need to read a single contract. Every answer came from the tracker: what was ordered, what was accepted, the cap, and the price.

{% include diagrams/vnd-download.html %}

## 8. Real Projects, Real Vendors

Every kind of IT project has one vendor risk that matters more than the others.

| Project | The vendor risk that matters most | What experienced Project Managers track |
|---|---|---|
| **ERP system moved to the cloud** | The implementation partner's key consultants move to another client | Named key people in the contract, and who approves a replacement |
| **HR management system (HRMS)** | Payroll integration effort running past its cap | Days used against the cap, every week |
| **Learning platform (LMS)** | A content vendor delivering courses that fail accessibility checks | Acceptance criteria for each course, checked before payment |
| **Mobile health app** | The app store or SMS provider changing prices or rules | Renewal dates, and the notice needed to switch |
| **Online examination system** | The hosting provider's service level on exam days | Availability against the promise, and the service credit |
| **Marketplace for local sellers** | The payment gateway's fees and settlement times | Fees per transaction against the contract, every month |

## 9. Where the Project Manager Fits

On most IT projects, the Project Manager does not sign contracts. But they make sure the contract is kept, on both sides.

- **Procurement or legal** writes, negotiates and signs the contract, and owns any change to it.
- **Finance** pays invoices, and needs proof of delivery from the project.
- **The Project Manager** manages the vendor's work day to day: checks progress, accepts or rejects deliverables against the agreed criteria, reviews invoices, raises changes, and escalates disputes.
- **The business owner** uses what the vendor delivers, and usually signs the acceptance.

Treat vendors as part of the team. Share the plan, invite them to the right meetings, and tell them about problems early. A vendor that hears about a slip from you, not from an angry email, helps you recover. When a dispute does need someone senior, it becomes an [escalation]({{ '/everyday/everyday-05/' | relative_url }}).

## 10. PMP Corner

Procurement appears in many PMP questions. Here is your small dictionary.

| On this page | In PMP language |
|---|---|
| Deciding to buy instead of building in-house | **Make-or-buy analysis** |
| What the vendor must deliver, in the contract | **Statement of work (SOW)** |
| How the project will buy things | **Procurement management plan** |
| Fixed price for a defined scope | **Firm fixed price (FFP)**; with a bonus for results, **fixed price incentive fee (FPIF)** |
| A rate per day or hour | **Time and materials (T&M)** |
| Actual costs plus a fee | **Cost-reimbursable**: cost plus fixed fee (CPFF), incentive fee (CPIF) or award fee (CPAF) |
| The four checks on an invoice | Part of **Control Procurements** |
| A change the vendor and buyer disagree on | **Claim**, handled by **claims administration** |
| Checking how the buying process worked | **Procurement audit** |
| Closing the vendor's contract | **Closing the procurement**: acceptance, final payment, claims settled, records kept |

In the PMBOK Guide, Eighth Edition, procurement has its own appendix rather than a performance domain, but the exam still expects you to know these terms.

**The trap:** only the people with contract authority can change a contract. When a vendor and your team agree something new in a meeting, the right answer is to **raise a formal change**, not to let the work start. And when there is a dispute, **negotiation** comes first, then the claims process the contract describes; going to court is the last resort.

{% include diagrams/vnd-exam.html %}

## 11. What Goes Wrong on Real Projects

| What goes wrong | What it looks like | What experienced Project Managers do |
|---|---|---|
| "Included" never defined | The vendor and the business remember different promises | Write what is included and what is extra, before the advance |
| Payment for effort | Half the money is paid, and nothing is accepted yet | Tie every payment to an accepted milestone |
| Changes by conversation | The vendor's team agrees extras with the business in a meeting | No change order, no extra work |
| Silent renewals | A contract renews for a year because nobody gave notice | The notice date on the tracker, with a reminder 30 days before |
| Caps nobody watches | A time and materials contract runs past its cap | Days used against the cap, every week |
| Service levels never checked | The vendor misses its service level, and no credit is claimed | Compare the promise with the report, every month |
| Vendor kept outside | The vendor hears about a delay last, and cannot help | Share the plan, the risks and the problems early |

> **Project Manager's perspective:**
>
> Before every vendor meeting, spend five minutes on the tracker. What is due, what is late, what is waiting for acceptance, and which date is coming? A meeting that starts from facts stays friendly. A meeting that starts from memory turns into an argument.

## 12. Start Today

Take your current project and list every vendor, with the six things from section 3. Start with the dates that bite: end dates, renewals and notice periods. Then check the last three invoices against the four checks. Most Project Managers find at least one surprise.

{% include diagrams/vnd-checklist.html %}

## Key Takeaways

1. A contract is signed once; a tracker is read every week. Keep both, and let the tracker point to the contract.
2. Track six things for every vendor: the promise, the money, the milestones, the dates that bite, the changes and the performance.
3. The contract type decides what to watch: scope on fixed price, hours and caps on time and materials, evidence on cost-reimbursable.
4. Pay for acceptance, not for effort. Check every invoice: ordered, accepted, right amount, not paid before.
5. No change order, no extra work.
6. Treat vendors as part of the team, and tell them about problems early.

## Let's Discuss

**What is the most expensive "it was included" moment you have seen with a vendor, at home or at work?**

Share your story in the comments on LinkedIn. Please leave out company, vendor and client names.
