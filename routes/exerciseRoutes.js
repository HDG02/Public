const express = require("express");
const router = express.Router();
const {
  getAllExercises,
  addExerciseForm,
  createExercise,
  getExercise,
  updateExercise,
  deleteExercise,
} = require("../controllers/exerciseController");

router.route("/").get(getAllExercises);

router.route("/add").get(addExerciseForm).post(createExercise);

router
  .route("/:id")
  .get(getExercise)
  .put(updateExercise)
  .delete(deleteExercise);

module.exports = router;
