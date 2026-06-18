# Store Rating Application 🌟

A premium, full-stack web application designed for users to discover and rate local stores. It features a complete role-based authentication system (Admin, Store Owner, User), dynamic interactive dashboards, robust API validation, and an enterprise-grade React frontend.

## 📸 Screenshots

*(Replace these placeholders with actual screenshots of your application)*
- `[Screenshot: User Dashboard showing Store Rating interface]`
- `[Screenshot: Store Owner Analytics Dashboard with Charts]`
- `[Screenshot: Admin User/Store Management Tables]`

## 🛠️ Tech Stack

| Component | Technology | Description |
|-----------|------------|-------------|
| **Frontend** | React + TypeScript + Vite | Lightning-fast modern frontend |
| **Styling** | Tailwind CSS v4 | Utility-first CSS framework |
| **Animations** | Framer Motion | Fluid spring-based physics animations |
| **Backend** | Node.js + Express | Highly scalable RESTful API |
| **Database** | PostgreSQL 16 | Relational database management |
| **ORM** | Sequelize | Promise-based Node.js ORM |
| **Security** | JWT + bcryptjs | Secure authentication & hashing |

## 📋 Prerequisites

- **Node.js**: v18.x or higher
- **PostgreSQL**: v14.x or higher
- **NPM**: v8.x or higher

## 🚀 Step-by-Step Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/pratik-codeX/store-rating-app.git
   cd store-rating-app
   ```

2. **Install all dependencies**
   ```bash
   npm run install:all
   ```

3. **Configure the Environment**
   - Navigate to `backend/` and copy the example environment file:
   ```bash
   cd backend
   cp .env.example .env
   ```
   - Update the `.env` file with your specific PostgreSQL credentials and generate a strong `JWT_SECRET`.

4. **Initialize Database & Seed Data**
   ```bash
   # This will synchronize the schema and inject default users
   npx ts-node src/init-db.ts
   ```

5. **Run the Application**
   - Start the backend API:
   ```bash
   npm run dev:backend
   ```
   - Start the frontend React app (in a new terminal):
   ```bash
   npm run dev:frontend
   ```

## 🔐 Default Test Credentials

Upon running the `init-db.ts` script, the following accounts are automatically seeded:

| Role | Email | Password | Access Level |
|------|-------|----------|--------------|
| **Admin** | `admin@admin.com` | `Admin@123` | Full system access, User/Store provisioning |
| **Store Owner** | `owner@owner.com` | `Owner@123` | View owned stores, rating breakdown charts |
| **User** | `user@user.com` | `User@123` | Discover stores, submit and edit ratings |

## 🔌 API Endpoints

| Method | Endpoint | Auth Required | Description |
|--------|----------|---------------|-------------|
| **GET** | `/api/health` | No | System health check |
| **POST**| `/api/auth/register` | No | Register a new normal user |
| **POST**| `/api/auth/login` | No | Authenticate and receive JWT |
| **POST**| `/api/auth/change-password` | Yes | Update account password |
| **GET** | `/api/admin/dashboard` | Admin | Get high-level system statistics |
| **POST**| `/api/admin/users` | Admin | Create a user (any role) |
| **GET** | `/api/admin/users` | Admin | Fetch all users (filterable, sortable) |
| **POST**| `/api/admin/stores` | Admin | Register a new store & link owner |
| **GET** | `/api/admin/stores` | Admin | Fetch all stores (filterable, sortable) |
| **GET** | `/api/stores` | User | Fetch all stores with user's specific rating |
| **POST**| `/api/stores/rate` | User | Submit a new 1-5 star rating |
| **PUT** | `/api/stores/rate/:storeId`| User | Update an existing rating |
| **GET** | `/api/store-owner/dashboard`| Owner | Fetch analytics and rating distributions |

## 🛡️ Validation Rules Summary

- **Email**: Must be a valid email format (`user@example.com`).
- **Passwords**: Minimum 8 characters, must contain at least 1 uppercase letter, and 1 special character (`!@#$%^&*`).
- **Names**: 20-60 character limit. Addresses up to 400 characters.
- **Ratings**: Must be an integer exactly between `1` and `5`.
- **API Responses**: All validation failures strictly return HTTP `422 Unprocessable Entity` in the exact shape: `{ success: false, errors: [{ field: "name", message: "Error detail" }] }`.

## 📁 Folder Structure

```text
store-rating-app/
├── backend/
│   ├── src/
│   │   ├── config/       # DB initialization & sequelize instance
│   │   ├── controllers/  # API request handlers
│   │   ├── middleware/   # JWT verification, Role gates, Error mapping
│   │   ├── models/       # Sequelize definitions (User, Store, Rating)
│   │   ├── routes/       # Express route mapping
│   │   ├── index.ts      # Server bootstrap & global CORS
│   │   └── init-db.ts    # Seed script
│   └── test-all.sh       # Bash automated testing suite
├── frontend/
│   ├── src/
│   │   ├── components/   # Reusable UI elements (Buttons, Modals, Tables)
│   │   ├── context/      # React Context (AuthContext)
│   │   ├── layouts/      # Dashboard and navigational wrappers
│   │   ├── pages/        # Route components (Admin, Owner, User views)
│   │   ├── services/     # Axios API instances & interceptors
│   │   └── main.tsx      # React entrypoint & Global Toaster
│   ├── index.css         # Tailwind directives & CSS variable tokens
│   └── tailwind.config.js# Custom brand coloring and extensions
├── package.json          # Monorepo shortcuts
└── README.md
```
# RateStore
