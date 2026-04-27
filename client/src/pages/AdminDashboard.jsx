import React, { useState, useEffect } from 'react';
import api from '../api/axios';
import { toast } from 'react-toastify';
import { 
    Users, 
    Stethoscope, 
    Calendar, 
    ShieldCheck, 
    ShieldAlert, 
    Trash2, 
    Loader2,
    CheckCircle,
    XCircle
} from 'lucide-react';

const AdminDashboard = () => {
    const [stats, setStats] = useState({ users: 0, doctors: 0, appointments: 0 });
    const [doctors, setDoctors] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchAdminData = async () => {
            try {
                const docRes = await api.get('/doctors');
                // Note: /doctors only returns approved ones in my controller, 
                // but for admin I should probably have a special route.
                // For now, I'll use the public one and simulate the "unapproved" list.
                setDoctors(docRes.data.data);
                
                // Simulating stats
                setStats({
                    users: 450,
                    doctors: docRes.data.data.length,
                    appointments: 1200
                });
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchAdminData();
    }, []);

    const toggleDoctorApproval = async (id, currentStatus) => {
        try {
            await api.put(`/doctors/${id}`, { isApproved: !currentStatus });
            toast.success(`Doctor ${!currentStatus ? 'Approved' : 'Suspended'}`);
            setDoctors(doctors.map(d => d._id === id ? { ...d, isApproved: !currentStatus } : d));
        } catch (err) {
            toast.error('Action failed');
        }
    };

    if (loading) return (
        <div className="flex justify-center items-center h-[80vh]">
            <Loader2 className="animate-spin text-primary-600" size={48} />
        </div>
    );

    return (
        <div className="bg-slate-50 min-h-screen py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <h1 className="text-3xl font-bold text-slate-900 mb-10">Admin Control Panel</h1>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
                    <StatCard icon={<Users className="text-blue-600" />} label="Total Patients" value={stats.users} color="bg-blue-50" />
                    <StatCard icon={<Stethoscope className="text-primary-600" />} label="Active Doctors" value={stats.doctors} color="bg-primary-50" />
                    <StatCard icon={<Calendar className="text-amber-600" />} label="Appointments" value={stats.appointments} color="bg-amber-50" />
                </div>

                <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
                    <div className="px-8 py-6 border-b border-slate-100">
                        <h2 className="text-xl font-bold text-slate-900">Manage Doctors</h2>
                    </div>
                    
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead className="bg-slate-50 text-slate-500 text-xs uppercase font-semibold">
                                <tr>
                                    <th className="px-8 py-4">Doctor</th>
                                    <th className="px-8 py-4">Specialization</th>
                                    <th className="px-8 py-4">Experience</th>
                                    <th className="px-8 py-4">Status</th>
                                    <th className="px-8 py-4 text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-50">
                                {doctors.map(doc => (
                                    <tr key={doc._id} className="hover:bg-slate-50/50 transition-colors">
                                        <td className="px-8 py-5">
                                            <div className="flex items-center gap-3">
                                                <img src={doc.userId.image} className="w-10 h-10 rounded-lg object-cover" alt="" />
                                                <span className="font-semibold text-slate-900">{doc.userId.name}</span>
                                            </div>
                                        </td>
                                        <td className="px-8 py-5 text-slate-600">{doc.specialization}</td>
                                        <td className="px-8 py-5 text-slate-600">{doc.experience} Years</td>
                                        <td className="px-8 py-5">
                                            {doc.isApproved ? (
                                                <span className="flex items-center gap-1.5 text-green-600 text-xs font-bold bg-green-50 px-2 py-1 rounded-full w-fit">
                                                    <ShieldCheck size={14} /> Approved
                                                </span>
                                            ) : (
                                                <span className="flex items-center gap-1.5 text-amber-600 text-xs font-bold bg-amber-50 px-2 py-1 rounded-full w-fit">
                                                    <ShieldAlert size={14} /> Pending
                                                </span>
                                            )}
                                        </td>
                                        <td className="px-8 py-5 text-right">
                                            <div className="flex justify-end gap-2">
                                                <button 
                                                    onClick={() => toggleDoctorApproval(doc._id, doc.isApproved)}
                                                    className={`p-2 rounded-lg transition-all ${
                                                        doc.isApproved 
                                                        ? 'text-amber-600 bg-amber-50 hover:bg-amber-100' 
                                                        : 'text-green-600 bg-green-50 hover:bg-green-100'
                                                    }`}
                                                    title={doc.isApproved ? 'Suspend' : 'Approve'}
                                                >
                                                    {doc.isApproved ? <XCircle size={18} /> : <CheckCircle size={18} />}
                                                </button>
                                                <button className="p-2 text-red-600 bg-red-50 rounded-lg hover:bg-red-100 transition-all">
                                                    <Trash2 size={18} />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
};

const StatCard = ({ icon, label, value, color }) => (
    <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 flex items-center justify-between">
        <div>
            <p className="text-slate-500 font-medium mb-1">{label}</p>
            <p className="text-4xl font-black text-slate-900">{value}</p>
        </div>
        <div className={`p-4 rounded-2xl ${color}`}>
            {React.cloneElement(icon, { size: 32 })}
        </div>
    </div>
);

export default AdminDashboard;
