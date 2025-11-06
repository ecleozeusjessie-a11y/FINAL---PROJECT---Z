module.exports = (sequelize, DataTypes) => {
  const Expense = sequelize.define("Expense", {
    amount: {
      type: DataTypes.DECIMAL(10, 2),
      allownull: false,
    },
    description: {
      type: DataTypes.STRING,
      allownull: false,
    },
    expense_date: {
      type: DataTypes.DATE,
      allownull: false,
    },
  });
  Expense.associate = (models) => {
    Expense.belongsTo(models.User);
    Expense.belongsTo(models.Category);
  };
  return Expense;
};
