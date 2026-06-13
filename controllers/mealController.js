const asyncHandler = require("express-async-handler");
const Meal = require("../models/mealModel");

// @desc  식단 전체 조회
// @route GET /meals
const getAllMeals = asyncHandler(async (req, res) => {
  const meals = await Meal.find().sort({ eatenAt: -1 });
  res.render("meals/index", { meals });
});

// @desc  식단 추가 폼
// @route GET /meals/add
const addMealForm = asyncHandler((req, res) => {
  res.render("meals/add");
});

// @desc  식단 생성
// @route POST /meals/add
const createMeal = asyncHandler(async (req, res) => {
  const { food, mealType, eatenAt, memo } = req.body;
  await Meal.create({
    food,
    mealType,
    eatenAt: eatenAt || Date.now(),
    memo,
  });
  res.redirect("/meals");
});

// @desc  식단 수정 폼
// @route GET /meals/:id
const getMeal = asyncHandler(async (req, res) => {
  const meal = await Meal.findById(req.params.id);
  res.render("meals/edit", { meal });
});

// @desc  식단 수정
// @route PUT /meals/:id
const updateMeal = asyncHandler(async (req, res) => {
  const { food, mealType, eatenAt, memo } = req.body;
  await Meal.findByIdAndUpdate(
    req.params.id,
    { food, mealType, eatenAt, memo },
    { new: true }
  );
  res.redirect("/meals");
});

// @desc  식단 삭제
// @route DELETE /meals/:id
const deleteMeal = asyncHandler(async (req, res) => {
  await Meal.findByIdAndDelete(req.params.id);
  res.redirect("/meals");
});

module.exports = {
  getAllMeals,
  addMealForm,
  createMeal,
  getMeal,
  updateMeal,
  deleteMeal,
};
