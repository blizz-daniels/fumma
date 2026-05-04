# FUMMA Staff Coop - Platform Skeleton

This repository contains a starter monorepo structure for a cooperative platform with:
- Membership registration and management
- Savings and loan workflows
- Financial reporting foundation
- Notification queue workers
- Member and admin dashboard placeholders

## Structure

- `apps/web`: Next.js app (member portal + admin UI + API route placeholders)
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

5. Start web app
```bash
npm run dev:web
```

6. Start worker (separate terminal)
```bash
npm run dev:worker
```

## Next Implementation Steps

1. Add authentication and role-based access control.
2. Implement member registration + approval workflow.
3. Implement savings ledger and transaction posting.
4. Build loan engine (interest calculation + repayment schedules).
5. Implement financial reports (trial balance, P&L, balance sheet).
6. Integrate SMS/email providers and payroll upload reconciliation.
