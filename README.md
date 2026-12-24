# SplitEase — Group Expense Sharing App

SplitEase is a full-stack MERN application that helps people manage shared group expenses, track individual contributions, calculate balances, and settle payments fairly.

## Live Application

- **Frontend:** https://frontend-one-tau-83.vercel.app
- **Backend API:** https://splitease-aadi.onrender.com
- **Backend Health Check:** https://splitease-aadi.onrender.com/api/health
- **GitHub Repository:** https://github.com/aadi-devx97/splitease-aadi

## Features

### Authentication and Security
- User registration and login.
- Password hashing with bcryptjs.
- JWT-based authentication.
- Protected API routes.
- Automatic logout when authentication fails.
- User-specific private groups and expenses.

### Group Management
- Create groups with 2–6 members.
- View and manage personal groups.
- Delete groups and their associated expenses.
- Group ownership verification.

### Expense Management
- Add, edit and delete expenses.
- Select the member who paid for an expense.
- Track total group spending.
- Calculate individual balances.
- Validate expense payers against group membership.

### Settlement System — Week 4
- Automatically calculate each member's fair share.
- Identify members who owe money and members who should receive money.
- Generate optimized who-pays-whom suggestions.
- Handle currency rounding using integer paise calculations.
- Display individual balances and suggested payments.
- Automatically refresh settlements when expenses change.

## Technology Stack

**Frontend**
- React
- Vite
- JavaScript
- CSS
- Fetch API

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Tokens
- bcryptjs

**Testing and Deployment**
- Node.js built-in test runner
- ESLint
- Vercel — Frontend hosting
- Render — Backend hosting
- MongoDB Atlas — Database

## 📁 Project Structure

```text
splitease-aadi/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── styles/
│   │   └── utils/
│   ├── .env.example
│   └── package.json
│
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── tests/
│   ├── utils/
│   ├── .env.example
│   ├── server.js
│   └── package.json
│
└── README.md
```

## Local Installation and Setup

### Prerequisites
- Node.js and npm
- MongoDB Atlas account or local MongoDB instance
- Git

### 1. Clone the repository

```bash
git clone https://github.com/aadi-devx97/splitease-aadi.git
cd splitease-aadi
```

### 2. Configure the backend

```bash
cd server
npm install
```

Create a `.env` file inside the `server` directory:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_random_secret_of_at_least_32_characters
CLIENT_URL=http://localhost:5173
```

Start the backend:

```bash
npm run dev
```

The backend runs at `http://localhost:5000`.

### 3. Configure the frontend

Open a second terminal:

```bash
cd frontend
npm install
```

Create a `.env` file inside the `frontend` directory:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend:

```bash
npm run dev
```

The frontend runs at `http://localhost:5173`.

## Automated Tests

The backend uses Node.js's built-in test runner.

Run the tests from the `server` directory:

```bash
npm test
```

The settlement tests cover:

1. Three members with different contributions.
2. Four members with different contributions.
3. Equal contributions from every member.
4. Groups with no expenses.
5. Maximum settlement payment count.
6. Currency rounding and remainder handling.

## API Documentation

All group, expense and settlement endpoints require JWT authentication.

Include the following header:

```http
Authorization: Bearer YOUR_JWT_TOKEN
```

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a user |
| POST | `/api/auth/login` | Log in |
| GET | `/api/auth/me` | Get current user |

### Groups

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/groups` | Get user's groups |
| POST | `/api/groups` | Create a group |
| DELETE | `/api/groups/:id` | Delete a group |

### Expenses

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/groups/:groupId/expenses` | Get group expenses |
| POST | `/api/groups/:groupId/expenses` | Add an expense |
| PUT | `/api/groups/:groupId/expenses/:expenseId` | Update an expense |
| DELETE | `/api/groups/:groupId/expenses/:expenseId` | Delete an expense |

### Settlements

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/groups/:groupId/settlements` | Calculate group settlements |

The settlement endpoint returns:
- Total group expenses.
- Share per person.
- Individual balances.
- Suggested payments.
- Whether the group is settled.

### Health Check

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | Check backend availability |

## Environment Variables

### Backend

| Variable | Purpose |
|---|---|
| `PORT` | Backend server port |
| `MONGO_URI` | MongoDB connection string |
| `JWT_SECRET` | JWT signing secret |
| `CLIENT_URL` | Allowed frontend origin(s), comma-separated if needed |

### Frontend

| Variable | Purpose |
|---|---|
| `VITE_API_URL` | Backend API base URL |

Never commit actual `.env` files or expose database credentials and JWT secrets.

## Deployment

- Frontend hosted on Vercel.
- Backend hosted on Render.
- Database hosted on MongoDB Atlas.
- CORS configured to allow the intended frontend origin.

**Render free-tier note:** The backend may spin down after periods of inactivity. The first request after inactivity can take longer while the service wakes up.

## Author

**Aadi Jain**

- GitHub: https://github.com/aadi-devx97
- LinkedIn: https://www.linkedin.com/in/aadi-jain-a043782b8/
- Portfolio: https://aadi-jain-portfolio.netlify.app/