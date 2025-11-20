import {
  addExpenses,
  getExpenses,
  updateExpenses,
  deleteExpenses,
} from "../controllers/expenses.controller.mjs";
import express from "express";
import authMiddleware from "../middlewares/auth.middleware.mjs";
const router = express.Router();

router.post("/add", authMiddleware, addExpenses);
router.get("/all", authMiddleware, getExpenses);
router.put("/update/:id", authMiddleware, updateExpenses);
router.delete("/delete/:id", authMiddleware, deleteExpenses);
export default router;
