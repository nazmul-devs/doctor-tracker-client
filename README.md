# Doctor-Patient Portal — Web

An admin dashboard for managing doctors and patients. It provides secure login, doctor and patient management, searchable data tables, pagination, and dashboard analytics. The frontend is built with Next.js, TypeScript, Tailwind CSS, TanStack Query, TanStack Table, React Hook Form, Zod, and Recharts.

## Tech Stack

* Next.js (App Router)
* TypeScript
* Tailwind CSS
* TanStack Query
* TanStack Table
* React Hook Form + Zod
* Recharts
* REST API

---

## Setup

### 1. Clone the project

```bash
git clone https://github.com/nazmul-devs/doctor-tracker-client.git
cd doctor-tracker-client
```

### 2. Install dependencies

```bash
npm install
```

### 3. Create environment file

```bash
cp .env.example .env.local
```

`.env.example`:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api/v1
```

Make sure the backend API is running at this URL.

### 4. Start the frontend

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

### Default Admin

```text
Email: admin@portal.com
Password: Admin@12345
```

---

# System Architecture

The frontend communicates with the backend through a REST API.

```text
User
  ↓
Next.js UI
  ↓
TanStack Query
  ↓
API Client
  ↓
REST API
  ↓
MongoDB
```

For protected pages:

```text
Login
  ↓
JWT Cookie
  ↓
Middleware
  ↓
Protected Pages
```

Doctors and patients use server-side search, filtering, and pagination.

---

# Technical Decisions

## TanStack Query for Server State

We use TanStack Query instead of Redux for API data.

It handles:

* API requests
* Caching
* Loading states
* Errors
* Refetching
* Mutations

This keeps the application simple because server data stays with TanStack Query instead of being duplicated in global state.

## Server-Side Search and Pagination

Doctors and patients are searched and paginated by the backend.

```text
Search
  ↓
API Request
  ↓
Database
  ↓
Paginated Result
  ↓
Table
```

This is better for larger datasets because the browser does not need to load every doctor or patient at once.

---

# Project Structure

```text
app/             # Pages and routes
components/      # Reusable UI components
hooks/           # TanStack Query hooks
lib/api/         # API client
lib/validators/  # Zod schemas
providers/       # App providers
types/           # TypeScript types
```

---

# Visual Evidence

Add screenshots here:

### Desktop

![Login Desktop](./public/screenshots/login-desktop.png)

![Dashboard](./public/screenshots/dashboard-desktop.png)

![Doctors](./public/screenshots/doctors-desktop.png)

### Mobile

![Dashboard Mobile](./public/screenshots/dashboard-mobile.png)

![Login Mobile](./public/screenshots/login-mobile.png)

---

# Scripts

```bash
npm run dev      
npm run build    
npm start        
npm run lint     
```

---

# Environment Variables

| Variable              | Description     |
| --------------------- | --------------- |
| `NEXT_PUBLIC_API_URL` | Backend API URL |

Example:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api/v1
```
