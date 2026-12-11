
import app from "./app.js";
import prisma from "./lib/prisma.js";

const PORT = 5000;

const startServer = async () => {
  try {
    await prisma.$connect();

    console.log("Database connected successfully!");

    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });

  } catch (error) {
    console.error("Database connection failed:", error);
  }
};

startServer();
