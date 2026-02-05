import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search, Filter, Sprout, MapPin, Loader } from 'lucide-react'
import api from '../services/api'
import { ENDPOINTS } from '../services/endpoints'

const Marketplace = () => {
    const navigate = useNavigate()
    const [searchTerm, setSearchTerm] = useState('')
    const [selectedCategory, setSelectedCategory] = useState('All')
    const [selectedGrade, setSelectedGrade] = useState('All') // New Filter
    const [selectedFreshness, setSelectedFreshness] = useState('All') // New Filter
    const [listings, setListings] = useState([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const fetchListings = async () => {
            try {
                const res = await api.get(ENDPOINTS.BUYER.MARKETPLACE)
                setListings(res.data)
                setLoading(false)
            } catch (error) {
                console.error("Failed to fetch marketplace listings", error)
                setLoading(false)
            }
        }
        fetchListings()
    }, [])

    const filteredListings = listings.filter(listing => {
        const matchesSearch = listing.crop?.toLowerCase().includes(searchTerm.toLowerCase()) ||
            listing.variety?.toLowerCase().includes(searchTerm.toLowerCase())

        // Simplified category filter (can add dedicated category field to DB later)
        const matchesCategory = selectedCategory === 'All' ||
            (selectedCategory === 'Vegetable' && ['Tomato', 'Potato', 'Onion', 'Spinach'].includes(listing.crop)) ||
            (selectedCategory === 'Fruit' && ['Apple', 'Banana', 'Mango', 'Grape'].includes(listing.crop));

        // Grade Filter
        const matchesGrade = selectedGrade === 'All' || listing.grade === selectedGrade;

        // Freshness Filter (Simplistic check for "Fresh")
        // Assuming freshness might be a string like "Harvested Today", "Fresh Harvest", etc.
        // We can check if it contains "Fresh" or "Today" for "Fresh" filter, or match exactly if standardized.
        // For now, let's strictly match or if "Fresh" is selected, match anything containing "Fresh" or "Today".
        const matchesFreshness = selectedFreshness === 'All' ||
            (selectedFreshness === 'Fresh' && (listing.freshness?.toLowerCase().includes('fresh') || listing.freshness?.toLowerCase().includes('today'))) ||
            listing.freshness === selectedFreshness;

        return matchesSearch && matchesCategory && matchesGrade && matchesFreshness;
    })

    return (
        <div className='min-h-screen bg-gray-50 pb-20 animate-fade-in'>

            {/* Header / Search Section */}
            <div className='bg-white shadow-sm border-b border-gray-100 sticky top-20 z-30 px-6 md:px-16 lg:px-24 xl:px-32 py-4'>
                <div className='flex flex-col md:flex-row justify-between items-center gap-4'>
                    <h1 className='text-2xl font-bold text-gray-800 flex items-center gap-2'>
                        <Sprout className='text-green-600' /> Marketplace
                    </h1>

                    <div className='relative w-full md:w-96'>
                        <Search className='absolute left-3 top-1/2 -translate-y-1/2 text-gray-400' size={18} />
                        <input
                            type="text"
                            placeholder="Search for tomatoes, potatoes..."
                            className='w-full pl-10 pr-4 py-2 bg-gray-100 border-none rounded-full focus:ring-2 focus:ring-green-500 outline-none transition'
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                </div>

                {/* Categories */}
                <div className='flex gap-2 mt-4 overflow-x-auto pb-2 scrollbar-hide'>
                    {['All', 'Vegetable', 'Fruit', 'Grains'].map(cat => (
                        <button
                            key={cat}
                            onClick={() => setSelectedCategory(cat)}
                            className={`px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition ${selectedCategory === cat
                                ? 'bg-green-600 text-white shadow-md'
                                : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'
                                }`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>

                {/* Filters Row (Grade & Freshness) */}
                <div className='flex flex-wrap gap-4 mt-4 items-center'>
                    <div className='flex items-center gap-2 bg-gray-50 px-3 py-1.5 rounded-lg border border-gray-200'>
                        <Filter size={14} className='text-gray-500' />
                        <span className='text-xs font-bold text-gray-500 uppercase'>Grade:</span>
                        {['All', 'A', 'B', 'C'].map(grade => (
                            <button
                                key={grade}
                                onClick={() => setSelectedGrade(grade)}
                                className={`px-2 py-0.5 rounded text-xs font-bold transition ${selectedGrade === grade ? 'bg-indigo-100 text-indigo-700' : 'text-gray-500 hover:bg-gray-200'
                                    }`}
                            >
                                {grade}
                            </button>
                        ))}
                    </div>

                    <div className='flex items-center gap-2 bg-gray-50 px-3 py-1.5 rounded-lg border border-gray-200'>
                        <Filter size={14} className='text-gray-500' />
                        <span className='text-xs font-bold text-gray-500 uppercase'>Freshness:</span>
                        <select
                            value={selectedFreshness}
                            onChange={(e) => setSelectedFreshness(e.target.value)}
                            className='bg-transparent text-xs font-medium text-gray-700 outline-none cursor-pointer'
                        >
                            <option value="All">All</option>
                            <option value="Fresh">Fresh / Harvested Today</option>
                            {/* We can add more specific ones based on distinct values in DB */}
                        </select>
                    </div>
                </div>
            </div>

            {/* Listings Grid */}
            <div className='px-6 md:px-16 lg:px-24 xl:px-32 py-8 max-w-7xl mx-auto'>
                {loading ? (
                    <div className="flex justify-center items-center h-64">
                        <Loader className="animate-spin text-green-600" size={32} />
                    </div>
                ) : (
                    <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
                        {filteredListings.map((listing) => (
                            <div
                                key={listing.id}
                                onClick={() => navigate(`/buyer/listings/${listing.id}`)}
                                className='bg-white rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 border border-gray-100 cursor-pointer overflow-hidden group animate-slide-up hover:-translate-y-1 flex flex-col'
                            >
                                {/* Image */}
                                <div className='h-48 w-full overflow-hidden relative bg-gray-100'>
                                    <img
                                        src={listing.image === "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&q=80&w=1000"
                                            ? "https://res.cloudinary.com/gopim/image/upload/v1770307278/wheat-field-yellow_pakwv8.jpg"
                                            : (listing.image || "https://res.cloudinary.com/gopim/image/upload/v1770307278/wheat-field-yellow_pakwv8.jpg")}
                                        alt={listing.crop}
                                        className='w-full h-full object-cover group-hover:scale-105 transition duration-500'
                                    />
                                    <div className='absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-lg text-xs font-bold text-green-700 shadow-sm'>
                                        ₹{listing.price}/kg
                                    </div>
                                    <div className='absolute bottom-3 left-3 bg-black/60 backdrop-blur-sm px-2 py-1 rounded-lg text-xs font-medium text-white shadow-sm flex items-center gap-1'>
                                        <MapPin size={12} /> {listing.location || "Local Market"}
                                    </div>
                                </div>

                                {/* Content */}
                                <div className='p-5 flex-1 flex flex-col'>
                                    <div className='flex justify-between items-start mb-1'>
                                        <h3 className='font-bold text-lg text-gray-900 line-clamp-1'>{listing.crop}</h3>
                                        <span className={`text-xs px-2 py-0.5 rounded-full font-bold ${listing.grade === 'A' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                                            Grade {listing.grade}
                                        </span>
                                    </div>
                                    <p className="text-gray-500 text-sm mb-3">{listing.variety}</p>

                                    <p className='text-sm text-gray-600 mb-4 line-clamp-2 italic'>
                                        "{listing.description || 'No description provided.'}"
                                    </p>

                                    <div className='flex items-center gap-2 text-xs text-gray-400 border-t border-gray-50 pt-3 mt-auto'>
                                        <span className='font-medium text-gray-500'>{listing.users?.name || 'Local Farmer'}</span>
                                        <span className="mx-1">•</span>
                                        <span>Freshness: {listing.freshness}</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {!loading && filteredListings.length === 0 && (
                    <div className='text-center py-20 bg-white rounded-xl border border-gray-100 mt-4'>
                        <Sprout className="mx-auto text-gray-300 mb-2" size={48} />
                        <h3 className='text-gray-900 font-bold text-lg'>No produce found</h3>
                        <p className='text-gray-500'>Try adjusting your search or filters.</p>
                    </div>
                )}
            </div>
        </div>
    )
}

export default Marketplace