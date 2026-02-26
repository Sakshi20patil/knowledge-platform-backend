const { Sequelize } = require('sequelize');

const sequelize = new Sequelize('knowledge_platform', 'root', 'root', {
    host: 'localhost',
    dialect: 'mysql',
});

module.exports = sequelize;