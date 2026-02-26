const SequelizeLib = require('sequelize');
const sequelize = require('../config/db');
const User = require('./User');

const Article = sequelize.define('articles', {
    id: { type: SequelizeLib.DataTypes.BIGINT, primaryKey: true, autoIncrement: true },
    title: { type: SequelizeLib.DataTypes.STRING(255), allowNull: false },
    content: { type: SequelizeLib.DataTypes.TEXT('long'), allowNull: false },
    summary: { type: SequelizeLib.DataTypes.TEXT },
    category: { type: SequelizeLib.DataTypes.STRING(100) },
    author_id: { type: SequelizeLib.DataTypes.BIGINT },
    is_published: { type: SequelizeLib.DataTypes.BOOLEAN, defaultValue: true },
    created_at: { type: SequelizeLib.DataTypes.DATE, defaultValue: SequelizeLib.NOW },
}, {
    timestamps: false
});

// Relationship
Article.belongsTo(User, { foreignKey: 'author_id', as: 'author' });

module.exports = Article;