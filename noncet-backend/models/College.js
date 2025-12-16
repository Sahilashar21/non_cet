const mongoose = require("mongoose");

const CollegeSchema = new mongoose.Schema(
  {
    university: String,
    stream: String,
    course: String,
    institute_name: String,
    city: String,
    college_code: String,
    level: String // UG or PG
  },
  { strict: false }
);

module.exports = mongoose.model("College", CollegeSchema);
