// server.js
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config(); // Must be at the top

const app = express();
app.use(cors());
app.use(express.json());



const PORT = process.env.PORT || 5000;

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log("MongoDB connection error:", err));


app.use("/api/auth", require("./routes/authRoutes"));

// Start server
app.listen(PORT, () => {
  console.log(`Server running on PORT ${PORT}`);
});
