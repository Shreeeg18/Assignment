Scalable REST API with Authentication & Role-Based Access
 Project Overview

This project is a backend system built using Node.js, Express, and MongoDB.
It includes user authentication, role-based access control, and CRUD APIs for task management.
A basic React frontend is also included to interact with the APIs.


Features

* JWT Authentication (Register/Login)
* Password hashing using bcrypt
* Role-based access (user/admin)
* Task CRUD APIs (Create, Read, Update, Delete)
* API versioning (`/api/v1`)
* Input validation using express-validator
* Basic frontend using React
* API testing with Postman/Thunder Client

Tech Stack

* Backend: Node.js, Express.js
* Database: MongoDB (Mongoose)
* Frontend: React.js
* Authentication: JWT, bcrypt


 Setup Instructions
 Backend Setup

```bash
npm install
node server.js
```

 Frontend Setup

```bash
cd frontend
npm install
npm start
```

API Endpoints
 Auth

* POST `/api/v1/auth/register`
* POST `/api/v1/auth/login`

Tasks

* GET `/api/v1/tasks`
* POST `/api/v1/tasks`
* PUT `/api/v1/tasks/:id`
* DELETE `/api/v1/tasks/:id`


API Documentation

Postman collection is included in the project.

To use:

1. Open Postman
2. Click Import
3. Select `postman_collection.json`

 Security Practices

* Password hashing with bcrypt
* JWT-based authentication
* Protected routes
* Input validation


 Scalability Notes

* Can be extended to microservices architecture
* Redis can be added for caching
* Load balancing (NGINX) for high traffic
* Docker for containerized deployment

 Author

Shreshthi Gusain
