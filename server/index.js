const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ extended: true, limit: '50mb' }));

// Global Request Logger
app.use((req, res, next) => {
    console.log(`[Request] ${req.method} ${req.url} | Size: ${req.headers['content-length'] || '0'} bytes`);
    next();
});

const authMiddleware = require('./middleware/auth');

// Routes
const buyerRoutes = require('./routes/buyerRoutes');
const farmerRoutes = require('./routes/farmerRoutes');
const authRoutes = require('./routes/authRoutes');

app.use('/api/buyer', authMiddleware, buyerRoutes);
app.use('/api/farmer', authMiddleware, farmerRoutes);
app.use('/api/auth', authRoutes);

// General Farmers Endpoint (Public or shared)
const supabase = require('./config/supabaseClient');

app.get('/api/farmers', async (req, res) => {
    const { data: farmers, error } = await supabase
        .from('users')
        .select('id, name, bio, profile_image, latitude, longitude')
        .eq('role', 'farmer');

    if (error) return res.status(500).json({ error: error.message });
    res.json(farmers);
});

app.get('/api/farmers/:id', async (req, res) => {
    const { id } = req.params;

    // Get Farmer Profile
    const { data: farmer, error: farmerError } = await supabase
        .from('users')
        .select('*')
        .eq('id', id)
        .single();

    if (farmerError) return res.status(500).json({ error: farmerError.message });

    // Get Farmer Listings
    const { data: listings, error: listingsError } = await supabase
        .from('listings')
        .select('*')
        .eq('farmer_id', id);

    if (listingsError) return res.status(500).json({ error: listingsError.message });

    res.json({ farmer, listings });
});


app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
