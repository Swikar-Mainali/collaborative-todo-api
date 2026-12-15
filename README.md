
# Collaborative To-Do List REST API

## Project Description
A REST API built using Node.js, Express.js, and MongoDB.
It allows users to create, view, update, and delete tasks.

## Technologies
- Node.js
- Express.js
- MongoDB
- Mongoose
- Postman

## Installation

1. Clone the repository.
2. Install dependencies:

   npm install

3. Configure the .env file:

   PORT=3000
   MONGODB_URI=mongodb://127.0.0.1:27017/todo_api

4. Start the development server:

   npm run dev

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/tasks | Create task |
| GET | /api/tasks | Get all tasks |
| GET | /api/tasks/:id | Get one task |
| PUT | /api/tasks/:id | Update task |
| DELETE | /api/tasks/:id | Delete task |

## Database
MongoDB database: todo_api
Collection: tasks

## Author
Student Project
