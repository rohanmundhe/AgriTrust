import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Plus, Search, Filter, MoreVertical, Eye, MessageSquare, Edit2, Trash2, Tag, Calendar, Package } from 'lucide-react'
import api from '../services/api'
import { ENDPOINTS } from '../services/endpoints'

const MyListings = () => {
    const [listings, setListings] = useState([])
    const [loading, setLoading] = useState(true)
    const [filter, setFilter] = useState('All')

    useEffect(() => {
        fetchListings()
    }, [])

    const fetchListings = async () => {
        try {
            const res = await api.get(ENDPOINTS.FARMER.LISTINGS)
            setListings(res.data)
            setLoading(false)
        } catch (error) {
            console.error("Failed to fetch listings", error)
            setLoading(false)
        }
    }

    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this listing?")) return;
        try {
            console.log("Deleting listing id:", id);
            await api.delete(ENDPOINTS.FARMER.LISTINGS + `/${id}`);
            // Optimistic update or fetch
            setListings(prev => prev.filter(l => l.id !== id));
        } catch (error) {
            console.error("Delete failed", error);
            alert("Failed to delete listing. Please try again.");
            fetchListings(); // Revert if failed
        }
    }

    const handleUpdateStatus = async (id, currentStatus) => {
        const newStatus = currentStatus === 'active' ? 'sold' : 'active';
        try {
            await api.put(ENDPOINTS.FARMER.LISTINGS + `/${id}`, { status: newStatus });
            fetchListings();
        } catch (error) {
            console.error("Update failed", error);
        }
    }

    const getStatusColor = (status) => {
        switch (status?.toLowerCase()) {
            case 'active': return 'bg-green-100 text-green-700'
            case 'pending': return 'bg-yellow-100 text-yellow-700'
            case 'sold': return 'bg-gray-100 text-gray-500'
            default: return 'bg-gray-100 text-gray-700'
        }
    }

    const [editingListing, setEditingListing] = useState(null)
    const [openMenuId, setOpenMenuId] = useState(null)

    const handleEditClick = (listing) => {
        setEditingListing({ ...listing })
    }

    const handleUpdateChange = (e) => {
        setEditingListing({ ...editingListing, [e.target.name]: e.target.value })
    }

    const handleUpdateSubmit = async () => {
        try {
            await api.put(ENDPOINTS.FARMER.LISTINGS + `/${editingListing.id}`, {
                quantity: editingListing.quantity,
                price: editingListing.price,
                status: editingListing.status
            });
            setEditingListing(null);
            fetchListings();
        } catch (error) {
            console.error("Update failed", error);
            alert("Failed to update listing");
        }
    }

    const filteredListings = filter === 'All' ? listings : listings.filter(l => l.status?.toLowerCase() === filter.toLowerCase())

    return (
        <div className='min-h-screen bg-gray-50 pb-20'>
            {/* Header */}
            <div className='bg-white border-b border-gray-100 py-8 px-6 md:px-16 lg:px-24 xl:px-32 sticky top-20 z-40'>
                <div className='flex flex-col md:flex-row justify-between items-start md:items-center gap-4'>
                    <div>
                        <h1 className='text-2xl font-bold text-gray-900'>My Inventory</h1>
                        <p className='text-gray-500 text-sm mt-1'>Manage your batches and track sales.</p>
                    </div>
                    <Link to="/farmer/add-batch" className='bg-green-600 hover:bg-green-700 text-white px-5 py-2.5 rounded-xl font-bold flex items-center gap-2 transition shadow-lg shadow-green-100'>
                        <Plus size={20} /> Add New Batch
                    </Link>
                </div>

                {/* Filters */}
                <div className='flex items-center gap-4 mt-6 overflow-x-auto pb-2 no-scrollbar'>
                    {['All', 'Active', 'Sold'].map(status => (
                        <button
                            key={status}
                            onClick={() => setFilter(status)}
                            className={`px-4 py-2 rounded-full text-sm font-bold whitespace-nowrap transition-all ${filter === status
                                ? 'bg-green-100 text-green-700 ring-1 ring-green-200'
                                : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
                                }`}
                        >
                            {status}
                        </button>
                    ))}
                </div>
            </div>

            {/* Content */}
            <div className='px-6 md:px-16 lg:px-24 xl:px-32 mt-8'>
                {loading ? (
                    <div className='flex justify-center items-center h-64 text-green-600'>Loading your listings...</div>
                ) : filteredListings.length === 0 ? (
                    <div className='text-center py-20 bg-white rounded-3xl border border-gray-100 shadow-sm'>
                        <div className='w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4 text-gray-400'>
                            <Package size={40} />
                        </div>
                        <h3 className='text-xl font-bold text-gray-900'>No listings found</h3>
                        <p className='text-gray-500 mt-2 mb-6'>Get started by adding your first batch of produce.</p>
                        <Link to="/farmer/add-batch" className='text-green-600 font-bold hover:underline'>+ Create Listing</Link>
                    </div>
                ) : (
                    <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
                        {filteredListings.map(listing => (
                            <div key={listing.id} className='bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all group overflow-hidden flex flex-col'>
                                {/* Image Area */}
                                <div className='h-48 bg-gray-200 relative overflow-hidden'>
                                    <img src={listing.image} alt={listing.crop} className='w-full h-full object-cover group-hover:scale-105 transition-transform duration-500' />
                                    <div className='absolute top-3 left-3'>
                                        <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase backdrop-blur-md ${getStatusColor(listing.status)}`}>
                                            {listing.status}
                                        </span>
                                    </div>
                                    <div className='absolute top-3 right-3 relative'>
                                        <button
                                            onClick={() => setOpenMenuId(openMenuId === listing.id ? null : listing.id)}
                                            className='w-8 h-8 rounded-full bg-white/90 backdrop-blur text-gray-700 flex items-center justify-center hover:bg-white hover:text-green-600 transition shadow-sm'
                                        >
                                            <MoreVertical size={16} />
                                        </button>

                                        {/* Dropdown Menu */}
                                        {openMenuId === listing.id && (
                                            <div className="absolute right-0 mt-2 w-32 bg-white rounded-xl shadow-xl border border-gray-100 z-10 overflow-hidden animate-in fade-in zoom-in duration-200">
                                                <button
                                                    onClick={() => {
                                                        handleEditClick(listing);
                                                        setOpenMenuId(null);
                                                    }}
                                                    className="w-full text-left px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-2"
                                                >
                                                    <Edit2 size={14} /> Edit
                                                </button>
                                                <button
                                                    onClick={() => {
                                                        handleDelete(listing.id);
                                                        setOpenMenuId(null);
                                                    }}
                                                    className="w-full text-left px-4 py-3 text-sm text-red-600 hover:bg-red-50 flex items-center gap-2"
                                                >
                                                    <Trash2 size={14} /> Delete
                                                </button>
                                            </div>
                                        )}
                                    </div>
                                </div>

                                {/* Details */}
                                <div className='p-5 flex-1 flex flex-col'>
                                    <div className='flex justify-between items-start mb-2'>
                                        <div>
                                            <h3 className='text-lg font-bold text-gray-900'>{listing.crop}</h3>
                                            <p className='text-sm text-gray-500'>{listing.variety}</p>
                                        </div>
                                        <div className='text-right'>
                                            <p className='text-lg font-bold text-green-700'>₹{listing.price}<span className='text-xs font-normal text-gray-500'>/kg</span></p>
                                        </div>
                                    </div>

                                    <div className='grid grid-cols-2 gap-3 my-4'>
                                        <div className='bg-gray-50 p-2 rounded-lg'>
                                            <p className='text-xs text-gray-500 flex items-center gap-1'><Package size={12} /> Quantity</p>
                                            <p className='font-semibold text-gray-800'>{listing.quantity}</p>
                                        </div>
                                        <div className='bg-gray-50 p-2 rounded-lg'>
                                            <p className='text-xs text-gray-500 flex items-center gap-1'><Tag size={12} /> Grade</p>
                                            <p className='font-semibold text-gray-800'>Grade {listing.grade}</p>
                                        </div>
                                    </div>

                                    <div className='mt-auto pt-4 border-t border-gray-100 flex items-center justify-between text-sm text-gray-500'>
                                        <button
                                            onClick={() => handleUpdateStatus(listing.id, listing.status)}
                                            className='text-xs font-semibold text-blue-600 hover:underline'
                                        >
                                            {listing.status === 'active' ? 'Mark Sold' : 'Mark Active'}
                                        </button>
                                        <div className='flex items-center gap-2'>
                                            <button
                                                onClick={() => handleEditClick(listing)}
                                                className='p-1.5 hover:bg-blue-50 rounded-md text-gray-400 hover:text-blue-600 transition'
                                                title="Edit Listing"
                                            >
                                                <Edit2 size={16} />
                                            </button>
                                            <button
                                                onClick={() => handleDelete(listing.id)}
                                                className='p-1.5 hover:bg-red-50 rounded-md text-gray-400 hover:text-red-600 transition'
                                                title="Delete Listing"
                                            >
                                                <Trash2 size={16} />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {/* Edit Modal */}
            {editingListing && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-2xl w-full max-w-md p-6 shadow-xl animate-in zoom-in duration-200">
                        <h3 className="text-xl font-bold mb-4">Edit Listing</h3>

                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Price per kg (₹)</label>
                                <input
                                    type="number"
                                    name="price"
                                    value={editingListing.price}
                                    onChange={handleUpdateChange}
                                    className="w-full border border-gray-300 rounded-lg p-3"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Quantity (kg)</label>
                                <input
                                    type="number"
                                    name="quantity"
                                    value={editingListing.quantity}
                                    onChange={handleUpdateChange}
                                    className="w-full border border-gray-300 rounded-lg p-3"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                                <select
                                    name="status"
                                    value={editingListing.status}
                                    onChange={handleUpdateChange}
                                    className="w-full border border-gray-300 rounded-lg p-3 bg-white"
                                >
                                    <option value="active">Active</option>
                                    <option value="sold">Sold</option>
                                </select>
                            </div>
                        </div>

                        <div className="flex gap-3 mt-6">
                            <button
                                onClick={() => setEditingListing(null)}
                                className="flex-1 py-3 text-gray-600 font-bold hover:bg-gray-50 rounded-xl"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={handleUpdateSubmit}
                                className="flex-1 py-3 bg-green-600 text-white font-bold rounded-xl hover:bg-green-700 shadow-lg shadow-green-100"
                            >
                                Save Changes
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}

export default MyListings