import React from 'react';
import { ListGroup, Badge } from 'react-bootstrap';

/**
 * ExpenseSummary shows total expenses grouped by category.
 * @param {{ expenses: Array }} props
 */
const ExpenseSummary = ({ expenses }) => {
  const totalsByCategory = expenses.reduce((accumulator, expense) => {
    const key = expense.category;
    if (!accumulator[key]) {
      accumulator[key] = 0;
    }
    accumulator[key] += expense.amount;
    return accumulator;
  }, {});

  const categories = Object.keys(totalsByCategory);

  if (categories.length === 0) {
    return <div>No expenses to summarize.</div>;
  }

  return (
    <ListGroup>
      {categories.map((category) => (
        <ListGroup.Item key={category} className="d-flex justify-content-between align-items-center">
          <span>{category}</span>
          <Badge bg="primary">₹{totalsByCategory[category].toFixed(2)}</Badge>
        </ListGroup.Item>
      ))}
    </ListGroup>
  );
};

export default ExpenseSummary;
