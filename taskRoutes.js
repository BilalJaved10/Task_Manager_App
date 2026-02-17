import express from "express";
import Task from "../models/Task.js";
import protect from "../middleware/authMiddleware.js";

const router = express.Router();

router.use(protect);

router.get("/", async (req, res) => {
  const tasks = await Task.find({ user: req.user });
  res.json(tasks);
});

router.post("/", async (req, res) => {
  const task = await Task.create({
    title: req.body.title,
    user: req.user
  });
  res.json(task);
});

router.put("/:id", async (req, res) => {
  const task = await Task.findById(req.params.id);
  task.completed = !task.completed;
  await task.save();
  res.json(task);
});

router.delete("/:id", async (req, res) => {
  await Task.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
});

export default router;
