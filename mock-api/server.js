const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

// Simulate network delay
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

// Mock data generators
const generateSalesData = (count = 100) => {
    const categories = ['Electronics', 'Clothing', 'Food', 'Books', 'Toys', 'Home'];
    const regions = ['North', 'South', 'East', 'West', 'Central'];
    const statuses = ['completed', 'pending', 'cancelled', 'refunded'];

    return Array.from({ length: count }, (_, i) => ({
        id: `SALE-${Date.now()}-${i}`,
        date: new Date(Date.now() - Math.random() * 90 * 24 * 60 * 60 * 1000).toISOString(),
        amount: Math.floor(Math.random() * 5000) + 10,
        category: categories[Math.floor(Math.random() * categories.length)],
        region: regions[Math.floor(Math.random() * regions.length)],
        status: statuses[Math.floor(Math.random() * statuses.length)],
        customerId: `CUST-${Math.floor(Math.random() * 1000)}`,
        productId: `PROD-${Math.floor(Math.random() * 500)}`
    }));
};

const generateUserData = (count = 50) => {
    const tiers = ['Bronze', 'Silver', 'Gold', 'Platinum'];
    const statuses = ['active', 'inactive', 'suspended'];

    return Array.from({ length: count }, (_, i) => ({
        id: `USER-${Date.now()}-${i}`,
        name: `User ${i + 1}`,
        email: `user${i + 1}@example.com`,
        tier: tiers[Math.floor(Math.random() * tiers.length)],
        status: statuses[Math.floor(Math.random() * statuses.length)],
        signupDate: new Date(Date.now() - Math.random() * 365 * 24 * 60 * 60 * 1000).toISOString(),
        totalSpent: Math.floor(Math.random() * 10000),
        ordersCount: Math.floor(Math.random() * 50)
    }));
};

const generateRevenueData = (days = 30) => {
    return Array.from({ length: days }, (_, i) => {
        const date = new Date();
        date.setDate(date.getDate() - (days - i - 1));
        return {
            date: date.toISOString().split('T')[0],
            revenue: Math.floor(Math.random() * 50000) + 10000,
            transactions: Math.floor(Math.random() * 200) + 50,
            averageOrderValue: Math.floor(Math.random() * 200) + 50
        };
    });
};

// Store mock data
let salesData = generateSalesData(150);
let userData = generateUserData(75);
let revenueData = generateRevenueData(30);

// Refresh data periodically
setInterval(() => {
    salesData = generateSalesData(150);
    userData = generateUserData(75);
    revenueData = generateRevenueData(30);
}, 60000);

// API Routes
app.get('/api/sales', async (req, res) => {
    await delay(300 + Math.random() * 500);

    const { category, region, status, startDate, endDate, minAmount, maxAmount } = req.query;

    let filtered = [...salesData];

    if (category) filtered = filtered.filter(s => s.category === category);
    if (region) filtered = filtered.filter(s => s.region === region);
    if (status) filtered = filtered.filter(s => s.status === status);
    if (startDate) filtered = filtered.filter(s => s.date >= startDate);
    if (endDate) filtered = filtered.filter(s => s.date <= endDate);
    if (minAmount) filtered = filtered.filter(s => s.amount >= parseInt(minAmount));
    if (maxAmount) filtered = filtered.filter(s => s.amount <= parseInt(maxAmount));

    res.json({
        data: filtered,
        total: filtered.length,
        summary: {
            totalRevenue: filtered.reduce((sum, s) => sum + s.amount, 0),
            averageAmount: filtered.length > 0 ? filtered.reduce((sum, s) => sum + s.amount, 0) / filtered.length : 0
        }
    });
});

app.get('/api/users', async (req, res) => {
    await delay(200 + Math.random() * 400);

    const { tier, status, minSpent, maxSpent } = req.query;

    let filtered = [...userData];

    if (tier) filtered = filtered.filter(u => u.tier === tier);
    if (status) filtered = filtered.filter(u => u.status === status);
    if (minSpent) filtered = filtered.filter(u => u.totalSpent >= parseInt(minSpent));
    if (maxSpent) filtered = filtered.filter(u => u.totalSpent <= parseInt(maxSpent));

    res.json({
        data: filtered,
        total: filtered.length,
        summary: {
            totalUsers: filtered.length,
            totalRevenue: filtered.reduce((sum, u) => sum + u.totalSpent, 0),
            averageSpent: filtered.length > 0 ? filtered.reduce((sum, u) => sum + u.totalSpent, 0) / filtered.length : 0
        }
    });
});

app.get('/api/revenue', async (req, res) => {
    await delay(250 + Math.random() * 350);

    const { startDate, endDate } = req.query;

    let filtered = [...revenueData];

    if (startDate) filtered = filtered.filter(r => r.date >= startDate);
    if (endDate) filtered = filtered.filter(r => r.date <= endDate);

    res.json({
        data: filtered,
        total: filtered.length,
        summary: {
            totalRevenue: filtered.reduce((sum, r) => sum + r.revenue, 0),
            totalTransactions: filtered.reduce((sum, r) => sum + r.transactions, 0),
            averageRevenue: filtered.length > 0 ? filtered.reduce((sum, r) => sum + r.revenue, 0) / filtered.length : 0
        }
    });
});

app.get('/api/analytics/aggregated', async (req, res) => {
    await delay(400 + Math.random() * 600);

    // Complex aggregation endpoint
    const sales = salesData;
    const users = userData;
    const revenue = revenueData;

    const categoryBreakdown = sales.reduce((acc, sale) => {
        acc[sale.category] = (acc[sale.category] || 0) + sale.amount;
        return acc;
    }, {});

    const regionBreakdown = sales.reduce((acc, sale) => {
        acc[sale.region] = (acc[sale.region] || 0) + sale.amount;
        return acc;
    }, {});

    const tierBreakdown = users.reduce((acc, user) => {
        acc[user.tier] = (acc[user.tier] || 0) + 1;
        return acc;
    }, {});

    res.json({
        categoryBreakdown,
        regionBreakdown,
        tierBreakdown,
        totalSales: sales.length,
        totalUsers: users.length,
        totalRevenue: revenue.reduce((sum, r) => sum + r.revenue, 0)
    });
});

app.listen(PORT, () => {
    console.log(`Mock API server running on http://localhost:${PORT}`);
});

