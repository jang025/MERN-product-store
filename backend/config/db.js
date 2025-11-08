const mongoose = require("mongoose");
const dotenv = require("dotenv");
dotenv.config();

const connectDB = async () => {
  try {
    const connection = await mongoose.connect(process.env.MONGODB_URI);
    console.log(
      `MongoDB connected: Database name: ${connection.connection.name}`
    );
  } catch (error) {
    console.log(error);
    process.exit(1); // 1 means failure , 0 means success
  }
};

module.exports = connectDB;
