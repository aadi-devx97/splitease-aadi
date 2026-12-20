```markdown
# SplitEase — Group Expense Sharing App

SplitEase is a full-stack MERN application that helps users manage shared expenses within groups, track who paid, and calculate balances.

Week 3 introduces user authentication, JWT-based authorization, and private groups so each user can access only their own groups and expenses.

## 🚀 Live Demo

- Frontend: https://frontend-one-tau-83.vercel.app
- Backend: https://splitease-aadi.onrender.com

## ✨ Features

### Authentication
- User registration and login.
- Password hashing using bcryptjs.
- JWT-based authentication.
- Protected API routes.
- Automatic logout when authentication expires or fails.

### Group Management
- Create groups with 2–6 members.
- View your own groups.
- Delete groups and their associated expenses.
- Each group belongs to its creator.

### Expense Management
- Add expenses to groups.
- Select who paid for an expense.
- Edit and delete expenses.
- Calculate balances between group members.
- Only group members can be selected as payers.

### Security
- Passwords are never stored in plain text.
- JWT authentication middleware protects private routes.
- Users cannot access another user's groups or expenses.
- Backend validates incoming data.

## 🛠️ Tech Stack

### Frontend
- React
- Vite
- JavaScript
- CSS
- Fetch API

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT (jsonwebtoken)
- bcryptjs

## 📁 Project Structure

```text
SplitEase/
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   └── App.jsx
│   ├── .env.example
│   └── package.json
│
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── .env.example
│   ├── server.js
│   └── package.json
│
└── Readme.md
```

## Local Setup

### 1. Clone the repository

```bash
git clone https://github.com/aadi-devx97/splitease-aadi.git
cd splitease-aadi
```

### 2. Backend Setup

```bash
cd server
npm install
```

Create a `.env` file inside the `server` folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_long_random_secret
```

Start the backend:

```bash
npm run dev
```

The backend runs at:

`http://localhost:5000`

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
```

Create a `.env` file inside the `frontend` folder:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend:

```bash
npm run dev
```

## 🔐 API Endpoints

All group and expense endpoints require a valid JWT access token.

Send the token using:

```http
Authorization: Bearer YOUR_JWT_TOKEN
```

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Login |
| GET | `/api/auth/me` | Get current authenticated user |

### Groups

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/groups` | Get user's groups |
| POST | `/api/groups` | Create a group |
| DELETE | `/api/groups/:id` | Delete a group and its expenses |

### Expenses

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/groups/:id/expenses` | Get group expenses |
| POST | `/api/groups/:id/expenses` | Add an expense |
| PUT | `/api/groups/:id/expenses/:expenseId` | Update an expense |
| DELETE | `/api/groups/:id/expenses/:expenseId` | Delete an expense |

##  Environment Variables

| Variable | Description |
|---|---|
| `PORT` | Backend server port |
| `MONGO_URI` | MongoDB connection string |
| `JWT_SECRET` | Secret used to sign JWT tokens |
| `VITE_API_URL` | Frontend API base URL |

Never commit your actual `.env` files or expose your JWT secret.

Use the provided `.env.example` files as templates.

## 👨‍💻 Author

**Aadi Jain**

- GitHub: https://github.com/aadi-devx97
- LinkedIn: https://www.linkedin.com/in/aadi-jain-a043782b8/
- Portfolio: https://aadi-jain-portfolio.netlify.app/
```
