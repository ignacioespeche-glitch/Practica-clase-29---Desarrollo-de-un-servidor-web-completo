import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";

import usersRouter from "./routes/users.router.js";
import businessRouter from "./routes/business.router.js";
import ordersRouter from "./routes/orders.router.js";

dotenv.config();

const app = express();
const PORT = 8080;

// Middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use("/api/users", usersRouter);
app.use("/api/business", businessRouter);
app.use("/api/orders", ordersRouter);

// MongoDB connection
mongoose.connect(process.env.MONGO_URL)
  .then(() => console.log("🟢 MongoDB Atlas conectado"))
  .catch(error => console.error("🔴 Error MongoDB:", error.message));

// Server
app.listen(PORT, () => {
  console.log(`🚀 Server escuchando en puerto ${PORT}`);
});
