import React from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar'
import ProtectedRoute from './components/ProtectedRoute'

// Public Pages
import Home from './pages/Home'
import Auth from './pages/Auth'

// Farmer Pages
import FarmerDashboard from './pages/FarmerDashboard'
import AddBatch from './pages/AddBatch'
import MyListings from './pages/MyListings'

import Insights from './pages/Insights'

// Buyer Pages
import BuyerDashboard from './pages/BuyerDashboard'
import ListingDetails from './pages/ListingDetails'
import MyOrders from './pages/MyOrders'

const App = () => {
  const { pathname } = useLocation()

  // Hide Navbar on login/signup page if desired, or keep it. 
  // For now keeping it everywhere for simplicity.

  return (
    <div>
      <Navbar />
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Auth />} />
        <Route path="/signup" element={<Auth />} />
        <Route path="/buyer/marketplace" element={<BuyerDashboard />} />
        <Route path="/buyer/listing/:id" element={<ListingDetails />} />

        {/* Farmer Routes */}
        <Route element={<ProtectedRoute allowedRoles={['farmer']} />}>
          <Route path="/farmer/dashboard" element={<FarmerDashboard />} />
          <Route path="/farmer/add-batch" element={<AddBatch />} />
          <Route path="/farmer/listings" element={<MyListings />} />
          <Route path="/farmer/insights" element={<Insights />} />
        </Route>

        {/* Buyer Routes (Protected) */}
        <Route element={<ProtectedRoute allowedRoles={['buyer']} />}>
          <Route path="/buyer/orders" element={<MyOrders />} />
        </Route>

        {/* Fallback */}
        <Route path="*" element={<Home />} />
      </Routes>
    </div>
  )
}

export default App