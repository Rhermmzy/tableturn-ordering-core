import express from "express";

const app = express();

app.use(express.json());

app.get("/", (_req, res) => {
  res.json({
    message: "Welcome to TableTurn API",
    status: "running"
  });
});

app.get("/health", (_req, res) => {
  res.status(200).json({
    status: "success",
    message: "TableTurn API is healthy"
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});