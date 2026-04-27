const express = require('express');
const { 
    getDoctors, 
    getDoctor, 
    createDoctorProfile, 
    updateDoctorProfile,
    getDoctorByUserId
} = require('../controllers/doctors');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

router.get('/', getDoctors);
router.get('/:id', getDoctor);
router.get('/user/:userId', getDoctorByUserId);

router.post('/', protect, authorize('doctor'), createDoctorProfile);
router.put('/:id', protect, authorize('doctor', 'admin'), updateDoctorProfile);

module.exports = router;
