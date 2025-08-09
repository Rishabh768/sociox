import { Connection } from "mongoose";
import mongoose from "mongoose";

const MONGO_URL=process.env.MONGO_URL! ;
if (!global.mongoose) {
  global.mongoose = { connection: null, promise: null };
}

const cached = global.mongoose;

export async function connectDB(): Promise<Connection> {
  if (cached.connection) return cached.connection;

  if (!cached.promise) {
    cached.promise = mongoose
      .connect(MONGO_URL, { bufferCommands: true})
      .then((mongoose) => {
        console.log("✅ Connected to MongoDB");
        return mongoose.connection;
      })
      .catch((error) => {
        console.error("❌ MongoDB connection error:", error);
        throw error;
      });
  }

  cached.connection = await cached.promise;
  return cached.connection;
}