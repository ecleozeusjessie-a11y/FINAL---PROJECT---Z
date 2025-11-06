module.exports = (sequelize, DataTypes) => {
  const User = sequelize.define("User", {
    name: {
      type: DataTypes.STRING,
      allownull: false,
    },
    password: {
      type: DataTypes.STRING,
      allownull: false,
    },
  });
  //User has many transaction
  User.associate = (models) => {
    User.hasMany(models.DailyAllowance);
    User.hasMany(models.Expense);
  };
  return User;
};
