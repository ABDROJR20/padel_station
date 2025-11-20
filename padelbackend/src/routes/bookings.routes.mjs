import express from "express";
import {
  createBooking,
  getBookings,
  // getBookingById,
  updateBooking,
  deleteBooking,
} from "../controllers/bookings.controller.mjs";
import authMiddleware from "../middlewares/auth.middleware.mjs";

const router = express.Router();

// Routes
router.post("/add", authMiddleware, createBooking); // Create a booking
router.get("/all", authMiddleware, getBookings); // Get all bookings
// router.get("/:id", getBookingById); // Get single booking
router.put("/update/:id", authMiddleware, updateBooking); // Update booking
router.delete("/delete/:id", authMiddleware, deleteBooking); // Delete booking
export default router;
