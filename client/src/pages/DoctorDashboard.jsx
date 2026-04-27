import React, { useState, useEffect } from 'react';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-toastify';
import { 
    Calendar, 
    Check, 
    X, 
    Loader2, 
    User, 
    Clock, 
    Settings,
    LayoutDashboard,
    PlusCircle,
    Stethoscope
} from 'lucide-react';

const DoctorDashboard = () => {
    const { user } = useAuth();
    const [appointments, setAppointments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [doctorProfile, setDoctorProfile] = useState(null);
    const [isCreatingProfile, setIsCreatingProfile] = useState(false);
    
    // Profile Form State
    const [profileForm, setProfileForm] = useState({
        specialization: '',
        experience: '',
        fees: '',
        about: ''
    });

    useEffect(() => {
        const fetchData = async () => {
            try {
                // Try fetching profile
                const profileRes = await api.get(`/doctors/user/${user.id}`);
                setDoctorProfile(profileRes.data.data);
                
                // Fetch appointments
                const appRes = await api.get('/appointments/doctor');
                setAppointments(appRes.data.data);
            } catch (err) {
                if (err.response?.status === 404) {
                    setIsCreatingProfile(true);
                }
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, [user.id]);

    const handleProfileSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await api.post('/doctors', profileForm);
            setDoctorProfile(res.data.data);
            setIsCreatingProfile(false);
            toast.success('Profile created! Waiting for admin approval.');
        } catch (err) {
            toast.error(err.response?.data?.message || 'Failed to create profile');
        }
    };

    const updateStatus = async (id, status) => {
        try {
            await api.put(`/appointments/${id}`, { status });
            toast.success(`Appointment ${status}`);
            setAppointments(appointments.map(app => 
                app._id === id ? { ...app, status } : app
            ));
        } catch (err) {
            toast.error('Failed to update status');
        }
    };

    if (loading) return (
        <div className="flex justify-center items-center h-[80vh]">
            <Loader2 className="animate-spin text-primary-600" size={48} />
        </div>
    );

    if (isCreatingProfile) {
        return (
            <div className="max-w-2xl mx-auto py-12 px-4">
                <div className="bg-white p-8 rounded-3xl shadow-xl border border-slate-100">
                    <h2 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-2">
                        <Stethoscope className="text-primary-600" />
                        Complete Your Doctor Profile
                    </h2>
                    <form onSubmit={handleProfileSubmit} className="space-y-4">
                        <div>
                            <label className="label">Specialization</label>
                            <input 
                                type="text" 
                                className="input-field" 
                                placeholder="e.g. Cardiologist"
                                value={profileForm.specialization}
                                onChange={(e) => setProfileForm({...profileForm, specialization: e.target.value})}
                                required
                            />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="label">Experience (Years)</label>
                                <input 
                                    type="number" 
                                    className="input-field" 
                                    value={profileForm.experience}
                                    onChange={(e) => setProfileForm({...profileForm, experience: e.target.value})}
                                    required
                                />
                            </div>
                            <div>
                                <label className="label">Consultation Fee (₹)</label>
                                <input 
                                    type="number" 
                                    className="input-field" 
                                    value={profileForm.fees}
                                    onChange={(e) => setProfileForm({...profileForm, fees: e.target.value})}
                                    required
                                />
                            </div>
                        </div>
                        <div>
                            <label className="label">About Me</label>
                            <textarea 
                                className="input-field min-h-[120px]" 
                                value={profileForm.about}
                                onChange={(e) => setProfileForm({...profileForm, about: e.target.value})}
                                required
                            />
                        </div>
                        <button type="submit" className="btn-primary w-full py-4 mt-4">Create Profile</button>
                    </form>
                </div>
            </div>
        );
    }

    return (
        <div className="bg-slate-50 min-h-screen py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
                    <div className="flex items-center gap-4">
                        <img src={user.image} className="w-16 h-16 rounded-2xl object-cover border-2 border-white shadow-sm" alt="" />
                        <div>
                            <h1 className="text-3xl font-bold text-slate-900">Dr. {user.name}</h1>
                            <p className="text-slate-500 font-medium">{doctorProfile?.specialization} • {doctorProfile?.isApproved ? 'Verified' : 'Pending Approval'}</p>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Appointments List */}
                    <div className="lg:col-span-2">
                        <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
                            <div className="px-8 py-6 border-b border-slate-100">
                                <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                                    <Calendar size={20} className="text-primary-600" />
                                    Upcoming Appointments
                                </h2>
                            </div>
                            
                            <div className="divide-y divide-slate-50">
                                {appointments.length > 0 ? (
                                    appointments.map(app => (
                                        <div key={app._id} className="p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 hover:bg-slate-50 transition-colors">
                                            <div className="flex items-center gap-4">
                                                <div className="w-12 h-12 rounded-full bg-primary-100 flex items-center justify-center text-primary-700 font-bold">
                                                    {app.userId.name.charAt(0)}
                                                </div>
                                                <div>
                                                    <p className="font-bold text-slate-900">{app.userId.name}</p>
                                                    <div className="flex items-center gap-3 text-sm text-slate-500">
                                                        <span className="flex items-center gap-1"><Calendar size={14} /> {app.date}</span>
                                                        <span className="flex items-center gap-1"><Clock size={14} /> {app.slot}</span>
                                                    </div>
                                                </div>
                                            </div>
                                            
                                            <div className="flex items-center gap-2 w-full sm:w-auto">
                                                {app.status === 'pending' ? (
                                                    <>
                                                        <button 
                                                            onClick={() => updateStatus(app._id, 'confirmed')}
                                                            className="flex-grow sm:flex-grow-0 p-2 bg-green-50 text-green-600 rounded-lg hover:bg-green-100 transition-colors"
                                                            title="Accept"
                                                        >
                                                            <Check size={20} />
                                                        </button>
                                                        <button 
                                                            onClick={() => updateStatus(app._id, 'cancelled')}
                                                            className="flex-grow sm:flex-grow-0 p-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors"
                                                            title="Reject"
                                                        >
                                                            <X size={20} />
                                                        </button>
                                                    </>
                                                ) : (
                                                    <div className="flex items-center gap-3">
                                                        <span className={`px-3 py-1 rounded-full text-xs font-bold capitalize ${
                                                            app.status === 'completed' ? 'bg-green-100 text-green-700' : 
                                                            app.status === 'cancelled' ? 'bg-red-100 text-red-700' : 'bg-blue-100 text-blue-700'
                                                        }`}>
                                                            {app.status}
                                                        </span>
                                                        {app.status === 'confirmed' && (
                                                            <button 
                                                                onClick={() => updateStatus(app._id, 'completed')}
                                                                className="text-primary-600 hover:underline text-sm font-bold"
                                                            >
                                                                Mark Done
                                                            </button>
                                                        )}
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    ))
                                ) : (
                                    <div className="py-12 text-center text-slate-500">No appointments scheduled.</div>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Stats/Quick Info */}
                    <div className="lg:col-span-1 space-y-6">
                        <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
                            <h3 className="font-bold text-slate-900 mb-4">Earnings</h3>
                            <p className="text-3xl font-extrabold text-primary-600">₹{appointments.filter(a => a.status === 'completed').reduce((acc, curr) => acc + curr.amount, 0)}</p>
                            <p className="text-sm text-slate-500 mt-1">Total from completed appointments</p>
                        </div>
                        
                        <div className="bg-slate-900 text-white p-6 rounded-3xl shadow-lg relative overflow-hidden">
                            <div className="relative z-10">
                                <h3 className="font-bold mb-2">Need Help?</h3>
                                <p className="text-slate-400 text-sm mb-4">Contact admin for profile updates or technical issues.</p>
                                <button className="text-sm font-bold text-primary-400 hover:text-primary-300">Support Center &rarr;</button>
                            </div>
                            <Stethoscope className="absolute -right-4 -bottom-4 text-white/10 w-24 h-24" />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DoctorDashboard;
