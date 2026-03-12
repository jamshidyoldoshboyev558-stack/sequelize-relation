const { Profile } = require('../models/relationsModel');

exports.getAllProfiles = async (req, res) => {
    try {
        const profiles = await Profile.findAll();
        res.json(profiles);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
};
exports.createProfile = async (req, res) => {
    try {
        const profiles = req.body;
        const newProfile = await Profile.create(profiles);
        res.status(201).json(newProfile);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
};
exports.getProfileById = async (req, res) => {
    try {
        const profiles = await Profile.finById(req.params.id);
        if (!profiles) {
            return res.status(404).json({ error: 'User not found' });
        } else {
            res.status(201).json(profiles);
        }
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Internal Server Error' })
    }
};
exports.updateProfile = async (req, res) => {
    try {
        const profiles = await Profile.finById(req.params.id);
        if (!profiles) {
            return res.status(404).json({ error: 'User not found' });
        } else {
            res.status(201).json(profiles);
        }
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
};
exports.deleteProfile = async (req, res) => {
    try {
        const profiles = await Profile.finById(req.params.id);
        if (!profiles) {
            return res.status(404).json(profiles);
        } else {
            res.status(201).json(profiles);
        }
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
};