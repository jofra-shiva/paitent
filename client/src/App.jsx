import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { AuthProvider, useAuth } from './context/AuthContext';

// Components
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Pages
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Doctors from './pages/Doctors';
import DoctorDetails from './pages/DoctorDetails';
import UserDashboard from './pages/UserDashboard';
import DoctorDashboard from './pages/DoctorDashboard';
import AdminDashboard from './pages/AdminDashboard';

const ProtectedRoute = ({ children, roles }) => {
    const { user, loading } = useAuth();

    if (loading) return <div className="flex justify-center items-center h-screen">Loading...</div>;
    
    if (!user) return <Navigate to="/login" />;
    
    if (roles && !roles.includes(user.role)) {
        return <Navigate to="/" />;
    }

    return children;
};

function App() {
    return (
        <AuthProvider>
            <Router>
                <div className="flex flex-col min-h-screen">
                    <Navbar />
                    <main className="flex-grow">
                        <Routes>
                            <Route path="/" element={<Home />} />
                            <Route path="/login" element={<Login />} />
                            <Route path="/register" element={<Register />} />
                            <Route path="/doctors" element={<Doctors />} />
                            <Route path="/doctor/:id" element={<DoctorDetails />} />
                            
                            <Route 
                                path="/dashboard" 
                                element={
                                    <ProtectedRoute roles={['patient']}>
                                        <UserDashboard />
                                    </ProtectedRoute>
                                } 
                            />
                            
                            <Route 
                                path="/doctor-dashboard" 
                                element={
                                    <ProtectedRoute roles={['doctor']}>
                                        <DoctorDashboard />
                                    </ProtectedRoute>
                                } 
                            />
                            
                            <Route 
                                path="/admin" 
                                element={
                                    <ProtectedRoute roles={['admin']}>
                                        <AdminDashboard />
                                    </ProtectedRoute>
                                } 
                            />
                        </Routes>
                    </main>
                    <Footer />
                </div>
                <ToastContainer position="bottom-right" />
            </Router>
        </AuthProvider>
    );
}

export default App;
