# BeatHub API Readiness

Production-ready Node.js CRUD API with Express, Mongoose, centralized error handling, and Swagger documentation.

## Live Deployment URL

- Add your live API URL here after deployment (Render/Railway/Vercel):
  - Example: `https://your-api.onrender.com`

## Swagger Documentation URL

- Add your hosted Swagger docs URL:
  - Example: `https://your-api.onrender.com/api-docs`

## Required Environment Variables

- `PORT`
- `MONGO_URI`
- `BASE_URL` (optional but recommended for accurate Swagger server URL)

## Deployment (Render/Railway/Vercel)

1. Push this project to GitHub.
2. Create a new web service on your hosting platform.
3. Set environment variables in the hosting dashboard:
  - `PORT`
  - `MONGO_URI`
  - `BASE_URL` (set this to your live domain)
4. Build command: `npm install`
5. Start command: `npm start`
6. Verify API docs at `https://<your-live-domain>/api-docs`

## Local Setup Instructions

```bash
npm install
npm start
```

## Available Scripts

- `npm start` - Start API server
- `npm run dev` - Start API server with nodemon
- `npm run test:validation` - Run Mongoose schema validation script

## Project Structure

```text
.
├── API-Readiness-Manifest.txt
├── controllers/
│   └── user.controller.js
├── middleware/
│   └── error.middleware.js
├── models/
│   └── user.model.js
├── routes/
│   └── user.routes.js
├── postman/
│   └── api-tests.json
├── scripts/
│   └── validate-user.js
├── app.js
├── server.js
├── swagger.js
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```
