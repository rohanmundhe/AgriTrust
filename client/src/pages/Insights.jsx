import React from 'react'
import { TrendingUp, ArrowUpRight, ArrowDownRight, MapPin, Sprout, BarChart3, Droplets, Sun, Wind } from 'lucide-react'

const Insights = () => {
    // Mock Data
    const cropSuggestions = [
        { crop: 'Tomatoes', profit: '+15%', reason: 'Shortage expected in local markets next month.', difficulty: 'Medium', time: '3 Months' },
        { crop: 'Bell Peppers', profit: '+8%', reason: 'Rising demand in urban restaurants.', difficulty: 'Easy', time: '2 Months' },
        { crop: 'Spinach', profit: '+12%', reason: 'Health trend spike in upcoming season.', difficulty: 'Easy', time: '1 Month' },
    ]

    const trendingLocations = [
        { city: 'Mumbai', demand: 'High', crop: 'Onions', price: '₹40/kg' },
        { city: 'Pune', demand: 'Very High', crop: 'Tomatoes', price: '₹25/kg' },
        { city: 'Nashik', demand: 'Moderate', crop: 'Grapes', price: '₹60/kg' },
        { city: 'Nagpur', demand: 'High', crop: 'Oranges', price: '₹35/kg' },
    ]

    const salesTrendData = [
        { month: 'Jan', sales: 65 },
        { month: 'Feb', sales: 59 },
        { month: 'Mar', sales: 80 },
        { month: 'Apr', sales: 81 },
        { month: 'May', sales: 56 },
        { month: 'Jun', sales: 95 },
        { month: 'Jul', sales: 70 }, // Current (Projected)
        { month: 'Aug', sales: 85 }, // Forecast
        { month: 'Sep', sales: 100 }, // Forecast
    ]

    return (
        <div className='min-h-screen bg-gray-50 pb-20'>
            {/* Header */}
            <div className='bg-indigo-900 text-white py-12 px-6 md:px-16 lg:px-24 xl:px-32'>
                <div className='flex items-center gap-4 mb-4'>
                    <div className='p-3 bg-indigo-800 rounded-xl'>
                        <TrendingUp size={32} className='text-indigo-400' />
                    </div>
                </div>
                <h1 className='text-3xl font-bold'>Demand Insights</h1>
                <p className='opacity-80 mt-2 max-w-2xl'>AI-powered suggestions to maximize your yield and profits.</p>

                <div className='flex items-center gap-2 mt-10'>
                    <Sprout size={20} className='text-green-400' />
                    <h2 className='text-lg font-bold text-white'>Top Crop Suggestions</h2>
                </div>
            </div>

            <div className='relative z-10 px-6 md:px-16 lg:px-24 xl:px-32 -mt-8 space-y-8'>

                {/* Section 1: AI Crop Suggestions */}
                <section>
                    <div className='grid grid-cols-1 md:grid-cols-3 gap-6'>
                        {cropSuggestions.map((item, index) => (
                            <div key={index} className='bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group flex flex-col h-full'>
                                <div className='absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity'>
                                    <Sprout size={80} />
                                </div>
                                <div className='relative z-10 flex flex-col flex-1'>
                                    <div className='flex justify-between items-start mb-4'>
                                        <h3 className='text-2xl font-bold text-gray-800'>{item.crop}</h3>
                                        <span className='bg-green-100 text-green-700 font-bold px-3 py-1 rounded-full text-xs'>
                                            {item.profit} ROI
                                        </span>
                                    </div>
                                    <p className='text-gray-600 text-sm mb-6 flex-1'>{item.reason}</p>

                                    <div className='flex items-center gap-4 text-xs font-medium text-gray-500 border-t border-gray-100 pt-4 mt-auto'>
                                        <div className='flex items-center gap-1'>
                                            <Sun size={14} /> {item.time}
                                        </div>
                                        <div className='flex items-center gap-1'>
                                            <Droplets size={14} /> {item.difficulty}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                <div className='grid grid-cols-1 lg:grid-cols-3 gap-8 items-start'>
                    {/* Section 2: Sales Trends (Graph) */}
                    <div className='lg:col-span-2 bg-white p-8 rounded-2xl border border-gray-100 shadow-sm'>
                        <div className='flex items-center justify-between mb-8'>
                            <div>
                                <h3 className='text-xl font-bold text-gray-900 flex items-center gap-2'>
                                    <BarChart3 size={20} className='text-indigo-600' />
                                    Projected Sales Forecast
                                </h3>
                                <p className='text-sm text-gray-500 mt-1'>Estimated revenue based on current market demand.</p>
                            </div>
                            <select className='bg-gray-50 border border-gray-200 rounded-lg text-sm px-3 py-2 outline-none focus:border-indigo-500'>
                                <option>Last 6 Months</option>
                                <option>Last Year</option>
                            </select>
                        </div>

                        {/* Custom Pure CSS Bar Chart */}
                        <div className='h-64 flex items-end justify-between gap-2 md:gap-4'>
                            {salesTrendData.map((data, index) => {
                                const isForecast = index > 6;
                                return (
                                    <div key={index} className='w-full flex flex-col items-center gap-2 group cursor-pointer'>
                                        <div className='relative w-full flex justify-center'>
                                            <div
                                                className={`w-full max-w-[40px] rounded-t-lg transition-all duration-500 relative ${isForecast ? 'bg-indigo-100' : 'bg-indigo-600 group-hover:bg-indigo-700'
                                                    }`}
                                                style={{ height: `${data.sales * 2}px` }}
                                            >
                                                {/* Tooltip */}
                                                <div className='absolute -top-10 left-1/2 -translate-x-1/2 bg-gray-900 text-white text-xs py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-10 pointer-events-none'>
                                                    {data.sales}% Demand
                                                </div>
                                            </div>
                                            {isForecast && (
                                                <div className='absolute top-2 left-1/2 -translate-x-1/2'>
                                                    <div className='w-full border-t-2 border-dashed border-indigo-300 w-4'></div>
                                                </div>
                                            )}
                                        </div>
                                        <span className={`text-xs font-semibold ${isForecast ? 'text-gray-400' : 'text-gray-600'}`}>
                                            {data.month}
                                        </span>
                                    </div>
                                )
                            })}
                        </div>
                        <div className='flex items-center justify-center gap-6 mt-6 text-xs text-gray-500'>
                            <div className='flex items-center gap-2'>
                                <div className='w-3 h-3 bg-indigo-600 rounded-sm'></div> Actual Data
                            </div>
                            <div className='flex items-center gap-2'>
                                <div className='w-3 h-3 bg-indigo-100 rounded-sm'></div> AI Projection
                            </div>
                        </div>
                    </div>

                    {/* Section 3: Hot Trending Locations */}
                    <div className='bg-white p-6 rounded-2xl border border-gray-100 shadow-sm h-full'>
                        <div className='flex items-center gap-2 mb-6'>
                            <MapPin size={20} className='text-red-500' />
                            <h3 className='text-xl font-bold text-gray-900'>Hot Locations</h3>
                        </div>

                        <div className='space-y-4'>
                            {trendingLocations.map((loc, index) => (
                                <div key={index} className='flex items-center gap-4 p-4 rounded-xl border border-gray-50 bg-gray-50 hover:bg-white hover:border-gray-200 hover:shadow-sm transition-all'>
                                    <div className='w-10 h-10 rounded-full bg-white flex items-center justify-center text-gray-400 border border-gray-100 font-bold shrink-0'>
                                        {index + 1}
                                    </div>
                                    <div className='flex-1'>
                                        <div className='flex justify-between items-center'>
                                            <h4 className='font-bold text-gray-900'>{loc.city}</h4>
                                            <span className='text-xs font-bold text-green-700 bg-green-100 px-2 py-0.5 rounded-full'>
                                                {loc.price}
                                            </span>
                                        </div>
                                        <p className='text-xs text-gray-500 mt-1'>
                                            High demand for <span className='font-semibold text-gray-700'>{loc.crop}</span>
                                        </p>
                                    </div>
                                    <div className='text-red-500'>
                                        <TrendingUp size={16} />
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className='mt-6 p-4 bg-orange-50 border border-orange-100 rounded-xl'>
                            <div className='flex items-start gap-3'>
                                <div className='p-1.5 bg-orange-100 rounded-full text-orange-600 mt-0.5'>
                                    <Wind size={14} />
                                </div>
                                <div>
                                    <p className='text-sm font-bold text-gray-900'>Logistics Alert</p>
                                    <p className='text-xs text-gray-600 mt-1'>Transport delays expected in Pune region due to heavy rains.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    )
}

export default Insights
