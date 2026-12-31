import mongoose from "mongoose";

const connectToDb = async () => {
  await mongoose.connect("mongodb://localhost:27017/folder-structure");
  console.log("database connected successfully");
};


export default connectToDb;