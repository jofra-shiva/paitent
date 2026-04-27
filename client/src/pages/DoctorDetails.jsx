import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-toastify';
import { 
    Calendar as CalendarIcon, 
    Clock, 
    ChevronRight, 
    Loader2, 
    Star, 
    ShieldCheck, 
    Info,
    IndianRupee,
    User
} from 'lucide-react';

const DoctorDetails = () => {
    const { id } = useParams();
    const { user } = useAuth();
    const navigate = useNavigate();
    
    const [doctor, setDoctor] = useState(null);
    const [loading, setLoading] = useState(true);
    const [selectedDate, setSelectedDate] = useState('');
    const [selectedSlot, setSelectedSlot] = useState('');
    const [booking, setBooking] = useState(false);

    useEffect(() => {
        const fetchDoctor = async () => {
            try {
                const res = await api.get(`/doctors/${id}`);
                setDoctor(res.data.data);
            } catch (err) {
                toast.error('Doctor not found');
                navigate('/doctors');
            } finally {
                setLoading(false);
            }
        };
        fetchDoctor();
    }, [id, navigate]);

    const handleBooking = async () => {
        if (!user) {
            toast.info('Please login to book an appointment');
            navigate('/login');
            return;
        }

        if (!selectedDate || !selectedSlot) {
            toast.error('Please select a date and time slot');
            return;
        }

        setBooking(true);
        try {
            await api.post('/appointments', {
                doctorId: id,
                date: selectedDate,
                slot: selectedSlot,
                amount: doctor.fees
            });
            toast.success('Appointment booked successfully!');
            navigate('/dashboard');
        } catch (err) {
            toast.error(err.response?.data?.message || 'Booking failed');
        } finally {
            setBooking(false);
        }
    };

    if (loading) return (
        <div className="flex justify-center items-center h-[80vh]">
            <Loader2 className="animate-spin text-primary-600" size={48} />
        </div>
    );

    return (
        <div className="bg-slate-50 min-h-screen py-12">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    
                    {/* Left Column: Doctor Info */}
                    <div className="lg:col-span-2 space-y-8">
                        <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
                            <div className="flex flex-col md:flex-row gap-8 items-start">
                                <div className="w-32 h-32 rounded-3xl overflow-hidden bg-slate-100 flex-shrink-0 border-4 border-slate-50">
                                    <img src={doctor.userId.image} alt={doctor.userId.name} className="w-full h-full object-cover" />
                                </div>
                                <div className="flex-grow">
                                    <div className="flex flex-wrap items-center gap-3 mb-2">
                                        <h1 className="text-3xl font-bold text-slate-900">{doctor.userId.name}</h1>
                                        <div className="bg-green-100 text-green-700 px-2 py-0.5 rounded text-xs font-bold flex items-center gap-1">
                                            <ShieldCheck size={12} />
                                            VERIFIED
                                        </div>
                                    </div>
                                    <p className="text-xl text-primary-600 font-semibold mb-4">{doctor.specialization}</p>
                                    
                                    <div className="flex flex-wrap gap-6 text-sm text-slate-600 mb-6">
                                        <div className="flex items-center gap-1.5">
                                            <Star size={18} className="text-amber-500" fill="currentColor" />
                                            <span className="font-bold text-slate-900">{doctor.rating || '4.8'}</span>
                                            <span>(120+ reviews)</span>
                                        </div>
                                        <div className="flex items-center gap-1.5">
                                            <Clock size={18} className="text-slate-400" />
                                            <span>{doctor.experience} Years Exp.</span>
                                        </div>
                                    </div>

                                    <div className="p-4 bg-slate-50 rounded-2xl inline-flex items-center gap-3">
                                        <IndianRupee size={20} className="text-slate-900" />
                                        <div>
                                            <p className="text-xs text-slate-500 leading-none">Consultation Fee</p>
                                            <p className="text-lg font-bold text-slate-900">₹{doctor.fees}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="mt-10 pt-10 border-t border-slate-100">
                                <h2 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
                                    <Info size={20} className="text-primary-600" />
                                    About Doctor
                                </h2>
                                <p className="text-slate-600 leading-relaxed">
                                    {doctor.about}
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Booking Widget */}
                    <div className="lg:col-span-1">
                        <div className="bg-white p-6 rounded-3xl shadow-xl border border-slate-100 sticky top-24">
                            <h3 className="text-xl font-bold text-slate-900 mb-6">Book Appointment</h3>
                            
                            <div className="space-y-6">
                                <div>
                                    <label className="label">Select Date</label>
                                    <input 
                                        type="date" 
                                        className="input-field" 
                                        min={new Date().toISOString().split('T')[0]}
                                        value={selectedDate}
                                        onChange={(e) => setSelectedDate(e.target.value)}
                                    />
                                </div>

                                <div>
                                    <label className="label">Select Time Slot</label>
                                    <div className="grid grid-cols-2 gap-2">
                                        {['09:00 AM', '10:00 AM', '11:00 AM', '02:00 PM', '03:00 PM', '04:00 PM'].map(slot => (
                                            <button
                                                key={slot}
                                                onClick={() => setSelectedSlot(slot)}
                                                className={`py-2 text-sm rounded-lg border font-medium transition-all ${
                                                    selectedSlot === slot 
                                                    ? 'bg-primary-600 border-primary-600 text-white shadow-md' 
                                                    : 'border-slate-200 text-slate-600 hover:border-primary-300'
                                                }`}
                                            >
                                                {slot}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                <div className="pt-4 border-t border-slate-100">
                                    <div className="flex justify-between mb-4">
                                        <span className="text-slate-500">Consultation Fee</span>
                                        <span className="font-bold text-slate-900">₹{doctor.fees}</span>
                                    </div>
                                    <button 
                                        onClick={handleBooking}
                                        disabled={booking}
                                        className="btn-primary w-full py-4 flex items-center justify-center gap-2"
                                    >
                                        {booking ? <Loader2 className="animate-spin" /> : 'Confirm Booking'}
                                        {!booking && <ChevronRight size={20} />}
                                    </button>
                                    <p className="text-[10px] text-center text-slate-400 mt-3">
                                        By clicking confirm, you agree to our terms and conditions.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default DoctorDetails;
