# Contributing

Thank you for considering a contribution to Showalter's Law Dictionary. This document covers the four kinds of contributions the project currently needs:

1. **Cite-checks** of pending entries (highest priority).
2. **Corrections** to existing entries.
3. **New entries** for terms not yet covered.
4. **More authoritative substitutions** — replacing a lower-court definition with a higher-court one when one exists.

All contributions are made under the project's [CC0-1.0](LICENSE) dedication, which means you agree that your contribution is dedicated to the public domain.

---

## Pull request workflow

If you have not used GitHub before:

1. Click **Fork** at the top right of the repository page. This creates your own copy.
2. Edit the file(s) directly in GitHub's web interface (click the pencil icon on a file) or clone your fork locally with Git.
3. When done, click **Pull request** to propose your changes back to this repository.
4. The maintainer will review, comment if needed, and merge.

You can also open an **issue** instead of a pull request if you want to flag a problem without fixing it yourself.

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

**(c) That the source actually says what the entry implies.** Read enough of the surrounding paragraph to confirm the quotation is not stripped of qualifying language that changes its meaning. If the surrounding context materially qualifies the quotation, treat the entry as needing correction (see § 2 below).

### If the entry checks out

Replace the pending banner with a verified banner of this form:

```
_Cite-checked ✓ by [name or handle], [YYYY-MM-DD]._
```

Examples:

```
_Cite-checked ✓ by Jane Doe, 2026-06-15._
_Cite-checked ✓ by @jdoe, 2026-06-15._
```

If you would prefer not to include your name, you may use `Anonymous` or any handle.

If the entry was previously cite-checked and you are confirming it again (for example, after a correction), append your check after the existing one, separated by a semicolon:

```
_Cite-checked ✓ by Jane Doe, 2026-06-15; reconfirmed by John Roe, 2026-08-02._
```

### If the entry has problems

You have three options:

- **Fix it in the same PR.** Correct the quotation, citation, or both, and use the verified banner. Note in the PR description what you changed and why.
- **Open a separate issue.** Title it `[ENTRY: HEADWORD] short description of problem`. Quote the current entry, identify what is wrong, and propose a fix if you have one.
- **Flag it in place.** If you cannot resolve the issue but want to warn readers, replace the pending banner with:

  ```
  _⚠ Flagged by [name or handle], [YYYY-MM-DD]: [short description of issue]._
  ```

  Then open an accompanying issue with details.

### Volume conventions

A single PR may cite-check any number of entries — one is fine, fifty is fine. For larger PRs, group cite-checks by file (e.g., one PR per letter) so reviewers can work through them efficiently. The PR description should list the entries checked, e.g.:

```
Cite-checked 14 entries in M.md:
- MAGNUSON-MOSS WARRANTY ACT
- MAILBOX RULE
- MALICE
…
```

---

## 2. Correcting an existing entry

If you find a quotation, citation, or cross-reference error in an entry that has already been cite-checked, open a PR that:

1. Corrects the entry.
2. Updates the verified banner to record the correction:

   ```
   _Cite-checked ✓ by Jane Doe, 2026-06-15; corrected by John Roe, 2026-09-01._
   ```

3. Briefly describes the correction in the PR description.

For substantive disagreements about which definition to use (e.g., you think a different opinion is more authoritative), see § 4 below.

---

## 3. Adding a new entry

New entries are welcome for any legal term not currently covered. The entry must follow the project's sourcing rules:

- The defining language must be a verbatim quotation from a published judicial opinion or a primary statute, regulation, or rule.
- Secondary sources (treatises, Restatements where they merely summarize, law review articles, dictionaries) are **not** acceptable as the source of the definition. The Restatements are acceptable only where the cited section codifies a definition that courts have adopted.
- Federal authority is preferred where available, in the order: U.S. Supreme Court > federal circuits > federal districts > state supreme courts > intermediate state courts.

### Entry format

Place the new entry in the correct alphabetical position within the appropriate per-letter file. Use this template:

```markdown
## HEADWORD

_Status: pending cite-check. AI-extracted; quotation, citation, and source not independently verified._

> "Verbatim quotation from the source, with proper bracket alterations and ellipses where needed."

— *Case Name v. Other Party*, 123 U.S. 456, 462 (2020).

**See also:** RELATED TERM ONE; RELATED TERM TWO.
```

If you (the contributor) have already cite-checked the entry against the source as you create it, you may use the verified banner instead of the pending banner.

If multiple authorities are useful (for example, the Supreme Court coined the term and a circuit court refined it), you may include up to three quoted definitions, each with its own citation, in order of authority. Separate them with a blank line.

---

## 4. Substituting a more authoritative definition

If an existing entry is sourced to (say) a circuit court, but a Supreme Court case defines the same term, you may submit a substitution PR. The PR should:

1. Replace the existing quotation and citation with the higher-authority version.
2. Reset the banner to pending status (since a new quotation needs a new cite-check) — unless you cite-checked the new quotation yourself, in which case use the verified banner.
3. Briefly explain in the PR description why the new authority is preferable (typically: it is from a higher court, more recent, and on point).

Do **not** silently delete the prior authority if reasonable people might disagree about which is more authoritative. If unsure, open an issue first.

---

## Style points

- **Headwords** are in `## ALL CAPS` and are listed alphabetically within each letter file.
- **Bluebook 21st ed.** governs citation form.
- **Quotation marks.** Use straight double quotes (`"`) around quoted language, not curly quotes.
- **Ellipses.** Use three spaced periods (`. . .`) between sentences as Bluebook requires; use four (`. . . .`) at the end of a sentence.
- **Bracket alterations.** Use square brackets (`[ ]`) to indicate any alteration to the quoted language.
- **Cross-references.** End each entry with a `**See also:**` line listing related entries in `ALL CAPS`, separated by semicolons.
- **No editorial commentary** within entries. The dictionary's job is to surface the courts' own language; analysis belongs elsewhere.

---

## Code of conduct

Please be civil. Disagreements about citation form, choice of authority, or quotation accuracy are normal; ad hominem comments are not. The maintainer will close threads that get personal.

---

## Questions

If you are unsure how to proceed, open an issue with the `question` label and ask. Better to ask than to spend an hour formatting a PR that needed a different approach.
