const { Course } = require('../models/relationsModel');

// Get all courses
exports.getAllCourses = async (req, res) => {
    try {
        const courses = await Course.findAll();
        res.status(201).json(courses);
    } catch (error) {
        console.log(error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
};
exports.createCourse = async (req, res) => {
    try {
        const courses = req.body;
        const newCourse = await Course.create(courses);
        res.status(201).json(newCourse);
    } catch (error) {
        console.log(error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
};
exports.getCourseById = async (req, res) => {
    try {
        const courses = await Course.findById(req.params.id);
        if (!courses) {
            return res.status(404).json({ error: 'User not found' });
        } else {
            res.status(200).json(courses);
        }
    } catch (error) {
        console.error(error)
        res.status(500).json({ error: 'Internal Server Error' });
    }
};
exports.updateCourse = async (req, res) => {
    try {
        const courses = await Course.findById(req.params.id);
        if (!courses) {
            return res.status(404).json({ error: 'User not found' });
        } else {
            res.status(201).json(courses);
        }
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Internal Server Error' })
    }
};
exports.deleteCourse = async (req, res) => {
    try {
        const courses = await Course.findById(req.params.id);
        if (!courses) {
            return res.status(404).json({ error: 'User not found' });
        } else {
            res.status(200).json(courses);
        }
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Internal Server Error' })
    }
};