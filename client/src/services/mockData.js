export const MOCK_DATA = {
    FARMER_DASHBOARD: {
        totalBatches: 12,
        activeListings: 5,
        spoilageAlerts: 2,
        aiDemandSummary: "High demand for Tomatoes in local markets.",
    },
    AI_DEMAND_RESPONSE: {
        demand: "High",
        suggestedPrice: "30-34",
        recommendation: "List now"
    },
    GRADING_RESULT: {
        grade: "A",
        explanation: "Color is uniform red, size is optimal (>50mm), no visible blemishes.",
    },
    MARKETPLACE_LISTINGS: [
        {
            id: '1',
            crop: 'Tomato',
            quantity: '500 kg',
            price: 32,
            grade: 'A',
            freshness: 'Fresh',
            farmerName: 'Ramesh Kumar',
            location: 'Nashik, MH',
            image: "https://res.cloudinary.com/gopim/image/upload/v1770307278/wheat-field-yellow_pakwv8.jpg",
            batchId: 'batch_123',
        },
        {
            id: '2',
            crop: 'Potato',
            quantity: '1200 kg',
            price: 18,
            grade: 'B',
            freshness: 'Moderate',
            farmerName: 'Suresh Patil',
            location: 'Pune, MH',
            image: "https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&q=80&w=1000",
            batchId: 'batch_456',
        },
        {
            id: '3',
            crop: 'Onion',
            quantity: '800 kg',
            price: 25,
            grade: 'A',
            freshness: 'Fresh',
            farmerName: 'Vijay Singh',
            location: 'Nagpur, MH',
            image: "https://images.unsplash.com/photo-1618512496248-a07fe83aa8cb?auto=format&fit=crop&q=80&w=1000",
            batchId: 'batch_789',
        }
    ],
    BATCH_TRACEABILITY: {
        batchId: "batch_123",
        farmerId: "farmer_01",
        farmerName: "Ramesh Kumar",
        harvestDate: "2026-02-01",
        grade: "A",
        freshness: "Fresh",
        storageHistory: [
            { location: "Farm Storage", date: "2026-02-01", status: "Harvested" },
            { location: "Cold Chain Logistics", date: "2026-02-02", status: "In Transit" }
        ],
        blockchainHash: "0x8f2a5b3c9d1e4f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0",
    },
    FARMER_LISTINGS: [
        {
            id: '101',
            crop: 'Tomato',
            variety: 'Hybrid Red',
            quantity: '500 kg',
            price: 32,
            grade: 'A',
            harvestDate: '2026-02-10',
            status: 'Active',
            image: "https://res.cloudinary.com/gopim/image/upload/v1770307278/wheat-field-yellow_pakwv8.jpg",
            views: 45,
            inquiries: 3
        },
        {
            id: '102',
            crop: 'Potato',
            variety: 'Agra Special',
            quantity: '1200 kg',
            price: 18,
            grade: 'B',
            harvestDate: '2026-02-08',
            status: 'Pending',
            image: "https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&q=80&w=1000",
            views: 12,
            inquiries: 0
        },
        {
            id: '103',
            crop: 'Onion',
            variety: 'Nashik Pink',
            quantity: '800 kg',
            price: 25,
            grade: 'A',
            harvestDate: '2026-01-25',
            status: 'Sold',
            image: "https://images.unsplash.com/photo-1618512496248-a07fe83aa8cb?auto=format&fit=crop&q=80&w=1000",
            views: 120,
            inquiries: 15
        }
    ]
};
