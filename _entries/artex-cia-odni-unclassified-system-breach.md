---
published: true
title: "Unclassified CIA and ODNI intelligence system reportedly breached; sources believe AI tool ARTEX was used"
slug: artex-cia-odni-unclassified-system-breach
incident_date: 2026-11-24
updated: 2026-12-12
category: F
country: United States
status: reported
ai_claim_basis: media      # court, described, statement, media or none. See _data/claim_bases.yml
detection_path: unknown    # provider, referral, victim, business, disclosure, outside, police or unknown. See _data/detection_paths.yml
next_check: 2027-01-07     # no official date pending; 30 days out for an active case
safeguard: unknown
safeguard_outcome: unknown
summary: "On November 24, 2026 the New York Times reported, citing unnamed US officials and others familiar with the matter, that the CIA and at least two other US intelligence agencies had found a breach of an unclassified system that analyses public information. Some of its sources believed ARTEX, an AI penetration-testing tool (software that probes systems for weaknesses) that the Times says was originally designed for cyber defence, was used, and said classified material was not put at risk. We found no on-the-record confirmation from any agency. No one has been publicly identified as responsible, and a reported FBI database incident is described as separate."
note_label: "Claim check"
note: "The incident date is the date of the first report; no source says when the intrusion happened. The ARTEX link is the belief of unnamed sources, not a finding."
query: 'site:ic3.gov ARTEX FLASH-20261113-001; nextgov "unclassified" intelligence system CIA ODNI ARTEX'
sources:
  - tier: P
    outlet: FBI (Internet Crime Complaint Center)
    title: "FLASH-20261113-001, Threat Overview of ARTEX Autonomous Penetration Testing Framework (November 13, 2026)"
    url: "https://www.ic3.gov/CSA/2026/261113.pdf"
    retrieved: 2026-12-04
  - tier: S
    outlet: The New York Times (read through The Nightly)
    title: "New York Times report of November 24, 2026 on a reported breach involving the CIA and other agencies (syndicated copy)"
    url: "https://thenightly.com.au/from/the-new-york-times/hackers-adapt-chinese-ai-cyber-defence-tool-to-breach-cia-files--c-23209413"
    retrieved: 2026-12-04
  - tier: S
    outlet: Nextgov/FCW (read through Defense One)
    title: "Nextgov/FCW report on the unclassified intelligence system, November 24, 2026"
    url: "https://www.defenseone.com/threats/2026/11/cia-odni-unclassified-intelligence-system-hacked/417445/"
    retrieved: 2026-12-04
  - tier: S
    outlet: BleepingComputer
    title: "BleepingComputer report on the intelligence-system incident, November 25, 2026"
    url: "https://www.bleepingcomputer.com/news/security/hackers-reportedly-breached-cia-intelligence-analysis-system/"
    retrieved: 2026-12-04
  - tier: S
    outlet: Ynetnews
    title: "Ynetnews report relaying New York Times and CNN reporting, November 25, 2026"
    url: "https://www.ynetnews.com/article/by8einq1mx"
    retrieved: 2026-12-04
  - tier: S
    outlet: The Next Web
    title: "The Next Web report on the breach and the acting national cyber director, November 25, 2026"
    url: "https://thenextweb.com/news/cia-odni-nga-breach-artex-jay-clayton-acting-cyber-director"
    retrieved: 2026-12-04
  - tier: S
    outlet: The Next Web
    title: "China-linked hackers used AI tool Artex to breach US agencies, NYT reports"
    url: "https://thenextweb.com/news/artex-hackers-china-cia-fbi-breaches-nyt"
    retrieved: 2026-12-08
  - tier: S
    outlet: "Fox News (via Yahoo News)"
    title: "China-linked hackers likely behind AI-driven breaches of CIA, FBI and USDA networks: report"
    url: "https://www.yahoo.com/news/us/articles/china-linked-hackers-likely-behind-002340607.html"
    retrieved: 2026-12-08
---

## The short answer

**What was reported.** On November 24, 2026 anonymous sources told the New York Times that the CIA and at least two other US intelligence bodies found a breach of an unclassified system. Unclassified means it is not one of the networks that hold secret material. Sources quoted by the Times and by Nextgov said classified material was not put at risk.

**The system.** The Times describes an open-source intelligence (OSINT) analysis system: one that works on public, unclassified material. Nextgov describes one used to analyse public and commercially available information. Here "open-source" refers to the information, not to software code.

**Which agencies.** Nextgov's account names only the CIA and the Office of the Director of National Intelligence (ODNI, which coordinates US intelligence agencies). Two of the Times's sources named the others as ODNI and the National Geospatial-Intelligence Agency (NGA, which handles mapping and satellite-image intelligence).

