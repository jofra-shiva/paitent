import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LogOut, User, Calendar, PlusCircle, LayoutDashboard, Menu, X } from 'lucide-react';

const Navbar = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const [isMenuOpen, setIsMenuOpen] = React.useState(false);

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    return (
        <nav className="bg-white border-b border-slate-200 sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16">
                    <div className="flex items-center">
                        <Link to="/" className="flex items-center gap-2">
                            <div className="bg-primary-600 p-1.5 rounded-lg">
                                <Calendar className="text-white w-6 h-6" />
                            </div>
                            <span className="text-xl font-bold text-slate-900 tracking-tight">DocBook</span>
                        </Link>
                    </div>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex items-center gap-6">
                        <Link to="/doctors" className="text-slate-600 hover:text-primary-600 font-medium transition-colors">Find Doctors</Link>
                        
                        {user ? (
                            <div className="flex items-center gap-4">
                                {user.role === 'patient' && (
                                    <Link to="/dashboard" className="flex items-center gap-1.5 text-slate-600 hover:text-primary-600 font-medium">
                                        <LayoutDashboard size={18} />
                                        Dashboard
                                    </Link>
                                )}
                                {user.role === 'doctor' && (
                                    <Link to="/doctor-dashboard" className="flex items-center gap-1.5 text-slate-600 hover:text-primary-600 font-medium">
                                        <LayoutDashboard size={18} />
                                        Doctor Panel
                                    </Link>
                                )}
                                {user.role === 'admin' && (
                                    <Link to="/admin" className="flex items-center gap-1.5 text-slate-600 hover:text-primary-600 font-medium">
                                        <LayoutDashboard size={18} />
                                        Admin
                                    </Link>
                                )}
                                
                                <div className="h-6 w-[1px] bg-slate-200 mx-2"></div>
                                
                                <div className="flex items-center gap-3">
                                    <div className="text-right hidden lg:block">
                                        <p className="text-sm font-semibold text-slate-900 leading-none">{user.name}</p>
                                        <p className="text-xs text-slate-500 capitalize">{user.role}</p>
                                    </div>
                                    <button 
                                        onClick={handleLogout}
                                        className="flex items-center gap-1.5 text-red-600 hover:bg-red-50 px-3 py-2 rounded-lg transition-all font-medium"
                                    >
                                        <LogOut size={18} />
                                        Logout
                                    </button>
                                </div>
                            </div>
                        ) : (
                            <div className="flex items-center gap-3">
                                <Link to="/login" className="btn-secondary">Login</Link>
                                <Link to="/register" className="btn-primary">Register</Link>
                            </div>
                        )}
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="md:hidden flex items-center">
                        <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-slate-600 p-2">
                            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            {isMenuOpen && (
                <div className="md:hidden bg-white border-b border-slate-200 py-4 px-4 space-y-3">
                    <Link to="/doctors" className="block text-slate-600 font-medium">Find Doctors</Link>
                    {user ? (
                        <>
                            {user.role === 'patient' && <Link to="/dashboard" className="block text-slate-600 font-medium">Dashboard</Link>}
                            {user.role === 'doctor' && <Link to="/doctor-dashboard" className="block text-slate-600 font-medium">Doctor Panel</Link>}
                            {user.role === 'admin' && <Link to="/admin" className="block text-slate-600 font-medium">Admin</Link>}
                            <button onClick={handleLogout} className="block w-full text-left text-red-600 font-medium">Logout</button>
                        </>
                    ) : (
                        <div className="flex flex-col gap-2 pt-2">
                            <Link to="/login" className="btn-secondary text-center">Login</Link>
                            <Link to="/register" className="btn-primary text-center">Register</Link>
                        </div>
                    )}
                </div>
            )}
        </nav>
    );
};

export default Navbar;
