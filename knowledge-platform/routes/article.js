const express = require('express');
const router = express.Router();
const { Op } = require('sequelize');

const Article = require('../models/Article');
const User = require('../models/User');
const Tag = require('../models/Tag');
const ArticleTag = require('../models/ArticleTag');
const auth = require('../middleware/auth');

// ----------------------------
// Create Article (Protected)
// ----------------------------
router.post('/', auth, async (req, res) => {
    try {
        const { title, content, category, tags } = req.body;

        const article = await Article.create({
            title,
            content,
            category,
            author_id: req.user.id,
            is_published: true
        });

        // Link tags
        if (tags && tags.length > 0) {
            for (let i = 0; i < tags.length; i++) {
                const [tag] = await Tag.findOrCreate({ where: { name: tags[i] } });
                await ArticleTag.create({ article_id: article.id, tag_id: tag.id });
            }
        }

        const result = await Article.findOne({
            where: { id: article.id },
            include: [
                { model: User, as: 'author', attributes: ['id','username','email'] },
                { model: Tag, as: 'tags' }
            ]
        });

        res.json(result);

    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

// ----------------------------
// Get All Articles with Search & Filter
// ----------------------------
router.get('/', async (req, res) => {
    try {
        const search = req.query.search || '';
        const category = req.query.category || null;

        const whereClause = {};
        if (category) whereClause.category = category;
        if (search) {
            whereClause[Op.or] = [
                { title: { [Op.like]: `%${search}%` } },
                { content: { [Op.like]: `%${search}%` } }
            ];
        }

        const articles = await Article.findAll({
            where: whereClause,
            include: [
                { model: User, as: 'author', attributes: ['id','username'] },
                {
                    model: Tag,
                    as: 'tags',
                    where: search ? { name: { [Op.like]: `%${search}%` } } : undefined,
                    required: false
                }
            ],
            order: [['created_at', 'DESC']]
        });

        res.json(articles);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

// ----------------------------
// Get Single Article by ID
// ----------------------------
router.get('/:id', async (req, res) => {
    try {
        const article = await Article.findOne({
            where: { id: req.params.id },
            include: [
                { model: User, as: 'author', attributes: ['id','username','email'] },
                { model: Tag, as: 'tags' }
            ]
        });

        if (!article) return res.status(404).json({ error: 'Article not found' });

        res.json(article);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

// ----------------------------
// Update Article (Protected, Author Only)
// ----------------------------
router.put('/:id', auth, async (req, res) => {
    try {
        const article = await Article.findByPk(req.params.id);
        if (!article) return res.status(404).json({ error: 'Article not found' });

        if (article.author_id !== req.user.id)
            return res.status(403).json({ error: 'You are not the author' });

        const { title, content, category, tags } = req.body;

        await article.update({ title, content, category });

        if (tags) {
            // Remove old tags
            await ArticleTag.destroy({ where: { article_id: article.id } });

            // Add new tags
            for (let i = 0; i < tags.length; i++) {
                const [tag] = await Tag.findOrCreate({ where: { name: tags[i] } });
                await ArticleTag.create({ article_id: article.id, tag_id: tag.id });
            }
        }

        const result = await Article.findOne({
            where: { id: article.id },
            include: [
                { model: User, as: 'author', attributes: ['id','username','email'] },
                { model: Tag, as: 'tags' }
            ]
        });

        res.json(result);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

// ----------------------------
// Delete Article (Protected, Author Only)
// ----------------------------
router.delete('/:id', auth, async (req, res) => {
    try {
        const article = await Article.findByPk(req.params.id);
        if (!article) return res.status(404).json({ error: 'Article not found' });

        if (article.author_id !== req.user.id)
            return res.status(403).json({ error: 'You are not the author' });

        await article.destroy();
        res.json({ message: 'Article deleted successfully' });
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

// ----------------------------
// Get Articles for Logged-in User
router.get('/user', auth, async (req, res) => {
    const articles = await Article.findAll({
        where: { author_id: req.user.id },
        include: [
            { model: User, as: 'author', attributes: ['id','username','email'] },
            { model: Tag, as: 'tags' }
        ],
        order: [['created_at', 'DESC']]
    });
    res.json(articles);
});

module.exports = router;