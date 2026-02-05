import React, { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import api from '../services/api'
import { ENDPOINTS } from '../services/endpoints'
import { MapPin, ShieldCheck, Truck, Warehouse, Sprout, CheckCircle, ArrowLeft } from 'lucide-react'

const ListingDetails = () => {
    const { id } = useParams()
    const navigate = useNavigate()
    const [listing, setListing] = useState(null)
    const [traceability, setTraceability] = useState(null)
    const [loading, setLoading] = useState(true)
    const [processing, setProcessing] = useState(false)
    const [quantity, setQuantity] = useState(50)

    // Get user role from local storage strictly for UI logic (backend handles security)
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    const userRole = user.role;

    const handleOrder = async () => {
        if (!listing) return;
        setProcessing(true);
        try {
            await api.post(ENDPOINTS.BUYER.ORDERS, {
                listingId: listing.id,
                quantity: quantity,
                totalPrice: listing.price * quantity
            });
            alert("Order placed successfully! Redirecting to your orders...");
            navigate('/buyer/dashboard'); // Redirect to orders/dashboard
        } catch (error) {
            console.error("Order failed", error);
            alert("Failed to place order.");
        } finally {
            setProcessing(false);
        }
    }

    useEffect(() => {
        const fetchData = async () => {
            try {
                const listRes = await api.get(ENDPOINTS.BUYER.LISTING_DETAILS(id))
                setListing(listRes.data)

                // Pass the listing ID itself for traceability lookup
                const traceRes = await api.get(ENDPOINTS.BUYER.TRACEABILITY(id))
                setTraceability(traceRes.data)

                setLoading(false)
            } catch (err) {
                setLoading(false)
            }
        }
        fetchData()
    }, [id])

    if (loading) return <div className='p-20 text-center'>Loading details...</div>
    if (!listing) return <div className='p-20 text-center'>Listing not found</div>

    return (
        <div className='bg-white min-h-screen pb-20'>
            {/* Header Image Area */}
            <div className='relative h-64 md:h-80 w-full bg-gray-200'>
                <img
                    src={listing.image === "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&q=80&w=1000"
                        ? "https://res.cloudinary.com/gopim/image/upload/v1770307278/wheat-field-yellow_pakwv8.jpg"
                        : (listing.image || "https://res.cloudinary.com/gopim/image/upload/v1770307278/wheat-field-yellow_pakwv8.jpg")}
                    alt={listing.crop}
                    className='w-full h-full object-cover'
                />
                <button onClick={() => navigate(-1)} className='absolute top-6 left-6 bg-white/90 p-2 rounded-full hover:bg-white transition shadow-sm z-20'>
                    <ArrowLeft size={24} />
                </button>
                <div className="absolute inset-0 bg-black/10"></div>
            </div>

            <div className='max-w-7xl mx-auto px-6 md:px-16 lg:px-24 xl:px-32 -mt-16 relative z-10'>
                <div className='grid grid-cols-1 lg:grid-cols-3 gap-8 items-start'>

                    {/* Main Info */}
                    <div className='lg:col-span-2 space-y-6'>
                        <div className='bg-white rounded-3xl p-8 shadow-sm border border-gray-100'>
                            <div className='flex flex-col sm:flex-row justify-between items-start gap-4 mb-4'>
                                <div>
                                    <div className='flex items-center gap-2 mb-2'>
                                        <span className='bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-bold'>Grade {listing.grade}</span>
                                        <span className='bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-sm font-bold'>{listing.freshness}</span>
                                    </div>
                                    <h1 className='text-3xl md:text-4xl font-bold text-gray-900'>{listing.crop}</h1>
                                    <div className='flex items-center gap-2 text-gray-500 mt-2'>
                                        <MapPin size={18} /> {listing.location} <span className="text-gray-300">|</span> <span className="font-medium text-gray-600">Farmer: {listing.users?.name || listing.farmerName || 'Unknown'}</span>
                                    </div>
                                </div>
                                <div className='sm:text-right w-full sm:w-auto flex flex-row sm:flex-col justify-between items-center sm:items-end'>
                                    <p className='text-3xl font-bold text-green-700'>₹{listing.price}</p>
                                    <p className='text-gray-400 text-sm'>per kg</p>
                                </div>
                            </div>

                            <div className='mt-6 mb-4'>
                                <img
                                    src={listing.image || "https://res.cloudinary.com/gopim/image/upload/v1770307278/wheat-field-yellow_pakwv8.jpg"}
                                    alt="Crop"
                                    className="w-full max-h-96 object-cover rounded-2xl shadow-sm"
                                />
                            </div>

                            <p className='text-gray-600 leading-relaxed py-4 border-t border-gray-100 mt-4'>
                                {(listing.description || `Delicious, farm-fresh ${listing.crop} harvested directly from ${listing.location}. Quality checked and verified for optimal freshness.`).replace(/BLOCKCHAIN_HASH:0x[a-f0-9]+/, '').trim()}
                            </p>

                            {/* Traceability Timeline */}
                            {/* Traceability Timeline Removed as per request */}
                        </div>
                    </div>

                    {/* Right: Checkout Card */}
                    <div className='lg:col-span-1'>
                        <div className='bg-white rounded-3xl p-6 shadow-xl shadow-gray-200/50 border border-gray-100 sticky top-24'>
                            <h3 className='text-xl font-bold mb-6 text-gray-900'>Order Summary</h3>

                            <div className='flex justify-between items-center py-3 border-b border-gray-100 mb-4'>
                                <span className='text-gray-500 font-medium'>Quantity (kg)</span>
                                <input
                                    type="number"
                                    value={quantity}
                                    onChange={(e) => setQuantity(Number(e.target.value))}
                                    className='w-24 text-right border border-gray-200 rounded-lg p-2 font-bold focus:outline-none focus:ring-2 focus:ring-green-500'
                                />
                            </div>
                            <div className='flex justify-between items-center mb-8'>
                                <span className='text-gray-500 font-medium'>Total Amount</span>
                                <span className='text-2xl font-bold text-gray-900'>₹{(listing.price * quantity).toLocaleString()}</span>
                            </div>

                            {userRole === 'farmer' ? (
                                <div className="bg-yellow-50 text-yellow-800 p-4 rounded-xl text-center font-medium mb-6">
                                    Farmers cannot purchase items.
                                </div>
                            ) : (
                                <button onClick={handleOrder} className='w-full bg-green-600 text-white py-4 rounded-xl font-bold hover:bg-green-700 transition shadow-lg shadow-green-100 mb-6 flex justify-center items-center gap-2'>
                                    {processing ? <span className="animate-pulse">Processing...</span> : "Buy Now"}
                                </button>
                            )}

                            {/* Blockchain Widget */}
                            <div className='bg-gray-50 rounded-xl p-4 border border-gray-200'>
                                <div className='flex items-center gap-2 text-green-700 mb-2 font-bold uppercase tracking-wider text-[10px]'>
                                    <ShieldCheck size={14} /> Blockchain Note
                                </div>
                                <p className='text-[10px] font-mono text-gray-500 break-all leading-relaxed'>
                                    {traceability?.blockchainHash}
                                </p>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    )
}

export default ListingDetails