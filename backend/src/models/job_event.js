'use strict';
// const {
//   Model
// } = require('sequelize');
import { Model } from "sequelize";
export default (sequelize, DataTypes) => {
  class Job_Event extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  Job_Event.init({
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },
    job_id: {
      type: DataTypes.UUID,
      allowNull: false

    },
    type: {
      type: DataTypes.ENUM(
        'CREATED',
        'UPDATED',
        'COMMENTED',
        'STATUS_CHANGED'
      ),
      allowNull: false
    },

    messate: DataTypes.STRING,
    meta: DataTypes.JSON
  }, {
    sequelize,
    modelName: 'Job_Event',
    timestamps: false,
    createdAt: "created_at",
  
    paranoid: true
  });
  return Job_Event;
};