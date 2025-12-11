import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { fetchSalesData, fetchUserData, fetchRevenueData, fetchAggregatedData } from '../services/api';

const DataContext = createContext();

export const useData = () => {
    const context = useContext(DataContext);
    if (!context) {
        throw new Error('useData must be used within DataProvider');
    }
    return context;
};

export const DataProvider = ({ children }) => {
    const [salesData, setSalesData] = useState([]);
    const [userData, setUserData] = useState([]);
    const [revenueData, setRevenueData] = useState([]);
    const [aggregatedData, setAggregatedData] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [filters, setFilters] = useState({
        category: '',
        region: '',
        status: '',
        startDate: '',
        endDate: '',
        minAmount: '',
        maxAmount: '',
        tier: '',
        userStatus: '',
        minSpent: '',
        maxSpent: ''
    });

    // BUG 1: Missing dependency in useEffect - will cause stale closure
    const loadData = useCallback(async () => {
        setLoading(true);
        setError(null);

        try {
            // BUG 2: Race condition - all requests fire simultaneously without proper handling
            const [sales, users, revenue, aggregated] = await Promise.all([
                fetchSalesData(filters),
                fetchUserData(filters),
                fetchRevenueData(filters),
                fetchAggregatedData()
            ]);

            setSalesData(sales.data);
            setUserData(users.data);
            setRevenueData(revenue.data);
            setAggregatedData(aggregated);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    }, []); // BUG: filters not in dependency array

    // BUG 3: This effect runs on every render due to missing dependencies
    useEffect(() => {
        loadData();

        // BUG 4: Memory leak - interval never cleared, and loadData changes on every render
        const interval = setInterval(() => {
            loadData();
        }, 30000);

        // Missing cleanup
    }, [filters]); // Should include loadData but that would cause infinite loop

    const updateFilters = (newFilters) => {
        // BUG 5: State update might not be immediate, causing stale state
        setFilters(newFilters);
        // Should wait for state update or use functional update
    };

    const value = {
        salesData,
        userData,
        revenueData,
        aggregatedData,
        loading,
        error,
        filters,
        updateFilters,
        refreshData: loadData
    };

    return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
};

