import { useState, useEffect, useCallback } from 'react';
import api from '../services/api';

export const useExpenses = () => {
  const [expenses, setExpenses] = useState([]);
  const [categories, setCategories] = useState([]);
  const [total, setTotal] = useState('0.00');
  const [count, setCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filterCategory, setFilterCategory] = useState('');
  const [sortBy, setSortBy] = useState('date_desc');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');

  // Fetch expenses with current filters
  const fetchExpenses = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      
      const params = {};
      if (filterCategory) {
        params.category = filterCategory;
      }
      if (sortBy) {
        params.sort = sortBy;
      }

      const response = await api.get('/expenses', { params });
      const { expenses, total, count } = response.data;
      
      setExpenses(expenses);
      setTotal(total);
      setCount(count);
    } catch (err) {
      console.error('Error fetching expenses:', err);
      setError('Failed to fetch expenses. Please try again.');
    } finally {
      setLoading(false);
    }
  }, [filterCategory, sortBy]);

  // Fetch categories
  const fetchCategories = useCallback(async () => {
    try {
      const response = await api.get('/expenses/categories');
      setCategories(response.data);
    } catch (err) {
      console.error('Error fetching categories:', err);
    }
  }, []);

  // Initial load
  useEffect(() => {
    fetchExpenses();
    fetchCategories();
  }, [fetchExpenses, fetchCategories]);

  // Add new expense
  const addExpense = async (expenseData) => {
    try {
      const response = await api.post('/expenses', expenseData);
      await fetchExpenses();
      await fetchCategories();
      return { success: true, data: response.data };
    } catch (err) {
      console.error('Error adding expense:', err);
      const errorMessage = err.response?.data?.error || 'Failed to add expense';
      return { success: false, error: errorMessage };
    }
  };

  // Delete expense
  const deleteExpense = async (id) => {
    try {
      await api.delete(`/expenses/${id}`);
      await fetchExpenses();
      await fetchCategories();
      return { success: true };
    } catch (err) {
      console.error('Error deleting expense:', err);
      return { success: false, error: 'Failed to delete expense' };
    }
  };

  // Clear filters
  const clearFilters = () => {
    setFilterCategory('');
    setSortBy('date_desc');
  };

  return {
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
    clearFilters,
    refreshExpenses: fetchExpenses,
  };
};
