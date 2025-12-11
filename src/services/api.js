import axios from 'axios';

const API_BASE_URL = 'http://localhost:3001/api';

const apiClient = axios.create({
    baseURL: API_BASE_URL,
    timeout: 10000,
    headers: {
        'Content-Type': 'application/json',
    },
});

// BUG 6: No error handling for network failures
apiClient.interceptors.response.use(
    (response) => response.data,
    (error) => {
        // BUG 7: Error handling doesn't properly extract error message
        throw new Error(error.response?.data?.message || 'API Error');
    }
);

export const fetchSalesData = async (filters = {}) => {
    const params = new URLSearchParams();

    // BUG 8: Only some filters are passed, missing others
    if (filters.category) params.append('category', filters.category);
    if (filters.region) params.append('region', filters.region);
    if (filters.status) params.append('status', filters.status);
    // Missing: startDate, endDate, minAmount, maxAmount

    return apiClient.get(`/sales?${params.toString()}`);
};

export const fetchUserData = async (filters = {}) => {
    const params = new URLSearchParams();

    if (filters.tier) params.append('tier', filters.tier);
    if (filters.userStatus) params.append('status', filters.userStatus);
    // Missing: minSpent, maxSpent

    return apiClient.get(`/users?${params.toString()}`);
};

export const fetchRevenueData = async (filters = {}) => {
    const params = new URLSearchParams();

    // BUG 9: Date filters might not be properly formatted
    if (filters.startDate) params.append('startDate', filters.startDate);
    if (filters.endDate) params.append('endDate', filters.endDate);

    return apiClient.get(`/revenue?${params.toString()}`);
};

export const fetchAggregatedData = async () => {
    return apiClient.get('/analytics/aggregated');
};

