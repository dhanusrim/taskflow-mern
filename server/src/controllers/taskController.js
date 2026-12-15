
import mongoose from "mongoose";
import Task from "../models/Task.js";

const validStatuses = ["Pending", "In Progress", "Completed"];

const handleError = (res, error) => {
  if (
    error instanceof mongoose.Error.ValidationError ||
    error instanceof mongoose.Error.CastError
  ) {
    return res.status(400).json({ message: "Invalid task data" });
  }

  console.error(error);
  return res.status(500).json({ message: "Internal server error" });
};

export const getTasks = async (req, res) => {
  try {
    const tasks = await Task.find().sort({ createdAt: -1 });
    return res.status(200).json(tasks);
  } catch (error) {
    return handleError(res, error);
  }
};

export const createTask = async (req, res) => {
  try {
    const { title, description, status } = req.body || {};

    if (typeof title !== "string" || !title.trim()) {
      return res.status(400).json({ message: "A valid task title is required" });
    }

    if (description !== undefined && typeof description !== "string") {
      return res.status(400).json({ message: "Description must be text" });
    }

    if (status !== undefined && !validStatuses.includes(status)) {
      return res.status(400).json({ message: "Invalid task status" });
    }

    const task = await Task.create({
      title: title.trim(),
      description,
      status
    });

    return res.status(201).json(task);
  } catch (error) {
    return handleError(res, error);
  }
};

export const updateTask = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ message: "Invalid task ID" });
    }

    const { title, description, status } = req.body || {};
    const updates = {};

    if (title !== undefined) {
      if (typeof title !== "string" || !title.trim()) {
        return res.status(400).json({ message: "A valid task title is required" });
      }
      updates.title = title.trim();
    }

    if (description !== undefined) {
      if (typeof description !== "string") {
        return res.status(400).json({ message: "Description must be text" });
      }
      updates.description = description;
    }

    if (status !== undefined) {
      if (!validStatuses.includes(status)) {
        return res.status(400).json({ message: "Invalid task status" });
      }
      updates.status = status;
    }

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({ message: "No valid fields provided" });
    }

    const task = await Task.findByIdAndUpdate(
      id,
      { $set: updates },
      { new: true, runValidators: true }
    );

    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }

    return res.status(200).json(task);
  } catch (error) {
    return handleError(res, error);
  }
};

export const deleteTask = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ message: "Invalid task ID" });
    }

    const task = await Task.findByIdAndDelete(id);

    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }

    return res.status(200).json({ message: "Task deleted successfully" });
  } catch (error) {
    return handleError(res, error);
  }
};
