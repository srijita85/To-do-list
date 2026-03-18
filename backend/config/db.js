const mongoose = require("mongoose");
const { MongoMemoryServer } = require("mongodb-memory-server");

const connectDB = async () => {
    try {
        // 1. Try to connect to the URI from .env (Atlas or Local)
        if (process.env.MONGO_URI) {
            console.log("📡 Attempting connection to MongoDB URI...");
            await mongoose.connect(process.env.MONGO_URI, {
                serverSelectionTimeoutMS: 5000, // Wait 5 seconds max
            });
            console.log(`✅ SUCCESS: Connected to ${mongoose.connection.host}`);
            return;
        }
        
        throw new Error("No MONGO_URI provided in .env");
    } catch (error) {
        console.warn(`⚠️ Connection failed: ${error.message}`);
        
        try {
            console.log("♻️ Falling back to Local Memory Database...");
            const mongoServer = await MongoMemoryServer.create();
            const uri = mongoServer.getUri();
            await mongoose.connect(uri);
            console.log("✅ SUCCESS: App is now using a temporary Local Database.");
            console.log("📡 URI:", uri);
        } catch (memError) {
            console.error(`❌ CRITICAL: Database could not start: ${memError.message}`);
            process.exit(1);
        }
    }
};

module.exports = connectDB;