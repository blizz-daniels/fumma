# FUMMA Staff Coop - Platform Skeleton

This repository contains a starter monorepo structure for a cooperative platform with:
- Membership registration and management
- Savings and loan workflows
- Financial reporting foundation
- Notification queue workers
- Auth + role-based access control (RBAC) skeleton

## Structure

- `apps/web`: Next.js app (member portal + admin UI + API routes + auth)
- `apps/worker`: BullMQ background jobs (notifications, repayment schedules)
- `packages/database`: Prisma schema and DB tooling for PostgreSQL
- `packages/shared`: Shared types/constants

## Quick Start

1. Install dependencies
```bash
npm install
```

2. Start infrastructure
```bash
docker compose up -d
```

3. Copy env file
```bash
cp .env.example .env
```

4. Generate Prisma client and run migration
```bash
npm run db:generate
npm run db:migrate
```

5. Seed demo auth users
```bash
npm run db:seed
```

6. Start web app
```bash
npm run dev:web
```

7. Start worker (separate terminal)
```bash
npm run dev:worker
```

## Auth + RBAC Routes

- `/dashboard`: MEMBER, FINANCE_OFFICER, ADMIN
- `/finance`: FINANCE_OFFICER, ADMIN
- `/admin`: ADMIN only
- `/login`: custom credentials sign-in page
- `/unauthorized`: role access denied page

## Demo Accounts (seeded)

- `admin@fumma.local` / `ChangeMe123!` (ADMIN)
- `finance@fumma.local` / `ChangeMe123!` (FINANCE_OFFICER)
- `member@fumma.local` / `ChangeMe123!` (MEMBER)

## Next Implementation Steps

1. Build member registration + approval workflow.
2. Implement savings ledger and transaction posting.
3. Build loan engine (interest calculation + repayment schedules).
4. Implement financial reports (trial balance, P&L, balance sheet).
5. Integrate SMS/email providers and payroll upload reconciliation.
6. Add audit log viewer and security hardening (password reset, lockout, MFA-ready hooks).
