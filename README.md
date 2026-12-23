# TaskNest – Student Task Management System

## Project Overview

TaskNest is a Student Task Management System developed to help students organize their daily activities, manage assignments and track their progress.

The application allows users to create, view, update and delete tasks. It also provides task searching, filtering and sorting features.

## Technologies Used

**Frontend**
- React.js
- HTML
- CSS
- JavaScript
- Axios

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose

**Tools**
- Visual Studio Code
- Postman
- Git and GitHub

## Features

- Add new tasks.
- View all tasks.
- Edit existing tasks.
- Delete tasks.
- Set task priority as Low, Medium or High.
- Track task status as Pending, In Progress or Completed.
- Set due dates for tasks.
- Search tasks by title.
- Filter tasks by status and priority.
- Sort tasks by creation date and due date.
- View dashboard task statistics.

## Project Structure

```text
TaskNest/
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── src/
│   └── package.json
│
├── postman-collection/
└── README.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/darshinikcet/TaskNest.git
```

### 2. Open the project

```bash
cd TaskNest
```

### 3. Install backend dependencies

```bash
cd backend
npm install
```

### 4. Configure environment variables

Create a `.env` file inside the backend folder.

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/tasknest_db
```

Make sure MongoDB is running.

### 5. Start the backend

```bash
npm run dev
```

Backend URL: `http://localhost:5000`

### 6. Install frontend dependencies

Open another terminal.

```bash
cd frontend
npm install
```

### 7. Start the frontend

```bash
npm run dev
```

Open the local URL displayed in the terminal, usually `http://localhost:5173`.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | / | Check API |
| POST | /api/tasks | Create a task |
| GET | /api/tasks | Get all tasks |
| GET | /api/tasks/:id | Get a single task |
| PATCH | /api/tasks/:id | Update a task |
| DELETE | /api/tasks/:id | Delete a task |
| GET | /api/tasks/stats | Get task statistics |

## Database

TaskNest uses MongoDB to store task information.

Each task contains:
- Title
- Description
- Status
- Priority
- Due Date
- Created At
- Updated At

## Testing

The backend API endpoints are tested using Postman.

## Author

Developed as a student project using the MERN-related technologies React, Node.js, Express.js and MongoDB.