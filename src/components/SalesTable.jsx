import { useMemo, useState } from 'react';
import { format } from 'date-fns';
import './Table.css';

const SalesTable = ({ data, sortConfig, onSort }) => {
    // BUG 23: Pagination state not properly managed, causing performance issues with large datasets
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 20;

    // BUG 24: This calculation runs on every render, should be memoized
    const totalPages = Math.ceil(data.length / itemsPerPage);

    const paginatedData = useMemo(() => {
        const start = (currentPage - 1) * itemsPerPage;
        const end = start + itemsPerPage;
        return data.slice(start, end);
    }, [data, currentPage]);

    const handleSort = (key) => {
        onSort(key);
    };

    const getSortIcon = (key) => {
        if (sortConfig.key !== key) return '↕️';
        return sortConfig.direction === 'asc' ? '↑' : '↓';
    };

    if (data.length === 0) {
        return <div className="empty-state">No sales data available</div>;
    }

    return (
        <div className="table-container">
            <table className="data-table">
                <thead>
                    <tr>
                        <th onClick={() => handleSort('id')} className="sortable">
                            ID {getSortIcon('id')}
                        </th>
                        <th onClick={() => handleSort('date')} className="sortable">
                            Date {getSortIcon('date')}
                        </th>
                        <th onClick={() => handleSort('amount')} className="sortable">
                            Amount {getSortIcon('amount')}
                        </th>
                        <th onClick={() => handleSort('category')} className="sortable">
                            Category {getSortIcon('category')}
                        </th>
                        <th onClick={() => handleSort('region')} className="sortable">
                            Region {getSortIcon('region')}
                        </th>
                        <th onClick={() => handleSort('status')} className="sortable">
                            Status {getSortIcon('status')}
                        </th>
                        <th>Customer ID</th>
                        <th>Product ID</th>
                    </tr>
                </thead>
                <tbody>
                    {paginatedData.map((sale) => (
                        <tr key={sale.id}>
                            <td>{sale.id}</td>
                            <td>{sale.formattedDate || format(new Date(sale.date), 'MMM dd, yyyy')}</td>
                            <td>{sale.formattedAmount || `$${sale.amount.toFixed(2)}`}</td>
                            <td>
                                <span className={`badge badge-${sale.category.toLowerCase()}`}>
                                    {sale.category}
                                </span>
                            </td>
                            <td>{sale.region}</td>
                            <td>
                                <span className={`status status-${sale.status}`}>
                                    {sale.status}
                                </span>
                            </td>
                            <td>{sale.customerId}</td>
                            <td>{sale.productId}</td>
                        </tr>
                    ))}
                </tbody>
            </table>

            {totalPages > 1 && (
                <div className="pagination">
                    <button
                        onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                        disabled={currentPage === 1}
                    >
                        Previous
                    </button>
                    <span>
                        Page {currentPage} of {totalPages}
                    </span>
                    <button
                        onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                        disabled={currentPage === totalPages}
                    >
                        Next
                    </button>
                </div>
            )}
        </div>
    );
};

export default SalesTable;

