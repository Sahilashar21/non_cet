const mongoose = require("mongoose");

const StudentSchema = new mongoose.Schema(
  {
    name: String,
    email: String,
    exam: String,
    category: String,
    rank: String
  },
  { strict: false }
);

module.exports = mongoose.model("Student", StudentSchema);
