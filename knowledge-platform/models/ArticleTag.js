const SequelizeLib = require('sequelize');
const sequelize = require('../config/db');
const Article = require('./Article');
const Tag = require('./Tag');

const ArticleTag = sequelize.define('article_tags', {
    article_id: {
        type: SequelizeLib.DataTypes.BIGINT,
        primaryKey: true,
        references: { model: 'articles', key: 'id' }
    },
    tag_id: {
        type: SequelizeLib.DataTypes.BIGINT,
        primaryKey: true,
        references: { model: 'tags', key: 'id' }
    }
}, {
    timestamps: false
});

// Set up many-to-many relationships
Article.belongsToMany(Tag, { through: ArticleTag, foreignKey: 'article_id', as: 'tags' });
Tag.belongsToMany(Article, { through: ArticleTag, foreignKey: 'tag_id', as: 'articles' });

module.exports = ArticleTag;