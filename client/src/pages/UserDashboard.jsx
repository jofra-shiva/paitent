import React, { useState, useEffect } from 'react';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-toastify';
import { 
    Calendar, 
    Clock, 
    MapPin, 
    XCircle, 
    CheckCircle2, 
    Loader2, 
    User, 
    History,
    IndianRupee
} from 'lucide-react';

const UserDashboard = () => {
    const { user } = useAuth();
    const [appointments, setAppointments] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchAppointments = async () => {
            try {
                const res = await api.get('/appointments/my');
                setAppointments(res.data.data);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchAppointments();
    }, []);

    const cancelAppointment = async (id) => {
        if (!window.confirm('Are you sure you want to cancel this appointment?')) return;
        
        try {
            await api.put(`/appointments/${id}`, { status: 'cancelled' });
            toast.success('Appointment cancelled');
            setAppointments(appointments.map(app => 
                app._id === id ? { ...app, status: 'cancelled' } : app
            ));
        } catch (err) {
            toast.error('Failed to cancel appointment');
        }
    };

    if (loading) return (
        <div className="flex justify-center items-center h-[80vh]">
            <Loader2 className="animate-spin text-primary-600" size={48} />
        </div>
    );

    return (
        <div className="bg-slate-50 min-h-screen py-12">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
                    <div>
                        <h1 className="text-3xl font-bold text-slate-900">Patient Dashboard</h1>
                        <p className="text-slate-500">Welcome back, {user.name}</p>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                    {/* Stats */}
                    <div className="lg:col-span-1 space-y-4">
                        <StatCard 
                            icon={<Calendar className="text-blue-600" />} 
                            label="Total Bookings" 
                            value={appointments.length} 
                        />
                        <StatCard 
                            icon={<CheckCircle2 className="text-green-600" />} 
                            label="Completed" 
                            value={appointments.filter(a => a.status === 'completed').length} 
                        />
                        <StatCard 
                            icon={<XCircle className="text-red-600" />} 
                            label="Cancelled" 
                            value={appointments.filter(a => a.status === 'cancelled').length} 
                        />
                    </div>

                    {/* Appointments List */}
                    <div className="lg:col-span-3">
                        <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
                            <div className="px-8 py-6 border-b border-slate-100 flex items-center justify-between">
                                <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                                    <History size={20} className="text-primary-600" />
                                    Appointment History
                                </h2>
                            </div>

                            <div className="overflow-x-auto">
                                <table className="w-full text-left">
                                    <thead className="bg-slate-50 text-slate-500 text-xs uppercase font-semibold">
                                        <tr>
                                            <th className="px-8 py-4">Doctor</th>
                                            <th className="px-8 py-4">Date & Time</th>
                                            <th className="px-8 py-4">Amount</th>
                                            <th className="px-8 py-4">Status</th>
                                            <th className="px-8 py-4 text-right">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-slate-50">
                                        {appointments.length > 0 ? (
                                            appointments.map((app) => (
                                                <tr key={app._id} className="hover:bg-slate-50/50 transition-colors">
                                                    <td className="px-8 py-5">
                                                        <div className="flex items-center gap-3">
                                                            <img 
                                                                src={app.doctorId.userId.image} 
                                                                className="w-10 h-10 rounded-full object-cover" 
                                                                alt="" 
                                                            />
                                                            <div>
                                                                <p className="font-semibold text-slate-900">{app.doctorId.userId.name}</p>
                                                                <p className="text-xs text-slate-500">Cardiologist</p>
                                                            </div>
                                                        </div>
                                                    </td>
                                                    <td className="px-8 py-5">
                                                        <div className="text-sm">
                                                            <p className="font-medium text-slate-900">{app.date}</p>
                                                            <p className="text-slate-500 flex items-center gap-1">
                                                                <Clock size={12} />
                                                                {app.slot}
                                                            </p>
                                                        </div>
                                                    </td>
                                                    <td className="px-8 py-5">
                                                        <span className="font-semibold text-slate-900">₹{app.amount}</span>
                                                    </td>
                                                    <td className="px-8 py-5">
                                                        <StatusBadge status={app.status} />
                                                    </td>
                                                    <td className="px-8 py-5 text-right">
                                                        {app.status === 'pending' && (
                                                            <button 
                                                                onClick={() => cancelAppointment(app._id)}
                                                                className="text-red-600 hover:text-red-800 text-sm font-bold transition-colors"
                                                            >
                                                                Cancel
                                                            </button>
                                                        )}
                                                    </td>
                                                </tr>
                                            ))
                                        ) : (
                                            <tr>
                                                <td colSpan="5" className="px-8 py-12 text-center text-slate-500">
                                                    No appointments found.
                                                </td>
                                            </tr>
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

const StatCard = ({ icon, label, value }) => (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4">
        <div className="p-3 rounded-xl bg-slate-50">
            {icon}
        </div>
        <div>
            <p className="text-sm text-slate-500 leading-none mb-1">{label}</p>
            <p className="text-2xl font-bold text-slate-900">{value}</p>
        </div>
    </div>
);

const StatusBadge = ({ status }) => {
    const styles = {
        pending: 'bg-amber-100 text-amber-700',
        confirmed: 'bg-blue-100 text-blue-700',
        completed: 'bg-green-100 text-green-700',
        cancelled: 'bg-red-100 text-red-700',
    };
    return (
        <span className={`px-3 py-1 rounded-full text-xs font-bold capitalize ${styles[status]}`}>
            {status}
        </span>
    );
};

export default UserDashboard;
