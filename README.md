# Movie Review Platform

## Overview
This is a full-stack Movie Review Platform where users can browse movies, view details, and submit reviews.  
The backend is fully functional and deployed, while the frontend is built with React and can be run locally or deployed online.

---

## Backend

**Tech Stack:** Node.js, Express, MongoDB (Atlas), Mongoose

### Features
- List all movies
- View movie details with reviews
- Add reviews for movies
- Average rating calculation

### Folder Structure
```

backend/
├── controllers/   # Express controllers for movies, reviews, users
├── models/        # Movie, Review, User schemas
├── routes/        # Route definitions
├── middleware/    # Auth and error handling
├── config/        # DB connection
├── seed.js        # Seed script for initial movies
├── server.js      # Express server
├── package.json
└── .env.example   # Example environment variables

````

### Setup & Run Locally
1. Go to backend folder:
   ```bash
   cd backend
````

2. Install dependencies:

   ```bash
   npm install
   ```
3. Create `.env` file (based on `.env.example`) with your MongoDB URI:

   ```
   MONGO_URI=<your-mongodb_connection_string>
   PORT=5000
   ```
4. Seed initial movies:

   ```bash
   node seed.js
   ```
5. Start server:

   ```bash
   node server.js
   ```

### API Endpoints

| Method | Endpoint             | Description                      |
| ------ | -------------------- | -------------------------------- |
| GET    | /movies              | Get all movies                   |
| GET    | /movies/\:id         | Get movie details + reviews      |
| POST   | /movies/\:id/reviews | Add a review (no login required) |

**Deployed Backend URL:**
`https://<your-backend-on-render>.onrender.com`

---

## Frontend

**Tech Stack:** React, Axios, React Router

### Features

* Browse movies
* View movie details and reviews
* Submit reviews
* Connected to deployed backend

### Folder Structure

```
frontend/
├── src/          # React components, pages, context, API
├── public/
├── package.json
└── README.md
```

### Setup & Run Locally

1. Go to frontend folder:

   ```bash
   cd frontend
   ```
2. Install dependencies:

   ```bash
   npm install
   ```
3. Make sure `src/api/api.js` points to your backend URL:

   ```js
   const API_URL = "https://<your-backend-on-render>.onrender.com";
   ```
4. Start frontend:

   ```bash
   npm start
   ```

### Optional Deployment

* You can deploy frontend on **Vercel** or **Netlify** using the `build` folder generated with:

  ```bash
  npm run build
  ```

---

## Notes

* Backend is fully functional and tested via Postman.
* Frontend is partially complete but can connect to deployed backend.
* Instructions to run the project are included in this README.

---

## Authors

**Sindhu S**
B.E. Information Science & Engineering
SMVIT, Bengaluru

```

---

This is **all-in-one**, so you can just copy, paste it into your project root as `README.md`, zip the project folder, and submit.  

If you want, I can **also prepare the ready-to-zip folder with frontend + backend + this README**, so you can **submit immediately**.  

Do you want me to do that?
```
