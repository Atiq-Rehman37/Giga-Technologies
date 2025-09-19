const mongoose = require("mongoose");

const agentSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },
    trainingData: { type: String, trim: true }, // text content
    status: {
      type: String,
      enum: ["Active", "Inactive", "Training"],
      default: "Inactive",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Agent", agentSchema);
