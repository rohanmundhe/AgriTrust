import React, { useEffect, useState } from 'react'
import api from '../services/api'
import { ENDPOINTS } from '../services/endpoints'
import { Link } from 'react-router-dom'
import { Search, Filter, MapPin, BadgeCheck, Map as MapIcon, Grid, X } from 'lucide-react'
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet'
import L from 'leaflet'
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png';
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
    iconRetinaUrl: markerIcon2x,
    iconUrl: markerIcon,
    shadowUrl: markerShadow,
});

const BuyerDashboard = () => {
    const [listings, setListings] = useState([])
    const [farmers, setFarmers] = useState([])
    const [viewMode, setViewMode] = useState('map') // 'map' or 'grid'
    const [selectedFarmer, setSelectedFarmer] = useState(null)
    const [filter, setFilter] = useState('all')

    useEffect(() => {
        // Fetch Listings
        api.get(ENDPOINTS.BUYER.MARKETPLACE)
            .then(res => {
                if (Array.isArray(res.data)) {
                    setListings(res.data)
                } else {
                    setListings([])
                }
            })
            .catch(err => console.error("Marketplace API Error:", err))

        // Fetch Farmers for Map
        api.get('/farmers')
            .then(res => {
                if (Array.isArray(res.data)) {
                    setFarmers(res.data)
                }
            })
            .catch(err => console.error("Farmers API Error:", err))
    }, [])

    const safeListings = Array.isArray(listings) ? listings : []

    const filteredListings = safeListings.filter(item => {
        if (filter === 'all') return true
        if (filter === 'fresh') return item.freshness === 'Fresh'
        if (filter === 'gradeA') return item.grade === 'A'
        return true
    })

    const handleFarmerClick = (farmer) => {
        // Fetch farmer specific listings if needed, or just filter from existing
        // For now, let's just show the modal with their info and filtered listings
        setSelectedFarmer(farmer)
    }

    return (
        <div className='bg-gray-50 min-h-screen py-8 px-6 md:px-16 lg:px-24 xl:px-32'>
            {/* Header / Search */}
            <div className='flex flex-col md:flex-row justify-between items-center mb-10 gap-4'>
                <div>
                    <h1 className='text-3xl font-bold text-gray-900'>Marketplace</h1>
                    <p className='text-gray-500'>Fresh produce directly from verified farmers.</p>
                </div>

                <div className='flex items-center gap-3 w-full md:w-auto overflow-x-auto'>

                    <div className='flex items-center bg-white rounded-lg p-1 border border-gray-200 mr-2'>
                        <button
                            onClick={() => setViewMode('map')}
                            className={`p-2 rounded-md transition ${viewMode === 'map' ? 'bg-green-100 text-green-700' : 'text-gray-400 hover:text-gray-600'}`}
                            title="Map View"
                        >
                            <MapIcon size={20} />
                        </button>
                        <button
                            onClick={() => setViewMode('grid')}
                            className={`p-2 rounded-md transition ${viewMode === 'grid' ? 'bg-green-100 text-green-700' : 'text-gray-400 hover:text-gray-600'}`}
                            title="Grid View"
                        >
                            <Grid size={20} />
                        </button>
                    </div>

                    <div className='relative flex-1 md:w-64'>
                        <Search className='absolute left-3 top-2.5 text-gray-400' size={18} />
                        <input type="text" placeholder='Search produce...' className='w-full pl-10 pr-4 py-2 rounded-full border border-gray-200 focus:outline-none focus:border-green-500' />
                    </div>
                    <button
                        onClick={() => setFilter('all')}
                        className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition ${filter === 'all' ? 'bg-green-600 text-white' : 'bg-white text-gray-600 border border-gray-200'}`}
                    >
                        All
                    </button>
                    <button
                        onClick={() => setFilter('gradeA')}
                        className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition ${filter === 'gradeA' ? 'bg-green-600 text-white' : 'bg-white text-gray-600 border border-gray-200'}`}
                    >
                        Grade A
                    </button>
                    <button
                        onClick={() => setFilter('fresh')}
                        className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition ${filter === 'fresh' ? 'bg-green-600 text-white' : 'bg-white text-gray-600 border border-gray-200'}`}
                    >
                        Fresh Only
                    </button>
                </div>
            </div>

            {/* Content Area */}
            {viewMode === 'map' ? (
                <div className="h-[600px] rounded-2xl overflow-hidden shadow-lg border border-gray-200 relative z-0">
                    <MapContainer center={[19.0760, 72.8777]} zoom={8} scrollWheelZoom={true} className="h-full w-full">
                        <TileLayer
                            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                        />
                        {farmers.map(farmer => (
                            farmer.latitude && farmer.longitude && (
                                <Marker
                                    key={farmer.id}
                                    position={[farmer.latitude, farmer.longitude]}
                                    eventHandlers={{
                                        click: () => handleFarmerClick(farmer),
                                    }}
                                >
                                    <Popup>
                                        <div className="text-center">
                                            <img src={farmer.profile_image || "https://ui-avatars.com/api/?name=" + farmer.name} alt={farmer.name} className="w-10 h-10 rounded-full mx-auto mb-2 object-cover" />
                                            <h3 className="font-bold text-gray-800">{farmer.name}</h3>
                                            <p className="text-xs text-gray-500">{farmer.bio}</p>
                                            <button
                                                onClick={() => handleFarmerClick(farmer)}
                                                className="mt-2 text-xs bg-green-600 text-white px-3 py-1 rounded-full cursor-pointer hover:bg-green-700"
                                            >
                                                View Profile
                                            </button>
                                        </div>
                                    </Popup>
                                </Marker>
                            )
                        ))}
                    </MapContainer>
                </div>
            ) : (
                <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6'>
                    {filteredListings.map(item => (
                        <Link key={item.id} to={`/buyer/listing/${item.id}`} className='bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-lg transition group'>
                            <div className='relative h-48 overflow-hidden'>
                                <img src={item.image} alt={item.crop} className='w-full h-full object-cover group-hover:scale-105 transition duration-500' />
                                <div className='absolute top-3 right-3 bg-white/90 backdrop-blur px-2 py-1 rounded-lg text-xs font-bold text-gray-800 shadow-sm'>
                                    {item.quantity}
                                </div>
                                {item.grade === 'A' && (
                                    <div className='absolute top-3 left-3 bg-green-500 text-white px-2 py-1 rounded-lg text-xs font-bold shadow-sm flex items-center gap-1'>
                                        <BadgeCheck size={12} /> Grade A
                                    </div>
                                )}
                            </div>

                            <div className='p-5'>
                                <div className='flex justify-between items-start mb-2'>
                                    <h3 className='font-bold text-lg text-gray-900'>{item.crop}</h3>
                                    <div className='text-right'>
                                        <span className='block font-bold text-green-700'>₹{item.price}</span>
                                        <span className='text-xs text-gray-400'>per kg</span>
                                    </div>
                                </div>

                                <div className='flex items-center gap-1 text-gray-500 text-sm mb-4'>
                                    <MapPin size={14} />
                                    <span className='truncate'>{item.location}</span>
                                </div>

                                <button className='w-full py-2.5 rounded-xl bg-gray-50 text-gray-700 font-bold hover:bg-green-600 hover:text-white transition cursor-pointer'>
                                    View Details
                                </button>
                            </div>
                        </Link>
                    ))}
                </div>
            )}

            {/* Farmer Details Modal */}
            {selectedFarmer && (
                <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
                    <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
                        <div className="relative h-32 bg-green-600">
                            <button
                                onClick={() => setSelectedFarmer(null)}
                                className="absolute top-4 right-4 bg-white/20 hover:bg-white/40 text-white p-1 rounded-full backdrop-blur-sm transition z-10"
                            >
                                <X size={20} />
                            </button>
                        </div>
                        <div className="px-8 pb-8">
                            <div className="relative -mt-12 mb-6 text-center">
                                <img
                                    src={selectedFarmer.profile_image || "https://ui-avatars.com/api/?name=" + selectedFarmer.name}
                                    alt={selectedFarmer.name}
                                    className="w-24 h-24 rounded-full border-4 border-white shadow-md mx-auto object-cover"
                                />
                                <h2 className="text-2xl font-bold text-gray-900 mt-2">{selectedFarmer.name}</h2>
                                <p className="text-gray-500">{selectedFarmer.bio}</p>
                                <div className="flex items-center justify-center gap-4 mt-2 text-sm text-gray-600">
                                    <span className="flex items-center gap-1"><MapPin size={14} /> Pune, MH</span> {/* Placeholder loc */}
                                    <span className="flex items-center gap-1"><BadgeCheck size={14} className="text-green-500" /> Verified Farmer</span>
                                </div>
                            </div>

                            <div className="border-t border-gray-100 pt-6">
                                <h3 className="text-lg font-bold text-gray-800 mb-4">Available Produce</h3>
                                <div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
                                    {/* Filter listings for this farmer if possible. Since we don't have farmer_id in mock listings usually, we might show all or random ones if not strictly linked yet. I'll mock the filter or show message. */}
                                    {listings.filter(l => l.farmer_id === selectedFarmer.id).length > 0 ? (
                                        listings.filter(l => l.farmer_id === selectedFarmer.id).map(item => (
                                            <div key={item.id} className="border border-gray-100 rounded-xl p-3 flex gap-3 hover:bg-gray-50 transition">
                                                <img src={item.image} className="w-16 h-16 rounded-lg object-cover" />
                                                <div>
                                                    <h4 className="font-bold text-gray-900">{item.crop}</h4>
                                                    <p className="text-sm text-green-600 font-bold">₹{item.price} <span className="text-gray-400 font-normal">/kg</span></p>
                                                    <div className="flex gap-2 mt-1">
                                                        <span className="text-xs bg-gray-100 px-2 py-0.5 rounded text-gray-600">{item.quantity}</span>
                                                        <span className="text-xs bg-gray-100 px-2 py-0.5 rounded text-gray-600 flex items-center gap-1"><MapPin size={10} /> {item.location}</span>
                                                    </div>
                                                </div>
                                            </div>
                                        ))
                                    ) : (
                                        <div className="col-span-2 text-center py-6 text-gray-400">
                                            No active listings found for this farmer.
                                            {/* Fallback for demo if IDs don't match */}
                                            <p className="text-xs mt-2"> (Demo: Ensure farmer_id matches in DB) </p>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}

export default BuyerDashboard
