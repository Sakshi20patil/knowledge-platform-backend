const SequelizeLib = require('sequelize');
const sequelize = require('../config/db');

// User.js model
const User = sequelize.define('user', {
    username: { type: SequelizeLib.DataTypes.STRING(100), allowNull: false },
    email: { type: SequelizeLib.DataTypes.STRING(150), allowNull: false, unique: true },
    password: { type: SequelizeLib.DataTypes.STRING(255), allowNull: false },
}, {
    tableName: 'users',   // <- must match your MySQL table name
    createdAt: 'created_at', // use your existing column
    updatedAt: false
});

module.exports = User;

