
import prisma from "../lib/prisma.js";

// 1. Create Appointment
export const createAppointment = async (data) => {
  return await prisma.appointment.create({
    data: {
      appointmentDate: new Date(data.appointmentDate),
      reason: data.reason,
      doctorId: Number(data.doctorId),
      patientId: Number(data.patientId),
    },
  });
};

// 2. Get All Appointments
export const getAllAppointments = async () => {
  return await prisma.appointment.findMany();
};

// 3. Get Appointment By ID
export const getAppointmentById = async (id) => {
  return await prisma.appointment.findUnique({
    where: {
      id: Number(id),
    },
  });
};

// 4. Update Appointment
export const updateAppointment = async (id, data) => {
  return await prisma.appointment.update({
    where: {
      id: Number(id),
    },
    data: {
      ...(data.appointmentDate !== undefined && {
        appointmentDate: new Date(data.appointmentDate),
      }),

      ...(data.reason !== undefined && {
        reason: data.reason,
      }),

      ...(data.status !== undefined && {
        status: data.status,
      }),

      ...(data.doctorId !== undefined && {
        doctorId: Number(data.doctorId),
      }),

      ...(data.patientId !== undefined && {
        patientId: Number(data.patientId),
      }),
    },
  });
};

// 5. Delete Appointment
export const deleteAppointment = async (id) => {
  return await prisma.appointment.delete({
    where: {
      id: Number(id),
    },
  });
};
