import Task from "../models/taskSchema.js";
import { auth } from "../config/auth.js";

export const getAllTask = async (req, res) => {
  try {
    const tasks = await Task.find({ user: req.userId }).sort({ createdAt: -1 });
    res.json({ tasks });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Internal server error",
    });
  }
};

export const createTask = async (req, res) => {
  try {
    const { title, description } = req.body;
    const task = await Task.create({
      user: req.user._id,
      title,
      description,
    });
    res.status(201).json({ task, message: "Task created successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateTask = async (req, res) => {
  const { id } = req.params;
  const { title, description, completed } = req.body;
  try {
    const task = await Task.findOneAndUpdate(
      { _id: id, user: req.user.id }, // ensure only owner updates
      { title, description, completed },
      { new: true }
    );

    if (!task) return res.status(404).json({ message: "Task not found" });

    res.json({ task, message: "Task updated successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
    console.error("Server error", error);
  }
};

export const deleteTask = async (req, res) => {
  try {
    const { id } = req.params;
    const task = await Task.findOneAndDelete({ _id: id, user: req.userId });
    if (!task) return res.status(404).json({ message: "Task not found" });
    res.json({ message: "Deleted" });
  } catch (error) {
    console.error("Server error", error);
    res.status(500).json({
      message: "Internal server error",
    });
  }
};
