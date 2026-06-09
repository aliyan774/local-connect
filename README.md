# Local Connect

A full-stack home-services marketplace built as a hybrid PWA. The mobile app (Angular + Ionic) and admin web dashboard (same Angular project) share an Express/MongoDB backend.

## Stack

- **Frontend**: Angular 19 + Ionic 8 + Capacitor 6, served as a PWA
- **Backend**: Node.js + Express + Mongoose + MongoDB + JWT auth
- **API docs**: Swagger UI at `/api-docs`

## Repo layout

```
local-connect/
├── local-connect-frontend/   # Angular/Ionic app + admin dashboard
└── local-connect-backend/    # Express API
```

## Getting started

### Prerequisites
- Node.js 18+
- MongoDB running locally on `27017` (or set `MONGODB_URI` in `local-connect-backend/.env`)

### Backend
```bash
cd local-connect-backend
npm install
cp .env.example .env   # then edit with your Mongo URI + JWT secret
node seedData.js        # seeds admin + categories + services + sample bookings
npm start               # → http://localhost:3000
```

Default admin: `admin@gmail.com` / `admin123`

API docs: http://localhost:3000/api-docs

### Frontend
```bash
cd local-connect-frontend
npm install
npm start               # → http://localhost:4200
```

## Key routes

| URL | Description |
|---|---|
| `/login` | Auth (sign up / sign in) |
| `/tabs/tab1` | User home (dashboard) |
| `/tabs/tab2` | Browse categories |
| `/tabs/tab3` | My requests |
| `/tabs/tab4` | Profile |
| `/bookservice` | Booking form |
| `/live-chat` | Customer support chat (voice + attachments) |
| `/admin` | Admin web dashboard (requires admin role) |

## Features

- 13 service categories, 95+ services seeded
- Real bookings flow (create, list, view, cancel)
- Live customer-support chat with **voice messages + image/file attachments**
- Admin web app: users, categories, services, bookings (CRUD + status), chats (reply, voice/attach), role management
- PWA: offline service worker, installable
- JWT auth, Bearer interceptor, admin route guard
- Swagger/OpenAPI 3.0 docs
