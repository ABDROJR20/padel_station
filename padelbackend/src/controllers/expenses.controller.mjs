import Expense from "../models/expenses.model.mjs";

export const addExpenses = async (req, res) => {
  try {
    const { amount, description, category } = req.body;
    const userId = req.user.id;

    if (!amount || !description || !category) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const newExpense = new Expense({
      userId,
      amount,
      description,
      category,
    });

    const savedExpense = await newExpense.save();
    res.status(201).json(savedExpense);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get all expenses of logged-in user
export const getExpenses = async (req, res) => {
  try {
    const userId = req.user.id;

    // Find all expenses for this user and populate user info
    const expenses = await Expense.find({ userId })
      .populate("userId", "fullName email") // optional: bring user's fullName & email
      .sort({ createdAt: -1 }); // latest first

    res.json(expenses);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update an expense (all fields optional)
export const updateExpenses = async (req, res) => {
  try {
    const { id } = req.params; // expense ID from URL
    const userId = req.user.id;
    const { amount, description, category } = req.body;

    // Find expense by ID
    const expense = await Expense.findById(id);
    if (!expense) return res.status(404).json({ message: "Expense not found" });

    // Ensure the expense belongs to logged-in user
    if (expense.userId.toString() !== userId) {
      return res
        .status(403)
        .json({ message: "Not authorized to update this expense" });
    }

    // Update only the fields that are provided
    if (amount !== undefined) expense.amount = amount;
    if (description !== undefined) expense.description = description;
    if (category !== undefined) expense.category = category;

    const updatedExpense = await expense.save();
    res.json(updatedExpense);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete an expense
export const deleteExpenses = async (req, res) => {
  try {
    const { id } = req.params; // expense ID from URL
    const userId = req.user.id;

    // Find expense
    const expense = await Expense.findById(id);
    if (!expense) return res.status(404).json({ message: "Expense not found" });

    // Ensure the expense belongs to logged-in user
    if (expense.userId.toString() !== userId) {
      return res
        .status(403)
        .json({ message: "Not authorized to delete this expense" });
    }

    await Expense.findByIdAndDelete(id);
    res.json({ message: "Expense deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
