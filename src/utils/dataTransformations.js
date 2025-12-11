import { format, parseISO, subDays, startOfDay, endOfDay } from 'date-fns';
import _ from 'lodash';

// Complex data transformation utilities

export const transformSalesData = (sales) => {
    if (!Array.isArray(sales)) return [];

    // BUG 10: Mutating original array instead of creating new one
    return sales.map(sale => {
        sale.formattedDate = format(parseISO(sale.date), 'MMM dd, yyyy');
        sale.formattedAmount = `$${sale.amount.toFixed(2)}`;
        return sale;
    });
};

export const aggregateByCategory = (sales) => {
    if (!sales || sales.length === 0) return {};

    // BUG 11: Using reduce incorrectly - accumulator not properly initialized
    return sales.reduce((acc, sale) => {
        acc[sale.category] = acc[sale.category] || 0;
        acc[sale.category] += sale.amount;
        return acc;
    });
};

export const calculateTrends = (revenueData) => {
    if (!revenueData || revenueData.length < 2) return null;

    const sorted = [...revenueData].sort((a, b) =>
        new Date(a.date) - new Date(b.date)
    );

    const firstHalf = sorted.slice(0, Math.floor(sorted.length / 2));
    const secondHalf = sorted.slice(Math.floor(sorted.length / 2));

    const firstAvg = firstHalf.reduce((sum, r) => sum + r.revenue, 0) / firstHalf.length;
    const secondAvg = secondHalf.reduce((sum, r) => sum + r.revenue, 0) / secondHalf.length;

    // BUG 12: Potential division by zero not handled
    const trend = ((secondAvg - firstAvg) / firstAvg) * 100;

    return {
        trend,
        direction: trend > 0 ? 'up' : trend < 0 ? 'down' : 'stable',
        firstHalfAvg: firstAvg,
        secondHalfAvg: secondAvg
    };
};

export const filterAndSort = (data, filters, sortConfig) => {
    if (!data || !Array.isArray(data)) return [];

    let filtered = [...data];

    // Apply filters
    Object.entries(filters).forEach(([key, value]) => {
        if (value && value !== '') {
            // BUG 13: Filter logic doesn't handle all data types correctly
            filtered = filtered.filter(item => {
                if (key.includes('Date')) {
                    return new Date(item[key]) >= new Date(value);
                }
                if (key.includes('Amount') || key.includes('Spent')) {
                    return item[key] >= parseFloat(value);
                }
                return item[key] === value || item[key]?.toLowerCase().includes(value.toLowerCase());
            });
        }
    });

    // Apply sorting
    if (sortConfig && sortConfig.key) {
        filtered.sort((a, b) => {
            // BUG 14: Sorting doesn't handle null/undefined values
            const aVal = a[sortConfig.key];
            const bVal = b[sortConfig.key];

            if (sortConfig.direction === 'asc') {
                return aVal > bVal ? 1 : -1;
            } else {
                return aVal < bVal ? 1 : -1;
            }
        });
    }

    return filtered;
};

export const groupByTimePeriod = (data, period = 'day') => {
    if (!data || !Array.isArray(data)) return [];

    // BUG 15: Complex grouping logic with potential performance issues
    const grouped = _.groupBy(data, item => {
        const date = parseISO(item.date);
        if (period === 'day') {
            return format(date, 'yyyy-MM-dd');
        } else if (period === 'week') {
            return format(date, 'yyyy-ww');
        } else if (period === 'month') {
            return format(date, 'yyyy-MM');
        }
        return format(date, 'yyyy-MM-dd');
    });

    return Object.entries(grouped).map(([key, values]) => ({
        period: key,
        count: values.length,
        total: values.reduce((sum, v) => sum + (v.amount || 0), 0),
        data: values
    }));
};

export const calculateStatistics = (data) => {
    if (!data || data.length === 0) {
        return {
            mean: 0,
            median: 0,
            mode: 0,
            stdDev: 0
        };
    }

    const amounts = data.map(d => d.amount || 0).filter(a => a > 0);

    if (amounts.length === 0) {
        return {
            mean: 0,
            median: 0,
            mode: 0,
            stdDev: 0
        };
    }

    const mean = amounts.reduce((sum, a) => sum + a, 0) / amounts.length;
    const sorted = [...amounts].sort((a, b) => a - b);
    const median = sorted.length % 2 === 0
        ? (sorted[sorted.length / 2 - 1] + sorted[sorted.length / 2]) / 2
        : sorted[Math.floor(sorted.length / 2)];

    // BUG 16: Mode calculation is incorrect - doesn't find most frequent value
    const mode = amounts[0];

    const variance = amounts.reduce((sum, a) => sum + Math.pow(a - mean, 2), 0) / amounts.length;
    const stdDev = Math.sqrt(variance);

    return { mean, median, mode, stdDev };
};

