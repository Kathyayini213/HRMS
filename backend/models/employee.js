"use strict";

const { Model } = require("sequelize");

module.exports = (sequelize, DataTypes) => {
  class Employee extends Model {
    static associate(models) {
      Employee.belongsTo(models.Organisation, {
        foreignKey: "organisation_id"
      });
    }
  }

  Employee.init(
    {
      organisation_id: DataTypes.INTEGER,
      name: DataTypes.STRING,
      email: DataTypes.STRING,
      phone: DataTypes.STRING,
      designation: DataTypes.STRING
    },
    {
      sequelize,
      modelName: "Employee",
    }
  );

  return Employee;
};