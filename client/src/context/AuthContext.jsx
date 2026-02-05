import React, { createContext, useContext, useState, useEffect } from 'react';
import api from '../services/api';
import { ENDPOINTS } from '../services/endpoints';
import { useNavigate } from 'react-router-dom';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [role, setRole] = useState(null); // 'farmer' | 'buyer'
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        // Check for existing session
        const token = localStorage.getItem('token');
        const storedRole = localStorage.getItem('role');
        const storedUser = localStorage.getItem('user');

        if (token && storedRole && storedUser) {
            setUser(JSON.parse(storedUser));
            setRole(storedRole);
        }
        setLoading(false);
    }, []);

    const login = async (email, password, selectedRole) => {
        try {
            const response = await api.post(ENDPOINTS.AUTH.LOGIN, { email, password, role: selectedRole });
            const { token, role, user } = response.data;

            localStorage.setItem('token', token);
            localStorage.setItem('role', role);
            localStorage.setItem('user', JSON.stringify(user));

            setUser(user);
            setRole(role);
            return true;
        } catch (error) {
            console.error("Login failed", error);
            throw error;
        }
    };

    const signup = async (email, password, name, selectedRole) => {
        try {
            const response = await api.post(ENDPOINTS.AUTH.REGISTER, { email, password, name, role: selectedRole });
            const { token, role, user } = response.data;

            localStorage.setItem('token', token);
            localStorage.setItem('role', role);
            localStorage.setItem('user', JSON.stringify(user));

            setUser(user);
            setRole(role);
            return true;
        } catch (error) {
            console.error("Signup failed", error);
            throw error;
        }
    };

    const logout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('role');
        localStorage.removeItem('user');
        setUser(null);
        setRole(null);
        navigate('/');
    };

    const value = {
        user,
        role,
        loading,
        login,
        signup,
        logout,
        isAuthenticated: !!user
    };

    return (
        <AuthContext.Provider value={value}>
            {!loading && children}
        </AuthContext.Provider>
    );
};
