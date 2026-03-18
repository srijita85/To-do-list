const mongoose = require("mongoose");
const dotenv = require("dotenv");
dotenv.config();

console.log("Connecting to:", process.env.MONGO_URI);

mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log("SUCCESS: Connected!");
        process.exit(0);
    })
    .catch(err => {
        console.error("DIAGNOSTIC ERROR:", err.message);
        process.exit(1);
    });

setTimeout(() => {
    console.log("TIMEOUT: Connection attempt took too long.");
    process.exit(1);
}, 10000);
