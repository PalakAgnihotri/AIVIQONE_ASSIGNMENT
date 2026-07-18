# Secure Authentication & Dashboard Portal (AIVIQONE Assignment)

A premium, full-stack authentication system built with a responsive React frontend and a robust Node.js/Express backend, integrated with PostgreSQL using Prisma ORM.

The portal features a sleek, glassmorphic **Black and Crimson-Red Obsidian theme** with custom typography, glowing UI elements, form validation, JWT route protection, and dynamic user details visualization.

---

## 🚀 Tech Stack

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database ORM**: Prisma ORM (connecting to PostgreSQL)
- **Security**: JWT (JSON Web Tokens) for authentication, `bcrypt` for secure password hashing.

### Frontend
- **Framework**: React.js (Vite compiler)
- **Routing**: React Router DOM (v7)
- **Alerts**: React Toastify (configured for customized dark themes)
- **HTTP Client**: Axios (configured with request interceptors to auto-attach authorization headers)
- **Typography**: Google Fonts ("Outfit" family)

---

## ✨ Features

1. **User Registration**
   - Inputs: Full Name, Email, and Password.
   - Encrypts password using `bcrypt` before storing.
   - Client-side validation (checks for email pattern and password length).
   - Server-side email uniqueness check.

2. **User Login**
   - Authenticates credentials against the database.
   - Generates and signs a secure JWT session token.
   - Redirects to the Dashboard upon successful authorization and saves the token to `localStorage`.

3. **Secure Dashboard**
   - Displays a custom-welcoming user experience.
   - Dynamic profile initials avatar with glowing animations.
   - Dynamic user info (fullName, email) fetched from the secure `/api/auth/profile` endpoint.
   - Status tracking counters (e.g., active database provider, auth engine type, session state).

4. **Route Security & Session Management**
   - Unauthenticated navigation attempts to `/dashboard` are immediately caught by `<ProtectedRoute />` and redirected to `/login`.
   - Log Out button terminates the session, clears `localStorage` cookies, and redirects the user back to the login screen.

---

## 📁 Project Structure

```text
AIVIQONE/
├── backend/
│   ├── prisma/
│   │   └── schema.prisma        # Database model mapping (User)
│   ├── src/
│   │   ├── config/
│   │   │   └── prisma.js        # Prisma client initialization instance
│   │   ├── controllers/
│   │   │   └── auth.controller.js # Login, Registration, & Profile controllers
│   │   ├── middleware/
│   │   │   └── auth.middleware.js # JWT verification gatekeeper
│   │   ├── routes/
│   │   │   └── auth.routes.js   # Express routes mapping
│   │   ├── utils/
│   │   │   └── generateToken.js # JWT signing helper
│   │   ├── app.js               # Express application settings
│   │   └── server.js            # Node listener entry point
│   ├── .env                     # Database URL & secret key
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   └── ProtectedRoute.jsx # Route-guard wrapper component
│   │   ├── pages/
│   │   │   ├── Login.jsx        # Glassmorphic Login card
│   │   │   ├── Register.jsx     # Glassmorphic Registration form
│   │   │   └── Dashboard.jsx    # Interactive User profile metrics
│   │   ├── services/
│   │   │   └── api.js           # Axios request routing instance
│   │   ├── App.jsx              # Routing configurations
│   │   ├── index.css            # Dark Obsidian & Crimson design system stylesheet
│   │   └── main.jsx             # React client entry point
│   ├── index.html               # Main HTML setup & Outfit typography load
│   └── package.json
└── README.md
```

---

## 🛠️ Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) installed on your machine.
- A running [PostgreSQL](https://www.postgresql.org/) database.

### 1. Clone & Set Up Backend
1. Navigate into the backend directory:
   ```bash
   cd backend
   ```
2. Install the backend dependencies:
   ```bash
   npm install
   ```
3. Configure environment variables in `backend/.env` file:
   ```env
   PORT=5000
   DATABASE_URL="postgresql://username:password@localhost:5432/your_database_name?schema=public"
   JWT_SECRET="your_jwt_signing_secret"
   ```
4. Sync the schema and generate the Prisma Client:
   ```bash
   npx prisma db push
   ```
5. Start the development server:
   ```bash
   npm run dev
   ```
   *The API will be available at `http://localhost:5000`.*

### 2. Set Up Frontend
1. Navigate into the frontend directory:
   ```bash
   cd ../frontend
   ```
2. Install the frontend dependencies:
   ```bash
   npm install
   ```
3. Start the Vite development build server:
   ```bash
   npm run dev
   ```
   *The portal will open in your browser at `http://localhost:5173`.*
