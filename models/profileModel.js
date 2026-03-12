const { DataTypes } = require('sequelize');
const sequelize = require('../sequelize');
const Profile = sequelize.define('Profile', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  bio: {
    type: DataTypes.TEXT,
  },
  age: {
    type: DataTypes.INTEGER
  }
});

module.exports = Profile;