import React from 'react';
import { Link } from 'react-router-dom';
import { Search, MapPin, Calendar, Star, Shield, Zap, Users, ArrowRight } from 'lucide-react';

const Home = () => {
    return (
        <div className="flex flex-col">
            {/* Hero Section */}
            <section className="relative py-20 overflow-hidden bg-white">
                <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/4 w-[600px] h-[600px] bg-primary-50 rounded-full blur-3xl opacity-50"></div>
                
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <div className="space-y-8">
                            <div className="inline-flex items-center gap-2 bg-primary-100 text-primary-700 px-3 py-1 rounded-full text-sm font-medium">
                                <Zap size={14} />
                                <span>Trusted by 10,000+ Patients</span>
                            </div>
                            <h1 className="text-5xl lg:text-6xl font-extrabold text-slate-900 leading-tight">
                                Your Health, <span className="text-primary-600">Simplified.</span> Book Your Doctor Today.
                            </h1>
                            <p className="text-xl text-slate-600 leading-relaxed max-w-lg">
                                Find the best doctors, specialists, and clinics in your area. Book appointments instantly and manage your healthcare journey with ease.
                            </p>
                            <div className="flex flex-wrap gap-4">
                                <Link to="/doctors" className="btn-primary flex items-center gap-2 px-8 py-4 text-lg">
                                    Find a Doctor
                                    <ArrowRight size={20} />
                                </Link>
                                <Link to="/register" className="btn-secondary px-8 py-4 text-lg">
                                    Join as a Doctor
                                </Link>
                            </div>
                        </div>
                        
                        <div className="relative">
                            <div className="bg-slate-100 rounded-3xl aspect-[4/3] overflow-hidden shadow-2xl relative">
                                <img 
                                    src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=2070&auto=format&fit=crop" 
                                    alt="Doctor consultation" 
                                    className="w-full h-full object-cover"
                                />
                                <div className="absolute bottom-6 left-6 right-6 glass-card p-4 rounded-2xl flex items-center gap-4">
                                    <div className="bg-green-500 w-3 h-3 rounded-full animate-pulse"></div>
                                    <p className="text-sm font-semibold text-slate-800">500+ Doctors currently available online</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="py-20 bg-slate-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center max-w-2xl mx-auto mb-16">
                        <h2 className="text-3xl font-bold text-slate-900 mb-4">Why Choose DocBook?</h2>
                        <p className="text-slate-600">We provide the most comprehensive and easy-to-use platform for all your medical appointment needs.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <FeatureCard 
                            icon={<Search className="text-primary-600" />}
                            title="Easy Search"
                            description="Search by specialization, location, or doctor name with our advanced filters."
                        />
                        <FeatureCard 
                            icon={<Calendar className="text-primary-600" />}
                            title="Instant Booking"
                            description="Pick a time slot that works for you and get instant confirmation."
                        />
                        <FeatureCard 
                            icon={<Shield className="text-primary-600" />}
                            title="Verified Doctors"
                            description="All professionals on our platform go through a strict verification process."
                        />
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20 bg-primary-600 text-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-4xl font-bold mb-6">Ready to Book Your First Appointment?</h2>
                    <p className="text-primary-100 text-xl mb-10 max-w-2xl mx-auto">
                        Join thousands of patients who trust DocBook for their healthcare needs. Simple, fast, and free to use.
                    </p>
                    <Link to="/register" className="bg-white text-primary-600 px-10 py-4 rounded-xl font-bold text-lg hover:bg-primary-50 transition-all shadow-xl">
                        Get Started for Free
                    </Link>
                </div>
            </section>
        </div>
    );
};

const FeatureCard = ({ icon, title, description }) => (
    <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
        <div className="bg-primary-50 w-12 h-12 rounded-xl flex items-center justify-center mb-6">
            {icon}
        </div>
        <h3 className="text-xl font-bold text-slate-900 mb-3">{title}</h3>
        <p className="text-slate-600 leading-relaxed">{description}</p>
    </div>
);

export default Home;
