const router = require('express').Router();
const controller = require('../controllers/userController');

router.post('/all', controller.createUser);
router.get('/all', controller.getAllUsers);
router.get('/:id', controller.getUserById);
router.put('/:id', controller.updateUser);
router.delete('/:id', controller.deleteUser);
module.exports = router;