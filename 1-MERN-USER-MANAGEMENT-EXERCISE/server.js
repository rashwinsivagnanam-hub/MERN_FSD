
const express = require("express");
const mongoose = require("mongoose");

const app = express();

app.use(express.json());
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/users", require("./routes/userRoutes"));


async function startServer() {
    try {
        await mongoose.connect("mongodb://127.0.0.1:27017/mern_db");

        console.log("MongoDB Connected");

        app.listen(5000, () => {
            console.log("Server running on port 5000");
        });

    } catch (error) {
        console.log("MongoDB Connection Error:", error.message);
    }
}

startServer();
