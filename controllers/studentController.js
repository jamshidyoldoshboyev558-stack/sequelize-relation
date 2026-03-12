const { Student } = require('../models/relationsModel');

exports.getAllStudents = async (req, res) => {
    try {
        const students = await Student.findAll();
        res.json(students);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
};
exports.createStudent = async (req, res) => {
    try {
        const students = req.body;
        const newStudent = await Student.create(students);
        res.status(201).json(newStudent);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
};
exports.getStudentById = async (req, res) => {
    try {
        const students = await Student.finById(req.params.id);
        if (!students) {
            return res.status(404).json({ error: 'User not found' });
        } else {
            res.status(201).json(students);
        }
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
};
exports.updateStudent = async (req, res) => {
    try {
        const students = await Student.findAll(req.params.id);
        if (!students) {
            return res.status(404).json({ error: 'User not found' });
        } else {
            res.status(201).json(students);
        }
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
};
exports.deleteStudent = async (req, res) => {
    try {
        const students = await Student.finById(req.params.id);
        if (!students) {
            return res.status(404).json({ error: 'User not found' });
        } else {
            res.status(201).json(students);
        }
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
};