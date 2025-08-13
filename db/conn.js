require("dotenv").config(); 

const mongoose = require("mongoose");
mongoose.set("strictQuery", false);

const mongoURI = process.env.MONGO_URI;

mongoose.connect(mongoURI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => {
  console.log("✅ MongoDB connected successfully");
})
.catch((error) => {
  console.log("mongouri: ", mongoURI);
  console.error("❌ MongoDB connection error:", {error});
});

module.exports = mongoose;
