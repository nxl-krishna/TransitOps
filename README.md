# 🚛 TransitOps - Fleet & Logistics Management System

**TransitOps** is a modern, enterprise-grade Fleet and Logistics Management application built using **React 19**, **Vite**, **TypeScript**, and **Redux Toolkit**, backed by **Supabase** for relational logistics data and **Firebase** for Authentication. It offers a comprehensive dashboard and management tools for dispatchers, fleet managers, and operators to efficiently run logistics workflows.

---

## 🚀 Key Features

*   **📊 Dynamic Dashboard**: A real-time command center summarizing active trips, fleet utilization, urgent maintenance issues, operational costs, and overall logistics KPIs.
*   **🚚 Vehicle Registry**: Complete inventory management for tracking vehicle makes, models, license plates, load capacities, status (`available`, `on-trip`, `in-shop`), and odometer readings.
*   **👥 Driver Profiles**: Management of driver rosters, licensing, contact info, duty status (`available`, `on-trip`, `off-duty`), and safety scorecard metrics.
*   **🛣️ Trip Dispatcher**: Scheduling tool to assign vehicles and drivers to active delivery routes. Plan destinations, track cargo specs, manage trip status (`active`, `completed`, `cancelled`), and record revenues.
*   **🔧 Maintenance Logger**: Preventive, repair, and inspection tracking with status indicators (`pending`, `in-progress`, `completed`) and detailed cost tracking to optimize vehicle uptime.
*   **⛽ Fuel & Expense Tracker**: Streamlined logging of fuel details (liters filled, cost-per-liter, odometer) and other operational expenses (tolls, insurance, parking) to monitor fleet cost efficiency.
*   **📈 Manager Analytics**: Dynamic charts displaying vehicle utilization, category-wise expenditure breakdowns, revenue-versus-cost comparisons, and multi-parameter filters.

---

## 🛠️ Technology Stack

*   **Frontend**: [React 19](https://react.dev/), [TypeScript](https://www.typescriptlang.org/), [React Router v7](https://reactrouter.com/)
*   **State Management**: [Redux Toolkit](https://redux-toolkit.js.org/) (Slices: Auth, Vehicles, Drivers, Trips, Maintenance, Expenses, Fuel Logs)
*   **UI Library**: [Material-UI (MUI v7)](https://mui.com/)
*   **Backend Services**:
    *   **Supabase** (PostgreSQL database for core entities)
    *   **Firebase** (Authentication & Firestore role configuration)
*   **Build Tool**: [Vite](https://vitejs.dev/)

---

## 📁 Project Structure

```text
TransitOps/
├── public/                 # Static assets
├── src/
│   ├── components/         # Reusable components
│   │   ├── auth/           # Login & ProtectedRoute components
│   │   ├── common/         # Form inputs, tables, loading states
│   │   ├── dashboard/      # Overview cards & metrics
│   │   ├── layout/         # Navigation & sidebar layouts
│   │   └── [feature]/      # Feature-specific modals and lists
│   ├── pages/              # Main view screens (Dashboard, Vehicles, etc.)
│   ├── services/           # API clients (Firebase, Supabase)
│   ├── store/              # Redux store config & slice definitions
│   ├── types/              # TypeScript interfaces for entities
│   ├── utils/              # Helper functions (dates, formatters)
│   ├── theme.ts            # MUI custom theme configurations
│   ├── App.tsx             # Route declarations and Providers
│   └── main.tsx            # Application entrypoint
├── supabase-schema.sql     # Database initialization script
├── tsconfig.json           # TypeScript configuration
├── vite.config.ts          # Vite bundler configuration
└── .env.example            # Environment template configuration
```

---

## 🗄️ Database Setup (Supabase)

To initialize the database, execute the SQL script in `supabase-schema.sql` using your Supabase SQL Editor. This sets up the following schema:

*   **`vehicles`**: Tracks vehicle details, odometer records, notes, and statuses.
*   **`drivers`**: Manages driver records, license numbers/expiry, and safety scores.
*   **`trips`**: Logs origin, destination, cargo, departure/arrival times, revenue, and links drivers to vehicles.
*   **`maintenance`**: Records vehicle maintenance logs, types, descriptions, status, and costs.
*   **`fuel_logs`**: Tracks refueling metrics (liters, total cost, odometer) for efficiency analysis.
*   **`expenses`**: Logs miscellaneous operational costs (insurance, tolls, parking, etc.) categorized by type.

---

## ⚙️ Environment Configuration

Create a `.env` file in the root directory based on the `.env.example` template:

```env
# Firebase Configuration
VITE_FIREBASE_API_KEY=your_firebase_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id

# Supabase Configuration
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

---

## 🏃‍♂️ Getting Started

### 1. Install Dependencies
```bash
npm install
```

### 2. Run Local Development Server
```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser.

### 3. Production Build
```bash
npm run build
```
The production bundle will be generated in the `dist/` directory.

### 4. Local Build Preview
```bash
npm run preview
```
Previews the locally generated production build.

---

## 🔐 Authentication & Roles

*   Authentication is powered by **Firebase Auth**.
*   Routing uses role-based access controls via protected routes.
*   For access to the **Analytics Dashboard**, users must have the role `manager` in Firestore/their user profile custom claims.