**The FBI.** The FBI wrote the warning about the tool, ARTEX. No source names it as a victim of this breach. A separate FBI database incident was reported the same week; Ynetnews, relaying CNN, says two CNN sources saw no connection between the two.

**How sure are we?**

| Level | What it covers |
|---|---|
| Stated in an official document | The FBI said on November 13, 2026 that ARTEX, an AI-driven penetration-testing tool, has been used by criminals, and described how it works. Its figures come from vendor reports that the FBI does not verify itself. |
| Reported, not confirmed | That the breach happened, that classified material was not at risk, and that the matter is resolved. All rest on anonymous sources. "Resolved" comes from a single source in each report and does not say whether the intruder was removed. |
| Suspected, anonymous sources only | That ARTEX was used, and, per two sources, that China may be behind it. |
| Not known | When it happened, how access was gained, what was reached and who did it. |

**For organisations.** Nothing we read suggests this breach touched private companies. The practical point is the FBI's warning about the tool: it says ARTEX shortens the time attacks take and lets small groups run several campaigns at once. See "What organisations can do" below.

**For journalists and policy readers.** The tool is documented; its link to this breach is not. See "Reading the coverage" below.

## The reports in detail

The Times cited "US officials and other people familiar with the matter." Nextgov/FCW, in a report republished by Defense One, obtained its own confirmation from two anonymous sources. One described a breach of an unclassified system; the other said the incident disrupted an unclassified network, did not affect classified systems and had been resolved. In the syndicated copy, the Times also says one of its sources said the issue had been resolved. The two outlets describe the system slightly differently, and neither says what was reached.

Neither report says when the intrusion happened or was found. The Times said it was not clear what information was compromised, and Nextgov said it was unclear who carried it out or whether any information was taken. The CIA declined to comment and the NGA did not respond to the Times. Nextgov said ODNI did not return its request for comment, while the Times cited an unnamed ODNI official as saying there had been no disruptions to critical capabilities. The ODNI official's statement and Nextgov's source describing a disrupted unclassified network can both be true, but neither is on the record. We found no on-the-record statement from any of the three agencies.

## Update: December 04 reporting

On December 4 the New York Times reported, citing unnamed officials, that officials are now more confident China-linked hackers were behind several recent breaches of US government networks, including systems used by the CIA, the FBI and the Department of Agriculture, and that ARTEX was most likely used. We read this through Fox News and The Next Web, not the Times original. Neither names the CIA system or says it is the unclassified system covered in this entry.

The Next Web says the FBI's National Crime Information Center and the Agriculture Department "look likely" to have been hit, citing some officials and experts. SpyCloud, a private firm, told the Times it concluded with high confidence that the victims included the Agriculture Department and Charter Communications. China's embassy rejected the claims. Brett Leatherman of the FBI's Cyber Branch told Nextgov/FCW that the FBI has yet to directly attribute an attack on critical infrastructure to the tool. We found no on-the-record confirmation from the CIA, ODNI or FBI.

## How solid is the reporting?

The ARTEX link rests on anonymous sources and is worded as belief. The Times says some of its sources believed ARTEX was used, and Nextgov writes that it "is believed to have been used." No report cites forensic confirmation, meaning technical evidence from examining the affected systems.

We found three lines of sourcing, and none is on the record:

- **The New York Times:** officials and others familiar with the matter. We read a syndicated copy, not the original.
- **Nextgov:** two anonymous sources who gave their own confirmation. It also adds the Pentagon detail below.
- **CNN:** Ynetnews says CNN confirmed the breach with an ODNI official and supplied the FBI-database details. We did not read CNN.

BleepingComputer says it relies on one source who spoke to the Times. Its text says the attack "was carried out using" ARTEX, which is firmer than its headline, the Times or Nextgov; we found no evidence behind the firmer wording and do not rely on it. Ynetnews and The Next Web relay the others. Counting outlets therefore overstates the evidence, and even the three original lines may draw on overlapping officials, which anonymity stops us checking.

What the Times and Nextgov share is an unclassified system, the CIA and ODNI, no classified impact, and ARTEX believed to be involved. None of the reporting supplies a document, a named official or a statement from an affected party.

The agencies are not corroborated equally. The CIA and ODNI appear in the Times and in Nextgov's sources, and Ynetnews relays CNN's confirmation from an ODNI official. The NGA appears in the Times's account and in coverage relaying it, but Nextgov's account names only the CIA and ODNI. That makes the NGA the least well supported part of the story.

### Which AI claim is in doubt

