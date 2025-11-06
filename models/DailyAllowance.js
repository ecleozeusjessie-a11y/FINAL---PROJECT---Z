module.exports = (sequelize, DataTypes) => {
  const DailyAllowance = sequelize.define("DailyAllowance", {
    amount: {
      type: DataTypes.DECIMAL(10, 2),
      allownull: false,
    },
    allowance_date: {
      type: DataTypes.DATE,
      allownull: false,
    },
  });
  DailyAllowance.associate = (models) => {
    DailyAllowance.belongsTo(models.User);
  };
  return DailyAllowance;
};
