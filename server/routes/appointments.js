const express = require('express');
const { 
    bookAppointment, 
    getMyAppointments, 
    getDoctorAppointments,
    updateAppointmentStatus,
    getAppointmentById
} = require('../controllers/appointments');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

router.post('/', protect, authorize('patient'), bookAppointment);
router.get('/my', protect, authorize('patient'), getMyAppointments);
router.get('/doctor', protect, authorize('doctor'), getDoctorAppointments);
router.get('/:id', protect, getAppointmentById);
router.put('/:id', protect, updateAppointmentStatus);

module.exports = router;
