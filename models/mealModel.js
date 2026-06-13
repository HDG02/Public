const mongoose = require("mongoose");

const mealSchema = new mongoose.Schema(
  {
    food: {
      type: String,
      required: [true, "음식 이름을 입력해 주세요."],
    },
    mealType: {
      type: String,
      enum: ["아침", "점심", "저녁", "간식"],
      default: "아침",
    },
    eatenAt: {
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

module.exports = mongoose.model("Meal", mealSchema);
