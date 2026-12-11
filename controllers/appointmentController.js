
import {
  createAppointment,
  getAllAppointments,
  getAppointmentById,
  updateAppointment,
  deleteAppointment,
} from "../services/appointmentService.js";

// Create Appointment
export const addAppointment = async (req, res) => {
  try {
    const appointment = await createAppointment(req.body);

    res.status(201).json({
      success: true,
      message: "Appointment created successfully",
      data: appointment,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get All Appointments
export const fetchAllAppointments = async (req, res) => {
  try {
    const appointments = await getAllAppointments();

    res.status(200).json({
      success: true,
      data: appointments,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
// Get Appointment By ID
export const fetchAppointmentById = async (req, res) => {
  try {
    const appointment = await getAppointmentById(req.params.id);

    if (!appointment) {
      return res.status(404).json({
        success: false,
        message: "Appointment not found",
      });
    }

    res.status(200).json({
      success: true,
      data: appointment,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Update Appointment
export const editAppointment = async (req, res) => {
  try {
    const appointment = await updateAppointment(
      req.params.id,
      req.body
    );

    res.status(200).json({
      success: true,
      message: "Appointment updated successfully",
      data: appointment,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Delete Appointment
export const removeAppointment = async (req, res) => {
  try {
    const appointment = await deleteAppointment(req.params.id);

    res.status(200).json({
      success: true,
      message: "Appointment deleted successfully",
      data: appointment,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};