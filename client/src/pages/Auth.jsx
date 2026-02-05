import React, { useState, useEffect } from 'react'
import { useAuth } from '../context/AuthContext'
import { useNavigate, useLocation } from 'react-router-dom'

const Auth = () => {
    const location = useLocation()
    const [isLogin, setIsLogin] = useState(location.pathname === '/login')
    const [role, setRole] = useState('farmer')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [name, setName] = useState('')
    const { login, signup } = useAuth()
    const navigate = useNavigate()

    const handleSubmit = async (e) => {
        e.preventDefault()
        try {
            if (isLogin) {
                await login(email, password, role)
                if (role === 'farmer') navigate('/farmer/dashboard')
                else navigate('/buyer/marketplace')
            } else {
                await signup(email, password, name, role)
                if (role === 'farmer') navigate('/farmer/dashboard')
                else navigate('/buyer/marketplace')
            }
        } catch (err) {
            console.error(err)
            const errorMessage = err.response?.data?.error || "Auth failed. Please try again."
            alert(errorMessage)
        }
    }

    return (
        <div className='flex items-center justify-center min-h-screen bg-gray-50'>
            <div className='bg-white p-8 rounded-lg shadow-md w-96'>
                <h2 className='text-2xl font-bold mb-6 text-center'>{isLogin ? 'Login' : 'Sign Up'}</h2>

                <div className='flex gap-2 mb-6 bg-gray-100 p-1 rounded-lg'>
                    <button
                        className={`flex-1 py-1 rounded-md text-sm font-medium transition ${role === 'farmer' ? 'bg-white shadow' : 'text-gray-500'}`}
                        onClick={() => setRole('farmer')}
                    >
                        Farmer
                    </button>
                    <button
                        className={`flex-1 py-1 rounded-md text-sm font-medium transition ${role === 'buyer' ? 'bg-white shadow' : 'text-gray-500'}`}
                        onClick={() => setRole('buyer')}
                    >
                        Buyer
                    </button>
                </div>

                <form onSubmit={handleSubmit} className='space-y-4'>
                    {!isLogin && (
                        <div>
                            <label className='block text-sm font-medium text-gray-700'>Name</label>
                            <input
                                type="text"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                className='mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2 border'
                                required
                            />
                        </div>
                    )}
                    <div>
                        <label className='block text-sm font-medium text-gray-700'>Email</label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className='mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2 border'
                            required
                        />
                    </div>
                    <div>
                        <label className='block text-sm font-medium text-gray-700'>Password</label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className='mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2 border'
                            required
                        />
                    </div>
                    <button type="submit" className='w-full bg-indigo-600 text-white py-2 rounded-md hover:bg-indigo-700 transition'>
                        {isLogin ? 'Login' : 'Create Account'}
                    </button>
                </form>

                <p className='mt-4 text-center text-sm text-gray-600 cursor-pointer' onClick={() => setIsLogin(!isLogin)}>
                    {isLogin ? "Don't have an account? Sign up" : "Already have an account? Login"}
                </p>
            </div>
        </div>
    )
}

export default Auth
