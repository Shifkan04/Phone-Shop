import mongoose from "mongoose";

let isConnected = false;

export const connectToDatabase = async () => {
  if (isConnected) {
    console.log("MongoDB already connected 😎");
    return;
  }

  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI, {
      dbName: "phone_shop", // optional but recommended
    });

    isConnected = conn.connections[0].readyState === 1;

    console.log("MongoDB Connected ✔️");
  } catch (error) {
    console.log("MongoDB Connection Error ❌", error);
  }
};

export default connectToDatabase;
