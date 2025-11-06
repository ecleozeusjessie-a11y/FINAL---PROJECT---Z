const express = require("express");
router = express.Router();

const { User } = require("../models");

router.post("/new", async (req, res) => {
  try {
    const user = req.body;
    await User.create(user);
    res.status(200).send({
      message: "Successfully created",
    });
  } catch (error) {
    res.status(500).send({
      message: "An error occured during adding new user",
      error,
    });
  }
});

router.get("/", async (req, res) => {
  try {
    const listofUser = await User.findAll();
    res.status(200).json(listofUser);
  } catch (error) {
    res
      .status(500)
      .send({ Message: "An error while retrieving user data. ", error });
  }
});

router.put("/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const { name, password } = req.body;

    const updateUser = await User.update(
      {
        name: name,
        password: password,
      },
      { where: { id: id } }
    );
    res.status(200).send({
      message: "Successfully updated",
      data: updateUser,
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
    const deleteUser = await User.destroy({
      where: { id: id },
    });
    res.status(200).send({ message: "Delete Successfully", User: deleteUser });
  } catch {
    error;
  }
  {
    res.status(500).send({ message: "An occured while deleting user.", error });
  }
});

module.exports = router;
