export const ENDPOINTS = {
    AUTH: {
        REGISTER: '/auth/signup',
        LOGIN: '/auth/login',
        ME: '/auth/me',
    },
    FARMER: {
        DASHBOARD: '/farmer/dashboard',
        AI_DEMAND: '/farmer/ai-demand',
        BATCH: '/farmer/batch',
        BATCH_IMAGE: (batchId) => `/farmer/batch/${batchId}/image`,
        BATCH_GRADE: (batchId) => `/farmer/batch/${batchId}/grade`,
        BATCH_FRESHNESS: (batchId) => `/farmer/batch/${batchId}/freshness`,
        BATCH_TRACEABILITY: (batchId) => `/farmer/batch/${batchId}/traceability`,
        BATCH_QR: (batchId) => `/farmer/batch/${batchId}/qr`,
        LIST_BATCH: (batchId) => `/farmer/batch/${batchId}/list`,
        LISTINGS: '/farmer/listings',
        ANALYZE: '/farmer/analyze',
        INSIGHTS: '/farmer/insights',
    },
    BUYER: {
        MARKETPLACE: '/buyer/marketplace',
        LISTING_DETAILS: (listingId) => `/buyer/listing/${listingId}`,
        TRACEABILITY: (batchId) => `/buyer/traceability/${batchId}`,
        ORDER: '/buyer/order',
        ORDERS: '/buyer/orders',
    }
};
