
import prisma from "../lib/prisma.js";

// Create Patient
export const createPatient = async (data) => {
  return await prisma.patient.create({
    data: data,
  });
};

// Get All Patients
export const getAllPatients = async () => {
  return await prisma.patient.findMany();
};

// Get Patient By ID
export const getPatientById = async (id) => {
  return await prisma.patient.findUnique({
    where: {
      id: Number(id),
    },
  });
};

 // Update Patient
export const updatePatient = async (id, data) => {
  return await prisma.patient.update({
    where: {
      id: Number(id),
    },
    data: data,
  });
};

// Delete Patient
export const deletePatient = async (id) => {
  return await prisma.patient.delete({
    where: {
      id: Number(id),
    },
  });
};
