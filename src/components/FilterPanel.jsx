import { useState } from 'react';
import './FilterPanel.css';

const FilterPanel = ({ filters, onFilterChange, searchTerm, onSearchChange }) => {
    const [isExpanded, setIsExpanded] = useState(false);

    // BUG 21: Local state not synced with parent, causing potential inconsistencies
    const [localFilters, setLocalFilters] = useState(filters);

    const handleFilterChange = (key, value) => {
        // BUG 22: State update might be stale
        const newFilters = { ...localFilters, [key]: value };
        setLocalFilters(newFilters);
        onFilterChange(newFilters);
    };

    const handleReset = () => {
        const resetFilters = {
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
        };
        setLocalFilters(resetFilters);
        onFilterChange(resetFilters);
    };

    return (
        <div className="filter-panel">
            <div className="filter-header">
                <h2>Filters</h2>
                <div className="filter-actions">
                    <input
                        type="text"
                        placeholder="Search..."
                        value={searchTerm}
                        onChange={(e) => onSearchChange(e.target.value)}
                        className="search-input"
                    />
                    <button onClick={() => setIsExpanded(!isExpanded)}>
                        {isExpanded ? 'Collapse' : 'Expand'}
                    </button>
                    <button onClick={handleReset}>Reset</button>
                </div>
            </div>

            {isExpanded && (
                <div className="filter-content">
                    <div className="filter-group">
                        <h3>Sales Filters</h3>
                        <div className="filter-row">
                            <label>
                                Category:
                                <select
                                    value={localFilters.category}
                                    onChange={(e) => handleFilterChange('category', e.target.value)}
                                >
                                    <option value="">All</option>
                                    <option value="Electronics">Electronics</option>
                                    <option value="Clothing">Clothing</option>
                                    <option value="Food">Food</option>
                                    <option value="Books">Books</option>
                                    <option value="Toys">Toys</option>
                                    <option value="Home">Home</option>
                                </select>
                            </label>

                            <label>
                                Region:
                                <select
                                    value={localFilters.region}
                                    onChange={(e) => handleFilterChange('region', e.target.value)}
                                >
                                    <option value="">All</option>
                                    <option value="North">North</option>
                                    <option value="South">South</option>
                                    <option value="East">East</option>
                                    <option value="West">West</option>
                                    <option value="Central">Central</option>
                                </select>
                            </label>

                            <label>
                                Status:
                                <select
                                    value={localFilters.status}
                                    onChange={(e) => handleFilterChange('status', e.target.value)}
                                >
                                    <option value="">All</option>
                                    <option value="completed">Completed</option>
                                    <option value="pending">Pending</option>
                                    <option value="cancelled">Cancelled</option>
                                    <option value="refunded">Refunded</option>
                                </select>
                            </label>
                        </div>

                        <div className="filter-row">
                            <label>
                                Start Date:
                                <input
                                    type="date"
                                    value={localFilters.startDate}
                                    onChange={(e) => handleFilterChange('startDate', e.target.value)}
                                />
                            </label>

                            <label>
                                End Date:
                                <input
                                    type="date"
                                    value={localFilters.endDate}
                                    onChange={(e) => handleFilterChange('endDate', e.target.value)}
                                />
                            </label>

                            <label>
                                Min Amount:
                                <input
                                    type="number"
                                    value={localFilters.minAmount}
                                    onChange={(e) => handleFilterChange('minAmount', e.target.value)}
                                    min="0"
                                />
                            </label>

                            <label>
                                Max Amount:
                                <input
                                    type="number"
                                    value={localFilters.maxAmount}
                                    onChange={(e) => handleFilterChange('maxAmount', e.target.value)}
                                    min="0"
                                />
                            </label>
                        </div>
                    </div>

                    <div className="filter-group">
                        <h3>User Filters</h3>
                        <div className="filter-row">
                            <label>
                                Tier:
                                <select
                                    value={localFilters.tier}
                                    onChange={(e) => handleFilterChange('tier', e.target.value)}
                                >
                                    <option value="">All</option>
                                    <option value="Bronze">Bronze</option>
                                    <option value="Silver">Silver</option>
                                    <option value="Gold">Gold</option>
                                    <option value="Platinum">Platinum</option>
                                </select>
                            </label>

                            <label>
                                Status:
                                <select
                                    value={localFilters.userStatus}
                                    onChange={(e) => handleFilterChange('userStatus', e.target.value)}
                                >
                                    <option value="">All</option>
                                    <option value="active">Active</option>
                                    <option value="inactive">Inactive</option>
                                    <option value="suspended">Suspended</option>
                                </select>
                            </label>

                            <label>
                                Min Spent:
                                <input
                                    type="number"
                                    value={localFilters.minSpent}
                                    onChange={(e) => handleFilterChange('minSpent', e.target.value)}
                                    min="0"
                                />
                            </label>

                            <label>
                                Max Spent:
                                <input
                                    type="number"
                                    value={localFilters.maxSpent}
                                    onChange={(e) => handleFilterChange('maxSpent', e.target.value)}
                                    min="0"
                                />
                            </label>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default FilterPanel;

