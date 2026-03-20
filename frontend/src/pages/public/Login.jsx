import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { loginUser } from '../../services/authServices';
import { jwtDecode } from 'jwt-decode';
import { useAuth } from '../../context/AuthContext';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState([]);
    const { login } = useAuth();
    const navigate = useNavigate();

    const loginUserAPI = async () => {
        setError([]);
        if (!email || !password) {
            setError(['All fields are required']);
            return;
        }

        try {
            const response = await loginUser({ email, password });
            const token = response?.data?.token;
            if (token) {
                login(token);
                const decoded = jwtDecode(token);
                decoded.role === 'customer'
                    ? navigate('/')
                    : navigate('/dashboard');
            }
        } catch (err) {
            const msg = err?.response?.data?.message || 'Invalid email or password';
            setError([msg]);
        } finally {
            setPassword('');
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        loginUserAPI();
    };

    return (
        <div className="min-h-[80vh] p-4 font-sans flex items-center justify-center bg-slate-50">
            <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8 border border-slate-100">
                <div className="text-center mb-8">
                    <h1 className="text-3xl font-bold text-slate-900">Welcome Back</h1>
                    <p className="text-slate-500 mt-2">Log in to find your next favorite read.</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    {error.length > 0 && (
                        <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-r-lg animate-in fade-in slide-in-from-top-1">
                            {error.map((err, index) => (
                                <p key={index} className="text-sm text-red-700 font-medium">{err}</p>
                            ))}
                        </div>
                    )}

                    <div className="space-y-1.5">
                        <label className="text-sm font-semibold text-slate-700">Email Address</label>
                        <input
                            type="email"
                            placeholder="your@email.com"
                            className="w-full px-4 py-2.5 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                    </div>

                    <div className="space-y-1.5">
                        <div className="flex justify-between items-center">
                            <label className="text-sm font-semibold text-slate-700">Password</label>
                            <button type="button" className="text-xs text-blue-600 font-medium hover:text-blue-700 hover:underline">Forgot?</button>
                        </div>
                        <input
                            type="password"
                            placeholder="••••••••"
                            className="w-full px-4 py-2.5 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                    </div>

                    <button
                        type="submit"
                        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-lg shadow-lg shadow-blue-200 transition-all active:scale-[0.98]"
                    >
                        Log In
                    </button>

                    <p className="text-center text-slate-600 text-sm mt-6">
                        Don't have an account?{' '}
                        <Link to="/register" className="text-blue-600 font-semibold hover:text-blue-700 hover:underline">
                            Register
                        </Link>
                    </p>
                </form>
            </div>
        </div>
    );
};

export default Login;