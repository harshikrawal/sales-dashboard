import './StatisticsPanel.css';

const StatisticsPanel = ({ stats, categoryBreakdown, revenueTrends, aggregatedData }) => {
    // BUG 27: Component doesn't handle null/undefined props gracefully
    const trendIcon = revenueTrends?.direction === 'up' ? '📈' : revenueTrends?.direction === 'down' ? '📉' : '➡️';
    const trendColor = revenueTrends?.direction === 'up' ? '#4caf50' : revenueTrends?.direction === 'down' ? '#f44336' : '#666';

    return (
        <div className="statistics-panel">
            <h2>Statistics Overview</h2>

            <div className="stats-grid">
                <div className="stat-card">
                    <h3>Sales Statistics</h3>
                    <div className="stat-details">
                        <div className="stat-row">
                            <span>Mean:</span>
                            <span>${stats?.mean?.toFixed(2) || '0.00'}</span>
                        </div>
                        <div className="stat-row">
                            <span>Median:</span>
                            <span>${stats?.median?.toFixed(2) || '0.00'}</span>
                        </div>
                        <div className="stat-row">
                            <span>Mode:</span>
                            <span>${stats?.mode?.toFixed(2) || '0.00'}</span>
                        </div>
                        <div className="stat-row">
                            <span>Std Dev:</span>
                            <span>${stats?.stdDev?.toFixed(2) || '0.00'}</span>
                        </div>
                    </div>
                </div>

                <div className="stat-card">
                    <h3>Category Breakdown</h3>
                    <div className="stat-details">
                        {categoryBreakdown && Object.entries(categoryBreakdown).map(([category, amount]) => (
                            <div key={category} className="stat-row">
                                <span>{category}:</span>
                                <span>${amount.toLocaleString()}</span>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="stat-card">
                    <h3>Revenue Trends</h3>
                    <div className="stat-details">
                        {revenueTrends && (
                            <>
                                <div className="stat-row">
                                    <span>Trend:</span>
                                    <span style={{ color: trendColor }}>
                                        {trendIcon} {revenueTrends.trend?.toFixed(2)}%
                                    </span>
                                </div>
                                <div className="stat-row">
                                    <span>First Half Avg:</span>
                                    <span>${revenueTrends.firstHalfAvg?.toFixed(2)}</span>
                                </div>
                                <div className="stat-row">
                                    <span>Second Half Avg:</span>
                                    <span>${revenueTrends.secondHalfAvg?.toFixed(2)}</span>
                                </div>
                            </>
                        )}
                    </div>
                </div>

                <div className="stat-card">
                    <h3>Aggregated Data</h3>
                    <div className="stat-details">
                        {aggregatedData && (
                            <>
                                <div className="stat-row">
                                    <span>Total Sales:</span>
                                    <span>{aggregatedData.totalSales}</span>
                                </div>
                                <div className="stat-row">
                                    <span>Total Users:</span>
                                    <span>{aggregatedData.totalUsers}</span>
                                </div>
                                <div className="stat-row">
                                    <span>Total Revenue:</span>
                                    <span>${aggregatedData.totalRevenue?.toLocaleString()}</span>
                                </div>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default StatisticsPanel;

