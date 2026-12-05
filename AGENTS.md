# minhhong-next

- **Project memory:** Stable Mem0 `project_id` is `minhhong-next` (see root `.mem0-project`).
- **Stack:** Next.js 16 (App Router), React 19, TypeScript strict, Prisma + PostgreSQL, Tailwind CSS v4.
- **Financial source of truth:** All customer order and partner ledger math belongs in `lib/financial-calculations.ts`. Follow fail-closed rules in `docs/financial-audit-gate.md` before any financial import or deployment. Keep user-facing validation errors in natural Vietnamese.
- **Verification commands:**
  - Unit tests: `npm run test:unit` (or targeted `node --import tsx --test tests/unit/<file>.test.ts`)
  - Typecheck: `npx tsc --noEmit --incremental false`
  - Lint / Build: `npm run lint`, `npm run build`
  - Financial audit: `npm run minhhong:audit`
- **Repo conventions:** Issue tracker, triage labels, and domain doc pointers live in `docs/agents/`. If relying on GitNexus graph data, confirm the index matches this worktree and `HEAD` first (`gitnexus status`).
- **External-write boundary:** Never deploy, run production migrations, mutate live Google Sheets, or write GitHub issues/PRs/refs without explicit current-thread approval.
