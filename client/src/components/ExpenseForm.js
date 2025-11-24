import React, { useState } from 'react';
import { Form, Button } from 'react-bootstrap';

/**
 * ExpenseForm component for adding a new expense.
 * @param {{ onAddExpense: function, isLoading: boolean }} props
 */
const ExpenseForm = ({ onAddExpense, isLoading }) => {
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('Food');
  const [date, setDate] = useState('');
  const [description, setDescription] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();

    // Basic guard to avoid submitting incomplete data.
    if (!amount || !date) {
      return;
    }

    const formData = {
      amount: parseFloat(amount),
      category,
      date,
      description,
    };

    onAddExpense(formData);

    // Reset form fields after successful submission.
    setAmount('');
    setCategory('Food');
    setDate('');
    setDescription('');
  };

  return (
    <Form onSubmit={handleSubmit}>
      <Form.Group className="mb-3" controlId="amount">
        <Form.Label>Amount (₹)</Form.Label>
        <Form.Control
          type="number"
          min="0"
          step="0.01"
          value={amount}
          onChange={(event) => setAmount(event.target.value)}
          placeholder="e.g. 500"
          required
        />
      </Form.Group>

      <Form.Group className="mb-3" controlId="category">
        <Form.Label>Category</Form.Label>
        <Form.Select
          value={category}
          onChange={(event) => setCategory(event.target.value)}
        >
          <option value="Food">Food</option>
          <option value="Transport">Transport</option>
          <option value="Utilities">Utilities</option>
          <option value="Shopping">Shopping</option>
          <option value="Other">Other</option>
        </Form.Select>
      </Form.Group>

      <Form.Group className="mb-3" controlId="date">
        <Form.Label>Date</Form.Label>
        <Form.Control
          type="date"
          value={date}
          onChange={(event) => setDate(event.target.value)}
          required
        />
      </Form.Group>

      <Form.Group className="mb-3" controlId="description">
        <Form.Label>Description</Form.Label>
        <Form.Control
          type="text"
          value={description}
          onChange={(event) => setDescription(event.target.value)}
          placeholder="What did you spend on? (optional)"
        />
      </Form.Group>

      <div className="d-grid">
        <Button variant="primary" type="submit" disabled={isLoading}>
          {isLoading ? 'Saving...' : 'Add Expense'}
        </Button>
      </div>
    </Form>
  );
};

export default ExpenseForm;
