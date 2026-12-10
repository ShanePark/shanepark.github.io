# AGENTS.md

## Project

Shane Park's portfolio site and the landing, support, privacy and license pages for his iOS apps. Astro static site, deployed to GitHub Pages by `.github/workflows/deploy.yml` on every push to `main`.

- `npm run dev` for the local preview (port 4321), `npm run build` for the static site in `dist/`. The build is the project's check; there are no tests.
- Project data lives in `src/data/projects.ts`, app data in `src/data/apps.ts`. Clicking a project's icon on the home page shows it in the preview banner below. From the banner, a project with its own landing page (`links.page`) links to it; other projects with a public link (site, App Store, GitHub or package) link to `/projects/<id>.html`.
- Images go under `src/assets/projects/<id>/`. Light and dark captures of one view share a `pair` id so the page shows the one matching the theme.

## Constraints

- Never change these URLs; App Store Connect links to them: `/lulu/`, `/dalbitland/`, their `support.html`, `privacy.html` and `licenses.html`, and the `/dalbitland-support/*.html` redirects. `build.format: 'preserve'` keeps the `.html` names.
- Every visible string has English and Korean: use `<T en="…" ko="…" />`. Check both languages and both themes (light and dark).
- Do not list the `ps`, `mdblog` or `desktop` repositories.
- Do not show blog visitor numbers or other traffic statistics anywhere.

## Copy

- Keep the tone plain and factual. No greetings, self-praise, slogans or sentimental phrasing; no labels such as "Featured"; no notes that only explain an absence, such as "the source is private".
- Describe Shane as someone who builds software, without narrowing it to one role.
- Do not invent personal facts (names, family, employer) or motivations. Each visible project's `why` must come from the project's own README, docs, commit history or blog posts; ask when the sources say nothing.
- Tech stacks list the core technologies only, without version numbers; leave out ubiquitous ones such as TypeScript or Tailwind CSS.

## Language

- Write documentation, code comments and commit messages in English.
- Respond to the user in Korean.

## Implementation

- Resolve questions from the repository first. Ask the user when a remaining ambiguity materially affects scope, behavior, interfaces, or acceptance criteria; otherwise proceed and state your assumptions.
- Do what was asked at its intended scope; do not silently narrow or widen it. Fix the cause, not the symptom; if the cause lies outside the request, say so and ask before fixing it there.
- Keep the solution simple: no unrelated changes, speculative abstractions, or unnecessary dependencies. Mention other improvements instead of making them.
- Follow the repository's conventions, tooling, and commands. Comment only non-obvious invariants, constraints, or choices that look like mistakes; the reasons for a change go in the commit message.
- Check unfamiliar APIs against installed code or version-matched official documentation rather than guessing.
- Reproduce bugs before fixing them when practical. Add or update focused tests for changed behavior where the project has tests, and keep affected documentation accurate.

## Delegation and Parallel Work

- Keep the main agent free to respond to feedback and new issues at any time. Where subagents can run in the background, delegate long work (exploration, implementation, verification); run long commands in the background as well.
- Work directly when the task is short enough not to keep the user waiting, or needs context a brief cannot carry.
- Run independent work in parallel, including new requests as they arrive. Give each shared file, mutable resource, or cross-cutting contract one owner, and sequence work that would collide.
- Isolate large parallel work in its own Git worktree, cut from the current HEAD, when concurrent changes would break each other's builds or checks. Keep smaller work, and work that builds on or overlaps uncommitted changes, in the current working tree.
- Brief each delegated task to stand alone: scope, context, constraints, deliverables, how to verify, and what evidence to return.
- Send follow-up feedback to the agent that did the work, since it holds the context. If the direction changes mid-run, stop and re-brief it.
- Use the main agent's model for implementation, design, and other judgment-heavy work; the default subagent model suits search and routine checks.
- Only the main agent controls shared desktop or browser sessions; subagents may run isolated headless browser tests.
- Treat subagent reports as claims: review the actual diff and verification output before reporting completion.
- As a subagent: do not delegate further or merge into the user's branch, and return questions and decisions meant for the user to your caller.

## Verification and Completion

- Run the project's relevant checks, focused first, widening with risk and blast radius; where none cover the change, exercise it directly.
- Review the final diff against the request for correctness, regressions, and unnecessary changes. Fix confirmed in-scope issues, then re-run the affected checks.
- Do not weaken or bypass checks to make a change pass. Change what a test asserts only when the request changes that behavior, and say so.
- Report what changed, checks run and results, anything not verified and why, and remaining risks or assumptions. Do not present unrun checks as passed or call failures pre-existing without evidence.

## Git and Workspace Safety

- Check the working tree before starting and before Git writes; preserve pre-existing and concurrent work.
- Do Git writes (such as staging, committing, branching, pushing, merging) only when the user asks; read-only inspection is fine.
- Worktrees the main agent creates on its own are the exception: commit all work there without asking. One the user asked for, or the session started in, does not count.
- The main agent merges reviewed work into the branch the worktree was cut from, re-runs the affected checks, then removes the worktree and its branch. If the merge is refused or conflicts, abort any partial merge, keep the worktree, and report.
- Stage and commit only task-owned changes, by hunk in files with unrelated edits. Do not discard, overwrite, or stash unrelated changes unless asked.
- Follow the repository's commit format, and use the body for what the diff cannot show: why the change was made, what was decided, and what was ruled out. Record only reasons that actually came up; skip the body when the subject says it all.
- Ask before deleting data, deploying, or publishing.
- Clean up temporary files and processes you created, without disturbing existing sessions or services.

## Visual Work

- When the user is deciding on design, layout, or UI/UX, show each option (an image or a file they can open) instead of describing it, next to the current state when one exists.
- Match fidelity to the stakes: quick mockups or comparison images for direction; working implementations with screenshots when the choice depends on real content, states, or interaction.
- Compare fairly: same data, viewport, and state, varying only what is being decided. Label each option and give trade-offs and a recommendation.
- Keep variants unmerged until the user chooses, then merge the chosen one and remove the rest, including any worktrees and branches made for them.
- Verify UI changes by viewing the rendered result, not only by passing checks.
