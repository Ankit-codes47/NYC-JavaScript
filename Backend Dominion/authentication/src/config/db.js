import mongoose from "mongoose";

export async function connectToDb() {
  try {
    await mongoose.connect("mongodb://localhost:27017/authentication");

    console.log("Connected to database");
  } catch (err) {
    console.log("Error connecting to database");

    process.exit(1);
  }
}
