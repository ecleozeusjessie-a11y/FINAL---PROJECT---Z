module.exports = (sequelize, DataTypes) => {
  const Category = sequelize.define("Category", {
    name: {
      type: DataTypes.STRING,
      allownull: false,
    },
  });
  Category.associate = (models) => {
    Category.hasMany(models.Expense);
  };
  return Category;
};
