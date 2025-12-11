# Analytics Dashboard - Senior React Developer Assessment

## Overview

This is a complex React.js application that displays an analytics dashboard with multiple data sources, advanced filtering, sorting, and data transformation capabilities. The application fetches data from mock APIs and processes it through complex business logic before displaying it to users.

## Project Setup

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Install dependencies:

```bash
npm install
```

2. Start the mock API server and development server:

```bash
npm start
```

This will start:

- Mock API server on `http://localhost:3001`
- React development server on `http://localhost:3000`

Alternatively, you can run them separately:

```bash
# Terminal 1 - Mock API
npm run mock-api

# Terminal 2 - React App
npm run dev
```

## Project Structure

```
├── mock-api/
│   └── server.js          # Mock API server with multiple endpoints
├── src/
│   ├── components/         # React components
│   │   ├── Dashboard.jsx
│   │   ├── FilterPanel.jsx
│   │   ├── SalesTable.jsx
│   │   ├── UserTable.jsx
│   │   ├── RevenueChart.jsx
│   │   └── StatisticsPanel.jsx
│   ├── context/
│   │   └── DataContext.jsx    # Global state management
│   ├── services/
│   │   └── api.js             # API service layer
│   ├── utils/
│   │   └── dataTransformations.js  # Complex data processing utilities
│   ├── App.jsx
│   └── main.jsx
└── package.json
```

## Features

### 1. Multi-Source Data Display

- **Sales Data**: Transaction records with filtering by category, region, status, date range, and amount
- **User Data**: Customer information with tier-based filtering
- **Revenue Data**: Time-series revenue data with trend analysis

### 2. Advanced Filtering System

- Multiple filter criteria (category, region, status, date ranges, amounts)
- Real-time filter application
- Search functionality across multiple fields

### 3. Data Processing & Transformation

- Complex statistical calculations (mean, median, mode, standard deviation)
- Data aggregation by category, region, and time periods
- Trend analysis and comparisons
- Data formatting and normalization

### 4. Interactive Features

- Sortable table columns
- Pagination for large datasets
- Tab-based navigation between views
- Real-time data updates

### 5. Visualization

- Revenue trend charts
- Category breakdowns
- Statistical summaries

## API Endpoints

The mock API provides the following endpoints:

- `GET /api/sales` - Fetch sales data with filtering
- `GET /api/users` - Fetch user data with filtering
- `GET /api/revenue` - Fetch revenue data with date filtering
- `GET /api/analytics/aggregated` - Fetch aggregated analytics data

All endpoints support query parameters for filtering.

## Task Instructions

### Your Task

You are tasked with reviewing and improving this analytics dashboard application. The application has several issues that need to be identified and fixed:

1. **Performance Issues**: Some components may have unnecessary re-renders or inefficient calculations
2. **Memory Leaks**: Event listeners or intervals that aren't properly cleaned up
3. **State Management**: Issues with state updates, stale closures, or race conditions
4. **Error Handling**: Missing or incomplete error handling in API calls
5. **Data Processing**: Bugs in data transformation and calculation logic
6. **Code Quality**: Missing dependencies, incorrect implementations, or edge cases not handled

### What to Do

1. **Identify Issues**: Review the codebase and identify all bugs, performance issues, and code quality problems
2. **Fix Critical Bugs**: Fix the most critical issues that affect functionality
3. **Optimize Performance**: Improve component performance and reduce unnecessary re-renders
4. **Improve Code Quality**: Refactor code where necessary for better maintainability
5. **Document Findings**: Document all issues found and fixes applied

### Evaluation Criteria

You will be evaluated on:

- **Debugging Skills**: Ability to identify and understand complex bugs
- **Problem-Solving**: Approach to fixing issues systematically
- **Code Quality**: Writing clean, maintainable, and performant code
- **React Knowledge**: Understanding of React hooks, lifecycle, and best practices
- **Performance Awareness**: Identifying and fixing performance bottlenecks

### Time Estimate

This task should take approximately 2-3 hours for a senior developer.

## Notes

- The application uses React 18 with functional components and hooks
- State management is done through React Context API
- The mock API simulates network delays (300-800ms)
- Data refreshes every 30 seconds automatically
- All bugs are intentional for assessment purposes

## Good Luck!

Take your time, be thorough, and demonstrate your debugging and problem-solving skills.
