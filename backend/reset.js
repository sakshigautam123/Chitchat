import mongoose from "mongoose";
import dotenv from "dotenv";
import User from "./models/user.model.js"; // aapke folder structure ke hisaab se path

dotenv.config();

const resetData = async () => {
  try {
    // Ye .env file se aapka URL apne aap utha lega
    await mongoose.connect(process.env.MONGO_URI);
    
    await User.deleteMany({});
    console.log("All users deleted successfully!");

    await mongoose.disconnect();
    process.exit(0);
  } catch (error) {
    console.error("Error resetting data:", error);
    process.exit(1);
  }
};

resetData();