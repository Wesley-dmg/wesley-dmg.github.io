---
title: "School Management Software: Custom or Off-the-Shelf?"
description: "How a private school in West Africa can choose between a subscription, adapted software and custom code: criteria, three-year cost, report-card test."
date: 2026-12-15
updated: 2026-12-19
tags: ["school-management", "private-school", "custom-software", "benin", "multi-school"]
language: en
translationKey: logiciel-gestion-scolaire
image: ../../../assets/images/blog/logiciel-gestion-scolaire/cover.webp
imageAlt: "Abstract illustration: three school blocks linked to one large shared base holding three amber data cylinders"
draft: true
---

<!-- REMPLACER : cover image (cover.webp, original illustration generated for the site) with a screenshot by Wesley (for example a report card or fee table with dummy data). Update imageAlt. -->

**For a school with classic needs (enrolment, tuition fees, grades, report cards), start by trying off-the-shelf software.** Custom work is justified when your calculation, payment or organisation rules fit no tool, or when a group of several schools wants to run everything in one place.

## What should school management software do?

The core:

- student and parent records, enrolment and re-enrolment;
- tuition fees in instalments, receipts, tracking of unpaid fees;
- grades, coefficients, averages and report cards in **your** format;
- absences and timetable;
- different access rights for management, secretariat, accounting and teachers.

Depending on context: messages to parents (SMS or WhatsApp), mobile-money payment, working when the internet drops.

## Custom or off-the-shelf: how do you compare?

| Criterion | Off-the-shelf (subscription) | Custom |
|---|---|---|
| Time to start | Fast | Longer: design, testing |
| Upfront cost | Low | High |
| Recurring cost | Often per student or per school | Hosting and maintenance |
| Fit | Limited to the settings provided | Your rules |
| Changes | Decided by the vendor | Decided and paid for by you |
| Main risk | Missing feature, price change | Dependence on a contractor, delays |

There is also a middle path: a subscription, topped up with a small development (export, reminders for unpaid fees, dashboard). First check that the vendor lets you export your data.

## What about EducMaster?

In Benin, EducMaster is the platform of the Ministry of Nursery and Primary Education, launched in 2023 to run the CEP exam and track school data, according to [UNICEF](https://www.unicef.org/benin/recits/au-b%C3%A9nin-educmaster-simpose-comme-un-outil-cl%C3%A9-pour-piloter-l%C3%A9ducation). It is not accounting or payment-tracking software for your school. Before buying, ask your supervising authority what your school must enter there, and ask the vendor how it avoids double entry.

[TO COMPLETE BY WESLEY: EducMaster obligations for private schools (official source) and any experience of exporting or re-keying data.]

## How do you test software with the report card?

Before signing, give the vendor a real report card (names removed) and its rules: coefficients, averages per term, rankings, remarks, how absentees are handled. If it cannot reproduce it identically on test data, you will be calculating by hand.

Also test **back-to-school week**: enrolments in bulk, partial payments, a wrongly entered student to correct.

## Several schools: one shared database or one per school?

For a school group, or a vendor serving several schools, the data can sit:

- **in a shared database**, with a school ID on every row: cheaper to run, but one forgotten filter in a query can show one school's data to another;
- **in one database per school**: clean separation and one school can be restored alone, but updates and backups must be repeated.

<figure class="figure-wide">

![Two layouts for several schools: three schools sharing one database with a school ID on each row, or each school with its own database](../../../assets/images/blog/logiciel-gestion-scolaire/databases-en.svg)

<figcaption>Left, one shared database; right, one database per school.</figcaption>

</figure>

<!-- REMPLACER : original generic diagram (databases-en.svg); can be replaced by the real schema of Wesley's multi-school SaaS if it can be shown. -->

Ask the vendor which method it uses and how it tests isolation.

[TO COMPLETE BY WESLEY: experience with the multi-school SaaS (one database per school, created at enrolment, per your LinkedIn profile) and with SGU: problem, choice, result. Check first what you are allowed to show.]

## What precautions apply to student data?

It is personal data, often about minors. In Benin the Digital Code applies: declaration or authorisation depending on the case, informing families, retention periods, security. See the article on [whether web scraping is legal](../web-scraping-legal/) for the main articles of that code, and the [APDP](https://apdp.bj/). Elsewhere, check your national data-protection law.

## What are the eight questions to ask a vendor?

1. Can I export all my data, at any time, in a readable format?
2. Where is it hosted and who backs it up?
3. What happens without internet?
4. How are report cards calculated, and can I change the rules?
5. What is the total cost over three years (licence, SMS, training, support)?
6. Who answers during exam periods, and how fast?
7. Who owns the code, if it is custom?
8. How are earlier years migrated?

## How much does it cost?

Add up over three years: set-up + 36 months of subscription or maintenance + SMS + training + data migration. See [how much custom software costs](../prix-assistant-ia-logiciel-sur-mesure/).

## FAQ

### Is there free school management software?
Yes, open-source packages exist. The licence is free; installation, hosting, adaptation and support are not.

### Does it need internet all the time?
Not necessarily, but offline operation must be designed in from the start. Ask for a demo with the connection cut.

### Can a school start small?
Yes: fees and receipts first, grades later. Avoid switching tools in the middle of report-card season.

### Can parents pay by mobile money?
It is possible through a payment integrator. Check the fees, reconciliation with receipts, and what happens when a transaction fails.

## Does your school have special rules?

I build management software in Python and Django. See the [services page](../../services/) or [get in touch](../../contact/).

## Sources

Accessed 15 December 2026.

- UNICEF Benin, [Au Bénin, EducMaster s'impose comme un outil clé pour piloter l'éducation](https://www.unicef.org/benin/recits/au-b%C3%A9nin-educmaster-simpose-comme-un-outil-cl%C3%A9-pour-piloter-l%C3%A9ducation) (French-language page), 16 February 2026.
- Republic of Benin, [Digital Code, version published by the APDP (PDF, in French)](https://archive.apdp.bj/wp-content/uploads/2019/04/CODE-DU-NUMERIQUE-DU-BENIN_2018-version-APDP.pdf).
- APDP Benin, [regulator's website](https://apdp.bj/).
