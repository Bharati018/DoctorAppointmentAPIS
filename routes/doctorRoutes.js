
import express from "express";

import {
  addDoctor,
  fetchAllDoctors,
  fetchDoctorById,
  editDoctor,
  removeDoctor,
} from "../controllers/doctorController.js";

const router = express.Router();

// Create Doctor
router.post("/", addDoctor);

// Get All Doctors
router.get("/", fetchAllDoctors);

// Get Doctor By ID
router.get("/:id", fetchDoctorById);

// Update Doctor
router.put("/:id", editDoctor);

// Delete Doctor
router.delete("/:id", removeDoctor);

export default router;
