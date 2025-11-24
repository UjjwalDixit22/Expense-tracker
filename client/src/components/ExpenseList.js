import React from 'react';
import { Table, Row, Col, Form, Alert, Spinner, Badge } from 'react-bootstrap';

/**
 * ExpenseList displays the list of expenses and filter controls.
 * @param {{ expenses: Array, filters: Object, onFilterChange: function, isLoading: boolean, error: string }} props
 */
const ExpenseList = ({ expenses, filters, onFilterChange, isLoading, error }) => {
  const handleFilterFieldChange = (fieldName, value) => {
    // Update specific filter field and notify parent.
    onFilterChange({ ...filters, [fieldName]: value });
  };

  const getBadgeVariantForCategory = (category) => {
    switch (category) {
      case 'Food':
        return 'success';
      case 'Transport':
        return 'info';
      case 'Utilities':
        return 'warning';
      case 'Shopping':
        return 'primary';
      default:
        return 'secondary';
    }
  };

  return (
    <>
      <Row className="mb-3">
        <Col md={4} className="mb-2">
          <Form.Select
            value={filters.category}
            onChange={(event) => handleFilterFieldChange('category', event.target.value)}
          >
            <option value="All">All Categories</option>
            <option value="Food">Food</option>
            <option value="Transport">Transport</option>
            <option value="Utilities">Utilities</option>
            <option value="Shopping">Shopping</option>
            <option value="Other">Other</option>
          </Form.Select>
        </Col>
        <Col md={4} className="mb-2">
          <Form.Control
            type="date"
            value={filters.fromDate}
            onChange={(event) => handleFilterFieldChange('fromDate', event.target.value)}
            placeholder="From date"
          />
        </Col>
        <Col md={4} className="mb-2">
          <Form.Control
            type="date"
            value={filters.toDate}
            onChange={(event) => handleFilterFieldChange('toDate', event.target.value)}
            placeholder="To date"
          />
        </Col>
      </Row>

      {error && (
        <Alert variant="danger" className="mb-2">
          {error}
        </Alert>
      )}

      {isLoading ? (
        <div className="d-flex justify-content-center align-items-center py-3">
          <Spinner animation="border" role="status" size="sm" className="me-2" />
          <span>Loading expenses...</span>
        </div>
      ) : (
        <Table striped bordered hover size="sm">
          <thead>
            <tr>
              <th>Date</th>
              <th>Description</th>
              <th>Category</th>
              <th className="text-end">Amount</th>
            </tr>
          </thead>
          <tbody>
            {expenses.length === 0 && (
              <tr>
                <td colSpan={4} className="text-center text-muted py-4">
                  No expenses for the selected filters.
                </td>
              </tr>
            )}
            {expenses.map((expense) => (
              <tr key={expense.id}>
                <td>{expense.date}</td>
                <td>{expense.description || '-'}</td>
                <td>
                  <Badge bg={getBadgeVariantForCategory(expense.category)}>{expense.category}</Badge>
                </td>
                <td className="text-end">₹{expense.amount.toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </Table>
      )}
    </>
  );
};

export default ExpenseList;
