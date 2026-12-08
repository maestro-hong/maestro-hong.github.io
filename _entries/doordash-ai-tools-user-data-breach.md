---
published: true
title: "DoorDash says attackers used AI tools to gain access to user information"
slug: doordash-ai-tools-user-data-breach
incident_date: 2026-12-03
updated: 2026-12-05
category: F
country: United States
status: reported
ai_claim_basis: statement
detection_path: business
next_check: 2027-01-04
safeguard: unknown
safeguard_outcome: unknown
summary: "Reports from December 3 and 4, 2026 say DoorDash told users that unauthorised actors had used AI tools to gain access to information about them, mostly contact details. The company says passwords and full bank account or payment information were not accessed. It has not said how many people were affected or which AI tools were used, and we found no confirmation from anyone outside DoorDash."
note_label: "Open question"
note: "The AI claim comes from DoorDash alone, and the company has not said what the tools did."
query: 'DoorDash security incident November 2026 AI tools unauthorized access user information'
sources:
  - tier: P
    outlet: DoorDash Help
    title: "What to know about a recent DoorDash security incident"
    url: "https://help.doordash.com/en-us/consumers/article/november-2026-security-incident"
    retrieved: 2026-12-05
  - tier: S
    outlet: Help Net Security
    title: "DoorDash breach: attackers used AI tools to access user information"
    url: "https://www.helpnetsecurity.com/2026/12/04/doordash-data-breach-ai-tools/"
    retrieved: 2026-12-05
  - tier: S
    outlet: Inc.
    title: "DoorDash says hackers used AI tools to breach its customer data. This is the info they stole"
    url: "https://www.inc.com/chloe-aiello/doordash-says-hackers-used-ai-tools-to-breach-its-customer-data-this-is-the-info-they-stole/91447342"
    retrieved: 2026-12-05
  - tier: T
    outlet: The Cyber Express
    title: "DoorDash cyberattack"
    url: "https://thecyberexpress.com/doordash-cyberattack/"
    retrieved: 2026-12-05
  - tier: T
    outlet: Daily Wire
    title: "DoorDash says hackers used AI. Here's what they were after"
    url: "https://www.dailywire.com/news/doordash-says-hackers-used-ai-heres-what-they-were-after"
    retrieved: 2026-12-05
  - tier: T
    outlet: Unbiased Headlines
    title: "DoorDash says attackers used AI tools to take user names, emails and addresses"
    url: "https://unbiasedheadlines.com/article/doordash-says-attackers-used-ai-tools-to-take-user-names-emails-and-addresses"
    retrieved: 2026-12-05
  - tier: S
    outlet: BleepingComputer (2025 breach, background)
    title: "DoorDash hit by new data breach in October exposing user information"
    url: "https://www.bleepingcomputer.com/news/security/doordash-hit-by-new-data-breach-in-october-exposing-user-information/"
    retrieved: 2026-12-05
---

## What happened

DoorDash told users that unauthorised actors had used AI tools to gain access to information about them. Unbiased Headlines and the Daily Wire date the announcement to Thursday, December 3, 2026, while Help Net Security and Inc. are dated December 4. DoorDash's consumer help page says it discovered the activity "in November" and gives no day or date range.

Three outlets give an activity window of October 22 to November 25, and one credits the dates to CBC, the Canadian broadcaster. Two give no dates. The window is not on the page. If the outlets have it right, the activity started before DoorDash says it found it in November. The outlets also disagree on whether data was taken in that period or only probed (see "Where the sources differ").

The page says the vast majority of the information was contact information: names, email addresses, phone numbers, and delivery addresses or drop-off locations. It says passwords and full bank account or payment information were not accessed. For consumers, it says no government ID numbers or driver's licence details were accessed either.

Outlets report that a small number of Dashers, DoorDash's delivery couriers, were also affected. They say delivery counts, the date of a Dasher's first delivery and certain referral bonus amounts were exposed. The page does not mention Dashers, so its ID and licence line covers consumers only. Outlets report that Dashers' government ID numbers and driver's licence details were also not exposed. DoorDash has a separate Dasher notice, which we did not read.

The page says DoorDash closed the vulnerability, shut down the access, patched the affected systems, notified affected users, contacted law enforcement and engaged an independent cybersecurity firm, which it does not name. It adds that it has no evidence the information has been used to cause harm. DoorDash also says it was already using AI to find and fix vulnerabilities.

## What DoorDash tells users

The page says users do not need to change their password, though it suggests a strong, unique one. It says DoorDash will never ask you to share your password, and tells people to stay alert to phishing, meaning scam messages that try to get personal details. It gives a phone line for questions in English, French and Spanish, and apologises.

## What is claimed about AI

The AI claim is DoorDash's own. The page says "unauthorized actors used AI tools to gain access to information about our users", and elsewhere that they "used automated AI tools to gain access". A separate DoorDash security FAQ, quoted by two outlets, says they "used automated AI tools to exploit a vulnerability". The page itself says only "gain access".

