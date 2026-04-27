const Appointment = require('../models/Appointment');
const Doctor = require('../models/Doctor');

// Book Appointment
exports.bookAppointment = async (req, res) => {
    try {
        const { doctorId, date, slot, amount } = req.body;

        // Check for existing appointment for the same doctor, date and slot
        const existingAppointment = await Appointment.findOne({
            doctorId,
            date,
            slot,
            status: { $ne: 'cancelled' }
        });

        if (existingAppointment) {
            return res.status(400).json({ success: false, message: 'This time slot is already booked' });
        }

        const appointment = await Appointment.create({
            userId: req.user.id,
            doctorId,
            date,
            slot,
            amount
        });

        res.status(201).json({ success: true, data: appointment });
    } catch (err) {
        res.status(400).json({ success: false, message: err.message });
    }
};

// Get User's Appointments
exports.getMyAppointments = async (req, res) => {
    try {
        const appointments = await Appointment.find({ userId: req.user.id })
            .populate({
                path: 'doctorId',
                populate: { path: 'userId', select: 'name image' }
            })
            .sort('-createdAt');
        
        res.status(200).json({ success: true, count: appointments.length, data: appointments });
    } catch (err) {
        res.status(400).json({ success: false, message: err.message });
    }
};

// Get Doctor's Appointments
exports.getDoctorAppointments = async (req, res) => {
    try {
        const doctor = await Doctor.findOne({ userId: req.user.id });
        if (!doctor) {
            return res.status(404).json({ success: false, message: 'Doctor profile not found' });
        }

        const appointments = await Appointment.find({ doctorId: doctor._id })
            .populate('userId', 'name image email phone')
            .sort('-createdAt');

        res.status(200).json({ success: true, count: appointments.length, data: appointments });
    } catch (err) {
        res.status(400).json({ success: false, message: err.message });
    }
};

// Get Appointment By ID
exports.getAppointmentById = async (req, res) => {
    try {
        const appointment = await Appointment.findById(req.params.id)
            .populate('userId', 'name email')
            .populate({
                path: 'doctorId',
                populate: { path: 'userId', select: 'name' }
            });

        if (!appointment) {
            return res.status(404).json({ success: false, message: 'Appointment not found' });
        }

        res.status(200).json({ success: true, data: appointment });
    } catch (err) {
        res.status(400).json({ success: false, message: err.message });
    }
};

// Update Appointment Status
exports.updateAppointmentStatus = async (req, res) => {
    try {
        const { status } = req.body;
        let appointment = await Appointment.findById(req.params.id);

        if (!appointment) {
            return res.status(404).json({ success: false, message: 'Appointment not found' });
        }

        // Only doctor or admin can confirm/complete
        // Patient can only cancel
        if (req.user.role === 'patient' && status !== 'cancelled') {
            return res.status(401).json({ success: false, message: 'Not authorized to perform this action' });
        }

        appointment = await Appointment.findByIdAndUpdate(req.params.id, { status }, {
            new: true,
            runValidators: true
        });

        res.status(200).json({ success: true, data: appointment });
    } catch (err) {
        res.status(400).json({ success: false, message: err.message });
    }
};
