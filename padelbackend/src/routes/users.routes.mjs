import express from "express";
import {
  registerUser,
  loginUser,
  getAllUsers,
  deleteUser,
  
} from "../controllers/users.controller.mjs";
// import authMiddleware from "../middlewares/auth.middleware.mjs";

const router = express.Router();
router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/all", getAllUsers);
router.delete("/delete/:id", deleteUser);
// router.post("/logout", userLogout);

export default router;
