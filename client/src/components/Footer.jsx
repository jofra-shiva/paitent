import React from 'react';
import { Calendar } from 'lucide-react';

const Facebook = ({ size = 24, ...props }) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        {...props}
    >
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
);

const Twitter = ({ size = 24, ...props }) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        {...props}
    >
        <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
    </svg>
);

const Instagram = ({ size = 24, ...props }) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        {...props}
    >
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
);

const Linkedin = ({ size = 24, ...props }) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        {...props}
    >
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect width="4" height="12" x="2" y="9" />
        <circle cx="4" cy="4" r="2" />
    </svg>
);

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
