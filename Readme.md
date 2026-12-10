# SplitEase

SplitEase is a full-stack expense-sharing application built using the MERN stack. It helps users manage group members, record shared expenses, and calculate how much each member has spent and owes.

## Features

- Add and remove group members
- Record expenses with descriptions, amounts, and payer details
- View the complete expense history
- Delete recorded expenses
- Calculate total group spending
- Calculate equal expense shares
- Track individual balances
- Persistent data storage using MongoDB
- REST API integration between React and Express
- Loading states and error handling

## Tech Stack

### Frontend
- React
- Vite
- JavaScript
- CSS
- Fetch API

### Backend
- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- REST API

## Project Structure

```text
SplitEase/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── styles/
│   │   └── utils/
│   └── package.json
│
├── Server/
│   ├── config/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── .env.example
│   ├── package.json
│   └── server.js
│
└── Readme.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/aadi-devx97/splitease-aadi.git
cd splitease-aadi
```

### 2. Configure the backend

```bash
cd Server
npm install
```

Create a `.env` file inside the Server directory using `.env.example` as a reference.

Add your MongoDB Atlas connection string:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

### 3. Start the backend

```bash
npm run dev
```

The backend runs at:

`http://localhost:5000`

Health check:

`http://localhost:5000/api/health`

### 4. Start the frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL provided by Vite.

## API Endpoints

### People

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/people` | Get all members |
| POST | `/api/people` | Add a member |
| DELETE | `/api/people/:id` | Remove a member |

### Expenses

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/expenses` | Get all expenses |
| POST | `/api/expenses` | Add an expense |
| PUT | `/api/expenses/:id` | Update an expense |
| DELETE | `/api/expenses/:id` | Delete an expense |

## Environment Variables

| Variable | Description |
|---|---|
| `PORT` | Backend server port |
| `MONGO_URI` | MongoDB Atlas connection string |
| `VITE_API_URL` | Frontend API base URL (optional; defaults to localhost) |

Never commit your actual `.env` file or database credentials.

## Author

Developed by **Aadi Jain**

GitHub: https://github.com/aadi-devx97
