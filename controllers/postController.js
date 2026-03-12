const { Post } = require('../models/relationsModel');

exports.createPost = async (req, res) => {
    try {
        const { title, content } = req.body;
        const post = await Post.create({ title, content });
        res.status(201).json(post);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
};
exports.getAllPosts = async (req, res) => {
    try {
        const posts = await Post.findAll();
        res.json(posts);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
};
exports.getPostById = async (req, res) => {
    try {
        const posts = await Post.findById(req.params.id);
        if (!posts) {
            return res.status(404).json({ error: 'User not found' })
        } else {
            res.status(200).json(posts);
        }
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
};
exports.updatePost = async (req, res) => {
    try {
        const posts = await Post.findById(req.params.id);
        if (!posts) {
            return res.status(404).json({ error: 'User not found' });
        } else {
            res.status(500).json(posts);
        }
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
};
exports.deletePost = async (req, res) => {
    try {
        const posts = await Post.findById(req.params.id);
        if (!posts) {
            return res.status(404).json({ error: 'User not found' });
        } else {
            res.status(200).json(posts);
        }
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Internal Server Error' })
    }
};