const Doctor = require('../models/Doctor');
const User = require('../models/User');

// Get all doctors
exports.getDoctors = async (req, res) => {
    try {
        const doctors = await Doctor.find({ isApproved: true }).populate('userId', 'name image');
        res.status(200).json({ success: true, count: doctors.length, data: doctors });
    } catch (err) {
        res.status(400).json({ success: false, message: err.message });
    }
};

// Get single doctor
exports.getDoctor = async (req, res) => {
    try {
        const doctor = await Doctor.findById(req.params.id).populate('userId', 'name image email phone');
        if (!doctor) {
            return res.status(404).json({ success: false, message: 'Doctor not found' });
        }
        res.status(200).json({ success: true, data: doctor });
    } catch (err) {
        res.status(400).json({ success: false, message: err.message });
    }
};

// Get doctor by User ID
exports.getDoctorByUserId = async (req, res) => {
    try {
        const doctor = await Doctor.findOne({ userId: req.params.userId }).populate('userId', 'name image email phone');
        if (!doctor) {
            return res.status(404).json({ success: false, message: 'Doctor profile not found' });
        }
        res.status(200).json({ success: true, data: doctor });
    } catch (err) {
        res.status(400).json({ success: false, message: err.message });
    }
};

// Create doctor profile
exports.createDoctorProfile = async (req, res) => {
    try {
        req.body.userId = req.user.id;

        // Check if profile already exists
        const existingProfile = await Doctor.findOne({ userId: req.user.id });
        if (existingProfile) {
            return res.status(400).json({ success: false, message: 'Doctor profile already exists' });
        }

        const doctor = await Doctor.create(req.body);
        res.status(201).json({ success: true, data: doctor });
    } catch (err) {
        res.status(400).json({ success: false, message: err.message });
    }
};

// Update doctor profile
exports.updateDoctorProfile = async (req, res) => {
    try {
        let doctor = await Doctor.findById(req.params.id);

        if (!doctor) {
            return res.status(404).json({ success: false, message: 'Doctor not found' });
        }

        // Make sure user is doctor owner or admin
        if (doctor.userId.toString() !== req.user.id && req.user.role !== 'admin') {
            return res.status(401).json({ success: false, message: 'Not authorized to update this profile' });
        }

        doctor = await Doctor.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true
        });

        res.status(200).json({ success: true, data: doctor });
    } catch (err) {
        res.status(400).json({ success: false, message: err.message });
    }
};
