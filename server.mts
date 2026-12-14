import express, { type Express } from "express";

// API server for the "Load tasks from an API" stretch task.
// The app itself is served by Vite (npm run dev), which forwards requests to /api/... here.
const app: Express = express();
const port = 3000;

app.listen(port, () => {
  console.log(`API server is running on http://localhost:${port}`);
});
