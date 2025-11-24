import React, { useEffect, useState } from 'react';
import { Container, Row, Col, Card, Navbar } from 'react-bootstrap';
import ExpenseForm from '../components/ExpenseForm';
import ExpenseList from '../components/ExpenseList';
import ExpenseSummary from '../components/ExpenseSummary';
import ChartComponent from '../components/ChartComponent';
import { getExpenses, createExpense } from '../services/expenseService';
import { filterExpensesByCriteria } from '../utils/filters';
import '../assets/styles.css';

/**
 * Dashboard page for the Expense Tracker application.
 * Handles loading expenses, applying filters, and coordinating child components.
 */
const Dashboard = () => {
  const [expenses, setExpenses] = useState([]);
  const [filteredExpenses, setFilteredExpenses] = useState([]);
  const [filters, setFilters] = useState({ category: 'All', fromDate: '', toDate: '' });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [isDarkMode, setIsDarkMode] = useState(false);

  const loadExpenses = async () => {
    try {
      setIsLoading(true);
      setError('');
      const data = await getExpenses();
      setExpenses(data);
      setFilteredExpenses(filterExpensesByCriteria(data, filters));
    } catch (err) {
      setError('Failed to load expenses. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    // Load initial expenses when the dashboard mounts.
    loadExpenses();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    // Apply filters whenever expenses or filter criteria change.
    setFilteredExpenses(filterExpensesByCriteria(expenses, filters));
  }, [expenses, filters]);

  const handleAddExpense = async (formData) => {
    try {
      setIsLoading(true);
      setError('');
      const created = await createExpense(formData);
      // Append the newly created expense to the list.
      const updatedExpenses = [...expenses, created];
      setExpenses(updatedExpenses);
      setFilteredExpenses(filterExpensesByCriteria(updatedExpenses, filters));
    } catch (err) {
      setError('Failed to add expense. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleFilterChange = (updatedFilters) => {
    // Update filters based on child component input.
    setFilters(updatedFilters);
  };

  const handleToggleTheme = () => {
    setIsDarkMode((previous) => !previous);
  };

  useEffect(() => {
    // Apply a CSS class on the document body so dark mode affects the full page.
    const bodyElement = document.body;
    if (isDarkMode) {
      bodyElement.classList.add('dark-body');
    } else {
      bodyElement.classList.remove('dark-body');
    }

    // Cleanup when component unmounts.
    return () => {
      bodyElement.classList.remove('dark-body');
    };
  }, [isDarkMode]);

  const handleExportJson = () => {
    // Create a downloadable JSON file from the currently filtered expenses.
    const blob = new Blob([JSON.stringify(filteredExpenses, null, 2)], {
      type: 'application/json',
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `expenses-export-${new Date().toISOString()}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const totalAmount = filteredExpenses.reduce((sum, expense) => sum + expense.amount, 0);

  return (
    <>
      <Navbar bg={isDarkMode ? 'dark' : 'white'} variant={isDarkMode ? 'dark' : 'light'} expand="lg" className="border-bottom shadow-sm">
        <Container className="app-container">
          <Navbar.Brand>Expense Tracker</Navbar.Brand>
          <div className="ms-auto">
            <button
              type="button"
              className="btn btn-outline-secondary btn-sm"
              onClick={handleToggleTheme}
            >
              {isDarkMode ? 'Light mode' : 'Dark mode'}
            </button>
          </div>
        </Container>
      </Navbar>
      <Container className={`py-3 app-container ${isDarkMode ? 'theme-dark' : ''}`}>
        <Row className="mb-2">
          <Col>
            <h2 className="page-title mb-0">Overview</h2>
            <small className="text-muted">Track your daily spending by category</small>
          </Col>
        </Row>
        <Row className="mb-3">
          <Col md={4} className="mb-2">
            <Card className="shadow-sm border-0 h-100">
            <Card.Header>Add Expense</Card.Header>
            <Card.Body>
              <ExpenseForm onAddExpense={handleAddExpense} isLoading={isLoading} />
            </Card.Body>
          </Card>
        </Col>
        <Col md={8} className="mb-2">
          <Card className="shadow-sm border-0 h-100">
            <Card.Header className="d-flex justify-content-between align-items-center">
              <span>Expenses</span>
              <div className="d-flex align-items-center gap-2">
                <small className="text-muted me-2">
                  Total: ₹{totalAmount.toFixed(2)}
                </small>
                <button
                  type="button"
                  className="btn btn-outline-secondary btn-sm"
                  onClick={handleExportJson}
                >
                  Export JSON
                </button>
              </div>
            </Card.Header>
            <Card.Body>
              <ExpenseList
                expenses={filteredExpenses}
                filters={filters}
                onFilterChange={handleFilterChange}
                isLoading={isLoading}
                error={error}
              />
            </Card.Body>
          </Card>
        </Col>
      </Row>
      <Row className="mb-2">
        <Col md={6} className="mb-2">
          <Card className="shadow-sm border-0 h-100">
            <Card.Header>Summary by Category</Card.Header>
            <Card.Body>
              <ExpenseSummary expenses={filteredExpenses} />
            </Card.Body>
          </Card>
        </Col>
        <Col md={6} className="mb-2">
          <Card className="shadow-sm border-0 h-100">
            <Card.Header>Spending Chart</Card.Header>
            <Card.Body>
              <div className="chart-wrapper">
                <ChartComponent expenses={filteredExpenses} />
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
      </Container>
    </>
  );
};

export default Dashboard;
