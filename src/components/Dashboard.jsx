import { useState, useMemo, useEffect } from 'react';
import { useData } from '../context/DataContext';
import FilterPanel from './FilterPanel';
import SalesTable from './SalesTable';
import UserTable from './UserTable';
import RevenueChart from './RevenueChart';
import StatisticsPanel from './StatisticsPanel';
import { transformSalesData, filterAndSort, calculateStatistics, aggregateByCategory, calculateTrends } from '../utils/dataTransformations';
import './Dashboard.css';

const Dashboard = () => {
    const { salesData, userData, revenueData, aggregatedData, loading, error, filters, updateFilters } = useData();
    const [sortConfig, setSortConfig] = useState({ key: 'date', direction: 'desc' });
    const [selectedView, setSelectedView] = useState('sales');
    const [searchTerm, setSearchTerm] = useState('');

    // BUG 17: useMemo dependencies might be incomplete, causing unnecessary recalculations
    const transformedSales = useMemo(() => {
        return transformSalesData(salesData);
    }, [salesData]);

    // BUG 18: Complex filtering logic that runs on every render
    const filteredSales = useMemo(() => {
        let filtered = filterAndSort(transformedSales, filters, sortConfig);

        // Additional search filter
        if (searchTerm) {
            filtered = filtered.filter(sale =>
                sale.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
                sale.region.toLowerCase().includes(searchTerm.toLowerCase()) ||
                sale.status.toLowerCase().includes(searchTerm.toLowerCase())
            );
        }

        return filtered;
    }, [transformedSales, filters, sortConfig, searchTerm]);

    const filteredUsers = useMemo(() => {
        return filterAndSort(userData, filters, sortConfig);
    }, [userData, filters, sortConfig]);

    // BUG 19: Statistics calculated on every render, should be memoized
    const salesStats = calculateStatistics(filteredSales);
    const categoryBreakdown = aggregateByCategory(filteredSales);
    const revenueTrends = calculateTrends(revenueData);

    // BUG 20: Event listener added but never cleaned up
    useEffect(() => {
        const handleKeyPress = (e) => {
            if (e.key === 'Escape') {
                setSearchTerm('');
            }
        };

        window.addEventListener('keydown', handleKeyPress);
        // Missing cleanup: window.removeEventListener
    }, []);

    const handleSort = (key) => {
        setSortConfig(prev => ({
            key,
            direction: prev.key === key && prev.direction === 'asc' ? 'desc' : 'asc'
        }));
    };

    if (loading && salesData.length === 0) {
        return <div className="loading">Loading dashboard data...</div>;
    }

    if (error) {
        return <div className="error">Error: {error}</div>;
    }

    return (
        <div className="dashboard">
            <FilterPanel
                filters={filters}
                onFilterChange={updateFilters}
                searchTerm={searchTerm}
                onSearchChange={setSearchTerm}
            />

            <div className="dashboard-tabs">
                <button
                    className={selectedView === 'sales' ? 'active' : ''}
                    onClick={() => setSelectedView('sales')}
                >
                    Sales ({filteredSales.length})
                </button>
                <button
                    className={selectedView === 'users' ? 'active' : ''}
                    onClick={() => setSelectedView('users')}
                >
                    Users ({filteredUsers.length})
                </button>
                <button
                    className={selectedView === 'analytics' ? 'active' : ''}
                    onClick={() => setSelectedView('analytics')}
                >
                    Analytics
                </button>
            </div>

            <StatisticsPanel
                stats={salesStats}
                categoryBreakdown={categoryBreakdown}
                revenueTrends={revenueTrends}
                aggregatedData={aggregatedData}
            />

            <div className="dashboard-content">
                {selectedView === 'sales' && (
                    <SalesTable
                        data={filteredSales}
                        sortConfig={sortConfig}
                        onSort={handleSort}
                    />
                )}
                {selectedView === 'users' && (
                    <UserTable
                        data={filteredUsers}
                        sortConfig={sortConfig}
                        onSort={handleSort}
                    />
                )}
                {selectedView === 'analytics' && (
                    <RevenueChart data={revenueData} />
                )}
            </div>
        </div>
    );
};

export default Dashboard;

