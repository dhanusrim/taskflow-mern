# TaskFlow – MERN Task Management Application

## Project Overview
TaskFlow is a task management web application developed using the MERN stack. It helps users create, manage, update and track their daily tasks.

## Features
- Create new tasks
- View all tasks
- Edit existing tasks
- Delete tasks
- Track task status
- Search tasks
- Dashboard statistics
- Store tasks in MongoDB

## Technologies Used
- MongoDB
- Express.js
- React.js
- Node.js
- CSS
- Vite

## Project Structure
- client – React frontend
- server – Express backend
- server/src/models – Database models
- server/src/controllers – Application logic
- server/src/routes – API routes
- server/src/config – Database connection

## Installation and Setup

### Backend
```bash
cd server
npm install
npm run dev
```

### Frontend
```bash
cd client
npm install
npm run dev
```
## Environment Variables

Create a `.env` file inside the server folder:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/taskflow
```

## API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | /api/tasks | View tasks |
| POST | /api/tasks | Create task |
| PUT | /api/tasks/:id | Update task |
| DELETE | /api/tasks/:id | Delete task |

## Author
Your Name
