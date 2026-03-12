const router = require('express').Router();
const controller = require('../controllers/studentController');

router.post('/all', controller.createStudent);
router.get('/all', controller.getAllStudents);
router.get('/:id', controller.getStudentById);
router.put('/:id', controller.updateStudent);
router.delete('/:id', controller.deleteStudent);
module.exports = router;