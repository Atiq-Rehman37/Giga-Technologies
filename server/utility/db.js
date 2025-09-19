const mongoose = require("mongoose");

const URI = process.env.DB_CONNECTION;
const connection = async () => {
  try {
    await mongoose.connect(URI);
    console.log("DB Connected");
  } catch (error) {
    console.error("Connection Failed");
  }
};

module.exports = connection;
