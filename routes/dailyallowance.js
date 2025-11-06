const express = require("express");
router = express.Router();

const { DailyAllowance } = require("../models");
router.post("/new", async (req, res) => {
  try {
    const dailyallowance = req.body;
    await DailyAllowance.create(dailyallowance);
    res.status(200).send({
      message: "Successfully created",
    });
  } catch (error) {
    res.status(500).send({
      message: "An error occured duirng adding new daillyallowance",
      error,
    });
  }
});

router.get("/", async (req, res) => {
  try {
    const listofDailyAllowance = await DailyAllowance.findAll();
    res.status(200).json(listofDailyAllowance);
  } catch (error) {
    res
      .status(500)
      .send({ Message: "An error while retrieving user data. ", error });
  }
});
router.put("/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const { amount, allowance_date } = req.body;

    const updateDailyAllowance = await DailyAllowance.update(
      {
        amount: amount,
        allowance_date: allowance_date,
      },
      { where: { id: id } }
    );
    res.status(200).send({
      message: "Successfully updated",
      data: updateDailyAllowance,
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
    const deleteDailyAllowance = await DailyAllowance.destroy({
      where: { id: id },
    });
    res.status(200).send({ message: "Delete Successfully", deleted });
  } catch {
    error;
  }
  {
    res.status(500).send({
      message: "An occured while deleting DailyAllowance.",
      error: error.Message,
    });
  }
});
module.exports = router;
