// src/routes/userRoutes.js
import express from "express";
import { createUser, getUsers } from "../controllers/userController.js";

const router = express.Router();

// Routes
router.post("/", createUser); // invite/create user
router.get("/", getUsers); // get all users

export default router;