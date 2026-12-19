# Assignment 2: Personal Portfolio Management System

## Student Information
- **Name:** Zeine Kambarbek
- **Group:** SE-2510
- **Course:** Web Technologies 2

## 1. Project Description

A backend application developed with Node.js and Express.js for managing personal portfolio profiles through HTTP requests.

The application implements CRUD operations and follows the MVC architecture. All endpoints are tested using Postman.

## 2. Technologies

- Node.js
- Express.js
- JavaScript
- Postman
- Visual Studio Code

## 3. Project Setup

Initialize the project and install Express:

```bash
npm init -y
npm install express
```

Start the server:

```bash
npm start
```

The server runs on port `3000`.

## 4. Project Structure

```text
WEB2_portfolio/
├── controllers/
│   └── profileController.js
├── middleware/
│   └── validateProfile.js
├── models/
│   └── profileModel.js
├── routes/
│   └── profileRoutes.js
├── app.js
├── package.json
└── README.md
```

## 5. MVC Architecture

- **Model:** Stores and manages profile data using a JavaScript array.
- **Controller:** Processes requests and prepares responses.
- **Routes:** Defines API endpoints using `express.Router()`.
- **Middleware:** Validates required profile fields.
- **app.js:** Configures Express, JSON parsing, routes and error handling.

## 6. API Endpoints

Base URL: `http://localhost:3000/api/profiles`

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Get all profiles |
| GET | `/:id` | Get profile by ID |
| POST | `/` | Create a profile |
| PUT | `/:id` | Update a profile |
| DELETE | `/:id` | Delete a profile |

Each profile contains an ID, name, email, professional title and biography.

## 7. Middleware and Error Handling

The application uses `express.json()` to parse JSON request bodies.

Custom validation middleware checks required fields before creating or updating profiles.

HTTP status codes:
- `200` — OK
- `201` — Created
- `400` — Bad Request
- `404` — Not Found
- `500` — Internal Server Error

A centralized error-handling middleware is implemented in `app.js`.

## 8. Postman Testing

All endpoints were tested using Postman.

### Create Profile — POST
<img width="518" height="391" alt="Screenshot 2026-12-19 133427" src="https://github.com/user-attachments/assets/eb42d86c-25b1-4937-bb8b-4e3cbe4fad46" />

### Get All Profiles — GET
<img width="518" height="281" alt="Screenshot 2026-12-19 133608" src="https://github.com/user-attachments/assets/39398425-c302-41a3-b2f5-ba37eaac3351" />

### Get Profile by ID — GET
<img width="521" height="257" alt="Screenshot 2026-12-19 133653" src="https://github.com/user-attachments/assets/502b3e40-c315-4ace-a8f4-4b8b34015208" />

### Update Profile — PUT
<img width="513" height="359" alt="Screenshot 2026-12-19 133946" src="https://github.com/user-attachments/assets/9ece5b98-2b45-4fa8-9e0b-6ade62fa1854" />

### Delete Profile — DELETE
<img width="518" height="281" alt="Screenshot 2026-12-19 134037" src="https://github.com/user-attachments/assets/133bf3f2-e867-4fa2-9595-bb56c9b9ab8c" />

### Validation Error — 400
<img width="521" height="346" alt="Screenshot 2026-12-19 134142" src="https://github.com/user-attachments/assets/3201d38d-0bb8-4b7c-a791-88c3f1aec630" />

### Profile Not Found — 404
<img width="523" height="208" alt="Screenshot 2026-12-19 134230" src="https://github.com/user-attachments/assets/36bdb970-bb82-41df-92bc-ef79d84844a4" />

### Invalid JSON — 400
<img width="518" height="336" alt="Screenshot 2026-12-19 134401" src="https://github.com/user-attachments/assets/7780e168-2f91-410d-85f2-136e6ec27c81" />

### Unknown Route — 404
<img width="524" height="206" alt="Screenshot 2026-12-19 134436" src="https://github.com/user-attachments/assets/35256e1b-f70f-4ef8-ae7f-eacdb699662d" />

## 9. Summary

During this assignment, I practiced building a backend application with Express.js, applying MVC architecture, creating modular routes, implementing middleware and handling HTTP errors.

I also learned how to test CRUD operations using Postman.

## 10. Tools Used

- Visual Studio Code — code editing.
- Node.js and Express.js — backend development.
- Postman — API testing.
- ChatGPT — explanations and debugging assistance.
