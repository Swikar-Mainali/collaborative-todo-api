# Collaborative To-Do List Application

## 1. Project Overview

The Collaborative To-Do List Application is a full-stack web application developed to help users organize, manage, and track their daily tasks. The application combines a RESTful API backend with a React frontend and provides secure authentication using JSON Web Tokens (JWT).

Users can register, log in, create tasks, view their tasks, update task information, mark tasks as completed, and delete tasks.

## 2. Project Objectives

- Develop a RESTful API using Node.js and Express.js.
- Implement secure user authentication using JWT.
- Store user and task information in MongoDB.
- Build an interactive frontend using React.
- Implement complete task management functionality.
- Protect private routes using authentication middleware.
- Maintain source code using Git and GitHub.

## 3. Main Features

### Authentication
- User registration.
- User login.
- Password hashing.
- JWT-based authentication.
- Protected dashboard access.

### Task Management
- Create new tasks.
- View available tasks.
- Update task details.
- Mark tasks as completed or pending.
- Delete tasks.
- Add task descriptions and due dates.

## 4. Technologies Used

| Technology | Purpose |
|---|---|
| React | Frontend development |
| Vite | Frontend development server |
| Node.js | Backend runtime |
| Express.js | REST API development |
| MongoDB | Database |
| Mongoose | Database object modeling |
| JWT | User authentication |
| Axios | HTTP requests |
| CSS | User interface styling |
| Postman | API testing |
| Git | Version control |
| GitHub | Source code hosting |

## 5. Project Structure

```text
collaborative-todo-api/
│
├── backend/
│   ├── src/
│   │   ├── controllers/
│   │   │   ├── authController.js
│   │   │   └── taskController.js
│   │   ├── middleware/
│   │   │   └── authMiddleware.js
│   │   ├── models/
│   │   │   ├── Task.js
│   │   │   └── User.js
│   │   ├── routes/
│   │   │   ├── authRoutes.js
│   │   │   └── taskRoutes.js
│   │   └── db.js
│   ├── server.js
│   ├── package.json
│   └── .env.example
│
├── frontend/
│   ├── src/
│   │   ├── api/
│   │   │   └── axios.js
│   │   ├── components/
│   │   │   └── ProtectedRoute.jsx
│   │   ├── context/
│   │   │   └── AuthContext.jsx
│   │   ├── pages/
│   │   │   ├── Dashboard.jsx
│   │   │   ├── Login.jsx
│   │   │   └── Register.jsx
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
│
├── .gitignore
└── README.md
```

## 6. Backend Installation

Navigate to the backend directory:

```bash
cd backend
npm install
```

Create a `.env` file based on `.env.example` and configure the required environment variables, including the MongoDB connection string and JWT secret.

Start the backend:

```bash
npm run dev
```

The backend is configured to use port 5000.

## 7. Frontend Installation

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local development URL displayed by Vite, usually:

```text
http://localhost:5173
```

## 8. REST API Endpoints

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Authenticate an existing user |

### Task Management

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/tasks` | Create a task |
| GET | `/api/tasks` | Retrieve tasks |
| GET | `/api/tasks/:id` | Retrieve a specific task |
| PUT/PATCH | `/api/tasks/:id` | Update a task |
| DELETE | `/api/tasks/:id` | Delete a task |

Protected task endpoints require a valid Bearer token.

## 9. Database Design

The application uses MongoDB with Mongoose schemas.

### User Collection

Stores user account information, including:
- User name.
- Email address.
- Hashed password.
- Creation and update timestamps.

### Task Collection

Stores task information, including:
- Task title.
- Task description.
- Completion status.
- Due date.
- Associated user.
- Creation and update timestamps.

## 10. Security Implementation

- Passwords are hashed before storage.
- JWT tokens are used to authenticate protected requests.
- Authentication middleware verifies access to protected endpoints.
- Environment variables are used for sensitive configuration.
- Real `.env` files and dependency folders are excluded from Git.

## 11. Testing

The backend REST API can be tested using Postman.

Important test cases include:

1. Successful user registration.
2. Successful login.
3. Login with invalid credentials.
4. Accessing protected endpoints without authentication.
5. Creating a task.
6. Retrieving tasks.
7. Updating task information.
8. Completing a task.
9. Deleting a task.

## 12. Version Control

Git is used for source code version control, while GitHub hosts the project repository.

Repository:

https://github.com/Swikar-Mainali/collaborative-todo-api

## 13. Conclusion

The Collaborative To-Do List Application demonstrates the development of a full-stack web application using modern web technologies. It combines React, Node.js, Express.js, MongoDB, and JWT authentication to provide a structured task management solution. The project also demonstrates REST API development, database integration, authentication, testing, and version control.