\# Collaborative To-Do List Application with JWT Authentication



\## 1. Project Overview



The Collaborative To-Do List Application is a full-stack web application designed to help users manage daily tasks efficiently. It provides secure user registration and login using JSON Web Tokens (JWT), along with task creation, viewing, updating, completion, and deletion.



\## 2. Features



\- User registration and login.

\- JWT-based authentication.

\- Protected dashboard for authenticated users.

\- Create, view, edit, and delete tasks.

\- Mark tasks as completed or pending.

\- Store task title, description, and due date.

\- Display loading and error messages.

\- MongoDB database integration.



\## 3. Technologies Used



\*\*Frontend:\*\* React, Vite, Axios, React Router, CSS.



\*\*Backend:\*\* Node.js, Express.js, MongoDB, Mongoose, JSON Web Token (JWT), bcryptjs.



\*\*Development Tools:\*\* Visual Studio Code, Postman, Git, and GitHub.



\## 4. Project Structure



```text

collaborative-todo-api/

├── backend/

│   ├── src/

│   │   ├── config/

│   │   ├── controllers/

│   │   ├── middleware/

│   │   ├── models/

│   │   └── routes/

│   ├── server.js

│   ├── package.json

│   └── .env.example

├── frontend/

│   ├── public/

│   ├── src/

│   │   ├── api/

│   │   ├── components/

│   │   ├── context/

│   │   └── pages/

│   └── package.json

├── .gitignore

└── README.md

```



\## 5. Installation and Setup



\### Prerequisites



\- Node.js and npm

\- MongoDB

\- Visual Studio Code



\### Backend Setup



Open a terminal:



```bash

cd backend

npm install

```



Create a `.env` file inside the backend folder using `.env.example` as a reference. Configure your MongoDB connection and a private JWT secret.



Start the backend:



```bash

npm run dev

```



The backend runs on `http://localhost:5000`.



\### Frontend Setup



Open another terminal:



```bash

cd frontend

npm install

npm run dev

```



Open the Vite development URL displayed in the terminal, usually `http://localhost:5173`.



\## 6. API Endpoints



| Method | Endpoint | Purpose |

|---|---|---|

| POST | `/api/auth/register` | Register a user |

| POST | `/api/auth/login` | Authenticate a user |

| GET | `/api/tasks` | Retrieve tasks |

| POST | `/api/tasks` | Create a task |

| GET | `/api/tasks/:id` | Retrieve one task |

| PUT/PATCH | `/api/tasks/:id` | Update a task |

| DELETE | `/api/tasks/:id` | Delete a task |



Task endpoints require a valid Bearer token.



\## 7. Authentication



The application uses JSON Web Tokens to authenticate users. After successful login or registration, the frontend stores the token in session storage and includes it in the Authorization header when making protected API requests.



\## 8. Database



MongoDB stores user and task information. Mongoose is used to define schemas and interact with the database.



\## 9. Security Notes



\- Passwords are hashed before storage.

\- Protected API routes require authentication.

\- Environment variables are excluded from Git.

\- Never upload the real `.env` file or JWT secret to GitHub.



\## 10. Conclusion



This project demonstrates full-stack web development through React, Node.js, Express, and MongoDB. It integrates JWT authentication with task management functionality and demonstrates the use of Git and GitHub for source-code version control.