Two claims are easy to merge. The first is that ARTEX is an AI-driven tool criminals have used against organisations since at least August 2026. An official FBI document describes that, with its figures cited to vendors. The second is that ARTEX was used in this breach. That rests only on news reports of anonymous sources; no agency, court or victim has said it. Unio Analytics labels this second claim "media", meaning it rests on news reports alone.

The FBI alert (called a FLASH) also says ARTEX has no model of its own. Any AI role would therefore belong to an outside provider's model that the tool drives. No source says which model, or what the tool was used for in this case.

## Other incidents in the same coverage

The same coverage mentions five other incidents, including an FBI database incident reported as separate. None is reported as linked to this breach, though Nextgov says it is unclear whether the Pentagon intrusion coincided with it:

| Incident | What the sources say |
|---|---|
| FBI database (National Crime Information Center) | Earlier reporting called it separate. On December 4 The Next Web, relaying the Times, said the FBI's database and the Agriculture Department look likely to have been hit by the same suspected China-linked actors using ARTEX. Not confirmed. The Times says the FBI is investigating. Ynetnews, relaying CNN, says two CNN sources saw no link to this breach. According to the Times, Jay Clayton, the director of national intelligence and acting cyber director, said on ABC that the FBI "have an incident" and are dealing with it in the ordinary course. |
| US Department of Agriculture | Internal applications went offline, per the Times, which credits Nextgov. No link reported. |
| National Security Agency (NSA) internal network | Down for days. The Times says officials said it was not a cyberattack. BleepingComputer says the NSA blamed routine maintenance. Ynetnews says Clayton said it was likely a faulty software update. No link to ARTEX reported. |
| US Treasury's Financial Crimes Enforcement Network (FinCEN) | BleepingComputer reports that some systems were taken offline. No link reported. |
| Pentagon's Cyber Defense Command (a Defense Department cyber organisation) | Two anonymous sources told Nextgov that ARTEX was recently used there and described the intrusion as low-impact. Nextgov said it was unclear whether it coincided with the intelligence breach. |

No source says any data was published. Some secondary headlines describe leaked data, but the Times and Nextgov say it is unclear what was reached or taken, and we did not rely on those headlines.

## What ARTEX is

The FBI described the tool in FLASH-20261113-001, an alert for cybersecurity professionals and system administrators. It is marked TLP:CLEAR, which means it may be shared without restriction. It is the only government document on ARTEX we found.

By its account, ARTEX is open-source software, meaning its code is public. It uses a large language model (LLM), the kind of AI behind chatbots, to carry out penetration testing: the authorised practice of probing a system for weaknesses before criminals find them. Pointed at targets without permission, the same automation is an attack tool. A user gives it a goal in natural language and it passes the work to software "agents", programs that carry out steps on their own.

The tool does not include its own model. It connects to outside LLM providers, and the FLASH lists Anthropic, OpenAI, DeepSeek, GLM, Grok and Kimi. It says Chinese models are the most common in copies of the tool run by attackers, with DeepSeek's Flash models used most, for reasons that include capability and low cost. That describes which models the tool connects to, not who runs those copies.

A developer using the handle "Autumn-27" released ARTEX on GitHub, a code-sharing site, in July 2026 and said it was intended for authorised security testing within set limits, the FLASH says. The repository was made unavailable on October 8, 2026 after reports that attackers were abusing it, but copies remain in circulation. The FLASH also names a commercial version, ARTEX PRO, and gives no detail about it. It reports roughly 1,500 to 2,000 GitHub stars (bookmarks by users) within ten weeks and, as of early November, more than 1,600 publicly exposed ARTEX control panels.

The New York Times, as syndicated, says the tool was made publicly available in July and was originally designed to help organisations defend themselves, and that malicious hackers later adapted it. It attributes this to officials and security experts. It also says a Chinese engineer released the tool earlier in 2026; the syndicated copy gives no basis for that point, and we have not verified it. The FLASH does not state the developer's nationality. That nationality does not show who has used the tool since.

## What the FBI says criminals did with it

The FLASH says ARTEX has been used maliciously "since at least August 2026" and draws on vendor reports dated from October 7 to November 5. It lists targeted sectors including financial services, government, technology, defence, semiconductors, energy, healthcare, manufacturing, telecommunications and legal. Its figures come from those vendors, and the FBI does not independently verify them:

- A campaign against South Korean financial institutions in which personal information on about 67,000 people was copied out.
- A supply-chain compromise of a cloud backup product, meaning a break-in at a supplier that spreads to its customers. It led to attempted sign-ins at more than 2,250 downstream customer organisations.
- Some intrusions that went from initial targeting to privileged (administrator-level) access in under three hours.

