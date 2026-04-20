import { useState } from 'react';
import { useExpenses } from './hooks/useExpenses';
import ExpenseForm from './components/ExpenseForm';
import ExpenseList from './components/ExpenseList';
import Summary from './components/Summary';
import './App.css';

function App() {
  const {
    expenses,
    categories,
    total,
    count,
    loading,
    error,
    filterCategory,
    setFilterCategory,
    sortBy,
    setSortBy,
    addExpense,
    deleteExpense,
  } = useExpenses();

  const [activeTab, setActiveTab] = useState('expenses');

  return (
    <div className="app">
      <header className="app-header">
        <h1>💰 Expense Tracker</h1>
        <p>Track your personal expenses and understand where your money is going</p>
      </header>

      <nav className="app-nav">
        <button
          className={activeTab === 'expenses' ? 'active' : ''}
          onClick={() => setActiveTab('expenses')}
        >
          Expenses
        </button>
        <button
          className={activeTab === 'summary' ? 'active' : ''}
          onClick={() => setActiveTab('summary')}
        >
          Summary
        </button>
      </nav>

      <main className="app-main">
        {activeTab === 'expenses' ? (
          <div className="expenses-container">
            <div className="form-section">
              <ExpenseForm onSubmit={addExpense} loading={loading} />
            </div>
            <div className="list-section">
              <ExpenseList
                expenses={expenses}
                categories={categories}
                loading={loading}
                error={error}
                filterCategory={filterCategory}
                setFilterCategory={setFilterCategory}
                sortBy={sortBy}
                setSortBy={setSortBy}
                deleteExpense={deleteExpense}
                total={total}
                count={count}
              />
            </div>
          </div>
        ) : (
          <div className="summary-container">
            <Summary />
          </div>
        )}
      </main>

      <footer className="app-footer">
        <p>Built with React, Node.js, Express, and PostgreSQL</p>
      </footer>
    </div>
  );
}

export default App;
