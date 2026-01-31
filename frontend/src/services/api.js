import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Request interceptor
api.interceptors.request.use(
    (config) => {
        // Add auth token if available
        const token = localStorage.getItem('token');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => Promise.reject(error)
);

// Response interceptor
api.interceptors.response.use(
    (response) => response,
    (error) => {
        console.error('API Error:', error.response?.data || error.message);
        return Promise.reject(error);
    }
);

// Lead API functions
export const leadsAPI = {
    // Get all leads with optional filters
    getAll: (params = {}) =>
        api.get('/api/leads', { params }),

    // Get single lead
    getById: (id) =>
        api.get(`/api/leads/${id}`),

    // Create new lead
    create: (leadData) =>
        api.post('/api/leads', leadData),

    // Update lead
    update: (id, leadData) =>
        api.put(`/api/leads/${id}`, leadData),

    // Delete lead
    delete: (id) =>
        api.delete(`/api/leads/${id}`),

    // Get lead statistics
    getStats: () =>
        api.get('/api/leads/stats/overview'),

    // Upload CSV file
    uploadCSV: (file) => {
        const formData = new FormData();
        formData.append('file', file);
        return api.post('/api/leads/upload-csv', formData, {
            headers: {
                'Content-Type': 'multipart/form-data',
            },
        });
    },
};

// Scoring API functions
export const scoringAPI = {
    // Score single lead
    scoreLead: (id) =>
        api.get(`/api/leads/${id}/score`),

    // Batch score leads
    scoreBatch: (leadIds = null) =>
        api.post('/api/leads/score-batch', leadIds ? { lead_ids: leadIds } : {}),
};

// Email API functions
export const emailAPI = {
    // Generate AI email draft
    generateEmail: (leadId, regenerate = false) =>
        api.get(`/api/leads/${leadId}/email`, { params: { regenerate } }),

    // Save email draft
    saveEmail: (leadId, email) =>
        api.post(`/api/leads/${leadId}/email`, { ai_email: email }),

    // Get sales pitch
    getSalesPitch: (leadId) =>
        api.get(`/api/leads/${leadId}/pitch`),
};

// Health check
export const healthAPI = {
    check: () => api.get('/api/health'),
};

export default api;
