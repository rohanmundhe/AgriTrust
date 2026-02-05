const express = require('express');
const router = express.Router();
const supabase = require('../config/supabaseClient');
const jwt = require('jsonwebtoken');

const JWT_SECRET = process.env.JWT_SECRET || 'supersecretkey';

// LOGIN
router.post('/login', async (req, res) => {
    const { email, password, role } = req.body;
    console.log("Login attempt:", { email, role });

    // Simple lookup (In real app, check password hash)
    const { data: user, error } = await supabase
        .from('users')
        .select('*')
        .eq('email', email)
        .eq('role', role)
        .single();

    if (error) console.error("Supabase Login Error:", error);
    if (!user) console.warn("User not found or RLS blocking access");

    if (error || !user || user.password !== password) {
        return res.status(401).json({ error: 'Invalid credentials or user not found' });
    }

    // Generate Token
    const token = jwt.sign({ id: user.id, role: user.role, name: user.name }, JWT_SECRET, { expiresIn: '24h' });

    res.json({ token, user, role: user.role });
});

// SIGNUP
router.post('/signup', async (req, res) => {
    const { email, password, name, role } = req.body;
    console.log("Signup attempt:", { email, name, role });

    // Check if user exists
    const { data: existingUser, error: findError } = await supabase
        .from('users')
        .select('id')
        .eq('email', email)
        .single();

    if (findError && findError.code !== 'PGRST116') { // PGRST116 is normal "not found" for single()
        console.error("Supabase User Check Error:", findError);
    }

    if (existingUser) {
        return res.status(400).json({ error: 'User already exists' });
    }

    // Create User
    const { data, error } = await supabase
        .from('users')
        .insert([{ email, password, name, role }]) // Storing plain password for hackathon speed!
        .select()
        .single();

    if (error) {
        console.error("Supabase Signup Insert Error:", error);
        return res.status(500).json({ error: error.message });
    }

    // Generate Token
    const token = jwt.sign({ id: data.id, role: data.role, name: data.name }, JWT_SECRET, { expiresIn: '24h' });

    res.status(201).json({ token, user: data, role: data.role });
});

module.exports = router;
