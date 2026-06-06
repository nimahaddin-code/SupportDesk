# SupportDesk

SupportDesk is a customer support ticket operations dashboard built for modern support teams. It helps agents and managers track customer issues, assign ownership, prioritize urgent tickets, and document internal notes in one clean workflow.

This project is designed as a portfolio-ready full-stack application for remote developer applications.

## Features

- Landing page with SaaS-style product positioning
- Dashboard with ticket metrics and recent support queue
- Ticket management API
- Customer management API
- Agent management API
- Internal note creation API
- Prisma database schema with relational models
- PostgreSQL setup using Docker Compose
- Zod validation for API payloads
- Seed data for a realistic demo
- Responsive UI for desktop and mobile
- Mock authentication concept using a demo user

## Tech Stack

- Next.js
- React
- TypeScript
- Tailwind CSS
- Prisma
- PostgreSQL
- Zod
- Docker Compose
- npm

## Database Schema Overview

The app uses four main models:

- `Agent`: support team member who can own tickets and write notes
- `Customer`: customer profile connected to support tickets
- `Ticket`: support issue with status, priority, category, due date, customer, and assignee
- `TicketNote`: internal or customer-visible ticket notes

Enums included:

- `TicketStatus`: OPEN, IN_PROGRESS, WAITING_CUSTOMER, RESOLVED
- `TicketPriority`: LOW, MEDIUM, HIGH, URGENT
- `AgentRole`: ADMIN, SUPPORT_AGENT, QA

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Create environment file

```bash
cp .env.example .env
```

### 3. Start PostgreSQL

```bash
docker compose up -d
```

### 4. Run database migration

```bash
npm run prisma:migrate
```

### 5. Seed demo data

```bash
npm run prisma:seed
```

### 6. Start development server

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

## Demo Login

This project uses mock authentication positioning for portfolio/demo purposes.

```text
Email: demo@supportdesk.dev
Password: demo1234
```

## API Routes

```text
GET    /api/tickets
POST   /api/tickets
GET    /api/tickets/:id
PATCH  /api/tickets/:id
DELETE /api/tickets/:id

GET    /api/customers
POST   /api/customers

GET    /api/agents
POST   /api/agents

POST   /api/notes
```

## Folder Structure

```text
supportdesk/
├── app/
│   ├── api/
│   ├── dashboard/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
├── lib/
├── prisma/
├── docker-compose.yml
├── package.json
└── README.md
```

## GitHub Repository Description

Customer support ticket dashboard built with Next.js, TypeScript, Tailwind CSS, Prisma, PostgreSQL, and API Routes.

## First Commit Message

```text
Initial commit: add SupportDesk ticket operations dashboard
```

## Setup with GitHub Desktop

1. Download and unzip this project.
2. Open GitHub Desktop.
3. Click **File > Add Local Repository**.
4. Choose the `supportdesk` folder.
5. If prompted, create a new repository from the folder.
6. Commit with: `Initial commit: add SupportDesk ticket operations dashboard`.
7. Click **Publish repository**.
8. Choose **Public** visibility.
9. Pin the repo on your GitHub profile.

## Future Improvements

- Replace mock auth with NextAuth or Clerk
- Add role-based access control
- Add ticket search and advanced filtering
- Add SLA breach calculation
- Add customer-visible reply mode
- Add file attachments
- Add email notification integration
- Add charts for team performance and response time
