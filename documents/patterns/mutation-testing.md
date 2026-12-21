---
authors: [benjamin_kober]
---

# Mutation Testing

## Problem
AI generates implementation code and tests faster than humans can review them. Passing tests and high coverage do not show whether the tests catch incorrect behavior.

## Pattern
Run a [mutation testing](https://en.wikipedia.org/wiki/Mutation_testing) tool against the code covered by the tests. The tool makes small changes to the code and checks whether the tests fail.

Ask the AI to investigate each surviving mutant and recommend one of the following:

- Delete unneeded code.
- Add a test. Suggest how to test the behavior and explain how the gap could show up in real usage.
- Exclude the code from mutation testing. Use this sparingly, only when testing it would not add value.

Have a person review each recommendation against the intended behavior before deleting code, adding tests, or excluding mutants. Review proposed assertions as well. Then rerun mutation testing to check the result. Do not optimize the mutation score at the expense of meaningful tests.

### Caveats

- Running against the full code base may take a long time. Start with changed or high-risk code and expand the scope as needed.
- A surviving mutant identifies a change the selected test run did not detect; it does not necessarily mean a meaningful test is missing.

## Example

Run `cargo mutants` on a Rust terminal application, then prompt the agent:

> Inspect the surviving mutants in `mutants.out/`. Group duplicates of the same finding. For each finding, explain the affected behavior and recommend one of: delete unneeded code, add a test, or exclude the code from mutation testing. For a test, suggest how to write it and explain how the gap could affect real usage. Recommend exclusion only when testing would not add value. Present the options and your recommendation for my review before making changes.

For example, suppose a surviving mutant changed how `Editor::open_file` handles a missing file:

```diff
- Err(e) if e.kind() == ErrorKind::NotFound => None,
+ Err(e) if false => None,
```

The agent could respond:

> The original treats a missing file as an empty buffer; the mutant returns an error instead. Add a test that opens a nonexistent file and checks that an empty buffer is created. Without this test, a user opening a new file could encounter an unexpected error.
