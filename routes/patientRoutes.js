
import express from "express";

import {
  addPatient,
  fetchAllPatients,
  fetchPatientById,
  editPatient,
  removePatient,
} from "../controllers/patientController.js";

const router = express.Router();

// Create Patient
router.post("/", addPatient);

// Get All Patients
router.get("/", fetchAllPatients);

// Get Patient By ID
router.get("/:id", fetchPatientById);

// Update Patient
router.put("/:id", editPatient);

// Delete Patient
router.delete("/:id", removePatient);

export default router;
