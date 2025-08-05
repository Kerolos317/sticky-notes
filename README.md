# Sticky Notes API

A simple RESTful API for managing user accounts and personal notes, built with Node.js, Express, and MongoDB (Mongoose).

## Features

-   User registration and authentication (JWT)
-   CRUD operations for notes
-   Pagination, sorting, and aggregation for notes
-   Secure endpoints (protected by JWT)

## Requirements

-   Node.js v18+
-   MongoDB (local or remote)

## Installation

```bash
npm install
```

## Running the Project

Start the server (default port: 3000):

```bash
node src/index.js
```

Or for development with auto-reload:

```bash
npm run start:dev
```

## Environment

-   The MongoDB connection string is hardcoded as `mongodb://127.0.0.1:27017/sticky-notes` in `src/DB/connection.db.js`.
-   JWT secret is hardcoded as `"secret-key"` in the code (for demo only).

## API Endpoints

### User Endpoints (`/users`)

| Method | Endpoint | Auth Required | Description          |
| ------ | -------- | ------------- | -------------------- |
| POST   | /signup  | No            | Register new user    |
| POST   | /login   | No            | Login, get JWT token |
| PATCH  | /        | Yes           | Update user info     |
| DELETE | /        | Yes           | Delete user          |
| GET    | /        | Yes           | Get user info        |

### Note Endpoints (`/notes`)

| Method | Endpoint         | Auth Required | Description                               |
| ------ | ---------------- | ------------- | ----------------------------------------- |
| POST   | /                | Yes           | Create a new note                         |
| PATCH  | /all             | Yes           | Update title for all notes                |
| PATCH  | /:noteId         | Yes           | Update a specific note                    |
| PUT    | /replace/:noteId | Yes           | Replace a note by ID                      |
| DELETE | /:noteId         | Yes           | Delete a note by ID                       |
| GET    | /paginate-sort   | Yes           | Get notes with pagination & sorting       |
| GET    | /note-by-content | Yes           | Get note by exact content                 |
| GET    | /note-with-user  | Yes           | Get notes with user info (join)           |
| GET    | /aggregate       | Yes           | Aggregate notes with user info (advanced) |
| GET    | /:id             | Yes           | Get note by ID                            |
| DELETE | /                | Yes           | Delete all notes                          |

## Authentication

-   Most endpoints require a JWT token in the `Authorization` header:
    ```
    Authorization: Bearer <your_token>
    ```
-   Obtain the token by logging in via `/users/login`.

## Example Request (Create Note)

```http
POST /notes/
Authorization: Bearer <your_token>
Content-Type: application/json

{
  "title": "My Note",
  "content": "This is a note."
}
```

## License

ISC
