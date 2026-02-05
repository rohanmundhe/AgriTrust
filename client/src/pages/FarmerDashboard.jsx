import React, { useEffect, useState } from 'react'
import api from '../services/api'
import { ENDPOINTS } from '../services/endpoints'
import { Link } from 'react-router-dom'
import { Package, TrendingUp, AlertTriangle, Plus, List } from 'lucide-react'

const FarmerDashboard = () => {
    const [stats, setStats] = useState(null)

    useEffect(() => {
        api.get(ENDPOINTS.FARMER.DASHBOARD).then(res => setStats(res.data))
    }, [])

    if (!stats) return <div className='flex justify-center items-center h-screen text-green-600'>Loading Farmer Dashboard...</div>

    return (
        <div className='bg-gray-50 min-h-screen pb-20'>
            {/* Header */}
            <div className='bg-green-700 text-white py-12 px-6 md:px-16 lg:px-24 xl:px-32'>
                <h1 className='text-3xl font-bold'>Welcome back, Farmer 👋</h1>
                <p className='opacity-90 mt-2'>Here is what's happening on your farm today.</p>
            </div>

            <div className='px-6 md:px-16 lg:px-24 xl:px-32 -mt-8'>

                {/* Stats Grid */}
                {/* Stats Grid */}
                <div className='grid grid-cols-1 md:grid-cols-2 gap-6 mb-10'>
                    <div className='bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between'>
                        <div>
                            <p className='text-gray-500 text-sm font-medium'>Active Listings</p>
                            <p className='text-3xl font-bold text-gray-900 mt-1'>{stats.activeListings}</p>
                        </div>
                        <div className='w-12 h-12 bg-green-50 rounded-full flex items-center justify-center text-green-600'>
                            <Package size={24} />
                        </div>
                    </div>

                    <div className='bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between'>
                        <div>
                            <p className='text-gray-500 text-sm font-medium'>Total Batches (Sold + Active)</p>
                            <p className='text-3xl font-bold text-gray-900 mt-1'>{stats.totalBatches}</p>
                        </div>
                        <div className='w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center text-blue-600'>
                            <List size={24} />
                        </div>
                    </div>
                </div>

                {/* Main Content Area */}
                <div className='grid grid-cols-1 lg:grid-cols-3 gap-8'>

                    {/* Left: Actions & AI */}
                    <div className='lg:col-span-2 space-y-8'>

                        {/* AI Insights Card */}
                        <div id='ai-insights' className='bg-gradient-to-br from-indigo-50 to-white p-8 rounded-2xl border border-indigo-100 shadow-sm relative overflow-hidden'>
                            <div className='absolute right-0 top-0 p-4 opacity-5 pointer-events-none'>
                                <TrendingUp size={120} />
                            </div>
                            <div className='relative z-10'>
                                <div className='flex items-center gap-2 mb-4'>
                                    <span className='bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider'>AI FORECAST</span>
                                </div>
                                <h3 className='text-xl font-bold text-gray-900 mb-2'>Market Demand Insight</h3>
                                <p className='text-gray-600 leading-relaxed mb-6 max-w-lg'>
                                    {stats.aiDemandSummary}
                                </p>
                                <Link to="/farmer/insights" className='text-indigo-600 font-semibold hover:text-indigo-800 transition flex items-center gap-1'>
                                    View Detailed Report &rarr;
                                </Link>
                            </div>
                        </div>

                        {/* Quick Actions */}
                        <div className='bg-white p-8 rounded-2xl border border-gray-100 shadow-sm'>
                            <h3 className='text-lg font-bold text-gray-900 mb-6'>Quick Actions</h3>
                            <div className='grid grid-cols-1 md:grid-cols-3 gap-6'>
                                {/* Action 1: Add New Batch */}
                                <Link to="/farmer/add-batch" className='group flex flex-col justify-between p-6 rounded-2xl bg-green-50 border border-green-100 hover:shadow-md hover:border-green-200 transition-all duration-300'>
                                    <div className='mb-4'>
                                        <div className='w-10 h-10 bg-green-100 rounded-full flex items-center justify-center text-green-600 mb-3 group-hover:scale-110 transition-transform'>
                                            <Plus size={20} />
                                        </div>
                                        <h4 className='font-bold text-gray-900 text-lg'>Add New Batch</h4>
                                        <p className='text-sm text-gray-500 mt-1'>Create a new product listing</p>
                                    </div>
                                    <div className='flex items-center text-green-700 font-semibold text-sm group-hover:gap-2 transition-all'>
                                        Add Batch <span>&rarr;</span>
                                    </div>
                                </Link>

                                {/* Action 2: My Listings */}
                                <Link to="/farmer/listings" className='group flex flex-col justify-between p-6 rounded-2xl bg-blue-50 border border-blue-100 hover:shadow-md hover:border-blue-200 transition-all duration-300'>
                                    <div className='mb-4'>
                                        <div className='w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 mb-3 group-hover:scale-110 transition-transform'>
                                            <List size={20} />
                                        </div>
                                        <h4 className='font-bold text-gray-900 text-lg'>My Listings</h4>
                                        <p className='text-sm text-gray-500 mt-1'>Manage your inventory</p>
                                    </div>
                                    <div className='flex items-center text-blue-700 font-semibold text-sm group-hover:gap-2 transition-all'>
                                        View Listings <span>&rarr;</span>
                                    </div>
                                </Link>

                                {/* Action 3: Demand Insights */}
                                <Link to="/farmer/insights" className='group flex flex-col justify-between p-6 rounded-2xl bg-purple-50 border border-purple-100 hover:shadow-md hover:border-purple-200 transition-all duration-300 text-left'>
                                    <div className='mb-4'>
                                        <div className='w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center text-purple-600 mb-3 group-hover:scale-110 transition-transform'>
                                            <TrendingUp size={20} />
                                        </div>
                                        <h4 className='font-bold text-gray-900 text-lg'>Demand Insights</h4>
                                        <p className='text-sm text-gray-500 mt-1'>AI-powered market trends</p>
                                    </div>
                                    <div className='flex items-center text-purple-700 font-semibold text-sm group-hover:gap-2 transition-all'>
                                        View Insights <span>&rarr;</span>
                                    </div>
                                </Link>
                            </div>
                        </div>

                    </div>

                    {/* Right: Recent Activity (Mock) */}
                    {/* Right: Recent Activity (Real Data) */}
                    <div className='bg-white p-6 rounded-2xl border border-gray-100 shadow-sm h-fit'>
                        <h3 className='text-lg font-bold text-gray-900 mb-4'>Recent Activity</h3>
                        <div className='space-y-6'>
                            {stats.recentActivities && stats.recentActivities.length > 0 ? (
                                stats.recentActivities.map((activity, index) => (
                                    <div key={index} className='flex gap-4'>
                                        <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${activity.status === 'active' ? 'bg-green-100 text-green-600' : 'bg-blue-100 text-blue-600'
                                            }`}>
                                            {activity.status === 'active' ? <Plus size={18} /> : <Package size={18} />}
                                        </div>
                                        <div>
                                            <p className='text-sm font-medium text-gray-900'>
                                                {activity.status === 'active' ? `Batch Created: ${activity.crop}` : `Batch Sold: ${activity.crop}`}
                                            </p>
                                            <p className='text-xs text-gray-500'>
                                                Price: ₹{activity.price}/kg • {new Date(activity.created_at).toLocaleDateString()}
                                            </p>
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <p className='text-gray-500 text-sm'>No recent activity.</p>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default FarmerDashboard
