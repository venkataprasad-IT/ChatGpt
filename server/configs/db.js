import mongoose from "mongoose";

const connectDB = async () => {
    try {
        if (!process.env.MONGODB_URI) {
            throw new Error("❌ MONGODB_URI is missing in .env file");
        }

        console.log("🔹 Connecting to MongoDB...");
        console.log("🔹 URI:", process.env.MONGODB_URI); // Debugging

        await mongoose.connect(process.env.MONGODB_URI, {
            
        });

        console.log("✅ MongoDB connected successfully!");
    } catch (error) {
        console.error("❌ Error connecting to MongoDB:", error.message);
        process.exit(1); // Stop the server if DB fails
    }
};

export default connectDB;
