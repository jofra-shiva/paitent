import React from 'react';
import { Calendar, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-slate-900 text-slate-300 pt-12 pb-6">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
                    <div className="col-span-1 md:col-span-1">
                        <div className="flex items-center gap-2 mb-4">
                            <div className="bg-primary-600 p-1.5 rounded-lg">
                                <Calendar className="text-white w-5 h-5" />
                            </div>
                            <span className="text-xl font-bold text-white tracking-tight">DocBook</span>
                        </div>
                        <p className="text-sm text-slate-400 leading-relaxed">
                            Connecting patients with top-rated medical professionals. Fast, secure, and reliable appointment booking at your fingertips.
                        </p>
                    </div>

                    <div>
                        <h4 className="text-white font-semibold mb-4">Quick Links</h4>
                        <ul className="space-y-2 text-sm">
                            <li><a href="/" className="hover:text-primary-400 transition-colors">Home</a></li>
                            <li><a href="/doctors" className="hover:text-primary-400 transition-colors">Find Doctors</a></li>
                            <li><a href="/login" className="hover:text-primary-400 transition-colors">Login</a></li>
                            <li><a href="/register" className="hover:text-primary-400 transition-colors">Register</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-white font-semibold mb-4">Services</h4>
                        <ul className="space-y-2 text-sm">
                            <li><a href="#" className="hover:text-primary-400 transition-colors">Telehealth</a></li>
                            <li><a href="#" className="hover:text-primary-400 transition-colors">Mental Health</a></li>
                            <li><a href="#" className="hover:text-primary-400 transition-colors">Specialist Consults</a></li>
                            <li><a href="#" className="hover:text-primary-400 transition-colors">Lab Reports</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-white font-semibold mb-4">Follow Us</h4>
                        <div className="flex gap-4">
                            <a href="#" className="bg-slate-800 p-2 rounded-full hover:bg-primary-600 transition-all"><Facebook size={18} /></a>
                            <a href="#" className="bg-slate-800 p-2 rounded-full hover:bg-primary-600 transition-all"><Twitter size={18} /></a>
                            <a href="#" className="bg-slate-800 p-2 rounded-full hover:bg-primary-600 transition-all"><Instagram size={18} /></a>
                            <a href="#" className="bg-slate-800 p-2 rounded-full hover:bg-primary-600 transition-all"><Linkedin size={18} /></a>
                        </div>
                    </div>
                </div>
                <div className="border-t border-slate-800 pt-6 text-center text-sm text-slate-500">
                    <p>&copy; {new Date().getFullYear()} DocBook Appointment Booking System. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
