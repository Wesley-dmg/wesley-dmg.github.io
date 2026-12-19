---
title: "Is Web Scraping Legal? GDPR, Benin Law and Best Practice"
description: "Web scraping is neither banned nor free-for-all. What the CNIL, the EDPB and Benin's Digital Code say, plus a checklist to run before you collect any data."
date: 2026-12-15
updated: 2026-12-19
tags: ["web-scraping", "gdpr", "digital-code", "apdp", "personal-data"]
language: en
translationKey: web-scraping-legal
image: ../../../assets/images/blog/web-scraping-legal/cover.webp
imageAlt: "Abstract illustration: a data table whose header row is outlined in amber"
draft: true
---

<!-- REMPLACER : cover image (cover.webp, original illustration generated for the site) with one of Wesley's if wanted. Update imageAlt. -->

*Updated 19 December 2026. This article informs; it is not legal advice. It covers Benin and EU/French rules; other countries differ.*

**Web scraping (automated collection of web pages) is not illegal in itself.** Whether it is lawful depends on four questions: which data you collect, how you access it, what the site allows, and what you do with the result. Collecting public product prices is a very different matter from building a file of people from their profiles.

## What are the four questions to ask?

<figure class="figure-wide">

![Grid of four questions to ask before scraping (which data, what access, what the site says, what use), each with a more defensible case above and a risky case below](../../../assets/images/blog/web-scraping-legal/four-questions-en.svg)

<figcaption>Four questions, two situations: more defensible on top, risky below.</figcaption>

</figure>

<!-- REMPLACER : original generated diagram (four-questions-en.svg). -->

| Question | Rather defensible | Risky |
|---|---|---|
| Which data? | Prices, specifications, opening hours, non-personal public data | Names, contact details, profiles, health, opinions |
| What access? | Pages open without an account, modest pace | Restricted area, CAPTCHA or block bypassed |
| What does the site say? | `robots.txt` and terms compatible | Clear refusal of scraping |
| What use? | Internal analysis, monitoring | Republishing, resale, mass prospecting |

An answer in the right-hand column does not always mean "illegal", but it calls for legal advice before you start.

## Personal data: public does not mean free

Information visible online is still personal data. Collecting it is processing it, with the obligations that follow.

### What does Benin's Digital Code say?

