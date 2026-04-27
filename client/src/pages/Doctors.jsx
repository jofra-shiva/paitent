import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';
import { Search, MapPin, Star, Filter, Loader2, Stethoscope, Briefcase, IndianRupee } from 'lucide-react';

const Doctors = () => {
    const [doctors, setDoctors] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [specialization, setSpecialization] = useState('All');

    useEffect(() => {
        const fetchDoctors = async () => {
            try {
                const res = await api.get('/doctors');
                setDoctors(res.data.data);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchDoctors();
    }, []);

    const filteredDoctors = doctors.filter(doctor => {
        const matchesSearch = doctor.userId.name.toLowerCase().includes(search.toLowerCase()) || 
                             doctor.specialization.toLowerCase().includes(search.toLowerCase());
        const matchesSpec = specialization === 'All' || doctor.specialization === specialization;
        return matchesSearch && matchesSpec;
    });

    const specializations = ['All', ...new Set(doctors.map(d => d.specialization))];

    return (
        <div className="bg-slate-50 min-h-screen py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="mb-10">
                    <h1 className="text-3xl font-bold text-slate-900 mb-6">Find Your Doctor</h1>
                    
                    <div className="flex flex-col md:flex-row gap-4">
                        <div className="flex-grow relative">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                            <input 
                                type="text" 
                                placeholder="Search by name or specialization..." 
                                className="w-full pl-12 pr-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary-500 bg-white shadow-sm"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                            />
                        </div>
                        
                        <div className="relative min-w-[200px]">
                            <Filter className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                            <select 
                                className="w-full pl-11 pr-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary-500 bg-white appearance-none shadow-sm font-medium text-slate-700"
                                value={specialization}
                                onChange={(e) => setSpecialization(e.target.value)}
                            >
                                {specializations.map(spec => (
                                    <option key={spec} value={spec}>{spec}</option>
                                ))}
                            </select>
                        </div>
                    </div>
                </div>

                {loading ? (
                    <div className="flex justify-center items-center py-20">
                        <Loader2 className="animate-spin text-primary-600" size={48} />
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {filteredDoctors.length > 0 ? (
                            filteredDoctors.map(doctor => (
                                <DoctorCard key={doctor._id} doctor={doctor} />
                            ))
                        ) : (
                            <div className="col-span-full text-center py-20 bg-white rounded-3xl border border-dashed border-slate-300">
                                <p className="text-slate-500 text-lg">No doctors found matching your criteria.</p>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
};

const DoctorCard = ({ doctor }) => (
    <div className="bg-white rounded-3xl overflow-hidden shadow-sm border border-slate-100 hover:shadow-xl transition-all group">
        <div className="p-6">
            <div className="flex items-start gap-4 mb-6">
                <div className="w-20 h-20 rounded-2xl overflow-hidden bg-slate-100 flex-shrink-0">
                    <img 
                        src={doctor.userId.image} 
                        alt={doctor.userId.name} 
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                </div>
                <div>
                    <h3 className="text-xl font-bold text-slate-900 group-hover:text-primary-600 transition-colors">{doctor.userId.name}</h3>
                    <p className="text-primary-600 font-medium flex items-center gap-1">
                        <Stethoscope size={16} />
                        {doctor.specialization}
                    </p>
                    <div className="flex items-center gap-1 mt-1 text-amber-500">
                        <Star size={16} fill="currentColor" />
                        <span className="text-sm font-bold">{doctor.rating || '4.8'}</span>
                        <span className="text-slate-400 text-xs font-normal">(120+ reviews)</span>
                    </div>
                </div>
            </div>

            <div className="space-y-3 mb-6">
                <div className="flex items-center gap-2 text-slate-600">
                    <Briefcase size={18} className="text-slate-400" />
                    <span className="text-sm">{doctor.experience} Years Experience</span>
                </div>
                <div className="flex items-center gap-2 text-slate-600">
                    <IndianRupee size={18} className="text-slate-400" />
                    <span className="text-sm font-semibold text-slate-900">₹{doctor.fees}</span>
                    <span className="text-xs text-slate-400">Consultation Fee</span>
                </div>
            </div>

            <Link 
                to={`/doctor/${doctor._id}`} 
                className="w-full block text-center py-3 rounded-xl bg-slate-900 text-white font-bold hover:bg-primary-600 transition-colors"
            >
                Book Appointment
            </Link>
        </div>
    </div>
);

export default Doctors;
