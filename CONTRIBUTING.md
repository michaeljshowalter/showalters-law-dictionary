---
title: Contributing
permalink: /contributing.html
---

# Contributing

Thank you for considering a contribution. **You do not need any technical knowledge to contribute** — no Git, no GitHub account configuration beyond a free login, no code. You fill out a form on the project's website and click submit. The maintainer applies the change to the dictionary.

This document explains the four kinds of contributions, what each one requires you to do, and how credit and banners work.

All contributions are made under the project's [CC0-1.0](LICENSE) dedication, which means you agree that your contribution is dedicated to the public domain.

---

## How to submit a contribution

1. Go to the project's submission form:

   **https://docs.google.com/forms/d/e/1FAIpQLSfpILOlLK9PvfRz8__q3v4Oe4dLmTzYCXqvmCD-1DdPzcd9ew/viewform**

2. The first question asks what kind of submission this is. Pick one:

   - **Cite-check of an existing entry** — confirm or flag an existing entry.
   - **Correction to an existing entry** — report an error.
   - **New entry to add** — propose a term not yet covered.
   - **More authoritative source for an existing entry** — propose replacing a lower-authority source with a higher one.
   - **Other** — anything else.

3. Enter the entry's headword (if applicable).

4. In the main text box, type whatever you need to convey: the quotation as it should appear, the Bluebook citation, the source you confirmed it against (e.g., Westlaw, CourtListener), and any notes or context. Don't worry about the format — just include the information.

5. (Optional) Tell us how you would like to be credited if your submission is accepted: your full name, a handle, "Anonymous," or leave blank to skip.

6. Check the box agreeing to dedicate your contribution to the public domain under CC0-1.0.

7. Click **Submit**.

That is the entire workflow. No GitHub account, no Git knowledge, no markdown. The maintainer will read the submission, apply the change to the dictionary, and reply to confirm.

If you would prefer not to use the form, you may instead email submissions to the maintainer; see the bottom of this document.

---

## 1. Cite-checking a pending entry

Every entry in the current corpus carries this banner immediately beneath its headword:

> _Status: pending cite-check. AI-extracted; quotation, citation, and source not independently verified._

A cite-check means a human reader has independently confirmed the entry against the underlying authority. The check has three components:

**(a) The quoted language.** Pull the cited opinion (e.g., from CourtListener, Westlaw, Lexis, Bloomberg Law, or the court's own website) or the cited statute, regulation, or rule. Confirm that the quoted language in the entry matches the source verbatim, including:

- punctuation,
- capitalization,
- internal quotation marks,
- bracketed alterations (e.g., `[t]he`, `[i]n`), and
- ellipses (`. . .`).

**(b) The citation.** Confirm that the citation is correct in both form and content:

- Case name (italics, properly abbreviated under Bluebook table T.6 / T.10).
- Reporter, volume, and page; pin cite for the quotation.
- Court abbreviation and year (Bluebook table T.1).
- For statutes: title, code, section, and (if applicable) year.
- For rules: rule number, with current edition's date if helpful.

**(c) That the source actually supports the entry.** Read enough of the surrounding paragraph to confirm the quotation is not stripped of qualifying language that changes its meaning. If the surrounding context materially qualifies the quotation, treat the entry as needing correction.

Then submit the cite-check form. If the entry checked out, select "the entry is correct as written — verify it." If you found a problem, select the matching option and describe it in the notes field.

### Banners

When the maintainer applies a verified cite-check to an entry, the pending banner is replaced with one of these:

```
_Cite-checked ✓ by Jane Doe, 2026-06-15._
_Cite-checked ✓ by @jdoe, 2026-06-15._
_Cite-checked ✓ by Anonymous, 2026-06-15._
```

If an entry is later corrected after a verified cite-check, the banner records both:

```
_Cite-checked ✓ by Jane Doe, 2026-06-15; corrected by John Roe, 2026-09-01._
```

If an entry is flagged but cannot be immediately corrected, the maintainer may apply a flagged banner:

```
_⚠ Flagged by Jane Doe, 2026-06-15: see Issue #42._
```

---

## 2. Corrections

For typographical errors, wrong reporter volumes, stale cross-references, misattributed case names, and similar — use the **Suggest a correction** form. Quote the existing language and explain what is wrong. Propose a fix if you have one.

If the existing entry has already been cite-checked, the corrected entry will reflect both the original cite-checker and your correction (see the banner format above).

---

## 3. New entries

Use the **Suggest a new entry** form for any legal term not yet covered. The defining language must come from one of the project's accepted source types:

- A published judicial opinion.
- A primary statute, regulation, or codified rule.
- A Restatement section that itself codifies a definition courts have adopted.

Secondary sources (treatises, law review articles, dictionaries) are **not** acceptable as the source of the definition.

Federal authority is preferred where available, in the order: U.S. Supreme Court > federal circuits > federal districts > state supreme courts > intermediate state courts.

The form will ask for the headword, the verbatim quotation, the Bluebook citation, the source you used to confirm the quotation, suggested cross-references, and how you would like to be credited.

---

## 4. Better-authority substitutions

If an entry is sourced to a circuit court but a Supreme Court opinion defines the same term, or if a more recent or on-point authority should replace the current one, use the **Suggest a more authoritative source** form.

The form will ask you to quote both the current source and your proposed replacement, give the Bluebook citation for the replacement, briefly explain why the new source is preferable, and confirm you have personally checked the proposed quotation against its source.

---

## Style points (for reference)

- **Headwords** are in `## ALL CAPS` and are listed alphabetically within each letter file.
- **Bluebook 21st ed.** governs citation form.
- **Quotation marks.** Use straight double quotes (`"`) around quoted language, not curly quotes.
- **Ellipses.** Use three spaced periods (`. . .`) between sentences as Bluebook requires; use four (`. . . .`) at the end of a sentence.
- **Bracket alterations.** Use square brackets (`[ ]`) to indicate any alteration to the quoted language.
- **Cross-references.** End each entry with a `**See also:**` line listing related entries in `ALL CAPS`, separated by semicolons.
- **No editorial commentary** within entries. The dictionary's job is to surface the courts' own language; analysis belongs elsewhere.

---

## If you would rather not use GitHub

Email submissions to **michaeljshowalter@gmail.com** with subject line beginning `[Dictionary] ` and one of: `Cite-check`, `Correction`, `New entry`, or `Better authority`. Provide the same information the form would ask for. Email submissions are reviewed and applied on the same basis as form submissions.

---

## Code of conduct

Please be civil. Disagreements about citation form, choice of authority, or quotation accuracy are normal; ad hominem comments are not. The maintainer will close threads that get personal.
