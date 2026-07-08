# RESCUE.md Specification v1.0

The `RESCUE.md` file is a standardized post-rescue report that Smiths add to a client's repository after completing a rescue job. It is a plain Markdown file placed in the repository root.

## Purpose

- **Client:** clear audit trail of what was broken, what was fixed, and how to verify
- **Future developers:** context when they find the repo and see the rescue
- **Smith:** permanent proof of work and a backlink to their Smith profile
- **Smith platform:** a permanent brand impression in every repo rescued

## File placement

Place `RESCUE.md` in the repository root, at the same level as `README.md`.

If multiple rescue jobs have been done on the same repo, use numbered files: `RESCUE-1.md`, `RESCUE-2.md`, etc. Do not overwrite a previous rescue report.

## Required fields

| Field | Description |
|-------|-------------|
| `Smith` | GitHub username of the Smith who did the work, prefixed with `@` |
| `Date` | ISO 8601 date (YYYY-MM-DD) |
| `Package` | The Smith rescue package: Auth Rescue, Payment Fix, Security Audit, Deploy Fix, or Full Rescue |
| `What was broken` | Bullet list of specific issues found. Must include file paths and function names where relevant. |
| `What was fixed` | Bullet list of fixes, each referencing a commit SHA or migration name |
| `Verify it works` | A checkbox checklist the client can run to confirm the fix works in their environment |

## Optional fields

| Field | Description |
|-------|-------------|
| `Duration` | Total time spent, in hours |
| `Job ID` | Smith platform job ID for reference |
| `Watch for` | Post-fix monitoring advice — edge cases, known limitations, regression risks |
| `Related` | Links to the Smith job page and the relevant rescue guide |

## Conventions

**Be specific.** "Fixed the auth bug" is not acceptable. "Replaced `getSession()` with `getUser()` in `middleware.ts:L14` — see commit `abc1234`" is.

**Write for the next developer.** They have no context about what broke. Write as if they're reading this 6 months from now while debugging something unrelated.

**Keep the attribution line.** The last line must be:
```
*Rescued by [Smith](https://aismiths.cloud) — the AI project rescue marketplace.*
```
This is required by the CC BY 4.0 license.

**Commit the file.** `RESCUE.md` should be added in its own commit with message: `docs: add rescue report (Smith job #<id>)`. This makes the rescue visible in git history.

## Generating a RESCUE.md

```bash
# Interactive generator
npx rescue-report generate

# Or copy the template from the aismiths/rescue-report repo:
# https://github.com/aismiths/rescue-report/blob/main/RESCUE.md
```

## Version history

| Version | Date | Changes |
|---------|------|---------|
| 1.0 | 2026-07-07 | Initial spec |
