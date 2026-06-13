const express = require("express");
const router = express.Router();
const {
  getAllMeals,
  addMealForm,
  createMeal,
  getMeal,
  updateMeal,
  deleteMeal,
} = require("../controllers/mealController");

router.route("/").get(getAllMeals);

router.route("/add").get(addMealForm).post(createMeal);

router.route("/:id").get(getMeal).put(updateMeal).delete(deleteMeal);

module.exports = router;
