const express = require("express");
router = express.Router();

const { Expense } = require("../models");
router.post("/new", async (req, res) => {
  try {
    const expense = req.body;
    await Expense.create(expense);
    res.status(200).send({
      message: "Successfully created",
    });
  } catch (error) {
    res.status(500).send({
      message: "An error occured during adding new expense",
      error,
    });
  }
});
router.get("/", async (req, res) => {
  try {
    const listofExpense = await Expense.findAll();
    res.status(200).json(listofExpense);
  } catch (error) {
    res
      .status(500)
      .send({ Message: "An error while retrieving user data. ", error });
  }
});
router.put("/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const { amount, description, expense_date } = req.body;

    const updateExpense = await Expense.update(
      {
        amount: amount,
        description: description,
        expense_date: expense_date,
      },
      { where: { id: id } }
    );
    res.status(200).send({
      message: "Successfully updated",
      data: updateExpense,
    });
  } catch (error) {
    res.status(500).send({
      message: "An error occured when updating category record.",
      error,
    });
  }
});
router.delete("/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const deleteExpense = await Expense.destroy({
      where: { id: id },
    });
    res
      .status(200)
      .send({ message: "Delete Successfully", Expense: deleteExpense });
  } catch {
    error;
  }
  {
    res
      .status(500)
      .send({ message: "An occured while deleting expense.", error });
  }
});
module.exports = router;
