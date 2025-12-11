import { useMemo } from 'react';
import { format, parseISO } from 'date-fns';
import './RevenueChart.css';

const RevenueChart = ({ data }) => {
    // BUG 25: Chart calculations not memoized, recalculates on every render
    const chartData = useMemo(() => {
        if (!data || data.length === 0) return [];

        return data.map(item => ({
            date: format(parseISO(item.date), 'MMM dd'),
            revenue: item.revenue,
            transactions: item.transactions,
            avgOrderValue: item.averageOrderValue
        }));
    }, [data]);

    const maxRevenue = useMemo(() => {
        if (chartData.length === 0) return 0;
        return Math.max(...chartData.map(d => d.revenue));
    }, [chartData]);

    // BUG 26: Simple bar chart implementation, but scaling logic has potential issues
    const getBarHeight = (revenue) => {
        if (maxRevenue === 0) return 0;
        return (revenue / maxRevenue) * 100;
    };

    if (chartData.length === 0) {
        return <div className="empty-state">No revenue data available</div>;
    }

    return (
        <div className="revenue-chart">
            <h3>Revenue Trend (Last 30 Days)</h3>
            <div className="chart-container">
                <div className="chart-bars">
                    {chartData.map((item, index) => (
                        <div key={index} className="chart-bar-wrapper">
                            <div className="chart-bar-container">
                                <div
                                    className="chart-bar"
                                    style={{ height: `${getBarHeight(item.revenue)}%` }}
                                    title={`$${item.revenue.toLocaleString()}`}
                                />
                            </div>
                            <div className="chart-label">{item.date}</div>
                            <div className="chart-value">${(item.revenue / 1000).toFixed(1)}k</div>
                        </div>
                    ))}
                </div>
            </div>
            <div className="chart-stats">
                <div className="stat-item">
                    <span className="stat-label">Total Revenue:</span>
                    <span className="stat-value">
                        ${chartData.reduce((sum, d) => sum + d.revenue, 0).toLocaleString()}
                    </span>
                </div>
                <div className="stat-item">
                    <span className="stat-label">Total Transactions:</span>
                    <span className="stat-value">
                        {chartData.reduce((sum, d) => sum + d.transactions, 0).toLocaleString()}
                    </span>
                </div>
                <div className="stat-item">
                    <span className="stat-label">Average Order Value:</span>
                    <span className="stat-value">
                        ${(chartData.reduce((sum, d) => sum + d.avgOrderValue, 0) / chartData.length).toFixed(2)}
                    </span>
                </div>
            </div>
        </div>
    );
};

export default RevenueChart;

