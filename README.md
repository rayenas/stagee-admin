# Stagee Admin • Delivery System Dashboard

[![Next.js](https://img.shields.io/badge/Next.js-15-black?logo=nextdotjs)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-61dafb?logo=react&logoColor=white)](https://react.dev/)
[![Node.js](https://img.shields.io/badge/Node.js-%E2%89%A518-brightgreen?logo=node.js)](https://nodejs.org/)
[![npm](https://img.shields.io/badge/npm-%E2%89%A910-red?logo=npm)](https://www.npmjs.com/)

A modern admin panel for a delivery system built with Next.js (App Router). It manages users (CRUD), shows rich user cards, provides search/sort, and includes a live map that visualizes user locations in real time. This UI connects to a Node.js backend (hosted in a separate repository).

- GitHub repository: https://github.com/rayenas/stagee-admin

## Table of Contents

- Overview
- Features
- Screenshots
- Tech Stack
- Getting Started
  - Prerequisites
  - Installation
  - Running Locally
- Project Structure
- API and Data Flow
- Available Scripts
- License

---

## Overview

This admin app is focused on user management and operational visibility:

- Clean, responsive UI with a professional dashboard shell
- User list with rich cards (initials, name, email, ID, last location, “Updated X ago”)
- Search and sorting for quick filtering
- Create, edit, and delete users
- Live Map to see users’ latest known locations (client-side polling)
- Friendly loading and error states

## Features

- Users
  - List, search, and sort by name or last updated
  - View user detail with last known location and quick map link
  - Create, edit, and delete users
  - Copy email, open location in Google Maps
- Live Map
  - Real-time visualization of all users with locations
  - Adjustable polling interval and “live updates” toggle
- UX
  - Polished, responsive layout
  - Skeleton loaders and error boundaries

## Screenshots

(Add your screenshots under /docs and update the paths below.)

- Dashboard: ![Dashboard](docs/screenshot-dashboard.png)
- Users List: ![Users List](docs/screenshot-users.png)
- Live Map: ![Live Map](docs/screenshot-map.png)

## Tech Stack

- Next.js (App Router)
- React
- Tailwind CSS (utility-first styling)
- Leaflet + React Leaflet (maps)
- Node.js backend (separate service) exposed via HTTP API

## Getting Started

### Prerequisites

- Node.js 18+ (recommended 18 LTS or newer)
- npm (comes with Node.js)

### Installation

1) Clone the repository:
```bash
git clone https://github.com/rayenas/stagee-admin.git
```

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.js`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