No source says what the tools were, what the vulnerability was, or what the tools actually did. Inc. quotes a spokesperson as saying "actors used AI tools". One outlet says a publication called AI Weekly doubts the claim. We could not check that second-hand report.

Inc. mentions, as background, a framework called Artex, which it says was pulled from GitHub in October, and an FBI advisory from mid-November. Inc. does not link Artex to this case, and Unbiased Headlines says DoorDash has not said whether Artex was used here.

## Where the sources differ

**Which data** Inc. reports that most affected users had only their email address exposed. The page does not say this. It says the vast majority of the information was contact information.

**Taken or only probed** Unbiased Headlines and the Daily Wire say information was taken between October 22 and November 25. The Cyber Express says attackers probed systems in that window, and that DoorDash has not said when they first got in.

**Who was affected** The page speaks of "users" and does not mention Dashers or merchants. The Cyber Express says DoorDash confirmed Dashers were affected but did not say whether customers and merchants were. Inc. describes customers as affected. No outlet reports merchants.

**Countries** The page lists none. One outlet names the United States, Canada, Australia and New Zealand without saying where the list comes from. DoorDash is a US company, and Help Net Security notes it operates in more than 40 countries, so the footprint is unknown.

**Law enforcement** The page says only that DoorDash contacted law enforcement. Inc. says DoorDash alerted the FBI, and Unbiased Headlines says police.

## A different, earlier breach

In October 2025 DoorDash had a separate breach. BleepingComputer reported on November 13, 2025 that the company identified a security incident on October 25, 2025, which was traced to an employee who fell for a social engineering scam. Names, addresses, phone numbers and email addresses were exposed, varying by person, across a mix of consumers, Dashers and merchants. No count was given, and the notice went mainly to Canadian users. The BleepingComputer report we read makes no AI claim, and no source we read links the two incidents. We list it so the two are not confused.

## The source

Everything about the AI claim traces to DoorDash, and we found no confirmation from anyone else. This entry shows only that a company says AI tools were used. It does not show that AI made the attack possible or changed how it was carried out.

We read the page and the press coverage. We could not check the CBC report, the security FAQ, the Dasher notice, the FBI advisory Inc. mentions or BleepingComputer's 2026 coverage of this incident. Unbiased Headlines is an aggregator. We left out a spokesperson line that The Cyber Express credits to BleepingComputer, because we could not verify it.

## Open

**The count** DoorDash has not said how many people were affected. Unbiased Headlines reports that CBC asked for the number of Canadian accounts and DoorDash said it could not provide one.

**First access** DoorDash has not said when the attackers first got in.

**The weakness and the tools** The vulnerability is not described, and no AI tool or model is named.

**The attacker** The page says it has no evidence of who the actors were or why they did it.

**Misuse** DoorDash says it has no evidence of harm so far. We found no report of the data being sold, leaked or used.

**Regulators and courts** The reporting we read names no regulator action, no lawsuit and no claim of responsibility. We could not check SEC filings.


---

# Review record (not part of the entry; delete before publishing)

Five editors-in-chief, ten rounds. Final scores on the last draft: accuracy 9.6, depth 9.5, standards and risk 9.6, reader clarity 9.4, human voice 9.4. The last two said the one paragraph split they suggested would add about 0.1 each. That split is in this version but was not re-scored, so those two are an estimate of 9.5, not a measured score.

Score history by round (accuracy / depth / standards / reader / voice):
1: 7.0 / 8.0 / 8.5 / 7.5 / 8.5
2: 8.5 / 8.5 / 9.0 / 8.3 / 9.0
3: 9.3 / 9.0 / 9.2 / 8.6 / 8.5
4: 9.4 / 9.2 / 9.2 / 8.8 / 8.0
5: 9.2 / 9.3 / 9.4 / 9.0 / 8.3
6: 9.4 / 9.4 / 9.0 / 8.8 / 8.6
7: 9.2 / 9.3 / 9.2 / 8.9 / 8.7
8: 9.4 / 9.4 / 9.4 / 9.2 / 9.0
9: 9.5 / 9.4 / 9.6 / 9.3 / 9.3
10: 9.6 / 9.5 / 9.6 / 9.4 / 9.4

Unread or unchecked before publishing (the entry says so in "The source"):
1. DoorDash consumer help page: read directly on December 5. Confirm the URL slug and that the wording has not changed.
2. Source titles for Help Net Security, Inc., The Cyber Express, the Daily Wire and Unbiased Headlines were not re-checked against the live headlines. The Cyber Express title "DoorDash cyberattack" is a placeholder; replace it with the real headline.
3. Not read: DoorDash security FAQ, DoorDash Dasher notice, CBC report, BleepingComputer 2026 article, FBI advisory (ic3.gov CSA 2026/261113), Bloomberg and WSJ coverage, any SEC filing (EDGAR refused automated access).
4. The Dasher-only data fields are reported by outlets. The fact base does not say which, so the entry says "outlets".
5. Coding calls for you: detection_path business (DoorDash says it discovered the activity), ai_claim_basis statement, category F.
6. Add to the Tue/Thu/Sat rotation once published. First check 2027-01-04.