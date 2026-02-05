import React, { useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { Menu as MenuIcon, X as XIcon, LogOut, Home, ShoppingBag, List, PlusCircle, TrendingUp, Package, Sprout } from 'lucide-react'
import { useAuth } from '../context/AuthContext'

const Navbar = () => {
    const [menuOpen, setMenuOpen] = useState(false)
    const { user, logout, role } = useAuth()
    const navigate = useNavigate()
    const location = useLocation()

    const handleLogout = () => {
        logout()
        setMenuOpen(false)
    }

    const homeLink = user
        ? role === 'farmer'
            ? '/farmer/dashboard'
            : role === 'buyer'
                ? '/buyer/marketplace'
                : '/'
        : '/'

    const navigation = [
        { name: 'Marketplace', href: '/buyer/marketplace', public: true, icon: ShoppingBag },
        { name: 'My Listings', href: '/farmer/listings', role: 'farmer', icon: List },
        { name: 'Add Batch', href: '/farmer/add-batch', role: 'farmer', icon: PlusCircle },
        { name: 'Demand Insights', href: '/farmer/insights', role: 'farmer', icon: TrendingUp },
        { name: 'My Orders', href: '/buyer/orders', role: 'buyer', icon: Package },
    ]

    const isActive = (path) => location.pathname === path

    return (
        <nav className='h-20 border-b border-gray-100 bg-white/80 backdrop-blur-md sticky top-0 z-50 transition-all'>
            <div className='flex items-center justify-between px-6 md:px-16 lg:px-24 xl:px-32 h-full'>

                {/* Logo */}
                <Link to={homeLink} className='flex items-center gap-2 group'>
                    <div className='w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center text-green-600 group-hover:bg-green-600 group-hover:text-white transition-all duration-300'>
                        <Sprout size={24} />
                    </div>
                    <span className='font-bold text-xl text-gray-800 tracking-tight hidden sm:block'>AgriTrust</span>
                </Link>

                {/* Desktop Menu - Modern Icon Based */}
                {!['/', '/signup'].includes(location.pathname) && (
                    <div className='hidden md:flex items-center gap-2'>
                        {navigation.map((item) => {
                            if (item.public || (user && item.role === role)) {
                                const active = isActive(item.href)
                                return (
                                    <Link
                                        key={item.name}
                                        to={item.href}
                                        className={`
                                            flex items-center gap-2 px-4 py-2 rounded-full transition-all duration-300 font-medium text-sm
                                            ${active
                                                ? 'bg-green-50 text-green-700 shadow-sm ring-1 ring-green-100'
                                                : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900'
                                            }
                                        `}
                                    >
                                        <item.icon size={18} className={active ? 'fill-green-700/20' : ''} />
                                        <span>{item.name}</span>
                                    </Link>
                                )
                            }
                            return null
                        })}
                    </div>
                )}

                {/* Auth Buttons */}
                <div className='hidden md:flex items-center gap-4'>
                    {user ? (
                        <div className='flex items-center gap-3 pl-4 border-l border-gray-100'>
                            <div className='text-right hidden lg:block'>
                                <p className='text-sm font-bold text-gray-900 leading-none'>{user.name}</p>
                                <p className='text-xs text-gray-500 mt-1 capitalize'>{role}</p>
                            </div>
                            <button
                                onClick={handleLogout}
                                className='w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center text-gray-500 hover:border-red-200 hover:text-red-500 hover:bg-red-50 transition-all'
                                title="Logout"
                            >
                                <LogOut size={18} />
                            </button>
                        </div>
                    ) : (
                        <div className='flex gap-3'>
                            {!['/', '/signup', '/login'].includes(location.pathname) && (
                                <Link to="/login" className='text-gray-600 hover:text-green-700 font-medium px-4 py-2 text-sm'>
                                    Login
                                </Link>
                            )}

                            {location.pathname === '/signup' ? (
                                <Link to="/" className='bg-gray-100 hover:bg-gray-200 text-gray-700 px-5 py-2.5 rounded-full font-bold text-sm transition-all'>
                                    Back
                                </Link>
                            ) : (
                                <Link to="/signup" className='bg-green-600 hover:bg-green-700 text-white px-5 py-2.5 rounded-full font-bold text-sm transition-all shadow-lg shadow-green-200 hover:shadow-green-300 transform hover:-translate-y-0.5'>
                                    Get Started
                                </Link>
                            )}
                        </div>
                    )}
                </div>

                {/* Mobile Menu Icon */}
                {!['/', '/signup'].includes(location.pathname) && (
                    <button onClick={() => setMenuOpen(true)} className='md:hidden text-gray-600 p-2 hover:bg-gray-50 rounded-lg transition'>
                        <MenuIcon size={24} />
                    </button>
                )}
            </div>

            {/* Mobile Sidebar */}
            {menuOpen && (
                <div className='fixed inset-0 z-[100] bg-black/20 backdrop-blur-sm' onClick={() => setMenuOpen(false)}>
                    <div className='absolute right-0 top-0 bottom-0 w-72 bg-white p-6 shadow-2xl flex flex-col transform transition-transform' onClick={e => e.stopPropagation()}>
                        <div className='flex justify-between items-center mb-8'>
                            <div className='flex items-center gap-2'>
                                <div className='w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center text-green-600'>
                                    <Sprout size={20} />
                                </div>
                                <span className='font-bold text-lg text-gray-900'>Menu</span>
                            </div>
                            <button onClick={() => setMenuOpen(false)} className='p-2 hover:bg-gray-100 rounded-full text-gray-500'><XIcon size={20} /></button>
                        </div>

                        <div className='flex flex-col gap-2'>
                            {navigation.map((item) => {
                                if (item.public || (user && item.role === role)) {
                                    const active = isActive(item.href)
                                    return (
                                        <Link
                                            key={item.name}
                                            to={item.href}
                                            onClick={() => setMenuOpen(false)}
                                            className={`
                                                flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all
                                                ${active
                                                    ? 'bg-green-50 text-green-700'
                                                    : 'text-gray-600 hover:bg-gray-50'
                                                }
                                            `}
                                        >
                                            <item.icon size={20} />
                                            {item.name}
                                        </Link>
                                    )
                                }
                                return null
                            })}
                        </div>

                        <div className='mt-auto pt-6 border-t border-gray-100'>
                            {user ? (
                                <button onClick={handleLogout} className='w-full flex items-center gap-3 px-4 py-3 text-red-500 hover:bg-red-50 rounded-xl font-medium transition-all'>
                                    <LogOut size={20} />
                                    Logout
                                </button>
                            ) : (
                                <div className='flex flex-col gap-3'>
                                    <Link to="/login" onClick={() => setMenuOpen(false)} className='w-full py-3 text-center text-gray-700 font-medium border border-gray-200 rounded-xl hover:bg-gray-50 transition'>Login</Link>
                                    <Link to="/signup" onClick={() => setMenuOpen(false)} className='w-full py-3 text-center bg-green-600 text-white font-bold rounded-xl hover:bg-green-700 shadow-lg shadow-green-100 transition'>Sign Up</Link>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </nav>
    )
}

export default Navbar