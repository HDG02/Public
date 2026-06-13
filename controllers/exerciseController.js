const asyncHandler = require("express-async-handler");
const Exercise = require("../models/exerciseModel");

// @desc  운동 전체 조회
// @route GET /exercises
const getAllExercises = asyncHandler(async (req, res) => {
  const exercises = await Exercise.find().sort({ performedAt: -1 });
  res.render("exercises/index", { exercises });
});

// @desc  운동 추가 폼
// @route GET /exercises/add
const addExerciseForm = asyncHandler((req, res) => {
  res.render("exercises/add");
});

// @desc  운동 생성
// @route POST /exercises/add
const createExercise = asyncHandler(async (req, res) => {
  const { name, amount, unit, performedAt, memo } = req.body;
  await Exercise.create({
    name,
    amount,
    unit,
    performedAt: performedAt || Date.now(),
    memo,
  });
  res.redirect("/exercises");
});

// @desc  운동 수정 폼
// @route GET /exercises/:id
const getExercise = asyncHandler(async (req, res) => {
  const exercise = await Exercise.findById(req.params.id);
  res.render("exercises/edit", { exercise });
});

// @desc  운동 수정
// @route PUT /exercises/:id
const updateExercise = asyncHandler(async (req, res) => {
  const { name, amount, unit, performedAt, memo } = req.body;
  await Exercise.findByIdAndUpdate(
    req.params.id,
    { name, amount, unit, performedAt, memo },
    { new: true }
  );
  res.redirect("/exercises");
});

// @desc  운동 삭제
// @route DELETE /exercises/:id
const deleteExercise = asyncHandler(async (req, res) => {
  await Exercise.findByIdAndDelete(req.params.id);
  res.redirect("/exercises");
});

module.exports = {
  getAllExercises,
  addExerciseForm,
  createExercise,
  getExercise,
  updateExercise,
  deleteExercise,
};
