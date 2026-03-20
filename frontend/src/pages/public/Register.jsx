import React, { useState } from 'react';
import { Link } from 'react-router';
import { registerUser } from '../../services/authServices.js';

const Register = () => {
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [error, setError] = useState([]);
    const [success, setSuccess] = useState(null);

    const registerUserAPI = async () => {
        setSuccess(null);
        setError([]);

        let validationErrors = [];
        if (!firstName || !lastName || !email || !password || !confirmPassword) {
            validationErrors.push('All fields are required.');
        }
        if (password !== confirmPassword) {
            validationErrors.push('Passwords do not match.');
        }
        if (password.length > 0 && password.length < 8) {
            validationErrors.push('Password must be at least 8 characters long.');
        }

        if (validationErrors.length > 0) {
            setError(validationErrors);
            return;
        }

        const newUser = { firstName, lastName, email, password, confirmPassword };

        try {
            const response = await registerUser(newUser);
            setSuccess(response?.data?.message || 'Registration successful!');
            setFirstName('');
            setLastName('');
            setEmail('');
        } catch (error) {
            setError([error.response?.data?.message || 'Something went wrong. Please try again.']);
        } finally {
            setPassword('');
            setConfirmPassword('');
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        registerUserAPI();
    };

    return (
        <div className="min-h-[90vh] p-4 font-sans flex items-center justify-center bg-slate-50">
            <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8 border border-slate-100">
                <div className="text-center mb-8">
                    <h1 className="text-3xl font-bold text-slate-900">Create Account</h1>
                    <p className="text-slate-500 mt-2">Register to start your reading journey.</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">
                    {error.length > 0 && (
                        <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-r-lg animate-in fade-in slide-in-from-top-1">
                            {error.map((err, index) => (
                                <p key={index} className="text-sm text-red-700 font-medium">{err}</p>
                            ))}
                        </div>
                    )}
                    {success && (
                        <div className="bg-emerald-50 border-l-4 border-emerald-500 p-4 rounded-r-lg animate-in fade-in">
                            <p className="text-sm text-emerald-700 font-medium">{success}</p>
                        </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                            <label className="text-sm font-semibold text-slate-700">First Name</label>
                            <input
                                type="text"
                                placeholder="Juan"
                                className="w-full px-4 py-2.5 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                                value={firstName}
                                onChange={(e) => setFirstName(e.target.value)}
                            />
                        </div>
                        <div className="space-y-1.5">
                            <label className="text-sm font-semibold text-slate-700">Last Name</label>
                            <input
                                type="text"
                                placeholder="Dela Cruz"
                                className="w-full px-4 py-2.5 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                                value={lastName}
                                onChange={(e) => setLastName(e.target.value)}
                            />
                        </div>
                    </div>

                    <div className="space-y-1.5">
                        <label className="text-sm font-semibold text-slate-700">Email Address</label>
                        <input
                            type="email"
                            placeholder="your@example.com"
                            className="w-full px-4 py-2.5 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                    </div>

                    <div className="space-y-1.5">
                        <label className="text-sm font-semibold text-slate-700">Password</label>
                        <input
                            type="password"
                            placeholder="••••••••"
                            className="w-full px-4 py-2.5 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                    </div>

                    <div className="space-y-1.5">
                        <label className="text-sm font-semibold text-slate-700">Confirm Password</label>
                        <input
                            type="password"
                            placeholder="••••••••"
                            className="w-full px-4 py-2.5 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                        />
                    </div>

                    <button
                        type="submit"
                        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-lg shadow-lg shadow-blue-200 transition-all active:scale-[0.98]"
                    >
                        Create Account
                    </button>

                    <p className="text-center text-slate-600 text-sm mt-4">
                        Already have an account?{' '}
                        <Link to="/login" className="text-blue-600 font-semibold hover:text-blue-700 hover:underline">
                            Login
                        </Link>
                    </p>
                </form>
            </div>
        </div>
    );
};

export default Register;