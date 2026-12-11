
import prisma from "../lib/prisma.js";

// Create Doctor
export const createDoctor = async (data) => {
  return await prisma.doctor.create({
    data: data,
  });
};

// Get All Doctors
export const getAllDoctors = async () => {
  return await prisma.doctor.findMany();
};


// Get Doctor By ID
export const getDoctorById = async (id) => {
  return await prisma.doctor.findUnique({
    where: {
      id: Number(id),
    },
  });
};

// Update Doctor
export const updateDoctor = async (id, data) => {
  return await prisma.doctor.update({
    where: {
      id: Number(id),
    },
    data: data,
  });
};

// Delete Doctor
export const deleteDoctor = async (id) => {
  return await prisma.doctor.delete({
    where: {
      id: Number(id),
    },
  });
};
