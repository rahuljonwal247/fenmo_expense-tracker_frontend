// import { useState } from 'react';

// const ExpenseList = ({ 
//   expenses, 
//   categories, 
//   loading, 
//   error, 
//   filterCategory, 
//   setFilterCategory, 
//   sortBy, 
//   setSortBy, 
//   deleteExpense, 
//   total, 
//   count 
// }) => {
//   const [deletingId, setDeletingId] = useState(null);

//   const handleDelete = async (id) => {
//     if (!window.confirm('Are you sure you want to delete this expense?')) {
//       return;
//     }

//     setDeletingId(id);
//     try {
//       await deleteExpense(id);
//     } catch (err) {
//       console.error('Delete failed:', err);
//     } finally {
//       setDeletingId(null);
//     }
//   };

//   const formatDate = (dateString) => {
//     const date = new Date(dateString);
//     return date.toLocaleDateString('en-IN', {
//       year: 'numeric',
//       month: 'short',
//       day: 'numeric'
//     });
//   };

//   return (
//     <div className="expense-list">
//       <div className="list-header">
//         <h2>Expenses</h2>
//         <div className="filters">
//           <div className="filter-group">
//             <label htmlFor="category-filter">Filter by Category:</label>
//             <select
//               id="category-filter"
//               value={filterCategory}
//               onChange={(e) => setFilterCategory(e.target.value)}
//             >
//               <option value="">All Categories</option>
//               {categories.map(category => (
//                 <option key={category} value={category}>{category}</option>
//               ))}
//             </select>
//           </div>

//           {/* <div className="filter-group">
//             <label htmlFor="sort-filter">Sort by:</label>
//             <select
//               id="sort-filter"
//               value={sortBy}
//               onChange={(e) => setSortBy(e.target.value)}
//             >
//               <option value="date_desc">Date (Newest First)</option>
//               <option value="date_asc">Date (Oldest First)</option>
//             </select>
//           </div> */}
//         </div>
//       </div>

//       {error && (
//         <div className="error-message">
//           {error}
//           <button onClick={() => window.location.reload()}>Retry</button>
//         </div>
//       )}

//       <div className="summary">
//         <div className="summary-item">
//           <span className="summary-label">Total Expenses:</span>
//           <span className="summary-value">{count}</span>
//         </div>
//         <div className="summary-item">
//           <span className="summary-label">Total Amount:</span>
//           <span className="summary-value total-amount">₹{total}</span>
//         </div>
//       </div>

//       {loading ? (
//         <div className="loading">Loading expenses...</div>
//       ) : expenses.length === 0 ? (
//         <div className="no-expenses">
//           <p>No expenses found.</p>
//           <p>Add your first expense using the form above!</p>
//         </div>
//       ) : (
//         <div className="expenses-table">
//           <div className="table-header">
//             <div className="table-cell">Date</div>
//             <div className="table-cell">Category</div>
//             <div className="table-cell">Description</div>
//             <div className="table-cell amount-cell">Amount</div>
//             <div className="table-cell">Actions</div>
//           </div>
//           <div className="table-body">
//             {expenses.map((expense) => (
//               <div key={expense.id} className="table-row">
//                 <div className="table-cell">
//                   {formatDate(expense.date)}
//                 </div>
//                 <div className="table-cell">
//                   <span className="category-badge">{expense.category}</span>
//                 </div>
//                 <div className="table-cell description-cell">
//                   {expense.description}
//                 </div>
//                 <div className="table-cell amount-cell">
//                   ₹{parseFloat(expense.amount).toFixed(2)}
//                 </div>
//                 <div className="table-cell actions-cell">
//                   <button
//                     className="delete-btn"
//                     onClick={() => handleDelete(expense.id)}
//                     disabled={deletingId === expense.id}
//                   >
//                     {deletingId === expense.id ? 'Deleting...' : 'Delete'}
//                   </button>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default ExpenseList;


import { useState, useMemo } from 'react';

