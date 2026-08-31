# TradeGrid Field-Ops ⚡

> **The Next-Generation Operating System for Trade Contractors & Fleet Operations**

TradeGrid Field-Ops is an enterprise multi-tenant SaaS platform and mobile application built for electrical, plumbing, HVAC, roofing, and mechanical trade contractors.

---

## 🏗️ System Architecture

```
Field-Ops/
├── backend/          # Laravel 11 + Inertia.js (React) Enterprise Web Platform
│   ├── app/          # Controllers, Models, Services & Multi-Tenant Policies
│   ├── database/     # Migrations (PostgreSQL), Seeders & Factories
│   ├── resources/    # Inertia React UI, Shadcn Components & Tailwind Styles
│   └── routes/       # Web, API & Channel Routing
│
└── mobile/           # React Native / Expo Technician Field Companion
    ├── src/
    │   ├── api/      # Axios Client & Live Backend Integrations
    │   ├── components# Custom Glassmorphism UI & Safe-Area Primitives
    │   ├── navigation# Role-Isolated Navigation Stacks
    │   └── screens/  # Dispatch, Timer, Van Inventory & Invoicing
    └── assets/       # Brand Assets & Vector Marks
```

---

## 🌟 Core Features

- **Multi-Tenant Organization Isolation**: Strict foreign key schema isolation per company organization.
- **Protected Technician Payroll**: Dedicated live labor/travel timer with zero part deduction penalties.
- **Real-Time Dispatch Board**: Interactive map and work order management for dispatchers.
- **Van Inventory & Stock Tracking**: Real-time parts deduction and automated invoice itemization.
- **Chapa Payment Gateway & Invoicing**: Automated digital invoices with customer sign-off.
- **Field Technician Mobile App**: Role-isolated companion for turn-by-turn routing, job timers, and materials scanner.

---

## 🚀 Live Production Deployment

- **Web Dashboard:** [https://tradegrid.misraklabs.com](https://tradegrid.misraklabs.com)
- **Database:** Supabase PostgreSQL 17.6 Session Pooler
- **Mobile Installer:** [https://tradegrid.misraklabs.com/downloads/tradegrid-fieldops.apk](https://tradegrid.misraklabs.com/downloads/tradegrid-fieldops.apk)

---

## 🛠️ Quick Start

### Backend (Web Platform)
```bash
cd backend
composer install
npm install
npm run build
php artisan serve
```

### Mobile App (React Native)
```bash
cd mobile
npm install
npx expo start
```

---

## 📄 License

Proprietary Software — All rights reserved.
