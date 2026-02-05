import React, { useState, useEffect } from 'react'
import { Package, CheckCircle, Clock } from 'lucide-react' // Assuming lucide-react for icons
import api from '../services/api'
import { ENDPOINTS } from '../services/endpoints'

const MyOrders = () => {
    const [orders, setOrders] = useState([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const fetchOrders = async () => {
            try {
                const res = await api.get(ENDPOINTS.BUYER.ORDERS)
                setOrders(res.data)
                setLoading(false)
            } catch (error) {
                console.error("Failed to fetch orders", error)
                setLoading(false)
            }
        }
        fetchOrders()
    }, [])

    return (
        <div className='min-h-screen bg-gray-50 pb-20'>
            {/* Header */}
            <div className='bg-green-700 text-white pt-10 pb-24 px-6 relative overflow-hidden'>
                <div className='max-w-7xl mx-auto relative z-10'>
                    <h1 className='text-3xl font-bold flex items-center gap-2'>
                        <Package /> My Orders
                    </h1>
                    <p className='text-green-100 mt-2'>Track your farm-to-table purchases.</p>
                </div>
                <div className='absolute -bottom-10 -right-10 w-64 h-64 bg-green-600 rounded-full opacity-50'></div>
            </div>

            {/* Orders List */}
            <div className='max-w-7xl mx-auto px-6 -mt-16 relative z-20'>
                {loading ? (
                    <div className="bg-white rounded-2xl shadow-sm p-10 text-center">
                        <p className="text-gray-500">Loading your orders...</p>
                    </div>
                ) : orders.length === 0 ? (
                    <div className='bg-white rounded-2xl shadow-sm p-10 text-center'>
                        <div className='w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4 text-gray-400'>
                            <Package size={32} />
                        </div>
                        <h3 className='text-lg font-bold text-gray-900'>No orders yet</h3>
                        <p className='text-gray-500 mt-2'>Visit the marketplace to place your first order.</p>
                    </div>
                ) : (
                    <div className='space-y-6'>
                        {orders.map((order) => (
                            <div key={order.id} className='bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition card-hover'>
                                <div className='flex flex-col md:flex-row justify-between items-start md:items-center gap-6'>

                                    {/* Order Info */}
                                    <div className='flex items-center gap-4'>
                                        <div className='w-16 h-16 bg-green-50 rounded-xl flex items-center justify-center text-green-600'>
                                            <Package size={28} />
                                        </div>
                                        <div>
                                            <p className='text-xs text-gray-400 font-medium uppercase tracking-wider mb-1'>Order #{order.id.slice(0, 8)}</p>
                                            <h3 className='font-bold text-gray-900 text-lg'>{order.listings?.crop || 'Unknown Item'}</h3>
                                            <p className='text-sm text-gray-500'>
                                                {new Date(order.created_at).toLocaleDateString()} • {order.quantity} kg
                                            </p>
                                        </div>
                                    </div>

                                    {/* Status & Price */}
                                    <div className='flex items-center justify-between w-full md:w-auto gap-8'>
                                        <div className='text-right'>
                                            <p className='text-sm text-gray-400 mb-1'>Total Amount</p>
                                            <p className='text-xl font-bold text-green-700'>₹{order.total_price}</p>
                                        </div>
                                        <div className={`px-4 py-2 rounded-full text-sm font-bold flex items-center gap-2 ${order.status === 'completed' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                                            }`}>
                                            {order.status === 'completed' ? <CheckCircle size={16} /> : <Clock size={16} />}
                                            <span className='capitalize'>{order.status}</span>
                                        </div>
                                    </div>
                                </div>


                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    )
}

export default MyOrders