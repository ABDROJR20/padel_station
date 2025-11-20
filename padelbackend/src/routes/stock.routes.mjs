import {
  addStock,
  allStock,
  updateStocks,
  deleteStock,
} from "../controllers/stock.controller.mjs";
import aauthMiddleware from "../middlewares/auth.middleware.mjs";
import express from "express";
const router = express.Router();
router.post("/add", aauthMiddleware, addStock);
router.get("/all", aauthMiddleware, allStock);
router.put("/update/:stockId", aauthMiddleware, updateStocks);
router.delete("/delete/:stockId", aauthMiddleware, deleteStock);

export default router;
