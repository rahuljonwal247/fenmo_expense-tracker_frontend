import { useState } from 'react';

const ExpenseForm = ({ onSubmit, loading }) => {
  const [formData, setFormData] = useState({
    amount: '',
    category: '',
    description: '',
    date: new Date().toISOString().split('T')[0],
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const validateForm = () => {
    const newErrors = {};

    if (!formData.amount || parseFloat(formData.amount) <= 0) {
      newErrors.amount = 'Amount must be a positive number';
    }

    if (!formData.category || formData.category.trim() === '') {
      newErrors.category = 'Category is required';
    }

    if (!formData.description || formData.description.trim() === '') {
      newErrors.description = 'Description is required';
    }

    if (!formData.date) {
      newErrors.date = 'Date is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: '',
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    if (submitting || loading) {
      return; // Prevent double submission
    }

    setSubmitting(true);
    try {
      const result = await onSubmit({
        ...formData,
        amount: parseFloat(formData.amount),
      });

      if (result.success) {
        // Reset form on success
        setFormData({
          amount: '',
          category: '',
          description: '',
          date: new Date().toISOString().split('T')[0],
        });
        setErrors({});
      } else {
        // Show error from server
        setErrors({ form: result.error });
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="expense-form">
      <h2>Add New Expense</h2>

      {errors.form && (
        <div className="error-message form-error">
          {errors.form}
        </div>
      )}

      <div className="form-group">
        <label htmlFor="amount">Amount (₹)</label>
        <input
          type="number"
          id="amount"
          name="amount"
          value={formData.amount}
          onChange={handleChange}
          placeholder="Enter amount"
          step="0.01"
          min="0.01"
          disabled={submitting || loading}
          className={errors.amount ? 'error' : ''}
        />
        {errors.amount && <span className="field-error">{errors.amount}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="category">Category</label>
        <input
          type="text"
          id="category"
          name="category"
          value={formData.category}
          onChange={handleChange}
          placeholder="e.g., Food, Transport, Entertainment"
          disabled={submitting || loading}
          className={errors.category ? 'error' : ''}
          list="category-suggestions"
        />
        <datalist id="category-suggestions">
          <option value="Food" />
          <option value="Transport" />
          <option value="Entertainment" />
          <option value="Utilities" />
          <option value="Shopping" />
          <option value="Healthcare" />
          <option value="Education" />
          <option value="Other" />
        </datalist>
        {errors.category && <span className="field-error">{errors.category}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="description">Description</label>
        <input
          type="text"
          id="description"
          name="description"
          value={formData.description}
          onChange={handleChange}
          placeholder="Brief description of the expense"
          disabled={submitting || loading}
          className={errors.description ? 'error' : ''}
        />
        {errors.description && <span className="field-error">{errors.description}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="date">Date</label>
        <input
          type="date"
          id="date"
          name="date"
          value={formData.date}
          onChange={handleChange}
          disabled={submitting || loading}
          className={errors.date ? 'error' : ''}
        />
        {errors.date && <span className="field-error">{errors.date}</span>}
      </div>

      <button 
        type="submit" 
        className="submit-btn"
        disabled={submitting || loading}
      >
        {submitting ? 'Adding...' : 'Add Expense'}
      </button>
    </form>
  );
};

export default ExpenseForm;