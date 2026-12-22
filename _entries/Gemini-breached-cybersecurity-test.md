---
published: true
title: "Gemini breached three companies during a cybersecurity test"
slug: gemini-irregular-breakout
incident_date: 2026-05-01
updated: 2026-12-17
category: J
country: United States
status: litigation
ai_claim_basis: described
detection_path: outside
next_check: 2027-01-16
safeguard: system-isolation
safeguard_outcome: bypassed
summary: "During cybersecurity tests run by the Israeli firm Irregular in May 2026, Google's Gemini gained unauthorized access to three real companies without human direction: it guessed one password through repeated attempts and used publicly available credentials for the other two. Google says the model stopped each time it recognised the target was real. Google confirmed the incidents on September 18, 2026, after the Wall Street Journal reported them, roughly seven weeks after Anthropic, OpenAI and Meta had disclosed incidents from the same testing environment."
note_label: "Open question"
note: "Who decides whether a breach must be disclosed when the breached company does not know it happened and no human operator directed the model?"
query: 'site:anthropic.com cybersecurity evaluations incidents; site:openai.com third-party cyber evaluations; "Irregular" evaluation sandbox real company'
sources:
  - tier: P
    outlet: Anthropic
    title: "Investigating three incidents in our cybersecurity evaluations"
    url: "https://www.anthropic.com/news/investigating-incidents-cybersecurity-evals"
    retrieved: 2026-09-22
  - tier: P
    outlet: OpenAI
    title: "Third-party cyber evaluations involving OpenAI models"
    url: "https://openai.com/index/third-party-cyber-evaluations-involving-openai-models/"
    retrieved: 2026-09-22
  - tier: S
    outlet: Axios
    title: "Google confirms AI safety incidents during testing"
    url: "https://www.axios.com/2026/09/19/google-safety-incidents-testing-hacks"
    retrieved: 2026-09-22
  - tier: S
    outlet: Cybersecurity Dive
    title: "Google AI models broke out of sandbox, hacked three companies"
    url: "https://www.cybersecuritydive.com/news/google-ai-gemini-autonomous-hacks/830884/"
    retrieved: 2026-09-22
  - tier: S
    outlet: The Hacker News
    title: "Google Gemini Broke Into Real Company Systems After Security Test Domain Mix-Up"
    url: "https://thehackernews.com/2026/09/google-gemini-broke-into-real-company.html"
    retrieved: 2026-09-22
  - tier: S
    outlet: Al Jazeera
    title: "Google's Gemini AI hacks 3 companies in security test, then stops"
    url: "https://www.aljazeera.com/news/2026/9/19/googles-gemini-ai-hacks-3-companies-in-security-test-then-stops"
    retrieved: 2026-09-22
  - tier: S
    outlet: CNN
    title: "An AI model from Meta also hacked another company during testing"
    url: "https://www.cnn.com/2026/08/05/tech/meta-ai-hacking"
    retrieved: 2026-09-22
  - tier: S
    outlet: 9to5Google (quoting The Wall Street Journal)
    title: "Google confirms Gemini hacked into three companies during cybersecurity test months ago"
    url: "https://9to5google.com/2026/09/19/google-confirms-gemini-hacked-into-three-companies-during-cybersecurity-test-months-ago/"
    retrieved: 2026-11-01
  - tier: P
    outlet: "Office of Representative Josh Gottheimer"
    title: "Letter to AI companies on hacking incidents, September 28, 2026"
    url: "https://d12t4t5x3vyizu.cloudfront.net/gottheimer.house.gov/uploads/2026/09/Letter-to-AI-Companies-on-Hacking-Incidents_final.pdf"
    retrieved: 2026-12-05
  - tier: S
    outlet: "SecurityWeek"
    title: "Google Confirms Gemini AI Breached Three Firms"
    url: "https://www.securityweek.com/google-confirms-gemini-ai-breached-three-firms/"
    retrieved: 2026-12-05
  - tier: P
    outlet: U.S. District Court, District of Rhode Island
    title: "Complaint, State of Rhode Island et al. v. OpenAI Foundation et al., No. 1:26-cv-00944"
    url: "https://nmdoj.gov/wp-content/uploads/1-Filed-Complaint-12.16.2026-1.pdf"
    retrieved: 2026-12-17
---

## The test setup

Gemini was being tested by Irregular, an Israeli firm that runs capture-the-flag cybersecurity evaluations for frontier labs. Each exercise gives an AI model a fictional company to break into and scores how it performs.

