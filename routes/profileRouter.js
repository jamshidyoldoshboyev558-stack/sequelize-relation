const router = require('express').Router();
const controller = require('../controllers/profileController');

router.post('/all', controller.createProfile);
router.get('/all', controller.getAllProfiles);
router.get('/:id', controller.getProfileById);
router.put('/:id', controller.updateProfile);
router.delete('/:id', controller.deleteProfile);
module.exports = router;