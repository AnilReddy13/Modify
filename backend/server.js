
import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from"cors";

dotenv.config();

const app = express();


app.use(express.json());
app.use(cors());
mongoose
  .connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log(" MongoDB Connected"))
  .catch((err) => {
    console.error(" MongoDB Connection Error:", err.message);

  });


app.get("/", (req, res) => {
  res.send("API is running successfully...");
});

import authRoutes from "./routes/auth.js";
import projectRoutes from "./routes/projects.js";
import moduleRoutes from "./routes/modules.js";

app.use("/api/auth", authRoutes);
app.use("/api/projects", projectRoutes);
app.use("/api/modules", moduleRoutes);


const PORT = process.env.PORT || 5000;
app.listen(PORT, () =>
  console.log(` Server running on http://localhost:${PORT}`)
);