const ExpenseList = ({ 
  expenses, 
  categories, 
  loading, 
  error, 
  filterCategory, 
  setFilterCategory, 
  deleteExpense, 
  total, 
  count 
}) => {
  const [deletingId, setDeletingId] = useState(null);
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this expense?')) return;
    setDeletingId(id);
    try {
      await deleteExpense(id);
    } catch (err) {
      console.error('Delete failed:', err);
    } finally {
      setDeletingId(null);
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const filteredExpenses = useMemo(() => {
    return expenses.filter(expense => {
      const expenseDate = expense.date.slice(0, 10); // ensure "YYYY-MM-DD"
      const matchCategory = !filterCategory || expense.category === filterCategory;
      const matchFrom     = !dateFrom || expenseDate >= dateFrom;
      const matchTo       = !dateTo   || expenseDate <= dateTo;
      return matchCategory && matchFrom && matchTo;
    });
  }, [expenses, filterCategory, dateFrom, dateTo]);

  const filteredTotal = filteredExpenses
    .reduce((sum, e) => sum + parseFloat(e.amount), 0)
    .toFixed(2);

  const hasDateFilter = dateFrom || dateTo;

  return (
    <div className="expense-list">
      <div className="list-header">
        <h2>Expenses</h2>
        <div className="filters">

          {/* Category filter */}
          <div className="filter-group">
            <label htmlFor="category-filter">Filter by Category:</label>
            <select
              id="category-filter"
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
            >
              <option value="">All Categories</option>
              {categories.map(category => (
                <option key={category} value={category}>{category}</option>
              ))}
            </select>
          </div>

          {/* Date From */}
          <div className="filter-group">
            <label htmlFor="date-from">From:</label>
            <input
              id="date-from"
              type="date"
              value={dateFrom}
              max={dateTo || undefined}
              onChange={(e) => setDateFrom(e.target.value)}
              style={{
                padding: '0.5rem',
                border: '2px solid #e0e0e0',
                borderRadius: '5px',
                fontSize: '0.875rem',
              }}
            />
          </div>

          {/* Date To */}
          <div className="filter-group">
            <label htmlFor="date-to">To:</label>
            <input
              id="date-to"
              type="date"
              value={dateTo}
              min={dateFrom || undefined}
              onChange={(e) => setDateTo(e.target.value)}
              style={{
                padding: '0.5rem',
                border: '2px solid #e0e0e0',
                borderRadius: '5px',
                fontSize: '0.875rem',
              }}
            />
          </div>

          {/* Clear date range */}
          {hasDateFilter && (
            <div className="filter-group" style={{ justifyContent: 'flex-end' }}>
              <label>&nbsp;</label>
              <button
                onClick={() => { setDateFrom(''); setDateTo(''); }}
                style={{
                  padding: '0.5rem 1rem',
                  background: '#f0f0f0',
                  border: '2px solid #e0e0e0',
                  borderRadius: '5px',
                  fontSize: '0.875rem',
                  cursor: 'pointer',
                  color: '#555',
                }}
              >
                ✕ Clear Dates
              </button>
            </div>
          )}
        </div>
      </div>

      {error && (
        <div className="error-message">
          {error}
          <button onClick={() => window.location.reload()}>Retry</button>
        </div>
      )}

      <div className="summary">
        <div className="summary-item">
          <span className="summary-label">Total Expenses:</span>
          <span className="summary-value">{filteredExpenses.length}</span>
        </div>
        <div className="summary-item">
          <span className="summary-label">Total Amount:</span>
          <span className="summary-value total-amount">
            ₹{hasDateFilter || filterCategory ? filteredTotal : total}
          </span>
        </div>
      </div>

      {loading ? (
        <div className="loading">Loading expenses...</div>
      ) : filteredExpenses.length === 0 ? (
        <div className="no-expenses">
          <p>No expenses found.</p>
          {hasDateFilter || filterCategory
            ? <p>Try clearing your filters.</p>
            : <p>Add your first expense using the form above!</p>
          }
        </div>
      ) : (
        <div className="expenses-table">
          <div className="table-header">
            <div className="table-cell">Date</div>
            <div className="table-cell">Category</div>
            <div className="table-cell">Description</div>
            <div className="table-cell amount-cell">Amount</div>
            <div className="table-cell">Actions</div>
          </div>
          <div className="table-body">
            {filteredExpenses.map((expense) => (
              <div key={expense.id} className="table-row">
                <div className="table-cell">{formatDate(expense.date)}</div>
                <div className="table-cell">
                  <span className="category-badge">{expense.category}</span>
                </div>
                <div className="table-cell description-cell">{expense.description}</div>
                <div className="table-cell amount-cell">
                  ₹{parseFloat(expense.amount).toFixed(2)}
                </div>
                <div className="table-cell actions-cell">
                  <button
                    className="delete-btn"
                    onClick={() => handleDelete(expense.id)}
                    disabled={deletingId === expense.id}
                  >
                    {deletingId === expense.id ? 'Deleting...' : 'Delete'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ExpenseList;