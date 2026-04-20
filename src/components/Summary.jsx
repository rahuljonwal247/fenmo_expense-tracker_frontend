import { useState, useEffect } from 'react';
import api from '../services/api';

const Summary = () => {
  const [summary, setSummary] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchSummary = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await api.get('/expenses/summary');
      setSummary(response.data);
    } catch (err) {
      console.error('Error fetching summary:', err);
      setError('Failed to fetch summary data');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSummary();
  }, []);

  return (
    <div className="summary-section">
      <h2>Expense Summary by Category</h2>
      
      {error && (
        <div className="error-message">
          {error}
          <button onClick={fetchSummary}>Retry</button>
        </div>
      )}

      {loading ? (
        <div className="loading">Loading summary...</div>
      ) : summary.length === 0 ? (
        <div className="no-data">No expenses to summarize yet.</div>
      ) : (
        <div className="summary-table">
          <div className="table-header">
            <div className="table-cell">Category</div>
            <div className="table-cell amount-cell">Total Amount</div>
            <div className="table-cell">Percentage</div>
          </div>
          <div className="table-body">
            {summary.map((item, index) => (
              <div key={index} className="table-row">
                <div className="table-cell">
                  <span className="category-badge">{item.category}</span>
                </div>
                <div className="table-cell amount-cell">
                  ₹{item.total}
                </div>
                <div className="table-cell">
                  {/* Calculate percentage based on total */}
                  <div className="percentage-bar">
                    <div 
                      className="percentage-fill" 
                      style={{ width: `${(parseFloat(item.total) / summary.reduce((sum, s) => sum + parseFloat(s.total), 0)) * 100}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Summary;