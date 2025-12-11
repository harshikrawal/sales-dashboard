import { useMemo, useState } from 'react';
import { format } from 'date-fns';
import './Table.css';

const UserTable = ({ data, sortConfig, onSort }) => {
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 20;

    const totalPages = useMemo(() => Math.ceil(data.length / itemsPerPage), [data.length, itemsPerPage]);

    const paginatedData = useMemo(() => {
        const start = (currentPage - 1) * itemsPerPage;
        const end = start + itemsPerPage;
        return data.slice(start, end);
    }, [data, currentPage, itemsPerPage]);

    const handleSort = (key) => {
        onSort(key);
    };

    const getSortIcon = (key) => {
        if (sortConfig.key !== key) return '↕️';
        return sortConfig.direction === 'asc' ? '↑' : '↓';
    };

    if (data.length === 0) {
        return <div className="empty-state">No user data available</div>;
    }

    return (
        <div className="table-container">
            <table className="data-table">
                <thead>
                    <tr>
                        <th onClick={() => handleSort('id')} className="sortable">
                            ID {getSortIcon('id')}
                        </th>
                        <th onClick={() => handleSort('name')} className="sortable">
                            Name {getSortIcon('name')}
                        </th>
                        <th>Email</th>
                        <th onClick={() => handleSort('tier')} className="sortable">
                            Tier {getSortIcon('tier')}
                        </th>
                        <th onClick={() => handleSort('status')} className="sortable">
                            Status {getSortIcon('status')}
                        </th>
                        <th onClick={() => handleSort('signupDate')} className="sortable">
                            Signup Date {getSortIcon('signupDate')}
                        </th>
                        <th onClick={() => handleSort('totalSpent')} className="sortable">
                            Total Spent {getSortIcon('totalSpent')}
                        </th>
                        <th onClick={() => handleSort('ordersCount')} className="sortable">
                            Orders {getSortIcon('ordersCount')}
                        </th>
                    </tr>
                </thead>
                <tbody>
                    {paginatedData.map((user) => (
                        <tr key={user.id}>
                            <td>{user.id}</td>
                            <td>{user.name}</td>
                            <td>{user.email}</td>
                            <td>
                                <span className={`badge badge-${user.tier.toLowerCase()}`}>
                                    {user.tier}
                                </span>
                            </td>
                            <td>
                                <span className={`status status-${user.status}`}>
                                    {user.status}
                                </span>
                            </td>
                            <td>{format(new Date(user.signupDate), 'MMM dd, yyyy')}</td>
                            <td>${user.totalSpent.toFixed(2)}</td>
                            <td>{user.ordersCount}</td>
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

export default UserTable;

