import express from "express";

import {
  addAppointment,
  fetchAllAppointments,
  fetchAppointmentById,
  editAppointment,
  removeAppointment,
} from "../controllers/appointmentController.js";

const router = express.Router();

// Create Appointment
router.post("/", addAppointment);

// Get All Appointments
router.get("/", fetchAllAppointments);

// Get Appointment By ID
router.get("/:id", fetchAppointmentById);

// Update Appointment
router.put("/:id", editAppointment);

// Delete Appointment
router.delete("/:id", removeAppointment);

export default router;