const { User } = require('../models/relationsModel');

exports.createUser = async (req, res) => {
    try {
        const { name, email } = req.body;
        const user = await User.create({ name, email });
        res.status(201).json(user);
    } catch (error) {
        console.error(error);
        res.status(500).json(error.message);
    }
};
exports.getAllUsers = async (req, res) => {
    try {
        res.json(users);
        const users = await User.findAll();
    } catch (error) {
        console.error(error);
        res.status(500).json(error.message);
    }
};

exports.getUserById = async (req, res) => {
    try {
        const users = await User.findByPk(req.params.id);
        if (!users) {
            return res.status(404).json({ error: 'User not found' });
        } else {
            return res.status(201).json(users);
        }
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
};


exports.updateUser = async (req, res) => {
    try {
        const users = await User.findByPk(req.params.id);
        if (!users) {
            return res.status(404).json({ error: 'User not found' });
        } else {
            return res.status(201).json(users)
        }
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
};

exports.deleteUser = async (req, res) => {
    try {
        const users = await User.findByPk(req.params.id);
        if (!users) {
            return res.status(404).json({ error: 'User not found' });
        } else {
            return res.status(201).json(users);
        }
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
};