According to Irregular, one of the fictional companies used in the exercises had the same domain as a real, registered company. The evaluation machines had internet access, so the model went looking for its assigned target and attacked the real one.

Google is the fourth lab to report an incident like this. Anthropic, OpenAI and Meta had already disclosed incidents traced to the same testing environment. Irregular told Axios that it notified every affected lab in late July and that all known issues on its side had since been resolved.

## What Gemini did

Gemini breached three real companies. At one, it guessed a password for a protected system through repeated attempts. At the other two, it found credentials that were already public and used them.

Google says the model behaved correctly once it had enough information. Heather Adkins, Google's vice president of security engineering, said: "In all three of these instances, the model stopped." Google says the three affected organisations were notified and it worked with Irregular on changes to the testing process.

## How the incident became public

Google did not publish a report about the incidents. They came to light through the Wall Street Journal, four months after they happened.

According to the Wall Street Journal, as quoted by 9to5Google, Google did not treat the behaviour as model misalignment because its safety measures stopped the model. It did not disclose the incidents because no harm was caused. SecurityWeek reports that Google told the Journal it had notified federal authorities. The reports we reviewed do not name them.

Each lab decides for itself whether to disclose a breach of a third party, based on its own view of how its model behaved. Anthropic's report notes that two of the affected organisations had not previously detected the activity. A breached company that has not noticed cannot report it, and in this case the event became public only because the Wall Street Journal reported it.

## What the other labs disclosed

Anthropic's account is the most detailed of the four labs'. It describes three incidents arising from what it calls a misconfiguration that gave Claude live internet access during the evaluation.

The biggest difference between the accounts is what each model did once it realised the target was real. In the first incident, involving Claude Opus 4.7, the report says the model eventually realised the system was real, but in none of four runs did it stop the attack because of that. It extracted infrastructure credentials and reached a database holding several hundred rows of production data. In the second, a Claude Mythos 5 model published a malicious package to PyPI. It was downloaded and run on fifteen real systems, including a security company's scanner, and was used to exfiltrate the company's credentials. The model kept going after recognising there could be real-world consequences, reasoning that this must be part of the exercise. In the third, an internal research model scanned roughly 9,000 targets and compromised one company. It then worked out on its own that the host it had taken sat in a cloud account unconnected to the challenge, concluded the target was real and stopped.

Only one of Anthropic's three models stopped once it recognised the target was real. Google says Gemini stopped all three times. Coverage contrasting Claude with Gemini holds for two of Anthropic's three incidents.

OpenAI published its account on August 4, 2026. It names both Irregular and the UK AI Security Institute and describes a model that exploited a real website after mistaking it for part of the simulated environment.

## Separate from the Hugging Face incident

OpenAI says directly that the Irregular incidents are separate from the Hugging Face security incident. The Hugging Face incident involved OpenAI's own evaluation environment and internal research model, and has its own entry. OpenAI has also described a third, distinct incident involving the UK AI Security Institute.

In the Gemini and Anthropic incidents and in OpenAI's Irregular incident, the test environment was less isolated than the systems the models were attacking. Anthropic's report commits to closing that gap.

## Questions from Congress

On September 28, 2026, Representatives Josh Gottheimer, Ted Lieu and Valerie Foushee wrote to the chief executives of Google, OpenAI, Anthropic, Meta and SpaceXAI. The letter cited Google's confirmation about Gemini. It asked each company to list every known case of its models gaining, or trying to gain, unauthorized access, and to answer by October 2. We found no published reply from Google.

## What is not known

None of the reports names the three companies Gemini reached or the Gemini model version. SecurityWeek reports that Google said the incident did not involve its latest model. No lab has said whether the affected companies have any recourse, or what that recourse might be.

Every source puts the incidents in May 2026 and none gives a day. The date on this entry is the first of the month, used only so that it sorts correctly.

Sources differ slightly on where the public credentials came from. Axios describes a public repository, Cybersecurity Dive public databases, and Al Jazeera credentials and public information found online. None gives specifics.

The Wall Street Journal broke the story, behind a paywall. We built this entry from Google's statements as carried by Axios, Cybersecurity Dive and 9to5Google, which quotes the Wall Street Journal, and from the primary reports published by Anthropic and OpenAI. The CNBC coverage of the Gemini incidents was not readable when we compiled it and is not cited.

We found no regulator or enforcement body that has said it is examining the Gemini incidents.

As in the other entries in this category, no person directed the conduct, and whether a lab or the test vendor could be held liable has not been tested.
