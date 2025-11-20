import express from "express";
import morgan from "morgan";
import dotenv from "dotenv";
import cors from "cors";

import mongoose from "mongoose";
import connectDB from "./config/db.js";
import bookingRoutes from "./routes/bookings.routes.mjs";
import userRoutes from "./routes/users.routes.mjs";
import expensesRoutes from "./routes/expenses.routes.mjs";
import stockRoutes from "./routes/stock.routes.mjs";

dotenv.config();

const app = express();

app.use(morgan("dev"));
app.use(express.json());
app.use(
  cors({
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
    origin: "http://localhost:3000",
    credentials: true,
  })
);
const PORT = process.env.PORT || 8000;

app.use(express.json());

connectDB();

// Routes
app.use("/api/bookings", bookingRoutes);
app.use("/api/users", userRoutes);
app.use("/api/expenses", expensesRoutes);
app.use("/api/stocks", stockRoutes);
// app.get("/", (req, res) => {
//   res.send("Hello, World!");
// });

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
  // console.log(`JWT Secret: ${process.env.JWT_SECRET}`);
});
