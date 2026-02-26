const SequelizeLib = require('sequelize');
const sequelize = require('../config/db');

const Tag = sequelize.define('tags', {
    id: { type: SequelizeLib.DataTypes.BIGINT, primaryKey: true, autoIncrement: true },
    name: { type: SequelizeLib.DataTypes.STRING(100), allowNull: false, unique: true }
}, {
    timestamps: false
});

module.exports = Tag;