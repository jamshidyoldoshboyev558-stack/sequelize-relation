const router = require('express').Router();
const controller = require('../controllers/courseController');

router.post('/', controller.createCourse);
router.get('/course', controller.getAllCourses);
router.get('/:id', controller.getCourseById);
router.put('/:id', controller.updateCourse);
router.delete('/:id', controller.deleteCourse);
module.exports = router;