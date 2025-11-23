const express = require('express');
const cors = require('cors');
const { getAllExpenses, addExpense } = require('./dataStore');

const app = express();
const port = process.env.PORT || 5001;

// Enable JSON parsing and CORS for local development.
app.use(cors());
app.use(express.json());

/**
 * GET /api/expenses
 * Optional query params: category, from, to
 */
app.get('/api/expenses', (req, res) => {
  const { category, from, to } = req.query;
  const expenses = getAllExpenses({ category, from, to });
  res.json(expenses);
});

/**
 * POST /api/expenses
 * Body: { amount, category, date, description }
 */
app.post('/api/expenses', (req, res) => {
  try {
    const created = addExpense(req.body);
    res.status(201).json(created);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

app.listen(port, () => {
  // Simple log to verify server has started.
  console.log(`Expense Tracker API is running on port ${port}`);
});

