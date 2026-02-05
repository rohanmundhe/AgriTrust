const express = require('express');
const router = express.Router();
const supabase = require('../config/supabaseClient');

// Get All Active Marketplace Listings
router.get('/marketplace', async (req, res) => {
    const { data, error } = await supabase
        .from('listings')
        .select('*, users(name, latitude, longitude, location)') // Using users relation for farmer info
        .eq('status', 'active')
        .order('created_at', { ascending: false });

    if (error) return res.status(500).json({ error: error.message });
    res.json(data);
});

// Get Listing Details
router.get('/listing/:id', async (req, res) => {
    const { id } = req.params;
    const { data, error } = await supabase
        .from('listings')
        .select('*, users(name, bio, location)')
        .eq('id', id)
        .single();

    if (error) return res.status(500).json({ error: error.message });
    res.json(data);
});

// Get Traceability Details
router.get('/traceability/:id', async (req, res) => {
    const { id } = req.params;

    // Fetch listing to extract hash from description (using our hack)
    const { data: listing, error } = await supabase
        .from('listings')
        .select('*, users(name, location)')
        .eq('id', id)
        .single();

    if (error || !listing) return res.status(404).json({ error: "Traceability not found" });

    // Extract Hash
    const hashMatch = listing.description ? listing.description.match(/BLOCKCHAIN_HASH:(0x[a-f0-9]+)/) : null;
    const blockchainHash = hashMatch ? hashMatch[1] : `0x${parseInt(id).toString(16).padStart(40, '0')}`; // Fallback if old listing

    // Generate Mock Timeline History based on Listing Data
    const traceData = {
        blockchainHash: blockchainHash,
        grade: listing.grade || 'A',
        harvestDate: listing.created_at ? new Date(listing.created_at).toLocaleDateString() : 'Recently',
        farmerName: listing.users?.name || 'Unknown Farmer',
        origin: listing.location,
        storageHistory: [
            {
                status: 'Graded & Packed',
                date: new Date(listing.created_at).toLocaleDateString(),
                location: 'Farm Sort Center'
            },
            {
                status: 'Dispatched',
                date: 'In Transit',
                location: 'Logistics Hub'
            }
        ]
    };

    res.json(traceData);
});

// Place an Order
router.post('/orders', async (req, res) => {
    const { listingId, quantity, totalPrice } = req.body;
    const buyerId = req.user.id;

    // 1. Create Order
    const { data: order, error: orderError } = await supabase
        .from('orders')
        .insert([{
            buyer_id: buyerId,
            listing_id: listingId,
            quantity,
            total_price: totalPrice,
            status: 'completed' // For hackathon simplifying payment flow
        }])
        .select()
        .single();

    if (orderError) return res.status(500).json({ error: "Order failed: " + orderError.message });

    // 2. Mark Listing as Sold (Simplification: assuming user buys whole batch)
    // In a real app we would deduct quantity and check if 0.
    const { error: listingError } = await supabase
        .from('listings')
        .update({ status: 'sold' })
        .eq('id', listingId);

    if (listingError) console.error("Failed to update listing status", listingError);

    res.status(201).json(order);
});

// Get My Orders
router.get('/orders', async (req, res) => {
    const { data, error } = await supabase
        .from('orders')
        .select('*, listings(*)')
        .eq('buyer_id', req.user.id)
        .order('created_at', { ascending: false });

    if (error) return res.status(500).json({ error: error.message });
    res.json(data);
});

module.exports = router;
