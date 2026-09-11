# OpenQuiz

A full-stack app for managing multiple-choice questions, built with React, Chakra UI, Zustand, Express, and MongoDB/Mongoose.

## Features

- Create questions with one correct answer and three alternative choices.
- Browse question cards, edit questions, and delete entries.
- Store questions in MongoDB with creation and update timestamps.

The current app manages a question bank; answer checking and quiz scoring are not implemented.

## Setup

Requires Node.js with ES module syntax detection (such as Node.js 22.15+), npm, and a running MongoDB instance.

1. Install dependencies from the project root:

   ```sh
   npm install
   npm install --prefix frontend
   ```

2. Create a `.env` file in the project root:

   ```env
   MONGO_URI=mongodb://127.0.0.1:27017/openquiz
   PORT=5000
   NODE_ENV=development
   ```

   Replace the MongoDB URI if using a hosted database. Port `5000` matches the API proxy in `frontend/vite.config.js`.

3. Start the backend from the project root:

   ```sh
   npm run server
   ```

4. In a separate terminal, start the frontend:

   ```sh
   cd frontend
   npm run dev
   ```

Open the URL printed by Vite (usually `http://localhost:5173`).

## API and commands

The backend exposes `GET` and `POST /api/questions`, plus `PUT` and `DELETE /api/questions/:id`. Each question stores `question`, `choices`, and a zero-based `correctIndex`.

Inside `frontend/`, use `npm run build` to build the app, `npm run lint` to run ESLint, and `npm run preview` to preview the build locally.
