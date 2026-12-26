# TaskNest – Student Task Management System

## Project Overview

TaskNest is a simple and user-friendly task management application developed to help students organize their daily tasks, manage priorities, and track their progress.

Users can create, view, update, and delete tasks. They can also organize tasks based on their status, priority, and due date.

## Live Demo

- **Frontend:** https://tasknest-frontend-drbr.onrender.com
- **Backend API:** https://tasknest-backend-jfmn.onrender.com

## Technologies Used

### Frontend
- React.js
- JavaScript
- HTML
- CSS
- Axios

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose

### Tools
- Visual Studio Code
- MongoDB Atlas
- Postman
- Git and GitHub
- Render

## Features

- Add new tasks.
- View all tasks.
- Edit existing tasks.
- Delete tasks.
- Set task priorities: Low, Medium, and High.
- Track task status: Pending, In Progress, and Completed.
- Set due dates for tasks.
- Search and filter tasks.
- View task statistics.
- Responsive and user-friendly dashboard.

## Project Structure

```text
TaskNest/
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── .env.example
│   ├── package.json
│   └── server.js
│
├── frontend/
│   ├── src/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── App.css
│   ├── package.json
│   └── index.html
│
├── postman-collection/
│
└── README.md
```

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Welcome message |
| POST | `/api/tasks` | Create a task |
| GET | `/api/tasks` | Get all tasks |
| GET | `/api/tasks/:id` | Get a single task |
| PATCH | `/api/tasks/:id` | Update a task |
| DELETE | `/api/tasks/:id` | Delete a task |
| GET | `/api/tasks/stats` | Get task statistics |

### Query Parameters

- `status` – Filter tasks by status.
- `priority` – Filter tasks by priority.
- `search` – Search tasks by title.
- `sort` – Sort tasks by creation date or due date.

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/darshinikcet/TaskNest.git
```

### 2. Navigate to the Project

```bash
cd TaskNest
```

### 3. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Start the backend:

```bash
npm run dev
```

The backend runs at:

`http://localhost:5000`

### 4. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL provided by Vite in your browser.

## Database

TaskNest uses MongoDB Atlas to store task information.

Each task contains:

- Title
- Description
- Status
- Priority
- Due Date
- Created At
- Updated At

## API Testing

The backend API was tested using Postman.

The `postman-collection` folder contains the saved API request files used for testing CRUD operations and task statistics.

## Deployment

- Frontend: Render Static Site
- Backend: Render Web Service
- Database: MongoDB Atlas

## Future Enhancements

- User authentication and login.
- Task categories.
- Task reminders.
- Pagination.
- Improved dashboard analytics.

## Author

**Dharshini**

Third Year – Artificial Intelligence and Data Science

Kamaraj College of Engineering and Technology

## Conclusion

TaskNest provides a simple way for students to manage their daily activities and stay organized. This project helped me gain practical knowledge of React, Node.js, Express.js, MongoDB, REST APIs, and full-stack application deployment.