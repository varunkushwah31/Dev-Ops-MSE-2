import express from "express";
const app = express();
const port = 8080;

app.get("/health", (req, res) => {
  res.status(200).json({ status: "OK" });
});

app.get("/", (req, res) => {
  res.status(200).json({status: "Server Running"})
});

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
