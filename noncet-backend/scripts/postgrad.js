const mongoose = require("mongoose");
const xlsx = require("xlsx");
const College = require("../models/College");

// 🔗 MongoDB connection
// mongoose.connect("mongodb://127.0.0.1:27017/college_db", {
//   useNewUrlParser: true,
//   useUnifiedTopology: true,
// });
mongoose.connect("mongodb://127.0.0.1:27017/college_db");


async function importExcel() {
  try {
    // 📂 Load Excel file
    const workbook = xlsx.readFile("./CourseWiseCollege_17122025033720PM.xls");
    const sheetName = workbook.SheetNames[0];
    const sheet = workbook.Sheets[sheetName];

    // 📊 Convert to JSON
    const data = xlsx.utils.sheet_to_json(sheet, { defval: "" });

    if (!data.length) {
      console.log("❌ Excel file is empty");
      return;
    }

    // 🧹 Optional: clear old data
    // await College.deleteMany({});

    // 📥 Insert into MongoDB
    await College.insertMany(data);

    console.log(`✅ Successfully inserted ${data.length} records`);
  } catch (err) {
    console.error("❌ Import failed:", err);
  } finally {
    mongoose.connection.close();
  }
}

importExcel();