Data protection sits in **Book V** of law no. 2017-20 of 20 April 2018. The regulator is the [APDP](https://apdp.bj/). Points that bear directly on a collection project:

- **Scope** (art. 381): controllers established in Benin, and also those established elsewhere that offer goods or services to people in Benin or monitor their behaviour.
- **Lawfulness** (art. 383): fair, transparent, non-fraudulent collection, for a specific purpose, limited to what is necessary, with a retention period.
- **Consent** (art. 389): it makes processing legitimate; the exceptions are listed (legal obligation, public-interest task, contract, protection of vital interests). In the version consulted, that list is narrower than the GDPR's "legitimate interest": do not carry a European line of reasoning over.
- **Sensitive data** (art. 394): processing is prohibited, with exceptions.
- **Formalities** (arts. 405 and 407): prior declaration to the Authority (or a register kept by a designated person); prior authorisation for some processing, such as linking files or transfers to a third country.
- **Information** (art. 416): when data is not collected from the person, they must in principle be informed, including of its source.
- **Objection** (art. 440): the person may object, without giving reasons in the case of prospecting.
- **Penalties** (arts. 455 and 460): a fine of up to 50 million CFA francs for a first breach; article 460 lists collecting personal data by fraudulent, unfair or unlawful means among the offences.

> These references come from the version published on the APDP website. The law was amended by law no. 2020-35: **check the consolidated text** before acting.

### What do the GDPR and the CNIL say in Europe?

In its focus sheet on web scraping (published 19 June 2025), the French regulator CNIL says scraping can generally rest on **legitimate interest**, under conditions and case by case. It expects in particular:

- collection criteria defined in advance;
- exclusion of unnecessary data and deletion of data collected by mistake;
- exclusion of sites that clearly object to scraping, for example through `robots.txt` or a CAPTCHA;
- and, depending on the case, extra safeguards: a list of excluded sites, public information, a prior right to object, pseudonymisation.

On 7 July 2026 the European Data Protection Board (EDPB) adopted Guidelines 03/2026 on web scraping in the context of generative AI. They distinguish targeted scraping from untargeted crawling and give weight to the technical restrictions websites put in place. The public consultation closed on 30 October 2026; the final version is not expected before the end of 2026 and may still change.

**One example of a penalty.** In December 2024 the CNIL fined KASPR €240,000. The company published a browser extension that pulled professional contact details from LinkedIn, including from people who had limited their visibility. Retention period, information to individuals and the right of access were also at issue.

## Access to a system: the line not to cross

Bypassing authentication or a protection is no longer simply reading public pages.

- **Benin**: article 507 of the Digital Code punishes intentional access to, or remaining in, a computer system without right; penalties increase when data is obtained or security measures are breached.
- **France**: articles 323-1 and 323-3 of the Criminal Code punish, among other things, fraudulent access and fraudulent extraction of data.

## Content and databases

Even without personal data, a text, a photo or a database may be protected (copyright, and the database producer's right in Europe). A site's terms of use may also prohibit collection. Copying a catalogue to republish it is far riskier than noting a few prices for your own analysis.

## What is `robots.txt` worth?

It is a file where a site tells robots what they may crawl. The standard (RFC 9309) states that it is **not a form of access authorisation**: "allowed" in `robots.txt` settles neither personal data nor copyright. Conversely, a refusal is a signal the CNIL asks you to respect. Our [Python demo](../web-scraping-python-exemple/) shows how to read it automatically.

## What checklist should you follow before collecting?

1. Write the purpose in one sentence.
2. List the fields collected; drop those you do not need.
3. Check whether an API, an export or an open dataset exists.
4. Read the terms of use and `robots.txt`, and keep a dated copy.
5. Do not bypass logins, CAPTCHAs or blocks.
6. Limit the pace and identify your bot.
7. If personal data is involved: legal basis, formalities, information, retention, right to object.
8. Record the source and date of each piece of data.
9. Take legal advice if in doubt, before the first run.

[TO COMPLETE BY WESLEY: have a lawyer review the Benin passages, and check the consolidated version after law no. 2020-35.]

## FAQ

### Is web scraping illegal?
No, not as a technique. The data, the way you access it and what you use it for can make it unlawful.

### Can I collect public phone numbers to prospect?
That is the riskiest case: personal data, commercial purpose, right to object. Do not do it without a clear legal basis and legal advice.

### Does a Benin-based company need to care about the GDPR?
Yes if it targets or monitors people in the European Union, in addition to the Digital Code.

### Is respecting `robots.txt` enough?
No. It is necessary in practice, not sufficient.

### Who is responsible: the client or the contractor?
It depends on each one's role (who decides the purpose, who carries it out). Put it in writing in the contract.

## Need clean data collection?

I scope the request with you (fields, sources, limits) before writing code, and I refuse to bypass protections. See the [services page](../../services/) or [get in touch](../../contact/).

## Sources

- Republic of Benin, [Digital Code, law no. 2017-20, version published by the APDP (PDF, in French)](https://archive.apdp.bj/wp-content/uploads/2019/04/CODE-DU-NUMERIQUE-DU-BENIN_2018-version-APDP.pdf), accessed 15 December 2026.
- CNIL, [Legitimate interest: focus on collection by web scraping](https://www.cnil.fr/en/legal-basis-legitimate-interest-focus-sheet-measures-implement-case-data-collection-web-scraping), 19 June 2025, accessed 19 December 2026.
- CNIL, [Data scraping: €240,000 fine against KASPR](https://cnil.fr/fr/aspiration-de-donnees-sanction-de-240-000-euros-lencontre-de-la-societe-kaspr) (French-language page), accessed 15 December 2026.
- EDPB, [Guidelines 03/2026 on web scraping in the context of generative AI](https://www.edpb.europa.eu/documents/guidelines/guidelines-032026-on-web-scraping-in-the-context-of-generative-ai_en), accessed 19 December 2026.
- IETF, [RFC 9309, Robots Exclusion Protocol](https://www.rfc-editor.org/rfc/rfc9309.html), accessed 15 December 2026.
- Donneespersonnelles.fr, [Criminal framework for cyberattacks](https://www.donneespersonnelles.fr/cyberattaques-cadre-penal) (French-language secondary source: check on Légifrance; accessed 15 December 2026).