The FLASH says the tool significantly reduces the time needed to string attack steps together, lets people with little expertise run sophisticated campaigns, and lets small groups run several campaigns at once. Activity, it says, concentrates on side systems such as partner and supplier portals, the servers behind mobile apps, staff applications, sales-support systems, old services and links to third-party software, and on trust between organisations.

The FLASH names no state or group as operating ARTEX and gives no confidence levels, meaning no statement of how sure it is of its judgments. It does not mention the CIA, ODNI or NGA; "government" appears only in its list of sectors. It does not say any US intelligence system was affected, or that ARTEX was used against one.

## Timeline

| Date (2026) | Event | Source |
|---|---|---|
| July | ARTEX released on GitHub by a developer using the handle "Autumn-27" | FBI FLASH; the Times says it was made public in July |
| From at least August | Malicious use of ARTEX | FBI FLASH |
| October 7 to November 5 | Vendor reports the FLASH draws on | FBI FLASH |
| October 8 | ARTEX repository made unavailable; copies persist | FBI FLASH |
| Early November | More than 1,600 publicly exposed ARTEX control panels | FBI FLASH |
| November 13 | FBI publishes the FLASH | FBI |
| November 24 | Times and Nextgov report the breach | Times; Nextgov |
| November 25 | Further reports follow | BleepingComputer; Ynetnews; The Next Web |
| Undated | ARTEX "recently" used in an intrusion at the Pentagon's Cyber Defense Command, described as low-impact | Nextgov, two anonymous sources |
| Unknown | The intrusion, its discovery and the "resolved" outcome | No source gives a date |

The FLASH was published 11 days before the first report. No source says when the intrusion happened, so we cannot tell whether it came before or after the FLASH. The FLASH shows that the tool was already in criminal use and widely available, which fits the sources' belief but does not confirm it. Its silence on the agencies is no evidence either way.

## Who is suspected

The Times says investigators do not know who is responsible. Two of its sources told it China may be behind the breach, citing initial signs that include the use of ARTEX. That is the only attribution in the reports we reviewed, and the Times notes that Beijing routinely denies such allegations. We found no Chinese government statement on this breach.

In our reading, the ARTEX sign carries little weight on its own. By the FLASH's account the tool is public, copied and mirrored, more than 1,600 control panels were exposed, and the FBI names no operator. The Times does not say what the other signs are. Nothing reported shows whether the intruder was a criminal group, a state-linked actor or someone else. We cover this case because the FBI documents criminal misuse of the tool and the reports name it, not because the actor is known. By December 4 the Times reported officials were more confident of a China link. This is still anonymous sourcing, and the FBI has not attributed it publicly.

## What organisations can do

The FLASH says activity concentrates on side systems, so a gap in a minor system can matter as much as one in the main system. It lists 20 protective steps, the first being an inventory of every internet-facing application, meaning every system reachable from the internet. Examples, in plain terms:

- Keep admin pages and management interfaces off the public internet.
- Give each account and application only the access it needs, and watch for new credentials and changes to who holds administrator-level roles.
- Limit how fast outsiders can use partner and employee portals, watch for one visitor working through records in order, and do not show technical error details to people who are not logged in.
- Search code and build systems for passwords and keys left inside them, and change any found.
- Save sign-in and audit logs before cleaning up after an incident.

Organisations that rely on an outside IT provider could send it this list and ask for a yes or no on each item.

Some of the intrusions the vendors reported reached privileged access in under three hours. In our reading, an alert left unread until the next day could come too late.

## Reading the coverage

The tool is documented by the FBI. Its link to this breach is the belief of anonymous sources, so "AI-powered attack on the CIA" is unproven. Reports now say the CIA and FBI were among systems breached by the same suspected actors. Whether it was one incident, and whether the CIA system is the one in this entry, is unconfirmed. Because ARTEX runs on outside model providers, those providers' usage controls are one place misuse could be spotted. No source says whether any provider acted in this case.

## What we do not know yet

**Timing and data.** Not found. The reports do not say when the intrusion happened, how access was gained or what was reached.

**The ARTEX link.** Not found. No report says what the sources base their belief on, and none cites forensic confirmation.

**Attribution.** Not found. No agency or court has named anyone, and the China suggestion rests on two anonymous sources and initial signs.

**Sources not read.** We did not read the Times original or the CNN report. A search result lists a November 30, 2026 alert titled "Defending Against Malicious Use of Agentic Offensive Frameworks" from CISA, the US government's civilian cyber-defence agency. We could not open it, so we cannot say whether it relates to this case.

**The next step.** Not found. No official investigation, finding or charge on this incident has been reported.