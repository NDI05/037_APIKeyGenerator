'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class ApiKey extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      ApiKey.hasOne(models.User, { foreignKey: 'apiKeyId' });
    }
  }
  ApiKey.init({
    keyValue: DataTypes.STRING,
    status: DataTypes.ENUM('valid', 'invalid'),
    outOfDate: DataTypes.DATE
  }, {
    sequelize,
    modelName: 'ApiKey',
  });
  return ApiKey;
};