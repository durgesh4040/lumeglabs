'use strict';
// const {
//   Model
// } = require('sequelize');
import { Model } from "sequelize";
export default  (sequelize, DataTypes) => {
  class Jobs extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  Jobs.init({
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },
    title: {
      type: DataTypes.STRING(80),
      allowNull: false,
      validate: {
        len: [3, 80]
      }
    },
    description: {
      type: DataTypes.STRING(500),
      allowNull: true
    },
    priority: {
      type: DataTypes.ENUM("P0,P1,P2"),
      defaultValue: "P0",
      allowNull: false
    },
    status: {
      type: DataTypes.ENUM("OPEN", "IN_PROGRESS", "BLOCKED", "DONE"),
      defaultValue: "OPEN",
      allowNull: false
    },
    tags: {
      type: DataTypes.JSON,
      allowNull: false,
      defaultValue: []
    },
    assignee: {
      type: DataTypes.STRING,
      allowNull: true
    },
    due_date: {
      type: DataTypes.DATE,
      allowNull: true
    }
  }, {
    sequelize,
    modelName: 'Jobs',
    paranoid: true
  });
  return Jobs;
};