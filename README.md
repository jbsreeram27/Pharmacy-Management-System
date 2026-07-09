# Pharmacy Management System

A full-stack Pharmacy Management System.

- **Frontend:** Next.js 14 (React, TypeScript, Tailwind CSS)
- **Backend:** Java 17 + Spring Boot 3 (REST API, JPA/Hibernate)
- **Database:** PostgreSQL 16
- **Everything runs in Docker** — no need to install Java, Node, or Postgres on your machine.

## Features

- 📊 **Dashboard** — total medicines, low-stock alerts, expiring-soon alerts, sales & revenue.
- 💊 **Medicines** — full CRUD inventory with category, manufacturer, batch, price, quantity, expiry, supplier.
- 🏢 **Suppliers** — full CRUD supplier directory.
- 🧾 **Sales / Billing** — build a cart, stock is validated and decremented atomically, sales history is recorded.

## Architecture

```
Browser ──> Next.js (localhost:3000) ──> Spring Boot REST API (localhost:8080) ──> PostgreSQL
```

## Prerequisites

- **Docker Desktop** (already installed and running).

That's it. You do NOT need Java, Node.js, or Maven installed locally.

## Run

From the `D:\PharmacyManagementSystem` folder:

```bash
docker compose up --build
```

First build takes a few minutes (downloads Maven & npm dependencies). When it's up:

- Frontend UI:  http://localhost:3000
- Backend API:  http://localhost:8080/api/medicines
- Postgres:     localhost:5432  (db/user/pass: `pharmacy`)

The database is seeded with sample suppliers and medicines on first launch.

To stop:

```bash
docker compose down
```

To wipe the database and start fresh:

```bash
docker compose down -v
```

## REST API

| Method | Endpoint                 | Description                         |
|--------|--------------------------|-------------------------------------|
| GET    | `/api/dashboard/stats`   | Dashboard summary statistics        |
| GET    | `/api/medicines`         | List medicines                      |
| POST   | `/api/medicines`         | Create medicine                     |
| PUT    | `/api/medicines/{id}`    | Update medicine                     |
| DELETE | `/api/medicines/{id}`    | Delete medicine                     |
| GET    | `/api/suppliers`         | List suppliers                      |
| POST   | `/api/suppliers`         | Create supplier                     |
| PUT    | `/api/suppliers/{id}`    | Update supplier                     |
| DELETE | `/api/suppliers/{id}`    | Delete supplier                     |
| GET    | `/api/sales`             | List sales (newest first)           |
| POST   | `/api/sales`             | Create sale (validates/decrements stock) |

### Example: create a sale

```json
POST /api/sales
{
  "customerName": "John Doe",
  "items": [
    { "medicineId": 1, "quantity": 2 },
    { "medicineId": 3, "quantity": 1 }
  ]
}
```

## Project structure

```
PharmacyManagementSystem/
├── docker-compose.yml
├── backend/                 # Spring Boot API
│   ├── Dockerfile
│   ├── pom.xml
│   └── src/main/java/com/pharmacy/
│       ├── controller/      # REST endpoints
│       ├── service/         # Business logic (sales/stock)
│       ├── model/           # JPA entities
│       ├── repository/      # Spring Data repositories
│       ├── dto/             # Request/response objects
│       ├── exception/       # Error handling
│       └── config/          # CORS + data seeding
└── frontend/                # Next.js app
    ├── Dockerfile
    ├── package.json
    ├── app/                 # Pages (dashboard, medicines, suppliers, sales)
    ├── components/          # Sidebar
    └── lib/                 # API client + types
```

## Development notes

- CORS on the backend allows `http://localhost:3000` (see `application.yml`).
- The frontend reads the backend URL from `NEXT_PUBLIC_API_URL` (defaults to `http://localhost:8080/api`).
- Schema is auto-created by Hibernate (`ddl-auto: update`).
