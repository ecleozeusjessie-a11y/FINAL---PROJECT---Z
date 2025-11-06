const express = require("express");
router = express.Router();

const { Category } = require("../models");
router.post("/new", async (req, res) => {
  try {
    const category = req.body;
    await Category.create(category);
    res.status(200).send({
      message: "Successfully created",
    });
  } catch (error) {
    res.status(500).send({
      message: "An error occured during adding new category",
      error,
    });
  }
});
router.get("/", async (req, res) => {
  try {
    const listofCategory = await Category.findAll();
    res.status(200).json(listofCategory);
  } catch (error) {
    res
      .status(500)
      .send({ Message: "An error while retrieving user data. ", error });
  }
});
router.put("/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const { name } = req.body;

    const updateCategory = await Category.update(
      {
        name: name,
      },
      { where: { id: id } }
    );
    res.status(200).send({
      message: "Successfully updated",
      data: updateCategory,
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
    const deleteCategory = await Category.destroy({
      where: { id: id },
    });
    res.status(200).send({ message: "Delete Successfully", deleted });
  } catch {
    error;
  }
  {
    res.status(500).send({
      message: "An occured while deleting Category.",
      error: error.Message,
    });
  }
});
module.exports = router;
