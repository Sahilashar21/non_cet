// const express = require('express');
// const cors = require('cors');
// require('dotenv').config();

// const studentRoutes = require('./routes/studentRoutes');

// const app = express();
// app.use(cors());
// app.use(express.json());

// app.use('/api/students', studentRoutes);

// const PORT = process.env.PORT || 5000;
// app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");
const studentRoutes = require("./routes/studentRoutes");

const app = express();

/* ✅ CORS FIRST */
app.use(cors({
  origin: "http://localhost:3000",
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"]
}));

app.use(express.json());

/* ✅ Debug */
app.use((req, res, next) => {
  console.log("➡️", req.method, req.url);
  next();
});

connectDB();

/* routes */
app.use("/api/students", studentRoutes);

const PORT = 5001;
app.listen(PORT, () => console.log("🔥 Backend running on 5001"));
