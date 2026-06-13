const mongoose = require("mongoose");

const exerciseSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "운동 이름을 입력해 주세요."],
    },
    amount: {
      type: Number,
      required: [true, "수행한 시간 또는 횟수를 입력해 주세요."],
    },
    unit: {
      type: String,
      enum: ["분", "회", "세트"],
      default: "분",
    },
    performedAt: {
      type: Date,
      default: Date.now,
    },
    memo: {
      type: String,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Exercise", exerciseSchema);
