import "dotenv/config";
import express from "express";

const app = express();

app.get("/api", (req, res) => {
  res.status(200).json({
    name: "KPMG API",
    version: "1.0.0",
  });
});

const PORT = process.env.PORT;
app.listen(PORT, () => {
  console.log(`KPMG API server running on port, ${PORT}`);
});
